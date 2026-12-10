"use strict";(()=>{var Nh=Object.create;var Ld=Object.defineProperty;var zh=Object.getOwnPropertyDescriptor;var Rh=Object.getOwnPropertyNames;var Mh=Object.getPrototypeOf,Th=Object.prototype.hasOwnProperty;var Bt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var Ah=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Rh(t))!Th.call(e,o)&&o!==n&&Ld(e,o,{get:()=>t[o],enumerable:!(r=zh(t,o))||r.enumerable});return e};var P=(e,t,n)=>(n=e!=null?Nh(Mh(e)):{},Ah(t||!e||!e.__esModule?Ld(n,"default",{value:e,enumerable:!0}):n,e));var Bd=Bt(z=>{"use strict";var uo=Symbol.for("react.element"),Uh=Symbol.for("react.portal"),Oh=Symbol.for("react.fragment"),jh=Symbol.for("react.strict_mode"),Bh=Symbol.for("react.profiler"),Fh=Symbol.for("react.provider"),qh=Symbol.for("react.context"),Gh=Symbol.for("react.forward_ref"),Vh=Symbol.for("react.suspense"),$h=Symbol.for("react.memo"),Wh=Symbol.for("react.lazy"),Ed=Symbol.iterator;function Hh(e){return e===null||typeof e!="object"?null:(e=Ed&&e[Ed]||e["@@iterator"],typeof e=="function"?e:null)}var zd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Rd=Object.assign,Md={};function mr(e,t,n){this.props=e,this.context=t,this.refs=Md,this.updater=n||zd}mr.prototype.isReactComponent={};mr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};mr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Td(){}Td.prototype=mr.prototype;function El(e,t,n){this.props=e,this.context=t,this.refs=Md,this.updater=n||zd}var Pl=El.prototype=new Td;Pl.constructor=El;Rd(Pl,mr.prototype);Pl.isPureReactComponent=!0;var Pd=Array.isArray,Ad=Object.prototype.hasOwnProperty,Nl={current:null},Ud={key:!0,ref:!0,__self:!0,__source:!0};function Od(e,t,n){var r,o={},a=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(a=""+t.key),t)Ad.call(t,r)&&!Ud.hasOwnProperty(r)&&(o[r]=t[r]);var l=arguments.length-2;if(l===1)o.children=n;else if(1<l){for(var s=Array(l),c=0;c<l;c++)s[c]=arguments[c+2];o.children=s}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)o[r]===void 0&&(o[r]=l[r]);return{$$typeof:uo,type:e,key:a,ref:i,props:o,_owner:Nl.current}}function Zh(e,t){return{$$typeof:uo,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function zl(e){return typeof e=="object"&&e!==null&&e.$$typeof===uo}function Qh(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Nd=/\/+/g;function Ll(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Qh(""+e.key):t.toString(36)}function _a(e,t,n,r,o){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(a){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case uo:case Uh:i=!0}}if(i)return i=e,o=o(i),e=r===""?"."+Ll(i,0):r,Pd(o)?(n="",e!=null&&(n=e.replace(Nd,"$&/")+"/"),_a(o,t,n,"",function(c){return c})):o!=null&&(zl(o)&&(o=Zh(o,n+(!o.key||i&&i.key===o.key?"":(""+o.key).replace(Nd,"$&/")+"/")+e)),t.push(o)),1;if(i=0,r=r===""?".":r+":",Pd(e))for(var l=0;l<e.length;l++){a=e[l];var s=r+Ll(a,l);i+=_a(a,t,n,s,o)}else if(s=Hh(e),typeof s=="function")for(e=s.call(e),l=0;!(a=e.next()).done;)a=a.value,s=r+Ll(a,l++),i+=_a(a,t,n,s,o);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function Ca(e,t,n){if(e==null)return e;var r=[],o=0;return _a(e,r,"","",function(a){return t.call(n,a,o++)}),r}function Kh(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ne={current:null},Sa={transition:null},Yh={ReactCurrentDispatcher:Ne,ReactCurrentBatchConfig:Sa,ReactCurrentOwner:Nl};function jd(){throw Error("act(...) is not supported in production builds of React.")}z.Children={map:Ca,forEach:function(e,t,n){Ca(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Ca(e,function(){t++}),t},toArray:function(e){return Ca(e,function(t){return t})||[]},only:function(e){if(!zl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};z.Component=mr;z.Fragment=Oh;z.Profiler=Bh;z.PureComponent=El;z.StrictMode=jh;z.Suspense=Vh;z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Yh;z.act=jd;z.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Rd({},e.props),o=e.key,a=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,i=Nl.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(s in t)Ad.call(t,s)&&!Ud.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&l!==void 0?l[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){l=Array(s);for(var c=0;c<s;c++)l[c]=arguments[c+2];r.children=l}return{$$typeof:uo,type:e.type,key:o,ref:a,props:r,_owner:i}};z.createContext=function(e){return e={$$typeof:qh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Fh,_context:e},e.Consumer=e};z.createElement=Od;z.createFactory=function(e){var t=Od.bind(null,e);return t.type=e,t};z.createRef=function(){return{current:null}};z.forwardRef=function(e){return{$$typeof:Gh,render:e}};z.isValidElement=zl;z.lazy=function(e){return{$$typeof:Wh,_payload:{_status:-1,_result:e},_init:Kh}};z.memo=function(e,t){return{$$typeof:$h,type:e,compare:t===void 0?null:t}};z.startTransition=function(e){var t=Sa.transition;Sa.transition={};try{e()}finally{Sa.transition=t}};z.unstable_act=jd;z.useCallback=function(e,t){return Ne.current.useCallback(e,t)};z.useContext=function(e){return Ne.current.useContext(e)};z.useDebugValue=function(){};z.useDeferredValue=function(e){return Ne.current.useDeferredValue(e)};z.useEffect=function(e,t){return Ne.current.useEffect(e,t)};z.useId=function(){return Ne.current.useId()};z.useImperativeHandle=function(e,t,n){return Ne.current.useImperativeHandle(e,t,n)};z.useInsertionEffect=function(e,t){return Ne.current.useInsertionEffect(e,t)};z.useLayoutEffect=function(e,t){return Ne.current.useLayoutEffect(e,t)};z.useMemo=function(e,t){return Ne.current.useMemo(e,t)};z.useReducer=function(e,t,n){return Ne.current.useReducer(e,t,n)};z.useRef=function(e){return Ne.current.useRef(e)};z.useState=function(e){return Ne.current.useState(e)};z.useSyncExternalStore=function(e,t,n){return Ne.current.useSyncExternalStore(e,t,n)};z.useTransition=function(){return Ne.current.useTransition()};z.version="18.3.1"});var te=Bt((ex,Fd)=>{"use strict";Fd.exports=Bd()});var Yd=Bt(F=>{"use strict";function Al(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,o=e[r];if(0<Ia(o,t))e[r]=t,e[n]=o,n=r;else break e}}function pt(e){return e.length===0?null:e[0]}function La(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,o=e.length,a=o>>>1;r<a;){var i=2*(r+1)-1,l=e[i],s=i+1,c=e[s];if(0>Ia(l,n))s<o&&0>Ia(c,l)?(e[r]=c,e[s]=n,r=s):(e[r]=l,e[i]=n,r=i);else if(s<o&&0>Ia(c,n))e[r]=c,e[s]=n,r=s;else break e}}return t}function Ia(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(qd=performance,F.unstable_now=function(){return qd.now()}):(Rl=Date,Gd=Rl.now(),F.unstable_now=function(){return Rl.now()-Gd});var qd,Rl,Gd,Lt=[],ln=[],Xh=1,rt=null,Se=3,Ea=!1,zn=!1,fo=!1,Wd=typeof setTimeout=="function"?setTimeout:null,Hd=typeof clearTimeout=="function"?clearTimeout:null,Vd=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Ul(e){for(var t=pt(ln);t!==null;){if(t.callback===null)La(ln);else if(t.startTime<=e)La(ln),t.sortIndex=t.expirationTime,Al(Lt,t);else break;t=pt(ln)}}function Ol(e){if(fo=!1,Ul(e),!zn)if(pt(Lt)!==null)zn=!0,Bl(jl);else{var t=pt(ln);t!==null&&Fl(Ol,t.startTime-e)}}function jl(e,t){zn=!1,fo&&(fo=!1,Hd(po),po=-1),Ea=!0;var n=Se;try{for(Ul(t),rt=pt(Lt);rt!==null&&(!(rt.expirationTime>t)||e&&!Kd());){var r=rt.callback;if(typeof r=="function"){rt.callback=null,Se=rt.priorityLevel;var o=r(rt.expirationTime<=t);t=F.unstable_now(),typeof o=="function"?rt.callback=o:rt===pt(Lt)&&La(Lt),Ul(t)}else La(Lt);rt=pt(Lt)}if(rt!==null)var a=!0;else{var i=pt(ln);i!==null&&Fl(Ol,i.startTime-t),a=!1}return a}finally{rt=null,Se=n,Ea=!1}}var Pa=!1,Da=null,po=-1,Zd=5,Qd=-1;function Kd(){return!(F.unstable_now()-Qd<Zd)}function Ml(){if(Da!==null){var e=F.unstable_now();Qd=e;var t=!0;try{t=Da(!0,e)}finally{t?mo():(Pa=!1,Da=null)}}else Pa=!1}var mo;typeof Vd=="function"?mo=function(){Vd(Ml)}:typeof MessageChannel<"u"?(Tl=new MessageChannel,$d=Tl.port2,Tl.port1.onmessage=Ml,mo=function(){$d.postMessage(null)}):mo=function(){Wd(Ml,0)};var Tl,$d;function Bl(e){Da=e,Pa||(Pa=!0,mo())}function Fl(e,t){po=Wd(function(){e(F.unstable_now())},t)}F.unstable_IdlePriority=5;F.unstable_ImmediatePriority=1;F.unstable_LowPriority=4;F.unstable_NormalPriority=3;F.unstable_Profiling=null;F.unstable_UserBlockingPriority=2;F.unstable_cancelCallback=function(e){e.callback=null};F.unstable_continueExecution=function(){zn||Ea||(zn=!0,Bl(jl))};F.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Zd=0<e?Math.floor(1e3/e):5};F.unstable_getCurrentPriorityLevel=function(){return Se};F.unstable_getFirstCallbackNode=function(){return pt(Lt)};F.unstable_next=function(e){switch(Se){case 1:case 2:case 3:var t=3;break;default:t=Se}var n=Se;Se=t;try{return e()}finally{Se=n}};F.unstable_pauseExecution=function(){};F.unstable_requestPaint=function(){};F.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Se;Se=e;try{return t()}finally{Se=n}};F.unstable_scheduleCallback=function(e,t,n){var r=F.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=n+o,e={id:Xh++,callback:t,priorityLevel:e,startTime:n,expirationTime:o,sortIndex:-1},n>r?(e.sortIndex=n,Al(ln,e),pt(Lt)===null&&e===pt(ln)&&(fo?(Hd(po),po=-1):fo=!0,Fl(Ol,n-r))):(e.sortIndex=o,Al(Lt,e),zn||Ea||(zn=!0,Bl(jl))),e};F.unstable_shouldYield=Kd;F.unstable_wrapCallback=function(e){var t=Se;return function(){var n=Se;Se=t;try{return e.apply(this,arguments)}finally{Se=n}}}});var Jd=Bt((nx,Xd)=>{"use strict";Xd.exports=Yd()});var op=Bt(Ke=>{"use strict";var Jh=te(),Ze=Jd();function _(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var im=new Set,Ao={};function $n(e,t){Rr(e,t),Rr(e+"Capture",t)}function Rr(e,t){for(Ao[e]=t,e=0;e<t.length;e++)im.add(t[e])}var Wt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ds=Object.prototype.hasOwnProperty,ey=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,eu={},tu={};function ty(e){return ds.call(tu,e)?!0:ds.call(eu,e)?!1:ey.test(e)?tu[e]=!0:(eu[e]=!0,!1)}function ny(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function ry(e,t,n,r){if(t===null||typeof t>"u"||ny(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Me(e,t,n,r,o,a,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=i}var we={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){we[e]=new Me(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];we[t]=new Me(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){we[e]=new Me(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){we[e]=new Me(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){we[e]=new Me(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){we[e]=new Me(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){we[e]=new Me(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){we[e]=new Me(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){we[e]=new Me(e,5,!1,e.toLowerCase(),null,!1,!1)});var nc=/[\-:]([a-z])/g;function rc(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(nc,rc);we[t]=new Me(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(nc,rc);we[t]=new Me(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(nc,rc);we[t]=new Me(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){we[e]=new Me(e,1,!1,e.toLowerCase(),null,!1,!1)});we.xlinkHref=new Me("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){we[e]=new Me(e,1,!1,e.toLowerCase(),null,!0,!0)});function oc(e,t,n,r){var o=we.hasOwnProperty(t)?we[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(ry(t,n,o,r)&&(n=null),r||o===null?ty(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Kt=Jh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Na=Symbol.for("react.element"),gr=Symbol.for("react.portal"),hr=Symbol.for("react.fragment"),ac=Symbol.for("react.strict_mode"),us=Symbol.for("react.profiler"),lm=Symbol.for("react.provider"),sm=Symbol.for("react.context"),ic=Symbol.for("react.forward_ref"),ms=Symbol.for("react.suspense"),fs=Symbol.for("react.suspense_list"),lc=Symbol.for("react.memo"),cn=Symbol.for("react.lazy"),cm=Symbol.for("react.offscreen"),nu=Symbol.iterator;function go(e){return e===null||typeof e!="object"?null:(e=nu&&e[nu]||e["@@iterator"],typeof e=="function"?e:null)}var Q=Object.assign,ql;function Co(e){if(ql===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);ql=t&&t[1]||""}return`
`+ql+e}var Gl=!1;function Vl(e,t){if(!e||Gl)return"";Gl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var o=c.stack.split(`
`),a=r.stack.split(`
`),i=o.length-1,l=a.length-1;1<=i&&0<=l&&o[i]!==a[l];)l--;for(;1<=i&&0<=l;i--,l--)if(o[i]!==a[l]){if(i!==1||l!==1)do if(i--,l--,0>l||o[i]!==a[l]){var s=`
`+o[i].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=i&&0<=l);break}}}finally{Gl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Co(e):""}function oy(e){switch(e.tag){case 5:return Co(e.type);case 16:return Co("Lazy");case 13:return Co("Suspense");case 19:return Co("SuspenseList");case 0:case 2:case 15:return e=Vl(e.type,!1),e;case 11:return e=Vl(e.type.render,!1),e;case 1:return e=Vl(e.type,!0),e;default:return""}}function ps(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case hr:return"Fragment";case gr:return"Portal";case us:return"Profiler";case ac:return"StrictMode";case ms:return"Suspense";case fs:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case sm:return(e.displayName||"Context")+".Consumer";case lm:return(e._context.displayName||"Context")+".Provider";case ic:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case lc:return t=e.displayName||null,t!==null?t:ps(e.type)||"Memo";case cn:t=e._payload,e=e._init;try{return ps(e(t))}catch{}}return null}function ay(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ps(t);case 8:return t===ac?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Cn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function dm(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function iy(e){var t=dm(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){r=""+i,a.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function za(e){e._valueTracker||(e._valueTracker=iy(e))}function um(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=dm(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function ii(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function gs(e,t){var n=t.checked;return Q({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function ru(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Cn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function mm(e,t){t=t.checked,t!=null&&oc(e,"checked",t,!1)}function hs(e,t){mm(e,t);var n=Cn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ys(e,t.type,n):t.hasOwnProperty("defaultValue")&&ys(e,t.type,Cn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ou(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ys(e,t,n){(t!=="number"||ii(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var _o=Array.isArray;function Dr(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Cn(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function vs(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(_(91));return Q({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function au(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(_(92));if(_o(n)){if(1<n.length)throw Error(_(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Cn(n)}}function fm(e,t){var n=Cn(t.value),r=Cn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function iu(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function pm(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function bs(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?pm(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ra,gm=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ra=Ra||document.createElement("div"),Ra.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ra.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Uo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Do={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ly=["Webkit","ms","Moz","O"];Object.keys(Do).forEach(function(e){ly.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Do[t]=Do[e]})});function hm(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Do.hasOwnProperty(e)&&Do[e]?(""+t).trim():t+"px"}function ym(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=hm(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var sy=Q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function xs(e,t){if(t){if(sy[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(_(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(_(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(_(61))}if(t.style!=null&&typeof t.style!="object")throw Error(_(62))}}function ws(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ks=null;function sc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Cs=null,Lr=null,Er=null;function lu(e){if(e=ta(e)){if(typeof Cs!="function")throw Error(_(280));var t=e.stateNode;t&&(t=Mi(t),Cs(e.stateNode,e.type,t))}}function vm(e){Lr?Er?Er.push(e):Er=[e]:Lr=e}function bm(){if(Lr){var e=Lr,t=Er;if(Er=Lr=null,lu(e),t)for(e=0;e<t.length;e++)lu(t[e])}}function xm(e,t){return e(t)}function wm(){}var $l=!1;function km(e,t,n){if($l)return e(t,n);$l=!0;try{return xm(e,t,n)}finally{$l=!1,(Lr!==null||Er!==null)&&(wm(),bm())}}function Oo(e,t){var n=e.stateNode;if(n===null)return null;var r=Mi(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(_(231,t,typeof n));return n}var _s=!1;if(Wt)try{fr={},Object.defineProperty(fr,"passive",{get:function(){_s=!0}}),window.addEventListener("test",fr,fr),window.removeEventListener("test",fr,fr)}catch{_s=!1}var fr;function cy(e,t,n,r,o,a,i,l,s){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(m){this.onError(m)}}var Lo=!1,li=null,si=!1,Ss=null,dy={onError:function(e){Lo=!0,li=e}};function uy(e,t,n,r,o,a,i,l,s){Lo=!1,li=null,cy.apply(dy,arguments)}function my(e,t,n,r,o,a,i,l,s){if(uy.apply(this,arguments),Lo){if(Lo){var c=li;Lo=!1,li=null}else throw Error(_(198));si||(si=!0,Ss=c)}}function Wn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Cm(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function su(e){if(Wn(e)!==e)throw Error(_(188))}function fy(e){var t=e.alternate;if(!t){if(t=Wn(e),t===null)throw Error(_(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var a=o.alternate;if(a===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===a.child){for(a=o.child;a;){if(a===n)return su(o),e;if(a===r)return su(o),t;a=a.sibling}throw Error(_(188))}if(n.return!==r.return)n=o,r=a;else{for(var i=!1,l=o.child;l;){if(l===n){i=!0,n=o,r=a;break}if(l===r){i=!0,r=o,n=a;break}l=l.sibling}if(!i){for(l=a.child;l;){if(l===n){i=!0,n=a,r=o;break}if(l===r){i=!0,r=a,n=o;break}l=l.sibling}if(!i)throw Error(_(189))}}if(n.alternate!==r)throw Error(_(190))}if(n.tag!==3)throw Error(_(188));return n.stateNode.current===n?e:t}function _m(e){return e=fy(e),e!==null?Sm(e):null}function Sm(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Sm(e);if(t!==null)return t;e=e.sibling}return null}var Im=Ze.unstable_scheduleCallback,cu=Ze.unstable_cancelCallback,py=Ze.unstable_shouldYield,gy=Ze.unstable_requestPaint,ne=Ze.unstable_now,hy=Ze.unstable_getCurrentPriorityLevel,cc=Ze.unstable_ImmediatePriority,Dm=Ze.unstable_UserBlockingPriority,ci=Ze.unstable_NormalPriority,yy=Ze.unstable_LowPriority,Lm=Ze.unstable_IdlePriority,Pi=null,zt=null;function vy(e){if(zt&&typeof zt.onCommitFiberRoot=="function")try{zt.onCommitFiberRoot(Pi,e,void 0,(e.current.flags&128)===128)}catch{}}var bt=Math.clz32?Math.clz32:wy,by=Math.log,xy=Math.LN2;function wy(e){return e>>>=0,e===0?32:31-(by(e)/xy|0)|0}var Ma=64,Ta=4194304;function So(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function di(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,a=e.pingedLanes,i=n&268435455;if(i!==0){var l=i&~o;l!==0?r=So(l):(a&=i,a!==0&&(r=So(a)))}else i=n&~o,i!==0?r=So(i):a!==0&&(r=So(a));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,a=t&-t,o>=a||o===16&&(a&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-bt(t),o=1<<n,r|=e[n],t&=~o;return r}function ky(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cy(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,a=e.pendingLanes;0<a;){var i=31-bt(a),l=1<<i,s=o[i];s===-1?((l&n)===0||(l&r)!==0)&&(o[i]=ky(l,t)):s<=t&&(e.expiredLanes|=l),a&=~l}}function Is(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Em(){var e=Ma;return Ma<<=1,(Ma&4194240)===0&&(Ma=64),e}function Wl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Jo(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-bt(t),e[t]=n}function _y(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-bt(n),a=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~a}}function dc(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-bt(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var O=0;function Pm(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Nm,uc,zm,Rm,Mm,Ds=!1,Aa=[],gn=null,hn=null,yn=null,jo=new Map,Bo=new Map,un=[],Sy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function du(e,t){switch(e){case"focusin":case"focusout":gn=null;break;case"dragenter":case"dragleave":hn=null;break;case"mouseover":case"mouseout":yn=null;break;case"pointerover":case"pointerout":jo.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bo.delete(t.pointerId)}}function ho(e,t,n,r,o,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[o]},t!==null&&(t=ta(t),t!==null&&uc(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Iy(e,t,n,r,o){switch(t){case"focusin":return gn=ho(gn,e,t,n,r,o),!0;case"dragenter":return hn=ho(hn,e,t,n,r,o),!0;case"mouseover":return yn=ho(yn,e,t,n,r,o),!0;case"pointerover":var a=o.pointerId;return jo.set(a,ho(jo.get(a)||null,e,t,n,r,o)),!0;case"gotpointercapture":return a=o.pointerId,Bo.set(a,ho(Bo.get(a)||null,e,t,n,r,o)),!0}return!1}function Tm(e){var t=Tn(e.target);if(t!==null){var n=Wn(t);if(n!==null){if(t=n.tag,t===13){if(t=Cm(n),t!==null){e.blockedOn=t,Mm(e.priority,function(){zm(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ka(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ls(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ks=r,n.target.dispatchEvent(r),ks=null}else return t=ta(n),t!==null&&uc(t),e.blockedOn=n,!1;t.shift()}return!0}function uu(e,t,n){Ka(e)&&n.delete(t)}function Dy(){Ds=!1,gn!==null&&Ka(gn)&&(gn=null),hn!==null&&Ka(hn)&&(hn=null),yn!==null&&Ka(yn)&&(yn=null),jo.forEach(uu),Bo.forEach(uu)}function yo(e,t){e.blockedOn===t&&(e.blockedOn=null,Ds||(Ds=!0,Ze.unstable_scheduleCallback(Ze.unstable_NormalPriority,Dy)))}function Fo(e){function t(o){return yo(o,e)}if(0<Aa.length){yo(Aa[0],e);for(var n=1;n<Aa.length;n++){var r=Aa[n];r.blockedOn===e&&(r.blockedOn=null)}}for(gn!==null&&yo(gn,e),hn!==null&&yo(hn,e),yn!==null&&yo(yn,e),jo.forEach(t),Bo.forEach(t),n=0;n<un.length;n++)r=un[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<un.length&&(n=un[0],n.blockedOn===null);)Tm(n),n.blockedOn===null&&un.shift()}var Pr=Kt.ReactCurrentBatchConfig,ui=!0;function Ly(e,t,n,r){var o=O,a=Pr.transition;Pr.transition=null;try{O=1,mc(e,t,n,r)}finally{O=o,Pr.transition=a}}function Ey(e,t,n,r){var o=O,a=Pr.transition;Pr.transition=null;try{O=4,mc(e,t,n,r)}finally{O=o,Pr.transition=a}}function mc(e,t,n,r){if(ui){var o=Ls(e,t,n,r);if(o===null)Jl(e,t,r,mi,n),du(e,r);else if(Iy(o,e,t,n,r))r.stopPropagation();else if(du(e,r),t&4&&-1<Sy.indexOf(e)){for(;o!==null;){var a=ta(o);if(a!==null&&Nm(a),a=Ls(e,t,n,r),a===null&&Jl(e,t,r,mi,n),a===o)break;o=a}o!==null&&r.stopPropagation()}else Jl(e,t,r,null,n)}}var mi=null;function Ls(e,t,n,r){if(mi=null,e=sc(r),e=Tn(e),e!==null)if(t=Wn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Cm(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return mi=e,null}function Am(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(hy()){case cc:return 1;case Dm:return 4;case ci:case yy:return 16;case Lm:return 536870912;default:return 16}default:return 16}}var fn=null,fc=null,Ya=null;function Um(){if(Ya)return Ya;var e,t=fc,n=t.length,r,o="value"in fn?fn.value:fn.textContent,a=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===o[a-r];r++);return Ya=o.slice(e,1<r?1-r:void 0)}function Xa(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ua(){return!0}function mu(){return!1}function Qe(e){function t(n,r,o,a,i){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=a,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(a):a[l]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Ua:mu,this.isPropagationStopped=mu,this}return Q(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ua)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ua)},persist:function(){},isPersistent:Ua}),t}var Br={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pc=Qe(Br),ea=Q({},Br,{view:0,detail:0}),Py=Qe(ea),Hl,Zl,vo,Ni=Q({},ea,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==vo&&(vo&&e.type==="mousemove"?(Hl=e.screenX-vo.screenX,Zl=e.screenY-vo.screenY):Zl=Hl=0,vo=e),Hl)},movementY:function(e){return"movementY"in e?e.movementY:Zl}}),fu=Qe(Ni),Ny=Q({},Ni,{dataTransfer:0}),zy=Qe(Ny),Ry=Q({},ea,{relatedTarget:0}),Ql=Qe(Ry),My=Q({},Br,{animationName:0,elapsedTime:0,pseudoElement:0}),Ty=Qe(My),Ay=Q({},Br,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Uy=Qe(Ay),Oy=Q({},Br,{data:0}),pu=Qe(Oy),jy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},By={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Fy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qy(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Fy[e])?!!t[e]:!1}function gc(){return qy}var Gy=Q({},ea,{key:function(e){if(e.key){var t=jy[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Xa(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?By[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gc,charCode:function(e){return e.type==="keypress"?Xa(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Xa(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Vy=Qe(Gy),$y=Q({},Ni,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gu=Qe($y),Wy=Q({},ea,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gc}),Hy=Qe(Wy),Zy=Q({},Br,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qy=Qe(Zy),Ky=Q({},Ni,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Yy=Qe(Ky),Xy=[9,13,27,32],hc=Wt&&"CompositionEvent"in window,Eo=null;Wt&&"documentMode"in document&&(Eo=document.documentMode);var Jy=Wt&&"TextEvent"in window&&!Eo,Om=Wt&&(!hc||Eo&&8<Eo&&11>=Eo),hu=" ",yu=!1;function jm(e,t){switch(e){case"keyup":return Xy.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var yr=!1;function e0(e,t){switch(e){case"compositionend":return Bm(t);case"keypress":return t.which!==32?null:(yu=!0,hu);case"textInput":return e=t.data,e===hu&&yu?null:e;default:return null}}function t0(e,t){if(yr)return e==="compositionend"||!hc&&jm(e,t)?(e=Um(),Ya=fc=fn=null,yr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Om&&t.locale!=="ko"?null:t.data;default:return null}}var n0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!n0[e.type]:t==="textarea"}function Fm(e,t,n,r){vm(r),t=fi(t,"onChange"),0<t.length&&(n=new pc("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Po=null,qo=null;function r0(e){Xm(e,0)}function zi(e){var t=xr(e);if(um(t))return e}function o0(e,t){if(e==="change")return t}var qm=!1;Wt&&(Wt?(ja="oninput"in document,ja||(Kl=document.createElement("div"),Kl.setAttribute("oninput","return;"),ja=typeof Kl.oninput=="function"),Oa=ja):Oa=!1,qm=Oa&&(!document.documentMode||9<document.documentMode));var Oa,ja,Kl;function bu(){Po&&(Po.detachEvent("onpropertychange",Gm),qo=Po=null)}function Gm(e){if(e.propertyName==="value"&&zi(qo)){var t=[];Fm(t,qo,e,sc(e)),km(r0,t)}}function a0(e,t,n){e==="focusin"?(bu(),Po=t,qo=n,Po.attachEvent("onpropertychange",Gm)):e==="focusout"&&bu()}function i0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return zi(qo)}function l0(e,t){if(e==="click")return zi(t)}function s0(e,t){if(e==="input"||e==="change")return zi(t)}function c0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var wt=typeof Object.is=="function"?Object.is:c0;function Go(e,t){if(wt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!ds.call(t,o)||!wt(e[o],t[o]))return!1}return!0}function xu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function wu(e,t){var n=xu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=xu(n)}}function Vm(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Vm(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function $m(){for(var e=window,t=ii();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ii(e.document)}return t}function yc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function d0(e){var t=$m(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Vm(n.ownerDocument.documentElement,n)){if(r!==null&&yc(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,a=Math.min(r.start,o);r=r.end===void 0?a:Math.min(r.end,o),!e.extend&&a>r&&(o=r,r=a,a=o),o=wu(n,a);var i=wu(n,r);o&&i&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var u0=Wt&&"documentMode"in document&&11>=document.documentMode,vr=null,Es=null,No=null,Ps=!1;function ku(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ps||vr==null||vr!==ii(r)||(r=vr,"selectionStart"in r&&yc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),No&&Go(No,r)||(No=r,r=fi(Es,"onSelect"),0<r.length&&(t=new pc("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=vr)))}function Ba(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var br={animationend:Ba("Animation","AnimationEnd"),animationiteration:Ba("Animation","AnimationIteration"),animationstart:Ba("Animation","AnimationStart"),transitionend:Ba("Transition","TransitionEnd")},Yl={},Wm={};Wt&&(Wm=document.createElement("div").style,"AnimationEvent"in window||(delete br.animationend.animation,delete br.animationiteration.animation,delete br.animationstart.animation),"TransitionEvent"in window||delete br.transitionend.transition);function Ri(e){if(Yl[e])return Yl[e];if(!br[e])return e;var t=br[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Wm)return Yl[e]=t[n];return e}var Hm=Ri("animationend"),Zm=Ri("animationiteration"),Qm=Ri("animationstart"),Km=Ri("transitionend"),Ym=new Map,Cu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Sn(e,t){Ym.set(e,t),$n(t,[e])}for(Fa=0;Fa<Cu.length;Fa++)qa=Cu[Fa],_u=qa.toLowerCase(),Su=qa[0].toUpperCase()+qa.slice(1),Sn(_u,"on"+Su);var qa,_u,Su,Fa;Sn(Hm,"onAnimationEnd");Sn(Zm,"onAnimationIteration");Sn(Qm,"onAnimationStart");Sn("dblclick","onDoubleClick");Sn("focusin","onFocus");Sn("focusout","onBlur");Sn(Km,"onTransitionEnd");Rr("onMouseEnter",["mouseout","mouseover"]);Rr("onMouseLeave",["mouseout","mouseover"]);Rr("onPointerEnter",["pointerout","pointerover"]);Rr("onPointerLeave",["pointerout","pointerover"]);$n("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));$n("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));$n("onBeforeInput",["compositionend","keypress","textInput","paste"]);$n("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));$n("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));$n("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Io="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),m0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Io));function Iu(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,my(r,t,void 0,e),e.currentTarget=null}function Xm(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var i=r.length-1;0<=i;i--){var l=r[i],s=l.instance,c=l.currentTarget;if(l=l.listener,s!==a&&o.isPropagationStopped())break e;Iu(o,l,c),a=s}else for(i=0;i<r.length;i++){if(l=r[i],s=l.instance,c=l.currentTarget,l=l.listener,s!==a&&o.isPropagationStopped())break e;Iu(o,l,c),a=s}}}if(si)throw e=Ss,si=!1,Ss=null,e}function G(e,t){var n=t[Ts];n===void 0&&(n=t[Ts]=new Set);var r=e+"__bubble";n.has(r)||(Jm(t,e,2,!1),n.add(r))}function Xl(e,t,n){var r=0;t&&(r|=4),Jm(n,e,r,t)}var Ga="_reactListening"+Math.random().toString(36).slice(2);function Vo(e){if(!e[Ga]){e[Ga]=!0,im.forEach(function(n){n!=="selectionchange"&&(m0.has(n)||Xl(n,!1,e),Xl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ga]||(t[Ga]=!0,Xl("selectionchange",!1,t))}}function Jm(e,t,n,r){switch(Am(t)){case 1:var o=Ly;break;case 4:o=Ey;break;default:o=mc}n=o.bind(null,t,n,e),o=void 0,!_s||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Jl(e,t,n,r,o){var a=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var l=r.stateNode.containerInfo;if(l===o||l.nodeType===8&&l.parentNode===o)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&(s=i.stateNode.containerInfo,s===o||s.nodeType===8&&s.parentNode===o))return;i=i.return}for(;l!==null;){if(i=Tn(l),i===null)return;if(s=i.tag,s===5||s===6){r=a=i;continue e}l=l.parentNode}}r=r.return}km(function(){var c=a,m=sc(n),u=[];e:{var g=Ym.get(e);if(g!==void 0){var h=pc,x=e;switch(e){case"keypress":if(Xa(n)===0)break e;case"keydown":case"keyup":h=Vy;break;case"focusin":x="focus",h=Ql;break;case"focusout":x="blur",h=Ql;break;case"beforeblur":case"afterblur":h=Ql;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=fu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=zy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Hy;break;case Hm:case Zm:case Qm:h=Ty;break;case Km:h=Qy;break;case"scroll":h=Py;break;case"wheel":h=Yy;break;case"copy":case"cut":case"paste":h=Uy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=gu}var v=(t&4)!==0,I=!v&&e==="scroll",f=v?g!==null?g+"Capture":null:g;v=[];for(var d=c,p;d!==null;){p=d;var y=p.stateNode;if(p.tag===5&&y!==null&&(p=y,f!==null&&(y=Oo(d,f),y!=null&&v.push($o(d,y,p)))),I)break;d=d.return}0<v.length&&(g=new h(g,x,null,n,m),u.push({event:g,listeners:v}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",g&&n!==ks&&(x=n.relatedTarget||n.fromElement)&&(Tn(x)||x[Ht]))break e;if((h||g)&&(g=m.window===m?m:(g=m.ownerDocument)?g.defaultView||g.parentWindow:window,h?(x=n.relatedTarget||n.toElement,h=c,x=x?Tn(x):null,x!==null&&(I=Wn(x),x!==I||x.tag!==5&&x.tag!==6)&&(x=null)):(h=null,x=c),h!==x)){if(v=fu,y="onMouseLeave",f="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(v=gu,y="onPointerLeave",f="onPointerEnter",d="pointer"),I=h==null?g:xr(h),p=x==null?g:xr(x),g=new v(y,d+"leave",h,n,m),g.target=I,g.relatedTarget=p,y=null,Tn(m)===c&&(v=new v(f,d+"enter",x,n,m),v.target=p,v.relatedTarget=I,y=v),I=y,h&&x)t:{for(v=h,f=x,d=0,p=v;p;p=pr(p))d++;for(p=0,y=f;y;y=pr(y))p++;for(;0<d-p;)v=pr(v),d--;for(;0<p-d;)f=pr(f),p--;for(;d--;){if(v===f||f!==null&&v===f.alternate)break t;v=pr(v),f=pr(f)}v=null}else v=null;h!==null&&Du(u,g,h,v,!1),x!==null&&I!==null&&Du(u,I,x,v,!0)}}e:{if(g=c?xr(c):window,h=g.nodeName&&g.nodeName.toLowerCase(),h==="select"||h==="input"&&g.type==="file")var w=o0;else if(vu(g))if(qm)w=s0;else{w=i0;var C=a0}else(h=g.nodeName)&&h.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(w=l0);if(w&&(w=w(e,c))){Fm(u,w,n,m);break e}C&&C(e,g,c),e==="focusout"&&(C=g._wrapperState)&&C.controlled&&g.type==="number"&&ys(g,"number",g.value)}switch(C=c?xr(c):window,e){case"focusin":(vu(C)||C.contentEditable==="true")&&(vr=C,Es=c,No=null);break;case"focusout":No=Es=vr=null;break;case"mousedown":Ps=!0;break;case"contextmenu":case"mouseup":case"dragend":Ps=!1,ku(u,n,m);break;case"selectionchange":if(u0)break;case"keydown":case"keyup":ku(u,n,m)}var k;if(hc)e:{switch(e){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else yr?jm(e,n)&&(S="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(Om&&n.locale!=="ko"&&(yr||S!=="onCompositionStart"?S==="onCompositionEnd"&&yr&&(k=Um()):(fn=m,fc="value"in fn?fn.value:fn.textContent,yr=!0)),C=fi(c,S),0<C.length&&(S=new pu(S,e,null,n,m),u.push({event:S,listeners:C}),k?S.data=k:(k=Bm(n),k!==null&&(S.data=k)))),(k=Jy?e0(e,n):t0(e,n))&&(c=fi(c,"onBeforeInput"),0<c.length&&(m=new pu("onBeforeInput","beforeinput",null,n,m),u.push({event:m,listeners:c}),m.data=k))}Xm(u,t)})}function $o(e,t,n){return{instance:e,listener:t,currentTarget:n}}function fi(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,a=o.stateNode;o.tag===5&&a!==null&&(o=a,a=Oo(e,n),a!=null&&r.unshift($o(e,a,o)),a=Oo(e,t),a!=null&&r.push($o(e,a,o))),e=e.return}return r}function pr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Du(e,t,n,r,o){for(var a=t._reactName,i=[];n!==null&&n!==r;){var l=n,s=l.alternate,c=l.stateNode;if(s!==null&&s===r)break;l.tag===5&&c!==null&&(l=c,o?(s=Oo(n,a),s!=null&&i.unshift($o(n,s,l))):o||(s=Oo(n,a),s!=null&&i.push($o(n,s,l)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var f0=/\r\n?/g,p0=/\u0000|\uFFFD/g;function Lu(e){return(typeof e=="string"?e:""+e).replace(f0,`
`).replace(p0,"")}function Va(e,t,n){if(t=Lu(t),Lu(e)!==t&&n)throw Error(_(425))}function pi(){}var Ns=null,zs=null;function Rs(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ms=typeof setTimeout=="function"?setTimeout:void 0,g0=typeof clearTimeout=="function"?clearTimeout:void 0,Eu=typeof Promise=="function"?Promise:void 0,h0=typeof queueMicrotask=="function"?queueMicrotask:typeof Eu<"u"?function(e){return Eu.resolve(null).then(e).catch(y0)}:Ms;function y0(e){setTimeout(function(){throw e})}function es(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),Fo(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);Fo(t)}function vn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Pu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Fr=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Fr,Wo="__reactProps$"+Fr,Ht="__reactContainer$"+Fr,Ts="__reactEvents$"+Fr,v0="__reactListeners$"+Fr,b0="__reactHandles$"+Fr;function Tn(e){var t=e[Nt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ht]||n[Nt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Pu(e);e!==null;){if(n=e[Nt])return n;e=Pu(e)}return t}e=n,n=e.parentNode}return null}function ta(e){return e=e[Nt]||e[Ht],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function xr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(_(33))}function Mi(e){return e[Wo]||null}var As=[],wr=-1;function In(e){return{current:e}}function V(e){0>wr||(e.current=As[wr],As[wr]=null,wr--)}function q(e,t){wr++,As[wr]=e.current,e.current=t}var _n={},Ee=In(_n),Oe=In(!1),Bn=_n;function Mr(e,t){var n=e.type.contextTypes;if(!n)return _n;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},a;for(a in n)o[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function je(e){return e=e.childContextTypes,e!=null}function gi(){V(Oe),V(Ee)}function Nu(e,t,n){if(Ee.current!==_n)throw Error(_(168));q(Ee,t),q(Oe,n)}function ef(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(_(108,ay(e)||"Unknown",o));return Q({},n,r)}function hi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||_n,Bn=Ee.current,q(Ee,e),q(Oe,Oe.current),!0}function zu(e,t,n){var r=e.stateNode;if(!r)throw Error(_(169));n?(e=ef(e,t,Bn),r.__reactInternalMemoizedMergedChildContext=e,V(Oe),V(Ee),q(Ee,e)):V(Oe),q(Oe,n)}var qt=null,Ti=!1,ts=!1;function tf(e){qt===null?qt=[e]:qt.push(e)}function x0(e){Ti=!0,tf(e)}function Dn(){if(!ts&&qt!==null){ts=!0;var e=0,t=O;try{var n=qt;for(O=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}qt=null,Ti=!1}catch(o){throw qt!==null&&(qt=qt.slice(e+1)),Im(cc,Dn),o}finally{O=t,ts=!1}}return null}var kr=[],Cr=0,yi=null,vi=0,ot=[],at=0,Fn=null,Gt=1,Vt="";function Rn(e,t){kr[Cr++]=vi,kr[Cr++]=yi,yi=e,vi=t}function nf(e,t,n){ot[at++]=Gt,ot[at++]=Vt,ot[at++]=Fn,Fn=e;var r=Gt;e=Vt;var o=32-bt(r)-1;r&=~(1<<o),n+=1;var a=32-bt(t)+o;if(30<a){var i=o-o%5;a=(r&(1<<i)-1).toString(32),r>>=i,o-=i,Gt=1<<32-bt(t)+o|n<<o|r,Vt=a+e}else Gt=1<<a|n<<o|r,Vt=e}function vc(e){e.return!==null&&(Rn(e,1),nf(e,1,0))}function bc(e){for(;e===yi;)yi=kr[--Cr],kr[Cr]=null,vi=kr[--Cr],kr[Cr]=null;for(;e===Fn;)Fn=ot[--at],ot[at]=null,Vt=ot[--at],ot[at]=null,Gt=ot[--at],ot[at]=null}var He=null,We=null,W=!1,vt=null;function rf(e,t){var n=it(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Ru(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,He=e,We=vn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,He=e,We=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Fn!==null?{id:Gt,overflow:Vt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=it(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,He=e,We=null,!0):!1;default:return!1}}function Us(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Os(e){if(W){var t=We;if(t){var n=t;if(!Ru(e,t)){if(Us(e))throw Error(_(418));t=vn(n.nextSibling);var r=He;t&&Ru(e,t)?rf(r,n):(e.flags=e.flags&-4097|2,W=!1,He=e)}}else{if(Us(e))throw Error(_(418));e.flags=e.flags&-4097|2,W=!1,He=e}}}function Mu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;He=e}function $a(e){if(e!==He)return!1;if(!W)return Mu(e),W=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Rs(e.type,e.memoizedProps)),t&&(t=We)){if(Us(e))throw of(),Error(_(418));for(;t;)rf(e,t),t=vn(t.nextSibling)}if(Mu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){We=vn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}We=null}}else We=He?vn(e.stateNode.nextSibling):null;return!0}function of(){for(var e=We;e;)e=vn(e.nextSibling)}function Tr(){We=He=null,W=!1}function xc(e){vt===null?vt=[e]:vt.push(e)}var w0=Kt.ReactCurrentBatchConfig;function bo(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(_(309));var r=n.stateNode}if(!r)throw Error(_(147,e));var o=r,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(i){var l=o.refs;i===null?delete l[a]:l[a]=i},t._stringRef=a,t)}if(typeof e!="string")throw Error(_(284));if(!n._owner)throw Error(_(290,e))}return e}function Wa(e,t){throw e=Object.prototype.toString.call(t),Error(_(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Tu(e){var t=e._init;return t(e._payload)}function af(e){function t(f,d){if(e){var p=f.deletions;p===null?(f.deletions=[d],f.flags|=16):p.push(d)}}function n(f,d){if(!e)return null;for(;d!==null;)t(f,d),d=d.sibling;return null}function r(f,d){for(f=new Map;d!==null;)d.key!==null?f.set(d.key,d):f.set(d.index,d),d=d.sibling;return f}function o(f,d){return f=kn(f,d),f.index=0,f.sibling=null,f}function a(f,d,p){return f.index=p,e?(p=f.alternate,p!==null?(p=p.index,p<d?(f.flags|=2,d):p):(f.flags|=2,d)):(f.flags|=1048576,d)}function i(f){return e&&f.alternate===null&&(f.flags|=2),f}function l(f,d,p,y){return d===null||d.tag!==6?(d=ss(p,f.mode,y),d.return=f,d):(d=o(d,p),d.return=f,d)}function s(f,d,p,y){var w=p.type;return w===hr?m(f,d,p.props.children,y,p.key):d!==null&&(d.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===cn&&Tu(w)===d.type)?(y=o(d,p.props),y.ref=bo(f,d,p),y.return=f,y):(y=ai(p.type,p.key,p.props,null,f.mode,y),y.ref=bo(f,d,p),y.return=f,y)}function c(f,d,p,y){return d===null||d.tag!==4||d.stateNode.containerInfo!==p.containerInfo||d.stateNode.implementation!==p.implementation?(d=cs(p,f.mode,y),d.return=f,d):(d=o(d,p.children||[]),d.return=f,d)}function m(f,d,p,y,w){return d===null||d.tag!==7?(d=jn(p,f.mode,y,w),d.return=f,d):(d=o(d,p),d.return=f,d)}function u(f,d,p){if(typeof d=="string"&&d!==""||typeof d=="number")return d=ss(""+d,f.mode,p),d.return=f,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Na:return p=ai(d.type,d.key,d.props,null,f.mode,p),p.ref=bo(f,null,d),p.return=f,p;case gr:return d=cs(d,f.mode,p),d.return=f,d;case cn:var y=d._init;return u(f,y(d._payload),p)}if(_o(d)||go(d))return d=jn(d,f.mode,p,null),d.return=f,d;Wa(f,d)}return null}function g(f,d,p,y){var w=d!==null?d.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return w!==null?null:l(f,d,""+p,y);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Na:return p.key===w?s(f,d,p,y):null;case gr:return p.key===w?c(f,d,p,y):null;case cn:return w=p._init,g(f,d,w(p._payload),y)}if(_o(p)||go(p))return w!==null?null:m(f,d,p,y,null);Wa(f,p)}return null}function h(f,d,p,y,w){if(typeof y=="string"&&y!==""||typeof y=="number")return f=f.get(p)||null,l(d,f,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Na:return f=f.get(y.key===null?p:y.key)||null,s(d,f,y,w);case gr:return f=f.get(y.key===null?p:y.key)||null,c(d,f,y,w);case cn:var C=y._init;return h(f,d,p,C(y._payload),w)}if(_o(y)||go(y))return f=f.get(p)||null,m(d,f,y,w,null);Wa(d,y)}return null}function x(f,d,p,y){for(var w=null,C=null,k=d,S=d=0,E=null;k!==null&&S<p.length;S++){k.index>S?(E=k,k=null):E=k.sibling;var D=g(f,k,p[S],y);if(D===null){k===null&&(k=E);break}e&&k&&D.alternate===null&&t(f,k),d=a(D,d,S),C===null?w=D:C.sibling=D,C=D,k=E}if(S===p.length)return n(f,k),W&&Rn(f,S),w;if(k===null){for(;S<p.length;S++)k=u(f,p[S],y),k!==null&&(d=a(k,d,S),C===null?w=k:C.sibling=k,C=k);return W&&Rn(f,S),w}for(k=r(f,k);S<p.length;S++)E=h(k,f,S,p[S],y),E!==null&&(e&&E.alternate!==null&&k.delete(E.key===null?S:E.key),d=a(E,d,S),C===null?w=E:C.sibling=E,C=E);return e&&k.forEach(function(N){return t(f,N)}),W&&Rn(f,S),w}function v(f,d,p,y){var w=go(p);if(typeof w!="function")throw Error(_(150));if(p=w.call(p),p==null)throw Error(_(151));for(var C=w=null,k=d,S=d=0,E=null,D=p.next();k!==null&&!D.done;S++,D=p.next()){k.index>S?(E=k,k=null):E=k.sibling;var N=g(f,k,D.value,y);if(N===null){k===null&&(k=E);break}e&&k&&N.alternate===null&&t(f,k),d=a(N,d,S),C===null?w=N:C.sibling=N,C=N,k=E}if(D.done)return n(f,k),W&&Rn(f,S),w;if(k===null){for(;!D.done;S++,D=p.next())D=u(f,D.value,y),D!==null&&(d=a(D,d,S),C===null?w=D:C.sibling=D,C=D);return W&&Rn(f,S),w}for(k=r(f,k);!D.done;S++,D=p.next())D=h(k,f,S,D.value,y),D!==null&&(e&&D.alternate!==null&&k.delete(D.key===null?S:D.key),d=a(D,d,S),C===null?w=D:C.sibling=D,C=D);return e&&k.forEach(function(ue){return t(f,ue)}),W&&Rn(f,S),w}function I(f,d,p,y){if(typeof p=="object"&&p!==null&&p.type===hr&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case Na:e:{for(var w=p.key,C=d;C!==null;){if(C.key===w){if(w=p.type,w===hr){if(C.tag===7){n(f,C.sibling),d=o(C,p.props.children),d.return=f,f=d;break e}}else if(C.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===cn&&Tu(w)===C.type){n(f,C.sibling),d=o(C,p.props),d.ref=bo(f,C,p),d.return=f,f=d;break e}n(f,C);break}else t(f,C);C=C.sibling}p.type===hr?(d=jn(p.props.children,f.mode,y,p.key),d.return=f,f=d):(y=ai(p.type,p.key,p.props,null,f.mode,y),y.ref=bo(f,d,p),y.return=f,f=y)}return i(f);case gr:e:{for(C=p.key;d!==null;){if(d.key===C)if(d.tag===4&&d.stateNode.containerInfo===p.containerInfo&&d.stateNode.implementation===p.implementation){n(f,d.sibling),d=o(d,p.children||[]),d.return=f,f=d;break e}else{n(f,d);break}else t(f,d);d=d.sibling}d=cs(p,f.mode,y),d.return=f,f=d}return i(f);case cn:return C=p._init,I(f,d,C(p._payload),y)}if(_o(p))return x(f,d,p,y);if(go(p))return v(f,d,p,y);Wa(f,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,d!==null&&d.tag===6?(n(f,d.sibling),d=o(d,p),d.return=f,f=d):(n(f,d),d=ss(p,f.mode,y),d.return=f,f=d),i(f)):n(f,d)}return I}var Ar=af(!0),lf=af(!1),bi=In(null),xi=null,_r=null,wc=null;function kc(){wc=_r=xi=null}function Cc(e){var t=bi.current;V(bi),e._currentValue=t}function js(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Nr(e,t){xi=e,wc=_r=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ue=!0),e.firstContext=null)}function st(e){var t=e._currentValue;if(wc!==e)if(e={context:e,memoizedValue:t,next:null},_r===null){if(xi===null)throw Error(_(308));_r=e,xi.dependencies={lanes:0,firstContext:e}}else _r=_r.next=e;return t}var An=null;function _c(e){An===null?An=[e]:An.push(e)}function sf(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,_c(t)):(n.next=o.next,o.next=n),t.interleaved=n,Zt(e,r)}function Zt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var dn=!1;function Sc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function cf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function $t(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function bn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(M&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,Zt(e,n)}return o=r.interleaved,o===null?(t.next=t,_c(r)):(t.next=o.next,o.next=t),r.interleaved=t,Zt(e,n)}function Ja(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,dc(e,n)}}function Au(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?o=a=i:a=a.next=i,n=n.next}while(n!==null);a===null?o=a=t:a=a.next=t}else o=a=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function wi(e,t,n,r){var o=e.updateQueue;dn=!1;var a=o.firstBaseUpdate,i=o.lastBaseUpdate,l=o.shared.pending;if(l!==null){o.shared.pending=null;var s=l,c=s.next;s.next=null,i===null?a=c:i.next=c,i=s;var m=e.alternate;m!==null&&(m=m.updateQueue,l=m.lastBaseUpdate,l!==i&&(l===null?m.firstBaseUpdate=c:l.next=c,m.lastBaseUpdate=s))}if(a!==null){var u=o.baseState;i=0,m=c=s=null,l=a;do{var g=l.lane,h=l.eventTime;if((r&g)===g){m!==null&&(m=m.next={eventTime:h,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var x=e,v=l;switch(g=t,h=n,v.tag){case 1:if(x=v.payload,typeof x=="function"){u=x.call(h,u,g);break e}u=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=v.payload,g=typeof x=="function"?x.call(h,u,g):x,g==null)break e;u=Q({},u,g);break e;case 2:dn=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,g=o.effects,g===null?o.effects=[l]:g.push(l))}else h={eventTime:h,lane:g,tag:l.tag,payload:l.payload,callback:l.callback,next:null},m===null?(c=m=h,s=u):m=m.next=h,i|=g;if(l=l.next,l===null){if(l=o.shared.pending,l===null)break;g=l,l=g.next,g.next=null,o.lastBaseUpdate=g,o.shared.pending=null}}while(!0);if(m===null&&(s=u),o.baseState=s,o.firstBaseUpdate=c,o.lastBaseUpdate=m,t=o.shared.interleaved,t!==null){o=t;do i|=o.lane,o=o.next;while(o!==t)}else a===null&&(o.shared.lanes=0);Gn|=i,e.lanes=i,e.memoizedState=u}}function Uu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(_(191,o));o.call(r)}}}var na={},Rt=In(na),Ho=In(na),Zo=In(na);function Un(e){if(e===na)throw Error(_(174));return e}function Ic(e,t){switch(q(Zo,t),q(Ho,e),q(Rt,na),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:bs(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=bs(t,e)}V(Rt),q(Rt,t)}function Ur(){V(Rt),V(Ho),V(Zo)}function df(e){Un(Zo.current);var t=Un(Rt.current),n=bs(t,e.type);t!==n&&(q(Ho,e),q(Rt,n))}function Dc(e){Ho.current===e&&(V(Rt),V(Ho))}var H=In(0);function ki(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ns=[];function Lc(){for(var e=0;e<ns.length;e++)ns[e]._workInProgressVersionPrimary=null;ns.length=0}var ei=Kt.ReactCurrentDispatcher,rs=Kt.ReactCurrentBatchConfig,qn=0,Z=null,se=null,pe=null,Ci=!1,zo=!1,Qo=0,k0=0;function Ie(){throw Error(_(321))}function Ec(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!wt(e[n],t[n]))return!1;return!0}function Pc(e,t,n,r,o,a){if(qn=a,Z=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ei.current=e===null||e.memoizedState===null?I0:D0,e=n(r,o),zo){a=0;do{if(zo=!1,Qo=0,25<=a)throw Error(_(301));a+=1,pe=se=null,t.updateQueue=null,ei.current=L0,e=n(r,o)}while(zo)}if(ei.current=_i,t=se!==null&&se.next!==null,qn=0,pe=se=Z=null,Ci=!1,t)throw Error(_(300));return e}function Nc(){var e=Qo!==0;return Qo=0,e}function Pt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pe===null?Z.memoizedState=pe=e:pe=pe.next=e,pe}function ct(){if(se===null){var e=Z.alternate;e=e!==null?e.memoizedState:null}else e=se.next;var t=pe===null?Z.memoizedState:pe.next;if(t!==null)pe=t,se=e;else{if(e===null)throw Error(_(310));se=e,e={memoizedState:se.memoizedState,baseState:se.baseState,baseQueue:se.baseQueue,queue:se.queue,next:null},pe===null?Z.memoizedState=pe=e:pe=pe.next=e}return pe}function Ko(e,t){return typeof t=="function"?t(e):t}function os(e){var t=ct(),n=t.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=e;var r=se,o=r.baseQueue,a=n.pending;if(a!==null){if(o!==null){var i=o.next;o.next=a.next,a.next=i}r.baseQueue=o=a,n.pending=null}if(o!==null){a=o.next,r=r.baseState;var l=i=null,s=null,c=a;do{var m=c.lane;if((qn&m)===m)s!==null&&(s=s.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var u={lane:m,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};s===null?(l=s=u,i=r):s=s.next=u,Z.lanes|=m,Gn|=m}c=c.next}while(c!==null&&c!==a);s===null?i=r:s.next=l,wt(r,t.memoizedState)||(Ue=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do a=o.lane,Z.lanes|=a,Gn|=a,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function as(e){var t=ct(),n=t.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,a=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do a=e(a,i.action),i=i.next;while(i!==o);wt(a,t.memoizedState)||(Ue=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function uf(){}function mf(e,t){var n=Z,r=ct(),o=t(),a=!wt(r.memoizedState,o);if(a&&(r.memoizedState=o,Ue=!0),r=r.queue,zc(gf.bind(null,n,r,e),[e]),r.getSnapshot!==t||a||pe!==null&&pe.memoizedState.tag&1){if(n.flags|=2048,Yo(9,pf.bind(null,n,r,o,t),void 0,null),ge===null)throw Error(_(349));(qn&30)!==0||ff(n,t,o)}return o}function ff(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Z.updateQueue,t===null?(t={lastEffect:null,stores:null},Z.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function pf(e,t,n,r){t.value=n,t.getSnapshot=r,hf(t)&&yf(e)}function gf(e,t,n){return n(function(){hf(t)&&yf(e)})}function hf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!wt(e,n)}catch{return!0}}function yf(e){var t=Zt(e,1);t!==null&&xt(t,e,1,-1)}function Ou(e){var t=Pt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ko,lastRenderedState:e},t.queue=e,e=e.dispatch=S0.bind(null,Z,e),[t.memoizedState,e]}function Yo(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Z.updateQueue,t===null?(t={lastEffect:null,stores:null},Z.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function vf(){return ct().memoizedState}function ti(e,t,n,r){var o=Pt();Z.flags|=e,o.memoizedState=Yo(1|t,n,void 0,r===void 0?null:r)}function Ai(e,t,n,r){var o=ct();r=r===void 0?null:r;var a=void 0;if(se!==null){var i=se.memoizedState;if(a=i.destroy,r!==null&&Ec(r,i.deps)){o.memoizedState=Yo(t,n,a,r);return}}Z.flags|=e,o.memoizedState=Yo(1|t,n,a,r)}function ju(e,t){return ti(8390656,8,e,t)}function zc(e,t){return Ai(2048,8,e,t)}function bf(e,t){return Ai(4,2,e,t)}function xf(e,t){return Ai(4,4,e,t)}function wf(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function kf(e,t,n){return n=n!=null?n.concat([e]):null,Ai(4,4,wf.bind(null,t,e),n)}function Rc(){}function Cf(e,t){var n=ct();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ec(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function _f(e,t){var n=ct();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ec(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Sf(e,t,n){return(qn&21)===0?(e.baseState&&(e.baseState=!1,Ue=!0),e.memoizedState=n):(wt(n,t)||(n=Em(),Z.lanes|=n,Gn|=n,e.baseState=!0),t)}function C0(e,t){var n=O;O=n!==0&&4>n?n:4,e(!0);var r=rs.transition;rs.transition={};try{e(!1),t()}finally{O=n,rs.transition=r}}function If(){return ct().memoizedState}function _0(e,t,n){var r=wn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Df(e))Lf(t,n);else if(n=sf(e,t,n,r),n!==null){var o=Re();xt(n,e,r,o),Ef(n,t,r)}}function S0(e,t,n){var r=wn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Df(e))Lf(t,o);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var i=t.lastRenderedState,l=a(i,n);if(o.hasEagerState=!0,o.eagerState=l,wt(l,i)){var s=t.interleaved;s===null?(o.next=o,_c(t)):(o.next=s.next,s.next=o),t.interleaved=o;return}}catch{}n=sf(e,t,o,r),n!==null&&(o=Re(),xt(n,e,r,o),Ef(n,t,r))}}function Df(e){var t=e.alternate;return e===Z||t!==null&&t===Z}function Lf(e,t){zo=Ci=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ef(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,dc(e,n)}}var _i={readContext:st,useCallback:Ie,useContext:Ie,useEffect:Ie,useImperativeHandle:Ie,useInsertionEffect:Ie,useLayoutEffect:Ie,useMemo:Ie,useReducer:Ie,useRef:Ie,useState:Ie,useDebugValue:Ie,useDeferredValue:Ie,useTransition:Ie,useMutableSource:Ie,useSyncExternalStore:Ie,useId:Ie,unstable_isNewReconciler:!1},I0={readContext:st,useCallback:function(e,t){return Pt().memoizedState=[e,t===void 0?null:t],e},useContext:st,useEffect:ju,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,ti(4194308,4,wf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ti(4194308,4,e,t)},useInsertionEffect:function(e,t){return ti(4,2,e,t)},useMemo:function(e,t){var n=Pt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Pt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=_0.bind(null,Z,e),[r.memoizedState,e]},useRef:function(e){var t=Pt();return e={current:e},t.memoizedState=e},useState:Ou,useDebugValue:Rc,useDeferredValue:function(e){return Pt().memoizedState=e},useTransition:function(){var e=Ou(!1),t=e[0];return e=C0.bind(null,e[1]),Pt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Z,o=Pt();if(W){if(n===void 0)throw Error(_(407));n=n()}else{if(n=t(),ge===null)throw Error(_(349));(qn&30)!==0||ff(r,t,n)}o.memoizedState=n;var a={value:n,getSnapshot:t};return o.queue=a,ju(gf.bind(null,r,a,e),[e]),r.flags|=2048,Yo(9,pf.bind(null,r,a,n,t),void 0,null),n},useId:function(){var e=Pt(),t=ge.identifierPrefix;if(W){var n=Vt,r=Gt;n=(r&~(1<<32-bt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Qo++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=k0++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},D0={readContext:st,useCallback:Cf,useContext:st,useEffect:zc,useImperativeHandle:kf,useInsertionEffect:bf,useLayoutEffect:xf,useMemo:_f,useReducer:os,useRef:vf,useState:function(){return os(Ko)},useDebugValue:Rc,useDeferredValue:function(e){var t=ct();return Sf(t,se.memoizedState,e)},useTransition:function(){var e=os(Ko)[0],t=ct().memoizedState;return[e,t]},useMutableSource:uf,useSyncExternalStore:mf,useId:If,unstable_isNewReconciler:!1},L0={readContext:st,useCallback:Cf,useContext:st,useEffect:zc,useImperativeHandle:kf,useInsertionEffect:bf,useLayoutEffect:xf,useMemo:_f,useReducer:as,useRef:vf,useState:function(){return as(Ko)},useDebugValue:Rc,useDeferredValue:function(e){var t=ct();return se===null?t.memoizedState=e:Sf(t,se.memoizedState,e)},useTransition:function(){var e=as(Ko)[0],t=ct().memoizedState;return[e,t]},useMutableSource:uf,useSyncExternalStore:mf,useId:If,unstable_isNewReconciler:!1};function ht(e,t){if(e&&e.defaultProps){t=Q({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Bs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:Q({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ui={isMounted:function(e){return(e=e._reactInternals)?Wn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Re(),o=wn(e),a=$t(r,o);a.payload=t,n!=null&&(a.callback=n),t=bn(e,a,o),t!==null&&(xt(t,e,o,r),Ja(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Re(),o=wn(e),a=$t(r,o);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=bn(e,a,o),t!==null&&(xt(t,e,o,r),Ja(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Re(),r=wn(e),o=$t(n,r);o.tag=2,t!=null&&(o.callback=t),t=bn(e,o,r),t!==null&&(xt(t,e,r,n),Ja(t,e,r))}};function Bu(e,t,n,r,o,a,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,i):t.prototype&&t.prototype.isPureReactComponent?!Go(n,r)||!Go(o,a):!0}function Pf(e,t,n){var r=!1,o=_n,a=t.contextType;return typeof a=="object"&&a!==null?a=st(a):(o=je(t)?Bn:Ee.current,r=t.contextTypes,a=(r=r!=null)?Mr(e,o):_n),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Ui,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=a),t}function Fu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ui.enqueueReplaceState(t,t.state,null)}function Fs(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Sc(e);var a=t.contextType;typeof a=="object"&&a!==null?o.context=st(a):(a=je(t)?Bn:Ee.current,o.context=Mr(e,a)),o.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Bs(e,t,a,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Ui.enqueueReplaceState(o,o.state,null),wi(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Or(e,t){try{var n="",r=t;do n+=oy(r),r=r.return;while(r);var o=n}catch(a){o=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:o,digest:null}}function is(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function qs(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var E0=typeof WeakMap=="function"?WeakMap:Map;function Nf(e,t,n){n=$t(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Ii||(Ii=!0,Xs=r),qs(e,t)},n}function zf(e,t,n){n=$t(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){qs(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){qs(e,t),typeof r!="function"&&(xn===null?xn=new Set([this]):xn.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function qu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new E0;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=G0.bind(null,e,t,n),t.then(e,e))}function Gu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Vu(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=$t(-1,1),t.tag=2,bn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var P0=Kt.ReactCurrentOwner,Ue=!1;function ze(e,t,n,r){t.child=e===null?lf(t,null,n,r):Ar(t,e.child,n,r)}function $u(e,t,n,r,o){n=n.render;var a=t.ref;return Nr(t,o),r=Pc(e,t,n,r,a,o),n=Nc(),e!==null&&!Ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Qt(e,t,o)):(W&&n&&vc(t),t.flags|=1,ze(e,t,r,o),t.child)}function Wu(e,t,n,r,o){if(e===null){var a=n.type;return typeof a=="function"&&!Fc(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,Rf(e,t,a,r,o)):(e=ai(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&o)===0){var i=a.memoizedProps;if(n=n.compare,n=n!==null?n:Go,n(i,r)&&e.ref===t.ref)return Qt(e,t,o)}return t.flags|=1,e=kn(a,r),e.ref=t.ref,e.return=t,t.child=e}function Rf(e,t,n,r,o){if(e!==null){var a=e.memoizedProps;if(Go(a,r)&&e.ref===t.ref)if(Ue=!1,t.pendingProps=r=a,(e.lanes&o)!==0)(e.flags&131072)!==0&&(Ue=!0);else return t.lanes=e.lanes,Qt(e,t,o)}return Gs(e,t,n,r,o)}function Mf(e,t,n){var r=t.pendingProps,o=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},q(Ir,$e),$e|=n;else{if((n&1073741824)===0)return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,q(Ir,$e),$e|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:n,q(Ir,$e),$e|=r}else a!==null?(r=a.baseLanes|n,t.memoizedState=null):r=n,q(Ir,$e),$e|=r;return ze(e,t,o,n),t.child}function Tf(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Gs(e,t,n,r,o){var a=je(n)?Bn:Ee.current;return a=Mr(t,a),Nr(t,o),n=Pc(e,t,n,r,a,o),r=Nc(),e!==null&&!Ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Qt(e,t,o)):(W&&r&&vc(t),t.flags|=1,ze(e,t,n,o),t.child)}function Hu(e,t,n,r,o){if(je(n)){var a=!0;hi(t)}else a=!1;if(Nr(t,o),t.stateNode===null)ni(e,t),Pf(t,n,r),Fs(t,n,r,o),r=!0;else if(e===null){var i=t.stateNode,l=t.memoizedProps;i.props=l;var s=i.context,c=n.contextType;typeof c=="object"&&c!==null?c=st(c):(c=je(n)?Bn:Ee.current,c=Mr(t,c));var m=n.getDerivedStateFromProps,u=typeof m=="function"||typeof i.getSnapshotBeforeUpdate=="function";u||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==r||s!==c)&&Fu(t,i,r,c),dn=!1;var g=t.memoizedState;i.state=g,wi(t,r,i,o),s=t.memoizedState,l!==r||g!==s||Oe.current||dn?(typeof m=="function"&&(Bs(t,n,m,r),s=t.memoizedState),(l=dn||Bu(t,n,l,r,g,s,c))?(u||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),i.props=r,i.state=s,i.context=c,r=l):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,cf(e,t),l=t.memoizedProps,c=t.type===t.elementType?l:ht(t.type,l),i.props=c,u=t.pendingProps,g=i.context,s=n.contextType,typeof s=="object"&&s!==null?s=st(s):(s=je(n)?Bn:Ee.current,s=Mr(t,s));var h=n.getDerivedStateFromProps;(m=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==u||g!==s)&&Fu(t,i,r,s),dn=!1,g=t.memoizedState,i.state=g,wi(t,r,i,o);var x=t.memoizedState;l!==u||g!==x||Oe.current||dn?(typeof h=="function"&&(Bs(t,n,h,r),x=t.memoizedState),(c=dn||Bu(t,n,c,r,g,x,s)||!1)?(m||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,x,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,x,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=x),i.props=r,i.state=x,i.context=s,r=c):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return Vs(e,t,n,r,a,o)}function Vs(e,t,n,r,o,a){Tf(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return o&&zu(t,n,!1),Qt(e,t,a);r=t.stateNode,P0.current=t;var l=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Ar(t,e.child,null,a),t.child=Ar(t,null,l,a)):ze(e,t,l,a),t.memoizedState=r.state,o&&zu(t,n,!0),t.child}function Af(e){var t=e.stateNode;t.pendingContext?Nu(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Nu(e,t.context,!1),Ic(e,t.containerInfo)}function Zu(e,t,n,r,o){return Tr(),xc(o),t.flags|=256,ze(e,t,n,r),t.child}var $s={dehydrated:null,treeContext:null,retryLane:0};function Ws(e){return{baseLanes:e,cachePool:null,transitions:null}}function Uf(e,t,n){var r=t.pendingProps,o=H.current,a=!1,i=(t.flags&128)!==0,l;if((l=i)||(l=e!==null&&e.memoizedState===null?!1:(o&2)!==0),l?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),q(H,o&1),e===null)return Os(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=r.children,e=r.fallback,a?(r=t.mode,a=t.child,i={mode:"hidden",children:i},(r&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=i):a=Bi(i,r,0,null),e=jn(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Ws(n),t.memoizedState=$s,e):Mc(t,i));if(o=e.memoizedState,o!==null&&(l=o.dehydrated,l!==null))return N0(e,t,i,r,l,o,n);if(a){a=r.fallback,i=t.mode,o=e.child,l=o.sibling;var s={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=kn(o,s),r.subtreeFlags=o.subtreeFlags&14680064),l!==null?a=kn(l,a):(a=jn(a,i,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,i=e.child.memoizedState,i=i===null?Ws(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},a.memoizedState=i,a.childLanes=e.childLanes&~n,t.memoizedState=$s,r}return a=e.child,e=a.sibling,r=kn(a,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Mc(e,t){return t=Bi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Ha(e,t,n,r){return r!==null&&xc(r),Ar(t,e.child,null,n),e=Mc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function N0(e,t,n,r,o,a,i){if(n)return t.flags&256?(t.flags&=-257,r=is(Error(_(422))),Ha(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=r.fallback,o=t.mode,r=Bi({mode:"visible",children:r.children},o,0,null),a=jn(a,o,i,null),a.flags|=2,r.return=t,a.return=t,r.sibling=a,t.child=r,(t.mode&1)!==0&&Ar(t,e.child,null,i),t.child.memoizedState=Ws(i),t.memoizedState=$s,a);if((t.mode&1)===0)return Ha(e,t,i,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,a=Error(_(419)),r=is(a,r,void 0),Ha(e,t,i,r)}if(l=(i&e.childLanes)!==0,Ue||l){if(r=ge,r!==null){switch(i&-i){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|i))!==0?0:o,o!==0&&o!==a.retryLane&&(a.retryLane=o,Zt(e,o),xt(r,e,o,-1))}return Bc(),r=is(Error(_(421))),Ha(e,t,i,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=V0.bind(null,e),o._reactRetry=t,null):(e=a.treeContext,We=vn(o.nextSibling),He=t,W=!0,vt=null,e!==null&&(ot[at++]=Gt,ot[at++]=Vt,ot[at++]=Fn,Gt=e.id,Vt=e.overflow,Fn=t),t=Mc(t,r.children),t.flags|=4096,t)}function Qu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),js(e.return,t,n)}function ls(e,t,n,r,o){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=o)}function Of(e,t,n){var r=t.pendingProps,o=r.revealOrder,a=r.tail;if(ze(e,t,r.children,n),r=H.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Qu(e,n,t);else if(e.tag===19)Qu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(q(H,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&ki(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),ls(t,!1,o,n,a);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&ki(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}ls(t,!0,n,null,a);break;case"together":ls(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ni(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Qt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(_(153));if(t.child!==null){for(e=t.child,n=kn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=kn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function z0(e,t,n){switch(t.tag){case 3:Af(t),Tr();break;case 5:df(t);break;case 1:je(t.type)&&hi(t);break;case 4:Ic(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;q(bi,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(q(H,H.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Uf(e,t,n):(q(H,H.current&1),e=Qt(e,t,n),e!==null?e.sibling:null);q(H,H.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Of(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),q(H,H.current),r)break;return null;case 22:case 23:return t.lanes=0,Mf(e,t,n)}return Qt(e,t,n)}var jf,Hs,Bf,Ff;jf=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Hs=function(){};Bf=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,Un(Rt.current);var a=null;switch(n){case"input":o=gs(e,o),r=gs(e,r),a=[];break;case"select":o=Q({},o,{value:void 0}),r=Q({},r,{value:void 0}),a=[];break;case"textarea":o=vs(e,o),r=vs(e,r),a=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=pi)}xs(n,r);var i;n=null;for(c in o)if(!r.hasOwnProperty(c)&&o.hasOwnProperty(c)&&o[c]!=null)if(c==="style"){var l=o[c];for(i in l)l.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ao.hasOwnProperty(c)?a||(a=[]):(a=a||[]).push(c,null));for(c in r){var s=r[c];if(l=o?.[c],r.hasOwnProperty(c)&&s!==l&&(s!=null||l!=null))if(c==="style")if(l){for(i in l)!l.hasOwnProperty(i)||s&&s.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in s)s.hasOwnProperty(i)&&l[i]!==s[i]&&(n||(n={}),n[i]=s[i])}else n||(a||(a=[]),a.push(c,n)),n=s;else c==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,l=l?l.__html:void 0,s!=null&&l!==s&&(a=a||[]).push(c,s)):c==="children"?typeof s!="string"&&typeof s!="number"||(a=a||[]).push(c,""+s):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ao.hasOwnProperty(c)?(s!=null&&c==="onScroll"&&G("scroll",e),a||l===s||(a=[])):(a=a||[]).push(c,s))}n&&(a=a||[]).push("style",n);var c=a;(t.updateQueue=c)&&(t.flags|=4)}};Ff=function(e,t,n,r){n!==r&&(t.flags|=4)};function xo(e,t){if(!W)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function De(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function R0(e,t,n){var r=t.pendingProps;switch(bc(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return De(t),null;case 1:return je(t.type)&&gi(),De(t),null;case 3:return r=t.stateNode,Ur(),V(Oe),V(Ee),Lc(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&($a(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,vt!==null&&(tc(vt),vt=null))),Hs(e,t),De(t),null;case 5:Dc(t);var o=Un(Zo.current);if(n=t.type,e!==null&&t.stateNode!=null)Bf(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(_(166));return De(t),null}if(e=Un(Rt.current),$a(t)){r=t.stateNode,n=t.type;var a=t.memoizedProps;switch(r[Nt]=t,r[Wo]=a,e=(t.mode&1)!==0,n){case"dialog":G("cancel",r),G("close",r);break;case"iframe":case"object":case"embed":G("load",r);break;case"video":case"audio":for(o=0;o<Io.length;o++)G(Io[o],r);break;case"source":G("error",r);break;case"img":case"image":case"link":G("error",r),G("load",r);break;case"details":G("toggle",r);break;case"input":ru(r,a),G("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},G("invalid",r);break;case"textarea":au(r,a),G("invalid",r)}xs(n,a),o=null;for(var i in a)if(a.hasOwnProperty(i)){var l=a[i];i==="children"?typeof l=="string"?r.textContent!==l&&(a.suppressHydrationWarning!==!0&&Va(r.textContent,l,e),o=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(a.suppressHydrationWarning!==!0&&Va(r.textContent,l,e),o=["children",""+l]):Ao.hasOwnProperty(i)&&l!=null&&i==="onScroll"&&G("scroll",r)}switch(n){case"input":za(r),ou(r,a,!0);break;case"textarea":za(r),iu(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=pi)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=pm(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Nt]=t,e[Wo]=r,jf(e,t,!1,!1),t.stateNode=e;e:{switch(i=ws(n,r),n){case"dialog":G("cancel",e),G("close",e),o=r;break;case"iframe":case"object":case"embed":G("load",e),o=r;break;case"video":case"audio":for(o=0;o<Io.length;o++)G(Io[o],e);o=r;break;case"source":G("error",e),o=r;break;case"img":case"image":case"link":G("error",e),G("load",e),o=r;break;case"details":G("toggle",e),o=r;break;case"input":ru(e,r),o=gs(e,r),G("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=Q({},r,{value:void 0}),G("invalid",e);break;case"textarea":au(e,r),o=vs(e,r),G("invalid",e);break;default:o=r}xs(n,o),l=o;for(a in l)if(l.hasOwnProperty(a)){var s=l[a];a==="style"?ym(e,s):a==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&gm(e,s)):a==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&Uo(e,s):typeof s=="number"&&Uo(e,""+s):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Ao.hasOwnProperty(a)?s!=null&&a==="onScroll"&&G("scroll",e):s!=null&&oc(e,a,s,i))}switch(n){case"input":za(e),ou(e,r,!1);break;case"textarea":za(e),iu(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Cn(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?Dr(e,!!r.multiple,a,!1):r.defaultValue!=null&&Dr(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=pi)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return De(t),null;case 6:if(e&&t.stateNode!=null)Ff(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(_(166));if(n=Un(Zo.current),Un(Rt.current),$a(t)){if(r=t.stateNode,n=t.memoizedProps,r[Nt]=t,(a=r.nodeValue!==n)&&(e=He,e!==null))switch(e.tag){case 3:Va(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Va(r.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Nt]=t,t.stateNode=r}return De(t),null;case 13:if(V(H),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(W&&We!==null&&(t.mode&1)!==0&&(t.flags&128)===0)of(),Tr(),t.flags|=98560,a=!1;else if(a=$a(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(_(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(_(317));a[Nt]=t}else Tr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;De(t),a=!1}else vt!==null&&(tc(vt),vt=null),a=!0;if(!a)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(H.current&1)!==0?ce===0&&(ce=3):Bc())),t.updateQueue!==null&&(t.flags|=4),De(t),null);case 4:return Ur(),Hs(e,t),e===null&&Vo(t.stateNode.containerInfo),De(t),null;case 10:return Cc(t.type._context),De(t),null;case 17:return je(t.type)&&gi(),De(t),null;case 19:if(V(H),a=t.memoizedState,a===null)return De(t),null;if(r=(t.flags&128)!==0,i=a.rendering,i===null)if(r)xo(a,!1);else{if(ce!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=ki(e),i!==null){for(t.flags|=128,xo(a,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)a=n,e=r,a.flags&=14680066,i=a.alternate,i===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,a.type=i.type,e=i.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return q(H,H.current&1|2),t.child}e=e.sibling}a.tail!==null&&ne()>jr&&(t.flags|=128,r=!0,xo(a,!1),t.lanes=4194304)}else{if(!r)if(e=ki(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),xo(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!W)return De(t),null}else 2*ne()-a.renderingStartTime>jr&&n!==1073741824&&(t.flags|=128,r=!0,xo(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(n=a.last,n!==null?n.sibling=i:t.child=i,a.last=i)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=ne(),t.sibling=null,n=H.current,q(H,r?n&1|2:n&1),t):(De(t),null);case 22:case 23:return jc(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?($e&1073741824)!==0&&(De(t),t.subtreeFlags&6&&(t.flags|=8192)):De(t),null;case 24:return null;case 25:return null}throw Error(_(156,t.tag))}function M0(e,t){switch(bc(t),t.tag){case 1:return je(t.type)&&gi(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ur(),V(Oe),V(Ee),Lc(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Dc(t),null;case 13:if(V(H),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(_(340));Tr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return V(H),null;case 4:return Ur(),null;case 10:return Cc(t.type._context),null;case 22:case 23:return jc(),null;case 24:return null;default:return null}}var Za=!1,Le=!1,T0=typeof WeakSet=="function"?WeakSet:Set,L=null;function Sr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){X(e,t,r)}else n.current=null}function Zs(e,t,n){try{n()}catch(r){X(e,t,r)}}var Ku=!1;function A0(e,t){if(Ns=ui,e=$m(),yc(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var i=0,l=-1,s=-1,c=0,m=0,u=e,g=null;t:for(;;){for(var h;u!==n||o!==0&&u.nodeType!==3||(l=i+o),u!==a||r!==0&&u.nodeType!==3||(s=i+r),u.nodeType===3&&(i+=u.nodeValue.length),(h=u.firstChild)!==null;)g=u,u=h;for(;;){if(u===e)break t;if(g===n&&++c===o&&(l=i),g===a&&++m===r&&(s=i),(h=u.nextSibling)!==null)break;u=g,g=u.parentNode}u=h}n=l===-1||s===-1?null:{start:l,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(zs={focusedElem:e,selectionRange:n},ui=!1,L=t;L!==null;)if(t=L,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,L=e;else for(;L!==null;){t=L;try{var x=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var v=x.memoizedProps,I=x.memoizedState,f=t.stateNode,d=f.getSnapshotBeforeUpdate(t.elementType===t.type?v:ht(t.type,v),I);f.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_(163))}}catch(y){X(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,L=e;break}L=t.return}return x=Ku,Ku=!1,x}function Ro(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var a=o.destroy;o.destroy=void 0,a!==void 0&&Zs(t,n,a)}o=o.next}while(o!==r)}}function Oi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Qs(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t=="function"?t(e):t.current=e}}function qf(e){var t=e.alternate;t!==null&&(e.alternate=null,qf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Nt],delete t[Wo],delete t[Ts],delete t[v0],delete t[b0])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Gf(e){return e.tag===5||e.tag===3||e.tag===4}function Yu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Gf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ks(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=pi));else if(r!==4&&(e=e.child,e!==null))for(Ks(e,t,n),e=e.sibling;e!==null;)Ks(e,t,n),e=e.sibling}function Ys(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ys(e,t,n),e=e.sibling;e!==null;)Ys(e,t,n),e=e.sibling}var be=null,yt=!1;function sn(e,t,n){for(n=n.child;n!==null;)Vf(e,t,n),n=n.sibling}function Vf(e,t,n){if(zt&&typeof zt.onCommitFiberUnmount=="function")try{zt.onCommitFiberUnmount(Pi,n)}catch{}switch(n.tag){case 5:Le||Sr(n,t);case 6:var r=be,o=yt;be=null,sn(e,t,n),be=r,yt=o,be!==null&&(yt?(e=be,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):be.removeChild(n.stateNode));break;case 18:be!==null&&(yt?(e=be,n=n.stateNode,e.nodeType===8?es(e.parentNode,n):e.nodeType===1&&es(e,n),Fo(e)):es(be,n.stateNode));break;case 4:r=be,o=yt,be=n.stateNode.containerInfo,yt=!0,sn(e,t,n),be=r,yt=o;break;case 0:case 11:case 14:case 15:if(!Le&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var a=o,i=a.destroy;a=a.tag,i!==void 0&&((a&2)!==0||(a&4)!==0)&&Zs(n,t,i),o=o.next}while(o!==r)}sn(e,t,n);break;case 1:if(!Le&&(Sr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){X(n,t,l)}sn(e,t,n);break;case 21:sn(e,t,n);break;case 22:n.mode&1?(Le=(r=Le)||n.memoizedState!==null,sn(e,t,n),Le=r):sn(e,t,n);break;default:sn(e,t,n)}}function Xu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new T0),t.forEach(function(r){var o=$0.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function gt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var a=e,i=t,l=i;e:for(;l!==null;){switch(l.tag){case 5:be=l.stateNode,yt=!1;break e;case 3:be=l.stateNode.containerInfo,yt=!0;break e;case 4:be=l.stateNode.containerInfo,yt=!0;break e}l=l.return}if(be===null)throw Error(_(160));Vf(a,i,o),be=null,yt=!1;var s=o.alternate;s!==null&&(s.return=null),o.return=null}catch(c){X(o,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)$f(t,e),t=t.sibling}function $f(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(gt(t,e),Et(e),r&4){try{Ro(3,e,e.return),Oi(3,e)}catch(v){X(e,e.return,v)}try{Ro(5,e,e.return)}catch(v){X(e,e.return,v)}}break;case 1:gt(t,e),Et(e),r&512&&n!==null&&Sr(n,n.return);break;case 5:if(gt(t,e),Et(e),r&512&&n!==null&&Sr(n,n.return),e.flags&32){var o=e.stateNode;try{Uo(o,"")}catch(v){X(e,e.return,v)}}if(r&4&&(o=e.stateNode,o!=null)){var a=e.memoizedProps,i=n!==null?n.memoizedProps:a,l=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{l==="input"&&a.type==="radio"&&a.name!=null&&mm(o,a),ws(l,i);var c=ws(l,a);for(i=0;i<s.length;i+=2){var m=s[i],u=s[i+1];m==="style"?ym(o,u):m==="dangerouslySetInnerHTML"?gm(o,u):m==="children"?Uo(o,u):oc(o,m,u,c)}switch(l){case"input":hs(o,a);break;case"textarea":fm(o,a);break;case"select":var g=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!a.multiple;var h=a.value;h!=null?Dr(o,!!a.multiple,h,!1):g!==!!a.multiple&&(a.defaultValue!=null?Dr(o,!!a.multiple,a.defaultValue,!0):Dr(o,!!a.multiple,a.multiple?[]:"",!1))}o[Wo]=a}catch(v){X(e,e.return,v)}}break;case 6:if(gt(t,e),Et(e),r&4){if(e.stateNode===null)throw Error(_(162));o=e.stateNode,a=e.memoizedProps;try{o.nodeValue=a}catch(v){X(e,e.return,v)}}break;case 3:if(gt(t,e),Et(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Fo(t.containerInfo)}catch(v){X(e,e.return,v)}break;case 4:gt(t,e),Et(e);break;case 13:gt(t,e),Et(e),o=e.child,o.flags&8192&&(a=o.memoizedState!==null,o.stateNode.isHidden=a,!a||o.alternate!==null&&o.alternate.memoizedState!==null||(Uc=ne())),r&4&&Xu(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(Le=(c=Le)||m,gt(t,e),Le=c):gt(t,e),Et(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!m&&(e.mode&1)!==0)for(L=e,m=e.child;m!==null;){for(u=L=m;L!==null;){switch(g=L,h=g.child,g.tag){case 0:case 11:case 14:case 15:Ro(4,g,g.return);break;case 1:Sr(g,g.return);var x=g.stateNode;if(typeof x.componentWillUnmount=="function"){r=g,n=g.return;try{t=r,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(v){X(r,n,v)}}break;case 5:Sr(g,g.return);break;case 22:if(g.memoizedState!==null){em(u);continue}}h!==null?(h.return=g,L=h):em(u)}m=m.sibling}e:for(m=null,u=e;;){if(u.tag===5){if(m===null){m=u;try{o=u.stateNode,c?(a=o.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(l=u.stateNode,s=u.memoizedProps.style,i=s!=null&&s.hasOwnProperty("display")?s.display:null,l.style.display=hm("display",i))}catch(v){X(e,e.return,v)}}}else if(u.tag===6){if(m===null)try{u.stateNode.nodeValue=c?"":u.memoizedProps}catch(v){X(e,e.return,v)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===e)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break e;for(;u.sibling===null;){if(u.return===null||u.return===e)break e;m===u&&(m=null),u=u.return}m===u&&(m=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:gt(t,e),Et(e),r&4&&Xu(e);break;case 21:break;default:gt(t,e),Et(e)}}function Et(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Gf(n)){var r=n;break e}n=n.return}throw Error(_(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(Uo(o,""),r.flags&=-33);var a=Yu(e);Ys(e,a,o);break;case 3:case 4:var i=r.stateNode.containerInfo,l=Yu(e);Ks(e,l,i);break;default:throw Error(_(161))}}catch(s){X(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function U0(e,t,n){L=e,Wf(e,t,n)}function Wf(e,t,n){for(var r=(e.mode&1)!==0;L!==null;){var o=L,a=o.child;if(o.tag===22&&r){var i=o.memoizedState!==null||Za;if(!i){var l=o.alternate,s=l!==null&&l.memoizedState!==null||Le;l=Za;var c=Le;if(Za=i,(Le=s)&&!c)for(L=o;L!==null;)i=L,s=i.child,i.tag===22&&i.memoizedState!==null?tm(o):s!==null?(s.return=i,L=s):tm(o);for(;a!==null;)L=a,Wf(a,t,n),a=a.sibling;L=o,Za=l,Le=c}Ju(e,t,n)}else(o.subtreeFlags&8772)!==0&&a!==null?(a.return=o,L=a):Ju(e,t,n)}}function Ju(e){for(;L!==null;){var t=L;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Le||Oi(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Le)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:ht(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Uu(t,a,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Uu(t,i,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var m=c.memoizedState;if(m!==null){var u=m.dehydrated;u!==null&&Fo(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_(163))}Le||t.flags&512&&Qs(t)}catch(g){X(t,t.return,g)}}if(t===e){L=null;break}if(n=t.sibling,n!==null){n.return=t.return,L=n;break}L=t.return}}function em(e){for(;L!==null;){var t=L;if(t===e){L=null;break}var n=t.sibling;if(n!==null){n.return=t.return,L=n;break}L=t.return}}function tm(e){for(;L!==null;){var t=L;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Oi(4,t)}catch(s){X(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(s){X(t,o,s)}}var a=t.return;try{Qs(t)}catch(s){X(t,a,s)}break;case 5:var i=t.return;try{Qs(t)}catch(s){X(t,i,s)}}}catch(s){X(t,t.return,s)}if(t===e){L=null;break}var l=t.sibling;if(l!==null){l.return=t.return,L=l;break}L=t.return}}var O0=Math.ceil,Si=Kt.ReactCurrentDispatcher,Tc=Kt.ReactCurrentOwner,lt=Kt.ReactCurrentBatchConfig,M=0,ge=null,ie=null,xe=0,$e=0,Ir=In(0),ce=0,Xo=null,Gn=0,ji=0,Ac=0,Mo=null,Ae=null,Uc=0,jr=1/0,Ft=null,Ii=!1,Xs=null,xn=null,Qa=!1,pn=null,Di=0,To=0,Js=null,ri=-1,oi=0;function Re(){return(M&6)!==0?ne():ri!==-1?ri:ri=ne()}function wn(e){return(e.mode&1)===0?1:(M&2)!==0&&xe!==0?xe&-xe:w0.transition!==null?(oi===0&&(oi=Em()),oi):(e=O,e!==0||(e=window.event,e=e===void 0?16:Am(e.type)),e)}function xt(e,t,n,r){if(50<To)throw To=0,Js=null,Error(_(185));Jo(e,n,r),((M&2)===0||e!==ge)&&(e===ge&&((M&2)===0&&(ji|=n),ce===4&&mn(e,xe)),Be(e,r),n===1&&M===0&&(t.mode&1)===0&&(jr=ne()+500,Ti&&Dn()))}function Be(e,t){var n=e.callbackNode;Cy(e,t);var r=di(e,e===ge?xe:0);if(r===0)n!==null&&cu(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&cu(n),t===1)e.tag===0?x0(nm.bind(null,e)):tf(nm.bind(null,e)),h0(function(){(M&6)===0&&Dn()}),n=null;else{switch(Pm(r)){case 1:n=cc;break;case 4:n=Dm;break;case 16:n=ci;break;case 536870912:n=Lm;break;default:n=ci}n=ep(n,Hf.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Hf(e,t){if(ri=-1,oi=0,(M&6)!==0)throw Error(_(327));var n=e.callbackNode;if(zr()&&e.callbackNode!==n)return null;var r=di(e,e===ge?xe:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Li(e,r);else{t=r;var o=M;M|=2;var a=Qf();(ge!==e||xe!==t)&&(Ft=null,jr=ne()+500,On(e,t));do try{F0();break}catch(l){Zf(e,l)}while(!0);kc(),Si.current=a,M=o,ie!==null?t=0:(ge=null,xe=0,t=ce)}if(t!==0){if(t===2&&(o=Is(e),o!==0&&(r=o,t=ec(e,o))),t===1)throw n=Xo,On(e,0),mn(e,r),Be(e,ne()),n;if(t===6)mn(e,r);else{if(o=e.current.alternate,(r&30)===0&&!j0(o)&&(t=Li(e,r),t===2&&(a=Is(e),a!==0&&(r=a,t=ec(e,a))),t===1))throw n=Xo,On(e,0),mn(e,r),Be(e,ne()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(_(345));case 2:Mn(e,Ae,Ft);break;case 3:if(mn(e,r),(r&130023424)===r&&(t=Uc+500-ne(),10<t)){if(di(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){Re(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Ms(Mn.bind(null,e,Ae,Ft),t);break}Mn(e,Ae,Ft);break;case 4:if(mn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var i=31-bt(r);a=1<<i,i=t[i],i>o&&(o=i),r&=~a}if(r=o,r=ne()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*O0(r/1960))-r,10<r){e.timeoutHandle=Ms(Mn.bind(null,e,Ae,Ft),r);break}Mn(e,Ae,Ft);break;case 5:Mn(e,Ae,Ft);break;default:throw Error(_(329))}}}return Be(e,ne()),e.callbackNode===n?Hf.bind(null,e):null}function ec(e,t){var n=Mo;return e.current.memoizedState.isDehydrated&&(On(e,t).flags|=256),e=Li(e,t),e!==2&&(t=Ae,Ae=n,t!==null&&tc(t)),e}function tc(e){Ae===null?Ae=e:Ae.push.apply(Ae,e)}function j0(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],a=o.getSnapshot;o=o.value;try{if(!wt(a(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function mn(e,t){for(t&=~Ac,t&=~ji,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-bt(t),r=1<<n;e[n]=-1,t&=~r}}function nm(e){if((M&6)!==0)throw Error(_(327));zr();var t=di(e,0);if((t&1)===0)return Be(e,ne()),null;var n=Li(e,t);if(e.tag!==0&&n===2){var r=Is(e);r!==0&&(t=r,n=ec(e,r))}if(n===1)throw n=Xo,On(e,0),mn(e,t),Be(e,ne()),n;if(n===6)throw Error(_(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Mn(e,Ae,Ft),Be(e,ne()),null}function Oc(e,t){var n=M;M|=1;try{return e(t)}finally{M=n,M===0&&(jr=ne()+500,Ti&&Dn())}}function Vn(e){pn!==null&&pn.tag===0&&(M&6)===0&&zr();var t=M;M|=1;var n=lt.transition,r=O;try{if(lt.transition=null,O=1,e)return e()}finally{O=r,lt.transition=n,M=t,(M&6)===0&&Dn()}}function jc(){$e=Ir.current,V(Ir)}function On(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,g0(n)),ie!==null)for(n=ie.return;n!==null;){var r=n;switch(bc(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&gi();break;case 3:Ur(),V(Oe),V(Ee),Lc();break;case 5:Dc(r);break;case 4:Ur();break;case 13:V(H);break;case 19:V(H);break;case 10:Cc(r.type._context);break;case 22:case 23:jc()}n=n.return}if(ge=e,ie=e=kn(e.current,null),xe=$e=t,ce=0,Xo=null,Ac=ji=Gn=0,Ae=Mo=null,An!==null){for(t=0;t<An.length;t++)if(n=An[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,a=n.pending;if(a!==null){var i=a.next;a.next=o,r.next=i}n.pending=r}An=null}return e}function Zf(e,t){do{var n=ie;try{if(kc(),ei.current=_i,Ci){for(var r=Z.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Ci=!1}if(qn=0,pe=se=Z=null,zo=!1,Qo=0,Tc.current=null,n===null||n.return===null){ce=1,Xo=t,ie=null;break}e:{var a=e,i=n.return,l=n,s=t;if(t=xe,l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=s,m=l,u=m.tag;if((m.mode&1)===0&&(u===0||u===11||u===15)){var g=m.alternate;g?(m.updateQueue=g.updateQueue,m.memoizedState=g.memoizedState,m.lanes=g.lanes):(m.updateQueue=null,m.memoizedState=null)}var h=Gu(i);if(h!==null){h.flags&=-257,Vu(h,i,l,a,t),h.mode&1&&qu(a,c,t),t=h,s=c;var x=t.updateQueue;if(x===null){var v=new Set;v.add(s),t.updateQueue=v}else x.add(s);break e}else{if((t&1)===0){qu(a,c,t),Bc();break e}s=Error(_(426))}}else if(W&&l.mode&1){var I=Gu(i);if(I!==null){(I.flags&65536)===0&&(I.flags|=256),Vu(I,i,l,a,t),xc(Or(s,l));break e}}a=s=Or(s,l),ce!==4&&(ce=2),Mo===null?Mo=[a]:Mo.push(a),a=i;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var f=Nf(a,s,t);Au(a,f);break e;case 1:l=s;var d=a.type,p=a.stateNode;if((a.flags&128)===0&&(typeof d.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(xn===null||!xn.has(p)))){a.flags|=65536,t&=-t,a.lanes|=t;var y=zf(a,l,t);Au(a,y);break e}}a=a.return}while(a!==null)}Yf(n)}catch(w){t=w,ie===n&&n!==null&&(ie=n=n.return);continue}break}while(!0)}function Qf(){var e=Si.current;return Si.current=_i,e===null?_i:e}function Bc(){(ce===0||ce===3||ce===2)&&(ce=4),ge===null||(Gn&268435455)===0&&(ji&268435455)===0||mn(ge,xe)}function Li(e,t){var n=M;M|=2;var r=Qf();(ge!==e||xe!==t)&&(Ft=null,On(e,t));do try{B0();break}catch(o){Zf(e,o)}while(!0);if(kc(),M=n,Si.current=r,ie!==null)throw Error(_(261));return ge=null,xe=0,ce}function B0(){for(;ie!==null;)Kf(ie)}function F0(){for(;ie!==null&&!py();)Kf(ie)}function Kf(e){var t=Jf(e.alternate,e,$e);e.memoizedProps=e.pendingProps,t===null?Yf(e):ie=t,Tc.current=null}function Yf(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=R0(n,t,$e),n!==null){ie=n;return}}else{if(n=M0(n,t),n!==null){n.flags&=32767,ie=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ce=6,ie=null;return}}if(t=t.sibling,t!==null){ie=t;return}ie=t=e}while(t!==null);ce===0&&(ce=5)}function Mn(e,t,n){var r=O,o=lt.transition;try{lt.transition=null,O=1,q0(e,t,n,r)}finally{lt.transition=o,O=r}return null}function q0(e,t,n,r){do zr();while(pn!==null);if((M&6)!==0)throw Error(_(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(_(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(_y(e,a),e===ge&&(ie=ge=null,xe=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Qa||(Qa=!0,ep(ci,function(){return zr(),null})),a=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||a){a=lt.transition,lt.transition=null;var i=O;O=1;var l=M;M|=4,Tc.current=null,A0(e,n),$f(n,e),d0(zs),ui=!!Ns,zs=Ns=null,e.current=n,U0(n,e,o),gy(),M=l,O=i,lt.transition=a}else e.current=n;if(Qa&&(Qa=!1,pn=e,Di=o),a=e.pendingLanes,a===0&&(xn=null),vy(n.stateNode,r),Be(e,ne()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(Ii)throw Ii=!1,e=Xs,Xs=null,e;return(Di&1)!==0&&e.tag!==0&&zr(),a=e.pendingLanes,(a&1)!==0?e===Js?To++:(To=0,Js=e):To=0,Dn(),null}function zr(){if(pn!==null){var e=Pm(Di),t=lt.transition,n=O;try{if(lt.transition=null,O=16>e?16:e,pn===null)var r=!1;else{if(e=pn,pn=null,Di=0,(M&6)!==0)throw Error(_(331));var o=M;for(M|=4,L=e.current;L!==null;){var a=L,i=a.child;if((L.flags&16)!==0){var l=a.deletions;if(l!==null){for(var s=0;s<l.length;s++){var c=l[s];for(L=c;L!==null;){var m=L;switch(m.tag){case 0:case 11:case 15:Ro(8,m,a)}var u=m.child;if(u!==null)u.return=m,L=u;else for(;L!==null;){m=L;var g=m.sibling,h=m.return;if(qf(m),m===c){L=null;break}if(g!==null){g.return=h,L=g;break}L=h}}}var x=a.alternate;if(x!==null){var v=x.child;if(v!==null){x.child=null;do{var I=v.sibling;v.sibling=null,v=I}while(v!==null)}}L=a}}if((a.subtreeFlags&2064)!==0&&i!==null)i.return=a,L=i;else e:for(;L!==null;){if(a=L,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:Ro(9,a,a.return)}var f=a.sibling;if(f!==null){f.return=a.return,L=f;break e}L=a.return}}var d=e.current;for(L=d;L!==null;){i=L;var p=i.child;if((i.subtreeFlags&2064)!==0&&p!==null)p.return=i,L=p;else e:for(i=d;L!==null;){if(l=L,(l.flags&2048)!==0)try{switch(l.tag){case 0:case 11:case 15:Oi(9,l)}}catch(w){X(l,l.return,w)}if(l===i){L=null;break e}var y=l.sibling;if(y!==null){y.return=l.return,L=y;break e}L=l.return}}if(M=o,Dn(),zt&&typeof zt.onPostCommitFiberRoot=="function")try{zt.onPostCommitFiberRoot(Pi,e)}catch{}r=!0}return r}finally{O=n,lt.transition=t}}return!1}function rm(e,t,n){t=Or(n,t),t=Nf(e,t,1),e=bn(e,t,1),t=Re(),e!==null&&(Jo(e,1,t),Be(e,t))}function X(e,t,n){if(e.tag===3)rm(e,e,n);else for(;t!==null;){if(t.tag===3){rm(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(xn===null||!xn.has(r))){e=Or(n,e),e=zf(t,e,1),t=bn(t,e,1),e=Re(),t!==null&&(Jo(t,1,e),Be(t,e));break}}t=t.return}}function G0(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Re(),e.pingedLanes|=e.suspendedLanes&n,ge===e&&(xe&n)===n&&(ce===4||ce===3&&(xe&130023424)===xe&&500>ne()-Uc?On(e,0):Ac|=n),Be(e,t)}function Xf(e,t){t===0&&((e.mode&1)===0?t=1:(t=Ta,Ta<<=1,(Ta&130023424)===0&&(Ta=4194304)));var n=Re();e=Zt(e,t),e!==null&&(Jo(e,t,n),Be(e,n))}function V0(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Xf(e,n)}function $0(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(_(314))}r!==null&&r.delete(t),Xf(e,n)}var Jf;Jf=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Oe.current)Ue=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Ue=!1,z0(e,t,n);Ue=(e.flags&131072)!==0}else Ue=!1,W&&(t.flags&1048576)!==0&&nf(t,vi,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;ni(e,t),e=t.pendingProps;var o=Mr(t,Ee.current);Nr(t,n),o=Pc(null,t,r,e,o,n);var a=Nc();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,je(r)?(a=!0,hi(t)):a=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Sc(t),o.updater=Ui,t.stateNode=o,o._reactInternals=t,Fs(t,r,e,n),t=Vs(null,t,r,!0,a,n)):(t.tag=0,W&&a&&vc(t),ze(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(ni(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=H0(r),e=ht(r,e),o){case 0:t=Gs(null,t,r,e,n);break e;case 1:t=Hu(null,t,r,e,n);break e;case 11:t=$u(null,t,r,e,n);break e;case 14:t=Wu(null,t,r,ht(r.type,e),n);break e}throw Error(_(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:ht(r,o),Gs(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:ht(r,o),Hu(e,t,r,o,n);case 3:e:{if(Af(t),e===null)throw Error(_(387));r=t.pendingProps,a=t.memoizedState,o=a.element,cf(e,t),wi(t,r,null,n);var i=t.memoizedState;if(r=i.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){o=Or(Error(_(423)),t),t=Zu(e,t,r,n,o);break e}else if(r!==o){o=Or(Error(_(424)),t),t=Zu(e,t,r,n,o);break e}else for(We=vn(t.stateNode.containerInfo.firstChild),He=t,W=!0,vt=null,n=lf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Tr(),r===o){t=Qt(e,t,n);break e}ze(e,t,r,n)}t=t.child}return t;case 5:return df(t),e===null&&Os(t),r=t.type,o=t.pendingProps,a=e!==null?e.memoizedProps:null,i=o.children,Rs(r,o)?i=null:a!==null&&Rs(r,a)&&(t.flags|=32),Tf(e,t),ze(e,t,i,n),t.child;case 6:return e===null&&Os(t),null;case 13:return Uf(e,t,n);case 4:return Ic(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ar(t,null,r,n):ze(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:ht(r,o),$u(e,t,r,o,n);case 7:return ze(e,t,t.pendingProps,n),t.child;case 8:return ze(e,t,t.pendingProps.children,n),t.child;case 12:return ze(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,a=t.memoizedProps,i=o.value,q(bi,r._currentValue),r._currentValue=i,a!==null)if(wt(a.value,i)){if(a.children===o.children&&!Oe.current){t=Qt(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var l=a.dependencies;if(l!==null){i=a.child;for(var s=l.firstContext;s!==null;){if(s.context===r){if(a.tag===1){s=$t(-1,n&-n),s.tag=2;var c=a.updateQueue;if(c!==null){c=c.shared;var m=c.pending;m===null?s.next=s:(s.next=m.next,m.next=s),c.pending=s}}a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),js(a.return,n,t),l.lanes|=n;break}s=s.next}}else if(a.tag===10)i=a.type===t.type?null:a.child;else if(a.tag===18){if(i=a.return,i===null)throw Error(_(341));i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),js(i,n,t),i=a.sibling}else i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===t){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}ze(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Nr(t,n),o=st(o),r=r(o),t.flags|=1,ze(e,t,r,n),t.child;case 14:return r=t.type,o=ht(r,t.pendingProps),o=ht(r.type,o),Wu(e,t,r,o,n);case 15:return Rf(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:ht(r,o),ni(e,t),t.tag=1,je(r)?(e=!0,hi(t)):e=!1,Nr(t,n),Pf(t,r,o),Fs(t,r,o,n),Vs(null,t,r,!0,e,n);case 19:return Of(e,t,n);case 22:return Mf(e,t,n)}throw Error(_(156,t.tag))};function ep(e,t){return Im(e,t)}function W0(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function it(e,t,n,r){return new W0(e,t,n,r)}function Fc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function H0(e){if(typeof e=="function")return Fc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ic)return 11;if(e===lc)return 14}return 2}function kn(e,t){var n=e.alternate;return n===null?(n=it(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function ai(e,t,n,r,o,a){var i=2;if(r=e,typeof e=="function")Fc(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case hr:return jn(n.children,o,a,t);case ac:i=8,o|=8;break;case us:return e=it(12,n,t,o|2),e.elementType=us,e.lanes=a,e;case ms:return e=it(13,n,t,o),e.elementType=ms,e.lanes=a,e;case fs:return e=it(19,n,t,o),e.elementType=fs,e.lanes=a,e;case cm:return Bi(n,o,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case lm:i=10;break e;case sm:i=9;break e;case ic:i=11;break e;case lc:i=14;break e;case cn:i=16,r=null;break e}throw Error(_(130,e==null?e:typeof e,""))}return t=it(i,n,t,o),t.elementType=e,t.type=r,t.lanes=a,t}function jn(e,t,n,r){return e=it(7,e,r,t),e.lanes=n,e}function Bi(e,t,n,r){return e=it(22,e,r,t),e.elementType=cm,e.lanes=n,e.stateNode={isHidden:!1},e}function ss(e,t,n){return e=it(6,e,null,t),e.lanes=n,e}function cs(e,t,n){return t=it(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Z0(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wl(0),this.expirationTimes=Wl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wl(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function qc(e,t,n,r,o,a,i,l,s){return e=new Z0(e,t,n,l,s),t===1?(t=1,a===!0&&(t|=8)):t=0,a=it(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Sc(a),e}function Q0(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:gr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function tp(e){if(!e)return _n;e=e._reactInternals;e:{if(Wn(e)!==e||e.tag!==1)throw Error(_(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(je(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(_(171))}if(e.tag===1){var n=e.type;if(je(n))return ef(e,n,t)}return t}function np(e,t,n,r,o,a,i,l,s){return e=qc(n,r,!0,e,o,a,i,l,s),e.context=tp(null),n=e.current,r=Re(),o=wn(n),a=$t(r,o),a.callback=t??null,bn(n,a,o),e.current.lanes=o,Jo(e,o,r),Be(e,r),e}function Fi(e,t,n,r){var o=t.current,a=Re(),i=wn(o);return n=tp(n),t.context===null?t.context=n:t.pendingContext=n,t=$t(a,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=bn(o,t,i),e!==null&&(xt(e,o,i,a),Ja(e,o,i)),i}function Ei(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function om(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Gc(e,t){om(e,t),(e=e.alternate)&&om(e,t)}function K0(){return null}var rp=typeof reportError=="function"?reportError:function(e){console.error(e)};function Vc(e){this._internalRoot=e}qi.prototype.render=Vc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(_(409));Fi(e,t,null,null)};qi.prototype.unmount=Vc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Vn(function(){Fi(null,e,null,null)}),t[Ht]=null}};function qi(e){this._internalRoot=e}qi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Rm();e={blockedOn:null,target:e,priority:t};for(var n=0;n<un.length&&t!==0&&t<un[n].priority;n++);un.splice(n,0,e),n===0&&Tm(e)}};function $c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Gi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function am(){}function Y0(e,t,n,r,o){if(o){if(typeof r=="function"){var a=r;r=function(){var c=Ei(i);a.call(c)}}var i=np(t,r,e,0,null,!1,!1,"",am);return e._reactRootContainer=i,e[Ht]=i.current,Vo(e.nodeType===8?e.parentNode:e),Vn(),i}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var l=r;r=function(){var c=Ei(s);l.call(c)}}var s=qc(e,0,!1,null,null,!1,!1,"",am);return e._reactRootContainer=s,e[Ht]=s.current,Vo(e.nodeType===8?e.parentNode:e),Vn(function(){Fi(t,s,n,r)}),s}function Vi(e,t,n,r,o){var a=n._reactRootContainer;if(a){var i=a;if(typeof o=="function"){var l=o;o=function(){var s=Ei(i);l.call(s)}}Fi(t,i,e,o)}else i=Y0(n,t,e,o,r);return Ei(i)}Nm=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=So(t.pendingLanes);n!==0&&(dc(t,n|1),Be(t,ne()),(M&6)===0&&(jr=ne()+500,Dn()))}break;case 13:Vn(function(){var r=Zt(e,1);if(r!==null){var o=Re();xt(r,e,1,o)}}),Gc(e,1)}};uc=function(e){if(e.tag===13){var t=Zt(e,134217728);if(t!==null){var n=Re();xt(t,e,134217728,n)}Gc(e,134217728)}};zm=function(e){if(e.tag===13){var t=wn(e),n=Zt(e,t);if(n!==null){var r=Re();xt(n,e,t,r)}Gc(e,t)}};Rm=function(){return O};Mm=function(e,t){var n=O;try{return O=e,t()}finally{O=n}};Cs=function(e,t,n){switch(t){case"input":if(hs(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=Mi(r);if(!o)throw Error(_(90));um(r),hs(r,o)}}}break;case"textarea":fm(e,n);break;case"select":t=n.value,t!=null&&Dr(e,!!n.multiple,t,!1)}};xm=Oc;wm=Vn;var X0={usingClientEntryPoint:!1,Events:[ta,xr,Mi,vm,bm,Oc]},wo={findFiberByHostInstance:Tn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},J0={bundleType:wo.bundleType,version:wo.version,rendererPackageName:wo.rendererPackageName,rendererConfig:wo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Kt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=_m(e),e===null?null:e.stateNode},findFiberByHostInstance:wo.findFiberByHostInstance||K0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ko=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ko.isDisabled&&ko.supportsFiber))try{Pi=ko.inject(J0),zt=ko}catch{}var ko;Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=X0;Ke.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$c(t))throw Error(_(200));return Q0(e,t,null,n)};Ke.createRoot=function(e,t){if(!$c(e))throw Error(_(299));var n=!1,r="",o=rp;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=qc(e,1,!1,null,null,n,!1,r,o),e[Ht]=t.current,Vo(e.nodeType===8?e.parentNode:e),new Vc(t)};Ke.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(_(188)):(e=Object.keys(e).join(","),Error(_(268,e)));return e=_m(t),e=e===null?null:e.stateNode,e};Ke.flushSync=function(e){return Vn(e)};Ke.hydrate=function(e,t,n){if(!Gi(t))throw Error(_(200));return Vi(null,e,t,!0,n)};Ke.hydrateRoot=function(e,t,n){if(!$c(e))throw Error(_(405));var r=n!=null&&n.hydratedSources||null,o=!1,a="",i=rp;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=np(t,null,e,1,n??null,o,!1,a,i),e[Ht]=t.current,Vo(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new qi(t)};Ke.render=function(e,t,n){if(!Gi(t))throw Error(_(200));return Vi(null,e,t,!1,n)};Ke.unmountComponentAtNode=function(e){if(!Gi(e))throw Error(_(40));return e._reactRootContainer?(Vn(function(){Vi(null,null,e,!1,function(){e._reactRootContainer=null,e[Ht]=null})}),!0):!1};Ke.unstable_batchedUpdates=Oc;Ke.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Gi(n))throw Error(_(200));if(e==null||e._reactInternals===void 0)throw Error(_(38));return Vi(e,t,n,!1,r)};Ke.version="18.3.1-next-f1338f8080-20240426"});var Wc=Bt((ox,ip)=>{"use strict";function ap(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ap)}catch(e){console.error(e)}}ap(),ip.exports=op()});var sp=Bt(Hc=>{"use strict";var lp=Wc();Hc.createRoot=lp.createRoot,Hc.hydrateRoot=lp.hydrateRoot;var ax});var Ig=Bt(ml=>{"use strict";var hb=te(),yb=Symbol.for("react.element"),vb=Symbol.for("react.fragment"),bb=Object.prototype.hasOwnProperty,xb=hb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,wb={key:!0,ref:!0,__self:!0,__source:!0};function Sg(e,t,n){var r,o={},a=null,i=null;n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)bb.call(t,r)&&!wb.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:yb,type:e,key:a,ref:i,props:o,_owner:xb.current}}ml.Fragment=vb;ml.jsx=Sg;ml.jsxs=Sg});var R=Bt((Yx,Dg)=>{"use strict";Dg.exports=Ig()});var xh=P(sp(),1);var ut=P(te(),1);var b=P(te()),Xn=P(Wc());var re=P(te());function dp(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return(0,re.useMemo)(()=>r=>{t.forEach(o=>o(r))},t)}var ra=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function Hn(e){let t=Object.prototype.toString.call(e);return t==="[object Window]"||t==="[object global]"}function $i(e){return"nodeType"in e}function Pe(e){var t,n;return e?Hn(e)?e:$i(e)&&(t=(n=e.ownerDocument)==null?void 0:n.defaultView)!=null?t:window:window}function Wi(e){let{Document:t}=Pe(e);return e instanceof t}function qr(e){return Hn(e)?!1:e instanceof Pe(e).HTMLElement}function Qc(e){return e instanceof Pe(e).SVGElement}function Zn(e){return e?Hn(e)?e.document:$i(e)?Wi(e)?e:qr(e)||Qc(e)?e.ownerDocument:document:document:document}var Xe=ra?re.useLayoutEffect:re.useEffect;function oa(e){let t=(0,re.useRef)(e);return Xe(()=>{t.current=e}),(0,re.useCallback)(function(){for(var n=arguments.length,r=new Array(n),o=0;o<n;o++)r[o]=arguments[o];return t.current==null?void 0:t.current(...r)},[])}function up(){let e=(0,re.useRef)(null),t=(0,re.useCallback)((r,o)=>{e.current=setInterval(r,o)},[]),n=(0,re.useCallback)(()=>{e.current!==null&&(clearInterval(e.current),e.current=null)},[]);return[t,n]}function Gr(e,t){t===void 0&&(t=[e]);let n=(0,re.useRef)(e);return Xe(()=>{n.current!==e&&(n.current=e)},t),n}function Vr(e,t){let n=(0,re.useRef)();return(0,re.useMemo)(()=>{let r=e(n.current);return n.current=r,r},[...t])}function aa(e){let t=oa(e),n=(0,re.useRef)(null),r=(0,re.useCallback)(o=>{o!==n.current&&t?.(o,n.current),n.current=o},[]);return[n,r]}function ia(e){let t=(0,re.useRef)();return(0,re.useEffect)(()=>{t.current=e},[e]),t.current}var Zc={};function Qn(e,t){return(0,re.useMemo)(()=>{if(t)return t;let n=Zc[e]==null?0:Zc[e]+1;return Zc[e]=n,e+"-"+n},[e,t])}function mp(e){return function(t){for(var n=arguments.length,r=new Array(n>1?n-1:0),o=1;o<n;o++)r[o-1]=arguments[o];return r.reduce((a,i)=>{let l=Object.entries(i);for(let[s,c]of l){let m=a[s];m!=null&&(a[s]=m+e*c)}return a},{...t})}}var Kn=mp(1),$r=mp(-1);function ev(e){return"clientX"in e&&"clientY"in e}function Wr(e){if(!e)return!1;let{KeyboardEvent:t}=Pe(e.target);return t&&e instanceof t}function tv(e){if(!e)return!1;let{TouchEvent:t}=Pe(e.target);return t&&e instanceof t}function la(e){if(tv(e)){if(e.touches&&e.touches.length){let{clientX:t,clientY:n}=e.touches[0];return{x:t,y:n}}else if(e.changedTouches&&e.changedTouches.length){let{clientX:t,clientY:n}=e.changedTouches[0];return{x:t,y:n}}}return ev(e)?{x:e.clientX,y:e.clientY}:null}var Ye=Object.freeze({Translate:{toString(e){if(!e)return;let{x:t,y:n}=e;return"translate3d("+(t?Math.round(t):0)+"px, "+(n?Math.round(n):0)+"px, 0)"}},Scale:{toString(e){if(!e)return;let{scaleX:t,scaleY:n}=e;return"scaleX("+t+") scaleY("+n+")"}},Transform:{toString(e){if(e)return[Ye.Translate.toString(e),Ye.Scale.toString(e)].join(" ")}},Transition:{toString(e){let{property:t,duration:n,easing:r}=e;return t+" "+n+"ms "+r}}}),cp="a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";function fp(e){return e.matches(cp)?e:e.querySelector(cp)}var Yn=P(te()),nv={display:"none"};function pp(e){let{id:t,value:n}=e;return Yn.default.createElement("div",{id:t,style:nv},n)}function gp(e){let{id:t,announcement:n,ariaLiveType:r="assertive"}=e,o={position:"fixed",top:0,left:0,width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0 0 0 0)",clipPath:"inset(100%)",whiteSpace:"nowrap"};return Yn.default.createElement("div",{id:t,style:o,role:"status","aria-live":r,"aria-atomic":!0},n)}function hp(){let[e,t]=(0,Yn.useState)("");return{announce:(0,Yn.useCallback)(r=>{r!=null&&t(r)},[]),announcement:e}}var Lp=(0,b.createContext)(null);function rd(e){let t=(0,b.useContext)(Lp);(0,b.useEffect)(()=>{if(!t)throw new Error("useDndMonitor must be used within a children of <DndContext>");return t(e)},[e,t])}function rv(){let[e]=(0,b.useState)(()=>new Set),t=(0,b.useCallback)(r=>(e.add(r),()=>e.delete(r)),[e]);return[(0,b.useCallback)(r=>{let{type:o,event:a}=r;e.forEach(i=>{var l;return(l=i[o])==null?void 0:l.call(i,a)})},[e]),t]}var ov={draggable:`
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `},av={onDragStart(e){let{active:t}=e;return"Picked up draggable item "+t.id+"."},onDragOver(e){let{active:t,over:n}=e;return n?"Draggable item "+t.id+" was moved over droppable area "+n.id+".":"Draggable item "+t.id+" is no longer over a droppable area."},onDragEnd(e){let{active:t,over:n}=e;return n?"Draggable item "+t.id+" was dropped over droppable area "+n.id:"Draggable item "+t.id+" was dropped."},onDragCancel(e){let{active:t}=e;return"Dragging was cancelled. Draggable item "+t.id+" was dropped."}};function iv(e){let{announcements:t=av,container:n,hiddenTextDescribedById:r,screenReaderInstructions:o=ov}=e,{announce:a,announcement:i}=hp(),l=Qn("DndLiveRegion"),[s,c]=(0,b.useState)(!1);if((0,b.useEffect)(()=>{c(!0)},[]),rd((0,b.useMemo)(()=>({onDragStart(u){let{active:g}=u;a(t.onDragStart({active:g}))},onDragMove(u){let{active:g,over:h}=u;t.onDragMove&&a(t.onDragMove({active:g,over:h}))},onDragOver(u){let{active:g,over:h}=u;a(t.onDragOver({active:g,over:h}))},onDragEnd(u){let{active:g,over:h}=u;a(t.onDragEnd({active:g,over:h}))},onDragCancel(u){let{active:g,over:h}=u;a(t.onDragCancel({active:g,over:h}))}}),[a,t])),!s)return null;let m=b.default.createElement(b.default.Fragment,null,b.default.createElement(pp,{id:r,value:o.draggable}),b.default.createElement(gp,{id:l,announcement:i}));return n?(0,Xn.createPortal)(m,n):m}var de;(function(e){e.DragStart="dragStart",e.DragMove="dragMove",e.DragEnd="dragEnd",e.DragCancel="dragCancel",e.DragOver="dragOver",e.RegisterDroppable="registerDroppable",e.SetDroppableDisabled="setDroppableDisabled",e.UnregisterDroppable="unregisterDroppable"})(de||(de={}));function Zi(){}function Ki(e,t){return(0,b.useMemo)(()=>({sensor:e,options:t??{}}),[e,t])}function Ep(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return(0,b.useMemo)(()=>[...t].filter(r=>r!=null),[...t])}var kt=Object.freeze({x:0,y:0});function lv(e,t){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function sv(e,t){let n=la(e);if(!n)return"0 0";let r={x:(n.x-t.left)/t.width*100,y:(n.y-t.top)/t.height*100};return r.x+"% "+r.y+"%"}function cv(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return n-r}function dv(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return r-n}function uv(e){let{left:t,top:n,height:r,width:o}=e;return[{x:t,y:n},{x:t+o,y:n},{x:t,y:n+r},{x:t+o,y:n+r}]}function Pp(e,t){if(!e||e.length===0)return null;let[n]=e;return t?n[t]:n}function mv(e,t){let n=Math.max(t.top,e.top),r=Math.max(t.left,e.left),o=Math.min(t.left+t.width,e.left+e.width),a=Math.min(t.top+t.height,e.top+e.height),i=o-r,l=a-n;if(r<o&&n<a){let s=t.width*t.height,c=e.width*e.height,m=i*l,u=m/(s+c-m);return Number(u.toFixed(4))}return 0}var fv=e=>{let{collisionRect:t,droppableRects:n,droppableContainers:r}=e,o=[];for(let a of r){let{id:i}=a,l=n.get(i);if(l){let s=mv(l,t);s>0&&o.push({id:i,data:{droppableContainer:a,value:s}})}}return o.sort(dv)};function pv(e,t){let{top:n,left:r,bottom:o,right:a}=t;return n<=e.y&&e.y<=o&&r<=e.x&&e.x<=a}var Np=e=>{let{droppableContainers:t,droppableRects:n,pointerCoordinates:r}=e;if(!r)return[];let o=[];for(let a of t){let{id:i}=a,l=n.get(i);if(l&&pv(r,l)){let c=uv(l).reduce((u,g)=>u+lv(r,g),0),m=Number((c/4).toFixed(4));o.push({id:i,data:{droppableContainer:a,value:m}})}}return o.sort(cv)};function gv(e,t,n){return{...e,scaleX:t&&n?t.width/n.width:1,scaleY:t&&n?t.height/n.height:1}}function zp(e,t){return e&&t?{x:e.left-t.left,y:e.top-t.top}:kt}function hv(e){return function(n){for(var r=arguments.length,o=new Array(r>1?r-1:0),a=1;a<r;a++)o[a-1]=arguments[a];return o.reduce((i,l)=>({...i,top:i.top+e*l.y,bottom:i.bottom+e*l.y,left:i.left+e*l.x,right:i.right+e*l.x}),{...n})}}var yv=hv(1);function Rp(e){if(e.startsWith("matrix3d(")){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}else if(e.startsWith("matrix(")){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}function vv(e,t,n){let r=Rp(t);if(!r)return e;let{scaleX:o,scaleY:a,x:i,y:l}=r,s=e.left-i-(1-o)*parseFloat(n),c=e.top-l-(1-a)*parseFloat(n.slice(n.indexOf(" ")+1)),m=o?e.width/o:e.width,u=a?e.height/a:e.height;return{width:m,height:u,top:c,right:s+m,bottom:c+u,left:s}}var bv={ignoreTransform:!1};function nr(e,t){t===void 0&&(t=bv);let n=e.getBoundingClientRect();if(t.ignoreTransform){let{transform:c,transformOrigin:m}=Pe(e).getComputedStyle(e);c&&(n=vv(n,c,m))}let{top:r,left:o,width:a,height:i,bottom:l,right:s}=n;return{top:r,left:o,width:a,height:i,bottom:l,right:s}}function yp(e){return nr(e,{ignoreTransform:!0})}function xv(e){let t=e.innerWidth,n=e.innerHeight;return{top:0,left:0,right:t,bottom:n,width:t,height:n}}function wv(e,t){return t===void 0&&(t=Pe(e).getComputedStyle(e)),t.position==="fixed"}function kv(e,t){t===void 0&&(t=Pe(e).getComputedStyle(e));let n=/(auto|scroll|overlay)/;return["overflow","overflowX","overflowY"].some(o=>{let a=t[o];return typeof a=="string"?n.test(a):!1})}function Yi(e,t){let n=[];function r(o){if(t!=null&&n.length>=t||!o)return n;if(Wi(o)&&o.scrollingElement!=null&&!n.includes(o.scrollingElement))return n.push(o.scrollingElement),n;if(!qr(o)||Qc(o)||n.includes(o))return n;let a=Pe(e).getComputedStyle(o);return o!==e&&kv(o,a)&&n.push(o),wv(o,a)?n:r(o.parentNode)}return e?r(e):n}function Mp(e){let[t]=Yi(e,1);return t??null}function Kc(e){return!ra||!e?null:Hn(e)?e:$i(e)?Wi(e)||e===Zn(e).scrollingElement?window:qr(e)?e:null:null}function Tp(e){return Hn(e)?e.scrollX:e.scrollLeft}function Ap(e){return Hn(e)?e.scrollY:e.scrollTop}function Jc(e){return{x:Tp(e),y:Ap(e)}}var he;(function(e){e[e.Forward=1]="Forward",e[e.Backward=-1]="Backward"})(he||(he={}));function Up(e){return!ra||!e?!1:e===document.scrollingElement}function Op(e){let t={x:0,y:0},n=Up(e)?{height:window.innerHeight,width:window.innerWidth}:{height:e.clientHeight,width:e.clientWidth},r={x:e.scrollWidth-n.width,y:e.scrollHeight-n.height},o=e.scrollTop<=t.y,a=e.scrollLeft<=t.x,i=e.scrollTop>=r.y,l=e.scrollLeft>=r.x;return{isTop:o,isLeft:a,isBottom:i,isRight:l,maxScroll:r,minScroll:t}}var Cv={x:.2,y:.2};function _v(e,t,n,r,o){let{top:a,left:i,right:l,bottom:s}=n;r===void 0&&(r=10),o===void 0&&(o=Cv);let{isTop:c,isBottom:m,isLeft:u,isRight:g}=Op(e),h={x:0,y:0},x={x:0,y:0},v={height:t.height*o.y,width:t.width*o.x};return!c&&a<=t.top+v.height?(h.y=he.Backward,x.y=r*Math.abs((t.top+v.height-a)/v.height)):!m&&s>=t.bottom-v.height&&(h.y=he.Forward,x.y=r*Math.abs((t.bottom-v.height-s)/v.height)),!g&&l>=t.right-v.width?(h.x=he.Forward,x.x=r*Math.abs((t.right-v.width-l)/v.width)):!u&&i<=t.left+v.width&&(h.x=he.Backward,x.x=r*Math.abs((t.left+v.width-i)/v.width)),{direction:h,speed:x}}function Sv(e){if(e===document.scrollingElement){let{innerWidth:a,innerHeight:i}=window;return{top:0,left:0,right:a,bottom:i,width:a,height:i}}let{top:t,left:n,right:r,bottom:o}=e.getBoundingClientRect();return{top:t,left:n,right:r,bottom:o,width:e.clientWidth,height:e.clientHeight}}function jp(e){return e.reduce((t,n)=>Kn(t,Jc(n)),kt)}function Iv(e){return e.reduce((t,n)=>t+Tp(n),0)}function Dv(e){return e.reduce((t,n)=>t+Ap(n),0)}function Bp(e,t){if(t===void 0&&(t=nr),!e)return;let{top:n,left:r,bottom:o,right:a}=t(e);Mp(e)&&(o<=0||a<=0||n>=window.innerHeight||r>=window.innerWidth)&&e.scrollIntoView({block:"center",inline:"center"})}var Lv=[["x",["left","right"],Iv],["y",["top","bottom"],Dv]],ca=class{constructor(t,n){this.rect=void 0,this.width=void 0,this.height=void 0,this.top=void 0,this.bottom=void 0,this.right=void 0,this.left=void 0;let r=Yi(n),o=jp(r);this.rect={...t},this.width=t.width,this.height=t.height;for(let[a,i,l]of Lv)for(let s of i)Object.defineProperty(this,s,{get:()=>{let c=l(r),m=o[a]-c;return this.rect[s]+m},enumerable:!0});Object.defineProperty(this,"rect",{enumerable:!1})}},Jn=class{constructor(t){this.target=void 0,this.listeners=[],this.removeAll=()=>{this.listeners.forEach(n=>{var r;return(r=this.target)==null?void 0:r.removeEventListener(...n)})},this.target=t}add(t,n,r){var o;(o=this.target)==null||o.addEventListener(t,n,r),this.listeners.push([t,n,r])}};function Ev(e){let{EventTarget:t}=Pe(e);return e instanceof t?e:Zn(e)}function Yc(e,t){let n=Math.abs(e.x),r=Math.abs(e.y);return typeof t=="number"?Math.sqrt(n**2+r**2)>t:"x"in t&&"y"in t?n>t.x&&r>t.y:"x"in t?n>t.x:"y"in t?r>t.y:!1}var dt;(function(e){e.Click="click",e.DragStart="dragstart",e.Keydown="keydown",e.ContextMenu="contextmenu",e.Resize="resize",e.SelectionChange="selectionchange",e.VisibilityChange="visibilitychange"})(dt||(dt={}));function vp(e){e.preventDefault()}function Pv(e){e.stopPropagation()}var U;(function(e){e.Space="Space",e.Down="ArrowDown",e.Right="ArrowRight",e.Left="ArrowLeft",e.Up="ArrowUp",e.Esc="Escape",e.Enter="Enter",e.Tab="Tab"})(U||(U={}));var Fp={start:[U.Space,U.Enter],cancel:[U.Esc],end:[U.Space,U.Enter,U.Tab]},Nv=(e,t)=>{let{currentCoordinates:n}=t;switch(e.code){case U.Right:return{...n,x:n.x+25};case U.Left:return{...n,x:n.x-25};case U.Down:return{...n,y:n.y+25};case U.Up:return{...n,y:n.y-25}}},Hr=class{constructor(t){this.props=void 0,this.autoScrollEnabled=!1,this.referenceCoordinates=void 0,this.listeners=void 0,this.windowListeners=void 0,this.props=t;let{event:{target:n}}=t;this.props=t,this.listeners=new Jn(Zn(n)),this.windowListeners=new Jn(Pe(n)),this.handleKeyDown=this.handleKeyDown.bind(this),this.handleCancel=this.handleCancel.bind(this),this.attach()}attach(){this.handleStart(),this.windowListeners.add(dt.Resize,this.handleCancel),this.windowListeners.add(dt.VisibilityChange,this.handleCancel),setTimeout(()=>this.listeners.add(dt.Keydown,this.handleKeyDown))}handleStart(){let{activeNode:t,onStart:n}=this.props,r=t.node.current;r&&Bp(r),n(kt)}handleKeyDown(t){if(Wr(t)){let{active:n,context:r,options:o}=this.props,{keyboardCodes:a=Fp,coordinateGetter:i=Nv,scrollBehavior:l="smooth"}=o,{code:s}=t;if(a.end.includes(s)){this.handleEnd(t);return}if(a.cancel.includes(s)){this.handleCancel(t);return}let{collisionRect:c}=r.current,m=c?{x:c.left,y:c.top}:kt;this.referenceCoordinates||(this.referenceCoordinates=m);let u=i(t,{active:n,context:r.current,currentCoordinates:m});if(u){let g=$r(u,m),h={x:0,y:0},{scrollableAncestors:x}=r.current;for(let v of x){let I=t.code,{isTop:f,isRight:d,isLeft:p,isBottom:y,maxScroll:w,minScroll:C}=Op(v),k=Sv(v),S={x:Math.min(I===U.Right?k.right-k.width/2:k.right,Math.max(I===U.Right?k.left:k.left+k.width/2,u.x)),y:Math.min(I===U.Down?k.bottom-k.height/2:k.bottom,Math.max(I===U.Down?k.top:k.top+k.height/2,u.y))},E=I===U.Right&&!d||I===U.Left&&!p,D=I===U.Down&&!y||I===U.Up&&!f;if(E&&S.x!==u.x){let N=v.scrollLeft+g.x,ue=I===U.Right&&N<=w.x||I===U.Left&&N>=C.x;if(ue&&!g.y){v.scrollTo({left:N,behavior:l});return}ue?h.x=v.scrollLeft-N:h.x=I===U.Right?v.scrollLeft-w.x:v.scrollLeft-C.x,h.x&&v.scrollBy({left:-h.x,behavior:l});break}else if(D&&S.y!==u.y){let N=v.scrollTop+g.y,ue=I===U.Down&&N<=w.y||I===U.Up&&N>=C.y;if(ue&&!g.x){v.scrollTo({top:N,behavior:l});return}ue?h.y=v.scrollTop-N:h.y=I===U.Down?v.scrollTop-w.y:v.scrollTop-C.y,h.y&&v.scrollBy({top:-h.y,behavior:l});break}}this.handleMove(t,Kn($r(u,this.referenceCoordinates),h))}}}handleMove(t,n){let{onMove:r}=this.props;t.preventDefault(),r(n)}handleEnd(t){let{onEnd:n}=this.props;t.preventDefault(),this.detach(),n()}handleCancel(t){let{onCancel:n}=this.props;t.preventDefault(),this.detach(),n()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll()}};Hr.activators=[{eventName:"onKeyDown",handler:(e,t,n)=>{let{keyboardCodes:r=Fp,onActivation:o}=t,{active:a}=n,{code:i}=e.nativeEvent;if(r.start.includes(i)){let l=a.activatorNode.current;return l&&e.target!==l?!1:(e.preventDefault(),o?.({event:e.nativeEvent}),!0)}return!1}}];function bp(e){return!!(e&&"distance"in e)}function xp(e){return!!(e&&"delay"in e)}var da=class{constructor(t,n,r){var o;r===void 0&&(r=Ev(t.event.target)),this.props=void 0,this.events=void 0,this.autoScrollEnabled=!0,this.document=void 0,this.activated=!1,this.initialCoordinates=void 0,this.timeoutId=null,this.listeners=void 0,this.documentListeners=void 0,this.windowListeners=void 0,this.props=t,this.events=n;let{event:a}=t,{target:i}=a;this.props=t,this.events=n,this.document=Zn(i),this.documentListeners=new Jn(this.document),this.listeners=new Jn(r),this.windowListeners=new Jn(Pe(i)),this.initialCoordinates=(o=la(a))!=null?o:kt,this.handleStart=this.handleStart.bind(this),this.handleMove=this.handleMove.bind(this),this.handleEnd=this.handleEnd.bind(this),this.handleCancel=this.handleCancel.bind(this),this.handleKeydown=this.handleKeydown.bind(this),this.removeTextSelection=this.removeTextSelection.bind(this),this.attach()}attach(){let{events:t,props:{options:{activationConstraint:n,bypassActivationConstraint:r}}}=this;if(this.listeners.add(t.move.name,this.handleMove,{passive:!1}),this.listeners.add(t.end.name,this.handleEnd),t.cancel&&this.listeners.add(t.cancel.name,this.handleCancel),this.windowListeners.add(dt.Resize,this.handleCancel),this.windowListeners.add(dt.DragStart,vp),this.windowListeners.add(dt.VisibilityChange,this.handleCancel),this.windowListeners.add(dt.ContextMenu,vp),this.documentListeners.add(dt.Keydown,this.handleKeydown),n){if(r!=null&&r({event:this.props.event,activeNode:this.props.activeNode,options:this.props.options}))return this.handleStart();if(xp(n)){this.timeoutId=setTimeout(this.handleStart,n.delay),this.handlePending(n);return}if(bp(n)){this.handlePending(n);return}}this.handleStart()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll(),setTimeout(this.documentListeners.removeAll,50),this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null)}handlePending(t,n){let{active:r,onPending:o}=this.props;o(r,t,this.initialCoordinates,n)}handleStart(){let{initialCoordinates:t}=this,{onStart:n}=this.props;t&&(this.activated=!0,this.documentListeners.add(dt.Click,Pv,{capture:!0}),this.removeTextSelection(),this.documentListeners.add(dt.SelectionChange,this.removeTextSelection),n(t))}handleMove(t){var n;let{activated:r,initialCoordinates:o,props:a}=this,{onMove:i,options:{activationConstraint:l}}=a;if(!o)return;let s=(n=la(t))!=null?n:kt,c=$r(o,s);if(!r&&l){if(bp(l)){if(l.tolerance!=null&&Yc(c,l.tolerance))return this.handleCancel();if(Yc(c,l.distance))return this.handleStart()}if(xp(l)&&Yc(c,l.tolerance))return this.handleCancel();this.handlePending(l,c);return}t.cancelable&&t.preventDefault(),i(s)}handleEnd(){let{onAbort:t,onEnd:n}=this.props;this.detach(),this.activated||t(this.props.active),n()}handleCancel(){let{onAbort:t,onCancel:n}=this.props;this.detach(),this.activated||t(this.props.active),n()}handleKeydown(t){t.code===U.Esc&&this.handleCancel()}removeTextSelection(){var t;(t=this.document.getSelection())==null||t.removeAllRanges()}},zv={cancel:{name:"pointercancel"},move:{name:"pointermove"},end:{name:"pointerup"}},tr=class extends da{constructor(t){let{event:n}=t,r=Zn(n.target);super(t,zv,r)}};tr.activators=[{eventName:"onPointerDown",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return!n.isPrimary||n.button!==0?!1:(r?.({event:n}),!0)}}];var Rv={move:{name:"mousemove"},end:{name:"mouseup"}},ed;(function(e){e[e.RightClick=2]="RightClick"})(ed||(ed={}));var td=class extends da{constructor(t){super(t,Rv,Zn(t.event.target))}};td.activators=[{eventName:"onMouseDown",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return n.button===ed.RightClick?!1:(r?.({event:n}),!0)}}];var Xc={cancel:{name:"touchcancel"},move:{name:"touchmove"},end:{name:"touchend"}},Zr=class extends da{constructor(t){super(t,Xc)}static setup(){return window.addEventListener(Xc.move.name,t,{capture:!1,passive:!1}),function(){window.removeEventListener(Xc.move.name,t)};function t(){}}};Zr.activators=[{eventName:"onTouchStart",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t,{touches:o}=n;return o.length>1?!1:(r?.({event:n}),!0)}}];var sa;(function(e){e[e.Pointer=0]="Pointer",e[e.DraggableRect=1]="DraggableRect"})(sa||(sa={}));var Qi;(function(e){e[e.TreeOrder=0]="TreeOrder",e[e.ReversedTreeOrder=1]="ReversedTreeOrder"})(Qi||(Qi={}));function Mv(e){let{acceleration:t,activator:n=sa.Pointer,canScroll:r,draggingRect:o,enabled:a,interval:i=5,order:l=Qi.TreeOrder,pointerCoordinates:s,scrollableAncestors:c,scrollableAncestorRects:m,delta:u,threshold:g}=e,h=Av({delta:u,disabled:!a}),[x,v]=up(),I=(0,b.useRef)({x:0,y:0}),f=(0,b.useRef)({x:0,y:0}),d=(0,b.useMemo)(()=>{switch(n){case sa.Pointer:return s?{top:s.y,bottom:s.y,left:s.x,right:s.x}:null;case sa.DraggableRect:return o}},[n,o,s]),p=(0,b.useRef)(null),y=(0,b.useCallback)(()=>{let C=p.current;if(!C)return;let k=I.current.x*f.current.x,S=I.current.y*f.current.y;C.scrollBy(k,S)},[]),w=(0,b.useMemo)(()=>l===Qi.TreeOrder?[...c].reverse():c,[l,c]);(0,b.useEffect)(()=>{if(!a||!c.length||!d){v();return}for(let C of w){if(r?.(C)===!1)continue;let k=c.indexOf(C),S=m[k];if(!S)continue;let{direction:E,speed:D}=_v(C,S,d,t,g);for(let N of["x","y"])h[N][E[N]]||(D[N]=0,E[N]=0);if(D.x>0||D.y>0){v(),p.current=C,x(y,i),I.current=D,f.current=E;return}}I.current={x:0,y:0},f.current={x:0,y:0},v()},[t,y,r,v,a,i,JSON.stringify(d),JSON.stringify(h),x,c,w,m,JSON.stringify(g)])}var Tv={x:{[he.Backward]:!1,[he.Forward]:!1},y:{[he.Backward]:!1,[he.Forward]:!1}};function Av(e){let{delta:t,disabled:n}=e,r=ia(t);return Vr(o=>{if(n||!r||!o)return Tv;let a={x:Math.sign(t.x-r.x),y:Math.sign(t.y-r.y)};return{x:{[he.Backward]:o.x[he.Backward]||a.x===-1,[he.Forward]:o.x[he.Forward]||a.x===1},y:{[he.Backward]:o.y[he.Backward]||a.y===-1,[he.Forward]:o.y[he.Forward]||a.y===1}}},[n,t,r])}function Uv(e,t){let n=t!=null?e.get(t):void 0,r=n?n.node.current:null;return Vr(o=>{var a;return t==null?null:(a=r??o)!=null?a:null},[r,t])}function Ov(e,t){return(0,b.useMemo)(()=>e.reduce((n,r)=>{let{sensor:o}=r,a=o.activators.map(i=>({eventName:i.eventName,handler:t(i.handler,r)}));return[...n,...a]},[]),[e,t])}var ua;(function(e){e[e.Always=0]="Always",e[e.BeforeDragging=1]="BeforeDragging",e[e.WhileDragging=2]="WhileDragging"})(ua||(ua={}));var nd;(function(e){e.Optimized="optimized"})(nd||(nd={}));var wp=new Map;function jv(e,t){let{dragging:n,dependencies:r,config:o}=t,[a,i]=(0,b.useState)(null),{frequency:l,measure:s,strategy:c}=o,m=(0,b.useRef)(e),u=I(),g=Gr(u),h=(0,b.useCallback)(function(f){f===void 0&&(f=[]),!g.current&&i(d=>d===null?f:d.concat(f.filter(p=>!d.includes(p))))},[g]),x=(0,b.useRef)(null),v=Vr(f=>{if(u&&!n)return wp;if(!f||f===wp||m.current!==e||a!=null){let d=new Map;for(let p of e){if(!p)continue;if(a&&a.length>0&&!a.includes(p.id)&&p.rect.current){d.set(p.id,p.rect.current);continue}let y=p.node.current,w=y?new ca(s(y),y):null;p.rect.current=w,w&&d.set(p.id,w)}return d}return f},[e,a,n,u,s]);return(0,b.useEffect)(()=>{m.current=e},[e]),(0,b.useEffect)(()=>{u||h()},[n,u]),(0,b.useEffect)(()=>{a&&a.length>0&&i(null)},[JSON.stringify(a)]),(0,b.useEffect)(()=>{u||typeof l!="number"||x.current!==null||(x.current=setTimeout(()=>{h(),x.current=null},l))},[l,u,h,...r]),{droppableRects:v,measureDroppableContainers:h,measuringScheduled:a!=null};function I(){switch(c){case ua.Always:return!1;case ua.BeforeDragging:return n;default:return!n}}}function od(e,t){return Vr(n=>e?n||(typeof t=="function"?t(e):e):null,[t,e])}function Bv(e,t){return od(e,t)}function Fv(e){let{callback:t,disabled:n}=e,r=oa(t),o=(0,b.useMemo)(()=>{if(n||typeof window>"u"||typeof window.MutationObserver>"u")return;let{MutationObserver:a}=window;return new a(r)},[r,n]);return(0,b.useEffect)(()=>()=>o?.disconnect(),[o]),o}function Xi(e){let{callback:t,disabled:n}=e,r=oa(t),o=(0,b.useMemo)(()=>{if(n||typeof window>"u"||typeof window.ResizeObserver>"u")return;let{ResizeObserver:a}=window;return new a(r)},[n]);return(0,b.useEffect)(()=>()=>o?.disconnect(),[o]),o}function qv(e){return new ca(nr(e),e)}function kp(e,t,n){t===void 0&&(t=qv);let[r,o]=(0,b.useState)(null);function a(){o(s=>{if(!e)return null;if(e.isConnected===!1){var c;return(c=s??n)!=null?c:null}let m=t(e);return JSON.stringify(s)===JSON.stringify(m)?s:m})}let i=Fv({callback(s){if(e)for(let c of s){let{type:m,target:u}=c;if(m==="childList"&&u instanceof HTMLElement&&u.contains(e)){a();break}}}}),l=Xi({callback:a});return Xe(()=>{a(),e?(l?.observe(e),i?.observe(document.body,{childList:!0,subtree:!0})):(l?.disconnect(),i?.disconnect())},[e]),r}function Gv(e){let t=od(e);return zp(e,t)}var Cp=[];function Vv(e){let t=(0,b.useRef)(e),n=Vr(r=>e?r&&r!==Cp&&e&&t.current&&e.parentNode===t.current.parentNode?r:Yi(e):Cp,[e]);return(0,b.useEffect)(()=>{t.current=e},[e]),n}function $v(e){let[t,n]=(0,b.useState)(null),r=(0,b.useRef)(e),o=(0,b.useCallback)(a=>{let i=Kc(a.target);i&&n(l=>l?(l.set(i,Jc(i)),new Map(l)):null)},[]);return(0,b.useEffect)(()=>{let a=r.current;if(e!==a){i(a);let l=e.map(s=>{let c=Kc(s);return c?(c.addEventListener("scroll",o,{passive:!0}),[c,Jc(c)]):null}).filter(s=>s!=null);n(l.length?new Map(l):null),r.current=e}return()=>{i(e),i(a)};function i(l){l.forEach(s=>{let c=Kc(s);c?.removeEventListener("scroll",o)})}},[o,e]),(0,b.useMemo)(()=>e.length?t?Array.from(t.values()).reduce((a,i)=>Kn(a,i),kt):jp(e):kt,[e,t])}function _p(e,t){t===void 0&&(t=[]);let n=(0,b.useRef)(null);return(0,b.useEffect)(()=>{n.current=null},t),(0,b.useEffect)(()=>{let r=e!==kt;r&&!n.current&&(n.current=e),!r&&n.current&&(n.current=null)},[e]),n.current?$r(e,n.current):kt}function Wv(e){(0,b.useEffect)(()=>{if(!ra)return;let t=e.map(n=>{let{sensor:r}=n;return r.setup==null?void 0:r.setup()});return()=>{for(let n of t)n?.()}},e.map(t=>{let{sensor:n}=t;return n}))}function Hv(e,t){return(0,b.useMemo)(()=>e.reduce((n,r)=>{let{eventName:o,handler:a}=r;return n[o]=i=>{a(i,t)},n},{}),[e,t])}function qp(e){return(0,b.useMemo)(()=>e?xv(e):null,[e])}var Sp=[];function Zv(e,t){t===void 0&&(t=nr);let[n]=e,r=qp(n?Pe(n):null),[o,a]=(0,b.useState)(Sp);function i(){a(()=>e.length?e.map(s=>Up(s)?r:new ca(t(s),s)):Sp)}let l=Xi({callback:i});return Xe(()=>{l?.disconnect(),i(),e.forEach(s=>l?.observe(s))},[e]),o}function Gp(e){if(!e)return null;if(e.children.length>1)return e;let t=e.children[0];return qr(t)?t:e}function Qv(e){let{measure:t}=e,[n,r]=(0,b.useState)(null),o=(0,b.useCallback)(c=>{for(let{target:m}of c)if(qr(m)){r(u=>{let g=t(m);return u?{...u,width:g.width,height:g.height}:g});break}},[t]),a=Xi({callback:o}),i=(0,b.useCallback)(c=>{let m=Gp(c);a?.disconnect(),m&&a?.observe(m),r(m?t(m):null)},[t,a]),[l,s]=aa(i);return(0,b.useMemo)(()=>({nodeRef:l,rect:n,setRef:s}),[n,l,s])}var Kv=[{sensor:tr,options:{}},{sensor:Hr,options:{}}],Yv={current:{}},Hi={draggable:{measure:yp},droppable:{measure:yp,strategy:ua.WhileDragging,frequency:nd.Optimized},dragOverlay:{measure:nr}},er=class extends Map{get(t){var n;return t!=null&&(n=super.get(t))!=null?n:void 0}toArray(){return Array.from(this.values())}getEnabled(){return this.toArray().filter(t=>{let{disabled:n}=t;return!n})}getNodeFor(t){var n,r;return(n=(r=this.get(t))==null?void 0:r.node.current)!=null?n:void 0}},Xv={activatorEvent:null,active:null,activeNode:null,activeNodeRect:null,collisions:null,containerNodeRect:null,draggableNodes:new Map,droppableRects:new Map,droppableContainers:new er,over:null,dragOverlay:{nodeRef:{current:null},rect:null,setRef:Zi},scrollableAncestors:[],scrollableAncestorRects:[],measuringConfiguration:Hi,measureDroppableContainers:Zi,windowRect:null,measuringScheduled:!1},Vp={activatorEvent:null,activators:[],active:null,activeNodeRect:null,ariaDescribedById:{draggable:""},dispatch:Zi,draggableNodes:new Map,over:null,measureDroppableContainers:Zi},ma=(0,b.createContext)(Vp),$p=(0,b.createContext)(Xv);function Jv(){return{draggable:{active:null,initialCoordinates:{x:0,y:0},nodes:new Map,translate:{x:0,y:0}},droppable:{containers:new er}}}function e1(e,t){switch(t.type){case de.DragStart:return{...e,draggable:{...e.draggable,initialCoordinates:t.initialCoordinates,active:t.active}};case de.DragMove:return e.draggable.active==null?e:{...e,draggable:{...e.draggable,translate:{x:t.coordinates.x-e.draggable.initialCoordinates.x,y:t.coordinates.y-e.draggable.initialCoordinates.y}}};case de.DragEnd:case de.DragCancel:return{...e,draggable:{...e.draggable,active:null,initialCoordinates:{x:0,y:0},translate:{x:0,y:0}}};case de.RegisterDroppable:{let{element:n}=t,{id:r}=n,o=new er(e.droppable.containers);return o.set(r,n),{...e,droppable:{...e.droppable,containers:o}}}case de.SetDroppableDisabled:{let{id:n,key:r,disabled:o}=t,a=e.droppable.containers.get(n);if(!a||r!==a.key)return e;let i=new er(e.droppable.containers);return i.set(n,{...a,disabled:o}),{...e,droppable:{...e.droppable,containers:i}}}case de.UnregisterDroppable:{let{id:n,key:r}=t,o=e.droppable.containers.get(n);if(!o||r!==o.key)return e;let a=new er(e.droppable.containers);return a.delete(n),{...e,droppable:{...e.droppable,containers:a}}}default:return e}}function t1(e){let{disabled:t}=e,{active:n,activatorEvent:r,draggableNodes:o}=(0,b.useContext)(ma),a=ia(r),i=ia(n?.id);return(0,b.useEffect)(()=>{if(!t&&!r&&a&&i!=null){if(!Wr(a)||document.activeElement===a.target)return;let l=o.get(i);if(!l)return;let{activatorNode:s,node:c}=l;if(!s.current&&!c.current)return;requestAnimationFrame(()=>{for(let m of[s.current,c.current]){if(!m)continue;let u=fp(m);if(u){u.focus();break}}})}},[r,t,o,i,a]),null}function Wp(e,t){let{transform:n,...r}=t;return e!=null&&e.length?e.reduce((o,a)=>a({transform:o,...r}),n):n}function n1(e){return(0,b.useMemo)(()=>({draggable:{...Hi.draggable,...e?.draggable},droppable:{...Hi.droppable,...e?.droppable},dragOverlay:{...Hi.dragOverlay,...e?.dragOverlay}}),[e?.draggable,e?.droppable,e?.dragOverlay])}function r1(e){let{activeNode:t,measure:n,initialRect:r,config:o=!0}=e,a=(0,b.useRef)(!1),{x:i,y:l}=typeof o=="boolean"?{x:o,y:o}:o;Xe(()=>{if(!i&&!l||!t){a.current=!1;return}if(a.current||!r)return;let c=t?.node.current;if(!c||c.isConnected===!1)return;let m=n(c),u=zp(m,r);if(i||(u.x=0),l||(u.y=0),a.current=!0,Math.abs(u.x)>0||Math.abs(u.y)>0){let g=Mp(c);g&&g.scrollBy({top:u.y,left:u.x})}},[t,i,l,r,n])}var Ji=(0,b.createContext)({...kt,scaleX:1,scaleY:1}),Ln;(function(e){e[e.Uninitialized=0]="Uninitialized",e[e.Initializing=1]="Initializing",e[e.Initialized=2]="Initialized"})(Ln||(Ln={}));var Hp=(0,b.memo)(function(t){var n,r,o,a;let{id:i,accessibility:l,autoScroll:s=!0,children:c,sensors:m=Kv,collisionDetection:u=fv,measuring:g,modifiers:h,...x}=t,v=(0,b.useReducer)(e1,void 0,Jv),[I,f]=v,[d,p]=rv(),[y,w]=(0,b.useState)(Ln.Uninitialized),C=y===Ln.Initialized,{draggable:{active:k,nodes:S,translate:E},droppable:{containers:D}}=I,N=k!=null?S.get(k):null,ue=(0,b.useRef)({initial:null,translated:null}),me=(0,b.useMemo)(()=>{var _e;return k!=null?{id:k,data:(_e=N?.data)!=null?_e:Yv,rect:ue}:null},[k,N]),Te=(0,b.useRef)(null),[mt,ft]=(0,b.useState)(null),[fe,$]=(0,b.useState)(null),ke=Gr(x,Object.values(x)),Y=Qn("DndDescribedBy",i),ee=(0,b.useMemo)(()=>D.getEnabled(),[D]),Ce=n1(g),{droppableRects:At,measureDroppableContainers:Nn,measuringScheduled:oo}=jv(ee,{dragging:C,dependencies:[E.x,E.y],config:Ce.droppable}),tt=Uv(S,k),xa=(0,b.useMemo)(()=>fe?la(fe):null,[fe]),en=Ph(),Ut=Bv(tt,Ce.draggable.measure);r1({activeNode:k!=null?S.get(k):null,config:en.layoutShiftCompensation,initialRect:Ut,measure:Ce.draggable.measure});let B=kp(tt,Ce.draggable.measure,Ut),ao=kp(tt?tt.parentElement:null),St=(0,b.useRef)({activatorEvent:null,active:null,activeNode:tt,collisionRect:null,collisions:null,droppableRects:At,draggableNodes:S,draggingNode:null,draggingNodeRect:null,droppableContainers:D,over:null,scrollableAncestors:[],scrollAdjustedTranslate:null}),ir=D.getNodeFor((n=St.current.over)==null?void 0:n.id),Ot=Qv({measure:Ce.dragOverlay.measure}),lr=(r=Ot.nodeRef.current)!=null?r:tt,sr=C?(o=Ot.rect)!=null?o:B:null,xd=!!(Ot.nodeRef.current&&Ot.rect),wd=Gv(xd?null:B),Sl=qp(lr?Pe(lr):null),tn=Vv(C?ir??tt:null),wa=Zv(tn),ka=Wp(h,{transform:{x:E.x-wd.x,y:E.y-wd.y,scaleX:1,scaleY:1},activatorEvent:fe,active:me,activeNodeRect:B,containerNodeRect:ao,draggingNodeRect:sr,over:St.current.over,overlayNodeRect:Ot.rect,scrollableAncestors:tn,scrollableAncestorRects:wa,windowRect:Sl}),kd=xa?Kn(xa,E):null,Cd=$v(tn),Ch=_p(Cd),_h=_p(Cd,[B]),cr=Kn(ka,Ch),dr=sr?yv(sr,ka):null,io=me&&dr?u({active:me,collisionRect:dr,droppableRects:At,droppableContainers:ee,pointerCoordinates:kd}):null,_d=Pp(io,"id"),[nn,Sd]=(0,b.useState)(null),Sh=xd?ka:Kn(ka,_h),Ih=gv(Sh,(a=nn?.rect)!=null?a:null,B),Il=(0,b.useRef)(null),Id=(0,b.useCallback)((_e,qe)=>{let{sensor:Ge,options:rn}=qe;if(Te.current==null)return;let nt=S.get(Te.current);if(!nt)return;let Ve=_e.nativeEvent,It=new Ge({active:Te.current,activeNode:nt,event:Ve,options:rn,context:St,onAbort(ve){if(!S.get(ve))return;let{onDragAbort:Dt}=ke.current,jt={id:ve};Dt?.(jt),d({type:"onDragAbort",event:jt})},onPending(ve,on,Dt,jt){if(!S.get(ve))return;let{onDragPending:so}=ke.current,an={id:ve,constraint:on,initialCoordinates:Dt,offset:jt};so?.(an),d({type:"onDragPending",event:an})},onStart(ve){let on=Te.current;if(on==null)return;let Dt=S.get(on);if(!Dt)return;let{onDragStart:jt}=ke.current,lo={activatorEvent:Ve,active:{id:on,data:Dt.data,rect:ue}};(0,Xn.unstable_batchedUpdates)(()=>{jt?.(lo),w(Ln.Initializing),f({type:de.DragStart,initialCoordinates:ve,active:on}),d({type:"onDragStart",event:lo}),ft(Il.current),$(Ve)})},onMove(ve){f({type:de.DragMove,coordinates:ve})},onEnd:ur(de.DragEnd),onCancel:ur(de.DragCancel)});Il.current=It;function ur(ve){return async function(){let{active:Dt,collisions:jt,over:lo,scrollAdjustedTranslate:so}=St.current,an=null;if(Dt&&so){let{cancelDrop:co}=ke.current;an={activatorEvent:Ve,active:Dt,collisions:jt,delta:so,over:lo},ve===de.DragEnd&&typeof co=="function"&&await Promise.resolve(co(an))&&(ve=de.DragCancel)}Te.current=null,(0,Xn.unstable_batchedUpdates)(()=>{f({type:ve}),w(Ln.Uninitialized),Sd(null),ft(null),$(null),Il.current=null;let co=ve===de.DragEnd?"onDragEnd":"onDragCancel";if(an){let Dl=ke.current[co];Dl?.(an),d({type:co,event:an})}})}}},[S]),Dh=(0,b.useCallback)((_e,qe)=>(Ge,rn)=>{let nt=Ge.nativeEvent,Ve=S.get(rn);if(Te.current!==null||!Ve||nt.dndKit||nt.defaultPrevented)return;let It={active:Ve};_e(Ge,qe.options,It)===!0&&(nt.dndKit={capturedBy:qe.sensor},Te.current=rn,Id(Ge,qe))},[S,Id]),Dd=Ov(m,Dh);Wv(m),Xe(()=>{B&&y===Ln.Initializing&&w(Ln.Initialized)},[B,y]),(0,b.useEffect)(()=>{let{onDragMove:_e}=ke.current,{active:qe,activatorEvent:Ge,collisions:rn,over:nt}=St.current;if(!qe||!Ge)return;let Ve={active:qe,activatorEvent:Ge,collisions:rn,delta:{x:cr.x,y:cr.y},over:nt};(0,Xn.unstable_batchedUpdates)(()=>{_e?.(Ve),d({type:"onDragMove",event:Ve})})},[cr.x,cr.y]),(0,b.useEffect)(()=>{let{active:_e,activatorEvent:qe,collisions:Ge,droppableContainers:rn,scrollAdjustedTranslate:nt}=St.current;if(!_e||Te.current==null||!qe||!nt)return;let{onDragOver:Ve}=ke.current,It=rn.get(_d),ur=It&&It.rect.current?{id:It.id,rect:It.rect.current,data:It.data,disabled:It.disabled}:null,ve={active:_e,activatorEvent:qe,collisions:Ge,delta:{x:nt.x,y:nt.y},over:ur};(0,Xn.unstable_batchedUpdates)(()=>{Sd(ur),Ve?.(ve),d({type:"onDragOver",event:ve})})},[_d]),Xe(()=>{St.current={activatorEvent:fe,active:me,activeNode:tt,collisionRect:dr,collisions:io,droppableRects:At,draggableNodes:S,draggingNode:lr,draggingNodeRect:sr,droppableContainers:D,over:nn,scrollableAncestors:tn,scrollAdjustedTranslate:cr},ue.current={initial:sr,translated:dr}},[me,tt,io,dr,S,lr,sr,At,D,nn,tn,cr]),Mv({...en,delta:E,draggingRect:dr,pointerCoordinates:kd,scrollableAncestors:tn,scrollableAncestorRects:wa});let Lh=(0,b.useMemo)(()=>({active:me,activeNode:tt,activeNodeRect:B,activatorEvent:fe,collisions:io,containerNodeRect:ao,dragOverlay:Ot,draggableNodes:S,droppableContainers:D,droppableRects:At,over:nn,measureDroppableContainers:Nn,scrollableAncestors:tn,scrollableAncestorRects:wa,measuringConfiguration:Ce,measuringScheduled:oo,windowRect:Sl}),[me,tt,B,fe,io,ao,Ot,S,D,At,nn,Nn,tn,wa,Ce,oo,Sl]),Eh=(0,b.useMemo)(()=>({activatorEvent:fe,activators:Dd,active:me,activeNodeRect:B,ariaDescribedById:{draggable:Y},dispatch:f,draggableNodes:S,over:nn,measureDroppableContainers:Nn}),[fe,Dd,me,B,f,Y,S,nn,Nn]);return b.default.createElement(Lp.Provider,{value:p},b.default.createElement(ma.Provider,{value:Eh},b.default.createElement($p.Provider,{value:Lh},b.default.createElement(Ji.Provider,{value:Ih},c)),b.default.createElement(t1,{disabled:l?.restoreFocus===!1})),b.default.createElement(iv,{...l,hiddenTextDescribedById:Y}));function Ph(){let _e=mt?.autoScrollEnabled===!1,qe=typeof s=="object"?s.enabled===!1:s===!1,Ge=C&&!_e&&!qe;return typeof s=="object"?{...s,enabled:Ge}:{enabled:Ge}}}),o1=(0,b.createContext)(null),Ip="button",a1="Draggable";function Zp(e){let{id:t,data:n,disabled:r=!1,attributes:o}=e,a=Qn(a1),{activators:i,activatorEvent:l,active:s,activeNodeRect:c,ariaDescribedById:m,draggableNodes:u,over:g}=(0,b.useContext)(ma),{role:h=Ip,roleDescription:x="draggable",tabIndex:v=0}=o??{},I=s?.id===t,f=(0,b.useContext)(I?Ji:o1),[d,p]=aa(),[y,w]=aa(),C=Hv(i,t),k=Gr(n);Xe(()=>(u.set(t,{id:t,key:a,node:d,activatorNode:y,data:k}),()=>{let E=u.get(t);E&&E.key===a&&u.delete(t)}),[u,t]);let S=(0,b.useMemo)(()=>({role:h,tabIndex:v,"aria-disabled":r,"aria-pressed":I&&h===Ip?!0:void 0,"aria-roledescription":x,"aria-describedby":m.draggable}),[r,h,v,I,x,m.draggable]);return{active:s,activatorEvent:l,activeNodeRect:c,attributes:S,isDragging:I,listeners:r?void 0:C,node:d,over:g,setNodeRef:p,setActivatorNodeRef:w,transform:f}}function rr(){return(0,b.useContext)($p)}var i1="Droppable",l1={timeout:25};function fa(e){let{data:t,disabled:n=!1,id:r,resizeObserverConfig:o}=e,a=Qn(i1),{active:i,dispatch:l,over:s,measureDroppableContainers:c}=(0,b.useContext)(ma),m=(0,b.useRef)({disabled:n}),u=(0,b.useRef)(!1),g=(0,b.useRef)(null),h=(0,b.useRef)(null),{disabled:x,updateMeasurementsFor:v,timeout:I}={...l1,...o},f=Gr(v??r),d=(0,b.useCallback)(()=>{if(!u.current){u.current=!0;return}h.current!=null&&clearTimeout(h.current),h.current=setTimeout(()=>{c(Array.isArray(f.current)?f.current:[f.current]),h.current=null},I)},[I]),p=Xi({callback:d,disabled:x||!i}),y=(0,b.useCallback)((S,E)=>{p&&(E&&(p.unobserve(E),u.current=!1),S&&p.observe(S))},[p]),[w,C]=aa(y),k=Gr(t);return(0,b.useEffect)(()=>{!p||!w.current||(p.disconnect(),u.current=!1,p.observe(w.current))},[w,p]),(0,b.useEffect)(()=>(l({type:de.RegisterDroppable,element:{id:r,key:a,disabled:n,node:w,rect:g,data:k}}),()=>l({type:de.UnregisterDroppable,key:a,id:r})),[r]),(0,b.useEffect)(()=>{n!==m.current.disabled&&(l({type:de.SetDroppableDisabled,id:r,key:a,disabled:n}),m.current.disabled=n)},[r,a,n,l]),{active:i,rect:g,isOver:s?.id===r,node:w,over:s,setNodeRef:C}}function s1(e){let{animation:t,children:n}=e,[r,o]=(0,b.useState)(null),[a,i]=(0,b.useState)(null),l=ia(n);return!n&&!r&&l&&o(l),Xe(()=>{if(!a)return;let s=r?.key,c=r?.props.id;if(s==null||c==null){o(null);return}Promise.resolve(t(c,a)).then(()=>{o(null)})},[t,r,a]),b.default.createElement(b.default.Fragment,null,n,r?(0,b.cloneElement)(r,{ref:i}):null)}var c1={x:0,y:0,scaleX:1,scaleY:1};function d1(e){let{children:t}=e;return b.default.createElement(ma.Provider,{value:Vp},b.default.createElement(Ji.Provider,{value:c1},t))}var u1={position:"fixed",touchAction:"none"},m1=e=>Wr(e)?"transform 250ms ease":void 0,f1=(0,b.forwardRef)((e,t)=>{let{as:n,activatorEvent:r,adjustScale:o,children:a,className:i,rect:l,style:s,transform:c,transition:m=m1}=e;if(!l)return null;let u=o?c:{...c,scaleX:1,scaleY:1},g={...u1,width:l.width,height:l.height,top:l.top,left:l.left,transform:Ye.Transform.toString(u),transformOrigin:o&&r?sv(r,l):void 0,transition:typeof m=="function"?m(r):m,...s};return b.default.createElement(n,{className:i,style:g,ref:t},a)}),p1=e=>t=>{let{active:n,dragOverlay:r}=t,o={},{styles:a,className:i}=e;if(a!=null&&a.active)for(let[l,s]of Object.entries(a.active))s!==void 0&&(o[l]=n.node.style.getPropertyValue(l),n.node.style.setProperty(l,s));if(a!=null&&a.dragOverlay)for(let[l,s]of Object.entries(a.dragOverlay))s!==void 0&&r.node.style.setProperty(l,s);return i!=null&&i.active&&n.node.classList.add(i.active),i!=null&&i.dragOverlay&&r.node.classList.add(i.dragOverlay),function(){for(let[s,c]of Object.entries(o))n.node.style.setProperty(s,c);i!=null&&i.active&&n.node.classList.remove(i.active)}},g1=e=>{let{transform:{initial:t,final:n}}=e;return[{transform:Ye.Transform.toString(t)},{transform:Ye.Transform.toString(n)}]},h1={duration:250,easing:"ease",keyframes:g1,sideEffects:p1({styles:{active:{opacity:"0"}}})};function y1(e){let{config:t,draggableNodes:n,droppableContainers:r,measuringConfiguration:o}=e;return oa((a,i)=>{if(t===null)return;let l=n.get(a);if(!l)return;let s=l.node.current;if(!s)return;let c=Gp(i);if(!c)return;let{transform:m}=Pe(i).getComputedStyle(i),u=Rp(m);if(!u)return;let g=typeof t=="function"?t:v1(t);return Bp(s,o.draggable.measure),g({active:{id:a,data:l.data,node:s,rect:o.draggable.measure(s)},draggableNodes:n,dragOverlay:{node:i,rect:o.dragOverlay.measure(c)},droppableContainers:r,measuringConfiguration:o,transform:u})})}function v1(e){let{duration:t,easing:n,sideEffects:r,keyframes:o}={...h1,...e};return a=>{let{active:i,dragOverlay:l,transform:s,...c}=a;if(!t)return;let m={x:l.rect.left-i.rect.left,y:l.rect.top-i.rect.top},u={scaleX:s.scaleX!==1?i.rect.width*s.scaleX/l.rect.width:1,scaleY:s.scaleY!==1?i.rect.height*s.scaleY/l.rect.height:1},g={x:s.x-m.x,y:s.y-m.y,...u},h=o({...c,active:i,dragOverlay:l,transform:{initial:s,final:g}}),[x]=h,v=h[h.length-1];if(JSON.stringify(x)===JSON.stringify(v))return;let I=r?.({active:i,dragOverlay:l,...c}),f=l.node.animate(h,{duration:t,easing:n,fill:"forwards"});return new Promise(d=>{f.onfinish=()=>{I?.(),d()}})}}var Dp=0;function b1(e){return(0,b.useMemo)(()=>{if(e!=null)return Dp++,Dp},[e])}var Qp=b.default.memo(e=>{let{adjustScale:t=!1,children:n,dropAnimation:r,style:o,transition:a,modifiers:i,wrapperElement:l="div",className:s,zIndex:c=999}=e,{activatorEvent:m,active:u,activeNodeRect:g,containerNodeRect:h,draggableNodes:x,droppableContainers:v,dragOverlay:I,over:f,measuringConfiguration:d,scrollableAncestors:p,scrollableAncestorRects:y,windowRect:w}=rr(),C=(0,b.useContext)(Ji),k=b1(u?.id),S=Wp(i,{activatorEvent:m,active:u,activeNodeRect:g,containerNodeRect:h,draggingNodeRect:I.rect,over:f,overlayNodeRect:I.rect,scrollableAncestors:p,scrollableAncestorRects:y,transform:C,windowRect:w}),E=od(g),D=y1({config:r,draggableNodes:x,droppableContainers:v,measuringConfiguration:d}),N=E?I.setRef:void 0;return b.default.createElement(d1,null,b.default.createElement(s1,{animation:D},u&&k?b.default.createElement(f1,{key:k,id:u.id,ref:N,as:l,activatorEvent:m,adjustScale:t,className:s,transition:a,rect:E,style:{zIndex:c,...o},transform:S},n):null))});var Kp=P(te(),1);function Yp(){let{active:e,measureDroppableContainers:t}=rr(),n=e!=null;return(0,Kp.useEffect)(()=>{if(!n)return;let r=0,o=()=>{r||(r=requestAnimationFrame(()=>{r=0,t([])}))};return window.addEventListener("scroll",o,{capture:!0,passive:!0}),()=>{window.removeEventListener("scroll",o,{capture:!0}),r&&cancelAnimationFrame(r)}},[n,t]),null}var x1={delay:250,tolerance:8},w1={distance:4},k1="button, input, select, textarea, a",[Xp]=tr.activators,[Jp]=Zr.activators,ad=class extends tr{static activators=[{eventName:Xp.eventName,handler:(...t)=>{let[n]=t;return n.nativeEvent.pointerType==="touch"?!1:Xp.handler(...t)}}]},id=class extends Zr{static activators=[{eventName:Jp.eventName,handler:(...t)=>{let n=t[0].nativeEvent.target;return n instanceof Element&&n.closest(k1)?!1:Jp.handler(...t)}}]};function eg(){return Ep(Ki(ad,{activationConstraint:w1}),Ki(id,{activationConstraint:x1}),Ki(Hr))}var oe=P(te());function nl(e,t,n){let r=e.slice();return r.splice(n<0?r.length+n:n,0,r.splice(t,1)[0]),r}function C1(e,t){return e.reduce((n,r,o)=>{let a=t.get(r);return a&&(n[o]=a),n},Array(e.length))}function el(e){return e!==null&&e>=0}function _1(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function S1(e){return typeof e=="boolean"?{draggable:e,droppable:e}:e}var rl=e=>{let{rects:t,activeIndex:n,overIndex:r,index:o}=e,a=nl(t,r,n),i=t[o],l=a[o];return!l||!i?null:{x:l.left-i.left,y:l.top-i.top,scaleX:l.width/i.width,scaleY:l.height/i.height}};var tl={scaleX:1,scaleY:1},tg=e=>{var t;let{activeIndex:n,activeNodeRect:r,index:o,rects:a,overIndex:i}=e,l=(t=a[n])!=null?t:r;if(!l)return null;if(o===n){let c=a[i];return c?{x:0,y:n<i?c.top+c.height-(l.top+l.height):c.top-l.top,...tl}:null}let s=I1(a,o,n);return o>n&&o<=i?{x:0,y:-l.height-s,...tl}:o<n&&o>=i?{x:0,y:l.height+s,...tl}:{x:0,y:0,...tl}};function I1(e,t,n){let r=e[t],o=e[t-1],a=e[t+1];return r?n<t?o?r.top-(o.top+o.height):a?a.top-(r.top+r.height):0:a?a.top-(r.top+r.height):o?r.top-(o.top+o.height):0:0}var ng="Sortable",rg=oe.default.createContext({activeIndex:-1,containerId:ng,disableTransforms:!1,items:[],overIndex:-1,useDragOverlay:!1,sortedRects:[],strategy:rl,disabled:{draggable:!1,droppable:!1}});function og(e){let{children:t,id:n,items:r,strategy:o=rl,disabled:a=!1}=e,{active:i,dragOverlay:l,droppableRects:s,over:c,measureDroppableContainers:m}=rr(),u=Qn(ng,n),g=l.rect!==null,h=(0,oe.useMemo)(()=>r.map(C=>typeof C=="object"&&"id"in C?C.id:C),[r]),x=i!=null,v=i?h.indexOf(i.id):-1,I=c?h.indexOf(c.id):-1,f=(0,oe.useRef)(h),d=!_1(h,f.current),p=I!==-1&&v===-1||d,y=S1(a);Xe(()=>{d&&x&&m(h)},[d,h,x,m]),(0,oe.useEffect)(()=>{f.current=h},[h]);let w=(0,oe.useMemo)(()=>({activeIndex:v,containerId:u,disabled:y,disableTransforms:p,items:h,overIndex:I,useDragOverlay:g,sortedRects:C1(h,s),strategy:o}),[v,u,y.draggable,y.droppable,p,h,I,s,g,o]);return oe.default.createElement(rg.Provider,{value:w},t)}var D1=e=>{let{id:t,items:n,activeIndex:r,overIndex:o}=e;return nl(n,r,o).indexOf(t)},L1=e=>{let{containerId:t,isSorting:n,wasDragging:r,index:o,items:a,newIndex:i,previousItems:l,previousContainerId:s,transition:c}=e;return!c||!r||l!==a&&o===i?!1:n?!0:i!==o&&t===s},E1={duration:200,easing:"ease"},ag="transform",P1=Ye.Transition.toString({property:ag,duration:0,easing:"linear"}),N1={roleDescription:"sortable"};function z1(e){let{disabled:t,index:n,node:r,rect:o}=e,[a,i]=(0,oe.useState)(null),l=(0,oe.useRef)(n);return Xe(()=>{if(!t&&n!==l.current&&r.current){let s=o.current;if(s){let c=nr(r.current,{ignoreTransform:!0}),m={x:s.left-c.left,y:s.top-c.top,scaleX:s.width/c.width,scaleY:s.height/c.height};(m.x||m.y)&&i(m)}}n!==l.current&&(l.current=n)},[t,n,r,o]),(0,oe.useEffect)(()=>{a&&i(null)},[a]),a}function ol(e){let{animateLayoutChanges:t=L1,attributes:n,disabled:r,data:o,getNewIndex:a=D1,id:i,strategy:l,resizeObserverConfig:s,transition:c=E1}=e,{items:m,containerId:u,activeIndex:g,disabled:h,disableTransforms:x,sortedRects:v,overIndex:I,useDragOverlay:f,strategy:d}=(0,oe.useContext)(rg),p=R1(r,h),y=m.indexOf(i),w=(0,oe.useMemo)(()=>({sortable:{containerId:u,index:y,items:m},...o}),[u,o,y,m]),C=(0,oe.useMemo)(()=>m.slice(m.indexOf(i)),[m,i]),{rect:k,node:S,isOver:E,setNodeRef:D}=fa({id:i,data:w,disabled:p.droppable,resizeObserverConfig:{updateMeasurementsFor:C,...s}}),{active:N,activatorEvent:ue,activeNodeRect:me,attributes:Te,setNodeRef:mt,listeners:ft,isDragging:fe,over:$,setActivatorNodeRef:ke,transform:Y}=Zp({id:i,data:w,attributes:{...N1,...n},disabled:p.draggable}),ee=dp(D,mt),Ce=!!N,At=Ce&&!x&&el(g)&&el(I),Nn=!f&&fe,oo=Nn&&At?Y:null,xa=At?oo??(l??d)({rects:v,activeNodeRect:me,activeIndex:g,overIndex:I,index:y}):null,en=el(g)&&el(I)?a({id:i,items:m,activeIndex:g,overIndex:I}):y,Ut=N?.id,B=(0,oe.useRef)({activeId:Ut,items:m,newIndex:en,containerId:u}),ao=m!==B.current.items,St=t({active:N,containerId:u,isDragging:fe,isSorting:Ce,id:i,index:y,items:m,newIndex:B.current.newIndex,previousItems:B.current.items,previousContainerId:B.current.containerId,transition:c,wasDragging:B.current.activeId!=null}),ir=z1({disabled:!St,index:y,node:S,rect:k});return(0,oe.useEffect)(()=>{Ce&&B.current.newIndex!==en&&(B.current.newIndex=en),u!==B.current.containerId&&(B.current.containerId=u),m!==B.current.items&&(B.current.items=m)},[Ce,en,u,m]),(0,oe.useEffect)(()=>{if(Ut===B.current.activeId)return;if(Ut&&!B.current.activeId){B.current.activeId=Ut;return}let lr=setTimeout(()=>{B.current.activeId=Ut},50);return()=>clearTimeout(lr)},[Ut]),{active:N,activeIndex:g,attributes:Te,data:w,rect:k,index:y,newIndex:en,items:m,isOver:E,isSorting:Ce,isDragging:fe,listeners:ft,node:S,overIndex:I,over:$,setNodeRef:ee,setActivatorNodeRef:ke,setDroppableNodeRef:D,setDraggableNodeRef:mt,transform:ir??xa,transition:Ot()};function Ot(){if(ir||ao&&B.current.newIndex===y)return P1;if(!(Nn&&!Wr(ue)||!c)&&(Ce||St))return Ye.Transition.toString({...c,property:ag})}}function R1(e,t){var n,r;return typeof e=="boolean"?{draggable:e,droppable:!1}:{draggable:(n=e?.draggable)!=null?n:t.draggable,droppable:(r=e?.droppable)!=null?r:t.droppable}}var bx=[U.Down,U.Right,U.Up,U.Left];var al=["comandante","comandanteParceiro","mainDeck","sideboard","maybeboard"];function Qr(e){return e==="comandante"||e==="comandanteParceiro"}function or(e){return new Set(["Plains","Island","Swamp","Mountain","Forest","Wastes"]).has(e.trim())}function Fe(e,t){return t==="pt"?e.pageNamePt??e.name:e.name}var Kr=["Creature","Planeswalker","Instant","Sorcery","Artifact","Enchantment","Battle","Land","Other"],M1=["W","U","B","R","G"],T1={W:"White",U:"Blue",B:"Black",R:"Red",G:"Green"},sg={Creature:"Criatura",Planeswalker:"Planeswalker",Instant:"M\xE1gica Instant\xE2nea",Sorcery:"Feiti\xE7o",Artifact:"Artefato",Enchantment:"Encantamento",Battle:"Batalha",Land:"Terreno",Other:"Outro"},ll={Creature:"Criaturas",Planeswalker:"Planeswalkers",Instant:"M\xE1gicas Instant\xE2neas",Sorcery:"Feiti\xE7os",Artifact:"Artefatos",Enchantment:"Encantamentos",Battle:"Batalhas",Land:"Terrenos",Other:"Outros"},sl={Colorless:"Incolor",White:"Branco",Blue:"Azul",Black:"Preto",Red:"Vermelho",Green:"Verde",Multicolor:"Multicolor"};function ar(e){if(!e)return"Other";for(let t of Kr)if(e.includes(t))return t;return"Other"}function ig(e){if(!e||e.length===0)return"0-colorless";if(e.length>1)return"9-multi";let t=M1.indexOf(e[0]);return`1-${t===-1?9:t}`}function cl(e){return!e||e.length===0?"Colorless":e.length>1?"Multicolor":T1[e[0]]??"Colorless"}function cg(e){return ar(e.enrichment?.typeLine)}function Yt(e,t){return t==="color"?cl(e.enrichment?.colorIdentity):t==="cmc"?e.enrichment?.cmc!==void 0?String(e.enrichment.cmc):"?":cg(e)}function lg(e){return e.enrichment?.cmc??0}function A1(e,t){return ig(e.enrichment?.colorIdentity).localeCompare(ig(t.enrichment?.colorIdentity))}function dg(e,t,n){let r=n==="pt"?"pt-BR":void 0;return Fe(e,n).localeCompare(Fe(t,n),r)}function U1(e,t){return e.pageLowestPrice===void 0&&t.pageLowestPrice===void 0?0:e.pageLowestPrice===void 0?1:t.pageLowestPrice===void 0?-1:t.pageLowestPrice-e.pageLowestPrice}function O1(e,t){switch(e){case"name":return(n,r)=>dg(n,r,t);case"color":return A1;case"price":return U1;case"cmc":return(n,r)=>lg(n)-lg(r)}}function ld(e,t,n,r,o){let a=c=>c.customOrder?.axis===t&&c.customOrder?.groupKey===n,i=e.filter(a).sort((c,m)=>c.customOrder.rank-m.customOrder.rank),l=O1(r,o),s=e.filter(c=>!a(c)).sort((c,m)=>l(c,m)||dg(c,m,"en"));return[...i,...s]}function j1(e,t,n){let r=new Map;for(let a of e){let i=cg(a),l=r.get(i)??[];l.push(a),r.set(i,l)}let o=[];for(let a of Kr){let i=r.get(a);!i||i.length===0||o.push({type:a,cards:ld(i,"type",a,t,n)})}return o}var B1=["Colorless","White","Blue","Black","Red","Green","Multicolor"];function F1(e,t,n){let r=new Map;for(let a of e){let i=cl(a.enrichment?.colorIdentity),l=r.get(i)??[];l.push(a),r.set(i,l)}let o=[];for(let a of B1){let i=r.get(a);!i||i.length===0||o.push({type:a,cards:ld(i,"color",a,t,n)})}return o}var il="unknown";function q1(e,t,n){let r=new Map;for(let l of e){let s=l.enrichment?.cmc??il,c=r.get(s)??[];c.push(l),r.set(s,c)}let o=[...r.keys()].filter(l=>typeof l=="number").sort((l,s)=>l-s),a=r.has(il)?[...o,il]:o,i=[];for(let l of a){let s=r.get(l);if(!s||s.length===0)continue;let c=l===il?"?":String(l);i.push({type:c,cards:ld(s,"cmc",c,t,n)})}return i}function pa(e,t="type",n="cmc",r="en"){return t==="color"?F1(e,n,r):t==="cmc"?q1(e,n,r):j1(e,n,r)}function sd(e){let t={comandante:[],comandanteParceiro:[],mainDeck:[],sideboard:[],maybeboard:[]};for(let n of e)t[n.zone].push(n);return t}var G1=new Set(al);function V1(e){return typeof e=="string"&&G1.has(e)}function $1(e){let t=e.over?.id;return V1(t)?t:void 0}function ug(e,t,n,r,o,a=!1){let i=e.active.id,l=$1(e);if(l)return{kind:"move",cardId:i,toZone:l};let s=e.over?.id;if(s===void 0)return{kind:"noop"};let c=t.find(d=>d.id===i),m=t.find(d=>d.id===s);if(!c||!m||c.id===m.id)return{kind:"noop"};if(c.zone!==m.zone){let d=W1(c,m,t,n,r,o,a);return{kind:"move",cardId:i,toZone:m.zone,...d&&{place:d}}}let u=Yt(c,n),g=Yt(m,n);if(u!==g)return{kind:"noop"};let h=t.filter(d=>d.zone===c.zone),x=pa(h,n,r,o).find(d=>d.type===u);if(!x)return{kind:"noop"};let v=x.cards.map(d=>d.id),I=v.indexOf(c.id),f=v.indexOf(m.id);return I===-1||f===-1?{kind:"noop"}:{kind:"reorder",groupingAxis:n,groupKey:u,orderedCardIds:nl(v,I,f)}}function mg(e,t,n,r=!1){if(!e||!t||e.id===t.id)return{kind:"none"};if(e.zone!==t.zone)return!fg(t.zone)&&Yt(e,n)===Yt(t,n)?{kind:"move",toZone:t.zone,gap:{cardId:t.id,after:r}}:{kind:"move",toZone:t.zone};let o=Yt(t,n);return Yt(e,n)!==o?{kind:"blocked",zone:t.zone,groupKey:o}:{kind:"none"}}function fg(e){return e==="comandante"||e==="comandanteParceiro"}function W1(e,t,n,r,o,a,i){if(fg(t.zone))return;let l=Yt(t,r);if(Yt(e,r)!==l)return;let s=pa(n.filter(u=>u.zone===t.zone),r,o,a).find(u=>u.type===l);if(!s)return;let c=s.cards.map(u=>u.id),m=c.indexOf(t.id);if(m!==-1)return c.splice(m+(i?1:0),0,e.id),{groupingAxis:r,groupKey:l,orderedCardIds:c}}function ga(e,t,n){return!e||!t?!1:n?e.left+e.width/2>t.left+t.width/2:e.top+e.height/2>t.top+t.height/2}var H1=500,Z1=new Set(["mainDeck","comandanteParceiro","sideboard"]);function cd(e){return Z1.has(e.zone)&&!or(e.name)}function pg(e,t=H1){let n=0,r=[];for(let a of e)if(cd(a)){if(a.pageLowestPrice===void 0){r.push(a);continue}n+=a.pageLowestPrice*a.quantity}let o=n>t;return{cap:t,total:n,isOverCap:o,overAmount:o?n-t:0,isComplete:r.length===0,cardsMissingPrice:r}}var Q1=new Set(["comandante","comandanteParceiro","mainDeck","sideboard"]);function gg(e){let t=0,n=[];for(let r of e)if(Q1.has(r.zone)){if(r.pageLowestPrice===void 0){n.push(r);continue}t+=r.pageLowestPrice*r.quantity}return{total:t,isComplete:n.length===0,cardsMissingPrice:n}}var K1=new Set(["mainDeck","comandanteParceiro"]);function Y1(e){return K1.has(e.zone)}function hg(e,t=99){let n=0;for(let o of e)Y1(o)&&(n+=o.quantity);let r=n>t;return{cap:t,total:n,isOverCap:r,overAmount:r?n-t:0}}var X1=new Set(["comandante","comandanteParceiro","mainDeck"]);function yg(e){let t=0;for(let n of e)X1.has(n.zone)&&(t+=n.quantity);return t}var vg={asOf:"2026-07-27",source:"https://www.duelcommander.org/banlist/",bannedAsCompanion:["Lutri, the Spellchaser"],bannedAsCommander:["Ajani, Nacatl Pariah // Ajani, Nacatl Avenger","Arahbo, Roar of the World","Derevi, Empyrial Tactician","Dihada, Binder of Wills","Edgar Markov","Edric, Spymaster of Trest","Eris, Roar of the Storm","Ezio Auditore da Firenze","Geist of Saint Traft","Hogaak, Arisen Necropolis","Inalla, Archmage Ritualist","Krark, the Thumbless","Lumra, Bellow of the Woods","Minsc & Boo, Timeless Heroes","Old Stickfingers","Oloro, Ageless Ascetic","Omnath, Locus of Creation","Prime Speaker Vannifar","Raffine, Scheming Seer","Rograkh, Son of Rohgahh","Shorikai, Genesis Engine","Spider-Man 2099","Tamiyo, Inquisitive Student","The Fantasticar","Urza, Lord High Artificer","Vial Smasher the Fierce","Yuriko, the Tiger's Shadow"],bannedInDeck:["Ancestral Recall","Ancient Tomb","Back to Basics","Balance","Bazaar of Baghdad","Black Lotus","Blood Moon","Capture of Jingzhou","Cavern of Souls","Channel","Chrome Mox","Comet, Stellar Pup","Dark Ritual","Deadly Rollick","Deflecting Swat","Dig Through Time","Emrakul, the Aeons Torn","Entomb","Fastbond","Field of the Dead","Fierce Guardianship","Flawless Maneuver","Food Chain","Force of Will","Gaea's Cradle","Genesis Storm","Gifts Ungiven","Grim Monolith","Hermit Druid","Humility","Imperial Seal","Invert Polarity","Jeweled Lotus","Karakas","Library of Alexandria","Lion's Eye Diamond","Lotus Petal","Maddening Hex","Mana Crypt","Mana Drain","Mana Vault","Mishra's Workshop","Mox Amber","Mox Diamond","Mox Emerald","Mox Jet","Mox Opal","Mox Pearl","Mox Ruby","Mox Sapphire","Mystical Tutor","Nadu, Winged Wisdom","Natural Order","Oath of Druids","Price of Progress","Protean Hulk","Ragavan, Nimble Pilferer","Rain of Filth","Reanimate","Scapeshift","Sensei's Divining Top","Serra's Sanctum","Sol Ring","Strip Mine","Temporal Manipulation","Thassa's Oracle","The One Ring","The Tabernacle at Pendrell Vale","Time Vault","Time Walk","Time Warp","Timetwister","Tinker","Tolarian Academy","Treasure Cruise","Underworld Breach","Uro, Titan of Nature's Wrath","Vampiric Tutor","Wasteland","White Plume Adventurer"],bannedForOffensiveContent:["Cleanse","Crusade","Imprison","Invoke Prejudice","Jihad","Pradesh Gypsies","Stone-Throwing Devils"]};var eb=new RegExp("[\u0300-\u036F]","g");function dd(e){let n=e.normalize("NFD").replace(eb,"").replace(/\s+/g," ").trim();return(n.split(/\s*\/\/\s*/)[0]??n).trim()}var Yr=vg;function ud(e){return new Set(e.map(t=>dd(t).toLowerCase()))}var tb=ud(Yr.bannedAsCompanion),nb=ud(Yr.bannedAsCommander),rb=ud([...Yr.bannedInDeck,...Yr.bannedForOffensiveContent]),bg=Yr.asOf,Ax=Yr.source;function xg(e){let t=dd(e).toLowerCase();return tb.has(t)?"banned-as-companion":rb.has(t)?"banned-in-deck":nb.has(t)?"banned-as-commander":"unrestricted"}var ob=new Set(["comandante","comandanteParceiro"]),ab=new Set(["legal","restricted"]);function ib(e,t){let n=e.enrichment,r=n.legalities?.[t];return r===void 0?t==="commander"?!n.legalInCommander:!1:!ab.has(r)}function lb(e,t){let n=new Set,r=!1;for(let o of e){if(o.enrichmentStatus==="pending"||o.enrichmentStatus==="unavailable"){r=!0;continue}o.enrichment&&ib(o,t)&&n.add(o.id)}return{status:r?"unknown":"ok",illegalCardIds:n}}function sb(e){let t=new Set;for(let n of e){let r=xg(n.name),o=ob.has(n.zone);(r==="banned-in-deck"||r==="banned-as-companion"||r==="banned-as-commander"&&o)&&t.add(n.id)}return{status:"ok",illegalCardIds:t}}function wg(e,t){switch(t.legality.kind){case"scryfall":return lb(e,t.legality.key);case"duel500-banlist":return sb(e);case"none":return{status:"unchecked",illegalCardIds:new Set}}}function kg(e,t){return{...t.budgetCap!==void 0?{budget:pg(e,t.budgetCap)}:{value:gg(e)},...t.cardCountCap!==void 0?{cardCount:hg(e,t.cardCountCap)}:{deckCards:yg(e)},legality:wg(e,t)}}var Hg=P(te(),1);var ha=7,Xr={name:"",colors:[],cmc:[],types:[],priceMin:"",priceMax:""};function dl(e){let t=e.replace(/R\$/i,"").trim().replace(",",".");if(!t)return;let n=Number(t);return Number.isFinite(n)&&n>=0?n:void 0}function cb(e,t){let n=t.trim().toLowerCase();return n?e.name.toLowerCase().includes(n)||(e.pageNamePt?.toLowerCase().includes(n)??!1):!0}function md(e){return[e.name.trim()!=="",e.colors.length>0,e.cmc.length>0,e.types.length>0,dl(e.priceMin)!==void 0||dl(e.priceMax)!==void 0].filter(Boolean).length}function Cg(e){return md(e)>0}function db(e,t){if(t.length===0)return!0;let n=e.enrichment?.colorIdentity;return n?n.length===0?t.includes("C"):n.some(r=>t.includes(r)):!1}function ub(e,t){if(t.length===0)return!0;let n=e.enrichment?.cmc;if(n===void 0)return!1;let r=Math.min(Math.floor(n),ha);return t.includes(r)}function mb(e,t){if(t.length===0)return!0;let n=e.enrichment?.typeLine;return n?t.some(r=>r==="Other"?ar(n)==="Other":n.includes(r)):!1}function fb(e,t,n){let r=dl(t),o=dl(n);if(r===void 0&&o===void 0)return!0;let a=e.pageLowestPrice;return a===void 0?!1:(r===void 0||a>=r)&&(o===void 0||a<=o)}function _g(e,t){return cb(e,t.name)&&db(e,t.colors)&&ub(e,t.cmc)&&mb(e,t.types)&&fb(e,t.priceMin,t.priceMax)}var Og=P(te(),1);var Tg=P(te(),1);var ya=P(te(),1),Hx=(0,ya.createContext)(!0);var pb=new Set,gb=(0,ya.createContext)(pb);function ul(e){return(0,ya.useContext)(gb).has(e)}function Jr(e){let t=e.pageImageUrl??e.enrichment?.imageUrl,n=!t&&(e.enrichmentStatus==="unavailable"||e.enrichmentStatus==="not-found");return{imageUrl:t,unresolved:n}}var Lg=P(te(),1),eo=P(R(),1),kb="https://www.ligamagic.com.br/arquivos/img/mtg/symb";function va({symbols:e,symbolGroups:t}){let n=t??(e?[e]:[]);return n.length===0?null:(0,eo.jsx)("span",{className:"lmde-mana-cost",children:n.map((r,o)=>(0,eo.jsxs)(Lg.Fragment,{children:[o>0&&(0,eo.jsx)("span",{className:"lmde-mana-cost__divider",children:"//"}),r.map((a,i)=>(0,eo.jsx)("img",{className:"lmde-mana-cost__icon",src:`${kb}/${encodeURIComponent(a)}.svg`,alt:a},`${a}-${i}`))]},o))})}var fd=P(te(),1),pd=P(R(),1);function Cb(e){return e===void 0?"\u2014":`R$${e.toFixed(2).replace(".",",")}`}function fl({card:e,name:t,overBudget:n,className:r,as:o="span",title:a,onPriceChange:i}){let[l,s]=(0,fd.useState)(!1),[c,m]=(0,fd.useState)(""),u=e.pageLowestPrice===void 0,g=`${r}${u?" lmde-card__price--unknown":""}${n?" lmde-card__price--over-budget":""}`;function h(){i&&(m(e.pageLowestPrice!==void 0?String(e.pageLowestPrice):""),s(!0))}function x(){let f=Number.parseFloat(c.replace(",","."));!Number.isNaN(f)&&f>=0&&i?.(e.id,f),s(!1)}function v(f){f.key==="Enter"?x():f.key==="Escape"&&s(!1)}return l?(0,pd.jsx)("input",{type:"number",min:0,step:"0.01",className:"lmde-price-input",value:c,autoFocus:!0,onClick:f=>f.stopPropagation(),onPointerDown:f=>f.stopPropagation(),onChange:f=>m(f.target.value),onBlur:x,onKeyDown:v,"aria-label":`editar pre\xE7o de ${t}`}):(0,pd.jsx)(o,{className:g,title:a,onClick:f=>{f.stopPropagation(),h()},onPointerDown:f=>f.stopPropagation(),children:Cb(e.pageLowestPrice)})}var to=P(te(),1),gd=P(R(),1),pl=1,gl=99;function hl({card:e,name:t,onQuantityChange:n}){let[r,o]=(0,to.useState)(String(e.quantity));(0,to.useEffect)(()=>o(String(e.quantity)),[e.quantity]);let a=(0,to.useRef)(!1);function i(){if(a.current){a.current=!1,o(String(e.quantity));return}let s=Number.parseInt(r,10);if(Number.isNaN(s)){o(String(e.quantity));return}let c=Math.min(gl,Math.max(pl,s));o(String(c)),c!==e.quantity&&n?.(e.id,c)}function l(s){s.stopPropagation()}return n?(0,gd.jsx)("input",{type:"text",inputMode:"numeric",className:"lmde-qty",value:r,size:2,maxLength:2,title:`Quantidade entre ${pl} e ${gl}`,"aria-label":`quantidade de ${t}`,onPointerDown:l,onClick:l,onChange:s=>o(s.target.value.replace(/\D/g,"")),onBlur:i,onKeyDown:s=>{s.stopPropagation(),s.key==="Enter"?s.currentTarget.blur():s.key==="Escape"&&(a.current=!0,s.currentTarget.blur())}}):(0,gd.jsx)("span",{className:"lmde-qty lmde-qty--static","aria-label":`quantidade de ${t}`,children:e.quantity})}var Ct=P(te(),1);function Eg(e){return`https://www.ligamagic.com.br/?view=cards/card&card=${encodeURIComponent(e.name).replace(/%20/g,"+")}`}function Pg(e){return`https://scryfall.com/search?q=${encodeURIComponent(`!"${e.name}"`)}`}function _b(e){navigator.clipboard?.writeText(e)}function Sb(e){window.open(e,"_blank","noopener,noreferrer")}function Ng(e,t){let{nameLanguage:n="en",onMove:r,onRemove:o,onQuantityChange:a,copyText:i=_b,openPage:l=Sb}=t,s=Fe(e,n);return{quantity:a!==void 0&&!Qr(e.zone)?[{label:"Aumentar quantidade",run:()=>a(e.id,e.quantity+1),disabled:e.quantity>=gl},{label:"Diminuir quantidade",run:()=>a(e.id,e.quantity-1),disabled:e.quantity<=pl}]:[],move:al.filter(m=>m!==e.zone).map(m=>({label:`Mover para ${Xt[m]}`,run:()=>r(e.id,m)})),links:[{label:"Copiar nome",run:()=>i(s)},{label:"Ver na LigaMagic",run:()=>l(Eg(e))},{label:"Ver no Scryfall",run:()=>l(Pg(e))}],remove:[{label:"Excluir",run:()=>o(e.id),danger:!0}]}}var Mt=P(R(),1),yl=8;function vl({name:e,className:t,onOpen:n}){return(0,Mt.jsx)("button",{type:"button",className:t,"aria-label":`A\xE7\xF5es para ${e}`,"aria-haspopup":"menu",title:"A\xE7\xF5es da carta",onPointerDown:r=>r.stopPropagation(),onClick:r=>{r.stopPropagation();let o=r.currentTarget.getBoundingClientRect();n(o.left,o.bottom+4)},children:"\u22EE"})}var Ib="button, input, select, textarea, a, label";function bl(e){let t=e.target;if(!(t instanceof Element))return!1;let n=t.closest(Ib);return n===null||!e.currentTarget.contains(n)}function xl(e){if(e.clientX!==0||e.clientY!==0)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+16,y:t.top+t.height/2}}function zg({card:e,x:t,y:n,nameLanguage:r="en",onMove:o,onRemove:a,onQuantityChange:i,copyText:l,openPage:s,onClose:c}){let m=(0,Ct.useRef)(null),[u,g]=(0,Ct.useState)({left:t,top:n});(0,Ct.useLayoutEffect)(()=>{let d=m.current;if(!d)return;let p=d.getBoundingClientRect(),y=window.innerWidth-p.width-yl,w=window.innerHeight-p.height-yl;g({left:Math.max(yl,Math.min(t,y)),top:Math.max(yl,Math.min(n,w))})},[t,n]),(0,Ct.useEffect)(()=>{m.current?.querySelector("[role='menuitem']:not(:disabled)")?.focus()},[]),(0,Ct.useEffect)(()=>{function d(p){let y=m.current;y&&p.composedPath().includes(y)||c()}return window.addEventListener("pointerdown",d,!0),window.addEventListener("scroll",c,!0),window.addEventListener("resize",c),window.addEventListener("blur",c),()=>{window.removeEventListener("pointerdown",d,!0),window.removeEventListener("scroll",c,!0),window.removeEventListener("resize",c),window.removeEventListener("blur",c)}},[c]);function h(d){let p=Array.from(m.current?.querySelectorAll("[role='menuitem']:not(:disabled)")??[]),y=p.indexOf(d.target);d.key==="Escape"||d.key==="Tab"?(d.preventDefault(),c()):d.key==="ArrowDown"?(d.preventDefault(),p[(y+1)%p.length]?.focus()):d.key==="ArrowUp"?(d.preventDefault(),p[(y-1+p.length)%p.length]?.focus()):d.key==="Home"?(d.preventDefault(),p[0]?.focus()):d.key==="End"&&(d.preventDefault(),p[p.length-1]?.focus())}let x=Fe(e,r),v=Ng(e,{nameLanguage:r,onMove:o,onRemove:a,onQuantityChange:i,copyText:l,openPage:s}),I=[v.quantity,v.move,v.links,v.remove].filter(d=>d.length>0);function f(d){d.run(),c()}return(0,Mt.jsxs)("div",{ref:m,className:"lmde-context-menu",role:"menu","aria-label":`A\xE7\xF5es para ${x}`,style:{left:u.left,top:u.top},onKeyDown:h,onContextMenu:d=>d.preventDefault(),children:[(0,Mt.jsx)("div",{className:"lmde-context-menu__title","aria-hidden":"true",children:x}),I.map((d,p)=>(0,Mt.jsxs)(Ct.Fragment,{children:[p>0&&(0,Mt.jsx)(Lb,{}),d.map(y=>(0,Mt.jsx)(Db,{danger:y.danger,disabled:y.disabled,onClick:()=>f(y),children:y.label},y.label))]},p))]})}function Db({children:e,onClick:t,disabled:n,danger:r}){return(0,Mt.jsx)("button",{type:"button",role:"menuitem",className:`lmde-context-menu__item${r?" lmde-context-menu__item--danger":""}`,disabled:n,onClick:t,children:e})}function Lb(){return(0,Mt.jsx)("div",{className:"lmde-context-menu__separator",role:"separator"})}var ae=P(R(),1),Rg="O LigaMagic n\xE3o reconheceu esta linha";function Mg({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:o,onRemove:a,onPriceChange:i,onOpenMenu:l}){let s=Fe(e,r),c=or(e.name),m=ul(e.id);return(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsx)(hl,{card:e,name:s,onQuantityChange:Qr(e.zone)?void 0:o}),t&&(0,ae.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),m&&(0,ae.jsx)("span",{className:"lmde-card__flag",role:"img",title:Rg,"aria-label":Rg,children:"!"}),(0,ae.jsx)("span",{className:"lmde-card__name",title:s,children:s}),e.enrichment?.faceManaCosts?(0,ae.jsx)(va,{symbolGroups:e.enrichment.faceManaCosts}):(0,ae.jsx)(va,{symbols:e.pageManaCostSymbols??e.enrichment?.manaCost}),!c&&(0,ae.jsx)(fl,{card:e,name:s,overBudget:n,className:"lmde-card__price",title:n?"Conta para o deck estar acima do limite de or\xE7amento":void 0,onPriceChange:i}),l&&(0,ae.jsx)(vl,{name:s,className:"lmde-card__menu",onOpen:l})]})}function Eb({card:e,x:t,y:n,nameLanguage:r="en"}){let{imageUrl:o,unresolved:a}=Jr(e),i=Fe(e,r);return(0,ae.jsx)("div",{className:"lmde-hover-preview",style:{left:t,top:n},children:o?(0,ae.jsx)("img",{src:o,alt:i,className:"lmde-tile__img"}):(0,ae.jsx)("div",{className:`lmde-tile__placeholder${a?" lmde-tile__placeholder--unresolved":""}`,children:i})})}function wl({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:o,onRemove:a,onPriceChange:i,className:l,onContextMenu:s,onTap:c,onHover:m,dragOverlay:u}){let[g,h]=(0,Tg.useState)(null);if(u)return(0,ae.jsx)("div",{className:`lmde-card${l?` ${l}`:""}`,children:(0,ae.jsx)(Mg,{card:e,illegal:t,overBudget:n,nameLanguage:r})});let{attributes:x,listeners:v,setNodeRef:I,isDragging:f,transform:d,transition:p}=ol({id:e.id,data:{card:e}}),y={transform:Ye.Transform.toString(d),transition:p};return(0,ae.jsxs)("div",{ref:I,className:`lmde-card${f?" lmde-card--dragging":""}${l?` ${l}`:""}`,style:y,...v,...x,onClick:c?w=>bl(w)&&c(e):void 0,onContextMenu:s?w=>{w.preventDefault();let{x:C,y:k}=xl(w);s(e,C,k)}:void 0,onPointerEnter:w=>m?m(e):h({x:w.clientX,y:w.clientY}),onPointerMove:m?void 0:w=>h({x:w.clientX,y:w.clientY}),onPointerLeave:m?void 0:()=>h(null),children:[(0,ae.jsx)(Mg,{card:e,illegal:t,overBudget:n,nameLanguage:r,onQuantityChange:o,onRemove:a,onPriceChange:i,onOpenMenu:s?(w,C)=>s(e,w,C):void 0}),g&&!f&&(0,ae.jsx)(Eb,{card:e,x:g.x,y:g.y,nameLanguage:r})]})}var ye=P(R(),1),Ag="O LigaMagic n\xE3o reconheceu esta linha";function Ug({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:o,onRemove:a,onPriceChange:i,onOpenMenu:l}){let{imageUrl:s,unresolved:c}=Jr(e),m=Fe(e,r),u=or(e.name),g=ul(e.id);return(0,ye.jsxs)(ye.Fragment,{children:[(0,ye.jsxs)("div",{className:"lmde-tile__art",children:[s?(0,ye.jsx)("img",{src:s,alt:m,className:"lmde-tile__img"}):(0,ye.jsx)("div",{className:`lmde-tile__placeholder${c?" lmde-tile__placeholder--unresolved":""}`,children:m}),t&&(0,ye.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),g&&(0,ye.jsx)("span",{className:"lmde-card__flag",role:"img",title:Ag,"aria-label":Ag,children:"!"}),l&&(0,ye.jsx)(vl,{name:m,className:"lmde-tile__menu",onOpen:l})]}),(0,ye.jsxs)("div",{className:"lmde-tile__footer",children:[(0,ye.jsx)(hl,{card:e,name:m,onQuantityChange:Qr(e.zone)?void 0:o}),!u&&(0,ye.jsx)(fl,{card:e,name:m,overBudget:n,className:"lmde-tile__price",as:"div",onPriceChange:i})]})]})}function kl({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:o,onRemove:a,onPriceChange:i,className:l,onContextMenu:s,onTap:c,dragOverlay:m,onHover:u}){if(m)return(0,ye.jsx)("div",{className:`lmde-tile${l?` ${l}`:""}`,children:(0,ye.jsx)(Ug,{card:e,illegal:t,overBudget:n,nameLanguage:r})});let{attributes:g,listeners:h,setNodeRef:x,isDragging:v,transform:I,transition:f}=ol({id:e.id,data:{card:e}}),d={transform:Ye.Transform.toString(I),transition:f};return(0,ye.jsx)("div",{ref:x,className:`lmde-tile${v?" lmde-tile--dragging":""}${l?` ${l}`:""}`,style:d,onPointerEnter:u?()=>u(e):void 0,...h,...g,onClick:c?p=>bl(p)&&c(e):void 0,onContextMenu:s?p=>{p.preventDefault();let{x:y,y:w}=xl(p);s(e,y,w)}:void 0,children:(0,ye.jsx)(Ug,{card:e,illegal:t,overBudget:n,nameLanguage:r,onQuantityChange:o,onRemove:a,onPriceChange:i,onOpenMenu:s?(p,y)=>s(e,p,y):void 0})})}var T=P(R(),1);function Pb(e,t){return e==="type"?ll[t]??t:e==="color"?sl[t]??t:t}function Nb({collapsed:e}){return(0,T.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 10 10","aria-hidden":"true",className:`lmde-zone__chevron-icon${e?" lmde-zone__chevron-icon--collapsed":""}`,children:(0,T.jsx)("path",{d:"M1 3 L5 7 L9 3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}var Xt={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro",mainDeck:"Main Deck",sideboard:"Sideboard",maybeboard:"Maybeboard"};function jg({label:e,cards:t,blocked:n,gap:r,...o}){let a=o.viewMode==="visual";return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)("div",{className:"lmde-group__label",children:[e,(0,T.jsxs)("span",{className:"lmde-group__count",children:["(",t.reduce((i,l)=>i+l.quantity,0),")"]}),n&&(0,T.jsx)("span",{className:"lmde-group__hint",role:"status",children:"n\xE3o muda de grupo"})]}),(0,T.jsx)(og,{items:t.map(i=>i.id),strategy:a?rl:tg,children:(0,T.jsx)("div",{className:a?"lmde-tile-grid":"lmde-group__cards",children:t.map(i=>{let l={card:i,illegal:o.illegalCardIds?.has(i.id),overBudget:!!o.isDeckOverBudget&&cd(i),nameLanguage:o.nameLanguage,onQuantityChange:o.onQuantityChange,onRemove:o.onRemoveCard,onPriceChange:o.onPriceChange,onContextMenu:o.onCardContextMenu,onTap:o.onCardTap,onHover:o.onCardHover},s=r?.cardId===i.id?`lmde-insert-mark lmde-insert-mark--${r.after?"after":"before"}`:void 0;return a?(0,T.jsx)(kl,{...l,className:s},i.id):(0,T.jsx)(wl,{...l,className:s},i.id)})})})]})}function zb({group:e,feedback:t,...n}){let{setNodeRef:r,isOver:o}=fa({id:e.zone}),a=o||t.kind==="move"&&t.toZone===e.zone;return(0,T.jsxs)("div",{ref:r,className:`lmde-group lmde-group--lead${a?" lmde-group--active":""}`,"data-zone":e.zone,children:[(0,T.jsx)(jg,{...n,label:Xt[e.zone],cards:e.cards}),e.cards.length===0&&(0,T.jsxs)("p",{className:"lmde-group__empty",children:['Arraste uma carta para c\xE1 ou use "Mover para ',Xt[e.zone],'".']}),e.error&&(0,T.jsx)("div",{className:"lmde-zone__error",children:e.error})]})}function Bg({zone:e,cards:t,error:n,illegalCardIds:r,isDeckOverBudget:o,viewMode:a="list",groupingAxis:i="type",sortAxis:l="cmc",nameLanguage:s="en",sortNameLanguage:c="en",onQuantityChange:m,onRemoveCard:u,onPriceChange:g,onCardContextMenu:h,onCardTap:x,onCardHover:v,leadGroups:I=[],collapsed:f=!1,onToggleCollapse:d}){let{setNodeRef:p,isOver:y}=fa({id:e}),{active:w,over:C}=rr(),k=a==="visual",[,S]=(0,Og.useState)(!1),E=$=>S(ga($.active.rect.current.translated,$.over?.rect,k));rd({onDragMove:E,onDragOver:E});let D=mg(w?.data.current?.card,C?.data.current?.card,i,ga(w?.rect?.current?.translated,C?.rect,k)),N=D.kind==="move"&&D.toZone===e?D.gap:void 0,ue=y||D.kind==="move"&&D.toZone===e,me=pa(t,i,l,c),Te=t.reduce(($,ke)=>$+ke.quantity,0),mt={illegalCardIds:r,isDeckOverBudget:o,viewMode:a,nameLanguage:s,onQuantityChange:m,onRemoveCard:u,onPriceChange:g,onCardContextMenu:h,onCardTap:x,onCardHover:v},ft=I.filter($=>$.cards.length>0||$.showWhenEmpty),fe=(0,T.jsxs)("span",{className:"lmde-zone__title",children:[Xt[e],(0,T.jsxs)("span",{className:"lmde-zone__count",children:["(",Te,")"]})]});return(0,T.jsxs)("section",{ref:f?p:void 0,className:`lmde-zone${f?" lmde-zone--collapsed":""}${f&&ue?" lmde-zone--drop-active":""}`,"data-zone":e,children:[d?(0,T.jsxs)("button",{type:"button",className:"lmde-zone__header lmde-zone__header--toggle","aria-expanded":!f,"aria-label":f?`expandir ${Xt[e]}`:`recolher ${Xt[e]}`,title:f?`Expandir ${Xt[e]}`:`Recolher ${Xt[e]}`,onClick:d,children:[fe,(0,T.jsx)("span",{className:"lmde-zone__toggle","aria-hidden":"true",children:(0,T.jsx)("span",{className:"lmde-zone__chevron",children:(0,T.jsx)(Nb,{collapsed:f})})})]}):(0,T.jsx)("div",{className:"lmde-zone__header",children:fe}),n&&(0,T.jsx)("div",{className:"lmde-zone__error",children:n}),!f&&(0,T.jsxs)("div",{ref:p,className:`lmde-zone__dropzone${ue?" lmde-zone__dropzone--active":""}${a==="visual"?" lmde-zone__dropzone--visual":" lmde-zone__dropzone--columns"}`,children:[me.length===0&&ft.length===0&&(0,T.jsxs)("p",{className:"lmde-zone__empty",children:["Nenhuma carta nesta zona.",(0,T.jsx)("span",{className:"lmde-zone__empty-hint",children:"Arraste cartas para c\xE1 ou adicione pela busca."})]}),ft.map($=>(0,T.jsx)(zb,{group:$,feedback:D,...mt},$.zone)),me.map($=>{let ke=D.kind==="blocked"&&D.zone===e&&D.groupKey===$.type;return(0,T.jsx)("div",{className:`lmde-group${ke?" lmde-group--blocked":""}`,children:(0,T.jsx)(jg,{...mt,label:Pb(i,$.type),cards:$.cards,blocked:ke,gap:N&&$.cards.some(Y=>Y.id===N.cardId)?N:void 0})},$.type)})]})]})}var no=P(R(),1);function Fg({card:e,nameLanguage:t="en"}){if(!e)return(0,no.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta",children:(0,no.jsx)("div",{className:"lmde-preview__placeholder",children:"Passe o mouse sobre uma carta para v\xEA-la aqui."})});let{imageUrl:n,unresolved:r}=Jr(e),o=Fe(e,t);return(0,no.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta","data-card-id":e.id,children:n?(0,no.jsx)("img",{src:n,alt:o,className:"lmde-preview__img"}):(0,no.jsx)("div",{className:`lmde-preview__placeholder${r?" lmde-preview__placeholder--unresolved":""}`,children:o})})}var Rb={Colorless:"var(--lmde-mana-c)",White:"var(--lmde-mana-w)",Blue:"var(--lmde-mana-u)",Black:"var(--lmde-mana-b)",Red:"var(--lmde-mana-r)",Green:"var(--lmde-mana-g)",Multicolor:"var(--lmde-mana-gold)"},Mb="var(--lmde-line)";function qg(e){return Rb[e]??Mb}function hd(e){return e.filter(t=>t.zone==="mainDeck")}function Gg(e){let t=new Map;for(let n of hd(e)){let r=n.enrichment?.cmc;r!==void 0&&ar(n.enrichment?.typeLine)!=="Land"&&t.set(r,(t.get(r)??0)+n.quantity)}return[...t.entries()].sort(([n],[r])=>n-r).map(([n,r])=>({label:String(n),count:r}))}var Cl="Land",Tb="Terrenos";function Vg(e){let t=new Map;for(let r of hd(e)){if(!r.enrichment)continue;let o=ar(r.enrichment.typeLine)==="Land"?Cl:cl(r.enrichment.colorIdentity);t.set(o,(t.get(o)??0)+r.quantity)}return["Colorless","White","Blue","Black","Red","Green","Multicolor",Cl].filter(r=>t.has(r)).map(r=>({label:r===Cl?Tb:sl[r]??r,count:t.get(r),color:r===Cl?"var(--lmde-mana-land)":qg(r)}))}function $g(e){let t=new Map;for(let n of hd(e)){if(!n.enrichment)continue;let r=ar(n.enrichment.typeLine);t.set(r,(t.get(r)??0)+n.quantity)}return Kr.filter(n=>t.has(n)).map(n=>({label:sg[n],count:t.get(n)}))}var _t=P(R(),1);function _l({title:e,buckets:t}){let n=Math.max(1,...t.map(r=>r.count));return(0,_t.jsxs)("div",{className:"lmde-chart",children:[(0,_t.jsx)("div",{className:"lmde-chart__title",children:e}),t.length===0?(0,_t.jsx)("p",{className:"lmde-chart__empty",children:"Ainda sem cartas no Main Deck"}):(0,_t.jsx)("div",{className:"lmde-chart__rows",role:"table","aria-label":e,children:t.map(r=>(0,_t.jsxs)("div",{className:"lmde-chart__row",role:"row",children:[(0,_t.jsx)("span",{className:"lmde-chart__label",role:"cell",children:r.label}),(0,_t.jsx)("div",{className:"lmde-chart__track",role:"cell",children:(0,_t.jsx)("div",{className:"lmde-chart__bar",style:{width:`${r.count/n*100}%`,backgroundColor:r.color}})}),(0,_t.jsx)("span",{className:"lmde-chart__count",role:"cell",children:r.count})]},r.label))})]})}var ro=P(R(),1);function Wg({cards:e}){return(0,ro.jsxs)("section",{className:"lmde-charts","aria-label":"Gr\xE1ficos do Main Deck",children:[(0,ro.jsx)(_l,{title:"Curva de Mana",buckets:Gg(e)}),(0,ro.jsx)(_l,{title:"Cor",buckets:Vg(e)}),(0,ro.jsx)(_l,{title:"Tipo",buckets:$g(e)})]})}var En=P(R(),1);function Zg({cards:e,zoneError:t,illegalCardIds:n,isDeckOverBudget:r,viewMode:o,groupingAxis:a,sortAxis:i,sortNameLanguage:l,nameLanguage:s,filter:c=Xr,collapsedZones:m,onToggleCollapse:u,hasCommander:g=!1,onQuantityChange:h,onRemoveCard:x,onPriceChange:v,onCardContextMenu:I,onCardTap:f}){let[d,p]=(0,Hg.useState)(),y=sd(e),w=sd(e.filter(E=>_g(E,c))),C=e.find(E=>E.id===d)??y.comandante[0]??y.comandanteParceiro[0]??y.mainDeck[0],k=E=>t?.zone===E?t.message:void 0;function S(E,D){return(0,En.jsx)(Bg,{zone:E,cards:w[E],error:k(E),illegalCardIds:n,isDeckOverBudget:r,viewMode:o,groupingAxis:a,sortAxis:i,sortNameLanguage:l,nameLanguage:s,onQuantityChange:h,onRemoveCard:x,onPriceChange:v,onCardContextMenu:I,onCardTap:f,onCardHover:N=>p(N.id),collapsed:m.has(E),onToggleCollapse:()=>u(E),...D})}return(0,En.jsxs)("div",{className:"lmde-tab__main-row",children:[(0,En.jsxs)("aside",{className:"lmde-tab__side",children:[(0,En.jsx)(Fg,{card:C,nameLanguage:s}),(0,En.jsx)(Wg,{cards:e})]}),(0,En.jsxs)("div",{className:"lmde-tab__deck-list",children:[S("mainDeck",{leadGroups:[{zone:"comandante",cards:w.comandante,error:k("comandante"),showWhenEmpty:g&&!Cg(c)},{zone:"comandanteParceiro",cards:w.comandanteParceiro,error:k("comandanteParceiro")}]}),S("sideboard",{}),S("maybeboard",{})]})]})}var Tt=P(te(),1);var A=P(R(),1),Ab=[{color:"W",label:"Branco"},{color:"U",label:"Azul"},{color:"B",label:"Preto"},{color:"R",label:"Vermelho"},{color:"G",label:"Verde"},{color:"C",label:"Incolor"}],Ub=Array.from({length:ha+1},(e,t)=>t);function Ob(){return(0,A.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:(0,A.jsx)("path",{d:"M1 2h12L8.5 7.5V12l-3 1.2V7.5z",fill:"currentColor"})})}function yd(e,t){return e.includes(t)?e.filter(n=>n!==t):[...e,t]}function Qg({filter:e,onFilterChange:t}){let[n,r]=(0,Tt.useState)(!1),o=(0,Tt.useRef)(null),a=(0,Tt.useRef)(null),i=(0,Tt.useRef)(null),l=(0,Tt.useId)(),s=md(e),c=u=>t({...e,...u});(0,Tt.useEffect)(()=>{if(!n)return;i.current?.focus();function u(g){let h=o.current;h&&g.composedPath().includes(h)||r(!1)}return window.addEventListener("pointerdown",u,!0),()=>window.removeEventListener("pointerdown",u,!0)},[n]);function m(u){u.key==="Escape"&&(u.preventDefault(),r(!1),a.current?.focus())}return(0,A.jsxs)("div",{className:"lmde-filter",ref:o,onKeyDown:n?m:void 0,children:[(0,A.jsxs)("button",{ref:a,type:"button",className:`lmde-filter__button${s>0?" lmde-filter__button--active":""}`,"aria-expanded":n,"aria-controls":n?l:void 0,"aria-label":s>0?`Filtros (${s} em uso)`:"Filtros",onClick:()=>r(u=>!u),children:[(0,A.jsx)(Ob,{}),"Filtros",s>0&&(0,A.jsx)("span",{className:"lmde-filter__count","aria-hidden":"true",children:s})]}),n&&(0,A.jsxs)("div",{className:"lmde-filter__panel",id:l,role:"dialog","aria-label":"Filtrar cartas do deck",children:[(0,A.jsxs)("label",{className:"lmde-filter__section",children:[(0,A.jsx)("span",{className:"lmde-filter__heading",children:"Nome"}),(0,A.jsx)("input",{ref:i,type:"search",className:"lmde-filter__text",placeholder:"Parte do nome, em ingl\xEAs ou portugu\xEAs","aria-label":"Filtrar cartas do deck por nome",value:e.name,onChange:u=>c({name:u.target.value})})]}),(0,A.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,A.jsx)("legend",{className:"lmde-filter__heading",children:"Cor"}),(0,A.jsx)("div",{className:"lmde-filter__chips",children:Ab.map(({color:u,label:g})=>(0,A.jsx)("button",{type:"button",className:"lmde-filter__chip lmde-filter__chip--mana","aria-pressed":e.colors.includes(u),"aria-label":g,title:g,onClick:()=>c({colors:yd(e.colors,u)}),children:(0,A.jsx)(va,{symbols:[u]})},u))})]}),(0,A.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,A.jsx)("legend",{className:"lmde-filter__heading",children:"Custo de mana"}),(0,A.jsx)("div",{className:"lmde-filter__chips",children:Ub.map(u=>(0,A.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.cmc.includes(u),"aria-label":u===ha?`Custo ${u} ou mais`:`Custo ${u}`,onClick:()=>c({cmc:yd(e.cmc,u)}),children:u===ha?`${u}+`:u},u))})]}),(0,A.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,A.jsx)("legend",{className:"lmde-filter__heading",children:"Tipo"}),(0,A.jsx)("div",{className:"lmde-filter__chips",children:Kr.map(u=>(0,A.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.types.includes(u),onClick:()=>c({types:yd(e.types,u)}),children:ll[u]},u))})]}),(0,A.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,A.jsx)("legend",{className:"lmde-filter__heading",children:"Valor (R$)"}),(0,A.jsxs)("div",{className:"lmde-filter__range",children:[(0,A.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xEDn.","aria-label":"Valor m\xEDnimo, em reais",value:e.priceMin,onChange:u=>c({priceMin:u.target.value})}),(0,A.jsx)("span",{"aria-hidden":"true",children:"at\xE9"}),(0,A.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xE1x.","aria-label":"Valor m\xE1ximo, em reais",value:e.priceMax,onChange:u=>c({priceMax:u.target.value})})]})]}),(0,A.jsx)("div",{className:"lmde-filter__footer",children:(0,A.jsx)("button",{type:"button",className:"lmde-filter__clear",disabled:s===0,onClick:()=>t(Xr),children:"Limpar filtros"})})]})]})}var j=P(R(),1),jb={type:"Tipo",color:"Cor",cmc:"Custo de Mana"},Bb={cmc:"Custo de Mana",name:"Nome",color:"Cor",price:"Valor (R$)"};function Fb(){return(0,j.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:[(0,j.jsx)("rect",{x:"1",y:"2",width:"12",height:"2",rx:"1",fill:"currentColor"}),(0,j.jsx)("rect",{x:"1",y:"6",width:"12",height:"2",rx:"1",fill:"currentColor"}),(0,j.jsx)("rect",{x:"1",y:"10",width:"12",height:"2",rx:"1",fill:"currentColor"})]})}function qb(){return(0,j.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:[(0,j.jsx)("rect",{x:"1",y:"1",width:"5",height:"5",rx:"1",fill:"currentColor"}),(0,j.jsx)("rect",{x:"8",y:"1",width:"5",height:"5",rx:"1",fill:"currentColor"}),(0,j.jsx)("rect",{x:"1",y:"8",width:"5",height:"5",rx:"1",fill:"currentColor"}),(0,j.jsx)("rect",{x:"8",y:"8",width:"5",height:"5",rx:"1",fill:"currentColor"})]})}function Kg(e){return(0,j.jsxs)("div",{className:"lmde-toolbar",children:[(0,j.jsx)(Qg,{filter:e.filter,onFilterChange:e.onFilterChange}),(0,j.jsxs)("div",{className:"lmde-tab__view-toggle",role:"group","aria-label":"Modo de visualiza\xE7\xE3o",children:[(0,j.jsx)("span",{className:"lmde-tab__view-toggle-label",children:"Visualiza\xE7\xE3o"}),(0,j.jsx)("button",{type:"button","aria-pressed":e.viewMode==="list","aria-label":"Ver em lista",title:"Ver em lista",onClick:()=>e.onViewModeChange("list"),children:(0,j.jsx)(Fb,{})}),(0,j.jsx)("button",{type:"button","aria-pressed":e.viewMode==="visual","aria-label":"Ver em modo visual",title:"Ver em modo visual",onClick:()=>e.onViewModeChange("visual"),children:(0,j.jsx)(qb,{})})]}),(0,j.jsxs)("label",{className:"lmde-tab__grouping",children:[(0,j.jsx)("span",{className:"lmde-tab__grouping-text",children:"Agrupar por"}),(0,j.jsx)("select",{value:e.groupingAxis,onChange:t=>e.onGroupingAxisChange(t.target.value),children:Object.entries(jb).map(([t,n])=>(0,j.jsx)("option",{value:t,children:n},t))})]}),(0,j.jsxs)("label",{className:"lmde-tab__grouping",children:[(0,j.jsx)("span",{className:"lmde-tab__grouping-text",children:"Ordenar por"}),(0,j.jsx)("select",{value:e.sortAxis,onChange:t=>e.onSortAxisChange(t.target.value),children:Object.entries(Bb).map(([t,n])=>(0,j.jsx)("option",{value:t,children:n},t))})]}),e.showResync&&(0,j.jsx)("button",{type:"button",className:"lmde-tab__resync-sort",title:"Redefine a ordena\xE7\xE3o para o eixo ativo, descartando a ordem manual","aria-label":"Redefinir ordena\xE7\xE3o para o eixo ativo",onClick:e.onResync,children:"\u21BB"}),e.search&&(0,j.jsx)("div",{className:"lmde-toolbar__end",children:e.search})]})}var Je=P(R(),1);function Yg(){return(0,Je.jsxs)("span",{className:"lmde-legality__as-of",children:["Lista de banidos do Duel atualizada em ",bg]})}function Xg({legality:e,format:t}){let n=t.legality.kind==="duel500-banlist";if(e.status==="unchecked")return(0,Je.jsxs)("div",{className:"lmde-legality lmde-legality--unchecked",children:[(0,Je.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),"Legalidade n\xE3o verificada neste formato"]});if(e.status==="unknown")return(0,Je.jsxs)("div",{className:"lmde-legality lmde-legality--unknown",children:[(0,Je.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),"N\xE3o foi poss\xEDvel verificar a legalidade \u2014 o Scryfall est\xE1 inacess\xEDvel"]});let r=e.illegalCardIds.size;return r===0?(0,Je.jsxs)("div",{className:"lmde-legality",children:[(0,Je.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),"Nenhuma carta ilegal",n&&(0,Je.jsx)(Yg,{})]}):(0,Je.jsxs)("div",{className:"lmde-legality lmde-legality--illegal",children:[(0,Je.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),r," ",r===1?"carta ilegal":"cartas ilegais",n&&(0,Je.jsx)(Yg,{})]})}var th=P(te(),1),Jt=P(R(),1);function Pn(e){return`R$${e.toFixed(2).replace(".",",")}`}function Gb(e,t){return`${Math.round(e/t*100)}%`}function Jg(e){if(e!==0)return`${e} ${e===1?"carta sem pre\xE7o":"cartas sem pre\xE7o"}`}function eh({amount:e,state:t,details:n,label:r,className:o}){let a=(0,th.useId)(),i=n.filter(l=>!!l);return(0,Jt.jsxs)("div",{className:`lmde-total lmde-total--${t} ${o}`,tabIndex:0,"aria-label":r,"aria-describedby":a,children:[(0,Jt.jsx)("span",{className:"lmde-total__amount",children:e}),(0,Jt.jsx)("span",{className:"lmde-total__tip",role:"tooltip",id:a,children:i.map(l=>(0,Jt.jsx)("span",{className:"lmde-total__tip-line",children:l},l))})]})}function nh({budget:e,value:t}){return(0,Jt.jsxs)("div",{className:"lmde-totals",children:[e&&(0,Jt.jsx)(eh,{className:"lmde-total--value",amount:Pn(e.total),state:e.isOverCap?"over":"ok",label:`Valor total: ${Pn(e.total)} de ${Pn(e.cap)}`,details:[`${Gb(e.total,e.cap)} do limite de ${Pn(e.cap)}`,e.isOverCap?`${Pn(e.overAmount)} acima do limite`:`${Pn(e.cap-e.total)} restantes`,Jg(e.cardsMissingPrice.length)]}),t&&(0,Jt.jsx)(eh,{className:"lmde-total--value",amount:Pn(t.total),state:"neutral",label:`Valor total: ${Pn(t.total)}`,details:["Valor total do deck","Este formato n\xE3o tem limite de valor",Jg(t.cardsMissingPrice.length)]})]})}var bd=P(te(),1);var Vb=new Set(["comandante","comandanteParceiro"]),$b={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro"};function Wb(e){return`${$b[e]} j\xE1 tem um comandante. Apenas um comandante parceiro pode ser adicionado, e somente no slot Comandante Parceiro.`}function rh(e,t,n){let r=e.find(o=>o.id===t);return r?r.zone===n?{cards:e}:Vb.has(n)&&e.find(a=>a.zone===n&&a.id!==t)?{cards:e,error:Wb(n)}:{cards:e.map(o=>o.id===t?{...o,zone:n}:o)}:{cards:e,error:"Carta n\xE3o encontrada."}}function oh(e,t,n){let r=Math.max(0,Math.floor(n));return e.map(o=>o.id===t?{...o,quantity:r}:o)}function ah(e,t,n){return n!==void 0&&(Number.isNaN(n)||n<0)?e:e.map(r=>{if(r.id!==t)return r;let{manualPrice:o,...a}=r;return n===void 0?{...a,pageLowestPrice:void 0}:{...a,pageLowestPrice:n,manualPrice:!0}})}function ih(e,t){return e.filter(n=>n.id!==t)}function lh(e,t,n,r){let o=new Map(r.map((a,i)=>[a,i]));return e.map(a=>{let i=o.get(a.id);return i===void 0?a:{...a,customOrder:{axis:t,groupKey:n,rank:i}}})}function sh(e){return e.map(t=>{if(t.customOrder===void 0)return t;let{customOrder:n,...r}=t;return r})}var le=e=>({kind:"scryfall",key:e}),ba={kind:"none"};function et(e,t,n,r,o){return{ligamagicId:e,label:t,legality:n,singleton:!0,cardCountCap:r,...o?{budgetCap:o}:{}}}function K(e,t,n=ba,r=!1){return{ligamagicId:e,label:t,legality:n,singleton:r}}var ch=[K("1","Standard",le("standard")),K("3","Modern",le("modern")),K("4","Legacy",le("legacy")),K("5","Vintage",le("vintage")),et("6","Brawl",le("standardbrawl"),59),K("7","Block"),K("8","Canadian Highlander",ba,!0),et("9","Commander",le("commander"),99),et("10","Duel Commander",le("duel"),99),K("11","Extended"),K("12","Frontier"),K("13","Highlander",ba,!0),K("14","Limited"),K("15","Pauper",le("pauper")),K("16","Peasant"),K("17","Silverblack"),K("18","THG"),et("19","Tiny Leaders",ba,49),K("20","Premodern",le("premodern")),K("21","Pioneer",le("pioneer")),K("22","Livre (Sem formato definido)"),K("23","Historic",le("historic")),K("24","Conquest"),et("25","Brawl Historic",le("brawl"),99),et("26","Leviathan Commander",le("commander"),99),K("27","Alchemy",le("alchemy")),K("28","Explorer"),et("29","Oathbreaker",le("oathbreaker"),59),et("30","Commander 250",le("commander"),99,250),et("31","Duel Commander 500",{kind:"duel500-banlist"},99,500),K("32","Atemporal",le("timeless")),K("33","Sacola 50"),et("34","Commander 300",le("commander"),99,300),et("35","Commander 500",le("commander"),99,500),et("36","Competitive Brawl",ba,99),et("37","Commander 10",le("commander"),99,10)],vd=new Map(ch.map(e=>[e.ligamagicId,e])),Hb=e=>e.trim().toLowerCase().replace(/\s+/g," "),dh=new Map(ch.map(e=>[Hb(e.label),e]));dh.set("commander 500 duel",vd.get("31"));dh.set("livre",vd.get("22"));var uh=vd.get("35");var mh=[{id:"demo-card-1",name:"Thranduil, the Elvenking",quantity:1,zone:"comandante",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a5e6ce576a18-nahbe-14lpz-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Thranduil, the Elvenking",enrichment:{name:"Thranduil, the Elvenking",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"fe2fe8fa-3b99-44c1-bab9-922e5c864952",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2fe8fa-3b99-44c1-bab9-922e5c864952.jpg?1784377043"},enrichmentStatus:"ok"},{id:"demo-card-2",name:"Dawnhand Dissident",quantity:1,zone:"mainDeck",pageLowestPrice:2.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c3178a824f-n5dg4-34lc6-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["B"],pageNamePt:"Dawnhand Dissident",enrichment:{name:"Dawnhand Dissident",typeLine:"Creature \u2014 Elf Warlock",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6ac1f765-f348-4813-88dc-26376e0f3f33",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ac1f765-f348-4813-88dc-26376e0f3f33.jpg?1783904467"},enrichmentStatus:"ok"},{id:"demo-card-3",name:"Fyndhorn Elves",quantity:1,zone:"mainDeck",pageLowestPrice:12.72,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db19d576c5-pa1v2-m1asz-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Fyndhorn",enrichment:{name:"Fyndhorn Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"450744cf-7eba-491b-97b0-ca80c6368bbb",imageUrl:"https://cards.scryfall.io/normal/front/4/5/450744cf-7eba-491b-97b0-ca80c6368bbb.jpg?1783928794"},enrichmentStatus:"ok"},{id:"demo-card-4",name:"Llanowar Elves",quantity:1,zone:"mainDeck",pageLowestPrice:.96,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176b3c7234-84n3j-mgl3x-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Llanowar",enrichment:{name:"Llanowar Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6a0b230b-d391-4998-a3f7-7b158a0ec2cd",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a0b230b-d391-4998-a3f7-7b158a0ec2cd.jpg?1783909057"},enrichmentStatus:"ok"},{id:"demo-card-5",name:"Elvish Mystic",quantity:1,zone:"mainDeck",pageLowestPrice:1.83,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd91dc56523-83j79-rz270-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["G"],pageNamePt:"M\xEDstico \xC9lfico",enrichment:{name:"Elvish Mystic",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"08b9a296-3b76-4f8f-9d71-7c9af92bb3b4",imageUrl:"https://cards.scryfall.io/normal/front/0/8/08b9a296-3b76-4f8f-9d71-7c9af92bb3b4.jpg?1785647413"},enrichmentStatus:"ok"},{id:"demo-card-6",name:"Quirion Ranger",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db2488f455-d0zf6-umfa2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Patrulheiro Quirion",enrichment:{name:"Quirion Ranger",typeLine:"Creature \u2014 Elf Ranger",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"320fdf89-e158-41c5-b0bf-fee9dec36a75",imageUrl:"https://cards.scryfall.io/normal/front/3/2/320fdf89-e158-41c5-b0bf-fee9dec36a75.jpg?1783926781"},enrichmentStatus:"ok"},{id:"demo-card-7",name:"Devoted Druid",quantity:1,zone:"mainDeck",pageLowestPrice:5.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68bbac398-9cnpj-a0etr-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida Devotado",enrichment:{name:"Devoted Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"22589a81-3ea8-4e78-98c9-c015e7539cf9",imageUrl:"https://cards.scryfall.io/normal/front/2/2/22589a81-3ea8-4e78-98c9-c015e7539cf9.jpg?1783904550"},enrichmentStatus:"ok"},{id:"demo-card-8",name:"Incubation Druid",quantity:1,zone:"mainDeck",pageLowestPrice:3.38,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d23566f82-63k1j-tmajh-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida da Incuba\xE7\xE3o",enrichment:{name:"Incubation Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d",imageUrl:"https://cards.scryfall.io/normal/front/b/3/b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d.jpg?1783917139"},enrichmentStatus:"ok"},{id:"demo-card-9",name:"Iron-Shield Elf",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c317e2fabd-d5821-xyzr0-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Iron-Shield Elf",enrichment:{name:"Iron-Shield Elf",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9e0140b2-0185-4adb-b365-2611ce89a0e2",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e0140b2-0185-4adb-b365-2611ce89a0e2.jpg?1783904461"},enrichmentStatus:"ok"},{id:"demo-card-10",name:"Muse Seeker",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d3f32a50749-v0ear-b7k3v-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Muse Seeker",enrichment:{name:"Muse Seeker",typeLine:"Creature \u2014 Elf Wizard",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"71cb4a6b-b500-4b28-bcdb-ec4188242f39",imageUrl:"https://cards.scryfall.io/normal/front/7/1/71cb4a6b-b500-4b28-bcdb-ec4188242f39.jpg?1783903688"},enrichmentStatus:"ok"},{id:"demo-card-11",name:"Priest of Titania",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66312e3d6622b-kmot7-16n0h-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Sacerdote de Tit\xE2nia",enrichment:{name:"Priest of Titania",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"eb11921b-1b28-483f-a707-4de21a6daa31",imageUrl:"https://cards.scryfall.io/normal/front/e/b/eb11921b-1b28-483f-a707-4de21a6daa31.jpg?1783911212"},enrichmentStatus:"ok"},{id:"demo-card-12",name:"Woodland Weavemaster",quantity:1,zone:"mainDeck",pageLowestPrice:.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6910417af8f-283uy-i6q58-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Woodland Weavemaster",enrichment:{name:"Woodland Weavemaster",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"fe2b4bcf-56de-44d3-83af-aeb27f82c25e",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2b4bcf-56de-44d3-83af-aeb27f82c25e.jpg?1785237990"},enrichmentStatus:"ok"},{id:"demo-card-13",name:"Elvish Harbinger",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db167564a9-tkw4f-5px6g-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Anunciadora \xC9lfica",enrichment:{name:"Elvish Harbinger",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"78db70ff-f68c-474a-9785-12a71be4f699",imageUrl:"https://cards.scryfall.io/normal/front/7/8/78db70ff-f68c-474a-9785-12a71be4f699.jpg?1783938774"},enrichmentStatus:"ok"},{id:"demo-card-14",name:"Elvish Archdruid",quantity:1,zone:"mainDeck",pageLowestPrice:3.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/6721757b8e260-zeb93-wyxj2-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Arqueodruida Elfo",enrichment:{name:"Elvish Archdruid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"006ff5a3-355b-4a7d-b402-bb3c8d32a585",imageUrl:"https://cards.scryfall.io/normal/front/0/0/006ff5a3-355b-4a7d-b402-bb3c8d32a585.jpg?1785497593"},enrichmentStatus:"ok"},{id:"demo-card-15",name:"Timberwatch Elf",quantity:1,zone:"mainDeck",pageLowestPrice:11.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479837/600ff139e7086-r75oz-qlb4o-2041509598600ff139e70e5.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Elfo Vigia dos Pinheiros",enrichment:{name:"Timberwatch Elf",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"38807f17-1cf2-4736-ad10-df6c8b1a9f55",imageUrl:"https://cards.scryfall.io/normal/front/3/8/38807f17-1cf2-4736-ad10-df6c8b1a9f55.jpg?1783928309"},enrichmentStatus:"ok"},{id:"demo-card-16",name:"Ezuri, Renegade Leader",quantity:1,zone:"mainDeck",pageLowestPrice:29.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/179141/5f42440dc788f-xocme8-50v8tr-a3c65c2974270fd093ee8a9bf8ae7d0b.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Ezuri, L\xEDder Renegado",enrichment:{name:"Ezuri, Renegade Leader",typeLine:"Legendary Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"8a448dbf-08a1-4145-a4b2-0265cc9f2e53",imageUrl:"https://cards.scryfall.io/normal/front/8/a/8a448dbf-08a1-4145-a4b2-0265cc9f2e53.jpg?1783935094"},enrichmentStatus:"ok"},{id:"demo-card-17",name:"Glissa Sunslayer",quantity:1,zone:"mainDeck",pageLowestPrice:5.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68dbcdef8-pwxiz-xae2c-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Glissa, Matadora do Sol",enrichment:{name:"Glissa Sunslayer",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"682b1b62-338a-49d1-9d4e-2d8ee2e6fc76",imageUrl:"https://cards.scryfall.io/normal/front/6/8/682b1b62-338a-49d1-9d4e-2d8ee2e6fc76.jpg?1783904544"},enrichmentStatus:"ok"},{id:"demo-card-18",name:"Marwyn, the Nurturer",quantity:1,zone:"mainDeck",pageLowestPrice:22.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176d57b0e4-w7jr0-6ylq1-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Marwyn, a Nutriz",enrichment:{name:"Marwyn, the Nurturer",typeLine:"Legendary Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"aad61d99-5c8e-47b7-ab1a-e70905f59205",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aad61d99-5c8e-47b7-ab1a-e70905f59205.jpg?1783928311"},enrichmentStatus:"ok"},{id:"demo-card-19",name:"Imperious Perfect",quantity:1,zone:"mainDeck",pageLowestPrice:1.02,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480138/637d14286ecf8-dj1ca-g2mfk-876114171637d14286ed45.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Perfeita Imperiosa",enrichment:{name:"Imperious Perfect",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"83b4a09f-ea53-42b4-a41a-4299192a6fd3",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83b4a09f-ea53-42b4-a41a-4299192a6fd3.jpg?1783908890"},enrichmentStatus:"ok"},{id:"demo-card-20",name:"Reclamation Sage",quantity:1,zone:"mainDeck",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545fc08375-5l0gb-sfnym-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"S\xE1bio da Reivindica\xE7\xE3o",enrichment:{name:"Reclamation Sage",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1918ea65-ab7f-4d40-97fd-a656c892a2a1",imageUrl:"https://cards.scryfall.io/normal/front/1/9/1918ea65-ab7f-4d40-97fd-a656c892a2a1.jpg?1783909055"},enrichmentStatus:"ok"},{id:"demo-card-21",name:"Greenhilt Trainee",quantity:1,zone:"mainDeck",pageLowestPrice:.08,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/176/626c500404cb0-wxy8r-xjk69-62069934626c500404cfa.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Aprendiz de Punho Verde",enrichment:{name:"Greenhilt Trainee",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"370f8ef5-c809-43cc-903a-077fad33cd30",imageUrl:"https://cards.scryfall.io/normal/front/3/7/370f8ef5-c809-43cc-903a-077fad33cd30.jpg?1783941301"},enrichmentStatus:"ok"},{id:"demo-card-22",name:"Jarad, Golgari Lich Lord",quantity:1,zone:"mainDeck",pageLowestPrice:2.51,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc3d4d988-vq1kh-dof0e-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","B","G","G"],pageNamePt:"Jarad, Senhor Lich dos Golgari",enrichment:{name:"Jarad, Golgari Lich Lord",typeLine:"Legendary Creature \u2014 Zombie Elf",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"6870b355-e53d-4fa2-887b-0f0445bcd9c5",imageUrl:"https://cards.scryfall.io/normal/front/6/8/6870b355-e53d-4fa2-887b-0f0445bcd9c5.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-23",name:"Lathril, Blade of the Elves",quantity:1,zone:"mainDeck",pageLowestPrice:6,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545c2ef3bb-a8jns-iu4rq-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Lathril, Espada dos Elfos",enrichment:{name:"Lathril, Blade of the Elves",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"8d4e5480-a287-4a25-b855-a26dae555b1c",imageUrl:"https://cards.scryfall.io/normal/front/8/d/8d4e5480-a287-4a25-b855-a26dae555b1c.jpg?1783909053"},enrichmentStatus:"ok"},{id:"demo-card-24",name:"Immaculate Magistrate",quantity:1,zone:"mainDeck",pageLowestPrice:2.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479823/5f9aded88f53c-awem6-uf89w-5669286755f9aded88f583.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Magistrado Imaculado",enrichment:{name:"Immaculate Magistrate",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d9208db8-1ba5-4f9c-90a4-03e377ae6f86",imageUrl:"https://cards.scryfall.io/normal/front/d/9/d9208db8-1ba5-4f9c-90a4-03e377ae6f86.jpg?1783928793"},enrichmentStatus:"ok"},{id:"demo-card-25",name:"Shadowheart, Dark Justiciar",quantity:1,zone:"mainDeck",pageLowestPrice:1.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479911/6287b7f6f048f-qz01e-jz6pw-18795836056287b7f6f04e1.jpg",pageManaCostSymbols:["3","B"],pageNamePt:"Sombralma, Justiciar Sombria",enrichment:{name:"Shadowheart, Dark Justiciar",typeLine:"Legendary Creature \u2014 Human Elf Cleric",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"13a0913d-776b-4ef8-adef-8861349df2b5",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13a0913d-776b-4ef8-adef-8861349df2b5.jpg?1783922752"},enrichmentStatus:"ok"},{id:"demo-card-26",name:"Yeva, Nature's Herald",quantity:1,zone:"mainDeck",pageLowestPrice:3.8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480402/6578ede2d4034-5lgtr-5wd30-9acbf35a50f4c1ad14351c9f25b1e71c.jpg",pageManaCostSymbols:["2","G","G"],pageNamePt:"Yeva, Arauto da Natureza",enrichment:{name:"Yeva, Nature's Herald",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"67ff9ba3-cd2b-4970-b4da-22104b10a4a4",imageUrl:"https://cards.scryfall.io/normal/front/6/7/67ff9ba3-cd2b-4970-b4da-22104b10a4a4.jpg?1783913297"},enrichmentStatus:"ok"},{id:"demo-card-27",name:"Underrealm Lich",quantity:1,zone:"mainDeck",pageLowestPrice:12.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480400/65b043858c8e4-vj8a3-go1q7-bfea4236c6d6078eec442ec802605fc9.jpg",pageManaCostSymbols:["3","B","G"],pageNamePt:"Lich do Reino Subterr\xE2neo",enrichment:{name:"Underrealm Lich",typeLine:"Creature \u2014 Zombie Elf Shaman",colorIdentity:["B","G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"30c94b1b-35be-4c98-b279-80d95b28201e",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30c94b1b-35be-4c98-b279-80d95b28201e.jpg?1783912513"},enrichmentStatus:"ok"},{id:"demo-card-28",name:"Maralen, Fae Ascendant",quantity:1,zone:"mainDeck",pageLowestPrice:1.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696007ac0366e-69j2v-s063z-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Maralen, Fae Ascendant",enrichment:{name:"Maralen, Fae Ascendant",typeLine:"Legendary Creature \u2014 Elf Faerie Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"c50f5408-5b5c-41dc-807e-136233403a09",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c50f5408-5b5c-41dc-807e-136233403a09.jpg?1783904406"},enrichmentStatus:"ok"},{id:"demo-card-29",name:"Selfless Safewright",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d7295dcea9-rvxkh-yi75r-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["3","G","G"],pageNamePt:"Selfless Safewright",enrichment:{name:"Selfless Safewright",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"ac95b1c3-9eb2-4f80-bb32-72b36817d622",imageUrl:"https://cards.scryfall.io/normal/front/a/c/ac95b1c3-9eb2-4f80-bb32-72b36817d622.jpg?1783904421"},enrichmentStatus:"ok"},{id:"demo-card-30",name:"Disciple of Freyalise",quantity:1,zone:"mainDeck",pageLowestPrice:10.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664e55891239a-s6ueb-fpbyx-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["3","G","G","G"],pageNamePt:"Disc\xEDpula de Freyalise",enrichment:{name:"Disciple of Freyalise // Garden of Freyalise",typeLine:"Creature \u2014 Elf Druid // Land",colorIdentity:["G"],cmc:6,layout:"modal_dfc",legalInCommander:!0,scryfallId:"a8e9ea5a-5e10-4b77-baef-0352ff035483",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e9ea5a-5e10-4b77-baef-0352ff035483.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-31",name:"Thranduil, Sindarin Liege // Silvan Rally",quantity:1,zone:"mainDeck",pageLowestPrice:.66,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6bc1b255414-57fxh-jhilr-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","GU","GU","1","GU","GU"],pageNamePt:"Thranduil, Sindarin Liege // Silvan Rally",enrichment:{name:"Thranduil, Sindarin Liege // Silvan Rally",typeLine:"Legendary Creature \u2014 Elf Noble // Sorcery \u2014 Adventure",colorIdentity:["G","U"],cmc:4,layout:"adventure",legalInCommander:!0,scryfallId:"481870ee-d1f7-421b-86e1-570ea933bbbc",imageUrl:"https://cards.scryfall.io/normal/front/4/8/481870ee-d1f7-421b-86e1-570ea933bbbc.jpg?1785412747"},enrichmentStatus:"ok"},{id:"demo-card-32",name:"Tyvar, Jubilant Brawler",quantity:1,zone:"mainDeck",pageLowestPrice:12.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480158/63d3ad9f1ff41-vsiet-datmu-95760902263d3ad9f1ff8c.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Tyvar, Lutador Jubiloso",enrichment:{name:"Tyvar, Jubilant Brawler",typeLine:"Legendary Planeswalker \u2014 Tyvar",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"66605fe1-9a20-4c95-b53e-1249cedb978b",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66605fe1-9a20-4c95-b53e-1249cedb978b.jpg?1783917995"},enrichmentStatus:"ok"},{id:"demo-card-33",name:"Louisoix's Sacrifice",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480676/683601d96fff3-7lkvi-3mvya-4367d22280db62c2ddd45a0a84121d3e.jpg",pageManaCostSymbols:["U"],pageNamePt:"Louisoix's Sacrifice",enrichment:{name:"Louisoix's Sacrifice",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"4a6976f2-0bd5-449a-8fcf-f5a732ce22c1",imageUrl:"https://cards.scryfall.io/normal/front/4/a/4a6976f2-0bd5-449a-8fcf-f5a732ce22c1.jpg?1783906634"},enrichmentStatus:"ok"},{id:"demo-card-34",name:"Revitalizing Repast",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664f9468cadea-r9h3z-t42cp-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["BG"],pageNamePt:"Refei\xE7\xE3o Revitalizante",enrichment:{name:"Revitalizing Repast // Old-Growth Grove",typeLine:"Instant // Land",colorIdentity:["B","G"],cmc:1,layout:"modal_dfc",legalInCommander:!0,scryfallId:"03522b6b-31ec-4126-8885-5dbb2248688b",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03522b6b-31ec-4126-8885-5dbb2248688b.jpg?1783911227"},enrichmentStatus:"ok"},{id:"demo-card-35",name:"Reclaim",quantity:1,zone:"mainDeck",pageLowestPrice:.09,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/44411/6307ce500bd0b-o8c2g-i0x5w-9060405716307ce500bd52.jpg",pageManaCostSymbols:["G"],pageNamePt:"Restituir",enrichment:{name:"Reclaim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9",imageUrl:"https://cards.scryfall.io/normal/front/8/8/88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9.jpg?1783938318"},enrichmentStatus:"ok"},{id:"demo-card-36",name:"Golgari Charm",quantity:1,zone:"mainDeck",pageLowestPrice:.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db323c213d-kmw70-hpi54-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Amuleto Golgari",enrichment:{name:"Golgari Charm",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9d467e61-bbec-4cea-bd5d-f10555910c9d",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9d467e61-bbec-4cea-bd5d-f10555910c9d.jpg?1783933777"},enrichmentStatus:"ok"},{id:"demo-card-37",name:"Arcane Denial",quantity:1,zone:"mainDeck",pageLowestPrice:9.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b115af25b3-rl2h5-cqist-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Contradi\xE7\xE3o Arcana",enrichment:{name:"Arcane Denial",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"5eb843ef-b223-40d0-a461-54b16d188d0e",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5eb843ef-b223-40d0-a461-54b16d188d0e.jpg?1783903242"},enrichmentStatus:"ok"},{id:"demo-card-38",name:"Counterspell",quantity:1,zone:"mainDeck",pageLowestPrice:8.81,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66df474525acc-6ejt7-ag1t9-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["U","U"],pageNamePt:"Contram\xE1gica",enrichment:{name:"Counterspell",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4f616706-ec97-4923-bb1e-11a69fbaa1f8",imageUrl:"https://cards.scryfall.io/normal/front/4/f/4f616706-ec97-4923-bb1e-11a69fbaa1f8.jpg?1783909630"},enrichmentStatus:"ok"},{id:"demo-card-39",name:"Abrupt Decay",quantity:1,zone:"mainDeck",pageLowestPrice:6.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480450/660c491e03d24-q04s9-h7xc8-eb39f987dd81dad7a11eb7db0dd02d75.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Degenera\xE7\xE3o Abrupta",enrichment:{name:"Abrupt Decay",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a8e328c6-3a84-49cf-a1a3-1d1e5373d274",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e328c6-3a84-49cf-a1a3-1d1e5373d274.jpg?1783936626"},enrichmentStatus:"ok"},{id:"demo-card-40",name:"Exsanguinate",quantity:1,zone:"mainDeck",pageLowestPrice:3.44,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d1f67b855-974zb-2oxwc-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["X","B","B"],pageNamePt:"Dessangrar",enrichment:{name:"Exsanguinate",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"f11d7311-4066-4a5d-ba28-9857fa707a0b",imageUrl:"https://cards.scryfall.io/normal/front/f/1/f11d7311-4066-4a5d-ba28-9857fa707a0b.jpg?1783909073"},enrichmentStatus:"ok"},{id:"demo-card-41",name:"Mana Leak",quantity:1,zone:"mainDeck",pageLowestPrice:.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b5d71e7bc14-stxrd-r2w9s-198835229162b5d71e7bc5b.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Fuga de Mana",enrichment:{name:"Mana Leak",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"179236d9-6fe2-4db6-bdfb-f851e8d531a2",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179236d9-6fe2-4db6-bdfb-f851e8d531a2.jpg?1783921915"},enrichmentStatus:"ok"},{id:"demo-card-42",name:"Midnight Tilling",quantity:1,zone:"mainDeck",pageLowestPrice:.1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695eabd973a33-6rsg3-te8vf-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Midnight Tilling",enrichment:{name:"Midnight Tilling",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"c5112bbf-752c-41e7-9c61-4c81e6a77463",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c5112bbf-752c-41e7-9c61-4c81e6a77463.jpg?1783904434"},enrichmentStatus:"ok"},{id:"demo-card-43",name:"Negate",quantity:1,zone:"mainDeck",pageLowestPrice:.05,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480900/69962818158ac-trmja-qbvey-80df8cb6bc679d01878360ae57f00e66.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Negar",enrichment:{name:"Negate",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"52d58fe4-6070-4022-9cd7-c35a11b44525",imageUrl:"https://cards.scryfall.io/normal/front/5/2/52d58fe4-6070-4022-9cd7-c35a11b44525.jpg?1783904112"},enrichmentStatus:"ok"},{id:"demo-card-44",name:"Lose Focus",quantity:1,zone:"mainDeck",pageLowestPrice:1.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b68ab209ecd-lcr49-j0mzw-210258255160b68ab209f24.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Perder o Foco",enrichment:{name:"Lose Focus",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"985bdb0c-ce6c-4506-8163-76f3b2fdf5fb",imageUrl:"https://cards.scryfall.io/normal/front/9/8/985bdb0c-ce6c-4506-8163-76f3b2fdf5fb.jpg?1783926877"},enrichmentStatus:"ok"},{id:"demo-card-45",name:"Tear Asunder",quantity:1,zone:"mainDeck",pageLowestPrice:2.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480784/686ec36d82091-dhybx-va6le-785a38bd45ce1afce3437167387b001b.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Rasgar em Dois",enrichment:{name:"Tear Asunder",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"e408c673-4a1f-45db-827a-75c501e1b3d6",imageUrl:"https://cards.scryfall.io/normal/front/e/4/e408c673-4a1f-45db-827a-75c501e1b3d6.jpg?1783906030"},enrichmentStatus:"ok"},{id:"demo-card-46",name:"Grisly Salvage",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc26a8e66-fknqr-gwvd4-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Salvamento Macabro",enrichment:{name:"Grisly Salvage",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"12a90f7a-28df-4017-b221-0e9234ff74a7",imageUrl:"https://cards.scryfall.io/normal/front/1/2/12a90f7a-28df-4017-b221-0e9234ff74a7.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-47",name:"Spider-Sense",quantity:1,zone:"mainDeck",pageLowestPrice:5.85,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480791/68b895ff98723-g7pvb-y8crs-3d26f9e7d29eaf5309e20e3f9fb4ce8d.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Spider-Sense",enrichment:{name:"Spider-Sense",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4499a25b-f4a5-4f2c-9ebd-bc68c7840b39",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4499a25b-f4a5-4f2c-9ebd-bc68c7840b39.jpg?1783905348"},enrichmentStatus:"ok"},{id:"demo-card-48",name:"Assassin's Trophy",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd9209b4d71-awurs-urlp8-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Trof\xE9u do Assassino",enrichment:{name:"Assassin's Trophy",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03.jpg?1783903757"},enrichmentStatus:"ok"},{id:"demo-card-49",name:"Dihada's Ploy",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b79e105afdd-tj2x0-98eo0-35850437960b79e105b036.jpg",pageManaCostSymbols:["1","U","B"],pageNamePt:"Ardil de Dihada",enrichment:{name:"Dihada's Ploy",typeLine:"Instant",colorIdentity:["B","U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9091e8dc-b546-4b74-9dc9-aef55f60d13a",imageUrl:"https://cards.scryfall.io/normal/front/9/0/9091e8dc-b546-4b74-9dc9-aef55f60d13a.jpg?1783926818"},enrichmentStatus:"ok"},{id:"demo-card-50",name:"Frantic Search",quantity:1,zone:"mainDeck",pageLowestPrice:8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480850/690bc549c5d2b-a6gsn-ajns2-fe263100baf80c78de94db91c0de5646.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Busca Fren\xE9tica",enrichment:{name:"Frantic Search",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"d8c5e52d-57ae-464b-8860-7dd39ebfef64",imageUrl:"https://cards.scryfall.io/normal/front/d/8/d8c5e52d-57ae-464b-8860-7dd39ebfef64.jpg?1783904806"},enrichmentStatus:"ok"},{id:"demo-card-51",name:"Confusticate and Bebother",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6ce655afc1b-ckrh0-y3841-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Confusticate and Bebother",enrichment:{name:"Confusticate and Bebother",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9de48690-e5ae-495a-addf-305f1db7ec21",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9de48690-e5ae-495a-addf-305f1db7ec21.jpg?1785496428"},enrichmentStatus:"ok"},{id:"demo-card-52",name:"Unwind",quantity:1,zone:"mainDeck",pageLowestPrice:3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/425127/5f42441739526-o9vz0f-qd1vfm-32bb90e8976aab5298d5da10fe66f21d.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Desenrolar",enrichment:{name:"Unwind",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"97da6607-9131-4f8b-8af3-63439a59b78b",imageUrl:"https://cards.scryfall.io/normal/front/9/7/97da6607-9131-4f8b-8af3-63439a59b78b.jpg?1783935018"},enrichmentStatus:"ok"},{id:"demo-card-53",name:"Dina's Guidance",quantity:1,zone:"mainDeck",pageLowestPrice:5.59,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d9428ee68d6-zdky5-thf8z-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Dina's Guidance",enrichment:{name:"Dina's Guidance",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"775c1e50-08a4-413f-ab0f-f1c2a79cfe94",imageUrl:"https://cards.scryfall.io/normal/front/7/7/775c1e50-08a4-413f-ab0f-f1c2a79cfe94.jpg?1783903646"},enrichmentStatus:"ok"},{id:"demo-card-54",name:"Buried Alive",quantity:1,zone:"mainDeck",pageLowestPrice:5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dacc66011e-e3y9j-mwlj2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Enterrado Vivo",enrichment:{name:"Buried Alive",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"76878b19-2916-4f3f-bee5-20846bc9e2db",imageUrl:"https://cards.scryfall.io/normal/front/7/6/76878b19-2916-4f3f-bee5-20846bc9e2db.jpg?1783911216"},enrichmentStatus:"ok"},{id:"demo-card-55",name:"Eldritch Evolution",quantity:1,zone:"mainDeck",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480623/67802efc09f3a-jg2x9-2w3xr-09935ff09e9040d2364f5de8eec7de52.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Evolu\xE7\xE3o Arcana",enrichment:{name:"Eldritch Evolution",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"606caf13-c0d3-4a61-9a1a-32f13b6448ab",imageUrl:"https://cards.scryfall.io/normal/front/6/0/606caf13-c0d3-4a61-9a1a-32f13b6448ab.jpg?1783908101"},enrichmentStatus:"ok"},{id:"demo-card-56",name:"Beast Within",quantity:1,zone:"mainDeck",pageLowestPrice:5.24,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b5128bc0b4-0c49l-8x2y7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Fera Interior",enrichment:{name:"Beast Within",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"400b43aa-c1d2-4435-b863-061f43889422",imageUrl:"https://cards.scryfall.io/normal/front/4/0/400b43aa-c1d2-4435-b863-061f43889422.jpg?1783903232"},enrichmentStatus:"ok"},{id:"demo-card-57",name:"Putrefy",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68eb51314-l06ko-rcapj-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Putrificar",enrichment:{name:"Putrefy",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc.jpg?1783904538"},enrichmentStatus:"ok"},{id:"demo-card-58",name:"Thirst for Discovery",quantity:1,zone:"mainDeck",pageLowestPrice:.39,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479876/6182cfc54c821-estij-s1h82-20362979276182cfc54c865.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Descoberta",enrichment:{name:"Thirst for Discovery",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1ea179e9-9c0d-46c1-9ee8-60be68e1f79c",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ea179e9-9c0d-46c1-9ee8-60be68e1f79c.jpg?1783924880"},enrichmentStatus:"ok"},{id:"demo-card-59",name:"Windfall",quantity:1,zone:"mainDeck",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dac7cc5a3a-rbmz6-zxb2r-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sorte Inesperada",enrichment:{name:"Windfall",typeLine:"Sorcery",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ce7113b-08f7-4584-b65f-a7b5caa90c2f",imageUrl:"https://cards.scryfall.io/normal/front/9/c/9ce7113b-08f7-4584-b65f-a7b5caa90c2f.jpg?1783911933"},enrichmentStatus:"ok"},{id:"demo-card-60",name:"Thirst for Identity",quantity:1,zone:"mainDeck",pageLowestPrice:.13,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696142e0663fe-4xvnb-crev4-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Thirst for Identity",enrichment:{name:"Thirst for Identity",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"c3949f8c-d1c5-45c2-80ed-a57f4f9af86e",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3949f8c-d1c5-45c2-80ed-a57f4f9af86e.jpg?1783904479"},enrichmentStatus:"ok"},{id:"demo-card-61",name:"Fact or Fiction",quantity:1,zone:"mainDeck",pageLowestPrice:.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480300/64e7a240d6b2b-jzy5w-e6z3g-185354827564e7a240d6b6a.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"Fato ou Fic\xE7\xE3o",enrichment:{name:"Fact or Fiction",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"04588d2f-9e90-4f83-b85e-67e4bc222a62",imageUrl:"https://cards.scryfall.io/normal/front/0/4/04588d2f-9e90-4f83-b85e-67e4bc222a62.jpg?1783915701"},enrichmentStatus:"ok"},{id:"demo-card-62",name:"Jarad's Orders",quantity:1,zone:"mainDeck",pageLowestPrice:1.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/326/62714f6edb704-50djm-yns81-145543165562714f6edb74b.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Ordens de Jarad",enrichment:{name:"Jarad's Orders",typeLine:"Sorcery",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"c59171ce-7dc6-4dd9-a124-3c2c3028d93d",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c59171ce-7dc6-4dd9-a124-3c2c3028d93d.jpg?1783940337"},enrichmentStatus:"ok"},{id:"demo-card-63",name:"Diabolic Tutor",quantity:1,zone:"mainDeck",pageLowestPrice:2.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dad026d2e6-nxh97-dplxg-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B","B"],pageNamePt:"Tutor Diab\xF3lico",enrichment:{name:"Diabolic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d650dd8c-edd8-44e4-ae95-aaaf84557a72",imageUrl:"https://cards.scryfall.io/normal/front/d/6/d650dd8c-edd8-44e4-ae95-aaaf84557a72.jpg?1783936288"},enrichmentStatus:"ok"},{id:"demo-card-64",name:"Harmonized Crescendo",quantity:1,zone:"mainDeck",pageLowestPrice:1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d729101702-1mxdo-4rlqb-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["4","U","U"],pageNamePt:"Harmonized Crescendo",enrichment:{name:"Harmonized Crescendo",typeLine:"Instant",colorIdentity:["U"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"2715e0c0-9913-4bea-9a42-ad1164f6130a",imageUrl:"https://cards.scryfall.io/normal/front/2/7/2715e0c0-9913-4bea-9a42-ad1164f6130a.jpg?1783904488"},enrichmentStatus:"ok"},{id:"demo-card-65",name:"Kindred Dominance",quantity:1,zone:"mainDeck",pageLowestPrice:19.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1168ee48e-295zn-wvrj7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["5","B","B"],pageNamePt:"Domin\xE2ncia da Estirpe",enrichment:{name:"Kindred Dominance",typeLine:"Sorcery",colorIdentity:["B"],cmc:7,layout:"normal",legalInCommander:!0,scryfallId:"f6cd7c08-f5d4-4bdc-a254-809d900b0fc3",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f6cd7c08-f5d4-4bdc-a254-809d900b0fc3.jpg?1783903243"},enrichmentStatus:"ok"},{id:"demo-card-66",name:"Dig Through Time",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd914f13066-l309u-s5bk7-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["6","U","U"],pageNamePt:"Revirar o Tempo",enrichment:{name:"Dig Through Time",typeLine:"Instant",colorIdentity:["U"],cmc:8,layout:"normal",legalInCommander:!0,scryfallId:"020939d6-72f0-4aa0-9ac2-d16cc896cd7f",imageUrl:"https://cards.scryfall.io/normal/front/0/2/020939d6-72f0-4aa0-9ac2-d16cc896cd7f.jpg?1783903792"},enrichmentStatus:"ok"},{id:"demo-card-67",name:"Sol Ring",quantity:1,zone:"mainDeck",pageLowestPrice:7.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e060f84-sencv-to1e9-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["1"],pageNamePt:"Anel Solar",enrichment:{name:"Sol Ring",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"91fdb56b-54d5-4272-8319-505ff987fe9b",imageUrl:"https://cards.scryfall.io/normal/front/9/1/91fdb56b-54d5-4272-8319-505ff987fe9b.jpg?1783903215"},enrichmentStatus:"ok"},{id:"demo-card-68",name:"Swiftfoot Boots",quantity:1,zone:"mainDeck",pageLowestPrice:11.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b128467b04-qug4s-1u5do-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Botas P\xE9-ligeiro",enrichment:{name:"Swiftfoot Boots",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"03f7e9fc-8e59-45c1-90fc-1d04d929b292",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03f7e9fc-8e59-45c1-90fc-1d04d929b292.jpg?1785759388"},enrichmentStatus:"ok"},{id:"demo-card-69",name:"Lightning Greaves",quantity:1,zone:"mainDeck",pageLowestPrice:24.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1273828fb-g2zxj-6ln8s-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Grevas Faiscantes",enrichment:{name:"Lightning Greaves",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b61634ae-05be-4b56-8ebb-9d4ade902e42",imageUrl:"https://cards.scryfall.io/normal/front/b/6/b61634ae-05be-4b56-8ebb-9d4ade902e42.jpg?1783903217"},enrichmentStatus:"ok"},{id:"demo-card-70",name:"Arcane Signet",quantity:1,zone:"mainDeck",pageLowestPrice:4.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90dea71cc-zfsq6-2lsrw-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["2"],pageNamePt:"Sinete Arcano",enrichment:{name:"Arcane Signet",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd.jpg?1783903222"},enrichmentStatus:"ok"},{id:"demo-card-71",name:"Umbral Mantle",quantity:1,zone:"mainDeck",pageLowestPrice:36.79,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/186/5f424339d123d-3o9md4-r6cyk9-eda80a3d5b344bc40f3bc04f65b7a357.jpg",pageManaCostSymbols:["3"],pageNamePt:"Manto Umbral",enrichment:{name:"Umbral Mantle",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"10e35711-aec9-4024-a2a6-9efff8c71df2",imageUrl:"https://cards.scryfall.io/normal/front/1/0/10e35711-aec9-4024-a2a6-9efff8c71df2.jpg?1783942708"},enrichmentStatus:"ok"},{id:"demo-card-72",name:"Wirewood Lodge",quantity:1,zone:"mainDeck",pageLowestPrice:15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/205/5f424345c959f-c06b39-6bl8fz-6faa8040da20ef399b63a72d0e4ab575.jpg",pageNamePt:"Cabana de Wirewood",enrichment:{name:"Wirewood Lodge",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"15a92571-1409-40c3-84c3-da01d6f1b104",imageUrl:"https://cards.scryfall.io/normal/front/1/5/15a92571-1409-40c3-84c3-da01d6f1b104.jpg?1783938770"},enrichmentStatus:"ok"},{id:"demo-card-73",name:"Path of Ancestry",quantity:1,zone:"mainDeck",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1362955f3-kbwmc-hl2wv-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Caminho da Ascend\xEAncia",enrichment:{name:"Path of Ancestry",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b1aaa7b0-1cac-4a92-b880-7ef1ac00618f",imageUrl:"https://cards.scryfall.io/normal/front/b/1/b1aaa7b0-1cac-4a92-b880-7ef1ac00618f.jpg?1785759407"},enrichmentStatus:"ok"},{id:"demo-card-74",name:"Woodland Cemetery",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92dece4c0-3wv0a-lfc7u-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Cemit\xE9rio da Floresta",enrichment:{name:"Woodland Cemetery",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8",imageUrl:"https://cards.scryfall.io/normal/front/4/d/4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8.jpg?1783903713"},enrichmentStatus:"ok"},{id:"demo-card-75",name:"Yavimaya Coast",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92e070809-6jy71-rz7kp-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Costa de Yavimaya",enrichment:{name:"Yavimaya Coast",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f4c1500b-1f4c-4d33-810c-25e3bb0a4666",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f4c1500b-1f4c-4d33-810c-25e3bb0a4666.jpg?1783903712"},enrichmentStatus:"ok"},{id:"demo-card-76",name:"Elven Passage",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db14f602-olw7t-sv758-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elven Passage",enrichment:{name:"Elven Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dd1fd2ab-2565-4798-a832-fc849df82f74",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd1fd2ab-2565-4798-a832-fc849df82f74.jpg?1785323319"},enrichmentStatus:"ok"},{id:"demo-card-77",name:"Elvenking's Halls",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db2ceca0-es14d-peqbd-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elvenking's Halls",enrichment:{name:"Elvenking's Halls",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"cd477096-41b1-4907-9cb3-852cb22c9ba2",imageUrl:"https://cards.scryfall.io/normal/front/c/d/cd477096-41b1-4907-9cb3-852cb22c9ba2.jpg?1785323590"},enrichmentStatus:"ok"},{id:"demo-card-78",name:"Forest",quantity:6,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f4244313d7fe-tbduo7-zfwcpv-cee631121c2ec9232f3a2f028ad5c89b.jpg",pageNamePt:"Floresta",enrichment:{name:"Forest",typeLine:"Basic Land \u2014 Forest",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dce15387-4114-4b3e-91aa-5b42b45c44ac",imageUrl:"https://cards.scryfall.io/normal/front/d/c/dce15387-4114-4b3e-91aa-5b42b45c44ac.jpg?1785981675"},enrichmentStatus:"ok"},{id:"demo-card-79",name:"Island",quantity:5,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424431e5c5b-5xrhej-hu0a89-5b69b9cb83065d403869739ae7f0995e.jpg",pageNamePt:"Ilha",enrichment:{name:"Island",typeLine:"Basic Land \u2014 Island",colorIdentity:["U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f3cc07cd-cc79-4745-b0b7-eade60175cc3",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3cc07cd-cc79-4745-b0b7-eade60175cc3.jpg?1785981645"},enrichmentStatus:"ok"},{id:"demo-card-80",name:"Tangled Islet",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92c999a0a-ur17g-01gcz-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Ilhota Emaranhada",enrichment:{name:"Tangled Islet",typeLine:"Land \u2014 Forest Island",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"bb1920f1-aab3-4066-8be9-029102886d03",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bb1920f1-aab3-4066-8be9-029102886d03.jpg?1783903717"},enrichmentStatus:"ok"},{id:"demo-card-81",name:"Vineglimmer Snarl",quantity:1,zone:"mainDeck",pageLowestPrice:1.54,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92d82bc0a-g40zm-0ugkh-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Liame da Luminovinha",enrichment:{name:"Vineglimmer Snarl",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"445bd162-b523-45f4-83d0-ffc702fc1fac",imageUrl:"https://cards.scryfall.io/normal/front/4/4/445bd162-b523-45f4-83d0-ffc702fc1fac.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-82",name:"Swamp",quantity:4,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424436a658a-0okjn9-47a69p-b337e84de8752b27eda3a12363109e80.jpg",pageNamePt:"P\xE2ntano",enrichment:{name:"Swamp",typeLine:"Basic Land \u2014 Swamp",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b7387103-1df1-4fd0-9e91-1544509792c7",imageUrl:"https://cards.scryfall.io/normal/front/b/7/b7387103-1df1-4fd0-9e91-1544509792c7.jpg?1785981659"},enrichmentStatus:"ok"},{id:"demo-card-83",name:"Rogue's Passage",quantity:1,zone:"mainDeck",pageLowestPrice:1.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92b762dc2-jq4au-7jl3p-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Passagem do Ladino",enrichment:{name:"Rogue's Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4493b62b-f354-47ff-9dcf-cc6e29de77c6",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4493b62b-f354-47ff-9dcf-cc6e29de77c6.jpg?1785497634"},enrichmentStatus:"ok"},{id:"demo-card-84",name:"Hinterland Harbor",quantity:1,zone:"mainDeck",pageLowestPrice:3.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b135c63659-7h1ny-xhcqa-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Porto do Interior",enrichment:{name:"Hinterland Harbor",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"892451a1-5527-4857-84f8-62028d147489",imageUrl:"https://cards.scryfall.io/normal/front/8/9/892451a1-5527-4857-84f8-62028d147489.jpg?1783903199"},enrichmentStatus:"ok"},{id:"demo-card-85",name:"Llanowar Wastes",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd929bbb94b-a4dil-ofsw3-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Regi\xF5es Agrestes de Llanowar",enrichment:{name:"Llanowar Wastes",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"266316d3-3bbc-4283-aab8-69629855909f",imageUrl:"https://cards.scryfall.io/normal/front/2/6/266316d3-3bbc-4283-aab8-69629855909f.jpg?1783903726"},enrichmentStatus:"ok"},{id:"demo-card-86",name:"Temple of Mystery",quantity:1,zone:"mainDeck",pageLowestPrice:.47,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92ce8451f-x25ms-6qwf5-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Templo do Mist\xE9rio",enrichment:{name:"Temple of Mystery",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"258077cf-edef-40fe-ab46-03c965ebe990",imageUrl:"https://cards.scryfall.io/normal/front/2/5/258077cf-edef-40fe-ab46-03c965ebe990.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-87",name:"Evolving Wilds",quantity:1,zone:"mainDeck",pageLowestPrice:.06,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b134dd0286-9az3v-w5ybi-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Terras em Desenvolvimento",enrichment:{name:"Evolving Wilds",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"c0318a48-30e4-4ef7-be3d-5e561c5ce428",imageUrl:"https://cards.scryfall.io/normal/front/c/0/c0318a48-30e4-4ef7-be3d-5e561c5ce428.jpg?1783903203"},enrichmentStatus:"ok"},{id:"demo-card-88",name:"Command Tower",quantity:1,zone:"mainDeck",pageLowestPrice:1.57,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e1ecee6-mqrtn-i3tse-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Torre de Comando",enrichment:{name:"Command Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"0548fb60-c843-4f8f-a029-6f10efc63a41",imageUrl:"https://cards.scryfall.io/normal/front/0/5/0548fb60-c843-4f8f-a029-6f10efc63a41.jpg?1783903206"},enrichmentStatus:"ok"},{id:"demo-card-89",name:"Analyze the Pollen",quantity:1,zone:"maybeboard",pageLowestPrice:2.52,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480392/65a6ec043713c-l2pxs-gwyih-c30f2eb234aa0038a1a2f2d3f9ea5c9c.jpg",pageManaCostSymbols:["G"],pageNamePt:"Analisar o P\xF3len",enrichment:{name:"Analyze the Pollen",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"5563967f-09fd-4ccf-8892-4dd0c2544c98",imageUrl:"https://cards.scryfall.io/normal/front/5/5/5563967f-09fd-4ccf-8892-4dd0c2544c98.jpg?1783912872"},enrichmentStatus:"ok"},{id:"demo-card-90",name:"Elves of Deep Shadow",quantity:1,zone:"maybeboard",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/225/5f424367c7f30-lytngh-aeksl5-87f5dbd386107733b6e9c28afac2fd25.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos das Sombras Profundas",enrichment:{name:"Elves of Deep Shadow",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6040ba5e-7042-4095-9000-89bcb8ce1ea6",imageUrl:"https://cards.scryfall.io/normal/front/6/0/6040ba5e-7042-4095-9000-89bcb8ce1ea6.jpg?1783940403"},enrichmentStatus:"ok"},{id:"demo-card-91",name:"Turn the Earth",quantity:1,zone:"maybeboard",pageLowestPrice:.3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479864/61378f0a0d10b-v8o5g-7rsa5-14673340061378f0a0d14a.jpg",pageManaCostSymbols:["G"],pageNamePt:"Revirar a Terra",enrichment:{name:"Turn the Earth",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"34076a93-9e8f-45d4-a1d7-31f40210a5b6",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34076a93-9e8f-45d4-a1d7-31f40210a5b6.jpg?1783925569"},enrichmentStatus:"ok"},{id:"demo-card-92",name:"Autumn's Veil",quantity:1,zone:"maybeboard",pageLowestPrice:2.7,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b49df5-o2ftwz-8vg0li-82aa4b0af34c2313a562076992e50aa3.jpg",pageManaCostSymbols:["G"],pageNamePt:"V\xE9u do Outono",enrichment:{name:"Autumn's Veil",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"b911fee0-c30b-4d68-a9e2-61c40ece68b0",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b911fee0-c30b-4d68-a9e2-61c40ece68b0.jpg?1783941063"},enrichmentStatus:"ok"},{id:"demo-card-93",name:"Auroral Procession",quantity:1,zone:"maybeboard",pageLowestPrice:.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480677/67dc631e7718c-e3mgl-vid1f-a9023aa77338fee36e1df9aa24ccc360.jpg",pageManaCostSymbols:["G","U"],pageNamePt:"Auroral Procession",enrichment:{name:"Auroral Procession",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"672f94ad-65d6-4c7d-925d-165ef264626f",imageUrl:"https://cards.scryfall.io/normal/front/6/7/672f94ad-65d6-4c7d-925d-165ef264626f.jpg?1783907327"},enrichmentStatus:"ok"},{id:"demo-card-94",name:"Urborg Elf",quantity:1,zone:"maybeboard",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/209/5f42435d76b8d-g7sy0w-gwry02-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Elfo de Urborg",enrichment:{name:"Urborg Elf",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1d8521bf-d026-4d26-831e-a2f253307c93",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8521bf-d026-4d26-831e-a2f253307c93.jpg?1783945338"},enrichmentStatus:"ok"},{id:"demo-card-95",name:"Marvin, Murderous Mimic",quantity:1,zone:"maybeboard",pageLowestPrice:18.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480556/66e0798cc0f0c-by5mx-wh481-09903de95ca8edf872f080cad8185917.jpg",pageManaCostSymbols:["2"],pageNamePt:"Marvin, Murderous Mimic",enrichment:{name:"Marvin, Murderous Mimic",typeLine:"Legendary Artifact Creature \u2014 Toy",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"66898970-b99b-48f2-9240-68c301c95500",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66898970-b99b-48f2-9240-68c301c95500.jpg?1783909431"},enrichmentStatus:"ok"},{id:"demo-card-96",name:"Lively Dirge",quantity:1,zone:"maybeboard",pageLowestPrice:16.71,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480447/6605ba84c92b4-x2dsq-ikoyx-8b7348065e7b65eeacb807363ff9592c.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"N\xEAnia Animada",enrichment:{name:"Lively Dirge",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"0c35a0d3-12f7-46f3-a6b3-02a490d45ca0",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0c35a0d3-12f7-46f3-a6b3-02a490d45ca0.jpg?1783911831"},enrichmentStatus:"ok"},{id:"demo-card-97",name:"Ripples of Undeath",quantity:1,zone:"maybeboard",pageLowestPrice:34.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66563cc94ae74-pj6na-swgxa-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Ondula\xE7\xF5es de Morte-Vida",enrichment:{name:"Ripples of Undeath",typeLine:"Enchantment",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a201d1bc-e3fe-4f59-bd48-3683996ac308",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a201d1bc-e3fe-4f59-bd48-3683996ac308.jpg?1783911276"},enrichmentStatus:"ok"},{id:"demo-card-98",name:"Likeness Looter",quantity:1,zone:"maybeboard",pageLowestPrice:9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480293/64dfb3635755b-oi3ef-2x0i9-60163185064dfb363575a6.jpg",pageManaCostSymbols:["U","B"],pageNamePt:"Saqueador de Semblantes",enrichment:{name:"Likeness Looter",typeLine:"Creature \u2014 Faerie Shapeshifter",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"2957472a-825e-4904-b7e8-62bef1cb432d",imageUrl:"https://cards.scryfall.io/normal/front/2/9/2957472a-825e-4904-b7e8-62bef1cb432d.jpg?1783915070"},enrichmentStatus:"ok"},{id:"demo-card-99",name:"Fauna Shaman",quantity:1,zone:"maybeboard",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480040/63656666720b6-6nsm9-bv5at-105385685163656666720fa.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Xam\xE3 da Fauna",enrichment:{name:"Fauna Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b8b906eb-3223-474c-9b74-eda2c280f9c5",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b8b906eb-3223-474c-9b74-eda2c280f9c5.jpg?1783920047"},enrichmentStatus:"ok"},{id:"demo-card-100",name:"Bridgeworks Battle",quantity:1,zone:"maybeboard",pageLowestPrice:3.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/6650e0e290066-b7v4m-l21n5-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Batalha na Ponte Suspensa",enrichment:{name:"Bridgeworks Battle // Tanglespan Bridgeworks",typeLine:"Sorcery // Land",colorIdentity:["G"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"ebef3db0-2b58-4581-a79c-fbca9a059e63",imageUrl:"https://cards.scryfall.io/normal/front/e/b/ebef3db0-2b58-4581-a79c-fbca9a059e63.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-101",name:"Confounding Riddle",quantity:1,zone:"maybeboard",pageLowestPrice:.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480326/653c004cb47c8-6mxya-91zwm-e3bebab5af4cf841773e957a08c286d6.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Charada Confusa",enrichment:{name:"Confounding Riddle",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"f2ae23db-c391-402c-9568-65447cada66e",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f2ae23db-c391-402c-9568-65447cada66e.jpg?1783913798"},enrichmentStatus:"ok"},{id:"demo-card-102",name:"Thirst for Meaning",quantity:1,zone:"maybeboard",pageLowestPrice:.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66e09c28c2f1b-6mvea-dojfr-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Significado",enrichment:{name:"Thirst for Meaning",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"b91bd773-b36b-4a7a-a9e4-3a07cff90646",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b91bd773-b36b-4a7a-a9e4-3a07cff90646.jpg?1783909622"},enrichmentStatus:"ok"},{id:"demo-card-103",name:"Dark Tutelage",quantity:1,zone:"maybeboard",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b35eee-ym4etd-5u6plq-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Tutela Sombria",enrichment:{name:"Dark Tutelage",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ec3dd9f-3969-4fd7-97f7-e9868eb19a64",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9ec3dd9f-3969-4fd7-97f7-e9868eb19a64.jpg?1783941817"},enrichmentStatus:"ok"},{id:"demo-card-104",name:"Silundi Vision",quantity:1,zone:"maybeboard",pageLowestPrice:4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479816/5f5657febce7f-l9whf-janc5-17443137605f5657febcec8.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Vis\xE3o de Silundi",enrichment:{name:"Silundi Vision // Silundi Isle",typeLine:"Instant // Land",colorIdentity:["U"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"11568cdf-6148-494c-8b98-f5ca5797d775",imageUrl:"https://cards.scryfall.io/normal/front/1/1/11568cdf-6148-494c-8b98-f5ca5797d775.jpg?1783929393"},enrichmentStatus:"ok"},{id:"demo-card-105",name:"Oakhame Adversary",quantity:1,zone:"maybeboard",pageLowestPrice:.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db21d9eefa-fq71c-r8ct3-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Advers\xE1rio de Carvalh\xE2ndia",enrichment:{name:"Oakhame Adversary",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"9fb4e77f-e189-4ad3-9fca-8da04289e396",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fb4e77f-e189-4ad3-9fca-8da04289e396.jpg?1783932606"},enrichmentStatus:"ok"},{id:"demo-card-106",name:"Gifts Ungiven",quantity:1,zone:"maybeboard",pageLowestPrice:20,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b1dfdcd6b95-4y1vu-q24yo-213157069562b1dfdcd6bde.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"D\xE1diva Retirada",enrichment:{name:"Gifts Ungiven",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"cc950b6c-0346-4939-b36b-9f10a75f7a32",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc950b6c-0346-4939-b36b-9f10a75f7a32.jpg?1783921916"},enrichmentStatus:"ok"},{id:"demo-card-107",name:"Final Parting",quantity:1,zone:"maybeboard",pageLowestPrice:5.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480263/64bac362d6605-5ugzv-gurhi-134797155264bac362d664f.jpg",pageManaCostSymbols:["3","B","B"],pageNamePt:"Despedida Final",enrichment:{name:"Final Parting",typeLine:"Sorcery",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"94f24b7c-4952-4abc-aaba-22a529012468",imageUrl:"https://cards.scryfall.io/normal/front/9/4/94f24b7c-4952-4abc-aaba-22a529012468.jpg?1783915675"},enrichmentStatus:"ok"},{id:"demo-card-108",name:"Izoni, Thousand-Eyed",quantity:1,zone:"maybeboard",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480483/665a046b70729-iyz5a-ldofe-2d207dccf740160b346964cd929616a2.jpg",pageManaCostSymbols:["2","B","B","G","G"],pageNamePt:"Izoni dos Mil Olhos",enrichment:{name:"Izoni, Thousand-Eyed",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"75955b0e-12d6-40ba-aab5-b7b7e2bde121",imageUrl:"https://cards.scryfall.io/normal/front/7/5/75955b0e-12d6-40ba-aab5-b7b7e2bde121.jpg?1783934132"},enrichmentStatus:"ok"}];function fh(){return mh.map(e=>({...e}))}function ph(){let[e,t]=(0,bd.useState)(()=>fh()),n=uh,[r,o]=(0,bd.useState)();function a(u,g){let h=rh(e,u,g);if(h.error){o({zone:g,message:h.error});return}o(void 0),t(h.cards)}function i(u,g){t(h=>oh(h,u,g))}function l(u,g){t(h=>ah(h,u,g))}function s(u){t(g=>ih(g,u))}function c(u,g,h){t(x=>lh(x,u,g,h))}function m(){t(u=>sh(u))}return{cards:e,pageStatus:"ok",format:n,zoneError:r,moveCard:a,setQuantity:i,setPrice:l,removeCard:s,reorderWithinGroup:c,clearCustomOrder:m}}var gh=P(te(),1);function Qb(e){return e==="comandante"||e==="comandanteParceiro"?"mainDeck":e}var Kb=["sideboard","maybeboard"];function hh(){let[e,t]=(0,gh.useState)(()=>new Set(Kb));function n(o){t(a=>{let i=new Set(a);return i.has(o)?i.delete(o):i.add(o),i})}function r(o){let a=Qb(o);t(i=>{if(!i.has(a))return i;let l=new Set(i);return l.delete(a),l})}return{collapsedZones:e,toggleZoneCollapsed:n,expandZoneOf:r}}var J=P(R(),1);function yh(){let{cards:e,format:t,zoneError:n,moveCard:r,setQuantity:o,setPrice:a,removeCard:i,reorderWithinGroup:l,clearCustomOrder:s}=ph(),c="en",[m,u]=(0,ut.useState)("list"),[g,h]=(0,ut.useState)("type"),[x,v]=(0,ut.useState)("cmc"),[I,f]=(0,ut.useState)(Xr),[d,p]=(0,ut.useState)(),{collapsedZones:y,toggleZoneCollapsed:w,expandZoneOf:C}=hh(),[k,S]=(0,ut.useState)(),E=(0,ut.useCallback)(()=>S(void 0),[]),D=eg(),N=(0,ut.useRef)(!1),ue=(0,ut.useCallback)((Y,ee,Ce)=>{N.current||S({card:Y,x:ee,y:Ce})},[]),me=kg(e,t),{budget:Te,legality:mt}=me,ft=e.some(Y=>Y.customOrder!==void 0);function fe(Y){N.current=!0,p(Y.active.data.current?.card)}function $(Y,ee){r(Y,ee),C(ee)}function ke(Y){N.current=!1,p(void 0);let ee=ug(Y,e,g,x,c,ga(Y.active.rect?.current?.translated,Y.over?.rect,m==="visual"));ee.kind==="move"?($(ee.cardId,ee.toZone),ee.place&&l(ee.place.groupingAxis,ee.place.groupKey,ee.place.orderedCardIds)):ee.kind==="reorder"&&l(ee.groupingAxis,ee.groupKey,ee.orderedCardIds)}return(0,J.jsxs)("div",{className:"lmde-tab",children:[(0,J.jsxs)("header",{className:"lmde-tab__header",children:[(0,J.jsx)("h1",{className:"lmde-tab__wordmark",children:"Deckbuilder Enhancer"}),(0,J.jsx)("span",{className:"lmde-demo__badge",children:"Live Demo"})]}),(0,J.jsxs)("div",{className:"lmde-deckbar",children:[(0,J.jsxs)("div",{className:"lmde-deckbar__title",children:[(0,J.jsx)("span",{className:"lmde-deckbar__name",children:"Deck de demonstra\xE7\xE3o"}),(0,J.jsx)("span",{className:"lmde-deckbar__format",children:t.label})]}),(0,J.jsxs)("div",{className:"lmde-deckbar__checks",children:[(0,J.jsx)(nh,{budget:me.budget,value:me.value}),(0,J.jsx)(Xg,{legality:mt,format:t})]})]}),(0,J.jsxs)("div",{className:"lmde-tab__body",children:[(0,J.jsx)(Kg,{filter:I,onFilterChange:f,viewMode:m,onViewModeChange:u,groupingAxis:g,onGroupingAxisChange:h,sortAxis:x,onSortAxisChange:Y=>{Y!==x&&ft&&s(),v(Y)},showResync:ft,onResync:()=>{ft&&s()}}),(0,J.jsxs)(Hp,{sensors:D,collisionDetection:Np,onDragStart:fe,onDragEnd:ke,onDragCancel:()=>{N.current=!1,p(void 0)},children:[(0,J.jsx)(Zg,{cards:e,zoneError:n,illegalCardIds:mt.illegalCardIds,isDeckOverBudget:Te?.isOverCap??!1,viewMode:m,groupingAxis:g,sortAxis:x,sortNameLanguage:c,nameLanguage:c,filter:I,collapsedZones:y,hasCommander:t.cardCountCap!==void 0,onToggleCollapse:w,onQuantityChange:o,onRemoveCard:i,onPriceChange:a,onCardContextMenu:ue}),(0,J.jsx)(Yp,{}),(0,J.jsx)(Qp,{dropAnimation:null,children:d&&(m==="visual"?(0,J.jsx)(kl,{card:d,nameLanguage:c,dragOverlay:!0,className:"lmde-drag-overlay"}):(0,J.jsx)(wl,{card:d,nameLanguage:c,dragOverlay:!0,className:"lmde-drag-overlay"}))})]})]}),k&&(0,J.jsx)(zg,{card:k.card,x:k.x,y:k.y,nameLanguage:c,onMove:$,onRemove:i,onQuantityChange:o,onClose:E})]})}var vh=`/*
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
.lmde-toolbar .lmde-search__input,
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

.lmde-skeleton__filter {
  flex: 0 1 320px;
  min-width: 200px;
  height: var(--lmde-control-height);
  border-radius: var(--lmde-radius);
}

.lmde-skeleton__controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-left: auto;
}

.lmde-skeleton__control {
  width: 130px;
  height: var(--lmde-control-height);
  border-radius: var(--lmde-radius);
}

.lmde-skeleton__control--square {
  width: var(--lmde-control-height);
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
  margin: 2px 0;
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
.lmde-skeleton__status {
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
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

/* The deck's checks, beside "Salvar": its value (DeckTotals) and legality. */
.lmde-deckbar__checks {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 16px;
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

/* Deck bar and toolbar controls share one height, so the two text fields
   don't stand taller than the buttons beside them. */
.lmde-search__input,
.lmde-deckbar .lmde-tab__save,
.lmde-filter__button,
.lmde-toolbar select,
.lmde-toolbar .lmde-tab__view-toggle button,
.lmde-toolbar .lmde-tab__resync-sort {
  box-sizing: border-box;
  height: var(--lmde-control-height);
  padding-top: 0;
  padding-bottom: 0;
}

.lmde-search__input {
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

  /* Deck bar: the menu, the deck's name and "Salvar" on top; the filters
     and view controls below them; then card search and the totals. */
  .lmde-deckbar,
  .lmde-tab__header {
    padding: 8px 12px;
    gap: 8px 10px;
  }

  .lmde-deckbar__title {
    max-width: none;
    flex: 1 1 0;
  }

  .lmde-deckbar__name {
    font-size: 16px;
  }

  /* The value and legality get a row of their own under the deck's name
     and "Salvar", so the name keeps its width. */
  .lmde-deckbar__checks {
    order: 10;
    flex: 1 1 100%;
    gap: 6px 12px;
  }

  .lmde-toolbar__end {
    flex: 1 1 100%;
    margin-left: 0;
  }

  .lmde-toolbar__end .lmde-search {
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

  .lmde-skeleton__filter {
    flex: 1 1 100%;
    min-width: 0;
  }

  .lmde-skeleton__controls {
    margin-left: 0;
  }

  .lmde-tab__view-toggle-label {
    display: none;
  }

  /* "Agrupar por" and "Ordenar por" stay for screen readers only, so
     "Filtros", the view toggle and both selects fit on one row and the
     sticky bar stays short. */
  .lmde-tab__grouping-text {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  .lmde-toolbar {
    gap: 8px;
  }

  .lmde-toolbar .lmde-tab__grouping {
    flex: 1 1 0;
    min-width: 0;
  }

  .lmde-toolbar .lmde-tab__grouping select {
    width: 100%;
    min-width: 0;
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

  .lmde-legality {
    font-size: 12px;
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
`;var kh=P(R(),1),wh=document.createElement("style");wh.textContent=vh;document.head.appendChild(wh);var bh=document.getElementById("root");bh&&(0,xh.createRoot)(bh).render((0,kh.jsx)(yh,{}));})();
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
