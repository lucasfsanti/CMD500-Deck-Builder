"use strict";(()=>{var yh=Object.create;var kd=Object.defineProperty;var vh=Object.getOwnPropertyDescriptor;var bh=Object.getOwnPropertyNames;var wh=Object.getPrototypeOf,xh=Object.prototype.hasOwnProperty;var Ot=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var kh=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of bh(t))!xh.call(e,o)&&o!==n&&kd(e,o,{get:()=>t[o],enumerable:!(r=vh(t,o))||r.enumerable});return e};var P=(e,t,n)=>(n=e!=null?yh(wh(e)):{},kh(t||!e||!e.__esModule?kd(n,"default",{value:e,enumerable:!0}):n,e));var Md=Ot(R=>{"use strict";var oo=Symbol.for("react.element"),Ch=Symbol.for("react.portal"),Sh=Symbol.for("react.fragment"),_h=Symbol.for("react.strict_mode"),Ih=Symbol.for("react.profiler"),Dh=Symbol.for("react.provider"),Lh=Symbol.for("react.context"),Eh=Symbol.for("react.forward_ref"),Ph=Symbol.for("react.suspense"),Nh=Symbol.for("react.memo"),zh=Symbol.for("react.lazy"),Cd=Symbol.iterator;function Rh(e){return e===null||typeof e!="object"?null:(e=Cd&&e[Cd]||e["@@iterator"],typeof e=="function"?e:null)}var Id={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Dd=Object.assign,Ld={};function dr(e,t,n){this.props=e,this.context=t,this.refs=Ld,this.updater=n||Id}dr.prototype.isReactComponent={};dr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};dr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ed(){}Ed.prototype=dr.prototype;function kl(e,t,n){this.props=e,this.context=t,this.refs=Ld,this.updater=n||Id}var Cl=kl.prototype=new Ed;Cl.constructor=kl;Dd(Cl,dr.prototype);Cl.isPureReactComponent=!0;var Sd=Array.isArray,Pd=Object.prototype.hasOwnProperty,Sl={current:null},Nd={key:!0,ref:!0,__self:!0,__source:!0};function zd(e,t,n){var r,o={},a=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(a=""+t.key),t)Pd.call(t,r)&&!Nd.hasOwnProperty(r)&&(o[r]=t[r]);var l=arguments.length-2;if(l===1)o.children=n;else if(1<l){for(var s=Array(l),c=0;c<l;c++)s[c]=arguments[c+2];o.children=s}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)o[r]===void 0&&(o[r]=l[r]);return{$$typeof:oo,type:e,key:a,ref:i,props:o,_owner:Sl.current}}function Mh(e,t){return{$$typeof:oo,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function _l(e){return typeof e=="object"&&e!==null&&e.$$typeof===oo}function Th(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var _d=/\/+/g;function xl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Th(""+e.key):t.toString(36)}function va(e,t,n,r,o){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(a){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case oo:case Ch:i=!0}}if(i)return i=e,o=o(i),e=r===""?"."+xl(i,0):r,Sd(o)?(n="",e!=null&&(n=e.replace(_d,"$&/")+"/"),va(o,t,n,"",function(c){return c})):o!=null&&(_l(o)&&(o=Mh(o,n+(!o.key||i&&i.key===o.key?"":(""+o.key).replace(_d,"$&/")+"/")+e)),t.push(o)),1;if(i=0,r=r===""?".":r+":",Sd(e))for(var l=0;l<e.length;l++){a=e[l];var s=r+xl(a,l);i+=va(a,t,n,s,o)}else if(s=Rh(e),typeof s=="function")for(e=s.call(e),l=0;!(a=e.next()).done;)a=a.value,s=r+xl(a,l++),i+=va(a,t,n,s,o);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function ya(e,t,n){if(e==null)return e;var r=[],o=0;return va(e,r,"","",function(a){return t.call(n,a,o++)}),r}function Uh(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ee={current:null},ba={transition:null},Ah={ReactCurrentDispatcher:Ee,ReactCurrentBatchConfig:ba,ReactCurrentOwner:Sl};function Rd(){throw Error("act(...) is not supported in production builds of React.")}R.Children={map:ya,forEach:function(e,t,n){ya(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ya(e,function(){t++}),t},toArray:function(e){return ya(e,function(t){return t})||[]},only:function(e){if(!_l(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};R.Component=dr;R.Fragment=Sh;R.Profiler=Ih;R.PureComponent=kl;R.StrictMode=_h;R.Suspense=Ph;R.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ah;R.act=Rd;R.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Dd({},e.props),o=e.key,a=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,i=Sl.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(s in t)Pd.call(t,s)&&!Nd.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&l!==void 0?l[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){l=Array(s);for(var c=0;c<s;c++)l[c]=arguments[c+2];r.children=l}return{$$typeof:oo,type:e.type,key:o,ref:a,props:r,_owner:i}};R.createContext=function(e){return e={$$typeof:Lh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Dh,_context:e},e.Consumer=e};R.createElement=zd;R.createFactory=function(e){var t=zd.bind(null,e);return t.type=e,t};R.createRef=function(){return{current:null}};R.forwardRef=function(e){return{$$typeof:Eh,render:e}};R.isValidElement=_l;R.lazy=function(e){return{$$typeof:zh,_payload:{_status:-1,_result:e},_init:Uh}};R.memo=function(e,t){return{$$typeof:Nh,type:e,compare:t===void 0?null:t}};R.startTransition=function(e){var t=ba.transition;ba.transition={};try{e()}finally{ba.transition=t}};R.unstable_act=Rd;R.useCallback=function(e,t){return Ee.current.useCallback(e,t)};R.useContext=function(e){return Ee.current.useContext(e)};R.useDebugValue=function(){};R.useDeferredValue=function(e){return Ee.current.useDeferredValue(e)};R.useEffect=function(e,t){return Ee.current.useEffect(e,t)};R.useId=function(){return Ee.current.useId()};R.useImperativeHandle=function(e,t,n){return Ee.current.useImperativeHandle(e,t,n)};R.useInsertionEffect=function(e,t){return Ee.current.useInsertionEffect(e,t)};R.useLayoutEffect=function(e,t){return Ee.current.useLayoutEffect(e,t)};R.useMemo=function(e,t){return Ee.current.useMemo(e,t)};R.useReducer=function(e,t,n){return Ee.current.useReducer(e,t,n)};R.useRef=function(e){return Ee.current.useRef(e)};R.useState=function(e){return Ee.current.useState(e)};R.useSyncExternalStore=function(e,t,n){return Ee.current.useSyncExternalStore(e,t,n)};R.useTransition=function(){return Ee.current.useTransition()};R.version="18.3.1"});var le=Ot((Pb,Td)=>{"use strict";Td.exports=Md()});var $d=Ot(F=>{"use strict";function El(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,o=e[r];if(0<wa(o,t))e[r]=t,e[n]=o,n=r;else break e}}function dt(e){return e.length===0?null:e[0]}function ka(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,o=e.length,a=o>>>1;r<a;){var i=2*(r+1)-1,l=e[i],s=i+1,c=e[s];if(0>wa(l,n))s<o&&0>wa(c,l)?(e[r]=c,e[s]=n,r=s):(e[r]=l,e[i]=n,r=i);else if(s<o&&0>wa(c,n))e[r]=c,e[s]=n,r=s;else break e}}return t}function wa(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Ud=performance,F.unstable_now=function(){return Ud.now()}):(Il=Date,Ad=Il.now(),F.unstable_now=function(){return Il.now()-Ad});var Ud,Il,Ad,It=[],on=[],Oh=1,et=null,ke=3,Ca=!1,Pn=!1,io=!1,Bd=typeof setTimeout=="function"?setTimeout:null,Fd=typeof clearTimeout=="function"?clearTimeout:null,Od=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Pl(e){for(var t=dt(on);t!==null;){if(t.callback===null)ka(on);else if(t.startTime<=e)ka(on),t.sortIndex=t.expirationTime,El(It,t);else break;t=dt(on)}}function Nl(e){if(io=!1,Pl(e),!Pn)if(dt(It)!==null)Pn=!0,Rl(zl);else{var t=dt(on);t!==null&&Ml(Nl,t.startTime-e)}}function zl(e,t){Pn=!1,io&&(io=!1,Fd(lo),lo=-1),Ca=!0;var n=ke;try{for(Pl(t),et=dt(It);et!==null&&(!(et.expirationTime>t)||e&&!Vd());){var r=et.callback;if(typeof r=="function"){et.callback=null,ke=et.priorityLevel;var o=r(et.expirationTime<=t);t=F.unstable_now(),typeof o=="function"?et.callback=o:et===dt(It)&&ka(It),Pl(t)}else ka(It);et=dt(It)}if(et!==null)var a=!0;else{var i=dt(on);i!==null&&Ml(Nl,i.startTime-t),a=!1}return a}finally{et=null,ke=n,Ca=!1}}var Sa=!1,xa=null,lo=-1,qd=5,Gd=-1;function Vd(){return!(F.unstable_now()-Gd<qd)}function Dl(){if(xa!==null){var e=F.unstable_now();Gd=e;var t=!0;try{t=xa(!0,e)}finally{t?ao():(Sa=!1,xa=null)}}else Sa=!1}var ao;typeof Od=="function"?ao=function(){Od(Dl)}:typeof MessageChannel<"u"?(Ll=new MessageChannel,jd=Ll.port2,Ll.port1.onmessage=Dl,ao=function(){jd.postMessage(null)}):ao=function(){Bd(Dl,0)};var Ll,jd;function Rl(e){xa=e,Sa||(Sa=!0,ao())}function Ml(e,t){lo=Bd(function(){e(F.unstable_now())},t)}F.unstable_IdlePriority=5;F.unstable_ImmediatePriority=1;F.unstable_LowPriority=4;F.unstable_NormalPriority=3;F.unstable_Profiling=null;F.unstable_UserBlockingPriority=2;F.unstable_cancelCallback=function(e){e.callback=null};F.unstable_continueExecution=function(){Pn||Ca||(Pn=!0,Rl(zl))};F.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):qd=0<e?Math.floor(1e3/e):5};F.unstable_getCurrentPriorityLevel=function(){return ke};F.unstable_getFirstCallbackNode=function(){return dt(It)};F.unstable_next=function(e){switch(ke){case 1:case 2:case 3:var t=3;break;default:t=ke}var n=ke;ke=t;try{return e()}finally{ke=n}};F.unstable_pauseExecution=function(){};F.unstable_requestPaint=function(){};F.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=ke;ke=e;try{return t()}finally{ke=n}};F.unstable_scheduleCallback=function(e,t,n){var r=F.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=n+o,e={id:Oh++,callback:t,priorityLevel:e,startTime:n,expirationTime:o,sortIndex:-1},n>r?(e.sortIndex=n,El(on,e),dt(It)===null&&e===dt(on)&&(io?(Fd(lo),lo=-1):io=!0,Ml(Nl,n-r))):(e.sortIndex=o,El(It,e),Pn||Ca||(Pn=!0,Rl(zl))),e};F.unstable_shouldYield=Vd;F.unstable_wrapCallback=function(e){var t=ke;return function(){var n=ke;ke=t;try{return e.apply(this,arguments)}finally{ke=n}}}});var Hd=Ot((zb,Wd)=>{"use strict";Wd.exports=$d()});var Xf=Ot(He=>{"use strict";var jh=le(),$e=Hd();function I(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var em=new Set,Po={};function Gn(e,t){Nr(e,t),Nr(e+"Capture",t)}function Nr(e,t){for(Po[e]=t,e=0;e<t.length;e++)em.add(t[e])}var Vt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),rs=Object.prototype.hasOwnProperty,Bh=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Zd={},Qd={};function Fh(e){return rs.call(Qd,e)?!0:rs.call(Zd,e)?!1:Bh.test(e)?Qd[e]=!0:(Zd[e]=!0,!1)}function qh(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Gh(e,t,n,r){if(t===null||typeof t>"u"||qh(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ze(e,t,n,r,o,a,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=i}var we={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){we[e]=new ze(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];we[t]=new ze(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){we[e]=new ze(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){we[e]=new ze(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){we[e]=new ze(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){we[e]=new ze(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){we[e]=new ze(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){we[e]=new ze(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){we[e]=new ze(e,5,!1,e.toLowerCase(),null,!1,!1)});var Qs=/[\-:]([a-z])/g;function Ks(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Qs,Ks);we[t]=new ze(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Qs,Ks);we[t]=new ze(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Qs,Ks);we[t]=new ze(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){we[e]=new ze(e,1,!1,e.toLowerCase(),null,!1,!1)});we.xlinkHref=new ze("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){we[e]=new ze(e,1,!1,e.toLowerCase(),null,!0,!0)});function Ys(e,t,n,r){var o=we.hasOwnProperty(t)?we[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Gh(t,n,o,r)&&(n=null),r||o===null?Fh(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Zt=jh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,_a=Symbol.for("react.element"),fr=Symbol.for("react.portal"),pr=Symbol.for("react.fragment"),Xs=Symbol.for("react.strict_mode"),os=Symbol.for("react.profiler"),tm=Symbol.for("react.provider"),nm=Symbol.for("react.context"),Js=Symbol.for("react.forward_ref"),as=Symbol.for("react.suspense"),is=Symbol.for("react.suspense_list"),ec=Symbol.for("react.memo"),ln=Symbol.for("react.lazy"),rm=Symbol.for("react.offscreen"),Kd=Symbol.iterator;function so(e){return e===null||typeof e!="object"?null:(e=Kd&&e[Kd]||e["@@iterator"],typeof e=="function"?e:null)}var K=Object.assign,Tl;function yo(e){if(Tl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Tl=t&&t[1]||""}return`
`+Tl+e}var Ul=!1;function Al(e,t){if(!e||Ul)return"";Ul=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var o=c.stack.split(`
`),a=r.stack.split(`
`),i=o.length-1,l=a.length-1;1<=i&&0<=l&&o[i]!==a[l];)l--;for(;1<=i&&0<=l;i--,l--)if(o[i]!==a[l]){if(i!==1||l!==1)do if(i--,l--,0>l||o[i]!==a[l]){var s=`
`+o[i].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=i&&0<=l);break}}}finally{Ul=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?yo(e):""}function Vh(e){switch(e.tag){case 5:return yo(e.type);case 16:return yo("Lazy");case 13:return yo("Suspense");case 19:return yo("SuspenseList");case 0:case 2:case 15:return e=Al(e.type,!1),e;case 11:return e=Al(e.type.render,!1),e;case 1:return e=Al(e.type,!0),e;default:return""}}function ls(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case pr:return"Fragment";case fr:return"Portal";case os:return"Profiler";case Xs:return"StrictMode";case as:return"Suspense";case is:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case nm:return(e.displayName||"Context")+".Consumer";case tm:return(e._context.displayName||"Context")+".Provider";case Js:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ec:return t=e.displayName||null,t!==null?t:ls(e.type)||"Memo";case ln:t=e._payload,e=e._init;try{return ls(e(t))}catch{}}return null}function $h(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ls(t);case 8:return t===Xs?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function xn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function om(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Wh(e){var t=om(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){r=""+i,a.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ia(e){e._valueTracker||(e._valueTracker=Wh(e))}function am(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=om(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function ei(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ss(e,t){var n=t.checked;return K({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Yd(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=xn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function im(e,t){t=t.checked,t!=null&&Ys(e,"checked",t,!1)}function cs(e,t){im(e,t);var n=xn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ds(e,t.type,n):t.hasOwnProperty("defaultValue")&&ds(e,t.type,xn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Xd(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ds(e,t,n){(t!=="number"||ei(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var vo=Array.isArray;function _r(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+xn(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function us(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(I(91));return K({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Jd(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(I(92));if(vo(n)){if(1<n.length)throw Error(I(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:xn(n)}}function lm(e,t){var n=xn(t.value),r=xn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function eu(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function sm(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ms(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?sm(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Da,cm=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Da=Da||document.createElement("div"),Da.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Da.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function No(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var xo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Hh=["Webkit","ms","Moz","O"];Object.keys(xo).forEach(function(e){Hh.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),xo[t]=xo[e]})});function dm(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||xo.hasOwnProperty(e)&&xo[e]?(""+t).trim():t+"px"}function um(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=dm(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var Zh=K({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function fs(e,t){if(t){if(Zh[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(I(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(I(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(I(61))}if(t.style!=null&&typeof t.style!="object")throw Error(I(62))}}function ps(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gs=null;function tc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var hs=null,Ir=null,Dr=null;function tu(e){if(e=Qo(e)){if(typeof hs!="function")throw Error(I(280));var t=e.stateNode;t&&(t=Li(t),hs(e.stateNode,e.type,t))}}function mm(e){Ir?Dr?Dr.push(e):Dr=[e]:Ir=e}function fm(){if(Ir){var e=Ir,t=Dr;if(Dr=Ir=null,tu(e),t)for(e=0;e<t.length;e++)tu(t[e])}}function pm(e,t){return e(t)}function gm(){}var Ol=!1;function hm(e,t,n){if(Ol)return e(t,n);Ol=!0;try{return pm(e,t,n)}finally{Ol=!1,(Ir!==null||Dr!==null)&&(gm(),fm())}}function zo(e,t){var n=e.stateNode;if(n===null)return null;var r=Li(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(I(231,t,typeof n));return n}var ys=!1;if(Vt)try{ur={},Object.defineProperty(ur,"passive",{get:function(){ys=!0}}),window.addEventListener("test",ur,ur),window.removeEventListener("test",ur,ur)}catch{ys=!1}var ur;function Qh(e,t,n,r,o,a,i,l,s){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(u){this.onError(u)}}var ko=!1,ti=null,ni=!1,vs=null,Kh={onError:function(e){ko=!0,ti=e}};function Yh(e,t,n,r,o,a,i,l,s){ko=!1,ti=null,Qh.apply(Kh,arguments)}function Xh(e,t,n,r,o,a,i,l,s){if(Yh.apply(this,arguments),ko){if(ko){var c=ti;ko=!1,ti=null}else throw Error(I(198));ni||(ni=!0,vs=c)}}function Vn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function ym(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function nu(e){if(Vn(e)!==e)throw Error(I(188))}function Jh(e){var t=e.alternate;if(!t){if(t=Vn(e),t===null)throw Error(I(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var a=o.alternate;if(a===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===a.child){for(a=o.child;a;){if(a===n)return nu(o),e;if(a===r)return nu(o),t;a=a.sibling}throw Error(I(188))}if(n.return!==r.return)n=o,r=a;else{for(var i=!1,l=o.child;l;){if(l===n){i=!0,n=o,r=a;break}if(l===r){i=!0,r=o,n=a;break}l=l.sibling}if(!i){for(l=a.child;l;){if(l===n){i=!0,n=a,r=o;break}if(l===r){i=!0,r=a,n=o;break}l=l.sibling}if(!i)throw Error(I(189))}}if(n.alternate!==r)throw Error(I(190))}if(n.tag!==3)throw Error(I(188));return n.stateNode.current===n?e:t}function vm(e){return e=Jh(e),e!==null?bm(e):null}function bm(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=bm(e);if(t!==null)return t;e=e.sibling}return null}var wm=$e.unstable_scheduleCallback,ru=$e.unstable_cancelCallback,ey=$e.unstable_shouldYield,ty=$e.unstable_requestPaint,J=$e.unstable_now,ny=$e.unstable_getCurrentPriorityLevel,nc=$e.unstable_ImmediatePriority,xm=$e.unstable_UserBlockingPriority,ri=$e.unstable_NormalPriority,ry=$e.unstable_LowPriority,km=$e.unstable_IdlePriority,Si=null,Pt=null;function oy(e){if(Pt&&typeof Pt.onCommitFiberRoot=="function")try{Pt.onCommitFiberRoot(Si,e,void 0,(e.current.flags&128)===128)}catch{}}var gt=Math.clz32?Math.clz32:ly,ay=Math.log,iy=Math.LN2;function ly(e){return e>>>=0,e===0?32:31-(ay(e)/iy|0)|0}var La=64,Ea=4194304;function bo(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function oi(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,a=e.pingedLanes,i=n&268435455;if(i!==0){var l=i&~o;l!==0?r=bo(l):(a&=i,a!==0&&(r=bo(a)))}else i=n&~o,i!==0?r=bo(i):a!==0&&(r=bo(a));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,a=t&-t,o>=a||o===16&&(a&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-gt(t),o=1<<n,r|=e[n],t&=~o;return r}function sy(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cy(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,a=e.pendingLanes;0<a;){var i=31-gt(a),l=1<<i,s=o[i];s===-1?((l&n)===0||(l&r)!==0)&&(o[i]=sy(l,t)):s<=t&&(e.expiredLanes|=l),a&=~l}}function bs(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Cm(){var e=La;return La<<=1,(La&4194240)===0&&(La=64),e}function jl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ho(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-gt(t),e[t]=n}function dy(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-gt(n),a=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~a}}function rc(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-gt(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var O=0;function Sm(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var _m,oc,Im,Dm,Lm,ws=!1,Pa=[],fn=null,pn=null,gn=null,Ro=new Map,Mo=new Map,cn=[],uy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ou(e,t){switch(e){case"focusin":case"focusout":fn=null;break;case"dragenter":case"dragleave":pn=null;break;case"mouseover":case"mouseout":gn=null;break;case"pointerover":case"pointerout":Ro.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mo.delete(t.pointerId)}}function co(e,t,n,r,o,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[o]},t!==null&&(t=Qo(t),t!==null&&oc(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function my(e,t,n,r,o){switch(t){case"focusin":return fn=co(fn,e,t,n,r,o),!0;case"dragenter":return pn=co(pn,e,t,n,r,o),!0;case"mouseover":return gn=co(gn,e,t,n,r,o),!0;case"pointerover":var a=o.pointerId;return Ro.set(a,co(Ro.get(a)||null,e,t,n,r,o)),!0;case"gotpointercapture":return a=o.pointerId,Mo.set(a,co(Mo.get(a)||null,e,t,n,r,o)),!0}return!1}function Em(e){var t=Rn(e.target);if(t!==null){var n=Vn(t);if(n!==null){if(t=n.tag,t===13){if(t=ym(n),t!==null){e.blockedOn=t,Lm(e.priority,function(){Im(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Va(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=xs(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);gs=r,n.target.dispatchEvent(r),gs=null}else return t=Qo(n),t!==null&&oc(t),e.blockedOn=n,!1;t.shift()}return!0}function au(e,t,n){Va(e)&&n.delete(t)}function fy(){ws=!1,fn!==null&&Va(fn)&&(fn=null),pn!==null&&Va(pn)&&(pn=null),gn!==null&&Va(gn)&&(gn=null),Ro.forEach(au),Mo.forEach(au)}function uo(e,t){e.blockedOn===t&&(e.blockedOn=null,ws||(ws=!0,$e.unstable_scheduleCallback($e.unstable_NormalPriority,fy)))}function To(e){function t(o){return uo(o,e)}if(0<Pa.length){uo(Pa[0],e);for(var n=1;n<Pa.length;n++){var r=Pa[n];r.blockedOn===e&&(r.blockedOn=null)}}for(fn!==null&&uo(fn,e),pn!==null&&uo(pn,e),gn!==null&&uo(gn,e),Ro.forEach(t),Mo.forEach(t),n=0;n<cn.length;n++)r=cn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<cn.length&&(n=cn[0],n.blockedOn===null);)Em(n),n.blockedOn===null&&cn.shift()}var Lr=Zt.ReactCurrentBatchConfig,ai=!0;function py(e,t,n,r){var o=O,a=Lr.transition;Lr.transition=null;try{O=1,ac(e,t,n,r)}finally{O=o,Lr.transition=a}}function gy(e,t,n,r){var o=O,a=Lr.transition;Lr.transition=null;try{O=4,ac(e,t,n,r)}finally{O=o,Lr.transition=a}}function ac(e,t,n,r){if(ai){var o=xs(e,t,n,r);if(o===null)Wl(e,t,r,ii,n),ou(e,r);else if(my(o,e,t,n,r))r.stopPropagation();else if(ou(e,r),t&4&&-1<uy.indexOf(e)){for(;o!==null;){var a=Qo(o);if(a!==null&&_m(a),a=xs(e,t,n,r),a===null&&Wl(e,t,r,ii,n),a===o)break;o=a}o!==null&&r.stopPropagation()}else Wl(e,t,r,null,n)}}var ii=null;function xs(e,t,n,r){if(ii=null,e=tc(r),e=Rn(e),e!==null)if(t=Vn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=ym(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return ii=e,null}function Pm(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ny()){case nc:return 1;case xm:return 4;case ri:case ry:return 16;case km:return 536870912;default:return 16}default:return 16}}var un=null,ic=null,$a=null;function Nm(){if($a)return $a;var e,t=ic,n=t.length,r,o="value"in un?un.value:un.textContent,a=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===o[a-r];r++);return $a=o.slice(e,1<r?1-r:void 0)}function Wa(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Na(){return!0}function iu(){return!1}function We(e){function t(n,r,o,a,i){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=a,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(a):a[l]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Na:iu,this.isPropagationStopped=iu,this}return K(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Na)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Na)},persist:function(){},isPersistent:Na}),t}var Or={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},lc=We(Or),Zo=K({},Or,{view:0,detail:0}),hy=We(Zo),Bl,Fl,mo,_i=K({},Zo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==mo&&(mo&&e.type==="mousemove"?(Bl=e.screenX-mo.screenX,Fl=e.screenY-mo.screenY):Fl=Bl=0,mo=e),Bl)},movementY:function(e){return"movementY"in e?e.movementY:Fl}}),lu=We(_i),yy=K({},_i,{dataTransfer:0}),vy=We(yy),by=K({},Zo,{relatedTarget:0}),ql=We(by),wy=K({},Or,{animationName:0,elapsedTime:0,pseudoElement:0}),xy=We(wy),ky=K({},Or,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Cy=We(ky),Sy=K({},Or,{data:0}),su=We(Sy),_y={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Iy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Dy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ly(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Dy[e])?!!t[e]:!1}function sc(){return Ly}var Ey=K({},Zo,{key:function(e){if(e.key){var t=_y[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Wa(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Iy[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sc,charCode:function(e){return e.type==="keypress"?Wa(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Wa(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Py=We(Ey),Ny=K({},_i,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cu=We(Ny),zy=K({},Zo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sc}),Ry=We(zy),My=K({},Or,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ty=We(My),Uy=K({},_i,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ay=We(Uy),Oy=[9,13,27,32],cc=Vt&&"CompositionEvent"in window,Co=null;Vt&&"documentMode"in document&&(Co=document.documentMode);var jy=Vt&&"TextEvent"in window&&!Co,zm=Vt&&(!cc||Co&&8<Co&&11>=Co),du=" ",uu=!1;function Rm(e,t){switch(e){case"keyup":return Oy.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Mm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var gr=!1;function By(e,t){switch(e){case"compositionend":return Mm(t);case"keypress":return t.which!==32?null:(uu=!0,du);case"textInput":return e=t.data,e===du&&uu?null:e;default:return null}}function Fy(e,t){if(gr)return e==="compositionend"||!cc&&Rm(e,t)?(e=Nm(),$a=ic=un=null,gr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return zm&&t.locale!=="ko"?null:t.data;default:return null}}var qy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!qy[e.type]:t==="textarea"}function Tm(e,t,n,r){mm(r),t=li(t,"onChange"),0<t.length&&(n=new lc("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var So=null,Uo=null;function Gy(e){Wm(e,0)}function Ii(e){var t=vr(e);if(am(t))return e}function Vy(e,t){if(e==="change")return t}var Um=!1;Vt&&(Vt?(Ra="oninput"in document,Ra||(Gl=document.createElement("div"),Gl.setAttribute("oninput","return;"),Ra=typeof Gl.oninput=="function"),za=Ra):za=!1,Um=za&&(!document.documentMode||9<document.documentMode));var za,Ra,Gl;function fu(){So&&(So.detachEvent("onpropertychange",Am),Uo=So=null)}function Am(e){if(e.propertyName==="value"&&Ii(Uo)){var t=[];Tm(t,Uo,e,tc(e)),hm(Gy,t)}}function $y(e,t,n){e==="focusin"?(fu(),So=t,Uo=n,So.attachEvent("onpropertychange",Am)):e==="focusout"&&fu()}function Wy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ii(Uo)}function Hy(e,t){if(e==="click")return Ii(t)}function Zy(e,t){if(e==="input"||e==="change")return Ii(t)}function Qy(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var yt=typeof Object.is=="function"?Object.is:Qy;function Ao(e,t){if(yt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!rs.call(t,o)||!yt(e[o],t[o]))return!1}return!0}function pu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function gu(e,t){var n=pu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=pu(n)}}function Om(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Om(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function jm(){for(var e=window,t=ei();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ei(e.document)}return t}function dc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Ky(e){var t=jm(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Om(n.ownerDocument.documentElement,n)){if(r!==null&&dc(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,a=Math.min(r.start,o);r=r.end===void 0?a:Math.min(r.end,o),!e.extend&&a>r&&(o=r,r=a,a=o),o=gu(n,a);var i=gu(n,r);o&&i&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Yy=Vt&&"documentMode"in document&&11>=document.documentMode,hr=null,ks=null,_o=null,Cs=!1;function hu(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Cs||hr==null||hr!==ei(r)||(r=hr,"selectionStart"in r&&dc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),_o&&Ao(_o,r)||(_o=r,r=li(ks,"onSelect"),0<r.length&&(t=new lc("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=hr)))}function Ma(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var yr={animationend:Ma("Animation","AnimationEnd"),animationiteration:Ma("Animation","AnimationIteration"),animationstart:Ma("Animation","AnimationStart"),transitionend:Ma("Transition","TransitionEnd")},Vl={},Bm={};Vt&&(Bm=document.createElement("div").style,"AnimationEvent"in window||(delete yr.animationend.animation,delete yr.animationiteration.animation,delete yr.animationstart.animation),"TransitionEvent"in window||delete yr.transitionend.transition);function Di(e){if(Vl[e])return Vl[e];if(!yr[e])return e;var t=yr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Bm)return Vl[e]=t[n];return e}var Fm=Di("animationend"),qm=Di("animationiteration"),Gm=Di("animationstart"),Vm=Di("transitionend"),$m=new Map,yu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Cn(e,t){$m.set(e,t),Gn(t,[e])}for(Ta=0;Ta<yu.length;Ta++)Ua=yu[Ta],vu=Ua.toLowerCase(),bu=Ua[0].toUpperCase()+Ua.slice(1),Cn(vu,"on"+bu);var Ua,vu,bu,Ta;Cn(Fm,"onAnimationEnd");Cn(qm,"onAnimationIteration");Cn(Gm,"onAnimationStart");Cn("dblclick","onDoubleClick");Cn("focusin","onFocus");Cn("focusout","onBlur");Cn(Vm,"onTransitionEnd");Nr("onMouseEnter",["mouseout","mouseover"]);Nr("onMouseLeave",["mouseout","mouseover"]);Nr("onPointerEnter",["pointerout","pointerover"]);Nr("onPointerLeave",["pointerout","pointerover"]);Gn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Gn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Gn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Gn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Gn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Gn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Xy=new Set("cancel close invalid load scroll toggle".split(" ").concat(wo));function wu(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Xh(r,t,void 0,e),e.currentTarget=null}function Wm(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var i=r.length-1;0<=i;i--){var l=r[i],s=l.instance,c=l.currentTarget;if(l=l.listener,s!==a&&o.isPropagationStopped())break e;wu(o,l,c),a=s}else for(i=0;i<r.length;i++){if(l=r[i],s=l.instance,c=l.currentTarget,l=l.listener,s!==a&&o.isPropagationStopped())break e;wu(o,l,c),a=s}}}if(ni)throw e=vs,ni=!1,vs=null,e}function V(e,t){var n=t[Ls];n===void 0&&(n=t[Ls]=new Set);var r=e+"__bubble";n.has(r)||(Hm(t,e,2,!1),n.add(r))}function $l(e,t,n){var r=0;t&&(r|=4),Hm(n,e,r,t)}var Aa="_reactListening"+Math.random().toString(36).slice(2);function Oo(e){if(!e[Aa]){e[Aa]=!0,em.forEach(function(n){n!=="selectionchange"&&(Xy.has(n)||$l(n,!1,e),$l(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Aa]||(t[Aa]=!0,$l("selectionchange",!1,t))}}function Hm(e,t,n,r){switch(Pm(t)){case 1:var o=py;break;case 4:o=gy;break;default:o=ac}n=o.bind(null,t,n,e),o=void 0,!ys||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Wl(e,t,n,r,o){var a=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var l=r.stateNode.containerInfo;if(l===o||l.nodeType===8&&l.parentNode===o)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&(s=i.stateNode.containerInfo,s===o||s.nodeType===8&&s.parentNode===o))return;i=i.return}for(;l!==null;){if(i=Rn(l),i===null)return;if(s=i.tag,s===5||s===6){r=a=i;continue e}l=l.parentNode}}r=r.return}hm(function(){var c=a,u=tc(n),f=[];e:{var g=$m.get(e);if(g!==void 0){var h=lc,w=e;switch(e){case"keypress":if(Wa(n)===0)break e;case"keydown":case"keyup":h=Py;break;case"focusin":w="focus",h=ql;break;case"focusout":w="blur",h=ql;break;case"beforeblur":case"afterblur":h=ql;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=lu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=vy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Ry;break;case Fm:case qm:case Gm:h=xy;break;case Vm:h=Ty;break;case"scroll":h=hy;break;case"wheel":h=Ay;break;case"copy":case"cut":case"paste":h=Cy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=cu}var v=(t&4)!==0,S=!v&&e==="scroll",m=v?g!==null?g+"Capture":null:g;v=[];for(var d=c,p;d!==null;){p=d;var y=p.stateNode;if(p.tag===5&&y!==null&&(p=y,m!==null&&(y=zo(d,m),y!=null&&v.push(jo(d,y,p)))),S)break;d=d.return}0<v.length&&(g=new h(g,w,null,n,u),f.push({event:g,listeners:v}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",g&&n!==gs&&(w=n.relatedTarget||n.fromElement)&&(Rn(w)||w[$t]))break e;if((h||g)&&(g=u.window===u?u:(g=u.ownerDocument)?g.defaultView||g.parentWindow:window,h?(w=n.relatedTarget||n.toElement,h=c,w=w?Rn(w):null,w!==null&&(S=Vn(w),w!==S||w.tag!==5&&w.tag!==6)&&(w=null)):(h=null,w=c),h!==w)){if(v=lu,y="onMouseLeave",m="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(v=cu,y="onPointerLeave",m="onPointerEnter",d="pointer"),S=h==null?g:vr(h),p=w==null?g:vr(w),g=new v(y,d+"leave",h,n,u),g.target=S,g.relatedTarget=p,y=null,Rn(u)===c&&(v=new v(m,d+"enter",w,n,u),v.target=p,v.relatedTarget=S,y=v),S=y,h&&w)t:{for(v=h,m=w,d=0,p=v;p;p=mr(p))d++;for(p=0,y=m;y;y=mr(y))p++;for(;0<d-p;)v=mr(v),d--;for(;0<p-d;)m=mr(m),p--;for(;d--;){if(v===m||m!==null&&v===m.alternate)break t;v=mr(v),m=mr(m)}v=null}else v=null;h!==null&&xu(f,g,h,v,!1),w!==null&&S!==null&&xu(f,S,w,v,!0)}}e:{if(g=c?vr(c):window,h=g.nodeName&&g.nodeName.toLowerCase(),h==="select"||h==="input"&&g.type==="file")var x=Vy;else if(mu(g))if(Um)x=Zy;else{x=Wy;var _=$y}else(h=g.nodeName)&&h.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(x=Hy);if(x&&(x=x(e,c))){Tm(f,x,n,u);break e}_&&_(e,g,c),e==="focusout"&&(_=g._wrapperState)&&_.controlled&&g.type==="number"&&ds(g,"number",g.value)}switch(_=c?vr(c):window,e){case"focusin":(mu(_)||_.contentEditable==="true")&&(hr=_,ks=c,_o=null);break;case"focusout":_o=ks=hr=null;break;case"mousedown":Cs=!0;break;case"contextmenu":case"mouseup":case"dragend":Cs=!1,hu(f,n,u);break;case"selectionchange":if(Yy)break;case"keydown":case"keyup":hu(f,n,u)}var C;if(cc)e:{switch(e){case"compositionstart":var k="onCompositionStart";break e;case"compositionend":k="onCompositionEnd";break e;case"compositionupdate":k="onCompositionUpdate";break e}k=void 0}else gr?Rm(e,n)&&(k="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(k="onCompositionStart");k&&(zm&&n.locale!=="ko"&&(gr||k!=="onCompositionStart"?k==="onCompositionEnd"&&gr&&(C=Nm()):(un=u,ic="value"in un?un.value:un.textContent,gr=!0)),_=li(c,k),0<_.length&&(k=new su(k,e,null,n,u),f.push({event:k,listeners:_}),C?k.data=C:(C=Mm(n),C!==null&&(k.data=C)))),(C=jy?By(e,n):Fy(e,n))&&(c=li(c,"onBeforeInput"),0<c.length&&(u=new su("onBeforeInput","beforeinput",null,n,u),f.push({event:u,listeners:c}),u.data=C))}Wm(f,t)})}function jo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function li(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,a=o.stateNode;o.tag===5&&a!==null&&(o=a,a=zo(e,n),a!=null&&r.unshift(jo(e,a,o)),a=zo(e,t),a!=null&&r.push(jo(e,a,o))),e=e.return}return r}function mr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function xu(e,t,n,r,o){for(var a=t._reactName,i=[];n!==null&&n!==r;){var l=n,s=l.alternate,c=l.stateNode;if(s!==null&&s===r)break;l.tag===5&&c!==null&&(l=c,o?(s=zo(n,a),s!=null&&i.unshift(jo(n,s,l))):o||(s=zo(n,a),s!=null&&i.push(jo(n,s,l)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var Jy=/\r\n?/g,e0=/\u0000|\uFFFD/g;function ku(e){return(typeof e=="string"?e:""+e).replace(Jy,`
`).replace(e0,"")}function Oa(e,t,n){if(t=ku(t),ku(e)!==t&&n)throw Error(I(425))}function si(){}var Ss=null,_s=null;function Is(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ds=typeof setTimeout=="function"?setTimeout:void 0,t0=typeof clearTimeout=="function"?clearTimeout:void 0,Cu=typeof Promise=="function"?Promise:void 0,n0=typeof queueMicrotask=="function"?queueMicrotask:typeof Cu<"u"?function(e){return Cu.resolve(null).then(e).catch(r0)}:Ds;function r0(e){setTimeout(function(){throw e})}function Hl(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),To(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);To(t)}function hn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Su(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var jr=Math.random().toString(36).slice(2),Et="__reactFiber$"+jr,Bo="__reactProps$"+jr,$t="__reactContainer$"+jr,Ls="__reactEvents$"+jr,o0="__reactListeners$"+jr,a0="__reactHandles$"+jr;function Rn(e){var t=e[Et];if(t)return t;for(var n=e.parentNode;n;){if(t=n[$t]||n[Et]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Su(e);e!==null;){if(n=e[Et])return n;e=Su(e)}return t}e=n,n=e.parentNode}return null}function Qo(e){return e=e[Et]||e[$t],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function vr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(I(33))}function Li(e){return e[Bo]||null}var Es=[],br=-1;function Sn(e){return{current:e}}function $(e){0>br||(e.current=Es[br],Es[br]=null,br--)}function q(e,t){br++,Es[br]=e.current,e.current=t}var kn={},Ie=Sn(kn),Ue=Sn(!1),On=kn;function zr(e,t){var n=e.type.contextTypes;if(!n)return kn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},a;for(a in n)o[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function Ae(e){return e=e.childContextTypes,e!=null}function ci(){$(Ue),$(Ie)}function _u(e,t,n){if(Ie.current!==kn)throw Error(I(168));q(Ie,t),q(Ue,n)}function Zm(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(I(108,$h(e)||"Unknown",o));return K({},n,r)}function di(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||kn,On=Ie.current,q(Ie,e),q(Ue,Ue.current),!0}function Iu(e,t,n){var r=e.stateNode;if(!r)throw Error(I(169));n?(e=Zm(e,t,On),r.__reactInternalMemoizedMergedChildContext=e,$(Ue),$(Ie),q(Ie,e)):$(Ue),q(Ue,n)}var Bt=null,Ei=!1,Zl=!1;function Qm(e){Bt===null?Bt=[e]:Bt.push(e)}function i0(e){Ei=!0,Qm(e)}function _n(){if(!Zl&&Bt!==null){Zl=!0;var e=0,t=O;try{var n=Bt;for(O=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Bt=null,Ei=!1}catch(o){throw Bt!==null&&(Bt=Bt.slice(e+1)),wm(nc,_n),o}finally{O=t,Zl=!1}}return null}var wr=[],xr=0,ui=null,mi=0,tt=[],nt=0,jn=null,Ft=1,qt="";function Nn(e,t){wr[xr++]=mi,wr[xr++]=ui,ui=e,mi=t}function Km(e,t,n){tt[nt++]=Ft,tt[nt++]=qt,tt[nt++]=jn,jn=e;var r=Ft;e=qt;var o=32-gt(r)-1;r&=~(1<<o),n+=1;var a=32-gt(t)+o;if(30<a){var i=o-o%5;a=(r&(1<<i)-1).toString(32),r>>=i,o-=i,Ft=1<<32-gt(t)+o|n<<o|r,qt=a+e}else Ft=1<<a|n<<o|r,qt=e}function uc(e){e.return!==null&&(Nn(e,1),Km(e,1,0))}function mc(e){for(;e===ui;)ui=wr[--xr],wr[xr]=null,mi=wr[--xr],wr[xr]=null;for(;e===jn;)jn=tt[--nt],tt[nt]=null,qt=tt[--nt],tt[nt]=null,Ft=tt[--nt],tt[nt]=null}var Ve=null,Ge=null,H=!1,pt=null;function Ym(e,t){var n=rt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Du(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ve=e,Ge=hn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ve=e,Ge=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=jn!==null?{id:Ft,overflow:qt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=rt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ve=e,Ge=null,!0):!1;default:return!1}}function Ps(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ns(e){if(H){var t=Ge;if(t){var n=t;if(!Du(e,t)){if(Ps(e))throw Error(I(418));t=hn(n.nextSibling);var r=Ve;t&&Du(e,t)?Ym(r,n):(e.flags=e.flags&-4097|2,H=!1,Ve=e)}}else{if(Ps(e))throw Error(I(418));e.flags=e.flags&-4097|2,H=!1,Ve=e}}}function Lu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ve=e}function ja(e){if(e!==Ve)return!1;if(!H)return Lu(e),H=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Is(e.type,e.memoizedProps)),t&&(t=Ge)){if(Ps(e))throw Xm(),Error(I(418));for(;t;)Ym(e,t),t=hn(t.nextSibling)}if(Lu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Ge=hn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Ge=null}}else Ge=Ve?hn(e.stateNode.nextSibling):null;return!0}function Xm(){for(var e=Ge;e;)e=hn(e.nextSibling)}function Rr(){Ge=Ve=null,H=!1}function fc(e){pt===null?pt=[e]:pt.push(e)}var l0=Zt.ReactCurrentBatchConfig;function fo(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(I(309));var r=n.stateNode}if(!r)throw Error(I(147,e));var o=r,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(i){var l=o.refs;i===null?delete l[a]:l[a]=i},t._stringRef=a,t)}if(typeof e!="string")throw Error(I(284));if(!n._owner)throw Error(I(290,e))}return e}function Ba(e,t){throw e=Object.prototype.toString.call(t),Error(I(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Eu(e){var t=e._init;return t(e._payload)}function Jm(e){function t(m,d){if(e){var p=m.deletions;p===null?(m.deletions=[d],m.flags|=16):p.push(d)}}function n(m,d){if(!e)return null;for(;d!==null;)t(m,d),d=d.sibling;return null}function r(m,d){for(m=new Map;d!==null;)d.key!==null?m.set(d.key,d):m.set(d.index,d),d=d.sibling;return m}function o(m,d){return m=wn(m,d),m.index=0,m.sibling=null,m}function a(m,d,p){return m.index=p,e?(p=m.alternate,p!==null?(p=p.index,p<d?(m.flags|=2,d):p):(m.flags|=2,d)):(m.flags|=1048576,d)}function i(m){return e&&m.alternate===null&&(m.flags|=2),m}function l(m,d,p,y){return d===null||d.tag!==6?(d=ts(p,m.mode,y),d.return=m,d):(d=o(d,p),d.return=m,d)}function s(m,d,p,y){var x=p.type;return x===pr?u(m,d,p.props.children,y,p.key):d!==null&&(d.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===ln&&Eu(x)===d.type)?(y=o(d,p.props),y.ref=fo(m,d,p),y.return=m,y):(y=Ja(p.type,p.key,p.props,null,m.mode,y),y.ref=fo(m,d,p),y.return=m,y)}function c(m,d,p,y){return d===null||d.tag!==4||d.stateNode.containerInfo!==p.containerInfo||d.stateNode.implementation!==p.implementation?(d=ns(p,m.mode,y),d.return=m,d):(d=o(d,p.children||[]),d.return=m,d)}function u(m,d,p,y,x){return d===null||d.tag!==7?(d=An(p,m.mode,y,x),d.return=m,d):(d=o(d,p),d.return=m,d)}function f(m,d,p){if(typeof d=="string"&&d!==""||typeof d=="number")return d=ts(""+d,m.mode,p),d.return=m,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case _a:return p=Ja(d.type,d.key,d.props,null,m.mode,p),p.ref=fo(m,null,d),p.return=m,p;case fr:return d=ns(d,m.mode,p),d.return=m,d;case ln:var y=d._init;return f(m,y(d._payload),p)}if(vo(d)||so(d))return d=An(d,m.mode,p,null),d.return=m,d;Ba(m,d)}return null}function g(m,d,p,y){var x=d!==null?d.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return x!==null?null:l(m,d,""+p,y);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case _a:return p.key===x?s(m,d,p,y):null;case fr:return p.key===x?c(m,d,p,y):null;case ln:return x=p._init,g(m,d,x(p._payload),y)}if(vo(p)||so(p))return x!==null?null:u(m,d,p,y,null);Ba(m,p)}return null}function h(m,d,p,y,x){if(typeof y=="string"&&y!==""||typeof y=="number")return m=m.get(p)||null,l(d,m,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case _a:return m=m.get(y.key===null?p:y.key)||null,s(d,m,y,x);case fr:return m=m.get(y.key===null?p:y.key)||null,c(d,m,y,x);case ln:var _=y._init;return h(m,d,p,_(y._payload),x)}if(vo(y)||so(y))return m=m.get(p)||null,u(d,m,y,x,null);Ba(d,y)}return null}function w(m,d,p,y){for(var x=null,_=null,C=d,k=d=0,E=null;C!==null&&k<p.length;k++){C.index>k?(E=C,C=null):E=C.sibling;var L=g(m,C,p[k],y);if(L===null){C===null&&(C=E);break}e&&C&&L.alternate===null&&t(m,C),d=a(L,d,k),_===null?x=L:_.sibling=L,_=L,C=E}if(k===p.length)return n(m,C),H&&Nn(m,k),x;if(C===null){for(;k<p.length;k++)C=f(m,p[k],y),C!==null&&(d=a(C,d,k),_===null?x=C:_.sibling=C,_=C);return H&&Nn(m,k),x}for(C=r(m,C);k<p.length;k++)E=h(C,m,k,p[k],y),E!==null&&(e&&E.alternate!==null&&C.delete(E.key===null?k:E.key),d=a(E,d,k),_===null?x=E:_.sibling=E,_=E);return e&&C.forEach(function(N){return t(m,N)}),H&&Nn(m,k),x}function v(m,d,p,y){var x=so(p);if(typeof x!="function")throw Error(I(150));if(p=x.call(p),p==null)throw Error(I(151));for(var _=x=null,C=d,k=d=0,E=null,L=p.next();C!==null&&!L.done;k++,L=p.next()){C.index>k?(E=C,C=null):E=C.sibling;var N=g(m,C,L.value,y);if(N===null){C===null&&(C=E);break}e&&C&&N.alternate===null&&t(m,C),d=a(N,d,k),_===null?x=N:_.sibling=N,_=N,C=E}if(L.done)return n(m,C),H&&Nn(m,k),x;if(C===null){for(;!L.done;k++,L=p.next())L=f(m,L.value,y),L!==null&&(d=a(L,d,k),_===null?x=L:_.sibling=L,_=L);return H&&Nn(m,k),x}for(C=r(m,C);!L.done;k++,L=p.next())L=h(C,m,k,L.value,y),L!==null&&(e&&L.alternate!==null&&C.delete(L.key===null?k:L.key),d=a(L,d,k),_===null?x=L:_.sibling=L,_=L);return e&&C.forEach(function(ue){return t(m,ue)}),H&&Nn(m,k),x}function S(m,d,p,y){if(typeof p=="object"&&p!==null&&p.type===pr&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case _a:e:{for(var x=p.key,_=d;_!==null;){if(_.key===x){if(x=p.type,x===pr){if(_.tag===7){n(m,_.sibling),d=o(_,p.props.children),d.return=m,m=d;break e}}else if(_.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===ln&&Eu(x)===_.type){n(m,_.sibling),d=o(_,p.props),d.ref=fo(m,_,p),d.return=m,m=d;break e}n(m,_);break}else t(m,_);_=_.sibling}p.type===pr?(d=An(p.props.children,m.mode,y,p.key),d.return=m,m=d):(y=Ja(p.type,p.key,p.props,null,m.mode,y),y.ref=fo(m,d,p),y.return=m,m=y)}return i(m);case fr:e:{for(_=p.key;d!==null;){if(d.key===_)if(d.tag===4&&d.stateNode.containerInfo===p.containerInfo&&d.stateNode.implementation===p.implementation){n(m,d.sibling),d=o(d,p.children||[]),d.return=m,m=d;break e}else{n(m,d);break}else t(m,d);d=d.sibling}d=ns(p,m.mode,y),d.return=m,m=d}return i(m);case ln:return _=p._init,S(m,d,_(p._payload),y)}if(vo(p))return w(m,d,p,y);if(so(p))return v(m,d,p,y);Ba(m,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,d!==null&&d.tag===6?(n(m,d.sibling),d=o(d,p),d.return=m,m=d):(n(m,d),d=ts(p,m.mode,y),d.return=m,m=d),i(m)):n(m,d)}return S}var Mr=Jm(!0),ef=Jm(!1),fi=Sn(null),pi=null,kr=null,pc=null;function gc(){pc=kr=pi=null}function hc(e){var t=fi.current;$(fi),e._currentValue=t}function zs(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Er(e,t){pi=e,pc=kr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Te=!0),e.firstContext=null)}function at(e){var t=e._currentValue;if(pc!==e)if(e={context:e,memoizedValue:t,next:null},kr===null){if(pi===null)throw Error(I(308));kr=e,pi.dependencies={lanes:0,firstContext:e}}else kr=kr.next=e;return t}var Mn=null;function yc(e){Mn===null?Mn=[e]:Mn.push(e)}function tf(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,yc(t)):(n.next=o.next,o.next=n),t.interleaved=n,Wt(e,r)}function Wt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var sn=!1;function vc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function nf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Gt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function yn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(M&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,Wt(e,n)}return o=r.interleaved,o===null?(t.next=t,yc(r)):(t.next=o.next,o.next=t),r.interleaved=t,Wt(e,n)}function Ha(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,rc(e,n)}}function Pu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?o=a=i:a=a.next=i,n=n.next}while(n!==null);a===null?o=a=t:a=a.next=t}else o=a=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function gi(e,t,n,r){var o=e.updateQueue;sn=!1;var a=o.firstBaseUpdate,i=o.lastBaseUpdate,l=o.shared.pending;if(l!==null){o.shared.pending=null;var s=l,c=s.next;s.next=null,i===null?a=c:i.next=c,i=s;var u=e.alternate;u!==null&&(u=u.updateQueue,l=u.lastBaseUpdate,l!==i&&(l===null?u.firstBaseUpdate=c:l.next=c,u.lastBaseUpdate=s))}if(a!==null){var f=o.baseState;i=0,u=c=s=null,l=a;do{var g=l.lane,h=l.eventTime;if((r&g)===g){u!==null&&(u=u.next={eventTime:h,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var w=e,v=l;switch(g=t,h=n,v.tag){case 1:if(w=v.payload,typeof w=="function"){f=w.call(h,f,g);break e}f=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=v.payload,g=typeof w=="function"?w.call(h,f,g):w,g==null)break e;f=K({},f,g);break e;case 2:sn=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,g=o.effects,g===null?o.effects=[l]:g.push(l))}else h={eventTime:h,lane:g,tag:l.tag,payload:l.payload,callback:l.callback,next:null},u===null?(c=u=h,s=f):u=u.next=h,i|=g;if(l=l.next,l===null){if(l=o.shared.pending,l===null)break;g=l,l=g.next,g.next=null,o.lastBaseUpdate=g,o.shared.pending=null}}while(!0);if(u===null&&(s=f),o.baseState=s,o.firstBaseUpdate=c,o.lastBaseUpdate=u,t=o.shared.interleaved,t!==null){o=t;do i|=o.lane,o=o.next;while(o!==t)}else a===null&&(o.shared.lanes=0);Fn|=i,e.lanes=i,e.memoizedState=f}}function Nu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(I(191,o));o.call(r)}}}var Ko={},Nt=Sn(Ko),Fo=Sn(Ko),qo=Sn(Ko);function Tn(e){if(e===Ko)throw Error(I(174));return e}function bc(e,t){switch(q(qo,t),q(Fo,e),q(Nt,Ko),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ms(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ms(t,e)}$(Nt),q(Nt,t)}function Tr(){$(Nt),$(Fo),$(qo)}function rf(e){Tn(qo.current);var t=Tn(Nt.current),n=ms(t,e.type);t!==n&&(q(Fo,e),q(Nt,n))}function wc(e){Fo.current===e&&($(Nt),$(Fo))}var Z=Sn(0);function hi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ql=[];function xc(){for(var e=0;e<Ql.length;e++)Ql[e]._workInProgressVersionPrimary=null;Ql.length=0}var Za=Zt.ReactCurrentDispatcher,Kl=Zt.ReactCurrentBatchConfig,Bn=0,Q=null,se=null,me=null,yi=!1,Io=!1,Go=0,s0=0;function Ce(){throw Error(I(321))}function kc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!yt(e[n],t[n]))return!1;return!0}function Cc(e,t,n,r,o,a){if(Bn=a,Q=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Za.current=e===null||e.memoizedState===null?m0:f0,e=n(r,o),Io){a=0;do{if(Io=!1,Go=0,25<=a)throw Error(I(301));a+=1,me=se=null,t.updateQueue=null,Za.current=p0,e=n(r,o)}while(Io)}if(Za.current=vi,t=se!==null&&se.next!==null,Bn=0,me=se=Q=null,yi=!1,t)throw Error(I(300));return e}function Sc(){var e=Go!==0;return Go=0,e}function Lt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return me===null?Q.memoizedState=me=e:me=me.next=e,me}function it(){if(se===null){var e=Q.alternate;e=e!==null?e.memoizedState:null}else e=se.next;var t=me===null?Q.memoizedState:me.next;if(t!==null)me=t,se=e;else{if(e===null)throw Error(I(310));se=e,e={memoizedState:se.memoizedState,baseState:se.baseState,baseQueue:se.baseQueue,queue:se.queue,next:null},me===null?Q.memoizedState=me=e:me=me.next=e}return me}function Vo(e,t){return typeof t=="function"?t(e):t}function Yl(e){var t=it(),n=t.queue;if(n===null)throw Error(I(311));n.lastRenderedReducer=e;var r=se,o=r.baseQueue,a=n.pending;if(a!==null){if(o!==null){var i=o.next;o.next=a.next,a.next=i}r.baseQueue=o=a,n.pending=null}if(o!==null){a=o.next,r=r.baseState;var l=i=null,s=null,c=a;do{var u=c.lane;if((Bn&u)===u)s!==null&&(s=s.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var f={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};s===null?(l=s=f,i=r):s=s.next=f,Q.lanes|=u,Fn|=u}c=c.next}while(c!==null&&c!==a);s===null?i=r:s.next=l,yt(r,t.memoizedState)||(Te=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do a=o.lane,Q.lanes|=a,Fn|=a,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Xl(e){var t=it(),n=t.queue;if(n===null)throw Error(I(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,a=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do a=e(a,i.action),i=i.next;while(i!==o);yt(a,t.memoizedState)||(Te=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function of(){}function af(e,t){var n=Q,r=it(),o=t(),a=!yt(r.memoizedState,o);if(a&&(r.memoizedState=o,Te=!0),r=r.queue,_c(cf.bind(null,n,r,e),[e]),r.getSnapshot!==t||a||me!==null&&me.memoizedState.tag&1){if(n.flags|=2048,$o(9,sf.bind(null,n,r,o,t),void 0,null),fe===null)throw Error(I(349));(Bn&30)!==0||lf(n,t,o)}return o}function lf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Q.updateQueue,t===null?(t={lastEffect:null,stores:null},Q.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function sf(e,t,n,r){t.value=n,t.getSnapshot=r,df(t)&&uf(e)}function cf(e,t,n){return n(function(){df(t)&&uf(e)})}function df(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!yt(e,n)}catch{return!0}}function uf(e){var t=Wt(e,1);t!==null&&ht(t,e,1,-1)}function zu(e){var t=Lt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Vo,lastRenderedState:e},t.queue=e,e=e.dispatch=u0.bind(null,Q,e),[t.memoizedState,e]}function $o(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Q.updateQueue,t===null?(t={lastEffect:null,stores:null},Q.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function mf(){return it().memoizedState}function Qa(e,t,n,r){var o=Lt();Q.flags|=e,o.memoizedState=$o(1|t,n,void 0,r===void 0?null:r)}function Pi(e,t,n,r){var o=it();r=r===void 0?null:r;var a=void 0;if(se!==null){var i=se.memoizedState;if(a=i.destroy,r!==null&&kc(r,i.deps)){o.memoizedState=$o(t,n,a,r);return}}Q.flags|=e,o.memoizedState=$o(1|t,n,a,r)}function Ru(e,t){return Qa(8390656,8,e,t)}function _c(e,t){return Pi(2048,8,e,t)}function ff(e,t){return Pi(4,2,e,t)}function pf(e,t){return Pi(4,4,e,t)}function gf(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function hf(e,t,n){return n=n!=null?n.concat([e]):null,Pi(4,4,gf.bind(null,t,e),n)}function Ic(){}function yf(e,t){var n=it();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&kc(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function vf(e,t){var n=it();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&kc(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function bf(e,t,n){return(Bn&21)===0?(e.baseState&&(e.baseState=!1,Te=!0),e.memoizedState=n):(yt(n,t)||(n=Cm(),Q.lanes|=n,Fn|=n,e.baseState=!0),t)}function c0(e,t){var n=O;O=n!==0&&4>n?n:4,e(!0);var r=Kl.transition;Kl.transition={};try{e(!1),t()}finally{O=n,Kl.transition=r}}function wf(){return it().memoizedState}function d0(e,t,n){var r=bn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},xf(e))kf(t,n);else if(n=tf(e,t,n,r),n!==null){var o=Ne();ht(n,e,r,o),Cf(n,t,r)}}function u0(e,t,n){var r=bn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(xf(e))kf(t,o);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var i=t.lastRenderedState,l=a(i,n);if(o.hasEagerState=!0,o.eagerState=l,yt(l,i)){var s=t.interleaved;s===null?(o.next=o,yc(t)):(o.next=s.next,s.next=o),t.interleaved=o;return}}catch{}n=tf(e,t,o,r),n!==null&&(o=Ne(),ht(n,e,r,o),Cf(n,t,r))}}function xf(e){var t=e.alternate;return e===Q||t!==null&&t===Q}function kf(e,t){Io=yi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Cf(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,rc(e,n)}}var vi={readContext:at,useCallback:Ce,useContext:Ce,useEffect:Ce,useImperativeHandle:Ce,useInsertionEffect:Ce,useLayoutEffect:Ce,useMemo:Ce,useReducer:Ce,useRef:Ce,useState:Ce,useDebugValue:Ce,useDeferredValue:Ce,useTransition:Ce,useMutableSource:Ce,useSyncExternalStore:Ce,useId:Ce,unstable_isNewReconciler:!1},m0={readContext:at,useCallback:function(e,t){return Lt().memoizedState=[e,t===void 0?null:t],e},useContext:at,useEffect:Ru,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Qa(4194308,4,gf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Qa(4194308,4,e,t)},useInsertionEffect:function(e,t){return Qa(4,2,e,t)},useMemo:function(e,t){var n=Lt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Lt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=d0.bind(null,Q,e),[r.memoizedState,e]},useRef:function(e){var t=Lt();return e={current:e},t.memoizedState=e},useState:zu,useDebugValue:Ic,useDeferredValue:function(e){return Lt().memoizedState=e},useTransition:function(){var e=zu(!1),t=e[0];return e=c0.bind(null,e[1]),Lt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Q,o=Lt();if(H){if(n===void 0)throw Error(I(407));n=n()}else{if(n=t(),fe===null)throw Error(I(349));(Bn&30)!==0||lf(r,t,n)}o.memoizedState=n;var a={value:n,getSnapshot:t};return o.queue=a,Ru(cf.bind(null,r,a,e),[e]),r.flags|=2048,$o(9,sf.bind(null,r,a,n,t),void 0,null),n},useId:function(){var e=Lt(),t=fe.identifierPrefix;if(H){var n=qt,r=Ft;n=(r&~(1<<32-gt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Go++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=s0++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},f0={readContext:at,useCallback:yf,useContext:at,useEffect:_c,useImperativeHandle:hf,useInsertionEffect:ff,useLayoutEffect:pf,useMemo:vf,useReducer:Yl,useRef:mf,useState:function(){return Yl(Vo)},useDebugValue:Ic,useDeferredValue:function(e){var t=it();return bf(t,se.memoizedState,e)},useTransition:function(){var e=Yl(Vo)[0],t=it().memoizedState;return[e,t]},useMutableSource:of,useSyncExternalStore:af,useId:wf,unstable_isNewReconciler:!1},p0={readContext:at,useCallback:yf,useContext:at,useEffect:_c,useImperativeHandle:hf,useInsertionEffect:ff,useLayoutEffect:pf,useMemo:vf,useReducer:Xl,useRef:mf,useState:function(){return Xl(Vo)},useDebugValue:Ic,useDeferredValue:function(e){var t=it();return se===null?t.memoizedState=e:bf(t,se.memoizedState,e)},useTransition:function(){var e=Xl(Vo)[0],t=it().memoizedState;return[e,t]},useMutableSource:of,useSyncExternalStore:af,useId:wf,unstable_isNewReconciler:!1};function mt(e,t){if(e&&e.defaultProps){t=K({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Rs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:K({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ni={isMounted:function(e){return(e=e._reactInternals)?Vn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ne(),o=bn(e),a=Gt(r,o);a.payload=t,n!=null&&(a.callback=n),t=yn(e,a,o),t!==null&&(ht(t,e,o,r),Ha(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ne(),o=bn(e),a=Gt(r,o);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=yn(e,a,o),t!==null&&(ht(t,e,o,r),Ha(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ne(),r=bn(e),o=Gt(n,r);o.tag=2,t!=null&&(o.callback=t),t=yn(e,o,r),t!==null&&(ht(t,e,r,n),Ha(t,e,r))}};function Mu(e,t,n,r,o,a,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,i):t.prototype&&t.prototype.isPureReactComponent?!Ao(n,r)||!Ao(o,a):!0}function Sf(e,t,n){var r=!1,o=kn,a=t.contextType;return typeof a=="object"&&a!==null?a=at(a):(o=Ae(t)?On:Ie.current,r=t.contextTypes,a=(r=r!=null)?zr(e,o):kn),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Ni,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=a),t}function Tu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ni.enqueueReplaceState(t,t.state,null)}function Ms(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},vc(e);var a=t.contextType;typeof a=="object"&&a!==null?o.context=at(a):(a=Ae(t)?On:Ie.current,o.context=zr(e,a)),o.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Rs(e,t,a,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Ni.enqueueReplaceState(o,o.state,null),gi(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Ur(e,t){try{var n="",r=t;do n+=Vh(r),r=r.return;while(r);var o=n}catch(a){o=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:o,digest:null}}function Jl(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ts(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var g0=typeof WeakMap=="function"?WeakMap:Map;function _f(e,t,n){n=Gt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){wi||(wi=!0,$s=r),Ts(e,t)},n}function If(e,t,n){n=Gt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){Ts(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){Ts(e,t),typeof r!="function"&&(vn===null?vn=new Set([this]):vn.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Uu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new g0;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=E0.bind(null,e,t,n),t.then(e,e))}function Au(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Ou(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Gt(-1,1),t.tag=2,yn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var h0=Zt.ReactCurrentOwner,Te=!1;function Pe(e,t,n,r){t.child=e===null?ef(t,null,n,r):Mr(t,e.child,n,r)}function ju(e,t,n,r,o){n=n.render;var a=t.ref;return Er(t,o),r=Cc(e,t,n,r,a,o),n=Sc(),e!==null&&!Te?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Ht(e,t,o)):(H&&n&&uc(t),t.flags|=1,Pe(e,t,r,o),t.child)}function Bu(e,t,n,r,o){if(e===null){var a=n.type;return typeof a=="function"&&!Mc(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,Df(e,t,a,r,o)):(e=Ja(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&o)===0){var i=a.memoizedProps;if(n=n.compare,n=n!==null?n:Ao,n(i,r)&&e.ref===t.ref)return Ht(e,t,o)}return t.flags|=1,e=wn(a,r),e.ref=t.ref,e.return=t,t.child=e}function Df(e,t,n,r,o){if(e!==null){var a=e.memoizedProps;if(Ao(a,r)&&e.ref===t.ref)if(Te=!1,t.pendingProps=r=a,(e.lanes&o)!==0)(e.flags&131072)!==0&&(Te=!0);else return t.lanes=e.lanes,Ht(e,t,o)}return Us(e,t,n,r,o)}function Lf(e,t,n){var r=t.pendingProps,o=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},q(Sr,qe),qe|=n;else{if((n&1073741824)===0)return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,q(Sr,qe),qe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:n,q(Sr,qe),qe|=r}else a!==null?(r=a.baseLanes|n,t.memoizedState=null):r=n,q(Sr,qe),qe|=r;return Pe(e,t,o,n),t.child}function Ef(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Us(e,t,n,r,o){var a=Ae(n)?On:Ie.current;return a=zr(t,a),Er(t,o),n=Cc(e,t,n,r,a,o),r=Sc(),e!==null&&!Te?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Ht(e,t,o)):(H&&r&&uc(t),t.flags|=1,Pe(e,t,n,o),t.child)}function Fu(e,t,n,r,o){if(Ae(n)){var a=!0;di(t)}else a=!1;if(Er(t,o),t.stateNode===null)Ka(e,t),Sf(t,n,r),Ms(t,n,r,o),r=!0;else if(e===null){var i=t.stateNode,l=t.memoizedProps;i.props=l;var s=i.context,c=n.contextType;typeof c=="object"&&c!==null?c=at(c):(c=Ae(n)?On:Ie.current,c=zr(t,c));var u=n.getDerivedStateFromProps,f=typeof u=="function"||typeof i.getSnapshotBeforeUpdate=="function";f||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==r||s!==c)&&Tu(t,i,r,c),sn=!1;var g=t.memoizedState;i.state=g,gi(t,r,i,o),s=t.memoizedState,l!==r||g!==s||Ue.current||sn?(typeof u=="function"&&(Rs(t,n,u,r),s=t.memoizedState),(l=sn||Mu(t,n,l,r,g,s,c))?(f||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),i.props=r,i.state=s,i.context=c,r=l):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,nf(e,t),l=t.memoizedProps,c=t.type===t.elementType?l:mt(t.type,l),i.props=c,f=t.pendingProps,g=i.context,s=n.contextType,typeof s=="object"&&s!==null?s=at(s):(s=Ae(n)?On:Ie.current,s=zr(t,s));var h=n.getDerivedStateFromProps;(u=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==f||g!==s)&&Tu(t,i,r,s),sn=!1,g=t.memoizedState,i.state=g,gi(t,r,i,o);var w=t.memoizedState;l!==f||g!==w||Ue.current||sn?(typeof h=="function"&&(Rs(t,n,h,r),w=t.memoizedState),(c=sn||Mu(t,n,c,r,g,w,s)||!1)?(u||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,w,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,w,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=w),i.props=r,i.state=w,i.context=s,r=c):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return As(e,t,n,r,a,o)}function As(e,t,n,r,o,a){Ef(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return o&&Iu(t,n,!1),Ht(e,t,a);r=t.stateNode,h0.current=t;var l=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Mr(t,e.child,null,a),t.child=Mr(t,null,l,a)):Pe(e,t,l,a),t.memoizedState=r.state,o&&Iu(t,n,!0),t.child}function Pf(e){var t=e.stateNode;t.pendingContext?_u(e,t.pendingContext,t.pendingContext!==t.context):t.context&&_u(e,t.context,!1),bc(e,t.containerInfo)}function qu(e,t,n,r,o){return Rr(),fc(o),t.flags|=256,Pe(e,t,n,r),t.child}var Os={dehydrated:null,treeContext:null,retryLane:0};function js(e){return{baseLanes:e,cachePool:null,transitions:null}}function Nf(e,t,n){var r=t.pendingProps,o=Z.current,a=!1,i=(t.flags&128)!==0,l;if((l=i)||(l=e!==null&&e.memoizedState===null?!1:(o&2)!==0),l?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),q(Z,o&1),e===null)return Ns(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=r.children,e=r.fallback,a?(r=t.mode,a=t.child,i={mode:"hidden",children:i},(r&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=i):a=Mi(i,r,0,null),e=An(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=js(n),t.memoizedState=Os,e):Dc(t,i));if(o=e.memoizedState,o!==null&&(l=o.dehydrated,l!==null))return y0(e,t,i,r,l,o,n);if(a){a=r.fallback,i=t.mode,o=e.child,l=o.sibling;var s={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=wn(o,s),r.subtreeFlags=o.subtreeFlags&14680064),l!==null?a=wn(l,a):(a=An(a,i,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,i=e.child.memoizedState,i=i===null?js(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},a.memoizedState=i,a.childLanes=e.childLanes&~n,t.memoizedState=Os,r}return a=e.child,e=a.sibling,r=wn(a,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Dc(e,t){return t=Mi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Fa(e,t,n,r){return r!==null&&fc(r),Mr(t,e.child,null,n),e=Dc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function y0(e,t,n,r,o,a,i){if(n)return t.flags&256?(t.flags&=-257,r=Jl(Error(I(422))),Fa(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=r.fallback,o=t.mode,r=Mi({mode:"visible",children:r.children},o,0,null),a=An(a,o,i,null),a.flags|=2,r.return=t,a.return=t,r.sibling=a,t.child=r,(t.mode&1)!==0&&Mr(t,e.child,null,i),t.child.memoizedState=js(i),t.memoizedState=Os,a);if((t.mode&1)===0)return Fa(e,t,i,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,a=Error(I(419)),r=Jl(a,r,void 0),Fa(e,t,i,r)}if(l=(i&e.childLanes)!==0,Te||l){if(r=fe,r!==null){switch(i&-i){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|i))!==0?0:o,o!==0&&o!==a.retryLane&&(a.retryLane=o,Wt(e,o),ht(r,e,o,-1))}return Rc(),r=Jl(Error(I(421))),Fa(e,t,i,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=P0.bind(null,e),o._reactRetry=t,null):(e=a.treeContext,Ge=hn(o.nextSibling),Ve=t,H=!0,pt=null,e!==null&&(tt[nt++]=Ft,tt[nt++]=qt,tt[nt++]=jn,Ft=e.id,qt=e.overflow,jn=t),t=Dc(t,r.children),t.flags|=4096,t)}function Gu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),zs(e.return,t,n)}function es(e,t,n,r,o){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=o)}function zf(e,t,n){var r=t.pendingProps,o=r.revealOrder,a=r.tail;if(Pe(e,t,r.children,n),r=Z.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Gu(e,n,t);else if(e.tag===19)Gu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(q(Z,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&hi(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),es(t,!1,o,n,a);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&hi(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}es(t,!0,n,null,a);break;case"together":es(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ka(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ht(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Fn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(I(153));if(t.child!==null){for(e=t.child,n=wn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=wn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function v0(e,t,n){switch(t.tag){case 3:Pf(t),Rr();break;case 5:rf(t);break;case 1:Ae(t.type)&&di(t);break;case 4:bc(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;q(fi,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(q(Z,Z.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Nf(e,t,n):(q(Z,Z.current&1),e=Ht(e,t,n),e!==null?e.sibling:null);q(Z,Z.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return zf(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),q(Z,Z.current),r)break;return null;case 22:case 23:return t.lanes=0,Lf(e,t,n)}return Ht(e,t,n)}var Rf,Bs,Mf,Tf;Rf=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Bs=function(){};Mf=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,Tn(Nt.current);var a=null;switch(n){case"input":o=ss(e,o),r=ss(e,r),a=[];break;case"select":o=K({},o,{value:void 0}),r=K({},r,{value:void 0}),a=[];break;case"textarea":o=us(e,o),r=us(e,r),a=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=si)}fs(n,r);var i;n=null;for(c in o)if(!r.hasOwnProperty(c)&&o.hasOwnProperty(c)&&o[c]!=null)if(c==="style"){var l=o[c];for(i in l)l.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Po.hasOwnProperty(c)?a||(a=[]):(a=a||[]).push(c,null));for(c in r){var s=r[c];if(l=o?.[c],r.hasOwnProperty(c)&&s!==l&&(s!=null||l!=null))if(c==="style")if(l){for(i in l)!l.hasOwnProperty(i)||s&&s.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in s)s.hasOwnProperty(i)&&l[i]!==s[i]&&(n||(n={}),n[i]=s[i])}else n||(a||(a=[]),a.push(c,n)),n=s;else c==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,l=l?l.__html:void 0,s!=null&&l!==s&&(a=a||[]).push(c,s)):c==="children"?typeof s!="string"&&typeof s!="number"||(a=a||[]).push(c,""+s):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Po.hasOwnProperty(c)?(s!=null&&c==="onScroll"&&V("scroll",e),a||l===s||(a=[])):(a=a||[]).push(c,s))}n&&(a=a||[]).push("style",n);var c=a;(t.updateQueue=c)&&(t.flags|=4)}};Tf=function(e,t,n,r){n!==r&&(t.flags|=4)};function po(e,t){if(!H)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Se(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function b0(e,t,n){var r=t.pendingProps;switch(mc(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Se(t),null;case 1:return Ae(t.type)&&ci(),Se(t),null;case 3:return r=t.stateNode,Tr(),$(Ue),$(Ie),xc(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(ja(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,pt!==null&&(Zs(pt),pt=null))),Bs(e,t),Se(t),null;case 5:wc(t);var o=Tn(qo.current);if(n=t.type,e!==null&&t.stateNode!=null)Mf(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(I(166));return Se(t),null}if(e=Tn(Nt.current),ja(t)){r=t.stateNode,n=t.type;var a=t.memoizedProps;switch(r[Et]=t,r[Bo]=a,e=(t.mode&1)!==0,n){case"dialog":V("cancel",r),V("close",r);break;case"iframe":case"object":case"embed":V("load",r);break;case"video":case"audio":for(o=0;o<wo.length;o++)V(wo[o],r);break;case"source":V("error",r);break;case"img":case"image":case"link":V("error",r),V("load",r);break;case"details":V("toggle",r);break;case"input":Yd(r,a),V("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},V("invalid",r);break;case"textarea":Jd(r,a),V("invalid",r)}fs(n,a),o=null;for(var i in a)if(a.hasOwnProperty(i)){var l=a[i];i==="children"?typeof l=="string"?r.textContent!==l&&(a.suppressHydrationWarning!==!0&&Oa(r.textContent,l,e),o=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(a.suppressHydrationWarning!==!0&&Oa(r.textContent,l,e),o=["children",""+l]):Po.hasOwnProperty(i)&&l!=null&&i==="onScroll"&&V("scroll",r)}switch(n){case"input":Ia(r),Xd(r,a,!0);break;case"textarea":Ia(r),eu(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=si)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=sm(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Et]=t,e[Bo]=r,Rf(e,t,!1,!1),t.stateNode=e;e:{switch(i=ps(n,r),n){case"dialog":V("cancel",e),V("close",e),o=r;break;case"iframe":case"object":case"embed":V("load",e),o=r;break;case"video":case"audio":for(o=0;o<wo.length;o++)V(wo[o],e);o=r;break;case"source":V("error",e),o=r;break;case"img":case"image":case"link":V("error",e),V("load",e),o=r;break;case"details":V("toggle",e),o=r;break;case"input":Yd(e,r),o=ss(e,r),V("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=K({},r,{value:void 0}),V("invalid",e);break;case"textarea":Jd(e,r),o=us(e,r),V("invalid",e);break;default:o=r}fs(n,o),l=o;for(a in l)if(l.hasOwnProperty(a)){var s=l[a];a==="style"?um(e,s):a==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&cm(e,s)):a==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&No(e,s):typeof s=="number"&&No(e,""+s):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Po.hasOwnProperty(a)?s!=null&&a==="onScroll"&&V("scroll",e):s!=null&&Ys(e,a,s,i))}switch(n){case"input":Ia(e),Xd(e,r,!1);break;case"textarea":Ia(e),eu(e);break;case"option":r.value!=null&&e.setAttribute("value",""+xn(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?_r(e,!!r.multiple,a,!1):r.defaultValue!=null&&_r(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=si)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Se(t),null;case 6:if(e&&t.stateNode!=null)Tf(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(I(166));if(n=Tn(qo.current),Tn(Nt.current),ja(t)){if(r=t.stateNode,n=t.memoizedProps,r[Et]=t,(a=r.nodeValue!==n)&&(e=Ve,e!==null))switch(e.tag){case 3:Oa(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Oa(r.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Et]=t,t.stateNode=r}return Se(t),null;case 13:if($(Z),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(H&&Ge!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Xm(),Rr(),t.flags|=98560,a=!1;else if(a=ja(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(I(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(I(317));a[Et]=t}else Rr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Se(t),a=!1}else pt!==null&&(Zs(pt),pt=null),a=!0;if(!a)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Z.current&1)!==0?ce===0&&(ce=3):Rc())),t.updateQueue!==null&&(t.flags|=4),Se(t),null);case 4:return Tr(),Bs(e,t),e===null&&Oo(t.stateNode.containerInfo),Se(t),null;case 10:return hc(t.type._context),Se(t),null;case 17:return Ae(t.type)&&ci(),Se(t),null;case 19:if($(Z),a=t.memoizedState,a===null)return Se(t),null;if(r=(t.flags&128)!==0,i=a.rendering,i===null)if(r)po(a,!1);else{if(ce!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=hi(e),i!==null){for(t.flags|=128,po(a,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)a=n,e=r,a.flags&=14680066,i=a.alternate,i===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,a.type=i.type,e=i.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return q(Z,Z.current&1|2),t.child}e=e.sibling}a.tail!==null&&J()>Ar&&(t.flags|=128,r=!0,po(a,!1),t.lanes=4194304)}else{if(!r)if(e=hi(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),po(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!H)return Se(t),null}else 2*J()-a.renderingStartTime>Ar&&n!==1073741824&&(t.flags|=128,r=!0,po(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(n=a.last,n!==null?n.sibling=i:t.child=i,a.last=i)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=J(),t.sibling=null,n=Z.current,q(Z,r?n&1|2:n&1),t):(Se(t),null);case 22:case 23:return zc(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(qe&1073741824)!==0&&(Se(t),t.subtreeFlags&6&&(t.flags|=8192)):Se(t),null;case 24:return null;case 25:return null}throw Error(I(156,t.tag))}function w0(e,t){switch(mc(t),t.tag){case 1:return Ae(t.type)&&ci(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Tr(),$(Ue),$(Ie),xc(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return wc(t),null;case 13:if($(Z),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(I(340));Rr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return $(Z),null;case 4:return Tr(),null;case 10:return hc(t.type._context),null;case 22:case 23:return zc(),null;case 24:return null;default:return null}}var qa=!1,_e=!1,x0=typeof WeakSet=="function"?WeakSet:Set,D=null;function Cr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){X(e,t,r)}else n.current=null}function Fs(e,t,n){try{n()}catch(r){X(e,t,r)}}var Vu=!1;function k0(e,t){if(Ss=ai,e=jm(),dc(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var i=0,l=-1,s=-1,c=0,u=0,f=e,g=null;t:for(;;){for(var h;f!==n||o!==0&&f.nodeType!==3||(l=i+o),f!==a||r!==0&&f.nodeType!==3||(s=i+r),f.nodeType===3&&(i+=f.nodeValue.length),(h=f.firstChild)!==null;)g=f,f=h;for(;;){if(f===e)break t;if(g===n&&++c===o&&(l=i),g===a&&++u===r&&(s=i),(h=f.nextSibling)!==null)break;f=g,g=f.parentNode}f=h}n=l===-1||s===-1?null:{start:l,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(_s={focusedElem:e,selectionRange:n},ai=!1,D=t;D!==null;)if(t=D,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,D=e;else for(;D!==null;){t=D;try{var w=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(w!==null){var v=w.memoizedProps,S=w.memoizedState,m=t.stateNode,d=m.getSnapshotBeforeUpdate(t.elementType===t.type?v:mt(t.type,v),S);m.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(I(163))}}catch(y){X(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,D=e;break}D=t.return}return w=Vu,Vu=!1,w}function Do(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var a=o.destroy;o.destroy=void 0,a!==void 0&&Fs(t,n,a)}o=o.next}while(o!==r)}}function zi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function qs(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t=="function"?t(e):t.current=e}}function Uf(e){var t=e.alternate;t!==null&&(e.alternate=null,Uf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Et],delete t[Bo],delete t[Ls],delete t[o0],delete t[a0])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Af(e){return e.tag===5||e.tag===3||e.tag===4}function $u(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Af(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Gs(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=si));else if(r!==4&&(e=e.child,e!==null))for(Gs(e,t,n),e=e.sibling;e!==null;)Gs(e,t,n),e=e.sibling}function Vs(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Vs(e,t,n),e=e.sibling;e!==null;)Vs(e,t,n),e=e.sibling}var ve=null,ft=!1;function an(e,t,n){for(n=n.child;n!==null;)Of(e,t,n),n=n.sibling}function Of(e,t,n){if(Pt&&typeof Pt.onCommitFiberUnmount=="function")try{Pt.onCommitFiberUnmount(Si,n)}catch{}switch(n.tag){case 5:_e||Cr(n,t);case 6:var r=ve,o=ft;ve=null,an(e,t,n),ve=r,ft=o,ve!==null&&(ft?(e=ve,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ve.removeChild(n.stateNode));break;case 18:ve!==null&&(ft?(e=ve,n=n.stateNode,e.nodeType===8?Hl(e.parentNode,n):e.nodeType===1&&Hl(e,n),To(e)):Hl(ve,n.stateNode));break;case 4:r=ve,o=ft,ve=n.stateNode.containerInfo,ft=!0,an(e,t,n),ve=r,ft=o;break;case 0:case 11:case 14:case 15:if(!_e&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var a=o,i=a.destroy;a=a.tag,i!==void 0&&((a&2)!==0||(a&4)!==0)&&Fs(n,t,i),o=o.next}while(o!==r)}an(e,t,n);break;case 1:if(!_e&&(Cr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){X(n,t,l)}an(e,t,n);break;case 21:an(e,t,n);break;case 22:n.mode&1?(_e=(r=_e)||n.memoizedState!==null,an(e,t,n),_e=r):an(e,t,n);break;default:an(e,t,n)}}function Wu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new x0),t.forEach(function(r){var o=N0.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function ut(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var a=e,i=t,l=i;e:for(;l!==null;){switch(l.tag){case 5:ve=l.stateNode,ft=!1;break e;case 3:ve=l.stateNode.containerInfo,ft=!0;break e;case 4:ve=l.stateNode.containerInfo,ft=!0;break e}l=l.return}if(ve===null)throw Error(I(160));Of(a,i,o),ve=null,ft=!1;var s=o.alternate;s!==null&&(s.return=null),o.return=null}catch(c){X(o,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)jf(t,e),t=t.sibling}function jf(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ut(t,e),Dt(e),r&4){try{Do(3,e,e.return),zi(3,e)}catch(v){X(e,e.return,v)}try{Do(5,e,e.return)}catch(v){X(e,e.return,v)}}break;case 1:ut(t,e),Dt(e),r&512&&n!==null&&Cr(n,n.return);break;case 5:if(ut(t,e),Dt(e),r&512&&n!==null&&Cr(n,n.return),e.flags&32){var o=e.stateNode;try{No(o,"")}catch(v){X(e,e.return,v)}}if(r&4&&(o=e.stateNode,o!=null)){var a=e.memoizedProps,i=n!==null?n.memoizedProps:a,l=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{l==="input"&&a.type==="radio"&&a.name!=null&&im(o,a),ps(l,i);var c=ps(l,a);for(i=0;i<s.length;i+=2){var u=s[i],f=s[i+1];u==="style"?um(o,f):u==="dangerouslySetInnerHTML"?cm(o,f):u==="children"?No(o,f):Ys(o,u,f,c)}switch(l){case"input":cs(o,a);break;case"textarea":lm(o,a);break;case"select":var g=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!a.multiple;var h=a.value;h!=null?_r(o,!!a.multiple,h,!1):g!==!!a.multiple&&(a.defaultValue!=null?_r(o,!!a.multiple,a.defaultValue,!0):_r(o,!!a.multiple,a.multiple?[]:"",!1))}o[Bo]=a}catch(v){X(e,e.return,v)}}break;case 6:if(ut(t,e),Dt(e),r&4){if(e.stateNode===null)throw Error(I(162));o=e.stateNode,a=e.memoizedProps;try{o.nodeValue=a}catch(v){X(e,e.return,v)}}break;case 3:if(ut(t,e),Dt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{To(t.containerInfo)}catch(v){X(e,e.return,v)}break;case 4:ut(t,e),Dt(e);break;case 13:ut(t,e),Dt(e),o=e.child,o.flags&8192&&(a=o.memoizedState!==null,o.stateNode.isHidden=a,!a||o.alternate!==null&&o.alternate.memoizedState!==null||(Pc=J())),r&4&&Wu(e);break;case 22:if(u=n!==null&&n.memoizedState!==null,e.mode&1?(_e=(c=_e)||u,ut(t,e),_e=c):ut(t,e),Dt(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!u&&(e.mode&1)!==0)for(D=e,u=e.child;u!==null;){for(f=D=u;D!==null;){switch(g=D,h=g.child,g.tag){case 0:case 11:case 14:case 15:Do(4,g,g.return);break;case 1:Cr(g,g.return);var w=g.stateNode;if(typeof w.componentWillUnmount=="function"){r=g,n=g.return;try{t=r,w.props=t.memoizedProps,w.state=t.memoizedState,w.componentWillUnmount()}catch(v){X(r,n,v)}}break;case 5:Cr(g,g.return);break;case 22:if(g.memoizedState!==null){Zu(f);continue}}h!==null?(h.return=g,D=h):Zu(f)}u=u.sibling}e:for(u=null,f=e;;){if(f.tag===5){if(u===null){u=f;try{o=f.stateNode,c?(a=o.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(l=f.stateNode,s=f.memoizedProps.style,i=s!=null&&s.hasOwnProperty("display")?s.display:null,l.style.display=dm("display",i))}catch(v){X(e,e.return,v)}}}else if(f.tag===6){if(u===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(v){X(e,e.return,v)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break e;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;u===f&&(u=null),f=f.return}u===f&&(u=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:ut(t,e),Dt(e),r&4&&Wu(e);break;case 21:break;default:ut(t,e),Dt(e)}}function Dt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Af(n)){var r=n;break e}n=n.return}throw Error(I(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(No(o,""),r.flags&=-33);var a=$u(e);Vs(e,a,o);break;case 3:case 4:var i=r.stateNode.containerInfo,l=$u(e);Gs(e,l,i);break;default:throw Error(I(161))}}catch(s){X(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function C0(e,t,n){D=e,Bf(e,t,n)}function Bf(e,t,n){for(var r=(e.mode&1)!==0;D!==null;){var o=D,a=o.child;if(o.tag===22&&r){var i=o.memoizedState!==null||qa;if(!i){var l=o.alternate,s=l!==null&&l.memoizedState!==null||_e;l=qa;var c=_e;if(qa=i,(_e=s)&&!c)for(D=o;D!==null;)i=D,s=i.child,i.tag===22&&i.memoizedState!==null?Qu(o):s!==null?(s.return=i,D=s):Qu(o);for(;a!==null;)D=a,Bf(a,t,n),a=a.sibling;D=o,qa=l,_e=c}Hu(e,t,n)}else(o.subtreeFlags&8772)!==0&&a!==null?(a.return=o,D=a):Hu(e,t,n)}}function Hu(e){for(;D!==null;){var t=D;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:_e||zi(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!_e)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:mt(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Nu(t,a,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Nu(t,i,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var f=u.dehydrated;f!==null&&To(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(I(163))}_e||t.flags&512&&qs(t)}catch(g){X(t,t.return,g)}}if(t===e){D=null;break}if(n=t.sibling,n!==null){n.return=t.return,D=n;break}D=t.return}}function Zu(e){for(;D!==null;){var t=D;if(t===e){D=null;break}var n=t.sibling;if(n!==null){n.return=t.return,D=n;break}D=t.return}}function Qu(e){for(;D!==null;){var t=D;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{zi(4,t)}catch(s){X(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(s){X(t,o,s)}}var a=t.return;try{qs(t)}catch(s){X(t,a,s)}break;case 5:var i=t.return;try{qs(t)}catch(s){X(t,i,s)}}}catch(s){X(t,t.return,s)}if(t===e){D=null;break}var l=t.sibling;if(l!==null){l.return=t.return,D=l;break}D=t.return}}var S0=Math.ceil,bi=Zt.ReactCurrentDispatcher,Lc=Zt.ReactCurrentOwner,ot=Zt.ReactCurrentBatchConfig,M=0,fe=null,re=null,be=0,qe=0,Sr=Sn(0),ce=0,Wo=null,Fn=0,Ri=0,Ec=0,Lo=null,Me=null,Pc=0,Ar=1/0,jt=null,wi=!1,$s=null,vn=null,Ga=!1,mn=null,xi=0,Eo=0,Ws=null,Ya=-1,Xa=0;function Ne(){return(M&6)!==0?J():Ya!==-1?Ya:Ya=J()}function bn(e){return(e.mode&1)===0?1:(M&2)!==0&&be!==0?be&-be:l0.transition!==null?(Xa===0&&(Xa=Cm()),Xa):(e=O,e!==0||(e=window.event,e=e===void 0?16:Pm(e.type)),e)}function ht(e,t,n,r){if(50<Eo)throw Eo=0,Ws=null,Error(I(185));Ho(e,n,r),((M&2)===0||e!==fe)&&(e===fe&&((M&2)===0&&(Ri|=n),ce===4&&dn(e,be)),Oe(e,r),n===1&&M===0&&(t.mode&1)===0&&(Ar=J()+500,Ei&&_n()))}function Oe(e,t){var n=e.callbackNode;cy(e,t);var r=oi(e,e===fe?be:0);if(r===0)n!==null&&ru(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ru(n),t===1)e.tag===0?i0(Ku.bind(null,e)):Qm(Ku.bind(null,e)),n0(function(){(M&6)===0&&_n()}),n=null;else{switch(Sm(r)){case 1:n=nc;break;case 4:n=xm;break;case 16:n=ri;break;case 536870912:n=km;break;default:n=ri}n=Zf(n,Ff.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Ff(e,t){if(Ya=-1,Xa=0,(M&6)!==0)throw Error(I(327));var n=e.callbackNode;if(Pr()&&e.callbackNode!==n)return null;var r=oi(e,e===fe?be:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=ki(e,r);else{t=r;var o=M;M|=2;var a=Gf();(fe!==e||be!==t)&&(jt=null,Ar=J()+500,Un(e,t));do try{D0();break}catch(l){qf(e,l)}while(!0);gc(),bi.current=a,M=o,re!==null?t=0:(fe=null,be=0,t=ce)}if(t!==0){if(t===2&&(o=bs(e),o!==0&&(r=o,t=Hs(e,o))),t===1)throw n=Wo,Un(e,0),dn(e,r),Oe(e,J()),n;if(t===6)dn(e,r);else{if(o=e.current.alternate,(r&30)===0&&!_0(o)&&(t=ki(e,r),t===2&&(a=bs(e),a!==0&&(r=a,t=Hs(e,a))),t===1))throw n=Wo,Un(e,0),dn(e,r),Oe(e,J()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(I(345));case 2:zn(e,Me,jt);break;case 3:if(dn(e,r),(r&130023424)===r&&(t=Pc+500-J(),10<t)){if(oi(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){Ne(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Ds(zn.bind(null,e,Me,jt),t);break}zn(e,Me,jt);break;case 4:if(dn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var i=31-gt(r);a=1<<i,i=t[i],i>o&&(o=i),r&=~a}if(r=o,r=J()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*S0(r/1960))-r,10<r){e.timeoutHandle=Ds(zn.bind(null,e,Me,jt),r);break}zn(e,Me,jt);break;case 5:zn(e,Me,jt);break;default:throw Error(I(329))}}}return Oe(e,J()),e.callbackNode===n?Ff.bind(null,e):null}function Hs(e,t){var n=Lo;return e.current.memoizedState.isDehydrated&&(Un(e,t).flags|=256),e=ki(e,t),e!==2&&(t=Me,Me=n,t!==null&&Zs(t)),e}function Zs(e){Me===null?Me=e:Me.push.apply(Me,e)}function _0(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],a=o.getSnapshot;o=o.value;try{if(!yt(a(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function dn(e,t){for(t&=~Ec,t&=~Ri,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-gt(t),r=1<<n;e[n]=-1,t&=~r}}function Ku(e){if((M&6)!==0)throw Error(I(327));Pr();var t=oi(e,0);if((t&1)===0)return Oe(e,J()),null;var n=ki(e,t);if(e.tag!==0&&n===2){var r=bs(e);r!==0&&(t=r,n=Hs(e,r))}if(n===1)throw n=Wo,Un(e,0),dn(e,t),Oe(e,J()),n;if(n===6)throw Error(I(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,zn(e,Me,jt),Oe(e,J()),null}function Nc(e,t){var n=M;M|=1;try{return e(t)}finally{M=n,M===0&&(Ar=J()+500,Ei&&_n())}}function qn(e){mn!==null&&mn.tag===0&&(M&6)===0&&Pr();var t=M;M|=1;var n=ot.transition,r=O;try{if(ot.transition=null,O=1,e)return e()}finally{O=r,ot.transition=n,M=t,(M&6)===0&&_n()}}function zc(){qe=Sr.current,$(Sr)}function Un(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,t0(n)),re!==null)for(n=re.return;n!==null;){var r=n;switch(mc(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ci();break;case 3:Tr(),$(Ue),$(Ie),xc();break;case 5:wc(r);break;case 4:Tr();break;case 13:$(Z);break;case 19:$(Z);break;case 10:hc(r.type._context);break;case 22:case 23:zc()}n=n.return}if(fe=e,re=e=wn(e.current,null),be=qe=t,ce=0,Wo=null,Ec=Ri=Fn=0,Me=Lo=null,Mn!==null){for(t=0;t<Mn.length;t++)if(n=Mn[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,a=n.pending;if(a!==null){var i=a.next;a.next=o,r.next=i}n.pending=r}Mn=null}return e}function qf(e,t){do{var n=re;try{if(gc(),Za.current=vi,yi){for(var r=Q.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}yi=!1}if(Bn=0,me=se=Q=null,Io=!1,Go=0,Lc.current=null,n===null||n.return===null){ce=1,Wo=t,re=null;break}e:{var a=e,i=n.return,l=n,s=t;if(t=be,l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=s,u=l,f=u.tag;if((u.mode&1)===0&&(f===0||f===11||f===15)){var g=u.alternate;g?(u.updateQueue=g.updateQueue,u.memoizedState=g.memoizedState,u.lanes=g.lanes):(u.updateQueue=null,u.memoizedState=null)}var h=Au(i);if(h!==null){h.flags&=-257,Ou(h,i,l,a,t),h.mode&1&&Uu(a,c,t),t=h,s=c;var w=t.updateQueue;if(w===null){var v=new Set;v.add(s),t.updateQueue=v}else w.add(s);break e}else{if((t&1)===0){Uu(a,c,t),Rc();break e}s=Error(I(426))}}else if(H&&l.mode&1){var S=Au(i);if(S!==null){(S.flags&65536)===0&&(S.flags|=256),Ou(S,i,l,a,t),fc(Ur(s,l));break e}}a=s=Ur(s,l),ce!==4&&(ce=2),Lo===null?Lo=[a]:Lo.push(a),a=i;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var m=_f(a,s,t);Pu(a,m);break e;case 1:l=s;var d=a.type,p=a.stateNode;if((a.flags&128)===0&&(typeof d.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(vn===null||!vn.has(p)))){a.flags|=65536,t&=-t,a.lanes|=t;var y=If(a,l,t);Pu(a,y);break e}}a=a.return}while(a!==null)}$f(n)}catch(x){t=x,re===n&&n!==null&&(re=n=n.return);continue}break}while(!0)}function Gf(){var e=bi.current;return bi.current=vi,e===null?vi:e}function Rc(){(ce===0||ce===3||ce===2)&&(ce=4),fe===null||(Fn&268435455)===0&&(Ri&268435455)===0||dn(fe,be)}function ki(e,t){var n=M;M|=2;var r=Gf();(fe!==e||be!==t)&&(jt=null,Un(e,t));do try{I0();break}catch(o){qf(e,o)}while(!0);if(gc(),M=n,bi.current=r,re!==null)throw Error(I(261));return fe=null,be=0,ce}function I0(){for(;re!==null;)Vf(re)}function D0(){for(;re!==null&&!ey();)Vf(re)}function Vf(e){var t=Hf(e.alternate,e,qe);e.memoizedProps=e.pendingProps,t===null?$f(e):re=t,Lc.current=null}function $f(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=b0(n,t,qe),n!==null){re=n;return}}else{if(n=w0(n,t),n!==null){n.flags&=32767,re=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ce=6,re=null;return}}if(t=t.sibling,t!==null){re=t;return}re=t=e}while(t!==null);ce===0&&(ce=5)}function zn(e,t,n){var r=O,o=ot.transition;try{ot.transition=null,O=1,L0(e,t,n,r)}finally{ot.transition=o,O=r}return null}function L0(e,t,n,r){do Pr();while(mn!==null);if((M&6)!==0)throw Error(I(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(I(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(dy(e,a),e===fe&&(re=fe=null,be=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Ga||(Ga=!0,Zf(ri,function(){return Pr(),null})),a=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||a){a=ot.transition,ot.transition=null;var i=O;O=1;var l=M;M|=4,Lc.current=null,k0(e,n),jf(n,e),Ky(_s),ai=!!Ss,_s=Ss=null,e.current=n,C0(n,e,o),ty(),M=l,O=i,ot.transition=a}else e.current=n;if(Ga&&(Ga=!1,mn=e,xi=o),a=e.pendingLanes,a===0&&(vn=null),oy(n.stateNode,r),Oe(e,J()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(wi)throw wi=!1,e=$s,$s=null,e;return(xi&1)!==0&&e.tag!==0&&Pr(),a=e.pendingLanes,(a&1)!==0?e===Ws?Eo++:(Eo=0,Ws=e):Eo=0,_n(),null}function Pr(){if(mn!==null){var e=Sm(xi),t=ot.transition,n=O;try{if(ot.transition=null,O=16>e?16:e,mn===null)var r=!1;else{if(e=mn,mn=null,xi=0,(M&6)!==0)throw Error(I(331));var o=M;for(M|=4,D=e.current;D!==null;){var a=D,i=a.child;if((D.flags&16)!==0){var l=a.deletions;if(l!==null){for(var s=0;s<l.length;s++){var c=l[s];for(D=c;D!==null;){var u=D;switch(u.tag){case 0:case 11:case 15:Do(8,u,a)}var f=u.child;if(f!==null)f.return=u,D=f;else for(;D!==null;){u=D;var g=u.sibling,h=u.return;if(Uf(u),u===c){D=null;break}if(g!==null){g.return=h,D=g;break}D=h}}}var w=a.alternate;if(w!==null){var v=w.child;if(v!==null){w.child=null;do{var S=v.sibling;v.sibling=null,v=S}while(v!==null)}}D=a}}if((a.subtreeFlags&2064)!==0&&i!==null)i.return=a,D=i;else e:for(;D!==null;){if(a=D,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:Do(9,a,a.return)}var m=a.sibling;if(m!==null){m.return=a.return,D=m;break e}D=a.return}}var d=e.current;for(D=d;D!==null;){i=D;var p=i.child;if((i.subtreeFlags&2064)!==0&&p!==null)p.return=i,D=p;else e:for(i=d;D!==null;){if(l=D,(l.flags&2048)!==0)try{switch(l.tag){case 0:case 11:case 15:zi(9,l)}}catch(x){X(l,l.return,x)}if(l===i){D=null;break e}var y=l.sibling;if(y!==null){y.return=l.return,D=y;break e}D=l.return}}if(M=o,_n(),Pt&&typeof Pt.onPostCommitFiberRoot=="function")try{Pt.onPostCommitFiberRoot(Si,e)}catch{}r=!0}return r}finally{O=n,ot.transition=t}}return!1}function Yu(e,t,n){t=Ur(n,t),t=_f(e,t,1),e=yn(e,t,1),t=Ne(),e!==null&&(Ho(e,1,t),Oe(e,t))}function X(e,t,n){if(e.tag===3)Yu(e,e,n);else for(;t!==null;){if(t.tag===3){Yu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(vn===null||!vn.has(r))){e=Ur(n,e),e=If(t,e,1),t=yn(t,e,1),e=Ne(),t!==null&&(Ho(t,1,e),Oe(t,e));break}}t=t.return}}function E0(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Ne(),e.pingedLanes|=e.suspendedLanes&n,fe===e&&(be&n)===n&&(ce===4||ce===3&&(be&130023424)===be&&500>J()-Pc?Un(e,0):Ec|=n),Oe(e,t)}function Wf(e,t){t===0&&((e.mode&1)===0?t=1:(t=Ea,Ea<<=1,(Ea&130023424)===0&&(Ea=4194304)));var n=Ne();e=Wt(e,t),e!==null&&(Ho(e,t,n),Oe(e,n))}function P0(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Wf(e,n)}function N0(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(I(314))}r!==null&&r.delete(t),Wf(e,n)}var Hf;Hf=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ue.current)Te=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Te=!1,v0(e,t,n);Te=(e.flags&131072)!==0}else Te=!1,H&&(t.flags&1048576)!==0&&Km(t,mi,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Ka(e,t),e=t.pendingProps;var o=zr(t,Ie.current);Er(t,n),o=Cc(null,t,r,e,o,n);var a=Sc();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ae(r)?(a=!0,di(t)):a=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,vc(t),o.updater=Ni,t.stateNode=o,o._reactInternals=t,Ms(t,r,e,n),t=As(null,t,r,!0,a,n)):(t.tag=0,H&&a&&uc(t),Pe(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Ka(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=R0(r),e=mt(r,e),o){case 0:t=Us(null,t,r,e,n);break e;case 1:t=Fu(null,t,r,e,n);break e;case 11:t=ju(null,t,r,e,n);break e;case 14:t=Bu(null,t,r,mt(r.type,e),n);break e}throw Error(I(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:mt(r,o),Us(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:mt(r,o),Fu(e,t,r,o,n);case 3:e:{if(Pf(t),e===null)throw Error(I(387));r=t.pendingProps,a=t.memoizedState,o=a.element,nf(e,t),gi(t,r,null,n);var i=t.memoizedState;if(r=i.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){o=Ur(Error(I(423)),t),t=qu(e,t,r,n,o);break e}else if(r!==o){o=Ur(Error(I(424)),t),t=qu(e,t,r,n,o);break e}else for(Ge=hn(t.stateNode.containerInfo.firstChild),Ve=t,H=!0,pt=null,n=ef(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Rr(),r===o){t=Ht(e,t,n);break e}Pe(e,t,r,n)}t=t.child}return t;case 5:return rf(t),e===null&&Ns(t),r=t.type,o=t.pendingProps,a=e!==null?e.memoizedProps:null,i=o.children,Is(r,o)?i=null:a!==null&&Is(r,a)&&(t.flags|=32),Ef(e,t),Pe(e,t,i,n),t.child;case 6:return e===null&&Ns(t),null;case 13:return Nf(e,t,n);case 4:return bc(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Mr(t,null,r,n):Pe(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:mt(r,o),ju(e,t,r,o,n);case 7:return Pe(e,t,t.pendingProps,n),t.child;case 8:return Pe(e,t,t.pendingProps.children,n),t.child;case 12:return Pe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,a=t.memoizedProps,i=o.value,q(fi,r._currentValue),r._currentValue=i,a!==null)if(yt(a.value,i)){if(a.children===o.children&&!Ue.current){t=Ht(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var l=a.dependencies;if(l!==null){i=a.child;for(var s=l.firstContext;s!==null;){if(s.context===r){if(a.tag===1){s=Gt(-1,n&-n),s.tag=2;var c=a.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?s.next=s:(s.next=u.next,u.next=s),c.pending=s}}a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),zs(a.return,n,t),l.lanes|=n;break}s=s.next}}else if(a.tag===10)i=a.type===t.type?null:a.child;else if(a.tag===18){if(i=a.return,i===null)throw Error(I(341));i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),zs(i,n,t),i=a.sibling}else i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===t){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}Pe(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Er(t,n),o=at(o),r=r(o),t.flags|=1,Pe(e,t,r,n),t.child;case 14:return r=t.type,o=mt(r,t.pendingProps),o=mt(r.type,o),Bu(e,t,r,o,n);case 15:return Df(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:mt(r,o),Ka(e,t),t.tag=1,Ae(r)?(e=!0,di(t)):e=!1,Er(t,n),Sf(t,r,o),Ms(t,r,o,n),As(null,t,r,!0,e,n);case 19:return zf(e,t,n);case 22:return Lf(e,t,n)}throw Error(I(156,t.tag))};function Zf(e,t){return wm(e,t)}function z0(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function rt(e,t,n,r){return new z0(e,t,n,r)}function Mc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function R0(e){if(typeof e=="function")return Mc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Js)return 11;if(e===ec)return 14}return 2}function wn(e,t){var n=e.alternate;return n===null?(n=rt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ja(e,t,n,r,o,a){var i=2;if(r=e,typeof e=="function")Mc(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case pr:return An(n.children,o,a,t);case Xs:i=8,o|=8;break;case os:return e=rt(12,n,t,o|2),e.elementType=os,e.lanes=a,e;case as:return e=rt(13,n,t,o),e.elementType=as,e.lanes=a,e;case is:return e=rt(19,n,t,o),e.elementType=is,e.lanes=a,e;case rm:return Mi(n,o,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case tm:i=10;break e;case nm:i=9;break e;case Js:i=11;break e;case ec:i=14;break e;case ln:i=16,r=null;break e}throw Error(I(130,e==null?e:typeof e,""))}return t=rt(i,n,t,o),t.elementType=e,t.type=r,t.lanes=a,t}function An(e,t,n,r){return e=rt(7,e,r,t),e.lanes=n,e}function Mi(e,t,n,r){return e=rt(22,e,r,t),e.elementType=rm,e.lanes=n,e.stateNode={isHidden:!1},e}function ts(e,t,n){return e=rt(6,e,null,t),e.lanes=n,e}function ns(e,t,n){return t=rt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function M0(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=jl(0),this.expirationTimes=jl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jl(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Tc(e,t,n,r,o,a,i,l,s){return e=new M0(e,t,n,l,s),t===1?(t=1,a===!0&&(t|=8)):t=0,a=rt(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},vc(a),e}function T0(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:fr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Qf(e){if(!e)return kn;e=e._reactInternals;e:{if(Vn(e)!==e||e.tag!==1)throw Error(I(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ae(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(I(171))}if(e.tag===1){var n=e.type;if(Ae(n))return Zm(e,n,t)}return t}function Kf(e,t,n,r,o,a,i,l,s){return e=Tc(n,r,!0,e,o,a,i,l,s),e.context=Qf(null),n=e.current,r=Ne(),o=bn(n),a=Gt(r,o),a.callback=t??null,yn(n,a,o),e.current.lanes=o,Ho(e,o,r),Oe(e,r),e}function Ti(e,t,n,r){var o=t.current,a=Ne(),i=bn(o);return n=Qf(n),t.context===null?t.context=n:t.pendingContext=n,t=Gt(a,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=yn(o,t,i),e!==null&&(ht(e,o,i,a),Ha(e,o,i)),i}function Ci(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function Xu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Uc(e,t){Xu(e,t),(e=e.alternate)&&Xu(e,t)}function U0(){return null}var Yf=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ac(e){this._internalRoot=e}Ui.prototype.render=Ac.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(I(409));Ti(e,t,null,null)};Ui.prototype.unmount=Ac.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;qn(function(){Ti(null,e,null,null)}),t[$t]=null}};function Ui(e){this._internalRoot=e}Ui.prototype.unstable_scheduleHydration=function(e){if(e){var t=Dm();e={blockedOn:null,target:e,priority:t};for(var n=0;n<cn.length&&t!==0&&t<cn[n].priority;n++);cn.splice(n,0,e),n===0&&Em(e)}};function Oc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ai(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ju(){}function A0(e,t,n,r,o){if(o){if(typeof r=="function"){var a=r;r=function(){var c=Ci(i);a.call(c)}}var i=Kf(t,r,e,0,null,!1,!1,"",Ju);return e._reactRootContainer=i,e[$t]=i.current,Oo(e.nodeType===8?e.parentNode:e),qn(),i}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var l=r;r=function(){var c=Ci(s);l.call(c)}}var s=Tc(e,0,!1,null,null,!1,!1,"",Ju);return e._reactRootContainer=s,e[$t]=s.current,Oo(e.nodeType===8?e.parentNode:e),qn(function(){Ti(t,s,n,r)}),s}function Oi(e,t,n,r,o){var a=n._reactRootContainer;if(a){var i=a;if(typeof o=="function"){var l=o;o=function(){var s=Ci(i);l.call(s)}}Ti(t,i,e,o)}else i=A0(n,t,e,o,r);return Ci(i)}_m=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=bo(t.pendingLanes);n!==0&&(rc(t,n|1),Oe(t,J()),(M&6)===0&&(Ar=J()+500,_n()))}break;case 13:qn(function(){var r=Wt(e,1);if(r!==null){var o=Ne();ht(r,e,1,o)}}),Uc(e,1)}};oc=function(e){if(e.tag===13){var t=Wt(e,134217728);if(t!==null){var n=Ne();ht(t,e,134217728,n)}Uc(e,134217728)}};Im=function(e){if(e.tag===13){var t=bn(e),n=Wt(e,t);if(n!==null){var r=Ne();ht(n,e,t,r)}Uc(e,t)}};Dm=function(){return O};Lm=function(e,t){var n=O;try{return O=e,t()}finally{O=n}};hs=function(e,t,n){switch(t){case"input":if(cs(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=Li(r);if(!o)throw Error(I(90));am(r),cs(r,o)}}}break;case"textarea":lm(e,n);break;case"select":t=n.value,t!=null&&_r(e,!!n.multiple,t,!1)}};pm=Nc;gm=qn;var O0={usingClientEntryPoint:!1,Events:[Qo,vr,Li,mm,fm,Nc]},go={findFiberByHostInstance:Rn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},j0={bundleType:go.bundleType,version:go.version,rendererPackageName:go.rendererPackageName,rendererConfig:go.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Zt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=vm(e),e===null?null:e.stateNode},findFiberByHostInstance:go.findFiberByHostInstance||U0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ho=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ho.isDisabled&&ho.supportsFiber))try{Si=ho.inject(j0),Pt=ho}catch{}var ho;He.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=O0;He.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Oc(t))throw Error(I(200));return T0(e,t,null,n)};He.createRoot=function(e,t){if(!Oc(e))throw Error(I(299));var n=!1,r="",o=Yf;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Tc(e,1,!1,null,null,n,!1,r,o),e[$t]=t.current,Oo(e.nodeType===8?e.parentNode:e),new Ac(t)};He.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(I(188)):(e=Object.keys(e).join(","),Error(I(268,e)));return e=vm(t),e=e===null?null:e.stateNode,e};He.flushSync=function(e){return qn(e)};He.hydrate=function(e,t,n){if(!Ai(t))throw Error(I(200));return Oi(null,e,t,!0,n)};He.hydrateRoot=function(e,t,n){if(!Oc(e))throw Error(I(405));var r=n!=null&&n.hydratedSources||null,o=!1,a="",i=Yf;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=Kf(t,null,e,1,n??null,o,!1,a,i),e[$t]=t.current,Oo(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new Ui(t)};He.render=function(e,t,n){if(!Ai(t))throw Error(I(200));return Oi(null,e,t,!1,n)};He.unmountComponentAtNode=function(e){if(!Ai(e))throw Error(I(40));return e._reactRootContainer?(qn(function(){Oi(null,null,e,!1,function(){e._reactRootContainer=null,e[$t]=null})}),!0):!1};He.unstable_batchedUpdates=Nc;He.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Ai(n))throw Error(I(200));if(e==null||e._reactInternals===void 0)throw Error(I(38));return Oi(e,t,n,!1,r)};He.version="18.3.1-next-f1338f8080-20240426"});var jc=Ot((Mb,ep)=>{"use strict";function Jf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Jf)}catch(e){console.error(e)}}Jf(),ep.exports=Xf()});var np=Ot(Bc=>{"use strict";var tp=jc();Bc.createRoot=tp.createRoot,Bc.hydrateRoot=tp.hydrateRoot;var Tb});var gg=Ot(il=>{"use strict";var Z1=le(),Q1=Symbol.for("react.element"),K1=Symbol.for("react.fragment"),Y1=Object.prototype.hasOwnProperty,X1=Z1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,J1={key:!0,ref:!0,__self:!0,__source:!0};function pg(e,t,n){var r,o={},a=null,i=null;n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)Y1.call(t,r)&&!J1.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:Q1,type:e,key:a,ref:i,props:o,_owner:X1.current}}il.Fragment=K1;il.jsx=pg;il.jsxs=pg});var z=Ot((k2,hg)=>{"use strict";hg.exports=gg()});var ih=P(np(),1);var Rt=P(le(),1);var b=P(le()),Kn=P(jc());var ee=P(le());function op(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return(0,ee.useMemo)(()=>r=>{t.forEach(o=>o(r))},t)}var Yo=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function $n(e){let t=Object.prototype.toString.call(e);return t==="[object Window]"||t==="[object global]"}function ji(e){return"nodeType"in e}function De(e){var t,n;return e?$n(e)?e:ji(e)&&(t=(n=e.ownerDocument)==null?void 0:n.defaultView)!=null?t:window:window}function Bi(e){let{Document:t}=De(e);return e instanceof t}function Br(e){return $n(e)?!1:e instanceof De(e).HTMLElement}function qc(e){return e instanceof De(e).SVGElement}function Wn(e){return e?$n(e)?e.document:ji(e)?Bi(e)?e:Br(e)||qc(e)?e.ownerDocument:document:document:document}var Qe=Yo?ee.useLayoutEffect:ee.useEffect;function Xo(e){let t=(0,ee.useRef)(e);return Qe(()=>{t.current=e}),(0,ee.useCallback)(function(){for(var n=arguments.length,r=new Array(n),o=0;o<n;o++)r[o]=arguments[o];return t.current==null?void 0:t.current(...r)},[])}function ap(){let e=(0,ee.useRef)(null),t=(0,ee.useCallback)((r,o)=>{e.current=setInterval(r,o)},[]),n=(0,ee.useCallback)(()=>{e.current!==null&&(clearInterval(e.current),e.current=null)},[]);return[t,n]}function Fr(e,t){t===void 0&&(t=[e]);let n=(0,ee.useRef)(e);return Qe(()=>{n.current!==e&&(n.current=e)},t),n}function qr(e,t){let n=(0,ee.useRef)();return(0,ee.useMemo)(()=>{let r=e(n.current);return n.current=r,r},[...t])}function Jo(e){let t=Xo(e),n=(0,ee.useRef)(null),r=(0,ee.useCallback)(o=>{o!==n.current&&t?.(o,n.current),n.current=o},[]);return[n,r]}function ea(e){let t=(0,ee.useRef)();return(0,ee.useEffect)(()=>{t.current=e},[e]),t.current}var Fc={};function Hn(e,t){return(0,ee.useMemo)(()=>{if(t)return t;let n=Fc[e]==null?0:Fc[e]+1;return Fc[e]=n,e+"-"+n},[e,t])}function ip(e){return function(t){for(var n=arguments.length,r=new Array(n>1?n-1:0),o=1;o<n;o++)r[o-1]=arguments[o];return r.reduce((a,i)=>{let l=Object.entries(i);for(let[s,c]of l){let u=a[s];u!=null&&(a[s]=u+e*c)}return a},{...t})}}var Zn=ip(1),Gr=ip(-1);function B0(e){return"clientX"in e&&"clientY"in e}function Vr(e){if(!e)return!1;let{KeyboardEvent:t}=De(e.target);return t&&e instanceof t}function F0(e){if(!e)return!1;let{TouchEvent:t}=De(e.target);return t&&e instanceof t}function ta(e){if(F0(e)){if(e.touches&&e.touches.length){let{clientX:t,clientY:n}=e.touches[0];return{x:t,y:n}}else if(e.changedTouches&&e.changedTouches.length){let{clientX:t,clientY:n}=e.changedTouches[0];return{x:t,y:n}}}return B0(e)?{x:e.clientX,y:e.clientY}:null}var Ze=Object.freeze({Translate:{toString(e){if(!e)return;let{x:t,y:n}=e;return"translate3d("+(t?Math.round(t):0)+"px, "+(n?Math.round(n):0)+"px, 0)"}},Scale:{toString(e){if(!e)return;let{scaleX:t,scaleY:n}=e;return"scaleX("+t+") scaleY("+n+")"}},Transform:{toString(e){if(e)return[Ze.Translate.toString(e),Ze.Scale.toString(e)].join(" ")}},Transition:{toString(e){let{property:t,duration:n,easing:r}=e;return t+" "+n+"ms "+r}}}),rp="a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";function lp(e){return e.matches(rp)?e:e.querySelector(rp)}var Qn=P(le()),q0={display:"none"};function sp(e){let{id:t,value:n}=e;return Qn.default.createElement("div",{id:t,style:q0},n)}function cp(e){let{id:t,announcement:n,ariaLiveType:r="assertive"}=e,o={position:"fixed",top:0,left:0,width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0 0 0 0)",clipPath:"inset(100%)",whiteSpace:"nowrap"};return Qn.default.createElement("div",{id:t,style:o,role:"status","aria-live":r,"aria-atomic":!0},n)}function dp(){let[e,t]=(0,Qn.useState)("");return{announce:(0,Qn.useCallback)(r=>{r!=null&&t(r)},[]),announcement:e}}var kp=(0,b.createContext)(null);function Yc(e){let t=(0,b.useContext)(kp);(0,b.useEffect)(()=>{if(!t)throw new Error("useDndMonitor must be used within a children of <DndContext>");return t(e)},[e,t])}function G0(){let[e]=(0,b.useState)(()=>new Set),t=(0,b.useCallback)(r=>(e.add(r),()=>e.delete(r)),[e]);return[(0,b.useCallback)(r=>{let{type:o,event:a}=r;e.forEach(i=>{var l;return(l=i[o])==null?void 0:l.call(i,a)})},[e]),t]}var V0={draggable:`
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `},$0={onDragStart(e){let{active:t}=e;return"Picked up draggable item "+t.id+"."},onDragOver(e){let{active:t,over:n}=e;return n?"Draggable item "+t.id+" was moved over droppable area "+n.id+".":"Draggable item "+t.id+" is no longer over a droppable area."},onDragEnd(e){let{active:t,over:n}=e;return n?"Draggable item "+t.id+" was dropped over droppable area "+n.id:"Draggable item "+t.id+" was dropped."},onDragCancel(e){let{active:t}=e;return"Dragging was cancelled. Draggable item "+t.id+" was dropped."}};function W0(e){let{announcements:t=$0,container:n,hiddenTextDescribedById:r,screenReaderInstructions:o=V0}=e,{announce:a,announcement:i}=dp(),l=Hn("DndLiveRegion"),[s,c]=(0,b.useState)(!1);if((0,b.useEffect)(()=>{c(!0)},[]),Yc((0,b.useMemo)(()=>({onDragStart(f){let{active:g}=f;a(t.onDragStart({active:g}))},onDragMove(f){let{active:g,over:h}=f;t.onDragMove&&a(t.onDragMove({active:g,over:h}))},onDragOver(f){let{active:g,over:h}=f;a(t.onDragOver({active:g,over:h}))},onDragEnd(f){let{active:g,over:h}=f;a(t.onDragEnd({active:g,over:h}))},onDragCancel(f){let{active:g,over:h}=f;a(t.onDragCancel({active:g,over:h}))}}),[a,t])),!s)return null;let u=b.default.createElement(b.default.Fragment,null,b.default.createElement(sp,{id:r,value:o.draggable}),b.default.createElement(cp,{id:l,announcement:i}));return n?(0,Kn.createPortal)(u,n):u}var de;(function(e){e.DragStart="dragStart",e.DragMove="dragMove",e.DragEnd="dragEnd",e.DragCancel="dragCancel",e.DragOver="dragOver",e.RegisterDroppable="registerDroppable",e.SetDroppableDisabled="setDroppableDisabled",e.UnregisterDroppable="unregisterDroppable"})(de||(de={}));function qi(){}var vt=Object.freeze({x:0,y:0});function H0(e,t){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function Z0(e,t){let n=ta(e);if(!n)return"0 0";let r={x:(n.x-t.left)/t.width*100,y:(n.y-t.top)/t.height*100};return r.x+"% "+r.y+"%"}function Q0(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return n-r}function K0(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return r-n}function Y0(e){let{left:t,top:n,height:r,width:o}=e;return[{x:t,y:n},{x:t+o,y:n},{x:t,y:n+r},{x:t+o,y:n+r}]}function Cp(e,t){if(!e||e.length===0)return null;let[n]=e;return t?n[t]:n}function X0(e,t){let n=Math.max(t.top,e.top),r=Math.max(t.left,e.left),o=Math.min(t.left+t.width,e.left+e.width),a=Math.min(t.top+t.height,e.top+e.height),i=o-r,l=a-n;if(r<o&&n<a){let s=t.width*t.height,c=e.width*e.height,u=i*l,f=u/(s+c-u);return Number(f.toFixed(4))}return 0}var J0=e=>{let{collisionRect:t,droppableRects:n,droppableContainers:r}=e,o=[];for(let a of r){let{id:i}=a,l=n.get(i);if(l){let s=X0(l,t);s>0&&o.push({id:i,data:{droppableContainer:a,value:s}})}}return o.sort(K0)};function ev(e,t){let{top:n,left:r,bottom:o,right:a}=t;return n<=e.y&&e.y<=o&&r<=e.x&&e.x<=a}var Sp=e=>{let{droppableContainers:t,droppableRects:n,pointerCoordinates:r}=e;if(!r)return[];let o=[];for(let a of t){let{id:i}=a,l=n.get(i);if(l&&ev(r,l)){let c=Y0(l).reduce((f,g)=>f+H0(r,g),0),u=Number((c/4).toFixed(4));o.push({id:i,data:{droppableContainer:a,value:u}})}}return o.sort(Q0)};function tv(e,t,n){return{...e,scaleX:t&&n?t.width/n.width:1,scaleY:t&&n?t.height/n.height:1}}function _p(e,t){return e&&t?{x:e.left-t.left,y:e.top-t.top}:vt}function nv(e){return function(n){for(var r=arguments.length,o=new Array(r>1?r-1:0),a=1;a<r;a++)o[a-1]=arguments[a];return o.reduce((i,l)=>({...i,top:i.top+e*l.y,bottom:i.bottom+e*l.y,left:i.left+e*l.x,right:i.right+e*l.x}),{...n})}}var rv=nv(1);function Ip(e){if(e.startsWith("matrix3d(")){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}else if(e.startsWith("matrix(")){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}function ov(e,t,n){let r=Ip(t);if(!r)return e;let{scaleX:o,scaleY:a,x:i,y:l}=r,s=e.left-i-(1-o)*parseFloat(n),c=e.top-l-(1-a)*parseFloat(n.slice(n.indexOf(" ")+1)),u=o?e.width/o:e.width,f=a?e.height/a:e.height;return{width:u,height:f,top:c,right:s+u,bottom:c+f,left:s}}var av={ignoreTransform:!1};function Jn(e,t){t===void 0&&(t=av);let n=e.getBoundingClientRect();if(t.ignoreTransform){let{transform:c,transformOrigin:u}=De(e).getComputedStyle(e);c&&(n=ov(n,c,u))}let{top:r,left:o,width:a,height:i,bottom:l,right:s}=n;return{top:r,left:o,width:a,height:i,bottom:l,right:s}}function up(e){return Jn(e,{ignoreTransform:!0})}function iv(e){let t=e.innerWidth,n=e.innerHeight;return{top:0,left:0,right:t,bottom:n,width:t,height:n}}function lv(e,t){return t===void 0&&(t=De(e).getComputedStyle(e)),t.position==="fixed"}function sv(e,t){t===void 0&&(t=De(e).getComputedStyle(e));let n=/(auto|scroll|overlay)/;return["overflow","overflowX","overflowY"].some(o=>{let a=t[o];return typeof a=="string"?n.test(a):!1})}function Wi(e,t){let n=[];function r(o){if(t!=null&&n.length>=t||!o)return n;if(Bi(o)&&o.scrollingElement!=null&&!n.includes(o.scrollingElement))return n.push(o.scrollingElement),n;if(!Br(o)||qc(o)||n.includes(o))return n;let a=De(e).getComputedStyle(o);return o!==e&&sv(o,a)&&n.push(o),lv(o,a)?n:r(o.parentNode)}return e?r(e):n}function Dp(e){let[t]=Wi(e,1);return t??null}function Gc(e){return!Yo||!e?null:$n(e)?e:ji(e)?Bi(e)||e===Wn(e).scrollingElement?window:Br(e)?e:null:null}function Lp(e){return $n(e)?e.scrollX:e.scrollLeft}function Ep(e){return $n(e)?e.scrollY:e.scrollTop}function Wc(e){return{x:Lp(e),y:Ep(e)}}var pe;(function(e){e[e.Forward=1]="Forward",e[e.Backward=-1]="Backward"})(pe||(pe={}));function Pp(e){return!Yo||!e?!1:e===document.scrollingElement}function Np(e){let t={x:0,y:0},n=Pp(e)?{height:window.innerHeight,width:window.innerWidth}:{height:e.clientHeight,width:e.clientWidth},r={x:e.scrollWidth-n.width,y:e.scrollHeight-n.height},o=e.scrollTop<=t.y,a=e.scrollLeft<=t.x,i=e.scrollTop>=r.y,l=e.scrollLeft>=r.x;return{isTop:o,isLeft:a,isBottom:i,isRight:l,maxScroll:r,minScroll:t}}var cv={x:.2,y:.2};function dv(e,t,n,r,o){let{top:a,left:i,right:l,bottom:s}=n;r===void 0&&(r=10),o===void 0&&(o=cv);let{isTop:c,isBottom:u,isLeft:f,isRight:g}=Np(e),h={x:0,y:0},w={x:0,y:0},v={height:t.height*o.y,width:t.width*o.x};return!c&&a<=t.top+v.height?(h.y=pe.Backward,w.y=r*Math.abs((t.top+v.height-a)/v.height)):!u&&s>=t.bottom-v.height&&(h.y=pe.Forward,w.y=r*Math.abs((t.bottom-v.height-s)/v.height)),!g&&l>=t.right-v.width?(h.x=pe.Forward,w.x=r*Math.abs((t.right-v.width-l)/v.width)):!f&&i<=t.left+v.width&&(h.x=pe.Backward,w.x=r*Math.abs((t.left+v.width-i)/v.width)),{direction:h,speed:w}}function uv(e){if(e===document.scrollingElement){let{innerWidth:a,innerHeight:i}=window;return{top:0,left:0,right:a,bottom:i,width:a,height:i}}let{top:t,left:n,right:r,bottom:o}=e.getBoundingClientRect();return{top:t,left:n,right:r,bottom:o,width:e.clientWidth,height:e.clientHeight}}function zp(e){return e.reduce((t,n)=>Zn(t,Wc(n)),vt)}function mv(e){return e.reduce((t,n)=>t+Lp(n),0)}function fv(e){return e.reduce((t,n)=>t+Ep(n),0)}function Rp(e,t){if(t===void 0&&(t=Jn),!e)return;let{top:n,left:r,bottom:o,right:a}=t(e);Dp(e)&&(o<=0||a<=0||n>=window.innerHeight||r>=window.innerWidth)&&e.scrollIntoView({block:"center",inline:"center"})}var pv=[["x",["left","right"],mv],["y",["top","bottom"],fv]],ra=class{constructor(t,n){this.rect=void 0,this.width=void 0,this.height=void 0,this.top=void 0,this.bottom=void 0,this.right=void 0,this.left=void 0;let r=Wi(n),o=zp(r);this.rect={...t},this.width=t.width,this.height=t.height;for(let[a,i,l]of pv)for(let s of i)Object.defineProperty(this,s,{get:()=>{let c=l(r),u=o[a]-c;return this.rect[s]+u},enumerable:!0});Object.defineProperty(this,"rect",{enumerable:!1})}},Yn=class{constructor(t){this.target=void 0,this.listeners=[],this.removeAll=()=>{this.listeners.forEach(n=>{var r;return(r=this.target)==null?void 0:r.removeEventListener(...n)})},this.target=t}add(t,n,r){var o;(o=this.target)==null||o.addEventListener(t,n,r),this.listeners.push([t,n,r])}};function gv(e){let{EventTarget:t}=De(e);return e instanceof t?e:Wn(e)}function Vc(e,t){let n=Math.abs(e.x),r=Math.abs(e.y);return typeof t=="number"?Math.sqrt(n**2+r**2)>t:"x"in t&&"y"in t?n>t.x&&r>t.y:"x"in t?n>t.x:"y"in t?r>t.y:!1}var lt;(function(e){e.Click="click",e.DragStart="dragstart",e.Keydown="keydown",e.ContextMenu="contextmenu",e.Resize="resize",e.SelectionChange="selectionchange",e.VisibilityChange="visibilitychange"})(lt||(lt={}));function mp(e){e.preventDefault()}function hv(e){e.stopPropagation()}var A;(function(e){e.Space="Space",e.Down="ArrowDown",e.Right="ArrowRight",e.Left="ArrowLeft",e.Up="ArrowUp",e.Esc="Escape",e.Enter="Enter",e.Tab="Tab"})(A||(A={}));var Mp={start:[A.Space,A.Enter],cancel:[A.Esc],end:[A.Space,A.Enter,A.Tab]},yv=(e,t)=>{let{currentCoordinates:n}=t;switch(e.code){case A.Right:return{...n,x:n.x+25};case A.Left:return{...n,x:n.x-25};case A.Down:return{...n,y:n.y+25};case A.Up:return{...n,y:n.y-25}}},Gi=class{constructor(t){this.props=void 0,this.autoScrollEnabled=!1,this.referenceCoordinates=void 0,this.listeners=void 0,this.windowListeners=void 0,this.props=t;let{event:{target:n}}=t;this.props=t,this.listeners=new Yn(Wn(n)),this.windowListeners=new Yn(De(n)),this.handleKeyDown=this.handleKeyDown.bind(this),this.handleCancel=this.handleCancel.bind(this),this.attach()}attach(){this.handleStart(),this.windowListeners.add(lt.Resize,this.handleCancel),this.windowListeners.add(lt.VisibilityChange,this.handleCancel),setTimeout(()=>this.listeners.add(lt.Keydown,this.handleKeyDown))}handleStart(){let{activeNode:t,onStart:n}=this.props,r=t.node.current;r&&Rp(r),n(vt)}handleKeyDown(t){if(Vr(t)){let{active:n,context:r,options:o}=this.props,{keyboardCodes:a=Mp,coordinateGetter:i=yv,scrollBehavior:l="smooth"}=o,{code:s}=t;if(a.end.includes(s)){this.handleEnd(t);return}if(a.cancel.includes(s)){this.handleCancel(t);return}let{collisionRect:c}=r.current,u=c?{x:c.left,y:c.top}:vt;this.referenceCoordinates||(this.referenceCoordinates=u);let f=i(t,{active:n,context:r.current,currentCoordinates:u});if(f){let g=Gr(f,u),h={x:0,y:0},{scrollableAncestors:w}=r.current;for(let v of w){let S=t.code,{isTop:m,isRight:d,isLeft:p,isBottom:y,maxScroll:x,minScroll:_}=Np(v),C=uv(v),k={x:Math.min(S===A.Right?C.right-C.width/2:C.right,Math.max(S===A.Right?C.left:C.left+C.width/2,f.x)),y:Math.min(S===A.Down?C.bottom-C.height/2:C.bottom,Math.max(S===A.Down?C.top:C.top+C.height/2,f.y))},E=S===A.Right&&!d||S===A.Left&&!p,L=S===A.Down&&!y||S===A.Up&&!m;if(E&&k.x!==f.x){let N=v.scrollLeft+g.x,ue=S===A.Right&&N<=x.x||S===A.Left&&N>=_.x;if(ue&&!g.y){v.scrollTo({left:N,behavior:l});return}ue?h.x=v.scrollLeft-N:h.x=S===A.Right?v.scrollLeft-x.x:v.scrollLeft-_.x,h.x&&v.scrollBy({left:-h.x,behavior:l});break}else if(L&&k.y!==f.y){let N=v.scrollTop+g.y,ue=S===A.Down&&N<=x.y||S===A.Up&&N>=_.y;if(ue&&!g.x){v.scrollTo({top:N,behavior:l});return}ue?h.y=v.scrollTop-N:h.y=S===A.Down?v.scrollTop-x.y:v.scrollTop-_.y,h.y&&v.scrollBy({top:-h.y,behavior:l});break}}this.handleMove(t,Zn(Gr(f,this.referenceCoordinates),h))}}}handleMove(t,n){let{onMove:r}=this.props;t.preventDefault(),r(n)}handleEnd(t){let{onEnd:n}=this.props;t.preventDefault(),this.detach(),n()}handleCancel(t){let{onCancel:n}=this.props;t.preventDefault(),this.detach(),n()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll()}};Gi.activators=[{eventName:"onKeyDown",handler:(e,t,n)=>{let{keyboardCodes:r=Mp,onActivation:o}=t,{active:a}=n,{code:i}=e.nativeEvent;if(r.start.includes(i)){let l=a.activatorNode.current;return l&&e.target!==l?!1:(e.preventDefault(),o?.({event:e.nativeEvent}),!0)}return!1}}];function fp(e){return!!(e&&"distance"in e)}function pp(e){return!!(e&&"delay"in e)}var oa=class{constructor(t,n,r){var o;r===void 0&&(r=gv(t.event.target)),this.props=void 0,this.events=void 0,this.autoScrollEnabled=!0,this.document=void 0,this.activated=!1,this.initialCoordinates=void 0,this.timeoutId=null,this.listeners=void 0,this.documentListeners=void 0,this.windowListeners=void 0,this.props=t,this.events=n;let{event:a}=t,{target:i}=a;this.props=t,this.events=n,this.document=Wn(i),this.documentListeners=new Yn(this.document),this.listeners=new Yn(r),this.windowListeners=new Yn(De(i)),this.initialCoordinates=(o=ta(a))!=null?o:vt,this.handleStart=this.handleStart.bind(this),this.handleMove=this.handleMove.bind(this),this.handleEnd=this.handleEnd.bind(this),this.handleCancel=this.handleCancel.bind(this),this.handleKeydown=this.handleKeydown.bind(this),this.removeTextSelection=this.removeTextSelection.bind(this),this.attach()}attach(){let{events:t,props:{options:{activationConstraint:n,bypassActivationConstraint:r}}}=this;if(this.listeners.add(t.move.name,this.handleMove,{passive:!1}),this.listeners.add(t.end.name,this.handleEnd),t.cancel&&this.listeners.add(t.cancel.name,this.handleCancel),this.windowListeners.add(lt.Resize,this.handleCancel),this.windowListeners.add(lt.DragStart,mp),this.windowListeners.add(lt.VisibilityChange,this.handleCancel),this.windowListeners.add(lt.ContextMenu,mp),this.documentListeners.add(lt.Keydown,this.handleKeydown),n){if(r!=null&&r({event:this.props.event,activeNode:this.props.activeNode,options:this.props.options}))return this.handleStart();if(pp(n)){this.timeoutId=setTimeout(this.handleStart,n.delay),this.handlePending(n);return}if(fp(n)){this.handlePending(n);return}}this.handleStart()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll(),setTimeout(this.documentListeners.removeAll,50),this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null)}handlePending(t,n){let{active:r,onPending:o}=this.props;o(r,t,this.initialCoordinates,n)}handleStart(){let{initialCoordinates:t}=this,{onStart:n}=this.props;t&&(this.activated=!0,this.documentListeners.add(lt.Click,hv,{capture:!0}),this.removeTextSelection(),this.documentListeners.add(lt.SelectionChange,this.removeTextSelection),n(t))}handleMove(t){var n;let{activated:r,initialCoordinates:o,props:a}=this,{onMove:i,options:{activationConstraint:l}}=a;if(!o)return;let s=(n=ta(t))!=null?n:vt,c=Gr(o,s);if(!r&&l){if(fp(l)){if(l.tolerance!=null&&Vc(c,l.tolerance))return this.handleCancel();if(Vc(c,l.distance))return this.handleStart()}if(pp(l)&&Vc(c,l.tolerance))return this.handleCancel();this.handlePending(l,c);return}t.cancelable&&t.preventDefault(),i(s)}handleEnd(){let{onAbort:t,onEnd:n}=this.props;this.detach(),this.activated||t(this.props.active),n()}handleCancel(){let{onAbort:t,onCancel:n}=this.props;this.detach(),this.activated||t(this.props.active),n()}handleKeydown(t){t.code===A.Esc&&this.handleCancel()}removeTextSelection(){var t;(t=this.document.getSelection())==null||t.removeAllRanges()}},vv={cancel:{name:"pointercancel"},move:{name:"pointermove"},end:{name:"pointerup"}},Vi=class extends oa{constructor(t){let{event:n}=t,r=Wn(n.target);super(t,vv,r)}};Vi.activators=[{eventName:"onPointerDown",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return!n.isPrimary||n.button!==0?!1:(r?.({event:n}),!0)}}];var bv={move:{name:"mousemove"},end:{name:"mouseup"}},Hc;(function(e){e[e.RightClick=2]="RightClick"})(Hc||(Hc={}));var Zc=class extends oa{constructor(t){super(t,bv,Wn(t.event.target))}};Zc.activators=[{eventName:"onMouseDown",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return n.button===Hc.RightClick?!1:(r?.({event:n}),!0)}}];var $c={cancel:{name:"touchcancel"},move:{name:"touchmove"},end:{name:"touchend"}},Qc=class extends oa{constructor(t){super(t,$c)}static setup(){return window.addEventListener($c.move.name,t,{capture:!1,passive:!1}),function(){window.removeEventListener($c.move.name,t)};function t(){}}};Qc.activators=[{eventName:"onTouchStart",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t,{touches:o}=n;return o.length>1?!1:(r?.({event:n}),!0)}}];var na;(function(e){e[e.Pointer=0]="Pointer",e[e.DraggableRect=1]="DraggableRect"})(na||(na={}));var $i;(function(e){e[e.TreeOrder=0]="TreeOrder",e[e.ReversedTreeOrder=1]="ReversedTreeOrder"})($i||($i={}));function wv(e){let{acceleration:t,activator:n=na.Pointer,canScroll:r,draggingRect:o,enabled:a,interval:i=5,order:l=$i.TreeOrder,pointerCoordinates:s,scrollableAncestors:c,scrollableAncestorRects:u,delta:f,threshold:g}=e,h=kv({delta:f,disabled:!a}),[w,v]=ap(),S=(0,b.useRef)({x:0,y:0}),m=(0,b.useRef)({x:0,y:0}),d=(0,b.useMemo)(()=>{switch(n){case na.Pointer:return s?{top:s.y,bottom:s.y,left:s.x,right:s.x}:null;case na.DraggableRect:return o}},[n,o,s]),p=(0,b.useRef)(null),y=(0,b.useCallback)(()=>{let _=p.current;if(!_)return;let C=S.current.x*m.current.x,k=S.current.y*m.current.y;_.scrollBy(C,k)},[]),x=(0,b.useMemo)(()=>l===$i.TreeOrder?[...c].reverse():c,[l,c]);(0,b.useEffect)(()=>{if(!a||!c.length||!d){v();return}for(let _ of x){if(r?.(_)===!1)continue;let C=c.indexOf(_),k=u[C];if(!k)continue;let{direction:E,speed:L}=dv(_,k,d,t,g);for(let N of["x","y"])h[N][E[N]]||(L[N]=0,E[N]=0);if(L.x>0||L.y>0){v(),p.current=_,w(y,i),S.current=L,m.current=E;return}}S.current={x:0,y:0},m.current={x:0,y:0},v()},[t,y,r,v,a,i,JSON.stringify(d),JSON.stringify(h),w,c,x,u,JSON.stringify(g)])}var xv={x:{[pe.Backward]:!1,[pe.Forward]:!1},y:{[pe.Backward]:!1,[pe.Forward]:!1}};function kv(e){let{delta:t,disabled:n}=e,r=ea(t);return qr(o=>{if(n||!r||!o)return xv;let a={x:Math.sign(t.x-r.x),y:Math.sign(t.y-r.y)};return{x:{[pe.Backward]:o.x[pe.Backward]||a.x===-1,[pe.Forward]:o.x[pe.Forward]||a.x===1},y:{[pe.Backward]:o.y[pe.Backward]||a.y===-1,[pe.Forward]:o.y[pe.Forward]||a.y===1}}},[n,t,r])}function Cv(e,t){let n=t!=null?e.get(t):void 0,r=n?n.node.current:null;return qr(o=>{var a;return t==null?null:(a=r??o)!=null?a:null},[r,t])}function Sv(e,t){return(0,b.useMemo)(()=>e.reduce((n,r)=>{let{sensor:o}=r,a=o.activators.map(i=>({eventName:i.eventName,handler:t(i.handler,r)}));return[...n,...a]},[]),[e,t])}var aa;(function(e){e[e.Always=0]="Always",e[e.BeforeDragging=1]="BeforeDragging",e[e.WhileDragging=2]="WhileDragging"})(aa||(aa={}));var Kc;(function(e){e.Optimized="optimized"})(Kc||(Kc={}));var gp=new Map;function _v(e,t){let{dragging:n,dependencies:r,config:o}=t,[a,i]=(0,b.useState)(null),{frequency:l,measure:s,strategy:c}=o,u=(0,b.useRef)(e),f=S(),g=Fr(f),h=(0,b.useCallback)(function(m){m===void 0&&(m=[]),!g.current&&i(d=>d===null?m:d.concat(m.filter(p=>!d.includes(p))))},[g]),w=(0,b.useRef)(null),v=qr(m=>{if(f&&!n)return gp;if(!m||m===gp||u.current!==e||a!=null){let d=new Map;for(let p of e){if(!p)continue;if(a&&a.length>0&&!a.includes(p.id)&&p.rect.current){d.set(p.id,p.rect.current);continue}let y=p.node.current,x=y?new ra(s(y),y):null;p.rect.current=x,x&&d.set(p.id,x)}return d}return m},[e,a,n,f,s]);return(0,b.useEffect)(()=>{u.current=e},[e]),(0,b.useEffect)(()=>{f||h()},[n,f]),(0,b.useEffect)(()=>{a&&a.length>0&&i(null)},[JSON.stringify(a)]),(0,b.useEffect)(()=>{f||typeof l!="number"||w.current!==null||(w.current=setTimeout(()=>{h(),w.current=null},l))},[l,f,h,...r]),{droppableRects:v,measureDroppableContainers:h,measuringScheduled:a!=null};function S(){switch(c){case aa.Always:return!1;case aa.BeforeDragging:return n;default:return!n}}}function Xc(e,t){return qr(n=>e?n||(typeof t=="function"?t(e):e):null,[t,e])}function Iv(e,t){return Xc(e,t)}function Dv(e){let{callback:t,disabled:n}=e,r=Xo(t),o=(0,b.useMemo)(()=>{if(n||typeof window>"u"||typeof window.MutationObserver>"u")return;let{MutationObserver:a}=window;return new a(r)},[r,n]);return(0,b.useEffect)(()=>()=>o?.disconnect(),[o]),o}function Hi(e){let{callback:t,disabled:n}=e,r=Xo(t),o=(0,b.useMemo)(()=>{if(n||typeof window>"u"||typeof window.ResizeObserver>"u")return;let{ResizeObserver:a}=window;return new a(r)},[n]);return(0,b.useEffect)(()=>()=>o?.disconnect(),[o]),o}function Lv(e){return new ra(Jn(e),e)}function hp(e,t,n){t===void 0&&(t=Lv);let[r,o]=(0,b.useState)(null);function a(){o(s=>{if(!e)return null;if(e.isConnected===!1){var c;return(c=s??n)!=null?c:null}let u=t(e);return JSON.stringify(s)===JSON.stringify(u)?s:u})}let i=Dv({callback(s){if(e)for(let c of s){let{type:u,target:f}=c;if(u==="childList"&&f instanceof HTMLElement&&f.contains(e)){a();break}}}}),l=Hi({callback:a});return Qe(()=>{a(),e?(l?.observe(e),i?.observe(document.body,{childList:!0,subtree:!0})):(l?.disconnect(),i?.disconnect())},[e]),r}function Ev(e){let t=Xc(e);return _p(e,t)}var yp=[];function Pv(e){let t=(0,b.useRef)(e),n=qr(r=>e?r&&r!==yp&&e&&t.current&&e.parentNode===t.current.parentNode?r:Wi(e):yp,[e]);return(0,b.useEffect)(()=>{t.current=e},[e]),n}function Nv(e){let[t,n]=(0,b.useState)(null),r=(0,b.useRef)(e),o=(0,b.useCallback)(a=>{let i=Gc(a.target);i&&n(l=>l?(l.set(i,Wc(i)),new Map(l)):null)},[]);return(0,b.useEffect)(()=>{let a=r.current;if(e!==a){i(a);let l=e.map(s=>{let c=Gc(s);return c?(c.addEventListener("scroll",o,{passive:!0}),[c,Wc(c)]):null}).filter(s=>s!=null);n(l.length?new Map(l):null),r.current=e}return()=>{i(e),i(a)};function i(l){l.forEach(s=>{let c=Gc(s);c?.removeEventListener("scroll",o)})}},[o,e]),(0,b.useMemo)(()=>e.length?t?Array.from(t.values()).reduce((a,i)=>Zn(a,i),vt):zp(e):vt,[e,t])}function vp(e,t){t===void 0&&(t=[]);let n=(0,b.useRef)(null);return(0,b.useEffect)(()=>{n.current=null},t),(0,b.useEffect)(()=>{let r=e!==vt;r&&!n.current&&(n.current=e),!r&&n.current&&(n.current=null)},[e]),n.current?Gr(e,n.current):vt}function zv(e){(0,b.useEffect)(()=>{if(!Yo)return;let t=e.map(n=>{let{sensor:r}=n;return r.setup==null?void 0:r.setup()});return()=>{for(let n of t)n?.()}},e.map(t=>{let{sensor:n}=t;return n}))}function Rv(e,t){return(0,b.useMemo)(()=>e.reduce((n,r)=>{let{eventName:o,handler:a}=r;return n[o]=i=>{a(i,t)},n},{}),[e,t])}function Tp(e){return(0,b.useMemo)(()=>e?iv(e):null,[e])}var bp=[];function Mv(e,t){t===void 0&&(t=Jn);let[n]=e,r=Tp(n?De(n):null),[o,a]=(0,b.useState)(bp);function i(){a(()=>e.length?e.map(s=>Pp(s)?r:new ra(t(s),s)):bp)}let l=Hi({callback:i});return Qe(()=>{l?.disconnect(),i(),e.forEach(s=>l?.observe(s))},[e]),o}function Up(e){if(!e)return null;if(e.children.length>1)return e;let t=e.children[0];return Br(t)?t:e}function Tv(e){let{measure:t}=e,[n,r]=(0,b.useState)(null),o=(0,b.useCallback)(c=>{for(let{target:u}of c)if(Br(u)){r(f=>{let g=t(u);return f?{...f,width:g.width,height:g.height}:g});break}},[t]),a=Hi({callback:o}),i=(0,b.useCallback)(c=>{let u=Up(c);a?.disconnect(),u&&a?.observe(u),r(u?t(u):null)},[t,a]),[l,s]=Jo(i);return(0,b.useMemo)(()=>({nodeRef:l,rect:n,setRef:s}),[n,l,s])}var Uv=[{sensor:Vi,options:{}},{sensor:Gi,options:{}}],Av={current:{}},Fi={draggable:{measure:up},droppable:{measure:up,strategy:aa.WhileDragging,frequency:Kc.Optimized},dragOverlay:{measure:Jn}},Xn=class extends Map{get(t){var n;return t!=null&&(n=super.get(t))!=null?n:void 0}toArray(){return Array.from(this.values())}getEnabled(){return this.toArray().filter(t=>{let{disabled:n}=t;return!n})}getNodeFor(t){var n,r;return(n=(r=this.get(t))==null?void 0:r.node.current)!=null?n:void 0}},Ov={activatorEvent:null,active:null,activeNode:null,activeNodeRect:null,collisions:null,containerNodeRect:null,draggableNodes:new Map,droppableRects:new Map,droppableContainers:new Xn,over:null,dragOverlay:{nodeRef:{current:null},rect:null,setRef:qi},scrollableAncestors:[],scrollableAncestorRects:[],measuringConfiguration:Fi,measureDroppableContainers:qi,windowRect:null,measuringScheduled:!1},Ap={activatorEvent:null,activators:[],active:null,activeNodeRect:null,ariaDescribedById:{draggable:""},dispatch:qi,draggableNodes:new Map,over:null,measureDroppableContainers:qi},ia=(0,b.createContext)(Ap),Op=(0,b.createContext)(Ov);function jv(){return{draggable:{active:null,initialCoordinates:{x:0,y:0},nodes:new Map,translate:{x:0,y:0}},droppable:{containers:new Xn}}}function Bv(e,t){switch(t.type){case de.DragStart:return{...e,draggable:{...e.draggable,initialCoordinates:t.initialCoordinates,active:t.active}};case de.DragMove:return e.draggable.active==null?e:{...e,draggable:{...e.draggable,translate:{x:t.coordinates.x-e.draggable.initialCoordinates.x,y:t.coordinates.y-e.draggable.initialCoordinates.y}}};case de.DragEnd:case de.DragCancel:return{...e,draggable:{...e.draggable,active:null,initialCoordinates:{x:0,y:0},translate:{x:0,y:0}}};case de.RegisterDroppable:{let{element:n}=t,{id:r}=n,o=new Xn(e.droppable.containers);return o.set(r,n),{...e,droppable:{...e.droppable,containers:o}}}case de.SetDroppableDisabled:{let{id:n,key:r,disabled:o}=t,a=e.droppable.containers.get(n);if(!a||r!==a.key)return e;let i=new Xn(e.droppable.containers);return i.set(n,{...a,disabled:o}),{...e,droppable:{...e.droppable,containers:i}}}case de.UnregisterDroppable:{let{id:n,key:r}=t,o=e.droppable.containers.get(n);if(!o||r!==o.key)return e;let a=new Xn(e.droppable.containers);return a.delete(n),{...e,droppable:{...e.droppable,containers:a}}}default:return e}}function Fv(e){let{disabled:t}=e,{active:n,activatorEvent:r,draggableNodes:o}=(0,b.useContext)(ia),a=ea(r),i=ea(n?.id);return(0,b.useEffect)(()=>{if(!t&&!r&&a&&i!=null){if(!Vr(a)||document.activeElement===a.target)return;let l=o.get(i);if(!l)return;let{activatorNode:s,node:c}=l;if(!s.current&&!c.current)return;requestAnimationFrame(()=>{for(let u of[s.current,c.current]){if(!u)continue;let f=lp(u);if(f){f.focus();break}}})}},[r,t,o,i,a]),null}function jp(e,t){let{transform:n,...r}=t;return e!=null&&e.length?e.reduce((o,a)=>a({transform:o,...r}),n):n}function qv(e){return(0,b.useMemo)(()=>({draggable:{...Fi.draggable,...e?.draggable},droppable:{...Fi.droppable,...e?.droppable},dragOverlay:{...Fi.dragOverlay,...e?.dragOverlay}}),[e?.draggable,e?.droppable,e?.dragOverlay])}function Gv(e){let{activeNode:t,measure:n,initialRect:r,config:o=!0}=e,a=(0,b.useRef)(!1),{x:i,y:l}=typeof o=="boolean"?{x:o,y:o}:o;Qe(()=>{if(!i&&!l||!t){a.current=!1;return}if(a.current||!r)return;let c=t?.node.current;if(!c||c.isConnected===!1)return;let u=n(c),f=_p(u,r);if(i||(f.x=0),l||(f.y=0),a.current=!0,Math.abs(f.x)>0||Math.abs(f.y)>0){let g=Dp(c);g&&g.scrollBy({top:f.y,left:f.x})}},[t,i,l,r,n])}var Zi=(0,b.createContext)({...vt,scaleX:1,scaleY:1}),In;(function(e){e[e.Uninitialized=0]="Uninitialized",e[e.Initializing=1]="Initializing",e[e.Initialized=2]="Initialized"})(In||(In={}));var Bp=(0,b.memo)(function(t){var n,r,o,a;let{id:i,accessibility:l,autoScroll:s=!0,children:c,sensors:u=Uv,collisionDetection:f=J0,measuring:g,modifiers:h,...w}=t,v=(0,b.useReducer)(Bv,void 0,jv),[S,m]=v,[d,p]=G0(),[y,x]=(0,b.useState)(In.Uninitialized),_=y===In.Initialized,{draggable:{active:C,nodes:k,translate:E},droppable:{containers:L}}=S,N=C!=null?k.get(C):null,ue=(0,b.useRef)({initial:null,translated:null}),Le=(0,b.useMemo)(()=>{var xe;return C!=null?{id:C,data:(xe=N?.data)!=null?xe:Av,rect:ue}:null},[C,N]),he=(0,b.useRef)(null),[xt,kt]=(0,b.useState)(null),[U,W]=(0,b.useState)(null),j=Fr(w,Object.values(w)),Ln=Hn("DndDescribedBy",i),fa=(0,b.useMemo)(()=>L.getEnabled(),[L]),Re=qv(g),{droppableRects:Mt,measureDroppableContainers:En,measuringScheduled:Xr}=_v(fa,{dragging:_,dependencies:[E.x,E.y],config:Re.droppable}),Xe=Cv(k,C),pa=(0,b.useMemo)(()=>U?ta(U):null,[U]),Xt=hh(),Tt=Iv(Xe,Re.draggable.measure);Gv({activeNode:C!=null?k.get(C):null,config:Xt.layoutShiftCompensation,initialRect:Tt,measure:Re.draggable.measure});let B=hp(Xe,Re.draggable.measure,Tt),Jr=hp(Xe?Xe.parentElement:null),Ct=(0,b.useRef)({activatorEvent:null,active:null,activeNode:Xe,collisionRect:null,collisions:null,droppableRects:Mt,draggableNodes:k,draggingNode:null,draggingNodeRect:null,droppableContainers:L,over:null,scrollableAncestors:[],scrollAdjustedTranslate:null}),or=L.getNodeFor((n=Ct.current.over)==null?void 0:n.id),Ut=Tv({measure:Re.dragOverlay.measure}),ar=(r=Ut.nodeRef.current)!=null?r:Xe,ir=_?(o=Ut.rect)!=null?o:B:null,pd=!!(Ut.nodeRef.current&&Ut.rect),gd=Ev(pd?null:B),vl=Tp(ar?De(ar):null),Jt=Pv(_?or??Xe:null),ga=Mv(Jt),ha=jp(h,{transform:{x:E.x-gd.x,y:E.y-gd.y,scaleX:1,scaleY:1},activatorEvent:U,active:Le,activeNodeRect:B,containerNodeRect:Jr,draggingNodeRect:ir,over:Ct.current.over,overlayNodeRect:Ut.rect,scrollableAncestors:Jt,scrollableAncestorRects:ga,windowRect:vl}),hd=pa?Zn(pa,E):null,yd=Nv(Jt),ch=vp(yd),dh=vp(yd,[B]),lr=Zn(ha,ch),sr=ir?rv(ir,ha):null,eo=Le&&sr?f({active:Le,collisionRect:sr,droppableRects:Mt,droppableContainers:fa,pointerCoordinates:hd}):null,vd=Cp(eo,"id"),[en,bd]=(0,b.useState)(null),uh=pd?ha:Zn(ha,dh),mh=tv(uh,(a=en?.rect)!=null?a:null,B),bl=(0,b.useRef)(null),wd=(0,b.useCallback)((xe,je)=>{let{sensor:Be,options:tn}=je;if(he.current==null)return;let Je=k.get(he.current);if(!Je)return;let Fe=xe.nativeEvent,St=new Be({active:he.current,activeNode:Je,event:Fe,options:tn,context:Ct,onAbort(ye){if(!k.get(ye))return;let{onDragAbort:_t}=j.current,At={id:ye};_t?.(At),d({type:"onDragAbort",event:At})},onPending(ye,nn,_t,At){if(!k.get(ye))return;let{onDragPending:no}=j.current,rn={id:ye,constraint:nn,initialCoordinates:_t,offset:At};no?.(rn),d({type:"onDragPending",event:rn})},onStart(ye){let nn=he.current;if(nn==null)return;let _t=k.get(nn);if(!_t)return;let{onDragStart:At}=j.current,to={activatorEvent:Fe,active:{id:nn,data:_t.data,rect:ue}};(0,Kn.unstable_batchedUpdates)(()=>{At?.(to),x(In.Initializing),m({type:de.DragStart,initialCoordinates:ye,active:nn}),d({type:"onDragStart",event:to}),kt(bl.current),W(Fe)})},onMove(ye){m({type:de.DragMove,coordinates:ye})},onEnd:cr(de.DragEnd),onCancel:cr(de.DragCancel)});bl.current=St;function cr(ye){return async function(){let{active:_t,collisions:At,over:to,scrollAdjustedTranslate:no}=Ct.current,rn=null;if(_t&&no){let{cancelDrop:ro}=j.current;rn={activatorEvent:Fe,active:_t,collisions:At,delta:no,over:to},ye===de.DragEnd&&typeof ro=="function"&&await Promise.resolve(ro(rn))&&(ye=de.DragCancel)}he.current=null,(0,Kn.unstable_batchedUpdates)(()=>{m({type:ye}),x(In.Uninitialized),bd(null),kt(null),W(null),bl.current=null;let ro=ye===de.DragEnd?"onDragEnd":"onDragCancel";if(rn){let wl=j.current[ro];wl?.(rn),d({type:ro,event:rn})}})}}},[k]),fh=(0,b.useCallback)((xe,je)=>(Be,tn)=>{let Je=Be.nativeEvent,Fe=k.get(tn);if(he.current!==null||!Fe||Je.dndKit||Je.defaultPrevented)return;let St={active:Fe};xe(Be,je.options,St)===!0&&(Je.dndKit={capturedBy:je.sensor},he.current=tn,wd(Be,je))},[k,wd]),xd=Sv(u,fh);zv(u),Qe(()=>{B&&y===In.Initializing&&x(In.Initialized)},[B,y]),(0,b.useEffect)(()=>{let{onDragMove:xe}=j.current,{active:je,activatorEvent:Be,collisions:tn,over:Je}=Ct.current;if(!je||!Be)return;let Fe={active:je,activatorEvent:Be,collisions:tn,delta:{x:lr.x,y:lr.y},over:Je};(0,Kn.unstable_batchedUpdates)(()=>{xe?.(Fe),d({type:"onDragMove",event:Fe})})},[lr.x,lr.y]),(0,b.useEffect)(()=>{let{active:xe,activatorEvent:je,collisions:Be,droppableContainers:tn,scrollAdjustedTranslate:Je}=Ct.current;if(!xe||he.current==null||!je||!Je)return;let{onDragOver:Fe}=j.current,St=tn.get(vd),cr=St&&St.rect.current?{id:St.id,rect:St.rect.current,data:St.data,disabled:St.disabled}:null,ye={active:xe,activatorEvent:je,collisions:Be,delta:{x:Je.x,y:Je.y},over:cr};(0,Kn.unstable_batchedUpdates)(()=>{bd(cr),Fe?.(ye),d({type:"onDragOver",event:ye})})},[vd]),Qe(()=>{Ct.current={activatorEvent:U,active:Le,activeNode:Xe,collisionRect:sr,collisions:eo,droppableRects:Mt,draggableNodes:k,draggingNode:ar,draggingNodeRect:ir,droppableContainers:L,over:en,scrollableAncestors:Jt,scrollAdjustedTranslate:lr},ue.current={initial:ir,translated:sr}},[Le,Xe,eo,sr,k,ar,ir,Mt,L,en,Jt,lr]),wv({...Xt,delta:E,draggingRect:sr,pointerCoordinates:hd,scrollableAncestors:Jt,scrollableAncestorRects:ga});let ph=(0,b.useMemo)(()=>({active:Le,activeNode:Xe,activeNodeRect:B,activatorEvent:U,collisions:eo,containerNodeRect:Jr,dragOverlay:Ut,draggableNodes:k,droppableContainers:L,droppableRects:Mt,over:en,measureDroppableContainers:En,scrollableAncestors:Jt,scrollableAncestorRects:ga,measuringConfiguration:Re,measuringScheduled:Xr,windowRect:vl}),[Le,Xe,B,U,eo,Jr,Ut,k,L,Mt,en,En,Jt,ga,Re,Xr,vl]),gh=(0,b.useMemo)(()=>({activatorEvent:U,activators:xd,active:Le,activeNodeRect:B,ariaDescribedById:{draggable:Ln},dispatch:m,draggableNodes:k,over:en,measureDroppableContainers:En}),[U,xd,Le,B,m,Ln,k,en,En]);return b.default.createElement(kp.Provider,{value:p},b.default.createElement(ia.Provider,{value:gh},b.default.createElement(Op.Provider,{value:ph},b.default.createElement(Zi.Provider,{value:mh},c)),b.default.createElement(Fv,{disabled:l?.restoreFocus===!1})),b.default.createElement(W0,{...l,hiddenTextDescribedById:Ln}));function hh(){let xe=xt?.autoScrollEnabled===!1,je=typeof s=="object"?s.enabled===!1:s===!1,Be=_&&!xe&&!je;return typeof s=="object"?{...s,enabled:Be}:{enabled:Be}}}),Vv=(0,b.createContext)(null),wp="button",$v="Draggable";function Fp(e){let{id:t,data:n,disabled:r=!1,attributes:o}=e,a=Hn($v),{activators:i,activatorEvent:l,active:s,activeNodeRect:c,ariaDescribedById:u,draggableNodes:f,over:g}=(0,b.useContext)(ia),{role:h=wp,roleDescription:w="draggable",tabIndex:v=0}=o??{},S=s?.id===t,m=(0,b.useContext)(S?Zi:Vv),[d,p]=Jo(),[y,x]=Jo(),_=Rv(i,t),C=Fr(n);Qe(()=>(f.set(t,{id:t,key:a,node:d,activatorNode:y,data:C}),()=>{let E=f.get(t);E&&E.key===a&&f.delete(t)}),[f,t]);let k=(0,b.useMemo)(()=>({role:h,tabIndex:v,"aria-disabled":r,"aria-pressed":S&&h===wp?!0:void 0,"aria-roledescription":w,"aria-describedby":u.draggable}),[r,h,v,S,w,u.draggable]);return{active:s,activatorEvent:l,activeNodeRect:c,attributes:k,isDragging:S,listeners:r?void 0:_,node:d,over:g,setNodeRef:p,setActivatorNodeRef:x,transform:m}}function er(){return(0,b.useContext)(Op)}var Wv="Droppable",Hv={timeout:25};function la(e){let{data:t,disabled:n=!1,id:r,resizeObserverConfig:o}=e,a=Hn(Wv),{active:i,dispatch:l,over:s,measureDroppableContainers:c}=(0,b.useContext)(ia),u=(0,b.useRef)({disabled:n}),f=(0,b.useRef)(!1),g=(0,b.useRef)(null),h=(0,b.useRef)(null),{disabled:w,updateMeasurementsFor:v,timeout:S}={...Hv,...o},m=Fr(v??r),d=(0,b.useCallback)(()=>{if(!f.current){f.current=!0;return}h.current!=null&&clearTimeout(h.current),h.current=setTimeout(()=>{c(Array.isArray(m.current)?m.current:[m.current]),h.current=null},S)},[S]),p=Hi({callback:d,disabled:w||!i}),y=(0,b.useCallback)((k,E)=>{p&&(E&&(p.unobserve(E),f.current=!1),k&&p.observe(k))},[p]),[x,_]=Jo(y),C=Fr(t);return(0,b.useEffect)(()=>{!p||!x.current||(p.disconnect(),f.current=!1,p.observe(x.current))},[x,p]),(0,b.useEffect)(()=>(l({type:de.RegisterDroppable,element:{id:r,key:a,disabled:n,node:x,rect:g,data:C}}),()=>l({type:de.UnregisterDroppable,key:a,id:r})),[r]),(0,b.useEffect)(()=>{n!==u.current.disabled&&(l({type:de.SetDroppableDisabled,id:r,key:a,disabled:n}),u.current.disabled=n)},[r,a,n,l]),{active:i,rect:g,isOver:s?.id===r,node:x,over:s,setNodeRef:_}}function Zv(e){let{animation:t,children:n}=e,[r,o]=(0,b.useState)(null),[a,i]=(0,b.useState)(null),l=ea(n);return!n&&!r&&l&&o(l),Qe(()=>{if(!a)return;let s=r?.key,c=r?.props.id;if(s==null||c==null){o(null);return}Promise.resolve(t(c,a)).then(()=>{o(null)})},[t,r,a]),b.default.createElement(b.default.Fragment,null,n,r?(0,b.cloneElement)(r,{ref:i}):null)}var Qv={x:0,y:0,scaleX:1,scaleY:1};function Kv(e){let{children:t}=e;return b.default.createElement(ia.Provider,{value:Ap},b.default.createElement(Zi.Provider,{value:Qv},t))}var Yv={position:"fixed",touchAction:"none"},Xv=e=>Vr(e)?"transform 250ms ease":void 0,Jv=(0,b.forwardRef)((e,t)=>{let{as:n,activatorEvent:r,adjustScale:o,children:a,className:i,rect:l,style:s,transform:c,transition:u=Xv}=e;if(!l)return null;let f=o?c:{...c,scaleX:1,scaleY:1},g={...Yv,width:l.width,height:l.height,top:l.top,left:l.left,transform:Ze.Transform.toString(f),transformOrigin:o&&r?Z0(r,l):void 0,transition:typeof u=="function"?u(r):u,...s};return b.default.createElement(n,{className:i,style:g,ref:t},a)}),e1=e=>t=>{let{active:n,dragOverlay:r}=t,o={},{styles:a,className:i}=e;if(a!=null&&a.active)for(let[l,s]of Object.entries(a.active))s!==void 0&&(o[l]=n.node.style.getPropertyValue(l),n.node.style.setProperty(l,s));if(a!=null&&a.dragOverlay)for(let[l,s]of Object.entries(a.dragOverlay))s!==void 0&&r.node.style.setProperty(l,s);return i!=null&&i.active&&n.node.classList.add(i.active),i!=null&&i.dragOverlay&&r.node.classList.add(i.dragOverlay),function(){for(let[s,c]of Object.entries(o))n.node.style.setProperty(s,c);i!=null&&i.active&&n.node.classList.remove(i.active)}},t1=e=>{let{transform:{initial:t,final:n}}=e;return[{transform:Ze.Transform.toString(t)},{transform:Ze.Transform.toString(n)}]},n1={duration:250,easing:"ease",keyframes:t1,sideEffects:e1({styles:{active:{opacity:"0"}}})};function r1(e){let{config:t,draggableNodes:n,droppableContainers:r,measuringConfiguration:o}=e;return Xo((a,i)=>{if(t===null)return;let l=n.get(a);if(!l)return;let s=l.node.current;if(!s)return;let c=Up(i);if(!c)return;let{transform:u}=De(i).getComputedStyle(i),f=Ip(u);if(!f)return;let g=typeof t=="function"?t:o1(t);return Rp(s,o.draggable.measure),g({active:{id:a,data:l.data,node:s,rect:o.draggable.measure(s)},draggableNodes:n,dragOverlay:{node:i,rect:o.dragOverlay.measure(c)},droppableContainers:r,measuringConfiguration:o,transform:f})})}function o1(e){let{duration:t,easing:n,sideEffects:r,keyframes:o}={...n1,...e};return a=>{let{active:i,dragOverlay:l,transform:s,...c}=a;if(!t)return;let u={x:l.rect.left-i.rect.left,y:l.rect.top-i.rect.top},f={scaleX:s.scaleX!==1?i.rect.width*s.scaleX/l.rect.width:1,scaleY:s.scaleY!==1?i.rect.height*s.scaleY/l.rect.height:1},g={x:s.x-u.x,y:s.y-u.y,...f},h=o({...c,active:i,dragOverlay:l,transform:{initial:s,final:g}}),[w]=h,v=h[h.length-1];if(JSON.stringify(w)===JSON.stringify(v))return;let S=r?.({active:i,dragOverlay:l,...c}),m=l.node.animate(h,{duration:t,easing:n,fill:"forwards"});return new Promise(d=>{m.onfinish=()=>{S?.(),d()}})}}var xp=0;function a1(e){return(0,b.useMemo)(()=>{if(e!=null)return xp++,xp},[e])}var qp=b.default.memo(e=>{let{adjustScale:t=!1,children:n,dropAnimation:r,style:o,transition:a,modifiers:i,wrapperElement:l="div",className:s,zIndex:c=999}=e,{activatorEvent:u,active:f,activeNodeRect:g,containerNodeRect:h,draggableNodes:w,droppableContainers:v,dragOverlay:S,over:m,measuringConfiguration:d,scrollableAncestors:p,scrollableAncestorRects:y,windowRect:x}=er(),_=(0,b.useContext)(Zi),C=a1(f?.id),k=jp(i,{activatorEvent:u,active:f,activeNodeRect:g,containerNodeRect:h,draggingNodeRect:S.rect,over:m,overlayNodeRect:S.rect,scrollableAncestors:p,scrollableAncestorRects:y,transform:_,windowRect:x}),E=Xc(g),L=r1({config:r,draggableNodes:w,droppableContainers:v,measuringConfiguration:d}),N=E?S.setRef:void 0;return b.default.createElement(Kv,null,b.default.createElement(Zv,{animation:L},f&&C?b.default.createElement(Jv,{key:C,id:f.id,ref:N,as:l,activatorEvent:u,adjustScale:t,className:s,transition:a,rect:E,style:{zIndex:c,...o},transform:k},n):null))});var Gp=P(le(),1);function Vp(){let{active:e,measureDroppableContainers:t}=er(),n=e!=null;return(0,Gp.useEffect)(()=>{if(!n)return;let r=0,o=()=>{r||(r=requestAnimationFrame(()=>{r=0,t([])}))};return window.addEventListener("scroll",o,{capture:!0,passive:!0}),()=>{window.removeEventListener("scroll",o,{capture:!0}),r&&cancelAnimationFrame(r)}},[n,t]),null}var te=P(le());function Yi(e,t,n){let r=e.slice();return r.splice(n<0?r.length+n:n,0,r.splice(t,1)[0]),r}function i1(e,t){return e.reduce((n,r,o)=>{let a=t.get(r);return a&&(n[o]=a),n},Array(e.length))}function Qi(e){return e!==null&&e>=0}function l1(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function s1(e){return typeof e=="boolean"?{draggable:e,droppable:e}:e}var Xi=e=>{let{rects:t,activeIndex:n,overIndex:r,index:o}=e,a=Yi(t,r,n),i=t[o],l=a[o];return!l||!i?null:{x:l.left-i.left,y:l.top-i.top,scaleX:l.width/i.width,scaleY:l.height/i.height}};var Ki={scaleX:1,scaleY:1},$p=e=>{var t;let{activeIndex:n,activeNodeRect:r,index:o,rects:a,overIndex:i}=e,l=(t=a[n])!=null?t:r;if(!l)return null;if(o===n){let c=a[i];return c?{x:0,y:n<i?c.top+c.height-(l.top+l.height):c.top-l.top,...Ki}:null}let s=c1(a,o,n);return o>n&&o<=i?{x:0,y:-l.height-s,...Ki}:o<n&&o>=i?{x:0,y:l.height+s,...Ki}:{x:0,y:0,...Ki}};function c1(e,t,n){let r=e[t],o=e[t-1],a=e[t+1];return r?n<t?o?r.top-(o.top+o.height):a?a.top-(r.top+r.height):0:a?a.top-(r.top+r.height):o?r.top-(o.top+o.height):0:0}var Wp="Sortable",Hp=te.default.createContext({activeIndex:-1,containerId:Wp,disableTransforms:!1,items:[],overIndex:-1,useDragOverlay:!1,sortedRects:[],strategy:Xi,disabled:{draggable:!1,droppable:!1}});function Zp(e){let{children:t,id:n,items:r,strategy:o=Xi,disabled:a=!1}=e,{active:i,dragOverlay:l,droppableRects:s,over:c,measureDroppableContainers:u}=er(),f=Hn(Wp,n),g=l.rect!==null,h=(0,te.useMemo)(()=>r.map(_=>typeof _=="object"&&"id"in _?_.id:_),[r]),w=i!=null,v=i?h.indexOf(i.id):-1,S=c?h.indexOf(c.id):-1,m=(0,te.useRef)(h),d=!l1(h,m.current),p=S!==-1&&v===-1||d,y=s1(a);Qe(()=>{d&&w&&u(h)},[d,h,w,u]),(0,te.useEffect)(()=>{m.current=h},[h]);let x=(0,te.useMemo)(()=>({activeIndex:v,containerId:f,disabled:y,disableTransforms:p,items:h,overIndex:S,useDragOverlay:g,sortedRects:i1(h,s),strategy:o}),[v,f,y.draggable,y.droppable,p,h,S,s,g,o]);return te.default.createElement(Hp.Provider,{value:x},t)}var d1=e=>{let{id:t,items:n,activeIndex:r,overIndex:o}=e;return Yi(n,r,o).indexOf(t)},u1=e=>{let{containerId:t,isSorting:n,wasDragging:r,index:o,items:a,newIndex:i,previousItems:l,previousContainerId:s,transition:c}=e;return!c||!r||l!==a&&o===i?!1:n?!0:i!==o&&t===s},m1={duration:200,easing:"ease"},Qp="transform",f1=Ze.Transition.toString({property:Qp,duration:0,easing:"linear"}),p1={roleDescription:"sortable"};function g1(e){let{disabled:t,index:n,node:r,rect:o}=e,[a,i]=(0,te.useState)(null),l=(0,te.useRef)(n);return Qe(()=>{if(!t&&n!==l.current&&r.current){let s=o.current;if(s){let c=Jn(r.current,{ignoreTransform:!0}),u={x:s.left-c.left,y:s.top-c.top,scaleX:s.width/c.width,scaleY:s.height/c.height};(u.x||u.y)&&i(u)}}n!==l.current&&(l.current=n)},[t,n,r,o]),(0,te.useEffect)(()=>{a&&i(null)},[a]),a}function Ji(e){let{animateLayoutChanges:t=u1,attributes:n,disabled:r,data:o,getNewIndex:a=d1,id:i,strategy:l,resizeObserverConfig:s,transition:c=m1}=e,{items:u,containerId:f,activeIndex:g,disabled:h,disableTransforms:w,sortedRects:v,overIndex:S,useDragOverlay:m,strategy:d}=(0,te.useContext)(Hp),p=h1(r,h),y=u.indexOf(i),x=(0,te.useMemo)(()=>({sortable:{containerId:f,index:y,items:u},...o}),[f,o,y,u]),_=(0,te.useMemo)(()=>u.slice(u.indexOf(i)),[u,i]),{rect:C,node:k,isOver:E,setNodeRef:L}=la({id:i,data:x,disabled:p.droppable,resizeObserverConfig:{updateMeasurementsFor:_,...s}}),{active:N,activatorEvent:ue,activeNodeRect:Le,attributes:he,setNodeRef:xt,listeners:kt,isDragging:U,over:W,setActivatorNodeRef:j,transform:Ln}=Fp({id:i,data:x,attributes:{...p1,...n},disabled:p.draggable}),fa=op(L,xt),Re=!!N,Mt=Re&&!w&&Qi(g)&&Qi(S),En=!m&&U,Xr=En&&Mt?Ln:null,pa=Mt?Xr??(l??d)({rects:v,activeNodeRect:Le,activeIndex:g,overIndex:S,index:y}):null,Xt=Qi(g)&&Qi(S)?a({id:i,items:u,activeIndex:g,overIndex:S}):y,Tt=N?.id,B=(0,te.useRef)({activeId:Tt,items:u,newIndex:Xt,containerId:f}),Jr=u!==B.current.items,Ct=t({active:N,containerId:f,isDragging:U,isSorting:Re,id:i,index:y,items:u,newIndex:B.current.newIndex,previousItems:B.current.items,previousContainerId:B.current.containerId,transition:c,wasDragging:B.current.activeId!=null}),or=g1({disabled:!Ct,index:y,node:k,rect:C});return(0,te.useEffect)(()=>{Re&&B.current.newIndex!==Xt&&(B.current.newIndex=Xt),f!==B.current.containerId&&(B.current.containerId=f),u!==B.current.items&&(B.current.items=u)},[Re,Xt,f,u]),(0,te.useEffect)(()=>{if(Tt===B.current.activeId)return;if(Tt&&!B.current.activeId){B.current.activeId=Tt;return}let ar=setTimeout(()=>{B.current.activeId=Tt},50);return()=>clearTimeout(ar)},[Tt]),{active:N,activeIndex:g,attributes:he,data:x,rect:C,index:y,newIndex:Xt,items:u,isOver:E,isSorting:Re,isDragging:U,listeners:kt,node:k,overIndex:S,over:W,setNodeRef:fa,setActivatorNodeRef:j,setDroppableNodeRef:L,setDraggableNodeRef:xt,transform:or??pa,transition:Ut()};function Ut(){if(or||Jr&&B.current.newIndex===y)return f1;if(!(En&&!Vr(ue)||!c)&&(Re||Ct))return Ze.Transition.toString({...c,property:Qp})}}function h1(e,t){var n,r;return typeof e=="boolean"?{draggable:e,droppable:!1}:{draggable:(n=e?.draggable)!=null?n:t.draggable,droppable:(r=e?.droppable)!=null?r:t.droppable}}var Hb=[A.Down,A.Right,A.Up,A.Left];var el=["comandante","comandanteParceiro","mainDeck","sideboard","maybeboard"];function $r(e){return e==="comandante"||e==="comandanteParceiro"}function tr(e){return new Set(["Plains","Island","Swamp","Mountain","Forest","Wastes"]).has(e.trim())}function st(e,t){return t==="pt"?e.pageNamePt??e.name:e.name}var nl=["Creature","Planeswalker","Instant","Sorcery","Artifact","Enchantment","Battle","Land","Other"],y1=["W","U","B","R","G"],v1={W:"White",U:"Blue",B:"Black",R:"Red",G:"Green"},Xp={Creature:"Criatura",Planeswalker:"Planeswalker",Instant:"M\xE1gica Instant\xE2nea",Sorcery:"Feiti\xE7o",Artifact:"Artefato",Enchantment:"Encantamento",Battle:"Batalha",Land:"Terreno",Other:"Outro"},Jp={Creature:"Criaturas",Planeswalker:"Planeswalkers",Instant:"M\xE1gicas Instant\xE2neas",Sorcery:"Feiti\xE7os",Artifact:"Artefatos",Enchantment:"Encantamentos",Battle:"Batalhas",Land:"Terrenos",Other:"Outros"},rl={Colorless:"Incolor",White:"Branco",Blue:"Azul",Black:"Preto",Red:"Vermelho",Green:"Verde",Multicolor:"Multicolor"};function sa(e){if(!e)return"Other";for(let t of nl)if(e.includes(t))return t;return"Other"}function Kp(e){if(!e||e.length===0)return"0-colorless";if(e.length>1)return"9-multi";let t=y1.indexOf(e[0]);return`1-${t===-1?9:t}`}function ol(e){return!e||e.length===0?"Colorless":e.length>1?"Multicolor":v1[e[0]]??"Colorless"}function eg(e){return sa(e.enrichment?.typeLine)}function Qt(e,t){return t==="color"?ol(e.enrichment?.colorIdentity):t==="cmc"?e.enrichment?.cmc!==void 0?String(e.enrichment.cmc):"?":eg(e)}function Yp(e){return e.enrichment?.cmc??0}function b1(e,t){return Kp(e.enrichment?.colorIdentity).localeCompare(Kp(t.enrichment?.colorIdentity))}function tg(e,t,n){let r=n==="pt"?"pt-BR":void 0;return st(e,n).localeCompare(st(t,n),r)}function w1(e,t){return e.pageLowestPrice===void 0&&t.pageLowestPrice===void 0?0:e.pageLowestPrice===void 0?1:t.pageLowestPrice===void 0?-1:t.pageLowestPrice-e.pageLowestPrice}function x1(e,t){switch(e){case"name":return(n,r)=>tg(n,r,t);case"color":return b1;case"price":return w1;case"cmc":return(n,r)=>Yp(n)-Yp(r)}}function Jc(e,t,n,r,o){let a=c=>c.customOrder?.axis===t&&c.customOrder?.groupKey===n,i=e.filter(a).sort((c,u)=>c.customOrder.rank-u.customOrder.rank),l=x1(r,o),s=e.filter(c=>!a(c)).sort((c,u)=>l(c,u)||tg(c,u,"en"));return[...i,...s]}function k1(e,t,n){let r=new Map;for(let a of e){let i=eg(a),l=r.get(i)??[];l.push(a),r.set(i,l)}let o=[];for(let a of nl){let i=r.get(a);!i||i.length===0||o.push({type:a,cards:Jc(i,"type",a,t,n)})}return o}var C1=["Colorless","White","Blue","Black","Red","Green","Multicolor"];function S1(e,t,n){let r=new Map;for(let a of e){let i=ol(a.enrichment?.colorIdentity),l=r.get(i)??[];l.push(a),r.set(i,l)}let o=[];for(let a of C1){let i=r.get(a);!i||i.length===0||o.push({type:a,cards:Jc(i,"color",a,t,n)})}return o}var tl="unknown";function _1(e,t,n){let r=new Map;for(let l of e){let s=l.enrichment?.cmc??tl,c=r.get(s)??[];c.push(l),r.set(s,c)}let o=[...r.keys()].filter(l=>typeof l=="number").sort((l,s)=>l-s),a=r.has(tl)?[...o,tl]:o,i=[];for(let l of a){let s=r.get(l);if(!s||s.length===0)continue;let c=l===tl?"?":String(l);i.push({type:c,cards:Jc(s,"cmc",c,t,n)})}return i}function ca(e,t="type",n="cmc",r="en"){return t==="color"?S1(e,n,r):t==="cmc"?_1(e,n,r):k1(e,n,r)}function ed(e){let t={comandante:[],comandanteParceiro:[],mainDeck:[],sideboard:[],maybeboard:[]};for(let n of e)t[n.zone].push(n);return t}var I1=new Set(el);function D1(e){return typeof e=="string"&&I1.has(e)}function L1(e){let t=e.over?.id;return D1(t)?t:void 0}function ng(e,t,n,r,o,a=!1){let i=e.active.id,l=L1(e);if(l)return{kind:"move",cardId:i,toZone:l};let s=e.over?.id;if(s===void 0)return{kind:"noop"};let c=t.find(d=>d.id===i),u=t.find(d=>d.id===s);if(!c||!u||c.id===u.id)return{kind:"noop"};if(c.zone!==u.zone){let d=E1(c,u,t,n,r,o,a);return{kind:"move",cardId:i,toZone:u.zone,...d&&{place:d}}}let f=Qt(c,n),g=Qt(u,n);if(f!==g)return{kind:"noop"};let h=t.filter(d=>d.zone===c.zone),w=ca(h,n,r,o).find(d=>d.type===f);if(!w)return{kind:"noop"};let v=w.cards.map(d=>d.id),S=v.indexOf(c.id),m=v.indexOf(u.id);return S===-1||m===-1?{kind:"noop"}:{kind:"reorder",groupingAxis:n,groupKey:f,orderedCardIds:Yi(v,S,m)}}function rg(e,t,n,r=!1){if(!e||!t||e.id===t.id)return{kind:"none"};if(e.zone!==t.zone)return!og(t.zone)&&Qt(e,n)===Qt(t,n)?{kind:"move",toZone:t.zone,gap:{cardId:t.id,after:r}}:{kind:"move",toZone:t.zone};let o=Qt(t,n);return Qt(e,n)!==o?{kind:"blocked",zone:t.zone,groupKey:o}:{kind:"none"}}function og(e){return e==="comandante"||e==="comandanteParceiro"}function E1(e,t,n,r,o,a,i){if(og(t.zone))return;let l=Qt(t,r);if(Qt(e,r)!==l)return;let s=ca(n.filter(f=>f.zone===t.zone),r,o,a).find(f=>f.type===l);if(!s)return;let c=s.cards.map(f=>f.id),u=c.indexOf(t.id);if(u!==-1)return c.splice(u+(i?1:0),0,e.id),{groupingAxis:r,groupKey:l,orderedCardIds:c}}function da(e,t,n){return!e||!t?!1:n?e.left+e.width/2>t.left+t.width/2:e.top+e.height/2>t.top+t.height/2}var P1=500,N1=new Set(["mainDeck","comandanteParceiro","sideboard"]);function td(e){return N1.has(e.zone)&&!tr(e.name)}function ag(e,t=P1){let n=0,r=[];for(let a of e)if(td(a)){if(a.pageLowestPrice===void 0){r.push(a);continue}n+=a.pageLowestPrice*a.quantity}let o=n>t;return{cap:t,total:n,isOverCap:o,overAmount:o?n-t:0,isComplete:r.length===0,cardsMissingPrice:r}}var z1=new Set(["comandante","comandanteParceiro","mainDeck","sideboard"]);function ig(e){let t=0,n=[];for(let r of e)if(z1.has(r.zone)){if(r.pageLowestPrice===void 0){n.push(r);continue}t+=r.pageLowestPrice*r.quantity}return{total:t,isComplete:n.length===0,cardsMissingPrice:n}}var R1=new Set(["mainDeck","comandanteParceiro"]);function M1(e){return R1.has(e.zone)}function lg(e,t=99){let n=0;for(let o of e)M1(o)&&(n+=o.quantity);let r=n>t;return{cap:t,total:n,isOverCap:r,overAmount:r?n-t:0}}var T1=new Set(["comandante","comandanteParceiro","mainDeck"]);function sg(e){let t=0;for(let n of e)T1.has(n.zone)&&(t+=n.quantity);return t}var cg={asOf:"2026-07-27",source:"https://www.duelcommander.org/banlist/",bannedAsCompanion:["Lutri, the Spellchaser"],bannedAsCommander:["Ajani, Nacatl Pariah // Ajani, Nacatl Avenger","Arahbo, Roar of the World","Derevi, Empyrial Tactician","Dihada, Binder of Wills","Edgar Markov","Edric, Spymaster of Trest","Eris, Roar of the Storm","Ezio Auditore da Firenze","Geist of Saint Traft","Hogaak, Arisen Necropolis","Inalla, Archmage Ritualist","Krark, the Thumbless","Lumra, Bellow of the Woods","Minsc & Boo, Timeless Heroes","Old Stickfingers","Oloro, Ageless Ascetic","Omnath, Locus of Creation","Prime Speaker Vannifar","Raffine, Scheming Seer","Rograkh, Son of Rohgahh","Shorikai, Genesis Engine","Spider-Man 2099","Tamiyo, Inquisitive Student","The Fantasticar","Urza, Lord High Artificer","Vial Smasher the Fierce","Yuriko, the Tiger's Shadow"],bannedInDeck:["Ancestral Recall","Ancient Tomb","Back to Basics","Balance","Bazaar of Baghdad","Black Lotus","Blood Moon","Capture of Jingzhou","Cavern of Souls","Channel","Chrome Mox","Comet, Stellar Pup","Dark Ritual","Deadly Rollick","Deflecting Swat","Dig Through Time","Emrakul, the Aeons Torn","Entomb","Fastbond","Field of the Dead","Fierce Guardianship","Flawless Maneuver","Food Chain","Force of Will","Gaea's Cradle","Genesis Storm","Gifts Ungiven","Grim Monolith","Hermit Druid","Humility","Imperial Seal","Invert Polarity","Jeweled Lotus","Karakas","Library of Alexandria","Lion's Eye Diamond","Lotus Petal","Maddening Hex","Mana Crypt","Mana Drain","Mana Vault","Mishra's Workshop","Mox Amber","Mox Diamond","Mox Emerald","Mox Jet","Mox Opal","Mox Pearl","Mox Ruby","Mox Sapphire","Mystical Tutor","Nadu, Winged Wisdom","Natural Order","Oath of Druids","Price of Progress","Protean Hulk","Ragavan, Nimble Pilferer","Rain of Filth","Reanimate","Scapeshift","Sensei's Divining Top","Serra's Sanctum","Sol Ring","Strip Mine","Temporal Manipulation","Thassa's Oracle","The One Ring","The Tabernacle at Pendrell Vale","Time Vault","Time Walk","Time Warp","Timetwister","Tinker","Tolarian Academy","Treasure Cruise","Underworld Breach","Uro, Titan of Nature's Wrath","Vampiric Tutor","Wasteland","White Plume Adventurer"],bannedForOffensiveContent:["Cleanse","Crusade","Imprison","Invoke Prejudice","Jihad","Pradesh Gypsies","Stone-Throwing Devils"]};var A1=new RegExp("[\u0300-\u036F]","g");function nd(e){let n=e.normalize("NFD").replace(A1,"").replace(/\s+/g," ").trim();return(n.split(/\s*\/\/\s*/)[0]??n).trim()}var Wr=cg;function rd(e){return new Set(e.map(t=>nd(t).toLowerCase()))}var O1=rd(Wr.bannedAsCompanion),j1=rd(Wr.bannedAsCommander),B1=rd([...Wr.bannedInDeck,...Wr.bannedForOffensiveContent]),dg=Wr.asOf,d2=Wr.source;function ug(e){let t=nd(e).toLowerCase();return O1.has(t)?"banned-as-companion":B1.has(t)?"banned-in-deck":j1.has(t)?"banned-as-commander":"unrestricted"}var F1=new Set(["comandante","comandanteParceiro"]),q1=new Set(["legal","restricted"]);function G1(e,t){let n=e.enrichment,r=n.legalities?.[t];return r===void 0?t==="commander"?!n.legalInCommander:!1:!q1.has(r)}function V1(e,t){let n=new Set,r=!1;for(let o of e){if(o.enrichmentStatus==="pending"||o.enrichmentStatus==="unavailable"){r=!0;continue}o.enrichment&&G1(o,t)&&n.add(o.id)}return{status:r?"unknown":"ok",illegalCardIds:n}}function $1(e){let t=new Set;for(let n of e){let r=ug(n.name),o=F1.has(n.zone);(r==="banned-in-deck"||r==="banned-as-companion"||r==="banned-as-commander"&&o)&&t.add(n.id)}return{status:"ok",illegalCardIds:t}}function mg(e,t){switch(t.legality.kind){case"scryfall":return V1(e,t.legality.key);case"duel500-banlist":return $1(e);case"none":return{status:"unchecked",illegalCardIds:new Set}}}function fg(e,t){return{...t.budgetCap!==void 0?{budget:ag(e,t.budgetCap)}:{value:ig(e)},...t.cardCountCap!==void 0?{cardCount:lg(e,t.cardCountCap)}:{deckCards:sg(e)},legality:mg(e,t)}}var Rg=P(le(),1);var Sg=P(le(),1);var xg=P(le(),1);var ua=P(le(),1),v2=(0,ua.createContext)(!0);var W1=new Set,H1=(0,ua.createContext)(W1);function al(e){return(0,ua.useContext)(H1).has(e)}function Hr(e){let t=e.pageImageUrl??e.enrichment?.imageUrl,n=!t&&(e.enrichmentStatus==="unavailable"||e.enrichmentStatus==="not-found");return{imageUrl:t,unresolved:n}}var yg=P(le(),1),Zr=P(z(),1),eb="https://www.ligamagic.com.br/arquivos/img/mtg/symb";function od({symbols:e,symbolGroups:t}){let n=t??(e?[e]:[]);return n.length===0?null:(0,Zr.jsx)("span",{className:"lmde-mana-cost",children:n.map((r,o)=>(0,Zr.jsxs)(yg.Fragment,{children:[o>0&&(0,Zr.jsx)("span",{className:"lmde-mana-cost__divider",children:"//"}),r.map((a,i)=>(0,Zr.jsx)("img",{className:"lmde-mana-cost__icon",src:`${eb}/${encodeURIComponent(a)}.svg`,alt:a},`${a}-${i}`))]},o))})}var ad=P(le(),1),id=P(z(),1);function tb(e){return e===void 0?"\u2014":`R$${e.toFixed(2).replace(".",",")}`}function ll({card:e,name:t,overBudget:n,className:r,as:o="span",title:a,onPriceChange:i}){let[l,s]=(0,ad.useState)(!1),[c,u]=(0,ad.useState)(""),f=e.pageLowestPrice===void 0,g=`${r}${f?" lmde-card__price--unknown":""}${n?" lmde-card__price--over-budget":""}`;function h(){i&&(u(e.pageLowestPrice!==void 0?String(e.pageLowestPrice):""),s(!0))}function w(){let m=Number.parseFloat(c.replace(",","."));!Number.isNaN(m)&&m>=0&&i?.(e.id,m),s(!1)}function v(m){m.key==="Enter"?w():m.key==="Escape"&&s(!1)}return l?(0,id.jsx)("input",{type:"number",min:0,step:"0.01",className:"lmde-price-input",value:c,autoFocus:!0,onClick:m=>m.stopPropagation(),onPointerDown:m=>m.stopPropagation(),onChange:m=>u(m.target.value),onBlur:w,onKeyDown:v,"aria-label":`editar pre\xE7o de ${t}`}):(0,id.jsx)(o,{className:g,title:a,onClick:m=>{m.stopPropagation(),h()},onPointerDown:m=>m.stopPropagation(),children:tb(e.pageLowestPrice)})}var Qr=P(le(),1),ld=P(z(),1),sl=1,cl=99;function dl({card:e,name:t,onQuantityChange:n}){let[r,o]=(0,Qr.useState)(String(e.quantity));(0,Qr.useEffect)(()=>o(String(e.quantity)),[e.quantity]);let a=(0,Qr.useRef)(!1);function i(){if(a.current){a.current=!1,o(String(e.quantity));return}let s=Number.parseInt(r,10);if(Number.isNaN(s)){o(String(e.quantity));return}let c=Math.min(cl,Math.max(sl,s));o(String(c)),c!==e.quantity&&n?.(e.id,c)}function l(s){s.stopPropagation()}return n?(0,ld.jsx)("input",{type:"text",inputMode:"numeric",className:"lmde-qty",value:r,size:2,maxLength:2,title:`Quantidade entre ${sl} e ${cl}`,"aria-label":`quantidade de ${t}`,onPointerDown:l,onClick:l,onChange:s=>o(s.target.value.replace(/\D/g,"")),onBlur:i,onKeyDown:s=>{s.stopPropagation(),s.key==="Enter"?s.currentTarget.blur():s.key==="Escape"&&(a.current=!0,s.currentTarget.blur())}}):(0,ld.jsx)("span",{className:"lmde-qty lmde-qty--static","aria-label":`quantidade de ${t}`,children:e.quantity})}var Kt=P(le(),1);var oe=P(z(),1);function nb(e){return`https://www.ligamagic.com.br/?view=cards/card&card=${encodeURIComponent(e.name).replace(/%20/g,"+")}`}function rb(e){return`https://scryfall.com/search?q=${encodeURIComponent(`!"${e.name}"`)}`}function ob(e){navigator.clipboard?.writeText(e)}function ab(e){window.open(e,"_blank","noopener,noreferrer")}var ul=8;function ml({name:e,className:t,onOpen:n}){return(0,oe.jsx)("button",{type:"button",className:t,"aria-label":`A\xE7\xF5es para ${e}`,"aria-haspopup":"menu",title:"A\xE7\xF5es da carta",onPointerDown:r=>r.stopPropagation(),onClick:r=>{r.stopPropagation();let o=r.currentTarget.getBoundingClientRect();n(o.left,o.bottom+4)},children:"\u22EE"})}function fl(e){if(e.clientX!==0||e.clientY!==0)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+16,y:t.top+t.height/2}}function vg({card:e,x:t,y:n,nameLanguage:r="en",onMove:o,onRemove:a,onQuantityChange:i,copyText:l=ob,openPage:s=ab,onClose:c}){let u=(0,Kt.useRef)(null),[f,g]=(0,Kt.useState)({left:t,top:n}),h=el.filter(d=>d!==e.zone);(0,Kt.useLayoutEffect)(()=>{let d=u.current;if(!d)return;let p=d.getBoundingClientRect(),y=window.innerWidth-p.width-ul,x=window.innerHeight-p.height-ul;g({left:Math.max(ul,Math.min(t,y)),top:Math.max(ul,Math.min(n,x))})},[t,n]),(0,Kt.useEffect)(()=>{u.current?.querySelector("[role='menuitem']:not(:disabled)")?.focus()},[]),(0,Kt.useEffect)(()=>{function d(p){let y=u.current;y&&p.composedPath().includes(y)||c()}return window.addEventListener("pointerdown",d,!0),window.addEventListener("scroll",c,!0),window.addEventListener("resize",c),window.addEventListener("blur",c),()=>{window.removeEventListener("pointerdown",d,!0),window.removeEventListener("scroll",c,!0),window.removeEventListener("resize",c),window.removeEventListener("blur",c)}},[c]);function w(d){let p=Array.from(u.current?.querySelectorAll("[role='menuitem']:not(:disabled)")??[]),y=p.indexOf(d.target);d.key==="Escape"||d.key==="Tab"?(d.preventDefault(),c()):d.key==="ArrowDown"?(d.preventDefault(),p[(y+1)%p.length]?.focus()):d.key==="ArrowUp"?(d.preventDefault(),p[(y-1+p.length)%p.length]?.focus()):d.key==="Home"?(d.preventDefault(),p[0]?.focus()):d.key==="End"&&(d.preventDefault(),p[p.length-1]?.focus())}function v(d){d(),c()}let S=st(e,r),m=i!==void 0&&!$r(e.zone);return(0,oe.jsxs)("div",{ref:u,className:"lmde-context-menu",role:"menu","aria-label":`A\xE7\xF5es para ${S}`,style:{left:f.left,top:f.top},onKeyDown:w,onContextMenu:d=>d.preventDefault(),children:[(0,oe.jsx)("div",{className:"lmde-context-menu__title","aria-hidden":"true",children:S}),m&&(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)(nr,{onClick:()=>v(()=>i(e.id,e.quantity+1)),disabled:e.quantity>=cl,children:"Aumentar quantidade"}),(0,oe.jsx)(nr,{onClick:()=>v(()=>i(e.id,e.quantity-1)),disabled:e.quantity<=sl,children:"Diminuir quantidade"}),(0,oe.jsx)(sd,{})]}),h.map(d=>(0,oe.jsxs)(nr,{onClick:()=>v(()=>o(e.id,d)),children:["Mover para ",Yt[d]]},d)),(0,oe.jsx)(sd,{}),(0,oe.jsx)(nr,{onClick:()=>v(()=>l(S)),children:"Copiar nome"}),(0,oe.jsx)(nr,{onClick:()=>v(()=>s(nb(e))),children:"Ver na LigaMagic"}),(0,oe.jsx)(nr,{onClick:()=>v(()=>s(rb(e))),children:"Ver no Scryfall"}),(0,oe.jsx)(sd,{}),(0,oe.jsx)(nr,{danger:!0,onClick:()=>v(()=>a(e.id)),children:"Excluir"})]})}function nr({children:e,onClick:t,disabled:n,danger:r}){return(0,oe.jsx)("button",{type:"button",role:"menuitem",className:`lmde-context-menu__item${r?" lmde-context-menu__item--danger":""}`,disabled:n,onClick:t,children:e})}function sd(){return(0,oe.jsx)("div",{className:"lmde-context-menu__separator",role:"separator"})}var ne=P(z(),1),bg="O LigaMagic n\xE3o reconheceu esta linha";function wg({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:o,onRemove:a,onPriceChange:i,onOpenMenu:l}){let s=st(e,r),c=tr(e.name),u=al(e.id);return(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsx)(dl,{card:e,name:s,onQuantityChange:$r(e.zone)?void 0:o}),t&&(0,ne.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),u&&(0,ne.jsx)("span",{className:"lmde-card__flag",role:"img",title:bg,"aria-label":bg,children:"!"}),(0,ne.jsx)("span",{className:"lmde-card__name",title:s,children:s}),e.enrichment?.faceManaCosts?(0,ne.jsx)(od,{symbolGroups:e.enrichment.faceManaCosts}):(0,ne.jsx)(od,{symbols:e.pageManaCostSymbols??e.enrichment?.manaCost}),!c&&(0,ne.jsx)(ll,{card:e,name:s,overBudget:n,className:"lmde-card__price",title:n?"Conta para o deck estar acima do limite de or\xE7amento":void 0,onPriceChange:i}),l&&(0,ne.jsx)(ml,{name:s,className:"lmde-card__menu",onOpen:l})]})}function ib({card:e,x:t,y:n,nameLanguage:r="en"}){let{imageUrl:o,unresolved:a}=Hr(e),i=st(e,r);return(0,ne.jsx)("div",{className:"lmde-hover-preview",style:{left:t,top:n},children:o?(0,ne.jsx)("img",{src:o,alt:i,className:"lmde-tile__img"}):(0,ne.jsx)("div",{className:`lmde-tile__placeholder${a?" lmde-tile__placeholder--unresolved":""}`,children:i})})}function pl({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:o,onRemove:a,onPriceChange:i,className:l,onContextMenu:s,onHover:c,dragOverlay:u}){let[f,g]=(0,xg.useState)(null);if(u)return(0,ne.jsx)("div",{className:`lmde-card${l?` ${l}`:""}`,children:(0,ne.jsx)(wg,{card:e,illegal:t,overBudget:n,nameLanguage:r})});let{attributes:h,listeners:w,setNodeRef:v,isDragging:S,transform:m,transition:d}=Ji({id:e.id,data:{card:e}}),p={transform:Ze.Transform.toString(m),transition:d};return(0,ne.jsxs)("div",{ref:v,className:`lmde-card${S?" lmde-card--dragging":""}${l?` ${l}`:""}`,style:p,...w,...h,onContextMenu:s?y=>{y.preventDefault();let{x,y:_}=fl(y);s(e,x,_)}:void 0,onPointerEnter:y=>c?c(e):g({x:y.clientX,y:y.clientY}),onPointerMove:c?void 0:y=>g({x:y.clientX,y:y.clientY}),onPointerLeave:c?void 0:()=>g(null),children:[(0,ne.jsx)(wg,{card:e,illegal:t,overBudget:n,nameLanguage:r,onQuantityChange:o,onRemove:a,onPriceChange:i,onOpenMenu:s?(y,x)=>s(e,y,x):void 0}),f&&!S&&(0,ne.jsx)(ib,{card:e,x:f.x,y:f.y,nameLanguage:r})]})}var ge=P(z(),1),kg="O LigaMagic n\xE3o reconheceu esta linha";function Cg({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:o,onRemove:a,onPriceChange:i,onOpenMenu:l}){let{imageUrl:s,unresolved:c}=Hr(e),u=st(e,r),f=tr(e.name),g=al(e.id);return(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsxs)("div",{className:"lmde-tile__art",children:[s?(0,ge.jsx)("img",{src:s,alt:u,className:"lmde-tile__img"}):(0,ge.jsx)("div",{className:`lmde-tile__placeholder${c?" lmde-tile__placeholder--unresolved":""}`,children:u}),t&&(0,ge.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),g&&(0,ge.jsx)("span",{className:"lmde-card__flag",role:"img",title:kg,"aria-label":kg,children:"!"}),l&&(0,ge.jsx)(ml,{name:u,className:"lmde-tile__menu",onOpen:l})]}),(0,ge.jsxs)("div",{className:"lmde-tile__footer",children:[(0,ge.jsx)(dl,{card:e,name:u,onQuantityChange:$r(e.zone)?void 0:o}),!f&&(0,ge.jsx)(ll,{card:e,name:u,overBudget:n,className:"lmde-tile__price",as:"div",onPriceChange:i})]})]})}function gl({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:o,onRemove:a,onPriceChange:i,className:l,onContextMenu:s,dragOverlay:c,onHover:u}){if(c)return(0,ge.jsx)("div",{className:`lmde-tile${l?` ${l}`:""}`,children:(0,ge.jsx)(Cg,{card:e,illegal:t,overBudget:n,nameLanguage:r})});let{attributes:f,listeners:g,setNodeRef:h,isDragging:w,transform:v,transition:S}=Ji({id:e.id,data:{card:e}}),m={transform:Ze.Transform.toString(v),transition:S};return(0,ge.jsx)("div",{ref:h,className:`lmde-tile${w?" lmde-tile--dragging":""}${l?` ${l}`:""}`,style:m,onPointerEnter:u?()=>u(e):void 0,...g,...f,onContextMenu:s?d=>{d.preventDefault();let{x:p,y}=fl(d);s(e,p,y)}:void 0,children:(0,ge.jsx)(Cg,{card:e,illegal:t,overBudget:n,nameLanguage:r,onQuantityChange:o,onRemove:a,onPriceChange:i,onOpenMenu:s?(d,p)=>s(e,d,p):void 0})})}var T=P(z(),1);function lb(e,t){return e==="type"?Jp[t]??t:e==="color"?rl[t]??t:t}function sb({collapsed:e}){return(0,T.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 10 10","aria-hidden":"true",className:`lmde-zone__chevron-icon${e?" lmde-zone__chevron-icon--collapsed":""}`,children:(0,T.jsx)("path",{d:"M1 3 L5 7 L9 3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}var Yt={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro",mainDeck:"Main Deck",sideboard:"Sideboard",maybeboard:"Maybeboard"};function _g({label:e,cards:t,blocked:n,gap:r,...o}){let a=o.viewMode==="visual";return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)("div",{className:"lmde-group__label",children:[e,(0,T.jsxs)("span",{className:"lmde-group__count",children:["(",t.reduce((i,l)=>i+l.quantity,0),")"]}),n&&(0,T.jsx)("span",{className:"lmde-group__hint",role:"status",children:"n\xE3o muda de grupo"})]}),(0,T.jsx)(Zp,{items:t.map(i=>i.id),strategy:a?Xi:$p,children:(0,T.jsx)("div",{className:a?"lmde-tile-grid":"lmde-group__cards",children:t.map(i=>{let l={card:i,illegal:o.illegalCardIds?.has(i.id),overBudget:!!o.isDeckOverBudget&&td(i),nameLanguage:o.nameLanguage,onQuantityChange:o.onQuantityChange,onRemove:o.onRemoveCard,onPriceChange:o.onPriceChange,onContextMenu:o.onCardContextMenu,onHover:o.onCardHover},s=r?.cardId===i.id?`lmde-insert-mark lmde-insert-mark--${r.after?"after":"before"}`:void 0;return a?(0,T.jsx)(gl,{...l,className:s},i.id):(0,T.jsx)(pl,{...l,className:s},i.id)})})})]})}function cb({group:e,feedback:t,...n}){let{setNodeRef:r,isOver:o}=la({id:e.zone}),a=o||t.kind==="move"&&t.toZone===e.zone;return(0,T.jsxs)("div",{ref:r,className:`lmde-group lmde-group--lead${a?" lmde-group--active":""}`,"data-zone":e.zone,children:[(0,T.jsx)(_g,{...n,label:Yt[e.zone],cards:e.cards}),e.cards.length===0&&(0,T.jsxs)("p",{className:"lmde-group__empty",children:['Arraste uma carta para c\xE1 ou use "Mover para ',Yt[e.zone],'".']}),e.error&&(0,T.jsx)("div",{className:"lmde-zone__error",children:e.error})]})}function Ig({zone:e,cards:t,error:n,illegalCardIds:r,isDeckOverBudget:o,viewMode:a="list",groupingAxis:i="type",sortAxis:l="cmc",nameLanguage:s="en",sortNameLanguage:c="en",onQuantityChange:u,onRemoveCard:f,onPriceChange:g,onCardContextMenu:h,onCardHover:w,leadGroups:v=[],collapsed:S=!1,onToggleCollapse:m}){let{setNodeRef:d,isOver:p}=la({id:e}),{active:y,over:x}=er(),_=a==="visual",[,C]=(0,Sg.useState)(!1),k=U=>C(da(U.active.rect.current.translated,U.over?.rect,_));Yc({onDragMove:k,onDragOver:k});let E=rg(y?.data.current?.card,x?.data.current?.card,i,da(y?.rect?.current?.translated,x?.rect,_)),L=E.kind==="move"&&E.toZone===e?E.gap:void 0,N=p||E.kind==="move"&&E.toZone===e,ue=ca(t,i,l,c),Le=t.reduce((U,W)=>U+W.quantity,0),he={illegalCardIds:r,isDeckOverBudget:o,viewMode:a,nameLanguage:s,onQuantityChange:u,onRemoveCard:f,onPriceChange:g,onCardContextMenu:h,onCardHover:w},xt=v.filter(U=>U.cards.length>0||U.showWhenEmpty),kt=(0,T.jsxs)("span",{className:"lmde-zone__title",children:[Yt[e],(0,T.jsxs)("span",{className:"lmde-zone__count",children:["(",Le,")"]})]});return(0,T.jsxs)("section",{ref:S?d:void 0,className:`lmde-zone${S?" lmde-zone--collapsed":""}${S&&N?" lmde-zone--drop-active":""}`,"data-zone":e,children:[m?(0,T.jsxs)("button",{type:"button",className:"lmde-zone__header lmde-zone__header--toggle","aria-expanded":!S,"aria-label":S?`expandir ${Yt[e]}`:`recolher ${Yt[e]}`,title:S?`Expandir ${Yt[e]}`:`Recolher ${Yt[e]}`,onClick:m,children:[kt,(0,T.jsx)("span",{className:"lmde-zone__toggle","aria-hidden":"true",children:(0,T.jsx)("span",{className:"lmde-zone__chevron",children:(0,T.jsx)(sb,{collapsed:S})})})]}):(0,T.jsx)("div",{className:"lmde-zone__header",children:kt}),n&&(0,T.jsx)("div",{className:"lmde-zone__error",children:n}),!S&&(0,T.jsxs)("div",{ref:d,className:`lmde-zone__dropzone${N?" lmde-zone__dropzone--active":""}${a==="visual"?" lmde-zone__dropzone--visual":" lmde-zone__dropzone--columns"}`,children:[ue.length===0&&xt.length===0&&(0,T.jsxs)("p",{className:"lmde-zone__empty",children:["Nenhuma carta nesta zona.",(0,T.jsx)("span",{className:"lmde-zone__empty-hint",children:"Arraste cartas para c\xE1 ou adicione pela busca."})]}),xt.map(U=>(0,T.jsx)(cb,{group:U,feedback:E,...he},U.zone)),ue.map(U=>{let W=E.kind==="blocked"&&E.zone===e&&E.groupKey===U.type;return(0,T.jsx)("div",{className:`lmde-group${W?" lmde-group--blocked":""}`,children:(0,T.jsx)(_g,{...he,label:lb(i,U.type),cards:U.cards,blocked:W,gap:L&&U.cards.some(j=>j.id===L.cardId)?L:void 0})},U.type)})]})]})}var Kr=P(z(),1);function Dg({card:e,nameLanguage:t="en"}){if(!e)return(0,Kr.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta",children:(0,Kr.jsx)("div",{className:"lmde-preview__placeholder",children:"Passe o mouse sobre uma carta para v\xEA-la aqui."})});let{imageUrl:n,unresolved:r}=Hr(e),o=st(e,t);return(0,Kr.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta","data-card-id":e.id,children:n?(0,Kr.jsx)("img",{src:n,alt:o,className:"lmde-preview__img"}):(0,Kr.jsx)("div",{className:`lmde-preview__placeholder${r?" lmde-preview__placeholder--unresolved":""}`,children:o})})}var db={Colorless:"var(--lmde-mana-c)",White:"var(--lmde-mana-w)",Blue:"var(--lmde-mana-u)",Black:"var(--lmde-mana-b)",Red:"var(--lmde-mana-r)",Green:"var(--lmde-mana-g)",Multicolor:"var(--lmde-mana-gold)"},ub="var(--lmde-line)";function Lg(e){return db[e]??ub}function cd(e){return e.filter(t=>t.zone==="mainDeck")}function Eg(e){let t=new Map;for(let n of cd(e)){let r=n.enrichment?.cmc;r!==void 0&&sa(n.enrichment?.typeLine)!=="Land"&&t.set(r,(t.get(r)??0)+n.quantity)}return[...t.entries()].sort(([n],[r])=>n-r).map(([n,r])=>({label:String(n),count:r}))}var hl="Land",mb="Terrenos";function Pg(e){let t=new Map;for(let r of cd(e)){if(!r.enrichment)continue;let o=sa(r.enrichment.typeLine)==="Land"?hl:ol(r.enrichment.colorIdentity);t.set(o,(t.get(o)??0)+r.quantity)}return["Colorless","White","Blue","Black","Red","Green","Multicolor",hl].filter(r=>t.has(r)).map(r=>({label:r===hl?mb:rl[r]??r,count:t.get(r),color:r===hl?"var(--lmde-mana-land)":Lg(r)}))}function Ng(e){let t=new Map;for(let n of cd(e)){if(!n.enrichment)continue;let r=sa(n.enrichment.typeLine);t.set(r,(t.get(r)??0)+n.quantity)}return nl.filter(n=>t.has(n)).map(n=>({label:Xp[n],count:t.get(n)}))}var bt=P(z(),1);function yl({title:e,buckets:t}){let n=Math.max(1,...t.map(r=>r.count));return(0,bt.jsxs)("div",{className:"lmde-chart",children:[(0,bt.jsx)("div",{className:"lmde-chart__title",children:e}),t.length===0?(0,bt.jsx)("p",{className:"lmde-chart__empty",children:"Ainda sem cartas no Main Deck"}):(0,bt.jsx)("div",{className:"lmde-chart__rows",role:"table","aria-label":e,children:t.map(r=>(0,bt.jsxs)("div",{className:"lmde-chart__row",role:"row",children:[(0,bt.jsx)("span",{className:"lmde-chart__label",role:"cell",children:r.label}),(0,bt.jsx)("div",{className:"lmde-chart__track",role:"cell",children:(0,bt.jsx)("div",{className:"lmde-chart__bar",style:{width:`${r.count/n*100}%`,backgroundColor:r.color}})}),(0,bt.jsx)("span",{className:"lmde-chart__count",role:"cell",children:r.count})]},r.label))})]})}var Yr=P(z(),1);function zg({cards:e}){return(0,Yr.jsxs)("section",{className:"lmde-charts","aria-label":"Gr\xE1ficos do Main Deck",children:[(0,Yr.jsx)(yl,{title:"Curva de Mana",buckets:Eg(e)}),(0,Yr.jsx)(yl,{title:"Cor",buckets:Pg(e)}),(0,Yr.jsx)(yl,{title:"Tipo",buckets:Ng(e)})]})}var Dn=P(z(),1);function fb(e,t){let n=t.trim().toLowerCase();return n?e.name.toLowerCase().includes(n)||(e.pageNamePt?.toLowerCase().includes(n)??!1):!0}function Mg({cards:e,zoneError:t,illegalCardIds:n,isDeckOverBudget:r,viewMode:o,groupingAxis:a,sortAxis:i,sortNameLanguage:l,nameLanguage:s,filterText:c="",collapsedZones:u,onToggleCollapse:f,hasCommander:g=!1,onQuantityChange:h,onRemoveCard:w,onPriceChange:v,onCardContextMenu:S}){let[m,d]=(0,Rg.useState)(),p=ed(e),y=ed(e.filter(k=>fb(k,c))),x=e.find(k=>k.id===m)??p.comandante[0]??p.comandanteParceiro[0]??p.mainDeck[0],_=k=>t?.zone===k?t.message:void 0;function C(k,E){return(0,Dn.jsx)(Ig,{zone:k,cards:y[k],error:_(k),illegalCardIds:n,isDeckOverBudget:r,viewMode:o,groupingAxis:a,sortAxis:i,sortNameLanguage:l,nameLanguage:s,onQuantityChange:h,onRemoveCard:w,onPriceChange:v,onCardContextMenu:S,onCardHover:L=>d(L.id),collapsed:u.has(k),onToggleCollapse:()=>f(k),...E})}return(0,Dn.jsxs)("div",{className:"lmde-tab__main-row",children:[(0,Dn.jsxs)("aside",{className:"lmde-tab__side",children:[(0,Dn.jsx)(Dg,{card:x,nameLanguage:s}),(0,Dn.jsx)(zg,{cards:e})]}),(0,Dn.jsxs)("div",{className:"lmde-tab__deck-list",children:[C("mainDeck",{leadGroups:[{zone:"comandante",cards:y.comandante,error:_("comandante"),showWhenEmpty:g&&!c.trim()},{zone:"comandanteParceiro",cards:y.comandanteParceiro,error:_("comandanteParceiro")}]}),C("sideboard",{}),C("maybeboard",{})]})]})}var G=P(z(),1),pb={type:"Tipo",color:"Cor",cmc:"Custo de Mana"},gb={cmc:"Custo de Mana",name:"Nome",color:"Cor",price:"Valor (R$)"};function hb(){return(0,G.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:[(0,G.jsx)("rect",{x:"1",y:"2",width:"12",height:"2",rx:"1",fill:"currentColor"}),(0,G.jsx)("rect",{x:"1",y:"6",width:"12",height:"2",rx:"1",fill:"currentColor"}),(0,G.jsx)("rect",{x:"1",y:"10",width:"12",height:"2",rx:"1",fill:"currentColor"})]})}function yb(){return(0,G.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:[(0,G.jsx)("rect",{x:"1",y:"1",width:"5",height:"5",rx:"1",fill:"currentColor"}),(0,G.jsx)("rect",{x:"8",y:"1",width:"5",height:"5",rx:"1",fill:"currentColor"}),(0,G.jsx)("rect",{x:"1",y:"8",width:"5",height:"5",rx:"1",fill:"currentColor"}),(0,G.jsx)("rect",{x:"8",y:"8",width:"5",height:"5",rx:"1",fill:"currentColor"})]})}function Tg(e){return(0,G.jsxs)("div",{className:"lmde-toolbar",children:[(0,G.jsx)("input",{type:"search",className:"lmde-toolbar__filter",placeholder:"Filtrar cartas por nome\u2026","aria-label":"Filtrar cartas do deck por nome",value:e.filterText,onChange:t=>e.onFilterTextChange(t.target.value)}),(0,G.jsxs)("div",{className:"lmde-tab__view-toggle",role:"group","aria-label":"Modo de visualiza\xE7\xE3o",children:[(0,G.jsx)("span",{className:"lmde-tab__view-toggle-label",children:"Visualiza\xE7\xE3o"}),(0,G.jsx)("button",{type:"button","aria-pressed":e.viewMode==="list","aria-label":"Ver em lista",title:"Ver em lista",onClick:()=>e.onViewModeChange("list"),children:(0,G.jsx)(hb,{})}),(0,G.jsx)("button",{type:"button","aria-pressed":e.viewMode==="visual","aria-label":"Ver em modo visual",title:"Ver em modo visual",onClick:()=>e.onViewModeChange("visual"),children:(0,G.jsx)(yb,{})})]}),(0,G.jsxs)("label",{className:"lmde-tab__grouping",children:["Agrupar por",(0,G.jsx)("select",{value:e.groupingAxis,onChange:t=>e.onGroupingAxisChange(t.target.value),children:Object.entries(pb).map(([t,n])=>(0,G.jsx)("option",{value:t,children:n},t))})]}),(0,G.jsxs)("label",{className:"lmde-tab__grouping",children:["Ordenar por",(0,G.jsx)("select",{value:e.sortAxis,onChange:t=>e.onSortAxisChange(t.target.value),children:Object.entries(gb).map(([t,n])=>(0,G.jsx)("option",{value:t,children:n},t))})]}),e.showResync&&(0,G.jsx)("button",{type:"button",className:"lmde-tab__resync-sort",title:"Redefine a ordena\xE7\xE3o para o eixo ativo, descartando a ordem manual","aria-label":"Redefinir ordena\xE7\xE3o para o eixo ativo",onClick:e.onResync,children:"\u21BB"})]})}var wt=P(z(),1);var Ug=Math.PI*18;function dd(e){return`R$${e.toFixed(2).replace(".",",")}`}function Ag({budget:e}){let n=Math.min(1,e.total/e.cap)*Ug,r=Math.max(0,e.cap-e.total);return(0,wt.jsxs)("div",{className:`lmde-gauge${e.isOverCap?" lmde-gauge--over":""}`,children:[(0,wt.jsxs)("svg",{className:"lmde-gauge__dial",width:"48",height:"28",viewBox:"0 0 48 28",children:[(0,wt.jsx)("path",{className:"lmde-gauge__arc-track",d:"M 6 24 A 18 18 0 0 1 42 24"}),(0,wt.jsx)("path",{className:"lmde-gauge__arc-fill",d:"M 6 24 A 18 18 0 0 1 42 24",strokeDasharray:`${n} ${Ug}`})]}),(0,wt.jsxs)("div",{className:"lmde-gauge__body",children:[(0,wt.jsxs)("div",{className:"lmde-gauge__amount",children:[dd(e.total)," usados"]}),(0,wt.jsxs)("div",{className:"lmde-gauge__cap",children:[dd(r)," restantes"]}),e.isOverCap&&(0,wt.jsxs)("div",{className:"lmde-gauge__over-note",children:[dd(e.overAmount)," acima"]}),!e.isComplete&&(0,wt.jsxs)("div",{className:"lmde-gauge__incomplete-note",children:[e.cardsMissingPrice.length," ",e.cardsMissingPrice.length===1?"carta sem pre\xE7o":"cartas sem pre\xE7o"]})]})]})}var zt=P(z(),1);var Og=Math.PI*18;function jg({cardCount:e}){let n=Math.min(1,e.total/e.cap)*Og;return(0,zt.jsxs)("div",{className:`lmde-gauge${e.isOverCap?" lmde-gauge--over":""}`,children:[(0,zt.jsxs)("svg",{className:"lmde-gauge__dial",width:"48",height:"28",viewBox:"0 0 48 28",children:[(0,zt.jsx)("path",{className:"lmde-gauge__arc-track",d:"M 6 24 A 18 18 0 0 1 42 24"}),(0,zt.jsx)("path",{className:"lmde-gauge__arc-fill",d:"M 6 24 A 18 18 0 0 1 42 24",strokeDasharray:`${n} ${Og}`})]}),(0,zt.jsxs)("div",{className:"lmde-gauge__body",children:[(0,zt.jsx)("div",{className:"lmde-gauge__amount",children:e.total}),(0,zt.jsxs)("div",{className:"lmde-gauge__cap",children:["de ",e.cap," cartas"]}),e.isOverCap&&(0,zt.jsxs)("div",{className:"lmde-gauge__over-note",children:[e.overAmount," acima"]})]})]})}var rr=P(z(),1);function ud({amount:e,label:t,note:n}){return(0,rr.jsx)("div",{className:"lmde-gauge lmde-stat",children:(0,rr.jsxs)("div",{className:"lmde-gauge__body",children:[(0,rr.jsx)("div",{className:"lmde-gauge__amount",children:e}),(0,rr.jsx)("div",{className:"lmde-gauge__cap",children:t}),n&&(0,rr.jsx)("div",{className:"lmde-gauge__incomplete-note",children:n})]})})}var Ke=P(z(),1);function Bg(){return(0,Ke.jsxs)("span",{className:"lmde-legality__as-of",children:["Lista de banidos do Duel atualizada em ",dg]})}function Fg({legality:e,format:t}){let n=t.legality.kind==="duel500-banlist";if(e.status==="unchecked")return(0,Ke.jsxs)("div",{className:"lmde-legality lmde-legality--unchecked",children:[(0,Ke.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),"Legalidade n\xE3o verificada neste formato"]});if(e.status==="unknown")return(0,Ke.jsxs)("div",{className:"lmde-legality lmde-legality--unknown",children:[(0,Ke.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),"N\xE3o foi poss\xEDvel verificar a legalidade \u2014 o Scryfall est\xE1 inacess\xEDvel"]});let r=e.illegalCardIds.size;return r===0?(0,Ke.jsxs)("div",{className:"lmde-legality",children:[(0,Ke.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),"Nenhuma carta ilegal",n&&(0,Ke.jsx)(Bg,{})]}):(0,Ke.jsxs)("div",{className:"lmde-legality lmde-legality--illegal",children:[(0,Ke.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),r," ",r===1?"carta ilegal":"cartas ilegais",n&&(0,Ke.jsx)(Bg,{})]})}var ct=P(z(),1);function vb(e){return`R$${e.toFixed(2).replace(".",",")}`}function bb(e){if(e!==0)return`${e} ${e===1?"carta sem pre\xE7o":"cartas sem pre\xE7o"}`}function qg({status:e,action:t}){return(0,ct.jsxs)("footer",{className:"lmde-footer","aria-label":"Validade do deck",children:[e&&(0,ct.jsxs)(ct.Fragment,{children:[e.budget&&(0,ct.jsx)(Ag,{budget:e.budget}),e.value&&(0,ct.jsx)(ud,{amount:vb(e.value.total),label:"valor total",note:bb(e.value.cardsMissingPrice.length)}),e.cardCount&&(0,ct.jsx)(jg,{cardCount:e.cardCount}),e.deckCards!==void 0&&(0,ct.jsx)(ud,{amount:String(e.deckCards),label:e.deckCards===1?"carta":"cartas"}),(0,ct.jsx)(Fg,{legality:e.legality,format:e.format})]}),t&&(0,ct.jsx)("div",{className:"lmde-footer__action",children:t})]})}var fd=P(le(),1);var wb=new Set(["comandante","comandanteParceiro"]),xb={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro"};function kb(e){return`${xb[e]} j\xE1 tem um comandante. Apenas um comandante parceiro pode ser adicionado, e somente no slot Comandante Parceiro.`}function Gg(e,t,n){let r=e.find(o=>o.id===t);return r?r.zone===n?{cards:e}:wb.has(n)&&e.find(a=>a.zone===n&&a.id!==t)?{cards:e,error:kb(n)}:{cards:e.map(o=>o.id===t?{...o,zone:n}:o)}:{cards:e,error:"Carta n\xE3o encontrada."}}function Vg(e,t,n){let r=Math.max(0,Math.floor(n));return e.map(o=>o.id===t?{...o,quantity:r}:o)}function $g(e,t,n){return n!==void 0&&(Number.isNaN(n)||n<0)?e:e.map(r=>{if(r.id!==t)return r;let{manualPrice:o,...a}=r;return n===void 0?{...a,pageLowestPrice:void 0}:{...a,pageLowestPrice:n,manualPrice:!0}})}function Wg(e,t){return e.filter(n=>n.id!==t)}function Hg(e,t,n,r){let o=new Map(r.map((a,i)=>[a,i]));return e.map(a=>{let i=o.get(a.id);return i===void 0?a:{...a,customOrder:{axis:t,groupKey:n,rank:i}}})}function Zg(e){return e.map(t=>{if(t.customOrder===void 0)return t;let{customOrder:n,...r}=t;return r})}var ae=e=>({kind:"scryfall",key:e}),ma={kind:"none"};function Ye(e,t,n,r,o){return{ligamagicId:e,label:t,legality:n,singleton:!0,cardCountCap:r,...o?{budgetCap:o}:{}}}function Y(e,t,n=ma,r=!1){return{ligamagicId:e,label:t,legality:n,singleton:r}}var Qg=[Y("1","Standard",ae("standard")),Y("3","Modern",ae("modern")),Y("4","Legacy",ae("legacy")),Y("5","Vintage",ae("vintage")),Ye("6","Brawl",ae("standardbrawl"),59),Y("7","Block"),Y("8","Canadian Highlander",ma,!0),Ye("9","Commander",ae("commander"),99),Ye("10","Duel Commander",ae("duel"),99),Y("11","Extended"),Y("12","Frontier"),Y("13","Highlander",ma,!0),Y("14","Limited"),Y("15","Pauper",ae("pauper")),Y("16","Peasant"),Y("17","Silverblack"),Y("18","THG"),Ye("19","Tiny Leaders",ma,49),Y("20","Premodern",ae("premodern")),Y("21","Pioneer",ae("pioneer")),Y("22","Livre (Sem formato definido)"),Y("23","Historic",ae("historic")),Y("24","Conquest"),Ye("25","Brawl Historic",ae("brawl"),99),Ye("26","Leviathan Commander",ae("commander"),99),Y("27","Alchemy",ae("alchemy")),Y("28","Explorer"),Ye("29","Oathbreaker",ae("oathbreaker"),59),Ye("30","Commander 250",ae("commander"),99,250),Ye("31","Duel Commander 500",{kind:"duel500-banlist"},99,500),Y("32","Atemporal",ae("timeless")),Y("33","Sacola 50"),Ye("34","Commander 300",ae("commander"),99,300),Ye("35","Commander 500",ae("commander"),99,500),Ye("36","Competitive Brawl",ma,99),Ye("37","Commander 10",ae("commander"),99,10)],md=new Map(Qg.map(e=>[e.ligamagicId,e])),Cb=e=>e.trim().toLowerCase().replace(/\s+/g," "),Kg=new Map(Qg.map(e=>[Cb(e.label),e]));Kg.set("commander 500 duel",md.get("31"));Kg.set("livre",md.get("22"));var Yg=md.get("35");var Xg=[{id:"demo-card-1",name:"Thranduil, the Elvenking",quantity:1,zone:"comandante",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a5e6ce576a18-nahbe-14lpz-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Thranduil, the Elvenking",enrichment:{name:"Thranduil, the Elvenking",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"fe2fe8fa-3b99-44c1-bab9-922e5c864952",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2fe8fa-3b99-44c1-bab9-922e5c864952.jpg?1784377043"},enrichmentStatus:"ok"},{id:"demo-card-2",name:"Dawnhand Dissident",quantity:1,zone:"mainDeck",pageLowestPrice:2.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c3178a824f-n5dg4-34lc6-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["B"],pageNamePt:"Dawnhand Dissident",enrichment:{name:"Dawnhand Dissident",typeLine:"Creature \u2014 Elf Warlock",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6ac1f765-f348-4813-88dc-26376e0f3f33",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ac1f765-f348-4813-88dc-26376e0f3f33.jpg?1783904467"},enrichmentStatus:"ok"},{id:"demo-card-3",name:"Fyndhorn Elves",quantity:1,zone:"mainDeck",pageLowestPrice:12.72,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db19d576c5-pa1v2-m1asz-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Fyndhorn",enrichment:{name:"Fyndhorn Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"450744cf-7eba-491b-97b0-ca80c6368bbb",imageUrl:"https://cards.scryfall.io/normal/front/4/5/450744cf-7eba-491b-97b0-ca80c6368bbb.jpg?1783928794"},enrichmentStatus:"ok"},{id:"demo-card-4",name:"Llanowar Elves",quantity:1,zone:"mainDeck",pageLowestPrice:.96,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176b3c7234-84n3j-mgl3x-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Llanowar",enrichment:{name:"Llanowar Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6a0b230b-d391-4998-a3f7-7b158a0ec2cd",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a0b230b-d391-4998-a3f7-7b158a0ec2cd.jpg?1783909057"},enrichmentStatus:"ok"},{id:"demo-card-5",name:"Elvish Mystic",quantity:1,zone:"mainDeck",pageLowestPrice:1.83,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd91dc56523-83j79-rz270-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["G"],pageNamePt:"M\xEDstico \xC9lfico",enrichment:{name:"Elvish Mystic",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"08b9a296-3b76-4f8f-9d71-7c9af92bb3b4",imageUrl:"https://cards.scryfall.io/normal/front/0/8/08b9a296-3b76-4f8f-9d71-7c9af92bb3b4.jpg?1785647413"},enrichmentStatus:"ok"},{id:"demo-card-6",name:"Quirion Ranger",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db2488f455-d0zf6-umfa2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Patrulheiro Quirion",enrichment:{name:"Quirion Ranger",typeLine:"Creature \u2014 Elf Ranger",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"320fdf89-e158-41c5-b0bf-fee9dec36a75",imageUrl:"https://cards.scryfall.io/normal/front/3/2/320fdf89-e158-41c5-b0bf-fee9dec36a75.jpg?1783926781"},enrichmentStatus:"ok"},{id:"demo-card-7",name:"Devoted Druid",quantity:1,zone:"mainDeck",pageLowestPrice:5.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68bbac398-9cnpj-a0etr-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida Devotado",enrichment:{name:"Devoted Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"22589a81-3ea8-4e78-98c9-c015e7539cf9",imageUrl:"https://cards.scryfall.io/normal/front/2/2/22589a81-3ea8-4e78-98c9-c015e7539cf9.jpg?1783904550"},enrichmentStatus:"ok"},{id:"demo-card-8",name:"Incubation Druid",quantity:1,zone:"mainDeck",pageLowestPrice:3.38,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d23566f82-63k1j-tmajh-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida da Incuba\xE7\xE3o",enrichment:{name:"Incubation Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d",imageUrl:"https://cards.scryfall.io/normal/front/b/3/b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d.jpg?1783917139"},enrichmentStatus:"ok"},{id:"demo-card-9",name:"Iron-Shield Elf",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c317e2fabd-d5821-xyzr0-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Iron-Shield Elf",enrichment:{name:"Iron-Shield Elf",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9e0140b2-0185-4adb-b365-2611ce89a0e2",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e0140b2-0185-4adb-b365-2611ce89a0e2.jpg?1783904461"},enrichmentStatus:"ok"},{id:"demo-card-10",name:"Muse Seeker",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d3f32a50749-v0ear-b7k3v-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Muse Seeker",enrichment:{name:"Muse Seeker",typeLine:"Creature \u2014 Elf Wizard",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"71cb4a6b-b500-4b28-bcdb-ec4188242f39",imageUrl:"https://cards.scryfall.io/normal/front/7/1/71cb4a6b-b500-4b28-bcdb-ec4188242f39.jpg?1783903688"},enrichmentStatus:"ok"},{id:"demo-card-11",name:"Priest of Titania",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66312e3d6622b-kmot7-16n0h-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Sacerdote de Tit\xE2nia",enrichment:{name:"Priest of Titania",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"eb11921b-1b28-483f-a707-4de21a6daa31",imageUrl:"https://cards.scryfall.io/normal/front/e/b/eb11921b-1b28-483f-a707-4de21a6daa31.jpg?1783911212"},enrichmentStatus:"ok"},{id:"demo-card-12",name:"Woodland Weavemaster",quantity:1,zone:"mainDeck",pageLowestPrice:.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6910417af8f-283uy-i6q58-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Woodland Weavemaster",enrichment:{name:"Woodland Weavemaster",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"fe2b4bcf-56de-44d3-83af-aeb27f82c25e",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2b4bcf-56de-44d3-83af-aeb27f82c25e.jpg?1785237990"},enrichmentStatus:"ok"},{id:"demo-card-13",name:"Elvish Harbinger",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db167564a9-tkw4f-5px6g-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Anunciadora \xC9lfica",enrichment:{name:"Elvish Harbinger",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"78db70ff-f68c-474a-9785-12a71be4f699",imageUrl:"https://cards.scryfall.io/normal/front/7/8/78db70ff-f68c-474a-9785-12a71be4f699.jpg?1783938774"},enrichmentStatus:"ok"},{id:"demo-card-14",name:"Elvish Archdruid",quantity:1,zone:"mainDeck",pageLowestPrice:3.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/6721757b8e260-zeb93-wyxj2-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Arqueodruida Elfo",enrichment:{name:"Elvish Archdruid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"006ff5a3-355b-4a7d-b402-bb3c8d32a585",imageUrl:"https://cards.scryfall.io/normal/front/0/0/006ff5a3-355b-4a7d-b402-bb3c8d32a585.jpg?1785497593"},enrichmentStatus:"ok"},{id:"demo-card-15",name:"Timberwatch Elf",quantity:1,zone:"mainDeck",pageLowestPrice:11.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479837/600ff139e7086-r75oz-qlb4o-2041509598600ff139e70e5.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Elfo Vigia dos Pinheiros",enrichment:{name:"Timberwatch Elf",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"38807f17-1cf2-4736-ad10-df6c8b1a9f55",imageUrl:"https://cards.scryfall.io/normal/front/3/8/38807f17-1cf2-4736-ad10-df6c8b1a9f55.jpg?1783928309"},enrichmentStatus:"ok"},{id:"demo-card-16",name:"Ezuri, Renegade Leader",quantity:1,zone:"mainDeck",pageLowestPrice:29.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/179141/5f42440dc788f-xocme8-50v8tr-a3c65c2974270fd093ee8a9bf8ae7d0b.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Ezuri, L\xEDder Renegado",enrichment:{name:"Ezuri, Renegade Leader",typeLine:"Legendary Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"8a448dbf-08a1-4145-a4b2-0265cc9f2e53",imageUrl:"https://cards.scryfall.io/normal/front/8/a/8a448dbf-08a1-4145-a4b2-0265cc9f2e53.jpg?1783935094"},enrichmentStatus:"ok"},{id:"demo-card-17",name:"Glissa Sunslayer",quantity:1,zone:"mainDeck",pageLowestPrice:5.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68dbcdef8-pwxiz-xae2c-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Glissa, Matadora do Sol",enrichment:{name:"Glissa Sunslayer",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"682b1b62-338a-49d1-9d4e-2d8ee2e6fc76",imageUrl:"https://cards.scryfall.io/normal/front/6/8/682b1b62-338a-49d1-9d4e-2d8ee2e6fc76.jpg?1783904544"},enrichmentStatus:"ok"},{id:"demo-card-18",name:"Marwyn, the Nurturer",quantity:1,zone:"mainDeck",pageLowestPrice:22.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176d57b0e4-w7jr0-6ylq1-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Marwyn, a Nutriz",enrichment:{name:"Marwyn, the Nurturer",typeLine:"Legendary Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"aad61d99-5c8e-47b7-ab1a-e70905f59205",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aad61d99-5c8e-47b7-ab1a-e70905f59205.jpg?1783928311"},enrichmentStatus:"ok"},{id:"demo-card-19",name:"Imperious Perfect",quantity:1,zone:"mainDeck",pageLowestPrice:1.02,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480138/637d14286ecf8-dj1ca-g2mfk-876114171637d14286ed45.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Perfeita Imperiosa",enrichment:{name:"Imperious Perfect",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"83b4a09f-ea53-42b4-a41a-4299192a6fd3",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83b4a09f-ea53-42b4-a41a-4299192a6fd3.jpg?1783908890"},enrichmentStatus:"ok"},{id:"demo-card-20",name:"Reclamation Sage",quantity:1,zone:"mainDeck",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545fc08375-5l0gb-sfnym-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"S\xE1bio da Reivindica\xE7\xE3o",enrichment:{name:"Reclamation Sage",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1918ea65-ab7f-4d40-97fd-a656c892a2a1",imageUrl:"https://cards.scryfall.io/normal/front/1/9/1918ea65-ab7f-4d40-97fd-a656c892a2a1.jpg?1783909055"},enrichmentStatus:"ok"},{id:"demo-card-21",name:"Greenhilt Trainee",quantity:1,zone:"mainDeck",pageLowestPrice:.08,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/176/626c500404cb0-wxy8r-xjk69-62069934626c500404cfa.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Aprendiz de Punho Verde",enrichment:{name:"Greenhilt Trainee",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"370f8ef5-c809-43cc-903a-077fad33cd30",imageUrl:"https://cards.scryfall.io/normal/front/3/7/370f8ef5-c809-43cc-903a-077fad33cd30.jpg?1783941301"},enrichmentStatus:"ok"},{id:"demo-card-22",name:"Jarad, Golgari Lich Lord",quantity:1,zone:"mainDeck",pageLowestPrice:2.51,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc3d4d988-vq1kh-dof0e-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","B","G","G"],pageNamePt:"Jarad, Senhor Lich dos Golgari",enrichment:{name:"Jarad, Golgari Lich Lord",typeLine:"Legendary Creature \u2014 Zombie Elf",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"6870b355-e53d-4fa2-887b-0f0445bcd9c5",imageUrl:"https://cards.scryfall.io/normal/front/6/8/6870b355-e53d-4fa2-887b-0f0445bcd9c5.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-23",name:"Lathril, Blade of the Elves",quantity:1,zone:"mainDeck",pageLowestPrice:6,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545c2ef3bb-a8jns-iu4rq-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Lathril, Espada dos Elfos",enrichment:{name:"Lathril, Blade of the Elves",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"8d4e5480-a287-4a25-b855-a26dae555b1c",imageUrl:"https://cards.scryfall.io/normal/front/8/d/8d4e5480-a287-4a25-b855-a26dae555b1c.jpg?1783909053"},enrichmentStatus:"ok"},{id:"demo-card-24",name:"Immaculate Magistrate",quantity:1,zone:"mainDeck",pageLowestPrice:2.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479823/5f9aded88f53c-awem6-uf89w-5669286755f9aded88f583.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Magistrado Imaculado",enrichment:{name:"Immaculate Magistrate",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d9208db8-1ba5-4f9c-90a4-03e377ae6f86",imageUrl:"https://cards.scryfall.io/normal/front/d/9/d9208db8-1ba5-4f9c-90a4-03e377ae6f86.jpg?1783928793"},enrichmentStatus:"ok"},{id:"demo-card-25",name:"Shadowheart, Dark Justiciar",quantity:1,zone:"mainDeck",pageLowestPrice:1.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479911/6287b7f6f048f-qz01e-jz6pw-18795836056287b7f6f04e1.jpg",pageManaCostSymbols:["3","B"],pageNamePt:"Sombralma, Justiciar Sombria",enrichment:{name:"Shadowheart, Dark Justiciar",typeLine:"Legendary Creature \u2014 Human Elf Cleric",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"13a0913d-776b-4ef8-adef-8861349df2b5",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13a0913d-776b-4ef8-adef-8861349df2b5.jpg?1783922752"},enrichmentStatus:"ok"},{id:"demo-card-26",name:"Yeva, Nature's Herald",quantity:1,zone:"mainDeck",pageLowestPrice:3.8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480402/6578ede2d4034-5lgtr-5wd30-9acbf35a50f4c1ad14351c9f25b1e71c.jpg",pageManaCostSymbols:["2","G","G"],pageNamePt:"Yeva, Arauto da Natureza",enrichment:{name:"Yeva, Nature's Herald",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"67ff9ba3-cd2b-4970-b4da-22104b10a4a4",imageUrl:"https://cards.scryfall.io/normal/front/6/7/67ff9ba3-cd2b-4970-b4da-22104b10a4a4.jpg?1783913297"},enrichmentStatus:"ok"},{id:"demo-card-27",name:"Underrealm Lich",quantity:1,zone:"mainDeck",pageLowestPrice:12.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480400/65b043858c8e4-vj8a3-go1q7-bfea4236c6d6078eec442ec802605fc9.jpg",pageManaCostSymbols:["3","B","G"],pageNamePt:"Lich do Reino Subterr\xE2neo",enrichment:{name:"Underrealm Lich",typeLine:"Creature \u2014 Zombie Elf Shaman",colorIdentity:["B","G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"30c94b1b-35be-4c98-b279-80d95b28201e",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30c94b1b-35be-4c98-b279-80d95b28201e.jpg?1783912513"},enrichmentStatus:"ok"},{id:"demo-card-28",name:"Maralen, Fae Ascendant",quantity:1,zone:"mainDeck",pageLowestPrice:1.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696007ac0366e-69j2v-s063z-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Maralen, Fae Ascendant",enrichment:{name:"Maralen, Fae Ascendant",typeLine:"Legendary Creature \u2014 Elf Faerie Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"c50f5408-5b5c-41dc-807e-136233403a09",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c50f5408-5b5c-41dc-807e-136233403a09.jpg?1783904406"},enrichmentStatus:"ok"},{id:"demo-card-29",name:"Selfless Safewright",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d7295dcea9-rvxkh-yi75r-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["3","G","G"],pageNamePt:"Selfless Safewright",enrichment:{name:"Selfless Safewright",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"ac95b1c3-9eb2-4f80-bb32-72b36817d622",imageUrl:"https://cards.scryfall.io/normal/front/a/c/ac95b1c3-9eb2-4f80-bb32-72b36817d622.jpg?1783904421"},enrichmentStatus:"ok"},{id:"demo-card-30",name:"Disciple of Freyalise",quantity:1,zone:"mainDeck",pageLowestPrice:10.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664e55891239a-s6ueb-fpbyx-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["3","G","G","G"],pageNamePt:"Disc\xEDpula de Freyalise",enrichment:{name:"Disciple of Freyalise // Garden of Freyalise",typeLine:"Creature \u2014 Elf Druid // Land",colorIdentity:["G"],cmc:6,layout:"modal_dfc",legalInCommander:!0,scryfallId:"a8e9ea5a-5e10-4b77-baef-0352ff035483",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e9ea5a-5e10-4b77-baef-0352ff035483.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-31",name:"Thranduil, Sindarin Liege // Silvan Rally",quantity:1,zone:"mainDeck",pageLowestPrice:.66,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6bc1b255414-57fxh-jhilr-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","GU","GU","1","GU","GU"],pageNamePt:"Thranduil, Sindarin Liege // Silvan Rally",enrichment:{name:"Thranduil, Sindarin Liege // Silvan Rally",typeLine:"Legendary Creature \u2014 Elf Noble // Sorcery \u2014 Adventure",colorIdentity:["G","U"],cmc:4,layout:"adventure",legalInCommander:!0,scryfallId:"481870ee-d1f7-421b-86e1-570ea933bbbc",imageUrl:"https://cards.scryfall.io/normal/front/4/8/481870ee-d1f7-421b-86e1-570ea933bbbc.jpg?1785412747"},enrichmentStatus:"ok"},{id:"demo-card-32",name:"Tyvar, Jubilant Brawler",quantity:1,zone:"mainDeck",pageLowestPrice:12.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480158/63d3ad9f1ff41-vsiet-datmu-95760902263d3ad9f1ff8c.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Tyvar, Lutador Jubiloso",enrichment:{name:"Tyvar, Jubilant Brawler",typeLine:"Legendary Planeswalker \u2014 Tyvar",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"66605fe1-9a20-4c95-b53e-1249cedb978b",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66605fe1-9a20-4c95-b53e-1249cedb978b.jpg?1783917995"},enrichmentStatus:"ok"},{id:"demo-card-33",name:"Louisoix's Sacrifice",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480676/683601d96fff3-7lkvi-3mvya-4367d22280db62c2ddd45a0a84121d3e.jpg",pageManaCostSymbols:["U"],pageNamePt:"Louisoix's Sacrifice",enrichment:{name:"Louisoix's Sacrifice",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"4a6976f2-0bd5-449a-8fcf-f5a732ce22c1",imageUrl:"https://cards.scryfall.io/normal/front/4/a/4a6976f2-0bd5-449a-8fcf-f5a732ce22c1.jpg?1783906634"},enrichmentStatus:"ok"},{id:"demo-card-34",name:"Revitalizing Repast",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664f9468cadea-r9h3z-t42cp-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["BG"],pageNamePt:"Refei\xE7\xE3o Revitalizante",enrichment:{name:"Revitalizing Repast // Old-Growth Grove",typeLine:"Instant // Land",colorIdentity:["B","G"],cmc:1,layout:"modal_dfc",legalInCommander:!0,scryfallId:"03522b6b-31ec-4126-8885-5dbb2248688b",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03522b6b-31ec-4126-8885-5dbb2248688b.jpg?1783911227"},enrichmentStatus:"ok"},{id:"demo-card-35",name:"Reclaim",quantity:1,zone:"mainDeck",pageLowestPrice:.09,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/44411/6307ce500bd0b-o8c2g-i0x5w-9060405716307ce500bd52.jpg",pageManaCostSymbols:["G"],pageNamePt:"Restituir",enrichment:{name:"Reclaim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9",imageUrl:"https://cards.scryfall.io/normal/front/8/8/88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9.jpg?1783938318"},enrichmentStatus:"ok"},{id:"demo-card-36",name:"Golgari Charm",quantity:1,zone:"mainDeck",pageLowestPrice:.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db323c213d-kmw70-hpi54-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Amuleto Golgari",enrichment:{name:"Golgari Charm",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9d467e61-bbec-4cea-bd5d-f10555910c9d",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9d467e61-bbec-4cea-bd5d-f10555910c9d.jpg?1783933777"},enrichmentStatus:"ok"},{id:"demo-card-37",name:"Arcane Denial",quantity:1,zone:"mainDeck",pageLowestPrice:9.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b115af25b3-rl2h5-cqist-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Contradi\xE7\xE3o Arcana",enrichment:{name:"Arcane Denial",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"5eb843ef-b223-40d0-a461-54b16d188d0e",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5eb843ef-b223-40d0-a461-54b16d188d0e.jpg?1783903242"},enrichmentStatus:"ok"},{id:"demo-card-38",name:"Counterspell",quantity:1,zone:"mainDeck",pageLowestPrice:8.81,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66df474525acc-6ejt7-ag1t9-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["U","U"],pageNamePt:"Contram\xE1gica",enrichment:{name:"Counterspell",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4f616706-ec97-4923-bb1e-11a69fbaa1f8",imageUrl:"https://cards.scryfall.io/normal/front/4/f/4f616706-ec97-4923-bb1e-11a69fbaa1f8.jpg?1783909630"},enrichmentStatus:"ok"},{id:"demo-card-39",name:"Abrupt Decay",quantity:1,zone:"mainDeck",pageLowestPrice:6.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480450/660c491e03d24-q04s9-h7xc8-eb39f987dd81dad7a11eb7db0dd02d75.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Degenera\xE7\xE3o Abrupta",enrichment:{name:"Abrupt Decay",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a8e328c6-3a84-49cf-a1a3-1d1e5373d274",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e328c6-3a84-49cf-a1a3-1d1e5373d274.jpg?1783936626"},enrichmentStatus:"ok"},{id:"demo-card-40",name:"Exsanguinate",quantity:1,zone:"mainDeck",pageLowestPrice:3.44,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d1f67b855-974zb-2oxwc-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["X","B","B"],pageNamePt:"Dessangrar",enrichment:{name:"Exsanguinate",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"f11d7311-4066-4a5d-ba28-9857fa707a0b",imageUrl:"https://cards.scryfall.io/normal/front/f/1/f11d7311-4066-4a5d-ba28-9857fa707a0b.jpg?1783909073"},enrichmentStatus:"ok"},{id:"demo-card-41",name:"Mana Leak",quantity:1,zone:"mainDeck",pageLowestPrice:.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b5d71e7bc14-stxrd-r2w9s-198835229162b5d71e7bc5b.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Fuga de Mana",enrichment:{name:"Mana Leak",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"179236d9-6fe2-4db6-bdfb-f851e8d531a2",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179236d9-6fe2-4db6-bdfb-f851e8d531a2.jpg?1783921915"},enrichmentStatus:"ok"},{id:"demo-card-42",name:"Midnight Tilling",quantity:1,zone:"mainDeck",pageLowestPrice:.1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695eabd973a33-6rsg3-te8vf-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Midnight Tilling",enrichment:{name:"Midnight Tilling",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"c5112bbf-752c-41e7-9c61-4c81e6a77463",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c5112bbf-752c-41e7-9c61-4c81e6a77463.jpg?1783904434"},enrichmentStatus:"ok"},{id:"demo-card-43",name:"Negate",quantity:1,zone:"mainDeck",pageLowestPrice:.05,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480900/69962818158ac-trmja-qbvey-80df8cb6bc679d01878360ae57f00e66.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Negar",enrichment:{name:"Negate",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"52d58fe4-6070-4022-9cd7-c35a11b44525",imageUrl:"https://cards.scryfall.io/normal/front/5/2/52d58fe4-6070-4022-9cd7-c35a11b44525.jpg?1783904112"},enrichmentStatus:"ok"},{id:"demo-card-44",name:"Lose Focus",quantity:1,zone:"mainDeck",pageLowestPrice:1.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b68ab209ecd-lcr49-j0mzw-210258255160b68ab209f24.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Perder o Foco",enrichment:{name:"Lose Focus",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"985bdb0c-ce6c-4506-8163-76f3b2fdf5fb",imageUrl:"https://cards.scryfall.io/normal/front/9/8/985bdb0c-ce6c-4506-8163-76f3b2fdf5fb.jpg?1783926877"},enrichmentStatus:"ok"},{id:"demo-card-45",name:"Tear Asunder",quantity:1,zone:"mainDeck",pageLowestPrice:2.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480784/686ec36d82091-dhybx-va6le-785a38bd45ce1afce3437167387b001b.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Rasgar em Dois",enrichment:{name:"Tear Asunder",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"e408c673-4a1f-45db-827a-75c501e1b3d6",imageUrl:"https://cards.scryfall.io/normal/front/e/4/e408c673-4a1f-45db-827a-75c501e1b3d6.jpg?1783906030"},enrichmentStatus:"ok"},{id:"demo-card-46",name:"Grisly Salvage",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc26a8e66-fknqr-gwvd4-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Salvamento Macabro",enrichment:{name:"Grisly Salvage",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"12a90f7a-28df-4017-b221-0e9234ff74a7",imageUrl:"https://cards.scryfall.io/normal/front/1/2/12a90f7a-28df-4017-b221-0e9234ff74a7.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-47",name:"Spider-Sense",quantity:1,zone:"mainDeck",pageLowestPrice:5.85,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480791/68b895ff98723-g7pvb-y8crs-3d26f9e7d29eaf5309e20e3f9fb4ce8d.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Spider-Sense",enrichment:{name:"Spider-Sense",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4499a25b-f4a5-4f2c-9ebd-bc68c7840b39",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4499a25b-f4a5-4f2c-9ebd-bc68c7840b39.jpg?1783905348"},enrichmentStatus:"ok"},{id:"demo-card-48",name:"Assassin's Trophy",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd9209b4d71-awurs-urlp8-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Trof\xE9u do Assassino",enrichment:{name:"Assassin's Trophy",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03.jpg?1783903757"},enrichmentStatus:"ok"},{id:"demo-card-49",name:"Dihada's Ploy",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b79e105afdd-tj2x0-98eo0-35850437960b79e105b036.jpg",pageManaCostSymbols:["1","U","B"],pageNamePt:"Ardil de Dihada",enrichment:{name:"Dihada's Ploy",typeLine:"Instant",colorIdentity:["B","U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9091e8dc-b546-4b74-9dc9-aef55f60d13a",imageUrl:"https://cards.scryfall.io/normal/front/9/0/9091e8dc-b546-4b74-9dc9-aef55f60d13a.jpg?1783926818"},enrichmentStatus:"ok"},{id:"demo-card-50",name:"Frantic Search",quantity:1,zone:"mainDeck",pageLowestPrice:8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480850/690bc549c5d2b-a6gsn-ajns2-fe263100baf80c78de94db91c0de5646.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Busca Fren\xE9tica",enrichment:{name:"Frantic Search",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"d8c5e52d-57ae-464b-8860-7dd39ebfef64",imageUrl:"https://cards.scryfall.io/normal/front/d/8/d8c5e52d-57ae-464b-8860-7dd39ebfef64.jpg?1783904806"},enrichmentStatus:"ok"},{id:"demo-card-51",name:"Confusticate and Bebother",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6ce655afc1b-ckrh0-y3841-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Confusticate and Bebother",enrichment:{name:"Confusticate and Bebother",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9de48690-e5ae-495a-addf-305f1db7ec21",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9de48690-e5ae-495a-addf-305f1db7ec21.jpg?1785496428"},enrichmentStatus:"ok"},{id:"demo-card-52",name:"Unwind",quantity:1,zone:"mainDeck",pageLowestPrice:3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/425127/5f42441739526-o9vz0f-qd1vfm-32bb90e8976aab5298d5da10fe66f21d.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Desenrolar",enrichment:{name:"Unwind",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"97da6607-9131-4f8b-8af3-63439a59b78b",imageUrl:"https://cards.scryfall.io/normal/front/9/7/97da6607-9131-4f8b-8af3-63439a59b78b.jpg?1783935018"},enrichmentStatus:"ok"},{id:"demo-card-53",name:"Dina's Guidance",quantity:1,zone:"mainDeck",pageLowestPrice:5.59,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d9428ee68d6-zdky5-thf8z-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Dina's Guidance",enrichment:{name:"Dina's Guidance",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"775c1e50-08a4-413f-ab0f-f1c2a79cfe94",imageUrl:"https://cards.scryfall.io/normal/front/7/7/775c1e50-08a4-413f-ab0f-f1c2a79cfe94.jpg?1783903646"},enrichmentStatus:"ok"},{id:"demo-card-54",name:"Buried Alive",quantity:1,zone:"mainDeck",pageLowestPrice:5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dacc66011e-e3y9j-mwlj2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Enterrado Vivo",enrichment:{name:"Buried Alive",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"76878b19-2916-4f3f-bee5-20846bc9e2db",imageUrl:"https://cards.scryfall.io/normal/front/7/6/76878b19-2916-4f3f-bee5-20846bc9e2db.jpg?1783911216"},enrichmentStatus:"ok"},{id:"demo-card-55",name:"Eldritch Evolution",quantity:1,zone:"mainDeck",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480623/67802efc09f3a-jg2x9-2w3xr-09935ff09e9040d2364f5de8eec7de52.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Evolu\xE7\xE3o Arcana",enrichment:{name:"Eldritch Evolution",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"606caf13-c0d3-4a61-9a1a-32f13b6448ab",imageUrl:"https://cards.scryfall.io/normal/front/6/0/606caf13-c0d3-4a61-9a1a-32f13b6448ab.jpg?1783908101"},enrichmentStatus:"ok"},{id:"demo-card-56",name:"Beast Within",quantity:1,zone:"mainDeck",pageLowestPrice:5.24,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b5128bc0b4-0c49l-8x2y7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Fera Interior",enrichment:{name:"Beast Within",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"400b43aa-c1d2-4435-b863-061f43889422",imageUrl:"https://cards.scryfall.io/normal/front/4/0/400b43aa-c1d2-4435-b863-061f43889422.jpg?1783903232"},enrichmentStatus:"ok"},{id:"demo-card-57",name:"Putrefy",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68eb51314-l06ko-rcapj-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Putrificar",enrichment:{name:"Putrefy",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc.jpg?1783904538"},enrichmentStatus:"ok"},{id:"demo-card-58",name:"Thirst for Discovery",quantity:1,zone:"mainDeck",pageLowestPrice:.39,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479876/6182cfc54c821-estij-s1h82-20362979276182cfc54c865.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Descoberta",enrichment:{name:"Thirst for Discovery",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1ea179e9-9c0d-46c1-9ee8-60be68e1f79c",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ea179e9-9c0d-46c1-9ee8-60be68e1f79c.jpg?1783924880"},enrichmentStatus:"ok"},{id:"demo-card-59",name:"Windfall",quantity:1,zone:"mainDeck",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dac7cc5a3a-rbmz6-zxb2r-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sorte Inesperada",enrichment:{name:"Windfall",typeLine:"Sorcery",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ce7113b-08f7-4584-b65f-a7b5caa90c2f",imageUrl:"https://cards.scryfall.io/normal/front/9/c/9ce7113b-08f7-4584-b65f-a7b5caa90c2f.jpg?1783911933"},enrichmentStatus:"ok"},{id:"demo-card-60",name:"Thirst for Identity",quantity:1,zone:"mainDeck",pageLowestPrice:.13,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696142e0663fe-4xvnb-crev4-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Thirst for Identity",enrichment:{name:"Thirst for Identity",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"c3949f8c-d1c5-45c2-80ed-a57f4f9af86e",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3949f8c-d1c5-45c2-80ed-a57f4f9af86e.jpg?1783904479"},enrichmentStatus:"ok"},{id:"demo-card-61",name:"Fact or Fiction",quantity:1,zone:"mainDeck",pageLowestPrice:.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480300/64e7a240d6b2b-jzy5w-e6z3g-185354827564e7a240d6b6a.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"Fato ou Fic\xE7\xE3o",enrichment:{name:"Fact or Fiction",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"04588d2f-9e90-4f83-b85e-67e4bc222a62",imageUrl:"https://cards.scryfall.io/normal/front/0/4/04588d2f-9e90-4f83-b85e-67e4bc222a62.jpg?1783915701"},enrichmentStatus:"ok"},{id:"demo-card-62",name:"Jarad's Orders",quantity:1,zone:"mainDeck",pageLowestPrice:1.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/326/62714f6edb704-50djm-yns81-145543165562714f6edb74b.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Ordens de Jarad",enrichment:{name:"Jarad's Orders",typeLine:"Sorcery",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"c59171ce-7dc6-4dd9-a124-3c2c3028d93d",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c59171ce-7dc6-4dd9-a124-3c2c3028d93d.jpg?1783940337"},enrichmentStatus:"ok"},{id:"demo-card-63",name:"Diabolic Tutor",quantity:1,zone:"mainDeck",pageLowestPrice:2.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dad026d2e6-nxh97-dplxg-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B","B"],pageNamePt:"Tutor Diab\xF3lico",enrichment:{name:"Diabolic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d650dd8c-edd8-44e4-ae95-aaaf84557a72",imageUrl:"https://cards.scryfall.io/normal/front/d/6/d650dd8c-edd8-44e4-ae95-aaaf84557a72.jpg?1783936288"},enrichmentStatus:"ok"},{id:"demo-card-64",name:"Harmonized Crescendo",quantity:1,zone:"mainDeck",pageLowestPrice:1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d729101702-1mxdo-4rlqb-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["4","U","U"],pageNamePt:"Harmonized Crescendo",enrichment:{name:"Harmonized Crescendo",typeLine:"Instant",colorIdentity:["U"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"2715e0c0-9913-4bea-9a42-ad1164f6130a",imageUrl:"https://cards.scryfall.io/normal/front/2/7/2715e0c0-9913-4bea-9a42-ad1164f6130a.jpg?1783904488"},enrichmentStatus:"ok"},{id:"demo-card-65",name:"Kindred Dominance",quantity:1,zone:"mainDeck",pageLowestPrice:19.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1168ee48e-295zn-wvrj7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["5","B","B"],pageNamePt:"Domin\xE2ncia da Estirpe",enrichment:{name:"Kindred Dominance",typeLine:"Sorcery",colorIdentity:["B"],cmc:7,layout:"normal",legalInCommander:!0,scryfallId:"f6cd7c08-f5d4-4bdc-a254-809d900b0fc3",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f6cd7c08-f5d4-4bdc-a254-809d900b0fc3.jpg?1783903243"},enrichmentStatus:"ok"},{id:"demo-card-66",name:"Dig Through Time",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd914f13066-l309u-s5bk7-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["6","U","U"],pageNamePt:"Revirar o Tempo",enrichment:{name:"Dig Through Time",typeLine:"Instant",colorIdentity:["U"],cmc:8,layout:"normal",legalInCommander:!0,scryfallId:"020939d6-72f0-4aa0-9ac2-d16cc896cd7f",imageUrl:"https://cards.scryfall.io/normal/front/0/2/020939d6-72f0-4aa0-9ac2-d16cc896cd7f.jpg?1783903792"},enrichmentStatus:"ok"},{id:"demo-card-67",name:"Sol Ring",quantity:1,zone:"mainDeck",pageLowestPrice:7.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e060f84-sencv-to1e9-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["1"],pageNamePt:"Anel Solar",enrichment:{name:"Sol Ring",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"91fdb56b-54d5-4272-8319-505ff987fe9b",imageUrl:"https://cards.scryfall.io/normal/front/9/1/91fdb56b-54d5-4272-8319-505ff987fe9b.jpg?1783903215"},enrichmentStatus:"ok"},{id:"demo-card-68",name:"Swiftfoot Boots",quantity:1,zone:"mainDeck",pageLowestPrice:11.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b128467b04-qug4s-1u5do-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Botas P\xE9-ligeiro",enrichment:{name:"Swiftfoot Boots",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"03f7e9fc-8e59-45c1-90fc-1d04d929b292",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03f7e9fc-8e59-45c1-90fc-1d04d929b292.jpg?1785759388"},enrichmentStatus:"ok"},{id:"demo-card-69",name:"Lightning Greaves",quantity:1,zone:"mainDeck",pageLowestPrice:24.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1273828fb-g2zxj-6ln8s-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Grevas Faiscantes",enrichment:{name:"Lightning Greaves",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b61634ae-05be-4b56-8ebb-9d4ade902e42",imageUrl:"https://cards.scryfall.io/normal/front/b/6/b61634ae-05be-4b56-8ebb-9d4ade902e42.jpg?1783903217"},enrichmentStatus:"ok"},{id:"demo-card-70",name:"Arcane Signet",quantity:1,zone:"mainDeck",pageLowestPrice:4.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90dea71cc-zfsq6-2lsrw-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["2"],pageNamePt:"Sinete Arcano",enrichment:{name:"Arcane Signet",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd.jpg?1783903222"},enrichmentStatus:"ok"},{id:"demo-card-71",name:"Umbral Mantle",quantity:1,zone:"mainDeck",pageLowestPrice:36.79,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/186/5f424339d123d-3o9md4-r6cyk9-eda80a3d5b344bc40f3bc04f65b7a357.jpg",pageManaCostSymbols:["3"],pageNamePt:"Manto Umbral",enrichment:{name:"Umbral Mantle",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"10e35711-aec9-4024-a2a6-9efff8c71df2",imageUrl:"https://cards.scryfall.io/normal/front/1/0/10e35711-aec9-4024-a2a6-9efff8c71df2.jpg?1783942708"},enrichmentStatus:"ok"},{id:"demo-card-72",name:"Wirewood Lodge",quantity:1,zone:"mainDeck",pageLowestPrice:15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/205/5f424345c959f-c06b39-6bl8fz-6faa8040da20ef399b63a72d0e4ab575.jpg",pageNamePt:"Cabana de Wirewood",enrichment:{name:"Wirewood Lodge",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"15a92571-1409-40c3-84c3-da01d6f1b104",imageUrl:"https://cards.scryfall.io/normal/front/1/5/15a92571-1409-40c3-84c3-da01d6f1b104.jpg?1783938770"},enrichmentStatus:"ok"},{id:"demo-card-73",name:"Path of Ancestry",quantity:1,zone:"mainDeck",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1362955f3-kbwmc-hl2wv-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Caminho da Ascend\xEAncia",enrichment:{name:"Path of Ancestry",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b1aaa7b0-1cac-4a92-b880-7ef1ac00618f",imageUrl:"https://cards.scryfall.io/normal/front/b/1/b1aaa7b0-1cac-4a92-b880-7ef1ac00618f.jpg?1785759407"},enrichmentStatus:"ok"},{id:"demo-card-74",name:"Woodland Cemetery",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92dece4c0-3wv0a-lfc7u-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Cemit\xE9rio da Floresta",enrichment:{name:"Woodland Cemetery",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8",imageUrl:"https://cards.scryfall.io/normal/front/4/d/4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8.jpg?1783903713"},enrichmentStatus:"ok"},{id:"demo-card-75",name:"Yavimaya Coast",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92e070809-6jy71-rz7kp-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Costa de Yavimaya",enrichment:{name:"Yavimaya Coast",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f4c1500b-1f4c-4d33-810c-25e3bb0a4666",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f4c1500b-1f4c-4d33-810c-25e3bb0a4666.jpg?1783903712"},enrichmentStatus:"ok"},{id:"demo-card-76",name:"Elven Passage",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db14f602-olw7t-sv758-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elven Passage",enrichment:{name:"Elven Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dd1fd2ab-2565-4798-a832-fc849df82f74",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd1fd2ab-2565-4798-a832-fc849df82f74.jpg?1785323319"},enrichmentStatus:"ok"},{id:"demo-card-77",name:"Elvenking's Halls",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db2ceca0-es14d-peqbd-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elvenking's Halls",enrichment:{name:"Elvenking's Halls",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"cd477096-41b1-4907-9cb3-852cb22c9ba2",imageUrl:"https://cards.scryfall.io/normal/front/c/d/cd477096-41b1-4907-9cb3-852cb22c9ba2.jpg?1785323590"},enrichmentStatus:"ok"},{id:"demo-card-78",name:"Forest",quantity:6,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f4244313d7fe-tbduo7-zfwcpv-cee631121c2ec9232f3a2f028ad5c89b.jpg",pageNamePt:"Floresta",enrichment:{name:"Forest",typeLine:"Basic Land \u2014 Forest",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dce15387-4114-4b3e-91aa-5b42b45c44ac",imageUrl:"https://cards.scryfall.io/normal/front/d/c/dce15387-4114-4b3e-91aa-5b42b45c44ac.jpg?1785981675"},enrichmentStatus:"ok"},{id:"demo-card-79",name:"Island",quantity:5,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424431e5c5b-5xrhej-hu0a89-5b69b9cb83065d403869739ae7f0995e.jpg",pageNamePt:"Ilha",enrichment:{name:"Island",typeLine:"Basic Land \u2014 Island",colorIdentity:["U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f3cc07cd-cc79-4745-b0b7-eade60175cc3",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3cc07cd-cc79-4745-b0b7-eade60175cc3.jpg?1785981645"},enrichmentStatus:"ok"},{id:"demo-card-80",name:"Tangled Islet",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92c999a0a-ur17g-01gcz-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Ilhota Emaranhada",enrichment:{name:"Tangled Islet",typeLine:"Land \u2014 Forest Island",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"bb1920f1-aab3-4066-8be9-029102886d03",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bb1920f1-aab3-4066-8be9-029102886d03.jpg?1783903717"},enrichmentStatus:"ok"},{id:"demo-card-81",name:"Vineglimmer Snarl",quantity:1,zone:"mainDeck",pageLowestPrice:1.54,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92d82bc0a-g40zm-0ugkh-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Liame da Luminovinha",enrichment:{name:"Vineglimmer Snarl",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"445bd162-b523-45f4-83d0-ffc702fc1fac",imageUrl:"https://cards.scryfall.io/normal/front/4/4/445bd162-b523-45f4-83d0-ffc702fc1fac.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-82",name:"Swamp",quantity:4,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424436a658a-0okjn9-47a69p-b337e84de8752b27eda3a12363109e80.jpg",pageNamePt:"P\xE2ntano",enrichment:{name:"Swamp",typeLine:"Basic Land \u2014 Swamp",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b7387103-1df1-4fd0-9e91-1544509792c7",imageUrl:"https://cards.scryfall.io/normal/front/b/7/b7387103-1df1-4fd0-9e91-1544509792c7.jpg?1785981659"},enrichmentStatus:"ok"},{id:"demo-card-83",name:"Rogue's Passage",quantity:1,zone:"mainDeck",pageLowestPrice:1.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92b762dc2-jq4au-7jl3p-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Passagem do Ladino",enrichment:{name:"Rogue's Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4493b62b-f354-47ff-9dcf-cc6e29de77c6",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4493b62b-f354-47ff-9dcf-cc6e29de77c6.jpg?1785497634"},enrichmentStatus:"ok"},{id:"demo-card-84",name:"Hinterland Harbor",quantity:1,zone:"mainDeck",pageLowestPrice:3.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b135c63659-7h1ny-xhcqa-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Porto do Interior",enrichment:{name:"Hinterland Harbor",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"892451a1-5527-4857-84f8-62028d147489",imageUrl:"https://cards.scryfall.io/normal/front/8/9/892451a1-5527-4857-84f8-62028d147489.jpg?1783903199"},enrichmentStatus:"ok"},{id:"demo-card-85",name:"Llanowar Wastes",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd929bbb94b-a4dil-ofsw3-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Regi\xF5es Agrestes de Llanowar",enrichment:{name:"Llanowar Wastes",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"266316d3-3bbc-4283-aab8-69629855909f",imageUrl:"https://cards.scryfall.io/normal/front/2/6/266316d3-3bbc-4283-aab8-69629855909f.jpg?1783903726"},enrichmentStatus:"ok"},{id:"demo-card-86",name:"Temple of Mystery",quantity:1,zone:"mainDeck",pageLowestPrice:.47,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92ce8451f-x25ms-6qwf5-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Templo do Mist\xE9rio",enrichment:{name:"Temple of Mystery",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"258077cf-edef-40fe-ab46-03c965ebe990",imageUrl:"https://cards.scryfall.io/normal/front/2/5/258077cf-edef-40fe-ab46-03c965ebe990.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-87",name:"Evolving Wilds",quantity:1,zone:"mainDeck",pageLowestPrice:.06,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b134dd0286-9az3v-w5ybi-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Terras em Desenvolvimento",enrichment:{name:"Evolving Wilds",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"c0318a48-30e4-4ef7-be3d-5e561c5ce428",imageUrl:"https://cards.scryfall.io/normal/front/c/0/c0318a48-30e4-4ef7-be3d-5e561c5ce428.jpg?1783903203"},enrichmentStatus:"ok"},{id:"demo-card-88",name:"Command Tower",quantity:1,zone:"mainDeck",pageLowestPrice:1.57,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e1ecee6-mqrtn-i3tse-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Torre de Comando",enrichment:{name:"Command Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"0548fb60-c843-4f8f-a029-6f10efc63a41",imageUrl:"https://cards.scryfall.io/normal/front/0/5/0548fb60-c843-4f8f-a029-6f10efc63a41.jpg?1783903206"},enrichmentStatus:"ok"},{id:"demo-card-89",name:"Analyze the Pollen",quantity:1,zone:"maybeboard",pageLowestPrice:2.52,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480392/65a6ec043713c-l2pxs-gwyih-c30f2eb234aa0038a1a2f2d3f9ea5c9c.jpg",pageManaCostSymbols:["G"],pageNamePt:"Analisar o P\xF3len",enrichment:{name:"Analyze the Pollen",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"5563967f-09fd-4ccf-8892-4dd0c2544c98",imageUrl:"https://cards.scryfall.io/normal/front/5/5/5563967f-09fd-4ccf-8892-4dd0c2544c98.jpg?1783912872"},enrichmentStatus:"ok"},{id:"demo-card-90",name:"Elves of Deep Shadow",quantity:1,zone:"maybeboard",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/225/5f424367c7f30-lytngh-aeksl5-87f5dbd386107733b6e9c28afac2fd25.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos das Sombras Profundas",enrichment:{name:"Elves of Deep Shadow",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6040ba5e-7042-4095-9000-89bcb8ce1ea6",imageUrl:"https://cards.scryfall.io/normal/front/6/0/6040ba5e-7042-4095-9000-89bcb8ce1ea6.jpg?1783940403"},enrichmentStatus:"ok"},{id:"demo-card-91",name:"Turn the Earth",quantity:1,zone:"maybeboard",pageLowestPrice:.3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479864/61378f0a0d10b-v8o5g-7rsa5-14673340061378f0a0d14a.jpg",pageManaCostSymbols:["G"],pageNamePt:"Revirar a Terra",enrichment:{name:"Turn the Earth",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"34076a93-9e8f-45d4-a1d7-31f40210a5b6",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34076a93-9e8f-45d4-a1d7-31f40210a5b6.jpg?1783925569"},enrichmentStatus:"ok"},{id:"demo-card-92",name:"Autumn's Veil",quantity:1,zone:"maybeboard",pageLowestPrice:2.7,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b49df5-o2ftwz-8vg0li-82aa4b0af34c2313a562076992e50aa3.jpg",pageManaCostSymbols:["G"],pageNamePt:"V\xE9u do Outono",enrichment:{name:"Autumn's Veil",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"b911fee0-c30b-4d68-a9e2-61c40ece68b0",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b911fee0-c30b-4d68-a9e2-61c40ece68b0.jpg?1783941063"},enrichmentStatus:"ok"},{id:"demo-card-93",name:"Auroral Procession",quantity:1,zone:"maybeboard",pageLowestPrice:.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480677/67dc631e7718c-e3mgl-vid1f-a9023aa77338fee36e1df9aa24ccc360.jpg",pageManaCostSymbols:["G","U"],pageNamePt:"Auroral Procession",enrichment:{name:"Auroral Procession",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"672f94ad-65d6-4c7d-925d-165ef264626f",imageUrl:"https://cards.scryfall.io/normal/front/6/7/672f94ad-65d6-4c7d-925d-165ef264626f.jpg?1783907327"},enrichmentStatus:"ok"},{id:"demo-card-94",name:"Urborg Elf",quantity:1,zone:"maybeboard",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/209/5f42435d76b8d-g7sy0w-gwry02-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Elfo de Urborg",enrichment:{name:"Urborg Elf",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1d8521bf-d026-4d26-831e-a2f253307c93",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8521bf-d026-4d26-831e-a2f253307c93.jpg?1783945338"},enrichmentStatus:"ok"},{id:"demo-card-95",name:"Marvin, Murderous Mimic",quantity:1,zone:"maybeboard",pageLowestPrice:18.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480556/66e0798cc0f0c-by5mx-wh481-09903de95ca8edf872f080cad8185917.jpg",pageManaCostSymbols:["2"],pageNamePt:"Marvin, Murderous Mimic",enrichment:{name:"Marvin, Murderous Mimic",typeLine:"Legendary Artifact Creature \u2014 Toy",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"66898970-b99b-48f2-9240-68c301c95500",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66898970-b99b-48f2-9240-68c301c95500.jpg?1783909431"},enrichmentStatus:"ok"},{id:"demo-card-96",name:"Lively Dirge",quantity:1,zone:"maybeboard",pageLowestPrice:16.71,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480447/6605ba84c92b4-x2dsq-ikoyx-8b7348065e7b65eeacb807363ff9592c.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"N\xEAnia Animada",enrichment:{name:"Lively Dirge",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"0c35a0d3-12f7-46f3-a6b3-02a490d45ca0",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0c35a0d3-12f7-46f3-a6b3-02a490d45ca0.jpg?1783911831"},enrichmentStatus:"ok"},{id:"demo-card-97",name:"Ripples of Undeath",quantity:1,zone:"maybeboard",pageLowestPrice:34.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66563cc94ae74-pj6na-swgxa-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Ondula\xE7\xF5es de Morte-Vida",enrichment:{name:"Ripples of Undeath",typeLine:"Enchantment",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a201d1bc-e3fe-4f59-bd48-3683996ac308",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a201d1bc-e3fe-4f59-bd48-3683996ac308.jpg?1783911276"},enrichmentStatus:"ok"},{id:"demo-card-98",name:"Likeness Looter",quantity:1,zone:"maybeboard",pageLowestPrice:9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480293/64dfb3635755b-oi3ef-2x0i9-60163185064dfb363575a6.jpg",pageManaCostSymbols:["U","B"],pageNamePt:"Saqueador de Semblantes",enrichment:{name:"Likeness Looter",typeLine:"Creature \u2014 Faerie Shapeshifter",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"2957472a-825e-4904-b7e8-62bef1cb432d",imageUrl:"https://cards.scryfall.io/normal/front/2/9/2957472a-825e-4904-b7e8-62bef1cb432d.jpg?1783915070"},enrichmentStatus:"ok"},{id:"demo-card-99",name:"Fauna Shaman",quantity:1,zone:"maybeboard",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480040/63656666720b6-6nsm9-bv5at-105385685163656666720fa.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Xam\xE3 da Fauna",enrichment:{name:"Fauna Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b8b906eb-3223-474c-9b74-eda2c280f9c5",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b8b906eb-3223-474c-9b74-eda2c280f9c5.jpg?1783920047"},enrichmentStatus:"ok"},{id:"demo-card-100",name:"Bridgeworks Battle",quantity:1,zone:"maybeboard",pageLowestPrice:3.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/6650e0e290066-b7v4m-l21n5-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Batalha na Ponte Suspensa",enrichment:{name:"Bridgeworks Battle // Tanglespan Bridgeworks",typeLine:"Sorcery // Land",colorIdentity:["G"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"ebef3db0-2b58-4581-a79c-fbca9a059e63",imageUrl:"https://cards.scryfall.io/normal/front/e/b/ebef3db0-2b58-4581-a79c-fbca9a059e63.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-101",name:"Confounding Riddle",quantity:1,zone:"maybeboard",pageLowestPrice:.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480326/653c004cb47c8-6mxya-91zwm-e3bebab5af4cf841773e957a08c286d6.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Charada Confusa",enrichment:{name:"Confounding Riddle",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"f2ae23db-c391-402c-9568-65447cada66e",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f2ae23db-c391-402c-9568-65447cada66e.jpg?1783913798"},enrichmentStatus:"ok"},{id:"demo-card-102",name:"Thirst for Meaning",quantity:1,zone:"maybeboard",pageLowestPrice:.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66e09c28c2f1b-6mvea-dojfr-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Significado",enrichment:{name:"Thirst for Meaning",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"b91bd773-b36b-4a7a-a9e4-3a07cff90646",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b91bd773-b36b-4a7a-a9e4-3a07cff90646.jpg?1783909622"},enrichmentStatus:"ok"},{id:"demo-card-103",name:"Dark Tutelage",quantity:1,zone:"maybeboard",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b35eee-ym4etd-5u6plq-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Tutela Sombria",enrichment:{name:"Dark Tutelage",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ec3dd9f-3969-4fd7-97f7-e9868eb19a64",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9ec3dd9f-3969-4fd7-97f7-e9868eb19a64.jpg?1783941817"},enrichmentStatus:"ok"},{id:"demo-card-104",name:"Silundi Vision",quantity:1,zone:"maybeboard",pageLowestPrice:4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479816/5f5657febce7f-l9whf-janc5-17443137605f5657febcec8.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Vis\xE3o de Silundi",enrichment:{name:"Silundi Vision // Silundi Isle",typeLine:"Instant // Land",colorIdentity:["U"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"11568cdf-6148-494c-8b98-f5ca5797d775",imageUrl:"https://cards.scryfall.io/normal/front/1/1/11568cdf-6148-494c-8b98-f5ca5797d775.jpg?1783929393"},enrichmentStatus:"ok"},{id:"demo-card-105",name:"Oakhame Adversary",quantity:1,zone:"maybeboard",pageLowestPrice:.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db21d9eefa-fq71c-r8ct3-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Advers\xE1rio de Carvalh\xE2ndia",enrichment:{name:"Oakhame Adversary",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"9fb4e77f-e189-4ad3-9fca-8da04289e396",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fb4e77f-e189-4ad3-9fca-8da04289e396.jpg?1783932606"},enrichmentStatus:"ok"},{id:"demo-card-106",name:"Gifts Ungiven",quantity:1,zone:"maybeboard",pageLowestPrice:20,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b1dfdcd6b95-4y1vu-q24yo-213157069562b1dfdcd6bde.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"D\xE1diva Retirada",enrichment:{name:"Gifts Ungiven",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"cc950b6c-0346-4939-b36b-9f10a75f7a32",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc950b6c-0346-4939-b36b-9f10a75f7a32.jpg?1783921916"},enrichmentStatus:"ok"},{id:"demo-card-107",name:"Final Parting",quantity:1,zone:"maybeboard",pageLowestPrice:5.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480263/64bac362d6605-5ugzv-gurhi-134797155264bac362d664f.jpg",pageManaCostSymbols:["3","B","B"],pageNamePt:"Despedida Final",enrichment:{name:"Final Parting",typeLine:"Sorcery",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"94f24b7c-4952-4abc-aaba-22a529012468",imageUrl:"https://cards.scryfall.io/normal/front/9/4/94f24b7c-4952-4abc-aaba-22a529012468.jpg?1783915675"},enrichmentStatus:"ok"},{id:"demo-card-108",name:"Izoni, Thousand-Eyed",quantity:1,zone:"maybeboard",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480483/665a046b70729-iyz5a-ldofe-2d207dccf740160b346964cd929616a2.jpg",pageManaCostSymbols:["2","B","B","G","G"],pageNamePt:"Izoni dos Mil Olhos",enrichment:{name:"Izoni, Thousand-Eyed",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"75955b0e-12d6-40ba-aab5-b7b7e2bde121",imageUrl:"https://cards.scryfall.io/normal/front/7/5/75955b0e-12d6-40ba-aab5-b7b7e2bde121.jpg?1783934132"},enrichmentStatus:"ok"}];function Jg(){return Xg.map(e=>({...e}))}function eh(){let[e,t]=(0,fd.useState)(()=>Jg()),n=Yg,[r,o]=(0,fd.useState)();function a(f,g){let h=Gg(e,f,g);if(h.error){o({zone:g,message:h.error});return}o(void 0),t(h.cards)}function i(f,g){t(h=>Vg(h,f,g))}function l(f,g){t(h=>$g(h,f,g))}function s(f){t(g=>Wg(g,f))}function c(f,g,h){t(w=>Hg(w,f,g,h))}function u(){t(f=>Zg(f))}return{cards:e,pageStatus:"ok",format:n,zoneError:r,moveCard:a,setQuantity:i,setPrice:l,removeCard:s,reorderWithinGroup:c,clearCustomOrder:u}}var th=P(le(),1);function _b(e){return e==="comandante"||e==="comandanteParceiro"?"mainDeck":e}var Ib=["sideboard","maybeboard"];function nh(){let[e,t]=(0,th.useState)(()=>new Set(Ib));function n(o){t(a=>{let i=new Set(a);return i.has(o)?i.delete(o):i.add(o),i})}function r(o){let a=_b(o);t(i=>{if(!i.has(a))return i;let l=new Set(i);return l.delete(a),l})}return{collapsedZones:e,toggleZoneCollapsed:n,expandZoneOf:r}}var ie=P(z(),1);function rh(){let{cards:e,format:t,zoneError:n,moveCard:r,setQuantity:o,setPrice:a,removeCard:i,reorderWithinGroup:l,clearCustomOrder:s}=eh(),c="en",[u,f]=(0,Rt.useState)("list"),[g,h]=(0,Rt.useState)("type"),[w,v]=(0,Rt.useState)("cmc"),[S,m]=(0,Rt.useState)(""),[d,p]=(0,Rt.useState)(),{collapsedZones:y,toggleZoneCollapsed:x,expandZoneOf:_}=nh(),[C,k]=(0,Rt.useState)(),E=(0,Rt.useCallback)(()=>k(void 0),[]),L=(0,Rt.useCallback)((W,j,Ln)=>k({card:W,x:j,y:Ln}),[]),N=fg(e,t),{budget:ue,legality:Le}=N,he=e.some(W=>W.customOrder!==void 0);function xt(W){p(W.active.data.current?.card)}function kt(W,j){r(W,j),_(j)}function U(W){p(void 0);let j=ng(W,e,g,w,c,da(W.active.rect?.current?.translated,W.over?.rect,u==="visual"));j.kind==="move"?(kt(j.cardId,j.toZone),j.place&&l(j.place.groupingAxis,j.place.groupKey,j.place.orderedCardIds)):j.kind==="reorder"&&l(j.groupingAxis,j.groupKey,j.orderedCardIds)}return(0,ie.jsxs)("div",{className:"lmde-tab",children:[(0,ie.jsxs)("header",{className:"lmde-tab__header",children:[(0,ie.jsx)("h1",{className:"lmde-tab__wordmark",children:"Deckbuilder Enhancer"}),(0,ie.jsx)("span",{className:"lmde-demo__badge",children:"Live Demo"})]}),(0,ie.jsx)("div",{className:"lmde-deckbar",children:(0,ie.jsxs)("div",{className:"lmde-deckbar__title",children:[(0,ie.jsx)("span",{className:"lmde-deckbar__name",children:"Deck de demonstra\xE7\xE3o"}),(0,ie.jsx)("span",{className:"lmde-deckbar__format",children:t.label})]})}),(0,ie.jsxs)("div",{className:"lmde-tab__body",children:[(0,ie.jsx)(Tg,{filterText:S,onFilterTextChange:m,viewMode:u,onViewModeChange:f,groupingAxis:g,onGroupingAxisChange:h,sortAxis:w,onSortAxisChange:W=>{W!==w&&he&&s(),v(W)},showResync:he,onResync:()=>{he&&s()}}),(0,ie.jsxs)(Bp,{collisionDetection:Sp,onDragStart:xt,onDragEnd:U,onDragCancel:()=>p(void 0),children:[(0,ie.jsx)(Mg,{cards:e,zoneError:n,illegalCardIds:Le.illegalCardIds,isDeckOverBudget:ue?.isOverCap??!1,viewMode:u,groupingAxis:g,sortAxis:w,sortNameLanguage:c,nameLanguage:c,filterText:S,collapsedZones:y,hasCommander:t.cardCountCap!==void 0,onToggleCollapse:x,onQuantityChange:o,onRemoveCard:i,onPriceChange:a,onCardContextMenu:L}),(0,ie.jsx)(Vp,{}),(0,ie.jsx)(qp,{dropAnimation:null,children:d&&(u==="visual"?(0,ie.jsx)(gl,{card:d,nameLanguage:c,dragOverlay:!0,className:"lmde-drag-overlay"}):(0,ie.jsx)(pl,{card:d,nameLanguage:c,dragOverlay:!0,className:"lmde-drag-overlay"}))})]})]}),C&&(0,ie.jsx)(vg,{card:C.card,x:C.x,y:C.y,nameLanguage:c,onMove:kt,onRemove:i,onQuantityChange:o,onClose:E}),(0,ie.jsx)(qg,{status:{...N,format:t}})]})}var oh=`/*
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
  /* The fixed footer's height (.lmde-footer). */
  --lmde-footer-height: 56px;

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
     native text/drag selection instead of dnd-kit's drag gesture. */
  user-select: none;
  -webkit-user-select: none;
  touch-action: none;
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
  user-select: none;
  -webkit-user-select: none;
  touch-action: none;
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
.lmde-zone--collapsed .lmde-zone__header--toggle {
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
  /* Room for the fixed footer, so the deck's last rows aren't under it. */
  padding-bottom: var(--lmde-footer-height);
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

/* The footer: whether the deck is valid (budget, card count, legality),
   always in view at the bottom of the viewport, with "Ver p\xE1gina original"
   at its right end. Fixed inside the host's own stacking context, so
   LigaMagic's dialogs still open over it. */
.lmde-footer {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 30;
  box-sizing: border-box;
  height: var(--lmde-footer-height);
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 0 20px 0 24px;
  border-top: 1px solid var(--lmde-line);
  background: var(--lmde-bg);
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
  font-family: var(--lmde-font-body);
  font-size: 14px;
  color: var(--lmde-text);
}

.lmde-footer__action {
  margin-left: auto;
}

/* "Ver p\xE1gina original": at the footer's right end, in the same spot and
   style as the page's "Deckbuilder Enhancer" button (content/open-button.ts),
   so the two read as one toggle. White on --lmde-primary-strong (4.88:1). */
.lmde-floating-action {
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  color: #ffffff;
  background: var(--lmde-primary-strong);
  border: 1px solid var(--lmde-primary-strong);
  border-radius: 999px;
  padding: 10px 16px;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}

.lmde-floating-action:hover {
  background: var(--lmde-primary-hover);
  border-color: var(--lmde-primary-hover);
}

.lmde-floating-action:focus-visible {
  outline: none;
  box-shadow: var(--lmde-focus-ring), 0 2px 8px rgba(0, 0, 0, 0.25);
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

/* Unsaved-changes indicator, save notice and "Salvar no LigaMagic"
   (ligamagic-deck-save). */
.lmde-tab__unsaved,
.lmde-tab__saved {
  font-size: 12px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 999px;
  white-space: nowrap;
  background: var(--lmde-bg);
}

.lmde-tab__unsaved {
  color: var(--lmde-status-bad);
}

.lmde-tab__saved {
  color: var(--lmde-status-good);
}

.lmde-tab__save {
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 5px 12px;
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
  gap: 10px 20px;
  flex-wrap: wrap;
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
  max-width: 320px;
  flex-shrink: 1;
  margin-right: auto;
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
}

/* On the white bar, chips get a border instead of sitting on orange. */
.lmde-deckbar .lmde-search__input,
.lmde-deckbar .lmde-tab__unsaved,
.lmde-deckbar .lmde-tab__saved {
  border: 1px solid var(--lmde-line-strong);
}

.lmde-deckbar .lmde-tab__save {
  border-color: var(--lmde-primary-strong);
}

/* "Salvar" stays orange with nothing to save; the save state beside it
   ("Salvo" / "Altera\xE7\xF5es n\xE3o salvas") says whether there is anything to save. */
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

.lmde-search__input {
  box-sizing: border-box;
  width: 100%;
  font: inherit;
  font-size: 14px;
  padding: 8px 12px;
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

.lmde-search__show-original {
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

.lmde-tab__body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px 12px 16px;
  max-width: 1680px;
  margin: 0 auto;
}

.lmde-gauge {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lmde-gauge__dial {
  flex-shrink: 0;
}

.lmde-gauge__arc-track {
  fill: none;
  stroke: var(--lmde-line);
  stroke-width: 6;
}

.lmde-gauge__arc-fill {
  fill: none;
  stroke: var(--lmde-status-good-fill);
  stroke-width: 6;
  stroke-linecap: round;
  transition: stroke-dasharray 0.25s ease, stroke 0.25s ease;
}

.lmde-gauge--over .lmde-gauge__arc-fill {
  stroke: var(--lmde-status-bad);
}

.lmde-gauge__body {
  min-width: 0;
}

.lmde-gauge__amount {
  font-family: var(--lmde-font-body);
  font-variant-numeric: tabular-nums;
  font-size: 16px;
  font-weight: 700;
}

.lmde-gauge--over .lmde-gauge__amount {
  color: var(--lmde-status-bad);
}

.lmde-gauge__cap {
  font-size: 12px;
  color: var(--lmde-text-soft);
}

.lmde-gauge__over-note {
  margin-top: 2px;
  font-size: 12px;
  font-weight: 600;
  color: var(--lmde-status-bad);
}

.lmde-gauge__incomplete-note {
  margin-top: 2px;
  font-size: 12px;
  color: var(--lmde-text-soft);
  font-style: italic;
}

.lmde-legality {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}

.lmde-legality__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--lmde-status-good-fill);
  flex-shrink: 0;
}

.lmde-legality--illegal .lmde-legality__dot {
  background: var(--lmde-status-bad);
}

.lmde-legality--unknown .lmde-legality__dot {
  background: var(--lmde-status-warn);
}

/* A format with no legality data (all-ligamagic-formats): neutral, not "all legal". */
.lmde-legality--unchecked {
  color: var(--lmde-text-soft);
}

.lmde-legality--unchecked .lmde-legality__dot {
  background: var(--lmde-text-soft);
}

.lmde-legality__as-of {
  font-size: 11px;
  color: var(--lmde-text-soft);
  flex-shrink: 0;
}

.lmde-tab__view-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
}

.lmde-tab__view-toggle-label {
  font-size: 13px;
  color: var(--lmde-text-soft);
}

.lmde-tab__view-toggle button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg);
  color: var(--lmde-text);
  padding: 5px 7px;
  cursor: pointer;
}

.lmde-tab__view-toggle button:hover {
  background: var(--lmde-bg-hover);
}

.lmde-tab__view-toggle button[aria-pressed="true"] {
  background: var(--lmde-primary-strong);
  border-color: var(--lmde-primary-strong);
  color: #ffffff;
}

.lmde-tab__grouping {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--lmde-text-soft);
}

.lmde-tab__grouping select {
  font-family: var(--lmde-font-body);
  font-size: 13px;
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg);
  color: var(--lmde-text);
  padding: 4px 8px;
}

/* ---------- Toolbar: filter and view controls (scrolls away) ---------- */

.lmde-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 24px;
}

.lmde-toolbar__filter {
  flex: 0 1 320px;
  min-width: 200px;
  box-sizing: border-box;
  font: inherit;
  font-size: 14px;
  padding: 6px 10px;
  color: var(--lmde-text);
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
}

/* The filter on the left; view, grouping, sort and language on the right. */
.lmde-toolbar__filter + * {
  margin-left: auto;
}

.lmde-toolbar__filter::placeholder {
  color: var(--lmde-text-soft);
}

/* Deck bar and toolbar controls share one height, so the two text fields
   don't stand taller than the buttons beside them. */
.lmde-deckbar .lmde-search__input,
.lmde-deckbar .lmde-tab__save,
.lmde-toolbar__filter,
.lmde-toolbar select,
.lmde-toolbar .lmde-tab__view-toggle button,
.lmde-toolbar .lmde-tab__resync-sort {
  box-sizing: border-box;
  height: var(--lmde-control-height);
  padding-top: 0;
  padding-bottom: 0;
}

.lmde-deckbar .lmde-search__input,
.lmde-toolbar__filter {
  font-size: 13px;
}

.lmde-toolbar .lmde-tab__view-toggle button {
  width: var(--lmde-control-height);
  display: inline-flex;
  align-items: center;
  justify-content: center;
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

@media (max-width: 900px) {
  .lmde-tab__main-row {
    grid-template-columns: minmax(0, 1fr);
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
  Save error panel (save-without-leaving-deck Decision 4): under the deck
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
`;var sh=P(z(),1),lh=document.createElement("style");lh.textContent=oh;document.head.appendChild(lh);var ah=document.getElementById("root");ah&&(0,ih.createRoot)(ah).render((0,sh.jsx)(rh,{}));})();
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
