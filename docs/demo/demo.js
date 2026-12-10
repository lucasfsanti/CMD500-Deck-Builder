"use strict";(()=>{var Mh=Object.create;var Pd=Object.defineProperty;var Th=Object.getOwnPropertyDescriptor;var Ah=Object.getOwnPropertyNames;var Uh=Object.getPrototypeOf,Oh=Object.prototype.hasOwnProperty;var Bt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var jh=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Ah(t))!Oh.call(e,o)&&o!==n&&Pd(e,o,{get:()=>t[o],enumerable:!(r=Th(t,o))||r.enumerable});return e};var P=(e,t,n)=>(n=e!=null?Mh(Uh(e)):{},jh(t||!e||!e.__esModule?Pd(n,"default",{value:e,enumerable:!0}):n,e));var qd=Bt(z=>{"use strict";var uo=Symbol.for("react.element"),Bh=Symbol.for("react.portal"),Fh=Symbol.for("react.fragment"),qh=Symbol.for("react.strict_mode"),Gh=Symbol.for("react.profiler"),Vh=Symbol.for("react.provider"),$h=Symbol.for("react.context"),Wh=Symbol.for("react.forward_ref"),Hh=Symbol.for("react.suspense"),Zh=Symbol.for("react.memo"),Qh=Symbol.for("react.lazy"),Nd=Symbol.iterator;function Kh(e){return e===null||typeof e!="object"?null:(e=Nd&&e[Nd]||e["@@iterator"],typeof e=="function"?e:null)}var Md={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Td=Object.assign,Ad={};function mr(e,t,n){this.props=e,this.context=t,this.refs=Ad,this.updater=n||Md}mr.prototype.isReactComponent={};mr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};mr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ud(){}Ud.prototype=mr.prototype;function El(e,t,n){this.props=e,this.context=t,this.refs=Ad,this.updater=n||Md}var Pl=El.prototype=new Ud;Pl.constructor=El;Td(Pl,mr.prototype);Pl.isPureReactComponent=!0;var zd=Array.isArray,Od=Object.prototype.hasOwnProperty,Nl={current:null},jd={key:!0,ref:!0,__self:!0,__source:!0};function Bd(e,t,n){var r,o={},a=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(a=""+t.key),t)Od.call(t,r)&&!jd.hasOwnProperty(r)&&(o[r]=t[r]);var l=arguments.length-2;if(l===1)o.children=n;else if(1<l){for(var s=Array(l),c=0;c<l;c++)s[c]=arguments[c+2];o.children=s}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)o[r]===void 0&&(o[r]=l[r]);return{$$typeof:uo,type:e,key:a,ref:i,props:o,_owner:Nl.current}}function Yh(e,t){return{$$typeof:uo,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function zl(e){return typeof e=="object"&&e!==null&&e.$$typeof===uo}function Xh(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Rd=/\/+/g;function Ll(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Xh(""+e.key):t.toString(36)}function Sa(e,t,n,r,o){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(a){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case uo:case Bh:i=!0}}if(i)return i=e,o=o(i),e=r===""?"."+Ll(i,0):r,zd(o)?(n="",e!=null&&(n=e.replace(Rd,"$&/")+"/"),Sa(o,t,n,"",function(c){return c})):o!=null&&(zl(o)&&(o=Yh(o,n+(!o.key||i&&i.key===o.key?"":(""+o.key).replace(Rd,"$&/")+"/")+e)),t.push(o)),1;if(i=0,r=r===""?".":r+":",zd(e))for(var l=0;l<e.length;l++){a=e[l];var s=r+Ll(a,l);i+=Sa(a,t,n,s,o)}else if(s=Kh(e),typeof s=="function")for(e=s.call(e),l=0;!(a=e.next()).done;)a=a.value,s=r+Ll(a,l++),i+=Sa(a,t,n,s,o);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function _a(e,t,n){if(e==null)return e;var r=[],o=0;return Sa(e,r,"","",function(a){return t.call(n,a,o++)}),r}function Jh(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ne={current:null},Ia={transition:null},ey={ReactCurrentDispatcher:Ne,ReactCurrentBatchConfig:Ia,ReactCurrentOwner:Nl};function Fd(){throw Error("act(...) is not supported in production builds of React.")}z.Children={map:_a,forEach:function(e,t,n){_a(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return _a(e,function(){t++}),t},toArray:function(e){return _a(e,function(t){return t})||[]},only:function(e){if(!zl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};z.Component=mr;z.Fragment=Fh;z.Profiler=Gh;z.PureComponent=El;z.StrictMode=qh;z.Suspense=Hh;z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ey;z.act=Fd;z.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Td({},e.props),o=e.key,a=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,i=Nl.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(s in t)Od.call(t,s)&&!jd.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&l!==void 0?l[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){l=Array(s);for(var c=0;c<s;c++)l[c]=arguments[c+2];r.children=l}return{$$typeof:uo,type:e.type,key:o,ref:a,props:r,_owner:i}};z.createContext=function(e){return e={$$typeof:$h,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Vh,_context:e},e.Consumer=e};z.createElement=Bd;z.createFactory=function(e){var t=Bd.bind(null,e);return t.type=e,t};z.createRef=function(){return{current:null}};z.forwardRef=function(e){return{$$typeof:Wh,render:e}};z.isValidElement=zl;z.lazy=function(e){return{$$typeof:Qh,_payload:{_status:-1,_result:e},_init:Jh}};z.memo=function(e,t){return{$$typeof:Zh,type:e,compare:t===void 0?null:t}};z.startTransition=function(e){var t=Ia.transition;Ia.transition={};try{e()}finally{Ia.transition=t}};z.unstable_act=Fd;z.useCallback=function(e,t){return Ne.current.useCallback(e,t)};z.useContext=function(e){return Ne.current.useContext(e)};z.useDebugValue=function(){};z.useDeferredValue=function(e){return Ne.current.useDeferredValue(e)};z.useEffect=function(e,t){return Ne.current.useEffect(e,t)};z.useId=function(){return Ne.current.useId()};z.useImperativeHandle=function(e,t,n){return Ne.current.useImperativeHandle(e,t,n)};z.useInsertionEffect=function(e,t){return Ne.current.useInsertionEffect(e,t)};z.useLayoutEffect=function(e,t){return Ne.current.useLayoutEffect(e,t)};z.useMemo=function(e,t){return Ne.current.useMemo(e,t)};z.useReducer=function(e,t,n){return Ne.current.useReducer(e,t,n)};z.useRef=function(e){return Ne.current.useRef(e)};z.useState=function(e){return Ne.current.useState(e)};z.useSyncExternalStore=function(e,t,n){return Ne.current.useSyncExternalStore(e,t,n)};z.useTransition=function(){return Ne.current.useTransition()};z.version="18.3.1"});var te=Bt((dx,Gd)=>{"use strict";Gd.exports=qd()});var Jd=Bt(F=>{"use strict";function Al(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,o=e[r];if(0<Da(o,t))e[r]=t,e[n]=o,n=r;else break e}}function pt(e){return e.length===0?null:e[0]}function Ea(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,o=e.length,a=o>>>1;r<a;){var i=2*(r+1)-1,l=e[i],s=i+1,c=e[s];if(0>Da(l,n))s<o&&0>Da(c,l)?(e[r]=c,e[s]=n,r=s):(e[r]=l,e[i]=n,r=i);else if(s<o&&0>Da(c,n))e[r]=c,e[s]=n,r=s;else break e}}return t}function Da(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Vd=performance,F.unstable_now=function(){return Vd.now()}):(Rl=Date,$d=Rl.now(),F.unstable_now=function(){return Rl.now()-$d});var Vd,Rl,$d,Lt=[],ln=[],ty=1,rt=null,Se=3,Pa=!1,zn=!1,fo=!1,Zd=typeof setTimeout=="function"?setTimeout:null,Qd=typeof clearTimeout=="function"?clearTimeout:null,Wd=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Ul(e){for(var t=pt(ln);t!==null;){if(t.callback===null)Ea(ln);else if(t.startTime<=e)Ea(ln),t.sortIndex=t.expirationTime,Al(Lt,t);else break;t=pt(ln)}}function Ol(e){if(fo=!1,Ul(e),!zn)if(pt(Lt)!==null)zn=!0,Bl(jl);else{var t=pt(ln);t!==null&&Fl(Ol,t.startTime-e)}}function jl(e,t){zn=!1,fo&&(fo=!1,Qd(po),po=-1),Pa=!0;var n=Se;try{for(Ul(t),rt=pt(Lt);rt!==null&&(!(rt.expirationTime>t)||e&&!Xd());){var r=rt.callback;if(typeof r=="function"){rt.callback=null,Se=rt.priorityLevel;var o=r(rt.expirationTime<=t);t=F.unstable_now(),typeof o=="function"?rt.callback=o:rt===pt(Lt)&&Ea(Lt),Ul(t)}else Ea(Lt);rt=pt(Lt)}if(rt!==null)var a=!0;else{var i=pt(ln);i!==null&&Fl(Ol,i.startTime-t),a=!1}return a}finally{rt=null,Se=n,Pa=!1}}var Na=!1,La=null,po=-1,Kd=5,Yd=-1;function Xd(){return!(F.unstable_now()-Yd<Kd)}function Ml(){if(La!==null){var e=F.unstable_now();Yd=e;var t=!0;try{t=La(!0,e)}finally{t?mo():(Na=!1,La=null)}}else Na=!1}var mo;typeof Wd=="function"?mo=function(){Wd(Ml)}:typeof MessageChannel<"u"?(Tl=new MessageChannel,Hd=Tl.port2,Tl.port1.onmessage=Ml,mo=function(){Hd.postMessage(null)}):mo=function(){Zd(Ml,0)};var Tl,Hd;function Bl(e){La=e,Na||(Na=!0,mo())}function Fl(e,t){po=Zd(function(){e(F.unstable_now())},t)}F.unstable_IdlePriority=5;F.unstable_ImmediatePriority=1;F.unstable_LowPriority=4;F.unstable_NormalPriority=3;F.unstable_Profiling=null;F.unstable_UserBlockingPriority=2;F.unstable_cancelCallback=function(e){e.callback=null};F.unstable_continueExecution=function(){zn||Pa||(zn=!0,Bl(jl))};F.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Kd=0<e?Math.floor(1e3/e):5};F.unstable_getCurrentPriorityLevel=function(){return Se};F.unstable_getFirstCallbackNode=function(){return pt(Lt)};F.unstable_next=function(e){switch(Se){case 1:case 2:case 3:var t=3;break;default:t=Se}var n=Se;Se=t;try{return e()}finally{Se=n}};F.unstable_pauseExecution=function(){};F.unstable_requestPaint=function(){};F.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Se;Se=e;try{return t()}finally{Se=n}};F.unstable_scheduleCallback=function(e,t,n){var r=F.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=n+o,e={id:ty++,callback:t,priorityLevel:e,startTime:n,expirationTime:o,sortIndex:-1},n>r?(e.sortIndex=n,Al(ln,e),pt(Lt)===null&&e===pt(ln)&&(fo?(Qd(po),po=-1):fo=!0,Fl(Ol,n-r))):(e.sortIndex=o,Al(Lt,e),zn||Pa||(zn=!0,Bl(jl))),e};F.unstable_shouldYield=Xd;F.unstable_wrapCallback=function(e){var t=Se;return function(){var n=Se;Se=t;try{return e.apply(this,arguments)}finally{Se=n}}}});var tu=Bt((mx,eu)=>{"use strict";eu.exports=Jd()});var ip=Bt(Ke=>{"use strict";var ny=te(),Ze=tu();function _(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var sm=new Set,Ao={};function $n(e,t){Rr(e,t),Rr(e+"Capture",t)}function Rr(e,t){for(Ao[e]=t,e=0;e<t.length;e++)sm.add(t[e])}var Wt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ds=Object.prototype.hasOwnProperty,ry=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,nu={},ru={};function oy(e){return ds.call(ru,e)?!0:ds.call(nu,e)?!1:ry.test(e)?ru[e]=!0:(nu[e]=!0,!1)}function ay(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function iy(e,t,n,r){if(t===null||typeof t>"u"||ay(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Me(e,t,n,r,o,a,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=i}var we={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){we[e]=new Me(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];we[t]=new Me(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){we[e]=new Me(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){we[e]=new Me(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){we[e]=new Me(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){we[e]=new Me(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){we[e]=new Me(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){we[e]=new Me(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){we[e]=new Me(e,5,!1,e.toLowerCase(),null,!1,!1)});var nc=/[\-:]([a-z])/g;function rc(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(nc,rc);we[t]=new Me(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(nc,rc);we[t]=new Me(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(nc,rc);we[t]=new Me(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){we[e]=new Me(e,1,!1,e.toLowerCase(),null,!1,!1)});we.xlinkHref=new Me("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){we[e]=new Me(e,1,!1,e.toLowerCase(),null,!0,!0)});function oc(e,t,n,r){var o=we.hasOwnProperty(t)?we[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(iy(t,n,o,r)&&(n=null),r||o===null?oy(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Kt=ny.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,za=Symbol.for("react.element"),gr=Symbol.for("react.portal"),hr=Symbol.for("react.fragment"),ac=Symbol.for("react.strict_mode"),us=Symbol.for("react.profiler"),cm=Symbol.for("react.provider"),dm=Symbol.for("react.context"),ic=Symbol.for("react.forward_ref"),ms=Symbol.for("react.suspense"),fs=Symbol.for("react.suspense_list"),lc=Symbol.for("react.memo"),cn=Symbol.for("react.lazy"),um=Symbol.for("react.offscreen"),ou=Symbol.iterator;function go(e){return e===null||typeof e!="object"?null:(e=ou&&e[ou]||e["@@iterator"],typeof e=="function"?e:null)}var Q=Object.assign,ql;function Co(e){if(ql===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);ql=t&&t[1]||""}return`
`+ql+e}var Gl=!1;function Vl(e,t){if(!e||Gl)return"";Gl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var o=c.stack.split(`
`),a=r.stack.split(`
`),i=o.length-1,l=a.length-1;1<=i&&0<=l&&o[i]!==a[l];)l--;for(;1<=i&&0<=l;i--,l--)if(o[i]!==a[l]){if(i!==1||l!==1)do if(i--,l--,0>l||o[i]!==a[l]){var s=`
`+o[i].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=i&&0<=l);break}}}finally{Gl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Co(e):""}function ly(e){switch(e.tag){case 5:return Co(e.type);case 16:return Co("Lazy");case 13:return Co("Suspense");case 19:return Co("SuspenseList");case 0:case 2:case 15:return e=Vl(e.type,!1),e;case 11:return e=Vl(e.type.render,!1),e;case 1:return e=Vl(e.type,!0),e;default:return""}}function ps(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case hr:return"Fragment";case gr:return"Portal";case us:return"Profiler";case ac:return"StrictMode";case ms:return"Suspense";case fs:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case dm:return(e.displayName||"Context")+".Consumer";case cm:return(e._context.displayName||"Context")+".Provider";case ic:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case lc:return t=e.displayName||null,t!==null?t:ps(e.type)||"Memo";case cn:t=e._payload,e=e._init;try{return ps(e(t))}catch{}}return null}function sy(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ps(t);case 8:return t===ac?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Cn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function mm(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function cy(e){var t=mm(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){r=""+i,a.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ra(e){e._valueTracker||(e._valueTracker=cy(e))}function fm(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=mm(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function li(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function gs(e,t){var n=t.checked;return Q({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function au(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Cn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function pm(e,t){t=t.checked,t!=null&&oc(e,"checked",t,!1)}function hs(e,t){pm(e,t);var n=Cn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ys(e,t.type,n):t.hasOwnProperty("defaultValue")&&ys(e,t.type,Cn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function iu(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ys(e,t,n){(t!=="number"||li(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var _o=Array.isArray;function Dr(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Cn(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function vs(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(_(91));return Q({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function lu(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(_(92));if(_o(n)){if(1<n.length)throw Error(_(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Cn(n)}}function gm(e,t){var n=Cn(t.value),r=Cn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function su(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function hm(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function bs(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?hm(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ma,ym=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ma=Ma||document.createElement("div"),Ma.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ma.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Uo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Do={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},dy=["Webkit","ms","Moz","O"];Object.keys(Do).forEach(function(e){dy.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Do[t]=Do[e]})});function vm(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Do.hasOwnProperty(e)&&Do[e]?(""+t).trim():t+"px"}function bm(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=vm(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var uy=Q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function xs(e,t){if(t){if(uy[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(_(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(_(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(_(61))}if(t.style!=null&&typeof t.style!="object")throw Error(_(62))}}function ws(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ks=null;function sc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Cs=null,Lr=null,Er=null;function cu(e){if(e=ta(e)){if(typeof Cs!="function")throw Error(_(280));var t=e.stateNode;t&&(t=Ti(t),Cs(e.stateNode,e.type,t))}}function xm(e){Lr?Er?Er.push(e):Er=[e]:Lr=e}function wm(){if(Lr){var e=Lr,t=Er;if(Er=Lr=null,cu(e),t)for(e=0;e<t.length;e++)cu(t[e])}}function km(e,t){return e(t)}function Cm(){}var $l=!1;function _m(e,t,n){if($l)return e(t,n);$l=!0;try{return km(e,t,n)}finally{$l=!1,(Lr!==null||Er!==null)&&(Cm(),wm())}}function Oo(e,t){var n=e.stateNode;if(n===null)return null;var r=Ti(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(_(231,t,typeof n));return n}var _s=!1;if(Wt)try{fr={},Object.defineProperty(fr,"passive",{get:function(){_s=!0}}),window.addEventListener("test",fr,fr),window.removeEventListener("test",fr,fr)}catch{_s=!1}var fr;function my(e,t,n,r,o,a,i,l,s){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(m){this.onError(m)}}var Lo=!1,si=null,ci=!1,Ss=null,fy={onError:function(e){Lo=!0,si=e}};function py(e,t,n,r,o,a,i,l,s){Lo=!1,si=null,my.apply(fy,arguments)}function gy(e,t,n,r,o,a,i,l,s){if(py.apply(this,arguments),Lo){if(Lo){var c=si;Lo=!1,si=null}else throw Error(_(198));ci||(ci=!0,Ss=c)}}function Wn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Sm(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function du(e){if(Wn(e)!==e)throw Error(_(188))}function hy(e){var t=e.alternate;if(!t){if(t=Wn(e),t===null)throw Error(_(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var a=o.alternate;if(a===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===a.child){for(a=o.child;a;){if(a===n)return du(o),e;if(a===r)return du(o),t;a=a.sibling}throw Error(_(188))}if(n.return!==r.return)n=o,r=a;else{for(var i=!1,l=o.child;l;){if(l===n){i=!0,n=o,r=a;break}if(l===r){i=!0,r=o,n=a;break}l=l.sibling}if(!i){for(l=a.child;l;){if(l===n){i=!0,n=a,r=o;break}if(l===r){i=!0,r=a,n=o;break}l=l.sibling}if(!i)throw Error(_(189))}}if(n.alternate!==r)throw Error(_(190))}if(n.tag!==3)throw Error(_(188));return n.stateNode.current===n?e:t}function Im(e){return e=hy(e),e!==null?Dm(e):null}function Dm(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Dm(e);if(t!==null)return t;e=e.sibling}return null}var Lm=Ze.unstable_scheduleCallback,uu=Ze.unstable_cancelCallback,yy=Ze.unstable_shouldYield,vy=Ze.unstable_requestPaint,ne=Ze.unstable_now,by=Ze.unstable_getCurrentPriorityLevel,cc=Ze.unstable_ImmediatePriority,Em=Ze.unstable_UserBlockingPriority,di=Ze.unstable_NormalPriority,xy=Ze.unstable_LowPriority,Pm=Ze.unstable_IdlePriority,Ni=null,zt=null;function wy(e){if(zt&&typeof zt.onCommitFiberRoot=="function")try{zt.onCommitFiberRoot(Ni,e,void 0,(e.current.flags&128)===128)}catch{}}var bt=Math.clz32?Math.clz32:_y,ky=Math.log,Cy=Math.LN2;function _y(e){return e>>>=0,e===0?32:31-(ky(e)/Cy|0)|0}var Ta=64,Aa=4194304;function So(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function ui(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,a=e.pingedLanes,i=n&268435455;if(i!==0){var l=i&~o;l!==0?r=So(l):(a&=i,a!==0&&(r=So(a)))}else i=n&~o,i!==0?r=So(i):a!==0&&(r=So(a));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,a=t&-t,o>=a||o===16&&(a&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-bt(t),o=1<<n,r|=e[n],t&=~o;return r}function Sy(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Iy(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,a=e.pendingLanes;0<a;){var i=31-bt(a),l=1<<i,s=o[i];s===-1?((l&n)===0||(l&r)!==0)&&(o[i]=Sy(l,t)):s<=t&&(e.expiredLanes|=l),a&=~l}}function Is(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Nm(){var e=Ta;return Ta<<=1,(Ta&4194240)===0&&(Ta=64),e}function Wl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Jo(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-bt(t),e[t]=n}function Dy(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-bt(n),a=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~a}}function dc(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-bt(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var j=0;function zm(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Rm,uc,Mm,Tm,Am,Ds=!1,Ua=[],gn=null,hn=null,yn=null,jo=new Map,Bo=new Map,un=[],Ly="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function mu(e,t){switch(e){case"focusin":case"focusout":gn=null;break;case"dragenter":case"dragleave":hn=null;break;case"mouseover":case"mouseout":yn=null;break;case"pointerover":case"pointerout":jo.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bo.delete(t.pointerId)}}function ho(e,t,n,r,o,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[o]},t!==null&&(t=ta(t),t!==null&&uc(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Ey(e,t,n,r,o){switch(t){case"focusin":return gn=ho(gn,e,t,n,r,o),!0;case"dragenter":return hn=ho(hn,e,t,n,r,o),!0;case"mouseover":return yn=ho(yn,e,t,n,r,o),!0;case"pointerover":var a=o.pointerId;return jo.set(a,ho(jo.get(a)||null,e,t,n,r,o)),!0;case"gotpointercapture":return a=o.pointerId,Bo.set(a,ho(Bo.get(a)||null,e,t,n,r,o)),!0}return!1}function Um(e){var t=Tn(e.target);if(t!==null){var n=Wn(t);if(n!==null){if(t=n.tag,t===13){if(t=Sm(n),t!==null){e.blockedOn=t,Am(e.priority,function(){Mm(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ya(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ls(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ks=r,n.target.dispatchEvent(r),ks=null}else return t=ta(n),t!==null&&uc(t),e.blockedOn=n,!1;t.shift()}return!0}function fu(e,t,n){Ya(e)&&n.delete(t)}function Py(){Ds=!1,gn!==null&&Ya(gn)&&(gn=null),hn!==null&&Ya(hn)&&(hn=null),yn!==null&&Ya(yn)&&(yn=null),jo.forEach(fu),Bo.forEach(fu)}function yo(e,t){e.blockedOn===t&&(e.blockedOn=null,Ds||(Ds=!0,Ze.unstable_scheduleCallback(Ze.unstable_NormalPriority,Py)))}function Fo(e){function t(o){return yo(o,e)}if(0<Ua.length){yo(Ua[0],e);for(var n=1;n<Ua.length;n++){var r=Ua[n];r.blockedOn===e&&(r.blockedOn=null)}}for(gn!==null&&yo(gn,e),hn!==null&&yo(hn,e),yn!==null&&yo(yn,e),jo.forEach(t),Bo.forEach(t),n=0;n<un.length;n++)r=un[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<un.length&&(n=un[0],n.blockedOn===null);)Um(n),n.blockedOn===null&&un.shift()}var Pr=Kt.ReactCurrentBatchConfig,mi=!0;function Ny(e,t,n,r){var o=j,a=Pr.transition;Pr.transition=null;try{j=1,mc(e,t,n,r)}finally{j=o,Pr.transition=a}}function zy(e,t,n,r){var o=j,a=Pr.transition;Pr.transition=null;try{j=4,mc(e,t,n,r)}finally{j=o,Pr.transition=a}}function mc(e,t,n,r){if(mi){var o=Ls(e,t,n,r);if(o===null)Jl(e,t,r,fi,n),mu(e,r);else if(Ey(o,e,t,n,r))r.stopPropagation();else if(mu(e,r),t&4&&-1<Ly.indexOf(e)){for(;o!==null;){var a=ta(o);if(a!==null&&Rm(a),a=Ls(e,t,n,r),a===null&&Jl(e,t,r,fi,n),a===o)break;o=a}o!==null&&r.stopPropagation()}else Jl(e,t,r,null,n)}}var fi=null;function Ls(e,t,n,r){if(fi=null,e=sc(r),e=Tn(e),e!==null)if(t=Wn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Sm(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return fi=e,null}function Om(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(by()){case cc:return 1;case Em:return 4;case di:case xy:return 16;case Pm:return 536870912;default:return 16}default:return 16}}var fn=null,fc=null,Xa=null;function jm(){if(Xa)return Xa;var e,t=fc,n=t.length,r,o="value"in fn?fn.value:fn.textContent,a=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===o[a-r];r++);return Xa=o.slice(e,1<r?1-r:void 0)}function Ja(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Oa(){return!0}function pu(){return!1}function Qe(e){function t(n,r,o,a,i){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=a,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(a):a[l]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Oa:pu,this.isPropagationStopped=pu,this}return Q(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Oa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Oa)},persist:function(){},isPersistent:Oa}),t}var Br={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pc=Qe(Br),ea=Q({},Br,{view:0,detail:0}),Ry=Qe(ea),Hl,Zl,vo,zi=Q({},ea,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==vo&&(vo&&e.type==="mousemove"?(Hl=e.screenX-vo.screenX,Zl=e.screenY-vo.screenY):Zl=Hl=0,vo=e),Hl)},movementY:function(e){return"movementY"in e?e.movementY:Zl}}),gu=Qe(zi),My=Q({},zi,{dataTransfer:0}),Ty=Qe(My),Ay=Q({},ea,{relatedTarget:0}),Ql=Qe(Ay),Uy=Q({},Br,{animationName:0,elapsedTime:0,pseudoElement:0}),Oy=Qe(Uy),jy=Q({},Br,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),By=Qe(jy),Fy=Q({},Br,{data:0}),hu=Qe(Fy),qy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Vy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $y(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Vy[e])?!!t[e]:!1}function gc(){return $y}var Wy=Q({},ea,{key:function(e){if(e.key){var t=qy[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ja(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Gy[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gc,charCode:function(e){return e.type==="keypress"?Ja(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ja(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Hy=Qe(Wy),Zy=Q({},zi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yu=Qe(Zy),Qy=Q({},ea,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gc}),Ky=Qe(Qy),Yy=Q({},Br,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xy=Qe(Yy),Jy=Q({},zi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),e0=Qe(Jy),t0=[9,13,27,32],hc=Wt&&"CompositionEvent"in window,Eo=null;Wt&&"documentMode"in document&&(Eo=document.documentMode);var n0=Wt&&"TextEvent"in window&&!Eo,Bm=Wt&&(!hc||Eo&&8<Eo&&11>=Eo),vu=" ",bu=!1;function Fm(e,t){switch(e){case"keyup":return t0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var yr=!1;function r0(e,t){switch(e){case"compositionend":return qm(t);case"keypress":return t.which!==32?null:(bu=!0,vu);case"textInput":return e=t.data,e===vu&&bu?null:e;default:return null}}function o0(e,t){if(yr)return e==="compositionend"||!hc&&Fm(e,t)?(e=jm(),Xa=fc=fn=null,yr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Bm&&t.locale!=="ko"?null:t.data;default:return null}}var a0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!a0[e.type]:t==="textarea"}function Gm(e,t,n,r){xm(r),t=pi(t,"onChange"),0<t.length&&(n=new pc("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Po=null,qo=null;function i0(e){ef(e,0)}function Ri(e){var t=xr(e);if(fm(t))return e}function l0(e,t){if(e==="change")return t}var Vm=!1;Wt&&(Wt?(Ba="oninput"in document,Ba||(Kl=document.createElement("div"),Kl.setAttribute("oninput","return;"),Ba=typeof Kl.oninput=="function"),ja=Ba):ja=!1,Vm=ja&&(!document.documentMode||9<document.documentMode));var ja,Ba,Kl;function wu(){Po&&(Po.detachEvent("onpropertychange",$m),qo=Po=null)}function $m(e){if(e.propertyName==="value"&&Ri(qo)){var t=[];Gm(t,qo,e,sc(e)),_m(i0,t)}}function s0(e,t,n){e==="focusin"?(wu(),Po=t,qo=n,Po.attachEvent("onpropertychange",$m)):e==="focusout"&&wu()}function c0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ri(qo)}function d0(e,t){if(e==="click")return Ri(t)}function u0(e,t){if(e==="input"||e==="change")return Ri(t)}function m0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var wt=typeof Object.is=="function"?Object.is:m0;function Go(e,t){if(wt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!ds.call(t,o)||!wt(e[o],t[o]))return!1}return!0}function ku(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Cu(e,t){var n=ku(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ku(n)}}function Wm(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Wm(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Hm(){for(var e=window,t=li();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=li(e.document)}return t}function yc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function f0(e){var t=Hm(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Wm(n.ownerDocument.documentElement,n)){if(r!==null&&yc(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,a=Math.min(r.start,o);r=r.end===void 0?a:Math.min(r.end,o),!e.extend&&a>r&&(o=r,r=a,a=o),o=Cu(n,a);var i=Cu(n,r);o&&i&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var p0=Wt&&"documentMode"in document&&11>=document.documentMode,vr=null,Es=null,No=null,Ps=!1;function _u(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ps||vr==null||vr!==li(r)||(r=vr,"selectionStart"in r&&yc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),No&&Go(No,r)||(No=r,r=pi(Es,"onSelect"),0<r.length&&(t=new pc("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=vr)))}function Fa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var br={animationend:Fa("Animation","AnimationEnd"),animationiteration:Fa("Animation","AnimationIteration"),animationstart:Fa("Animation","AnimationStart"),transitionend:Fa("Transition","TransitionEnd")},Yl={},Zm={};Wt&&(Zm=document.createElement("div").style,"AnimationEvent"in window||(delete br.animationend.animation,delete br.animationiteration.animation,delete br.animationstart.animation),"TransitionEvent"in window||delete br.transitionend.transition);function Mi(e){if(Yl[e])return Yl[e];if(!br[e])return e;var t=br[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Zm)return Yl[e]=t[n];return e}var Qm=Mi("animationend"),Km=Mi("animationiteration"),Ym=Mi("animationstart"),Xm=Mi("transitionend"),Jm=new Map,Su="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Sn(e,t){Jm.set(e,t),$n(t,[e])}for(qa=0;qa<Su.length;qa++)Ga=Su[qa],Iu=Ga.toLowerCase(),Du=Ga[0].toUpperCase()+Ga.slice(1),Sn(Iu,"on"+Du);var Ga,Iu,Du,qa;Sn(Qm,"onAnimationEnd");Sn(Km,"onAnimationIteration");Sn(Ym,"onAnimationStart");Sn("dblclick","onDoubleClick");Sn("focusin","onFocus");Sn("focusout","onBlur");Sn(Xm,"onTransitionEnd");Rr("onMouseEnter",["mouseout","mouseover"]);Rr("onMouseLeave",["mouseout","mouseover"]);Rr("onPointerEnter",["pointerout","pointerover"]);Rr("onPointerLeave",["pointerout","pointerover"]);$n("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));$n("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));$n("onBeforeInput",["compositionend","keypress","textInput","paste"]);$n("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));$n("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));$n("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Io="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),g0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Io));function Lu(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,gy(r,t,void 0,e),e.currentTarget=null}function ef(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var i=r.length-1;0<=i;i--){var l=r[i],s=l.instance,c=l.currentTarget;if(l=l.listener,s!==a&&o.isPropagationStopped())break e;Lu(o,l,c),a=s}else for(i=0;i<r.length;i++){if(l=r[i],s=l.instance,c=l.currentTarget,l=l.listener,s!==a&&o.isPropagationStopped())break e;Lu(o,l,c),a=s}}}if(ci)throw e=Ss,ci=!1,Ss=null,e}function G(e,t){var n=t[Ts];n===void 0&&(n=t[Ts]=new Set);var r=e+"__bubble";n.has(r)||(tf(t,e,2,!1),n.add(r))}function Xl(e,t,n){var r=0;t&&(r|=4),tf(n,e,r,t)}var Va="_reactListening"+Math.random().toString(36).slice(2);function Vo(e){if(!e[Va]){e[Va]=!0,sm.forEach(function(n){n!=="selectionchange"&&(g0.has(n)||Xl(n,!1,e),Xl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Va]||(t[Va]=!0,Xl("selectionchange",!1,t))}}function tf(e,t,n,r){switch(Om(t)){case 1:var o=Ny;break;case 4:o=zy;break;default:o=mc}n=o.bind(null,t,n,e),o=void 0,!_s||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Jl(e,t,n,r,o){var a=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var l=r.stateNode.containerInfo;if(l===o||l.nodeType===8&&l.parentNode===o)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&(s=i.stateNode.containerInfo,s===o||s.nodeType===8&&s.parentNode===o))return;i=i.return}for(;l!==null;){if(i=Tn(l),i===null)return;if(s=i.tag,s===5||s===6){r=a=i;continue e}l=l.parentNode}}r=r.return}_m(function(){var c=a,m=sc(n),u=[];e:{var g=Jm.get(e);if(g!==void 0){var h=pc,w=e;switch(e){case"keypress":if(Ja(n)===0)break e;case"keydown":case"keyup":h=Hy;break;case"focusin":w="focus",h=Ql;break;case"focusout":w="blur",h=Ql;break;case"beforeblur":case"afterblur":h=Ql;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=gu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=Ty;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Ky;break;case Qm:case Km:case Ym:h=Oy;break;case Xm:h=Xy;break;case"scroll":h=Ry;break;case"wheel":h=e0;break;case"copy":case"cut":case"paste":h=By;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=yu}var v=(t&4)!==0,I=!v&&e==="scroll",f=v?g!==null?g+"Capture":null:g;v=[];for(var d=c,p;d!==null;){p=d;var y=p.stateNode;if(p.tag===5&&y!==null&&(p=y,f!==null&&(y=Oo(d,f),y!=null&&v.push($o(d,y,p)))),I)break;d=d.return}0<v.length&&(g=new h(g,w,null,n,m),u.push({event:g,listeners:v}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",g&&n!==ks&&(w=n.relatedTarget||n.fromElement)&&(Tn(w)||w[Ht]))break e;if((h||g)&&(g=m.window===m?m:(g=m.ownerDocument)?g.defaultView||g.parentWindow:window,h?(w=n.relatedTarget||n.toElement,h=c,w=w?Tn(w):null,w!==null&&(I=Wn(w),w!==I||w.tag!==5&&w.tag!==6)&&(w=null)):(h=null,w=c),h!==w)){if(v=gu,y="onMouseLeave",f="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(v=yu,y="onPointerLeave",f="onPointerEnter",d="pointer"),I=h==null?g:xr(h),p=w==null?g:xr(w),g=new v(y,d+"leave",h,n,m),g.target=I,g.relatedTarget=p,y=null,Tn(m)===c&&(v=new v(f,d+"enter",w,n,m),v.target=p,v.relatedTarget=I,y=v),I=y,h&&w)t:{for(v=h,f=w,d=0,p=v;p;p=pr(p))d++;for(p=0,y=f;y;y=pr(y))p++;for(;0<d-p;)v=pr(v),d--;for(;0<p-d;)f=pr(f),p--;for(;d--;){if(v===f||f!==null&&v===f.alternate)break t;v=pr(v),f=pr(f)}v=null}else v=null;h!==null&&Eu(u,g,h,v,!1),w!==null&&I!==null&&Eu(u,I,w,v,!0)}}e:{if(g=c?xr(c):window,h=g.nodeName&&g.nodeName.toLowerCase(),h==="select"||h==="input"&&g.type==="file")var x=l0;else if(xu(g))if(Vm)x=u0;else{x=c0;var C=s0}else(h=g.nodeName)&&h.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(x=d0);if(x&&(x=x(e,c))){Gm(u,x,n,m);break e}C&&C(e,g,c),e==="focusout"&&(C=g._wrapperState)&&C.controlled&&g.type==="number"&&ys(g,"number",g.value)}switch(C=c?xr(c):window,e){case"focusin":(xu(C)||C.contentEditable==="true")&&(vr=C,Es=c,No=null);break;case"focusout":No=Es=vr=null;break;case"mousedown":Ps=!0;break;case"contextmenu":case"mouseup":case"dragend":Ps=!1,_u(u,n,m);break;case"selectionchange":if(p0)break;case"keydown":case"keyup":_u(u,n,m)}var k;if(hc)e:{switch(e){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else yr?Fm(e,n)&&(S="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(Bm&&n.locale!=="ko"&&(yr||S!=="onCompositionStart"?S==="onCompositionEnd"&&yr&&(k=jm()):(fn=m,fc="value"in fn?fn.value:fn.textContent,yr=!0)),C=pi(c,S),0<C.length&&(S=new hu(S,e,null,n,m),u.push({event:S,listeners:C}),k?S.data=k:(k=qm(n),k!==null&&(S.data=k)))),(k=n0?r0(e,n):o0(e,n))&&(c=pi(c,"onBeforeInput"),0<c.length&&(m=new hu("onBeforeInput","beforeinput",null,n,m),u.push({event:m,listeners:c}),m.data=k))}ef(u,t)})}function $o(e,t,n){return{instance:e,listener:t,currentTarget:n}}function pi(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,a=o.stateNode;o.tag===5&&a!==null&&(o=a,a=Oo(e,n),a!=null&&r.unshift($o(e,a,o)),a=Oo(e,t),a!=null&&r.push($o(e,a,o))),e=e.return}return r}function pr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Eu(e,t,n,r,o){for(var a=t._reactName,i=[];n!==null&&n!==r;){var l=n,s=l.alternate,c=l.stateNode;if(s!==null&&s===r)break;l.tag===5&&c!==null&&(l=c,o?(s=Oo(n,a),s!=null&&i.unshift($o(n,s,l))):o||(s=Oo(n,a),s!=null&&i.push($o(n,s,l)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var h0=/\r\n?/g,y0=/\u0000|\uFFFD/g;function Pu(e){return(typeof e=="string"?e:""+e).replace(h0,`
`).replace(y0,"")}function $a(e,t,n){if(t=Pu(t),Pu(e)!==t&&n)throw Error(_(425))}function gi(){}var Ns=null,zs=null;function Rs(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ms=typeof setTimeout=="function"?setTimeout:void 0,v0=typeof clearTimeout=="function"?clearTimeout:void 0,Nu=typeof Promise=="function"?Promise:void 0,b0=typeof queueMicrotask=="function"?queueMicrotask:typeof Nu<"u"?function(e){return Nu.resolve(null).then(e).catch(x0)}:Ms;function x0(e){setTimeout(function(){throw e})}function es(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),Fo(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);Fo(t)}function vn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function zu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Fr=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Fr,Wo="__reactProps$"+Fr,Ht="__reactContainer$"+Fr,Ts="__reactEvents$"+Fr,w0="__reactListeners$"+Fr,k0="__reactHandles$"+Fr;function Tn(e){var t=e[Nt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ht]||n[Nt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=zu(e);e!==null;){if(n=e[Nt])return n;e=zu(e)}return t}e=n,n=e.parentNode}return null}function ta(e){return e=e[Nt]||e[Ht],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function xr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(_(33))}function Ti(e){return e[Wo]||null}var As=[],wr=-1;function In(e){return{current:e}}function V(e){0>wr||(e.current=As[wr],As[wr]=null,wr--)}function q(e,t){wr++,As[wr]=e.current,e.current=t}var _n={},Ee=In(_n),Oe=In(!1),Bn=_n;function Mr(e,t){var n=e.type.contextTypes;if(!n)return _n;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},a;for(a in n)o[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function je(e){return e=e.childContextTypes,e!=null}function hi(){V(Oe),V(Ee)}function Ru(e,t,n){if(Ee.current!==_n)throw Error(_(168));q(Ee,t),q(Oe,n)}function nf(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(_(108,sy(e)||"Unknown",o));return Q({},n,r)}function yi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||_n,Bn=Ee.current,q(Ee,e),q(Oe,Oe.current),!0}function Mu(e,t,n){var r=e.stateNode;if(!r)throw Error(_(169));n?(e=nf(e,t,Bn),r.__reactInternalMemoizedMergedChildContext=e,V(Oe),V(Ee),q(Ee,e)):V(Oe),q(Oe,n)}var qt=null,Ai=!1,ts=!1;function rf(e){qt===null?qt=[e]:qt.push(e)}function C0(e){Ai=!0,rf(e)}function Dn(){if(!ts&&qt!==null){ts=!0;var e=0,t=j;try{var n=qt;for(j=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}qt=null,Ai=!1}catch(o){throw qt!==null&&(qt=qt.slice(e+1)),Lm(cc,Dn),o}finally{j=t,ts=!1}}return null}var kr=[],Cr=0,vi=null,bi=0,ot=[],at=0,Fn=null,Gt=1,Vt="";function Rn(e,t){kr[Cr++]=bi,kr[Cr++]=vi,vi=e,bi=t}function of(e,t,n){ot[at++]=Gt,ot[at++]=Vt,ot[at++]=Fn,Fn=e;var r=Gt;e=Vt;var o=32-bt(r)-1;r&=~(1<<o),n+=1;var a=32-bt(t)+o;if(30<a){var i=o-o%5;a=(r&(1<<i)-1).toString(32),r>>=i,o-=i,Gt=1<<32-bt(t)+o|n<<o|r,Vt=a+e}else Gt=1<<a|n<<o|r,Vt=e}function vc(e){e.return!==null&&(Rn(e,1),of(e,1,0))}function bc(e){for(;e===vi;)vi=kr[--Cr],kr[Cr]=null,bi=kr[--Cr],kr[Cr]=null;for(;e===Fn;)Fn=ot[--at],ot[at]=null,Vt=ot[--at],ot[at]=null,Gt=ot[--at],ot[at]=null}var He=null,We=null,W=!1,vt=null;function af(e,t){var n=it(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Tu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,He=e,We=vn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,He=e,We=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Fn!==null?{id:Gt,overflow:Vt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=it(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,He=e,We=null,!0):!1;default:return!1}}function Us(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Os(e){if(W){var t=We;if(t){var n=t;if(!Tu(e,t)){if(Us(e))throw Error(_(418));t=vn(n.nextSibling);var r=He;t&&Tu(e,t)?af(r,n):(e.flags=e.flags&-4097|2,W=!1,He=e)}}else{if(Us(e))throw Error(_(418));e.flags=e.flags&-4097|2,W=!1,He=e}}}function Au(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;He=e}function Wa(e){if(e!==He)return!1;if(!W)return Au(e),W=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Rs(e.type,e.memoizedProps)),t&&(t=We)){if(Us(e))throw lf(),Error(_(418));for(;t;)af(e,t),t=vn(t.nextSibling)}if(Au(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){We=vn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}We=null}}else We=He?vn(e.stateNode.nextSibling):null;return!0}function lf(){for(var e=We;e;)e=vn(e.nextSibling)}function Tr(){We=He=null,W=!1}function xc(e){vt===null?vt=[e]:vt.push(e)}var _0=Kt.ReactCurrentBatchConfig;function bo(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(_(309));var r=n.stateNode}if(!r)throw Error(_(147,e));var o=r,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(i){var l=o.refs;i===null?delete l[a]:l[a]=i},t._stringRef=a,t)}if(typeof e!="string")throw Error(_(284));if(!n._owner)throw Error(_(290,e))}return e}function Ha(e,t){throw e=Object.prototype.toString.call(t),Error(_(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Uu(e){var t=e._init;return t(e._payload)}function sf(e){function t(f,d){if(e){var p=f.deletions;p===null?(f.deletions=[d],f.flags|=16):p.push(d)}}function n(f,d){if(!e)return null;for(;d!==null;)t(f,d),d=d.sibling;return null}function r(f,d){for(f=new Map;d!==null;)d.key!==null?f.set(d.key,d):f.set(d.index,d),d=d.sibling;return f}function o(f,d){return f=kn(f,d),f.index=0,f.sibling=null,f}function a(f,d,p){return f.index=p,e?(p=f.alternate,p!==null?(p=p.index,p<d?(f.flags|=2,d):p):(f.flags|=2,d)):(f.flags|=1048576,d)}function i(f){return e&&f.alternate===null&&(f.flags|=2),f}function l(f,d,p,y){return d===null||d.tag!==6?(d=ss(p,f.mode,y),d.return=f,d):(d=o(d,p),d.return=f,d)}function s(f,d,p,y){var x=p.type;return x===hr?m(f,d,p.props.children,y,p.key):d!==null&&(d.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===cn&&Uu(x)===d.type)?(y=o(d,p.props),y.ref=bo(f,d,p),y.return=f,y):(y=ii(p.type,p.key,p.props,null,f.mode,y),y.ref=bo(f,d,p),y.return=f,y)}function c(f,d,p,y){return d===null||d.tag!==4||d.stateNode.containerInfo!==p.containerInfo||d.stateNode.implementation!==p.implementation?(d=cs(p,f.mode,y),d.return=f,d):(d=o(d,p.children||[]),d.return=f,d)}function m(f,d,p,y,x){return d===null||d.tag!==7?(d=jn(p,f.mode,y,x),d.return=f,d):(d=o(d,p),d.return=f,d)}function u(f,d,p){if(typeof d=="string"&&d!==""||typeof d=="number")return d=ss(""+d,f.mode,p),d.return=f,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case za:return p=ii(d.type,d.key,d.props,null,f.mode,p),p.ref=bo(f,null,d),p.return=f,p;case gr:return d=cs(d,f.mode,p),d.return=f,d;case cn:var y=d._init;return u(f,y(d._payload),p)}if(_o(d)||go(d))return d=jn(d,f.mode,p,null),d.return=f,d;Ha(f,d)}return null}function g(f,d,p,y){var x=d!==null?d.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return x!==null?null:l(f,d,""+p,y);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case za:return p.key===x?s(f,d,p,y):null;case gr:return p.key===x?c(f,d,p,y):null;case cn:return x=p._init,g(f,d,x(p._payload),y)}if(_o(p)||go(p))return x!==null?null:m(f,d,p,y,null);Ha(f,p)}return null}function h(f,d,p,y,x){if(typeof y=="string"&&y!==""||typeof y=="number")return f=f.get(p)||null,l(d,f,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case za:return f=f.get(y.key===null?p:y.key)||null,s(d,f,y,x);case gr:return f=f.get(y.key===null?p:y.key)||null,c(d,f,y,x);case cn:var C=y._init;return h(f,d,p,C(y._payload),x)}if(_o(y)||go(y))return f=f.get(p)||null,m(d,f,y,x,null);Ha(d,y)}return null}function w(f,d,p,y){for(var x=null,C=null,k=d,S=d=0,E=null;k!==null&&S<p.length;S++){k.index>S?(E=k,k=null):E=k.sibling;var D=g(f,k,p[S],y);if(D===null){k===null&&(k=E);break}e&&k&&D.alternate===null&&t(f,k),d=a(D,d,S),C===null?x=D:C.sibling=D,C=D,k=E}if(S===p.length)return n(f,k),W&&Rn(f,S),x;if(k===null){for(;S<p.length;S++)k=u(f,p[S],y),k!==null&&(d=a(k,d,S),C===null?x=k:C.sibling=k,C=k);return W&&Rn(f,S),x}for(k=r(f,k);S<p.length;S++)E=h(k,f,S,p[S],y),E!==null&&(e&&E.alternate!==null&&k.delete(E.key===null?S:E.key),d=a(E,d,S),C===null?x=E:C.sibling=E,C=E);return e&&k.forEach(function(N){return t(f,N)}),W&&Rn(f,S),x}function v(f,d,p,y){var x=go(p);if(typeof x!="function")throw Error(_(150));if(p=x.call(p),p==null)throw Error(_(151));for(var C=x=null,k=d,S=d=0,E=null,D=p.next();k!==null&&!D.done;S++,D=p.next()){k.index>S?(E=k,k=null):E=k.sibling;var N=g(f,k,D.value,y);if(N===null){k===null&&(k=E);break}e&&k&&N.alternate===null&&t(f,k),d=a(N,d,S),C===null?x=N:C.sibling=N,C=N,k=E}if(D.done)return n(f,k),W&&Rn(f,S),x;if(k===null){for(;!D.done;S++,D=p.next())D=u(f,D.value,y),D!==null&&(d=a(D,d,S),C===null?x=D:C.sibling=D,C=D);return W&&Rn(f,S),x}for(k=r(f,k);!D.done;S++,D=p.next())D=h(k,f,S,D.value,y),D!==null&&(e&&D.alternate!==null&&k.delete(D.key===null?S:D.key),d=a(D,d,S),C===null?x=D:C.sibling=D,C=D);return e&&k.forEach(function(me){return t(f,me)}),W&&Rn(f,S),x}function I(f,d,p,y){if(typeof p=="object"&&p!==null&&p.type===hr&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case za:e:{for(var x=p.key,C=d;C!==null;){if(C.key===x){if(x=p.type,x===hr){if(C.tag===7){n(f,C.sibling),d=o(C,p.props.children),d.return=f,f=d;break e}}else if(C.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===cn&&Uu(x)===C.type){n(f,C.sibling),d=o(C,p.props),d.ref=bo(f,C,p),d.return=f,f=d;break e}n(f,C);break}else t(f,C);C=C.sibling}p.type===hr?(d=jn(p.props.children,f.mode,y,p.key),d.return=f,f=d):(y=ii(p.type,p.key,p.props,null,f.mode,y),y.ref=bo(f,d,p),y.return=f,f=y)}return i(f);case gr:e:{for(C=p.key;d!==null;){if(d.key===C)if(d.tag===4&&d.stateNode.containerInfo===p.containerInfo&&d.stateNode.implementation===p.implementation){n(f,d.sibling),d=o(d,p.children||[]),d.return=f,f=d;break e}else{n(f,d);break}else t(f,d);d=d.sibling}d=cs(p,f.mode,y),d.return=f,f=d}return i(f);case cn:return C=p._init,I(f,d,C(p._payload),y)}if(_o(p))return w(f,d,p,y);if(go(p))return v(f,d,p,y);Ha(f,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,d!==null&&d.tag===6?(n(f,d.sibling),d=o(d,p),d.return=f,f=d):(n(f,d),d=ss(p,f.mode,y),d.return=f,f=d),i(f)):n(f,d)}return I}var Ar=sf(!0),cf=sf(!1),xi=In(null),wi=null,_r=null,wc=null;function kc(){wc=_r=wi=null}function Cc(e){var t=xi.current;V(xi),e._currentValue=t}function js(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Nr(e,t){wi=e,wc=_r=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ue=!0),e.firstContext=null)}function st(e){var t=e._currentValue;if(wc!==e)if(e={context:e,memoizedValue:t,next:null},_r===null){if(wi===null)throw Error(_(308));_r=e,wi.dependencies={lanes:0,firstContext:e}}else _r=_r.next=e;return t}var An=null;function _c(e){An===null?An=[e]:An.push(e)}function df(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,_c(t)):(n.next=o.next,o.next=n),t.interleaved=n,Zt(e,r)}function Zt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var dn=!1;function Sc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function uf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function $t(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function bn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(T&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,Zt(e,n)}return o=r.interleaved,o===null?(t.next=t,_c(r)):(t.next=o.next,o.next=t),r.interleaved=t,Zt(e,n)}function ei(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,dc(e,n)}}function Ou(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?o=a=i:a=a.next=i,n=n.next}while(n!==null);a===null?o=a=t:a=a.next=t}else o=a=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function ki(e,t,n,r){var o=e.updateQueue;dn=!1;var a=o.firstBaseUpdate,i=o.lastBaseUpdate,l=o.shared.pending;if(l!==null){o.shared.pending=null;var s=l,c=s.next;s.next=null,i===null?a=c:i.next=c,i=s;var m=e.alternate;m!==null&&(m=m.updateQueue,l=m.lastBaseUpdate,l!==i&&(l===null?m.firstBaseUpdate=c:l.next=c,m.lastBaseUpdate=s))}if(a!==null){var u=o.baseState;i=0,m=c=s=null,l=a;do{var g=l.lane,h=l.eventTime;if((r&g)===g){m!==null&&(m=m.next={eventTime:h,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var w=e,v=l;switch(g=t,h=n,v.tag){case 1:if(w=v.payload,typeof w=="function"){u=w.call(h,u,g);break e}u=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=v.payload,g=typeof w=="function"?w.call(h,u,g):w,g==null)break e;u=Q({},u,g);break e;case 2:dn=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,g=o.effects,g===null?o.effects=[l]:g.push(l))}else h={eventTime:h,lane:g,tag:l.tag,payload:l.payload,callback:l.callback,next:null},m===null?(c=m=h,s=u):m=m.next=h,i|=g;if(l=l.next,l===null){if(l=o.shared.pending,l===null)break;g=l,l=g.next,g.next=null,o.lastBaseUpdate=g,o.shared.pending=null}}while(!0);if(m===null&&(s=u),o.baseState=s,o.firstBaseUpdate=c,o.lastBaseUpdate=m,t=o.shared.interleaved,t!==null){o=t;do i|=o.lane,o=o.next;while(o!==t)}else a===null&&(o.shared.lanes=0);Gn|=i,e.lanes=i,e.memoizedState=u}}function ju(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(_(191,o));o.call(r)}}}var na={},Rt=In(na),Ho=In(na),Zo=In(na);function Un(e){if(e===na)throw Error(_(174));return e}function Ic(e,t){switch(q(Zo,t),q(Ho,e),q(Rt,na),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:bs(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=bs(t,e)}V(Rt),q(Rt,t)}function Ur(){V(Rt),V(Ho),V(Zo)}function mf(e){Un(Zo.current);var t=Un(Rt.current),n=bs(t,e.type);t!==n&&(q(Ho,e),q(Rt,n))}function Dc(e){Ho.current===e&&(V(Rt),V(Ho))}var H=In(0);function Ci(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ns=[];function Lc(){for(var e=0;e<ns.length;e++)ns[e]._workInProgressVersionPrimary=null;ns.length=0}var ti=Kt.ReactCurrentDispatcher,rs=Kt.ReactCurrentBatchConfig,qn=0,Z=null,se=null,ge=null,_i=!1,zo=!1,Qo=0,S0=0;function Ie(){throw Error(_(321))}function Ec(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!wt(e[n],t[n]))return!1;return!0}function Pc(e,t,n,r,o,a){if(qn=a,Z=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ti.current=e===null||e.memoizedState===null?E0:P0,e=n(r,o),zo){a=0;do{if(zo=!1,Qo=0,25<=a)throw Error(_(301));a+=1,ge=se=null,t.updateQueue=null,ti.current=N0,e=n(r,o)}while(zo)}if(ti.current=Si,t=se!==null&&se.next!==null,qn=0,ge=se=Z=null,_i=!1,t)throw Error(_(300));return e}function Nc(){var e=Qo!==0;return Qo=0,e}function Pt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ge===null?Z.memoizedState=ge=e:ge=ge.next=e,ge}function ct(){if(se===null){var e=Z.alternate;e=e!==null?e.memoizedState:null}else e=se.next;var t=ge===null?Z.memoizedState:ge.next;if(t!==null)ge=t,se=e;else{if(e===null)throw Error(_(310));se=e,e={memoizedState:se.memoizedState,baseState:se.baseState,baseQueue:se.baseQueue,queue:se.queue,next:null},ge===null?Z.memoizedState=ge=e:ge=ge.next=e}return ge}function Ko(e,t){return typeof t=="function"?t(e):t}function os(e){var t=ct(),n=t.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=e;var r=se,o=r.baseQueue,a=n.pending;if(a!==null){if(o!==null){var i=o.next;o.next=a.next,a.next=i}r.baseQueue=o=a,n.pending=null}if(o!==null){a=o.next,r=r.baseState;var l=i=null,s=null,c=a;do{var m=c.lane;if((qn&m)===m)s!==null&&(s=s.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var u={lane:m,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};s===null?(l=s=u,i=r):s=s.next=u,Z.lanes|=m,Gn|=m}c=c.next}while(c!==null&&c!==a);s===null?i=r:s.next=l,wt(r,t.memoizedState)||(Ue=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do a=o.lane,Z.lanes|=a,Gn|=a,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function as(e){var t=ct(),n=t.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,a=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do a=e(a,i.action),i=i.next;while(i!==o);wt(a,t.memoizedState)||(Ue=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function ff(){}function pf(e,t){var n=Z,r=ct(),o=t(),a=!wt(r.memoizedState,o);if(a&&(r.memoizedState=o,Ue=!0),r=r.queue,zc(yf.bind(null,n,r,e),[e]),r.getSnapshot!==t||a||ge!==null&&ge.memoizedState.tag&1){if(n.flags|=2048,Yo(9,hf.bind(null,n,r,o,t),void 0,null),he===null)throw Error(_(349));(qn&30)!==0||gf(n,t,o)}return o}function gf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Z.updateQueue,t===null?(t={lastEffect:null,stores:null},Z.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function hf(e,t,n,r){t.value=n,t.getSnapshot=r,vf(t)&&bf(e)}function yf(e,t,n){return n(function(){vf(t)&&bf(e)})}function vf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!wt(e,n)}catch{return!0}}function bf(e){var t=Zt(e,1);t!==null&&xt(t,e,1,-1)}function Bu(e){var t=Pt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ko,lastRenderedState:e},t.queue=e,e=e.dispatch=L0.bind(null,Z,e),[t.memoizedState,e]}function Yo(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Z.updateQueue,t===null?(t={lastEffect:null,stores:null},Z.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function xf(){return ct().memoizedState}function ni(e,t,n,r){var o=Pt();Z.flags|=e,o.memoizedState=Yo(1|t,n,void 0,r===void 0?null:r)}function Ui(e,t,n,r){var o=ct();r=r===void 0?null:r;var a=void 0;if(se!==null){var i=se.memoizedState;if(a=i.destroy,r!==null&&Ec(r,i.deps)){o.memoizedState=Yo(t,n,a,r);return}}Z.flags|=e,o.memoizedState=Yo(1|t,n,a,r)}function Fu(e,t){return ni(8390656,8,e,t)}function zc(e,t){return Ui(2048,8,e,t)}function wf(e,t){return Ui(4,2,e,t)}function kf(e,t){return Ui(4,4,e,t)}function Cf(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function _f(e,t,n){return n=n!=null?n.concat([e]):null,Ui(4,4,Cf.bind(null,t,e),n)}function Rc(){}function Sf(e,t){var n=ct();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ec(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function If(e,t){var n=ct();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ec(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Df(e,t,n){return(qn&21)===0?(e.baseState&&(e.baseState=!1,Ue=!0),e.memoizedState=n):(wt(n,t)||(n=Nm(),Z.lanes|=n,Gn|=n,e.baseState=!0),t)}function I0(e,t){var n=j;j=n!==0&&4>n?n:4,e(!0);var r=rs.transition;rs.transition={};try{e(!1),t()}finally{j=n,rs.transition=r}}function Lf(){return ct().memoizedState}function D0(e,t,n){var r=wn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Ef(e))Pf(t,n);else if(n=df(e,t,n,r),n!==null){var o=Re();xt(n,e,r,o),Nf(n,t,r)}}function L0(e,t,n){var r=wn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ef(e))Pf(t,o);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var i=t.lastRenderedState,l=a(i,n);if(o.hasEagerState=!0,o.eagerState=l,wt(l,i)){var s=t.interleaved;s===null?(o.next=o,_c(t)):(o.next=s.next,s.next=o),t.interleaved=o;return}}catch{}n=df(e,t,o,r),n!==null&&(o=Re(),xt(n,e,r,o),Nf(n,t,r))}}function Ef(e){var t=e.alternate;return e===Z||t!==null&&t===Z}function Pf(e,t){zo=_i=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Nf(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,dc(e,n)}}var Si={readContext:st,useCallback:Ie,useContext:Ie,useEffect:Ie,useImperativeHandle:Ie,useInsertionEffect:Ie,useLayoutEffect:Ie,useMemo:Ie,useReducer:Ie,useRef:Ie,useState:Ie,useDebugValue:Ie,useDeferredValue:Ie,useTransition:Ie,useMutableSource:Ie,useSyncExternalStore:Ie,useId:Ie,unstable_isNewReconciler:!1},E0={readContext:st,useCallback:function(e,t){return Pt().memoizedState=[e,t===void 0?null:t],e},useContext:st,useEffect:Fu,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,ni(4194308,4,Cf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ni(4194308,4,e,t)},useInsertionEffect:function(e,t){return ni(4,2,e,t)},useMemo:function(e,t){var n=Pt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Pt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=D0.bind(null,Z,e),[r.memoizedState,e]},useRef:function(e){var t=Pt();return e={current:e},t.memoizedState=e},useState:Bu,useDebugValue:Rc,useDeferredValue:function(e){return Pt().memoizedState=e},useTransition:function(){var e=Bu(!1),t=e[0];return e=I0.bind(null,e[1]),Pt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Z,o=Pt();if(W){if(n===void 0)throw Error(_(407));n=n()}else{if(n=t(),he===null)throw Error(_(349));(qn&30)!==0||gf(r,t,n)}o.memoizedState=n;var a={value:n,getSnapshot:t};return o.queue=a,Fu(yf.bind(null,r,a,e),[e]),r.flags|=2048,Yo(9,hf.bind(null,r,a,n,t),void 0,null),n},useId:function(){var e=Pt(),t=he.identifierPrefix;if(W){var n=Vt,r=Gt;n=(r&~(1<<32-bt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Qo++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=S0++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},P0={readContext:st,useCallback:Sf,useContext:st,useEffect:zc,useImperativeHandle:_f,useInsertionEffect:wf,useLayoutEffect:kf,useMemo:If,useReducer:os,useRef:xf,useState:function(){return os(Ko)},useDebugValue:Rc,useDeferredValue:function(e){var t=ct();return Df(t,se.memoizedState,e)},useTransition:function(){var e=os(Ko)[0],t=ct().memoizedState;return[e,t]},useMutableSource:ff,useSyncExternalStore:pf,useId:Lf,unstable_isNewReconciler:!1},N0={readContext:st,useCallback:Sf,useContext:st,useEffect:zc,useImperativeHandle:_f,useInsertionEffect:wf,useLayoutEffect:kf,useMemo:If,useReducer:as,useRef:xf,useState:function(){return as(Ko)},useDebugValue:Rc,useDeferredValue:function(e){var t=ct();return se===null?t.memoizedState=e:Df(t,se.memoizedState,e)},useTransition:function(){var e=as(Ko)[0],t=ct().memoizedState;return[e,t]},useMutableSource:ff,useSyncExternalStore:pf,useId:Lf,unstable_isNewReconciler:!1};function ht(e,t){if(e&&e.defaultProps){t=Q({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Bs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:Q({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Oi={isMounted:function(e){return(e=e._reactInternals)?Wn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Re(),o=wn(e),a=$t(r,o);a.payload=t,n!=null&&(a.callback=n),t=bn(e,a,o),t!==null&&(xt(t,e,o,r),ei(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Re(),o=wn(e),a=$t(r,o);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=bn(e,a,o),t!==null&&(xt(t,e,o,r),ei(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Re(),r=wn(e),o=$t(n,r);o.tag=2,t!=null&&(o.callback=t),t=bn(e,o,r),t!==null&&(xt(t,e,r,n),ei(t,e,r))}};function qu(e,t,n,r,o,a,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,i):t.prototype&&t.prototype.isPureReactComponent?!Go(n,r)||!Go(o,a):!0}function zf(e,t,n){var r=!1,o=_n,a=t.contextType;return typeof a=="object"&&a!==null?a=st(a):(o=je(t)?Bn:Ee.current,r=t.contextTypes,a=(r=r!=null)?Mr(e,o):_n),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Oi,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=a),t}function Gu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Oi.enqueueReplaceState(t,t.state,null)}function Fs(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Sc(e);var a=t.contextType;typeof a=="object"&&a!==null?o.context=st(a):(a=je(t)?Bn:Ee.current,o.context=Mr(e,a)),o.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Bs(e,t,a,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Oi.enqueueReplaceState(o,o.state,null),ki(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Or(e,t){try{var n="",r=t;do n+=ly(r),r=r.return;while(r);var o=n}catch(a){o=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:o,digest:null}}function is(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function qs(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var z0=typeof WeakMap=="function"?WeakMap:Map;function Rf(e,t,n){n=$t(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Di||(Di=!0,Xs=r),qs(e,t)},n}function Mf(e,t,n){n=$t(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){qs(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){qs(e,t),typeof r!="function"&&(xn===null?xn=new Set([this]):xn.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Vu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new z0;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=W0.bind(null,e,t,n),t.then(e,e))}function $u(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Wu(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=$t(-1,1),t.tag=2,bn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var R0=Kt.ReactCurrentOwner,Ue=!1;function ze(e,t,n,r){t.child=e===null?cf(t,null,n,r):Ar(t,e.child,n,r)}function Hu(e,t,n,r,o){n=n.render;var a=t.ref;return Nr(t,o),r=Pc(e,t,n,r,a,o),n=Nc(),e!==null&&!Ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Qt(e,t,o)):(W&&n&&vc(t),t.flags|=1,ze(e,t,r,o),t.child)}function Zu(e,t,n,r,o){if(e===null){var a=n.type;return typeof a=="function"&&!Fc(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,Tf(e,t,a,r,o)):(e=ii(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&o)===0){var i=a.memoizedProps;if(n=n.compare,n=n!==null?n:Go,n(i,r)&&e.ref===t.ref)return Qt(e,t,o)}return t.flags|=1,e=kn(a,r),e.ref=t.ref,e.return=t,t.child=e}function Tf(e,t,n,r,o){if(e!==null){var a=e.memoizedProps;if(Go(a,r)&&e.ref===t.ref)if(Ue=!1,t.pendingProps=r=a,(e.lanes&o)!==0)(e.flags&131072)!==0&&(Ue=!0);else return t.lanes=e.lanes,Qt(e,t,o)}return Gs(e,t,n,r,o)}function Af(e,t,n){var r=t.pendingProps,o=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},q(Ir,$e),$e|=n;else{if((n&1073741824)===0)return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,q(Ir,$e),$e|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:n,q(Ir,$e),$e|=r}else a!==null?(r=a.baseLanes|n,t.memoizedState=null):r=n,q(Ir,$e),$e|=r;return ze(e,t,o,n),t.child}function Uf(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Gs(e,t,n,r,o){var a=je(n)?Bn:Ee.current;return a=Mr(t,a),Nr(t,o),n=Pc(e,t,n,r,a,o),r=Nc(),e!==null&&!Ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Qt(e,t,o)):(W&&r&&vc(t),t.flags|=1,ze(e,t,n,o),t.child)}function Qu(e,t,n,r,o){if(je(n)){var a=!0;yi(t)}else a=!1;if(Nr(t,o),t.stateNode===null)ri(e,t),zf(t,n,r),Fs(t,n,r,o),r=!0;else if(e===null){var i=t.stateNode,l=t.memoizedProps;i.props=l;var s=i.context,c=n.contextType;typeof c=="object"&&c!==null?c=st(c):(c=je(n)?Bn:Ee.current,c=Mr(t,c));var m=n.getDerivedStateFromProps,u=typeof m=="function"||typeof i.getSnapshotBeforeUpdate=="function";u||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==r||s!==c)&&Gu(t,i,r,c),dn=!1;var g=t.memoizedState;i.state=g,ki(t,r,i,o),s=t.memoizedState,l!==r||g!==s||Oe.current||dn?(typeof m=="function"&&(Bs(t,n,m,r),s=t.memoizedState),(l=dn||qu(t,n,l,r,g,s,c))?(u||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),i.props=r,i.state=s,i.context=c,r=l):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,uf(e,t),l=t.memoizedProps,c=t.type===t.elementType?l:ht(t.type,l),i.props=c,u=t.pendingProps,g=i.context,s=n.contextType,typeof s=="object"&&s!==null?s=st(s):(s=je(n)?Bn:Ee.current,s=Mr(t,s));var h=n.getDerivedStateFromProps;(m=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==u||g!==s)&&Gu(t,i,r,s),dn=!1,g=t.memoizedState,i.state=g,ki(t,r,i,o);var w=t.memoizedState;l!==u||g!==w||Oe.current||dn?(typeof h=="function"&&(Bs(t,n,h,r),w=t.memoizedState),(c=dn||qu(t,n,c,r,g,w,s)||!1)?(m||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,w,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,w,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=w),i.props=r,i.state=w,i.context=s,r=c):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return Vs(e,t,n,r,a,o)}function Vs(e,t,n,r,o,a){Uf(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return o&&Mu(t,n,!1),Qt(e,t,a);r=t.stateNode,R0.current=t;var l=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Ar(t,e.child,null,a),t.child=Ar(t,null,l,a)):ze(e,t,l,a),t.memoizedState=r.state,o&&Mu(t,n,!0),t.child}function Of(e){var t=e.stateNode;t.pendingContext?Ru(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ru(e,t.context,!1),Ic(e,t.containerInfo)}function Ku(e,t,n,r,o){return Tr(),xc(o),t.flags|=256,ze(e,t,n,r),t.child}var $s={dehydrated:null,treeContext:null,retryLane:0};function Ws(e){return{baseLanes:e,cachePool:null,transitions:null}}function jf(e,t,n){var r=t.pendingProps,o=H.current,a=!1,i=(t.flags&128)!==0,l;if((l=i)||(l=e!==null&&e.memoizedState===null?!1:(o&2)!==0),l?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),q(H,o&1),e===null)return Os(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=r.children,e=r.fallback,a?(r=t.mode,a=t.child,i={mode:"hidden",children:i},(r&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=i):a=Fi(i,r,0,null),e=jn(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Ws(n),t.memoizedState=$s,e):Mc(t,i));if(o=e.memoizedState,o!==null&&(l=o.dehydrated,l!==null))return M0(e,t,i,r,l,o,n);if(a){a=r.fallback,i=t.mode,o=e.child,l=o.sibling;var s={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=kn(o,s),r.subtreeFlags=o.subtreeFlags&14680064),l!==null?a=kn(l,a):(a=jn(a,i,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,i=e.child.memoizedState,i=i===null?Ws(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},a.memoizedState=i,a.childLanes=e.childLanes&~n,t.memoizedState=$s,r}return a=e.child,e=a.sibling,r=kn(a,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Mc(e,t){return t=Fi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Za(e,t,n,r){return r!==null&&xc(r),Ar(t,e.child,null,n),e=Mc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function M0(e,t,n,r,o,a,i){if(n)return t.flags&256?(t.flags&=-257,r=is(Error(_(422))),Za(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=r.fallback,o=t.mode,r=Fi({mode:"visible",children:r.children},o,0,null),a=jn(a,o,i,null),a.flags|=2,r.return=t,a.return=t,r.sibling=a,t.child=r,(t.mode&1)!==0&&Ar(t,e.child,null,i),t.child.memoizedState=Ws(i),t.memoizedState=$s,a);if((t.mode&1)===0)return Za(e,t,i,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,a=Error(_(419)),r=is(a,r,void 0),Za(e,t,i,r)}if(l=(i&e.childLanes)!==0,Ue||l){if(r=he,r!==null){switch(i&-i){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|i))!==0?0:o,o!==0&&o!==a.retryLane&&(a.retryLane=o,Zt(e,o),xt(r,e,o,-1))}return Bc(),r=is(Error(_(421))),Za(e,t,i,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=H0.bind(null,e),o._reactRetry=t,null):(e=a.treeContext,We=vn(o.nextSibling),He=t,W=!0,vt=null,e!==null&&(ot[at++]=Gt,ot[at++]=Vt,ot[at++]=Fn,Gt=e.id,Vt=e.overflow,Fn=t),t=Mc(t,r.children),t.flags|=4096,t)}function Yu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),js(e.return,t,n)}function ls(e,t,n,r,o){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=o)}function Bf(e,t,n){var r=t.pendingProps,o=r.revealOrder,a=r.tail;if(ze(e,t,r.children,n),r=H.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Yu(e,n,t);else if(e.tag===19)Yu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(q(H,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&Ci(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),ls(t,!1,o,n,a);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&Ci(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}ls(t,!0,n,null,a);break;case"together":ls(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ri(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Qt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(_(153));if(t.child!==null){for(e=t.child,n=kn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=kn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function T0(e,t,n){switch(t.tag){case 3:Of(t),Tr();break;case 5:mf(t);break;case 1:je(t.type)&&yi(t);break;case 4:Ic(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;q(xi,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(q(H,H.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?jf(e,t,n):(q(H,H.current&1),e=Qt(e,t,n),e!==null?e.sibling:null);q(H,H.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Bf(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),q(H,H.current),r)break;return null;case 22:case 23:return t.lanes=0,Af(e,t,n)}return Qt(e,t,n)}var Ff,Hs,qf,Gf;Ff=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Hs=function(){};qf=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,Un(Rt.current);var a=null;switch(n){case"input":o=gs(e,o),r=gs(e,r),a=[];break;case"select":o=Q({},o,{value:void 0}),r=Q({},r,{value:void 0}),a=[];break;case"textarea":o=vs(e,o),r=vs(e,r),a=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=gi)}xs(n,r);var i;n=null;for(c in o)if(!r.hasOwnProperty(c)&&o.hasOwnProperty(c)&&o[c]!=null)if(c==="style"){var l=o[c];for(i in l)l.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ao.hasOwnProperty(c)?a||(a=[]):(a=a||[]).push(c,null));for(c in r){var s=r[c];if(l=o?.[c],r.hasOwnProperty(c)&&s!==l&&(s!=null||l!=null))if(c==="style")if(l){for(i in l)!l.hasOwnProperty(i)||s&&s.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in s)s.hasOwnProperty(i)&&l[i]!==s[i]&&(n||(n={}),n[i]=s[i])}else n||(a||(a=[]),a.push(c,n)),n=s;else c==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,l=l?l.__html:void 0,s!=null&&l!==s&&(a=a||[]).push(c,s)):c==="children"?typeof s!="string"&&typeof s!="number"||(a=a||[]).push(c,""+s):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ao.hasOwnProperty(c)?(s!=null&&c==="onScroll"&&G("scroll",e),a||l===s||(a=[])):(a=a||[]).push(c,s))}n&&(a=a||[]).push("style",n);var c=a;(t.updateQueue=c)&&(t.flags|=4)}};Gf=function(e,t,n,r){n!==r&&(t.flags|=4)};function xo(e,t){if(!W)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function De(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function A0(e,t,n){var r=t.pendingProps;switch(bc(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return De(t),null;case 1:return je(t.type)&&hi(),De(t),null;case 3:return r=t.stateNode,Ur(),V(Oe),V(Ee),Lc(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Wa(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,vt!==null&&(tc(vt),vt=null))),Hs(e,t),De(t),null;case 5:Dc(t);var o=Un(Zo.current);if(n=t.type,e!==null&&t.stateNode!=null)qf(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(_(166));return De(t),null}if(e=Un(Rt.current),Wa(t)){r=t.stateNode,n=t.type;var a=t.memoizedProps;switch(r[Nt]=t,r[Wo]=a,e=(t.mode&1)!==0,n){case"dialog":G("cancel",r),G("close",r);break;case"iframe":case"object":case"embed":G("load",r);break;case"video":case"audio":for(o=0;o<Io.length;o++)G(Io[o],r);break;case"source":G("error",r);break;case"img":case"image":case"link":G("error",r),G("load",r);break;case"details":G("toggle",r);break;case"input":au(r,a),G("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},G("invalid",r);break;case"textarea":lu(r,a),G("invalid",r)}xs(n,a),o=null;for(var i in a)if(a.hasOwnProperty(i)){var l=a[i];i==="children"?typeof l=="string"?r.textContent!==l&&(a.suppressHydrationWarning!==!0&&$a(r.textContent,l,e),o=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(a.suppressHydrationWarning!==!0&&$a(r.textContent,l,e),o=["children",""+l]):Ao.hasOwnProperty(i)&&l!=null&&i==="onScroll"&&G("scroll",r)}switch(n){case"input":Ra(r),iu(r,a,!0);break;case"textarea":Ra(r),su(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=gi)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=hm(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Nt]=t,e[Wo]=r,Ff(e,t,!1,!1),t.stateNode=e;e:{switch(i=ws(n,r),n){case"dialog":G("cancel",e),G("close",e),o=r;break;case"iframe":case"object":case"embed":G("load",e),o=r;break;case"video":case"audio":for(o=0;o<Io.length;o++)G(Io[o],e);o=r;break;case"source":G("error",e),o=r;break;case"img":case"image":case"link":G("error",e),G("load",e),o=r;break;case"details":G("toggle",e),o=r;break;case"input":au(e,r),o=gs(e,r),G("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=Q({},r,{value:void 0}),G("invalid",e);break;case"textarea":lu(e,r),o=vs(e,r),G("invalid",e);break;default:o=r}xs(n,o),l=o;for(a in l)if(l.hasOwnProperty(a)){var s=l[a];a==="style"?bm(e,s):a==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&ym(e,s)):a==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&Uo(e,s):typeof s=="number"&&Uo(e,""+s):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Ao.hasOwnProperty(a)?s!=null&&a==="onScroll"&&G("scroll",e):s!=null&&oc(e,a,s,i))}switch(n){case"input":Ra(e),iu(e,r,!1);break;case"textarea":Ra(e),su(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Cn(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?Dr(e,!!r.multiple,a,!1):r.defaultValue!=null&&Dr(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=gi)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return De(t),null;case 6:if(e&&t.stateNode!=null)Gf(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(_(166));if(n=Un(Zo.current),Un(Rt.current),Wa(t)){if(r=t.stateNode,n=t.memoizedProps,r[Nt]=t,(a=r.nodeValue!==n)&&(e=He,e!==null))switch(e.tag){case 3:$a(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&$a(r.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Nt]=t,t.stateNode=r}return De(t),null;case 13:if(V(H),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(W&&We!==null&&(t.mode&1)!==0&&(t.flags&128)===0)lf(),Tr(),t.flags|=98560,a=!1;else if(a=Wa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(_(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(_(317));a[Nt]=t}else Tr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;De(t),a=!1}else vt!==null&&(tc(vt),vt=null),a=!0;if(!a)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(H.current&1)!==0?ce===0&&(ce=3):Bc())),t.updateQueue!==null&&(t.flags|=4),De(t),null);case 4:return Ur(),Hs(e,t),e===null&&Vo(t.stateNode.containerInfo),De(t),null;case 10:return Cc(t.type._context),De(t),null;case 17:return je(t.type)&&hi(),De(t),null;case 19:if(V(H),a=t.memoizedState,a===null)return De(t),null;if(r=(t.flags&128)!==0,i=a.rendering,i===null)if(r)xo(a,!1);else{if(ce!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Ci(e),i!==null){for(t.flags|=128,xo(a,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)a=n,e=r,a.flags&=14680066,i=a.alternate,i===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,a.type=i.type,e=i.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return q(H,H.current&1|2),t.child}e=e.sibling}a.tail!==null&&ne()>jr&&(t.flags|=128,r=!0,xo(a,!1),t.lanes=4194304)}else{if(!r)if(e=Ci(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),xo(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!W)return De(t),null}else 2*ne()-a.renderingStartTime>jr&&n!==1073741824&&(t.flags|=128,r=!0,xo(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(n=a.last,n!==null?n.sibling=i:t.child=i,a.last=i)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=ne(),t.sibling=null,n=H.current,q(H,r?n&1|2:n&1),t):(De(t),null);case 22:case 23:return jc(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?($e&1073741824)!==0&&(De(t),t.subtreeFlags&6&&(t.flags|=8192)):De(t),null;case 24:return null;case 25:return null}throw Error(_(156,t.tag))}function U0(e,t){switch(bc(t),t.tag){case 1:return je(t.type)&&hi(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ur(),V(Oe),V(Ee),Lc(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Dc(t),null;case 13:if(V(H),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(_(340));Tr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return V(H),null;case 4:return Ur(),null;case 10:return Cc(t.type._context),null;case 22:case 23:return jc(),null;case 24:return null;default:return null}}var Qa=!1,Le=!1,O0=typeof WeakSet=="function"?WeakSet:Set,L=null;function Sr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){X(e,t,r)}else n.current=null}function Zs(e,t,n){try{n()}catch(r){X(e,t,r)}}var Xu=!1;function j0(e,t){if(Ns=mi,e=Hm(),yc(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var i=0,l=-1,s=-1,c=0,m=0,u=e,g=null;t:for(;;){for(var h;u!==n||o!==0&&u.nodeType!==3||(l=i+o),u!==a||r!==0&&u.nodeType!==3||(s=i+r),u.nodeType===3&&(i+=u.nodeValue.length),(h=u.firstChild)!==null;)g=u,u=h;for(;;){if(u===e)break t;if(g===n&&++c===o&&(l=i),g===a&&++m===r&&(s=i),(h=u.nextSibling)!==null)break;u=g,g=u.parentNode}u=h}n=l===-1||s===-1?null:{start:l,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(zs={focusedElem:e,selectionRange:n},mi=!1,L=t;L!==null;)if(t=L,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,L=e;else for(;L!==null;){t=L;try{var w=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(w!==null){var v=w.memoizedProps,I=w.memoizedState,f=t.stateNode,d=f.getSnapshotBeforeUpdate(t.elementType===t.type?v:ht(t.type,v),I);f.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_(163))}}catch(y){X(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,L=e;break}L=t.return}return w=Xu,Xu=!1,w}function Ro(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var a=o.destroy;o.destroy=void 0,a!==void 0&&Zs(t,n,a)}o=o.next}while(o!==r)}}function ji(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Qs(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t=="function"?t(e):t.current=e}}function Vf(e){var t=e.alternate;t!==null&&(e.alternate=null,Vf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Nt],delete t[Wo],delete t[Ts],delete t[w0],delete t[k0])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function $f(e){return e.tag===5||e.tag===3||e.tag===4}function Ju(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||$f(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ks(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=gi));else if(r!==4&&(e=e.child,e!==null))for(Ks(e,t,n),e=e.sibling;e!==null;)Ks(e,t,n),e=e.sibling}function Ys(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ys(e,t,n),e=e.sibling;e!==null;)Ys(e,t,n),e=e.sibling}var be=null,yt=!1;function sn(e,t,n){for(n=n.child;n!==null;)Wf(e,t,n),n=n.sibling}function Wf(e,t,n){if(zt&&typeof zt.onCommitFiberUnmount=="function")try{zt.onCommitFiberUnmount(Ni,n)}catch{}switch(n.tag){case 5:Le||Sr(n,t);case 6:var r=be,o=yt;be=null,sn(e,t,n),be=r,yt=o,be!==null&&(yt?(e=be,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):be.removeChild(n.stateNode));break;case 18:be!==null&&(yt?(e=be,n=n.stateNode,e.nodeType===8?es(e.parentNode,n):e.nodeType===1&&es(e,n),Fo(e)):es(be,n.stateNode));break;case 4:r=be,o=yt,be=n.stateNode.containerInfo,yt=!0,sn(e,t,n),be=r,yt=o;break;case 0:case 11:case 14:case 15:if(!Le&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var a=o,i=a.destroy;a=a.tag,i!==void 0&&((a&2)!==0||(a&4)!==0)&&Zs(n,t,i),o=o.next}while(o!==r)}sn(e,t,n);break;case 1:if(!Le&&(Sr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){X(n,t,l)}sn(e,t,n);break;case 21:sn(e,t,n);break;case 22:n.mode&1?(Le=(r=Le)||n.memoizedState!==null,sn(e,t,n),Le=r):sn(e,t,n);break;default:sn(e,t,n)}}function em(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new O0),t.forEach(function(r){var o=Z0.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function gt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var a=e,i=t,l=i;e:for(;l!==null;){switch(l.tag){case 5:be=l.stateNode,yt=!1;break e;case 3:be=l.stateNode.containerInfo,yt=!0;break e;case 4:be=l.stateNode.containerInfo,yt=!0;break e}l=l.return}if(be===null)throw Error(_(160));Wf(a,i,o),be=null,yt=!1;var s=o.alternate;s!==null&&(s.return=null),o.return=null}catch(c){X(o,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Hf(t,e),t=t.sibling}function Hf(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(gt(t,e),Et(e),r&4){try{Ro(3,e,e.return),ji(3,e)}catch(v){X(e,e.return,v)}try{Ro(5,e,e.return)}catch(v){X(e,e.return,v)}}break;case 1:gt(t,e),Et(e),r&512&&n!==null&&Sr(n,n.return);break;case 5:if(gt(t,e),Et(e),r&512&&n!==null&&Sr(n,n.return),e.flags&32){var o=e.stateNode;try{Uo(o,"")}catch(v){X(e,e.return,v)}}if(r&4&&(o=e.stateNode,o!=null)){var a=e.memoizedProps,i=n!==null?n.memoizedProps:a,l=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{l==="input"&&a.type==="radio"&&a.name!=null&&pm(o,a),ws(l,i);var c=ws(l,a);for(i=0;i<s.length;i+=2){var m=s[i],u=s[i+1];m==="style"?bm(o,u):m==="dangerouslySetInnerHTML"?ym(o,u):m==="children"?Uo(o,u):oc(o,m,u,c)}switch(l){case"input":hs(o,a);break;case"textarea":gm(o,a);break;case"select":var g=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!a.multiple;var h=a.value;h!=null?Dr(o,!!a.multiple,h,!1):g!==!!a.multiple&&(a.defaultValue!=null?Dr(o,!!a.multiple,a.defaultValue,!0):Dr(o,!!a.multiple,a.multiple?[]:"",!1))}o[Wo]=a}catch(v){X(e,e.return,v)}}break;case 6:if(gt(t,e),Et(e),r&4){if(e.stateNode===null)throw Error(_(162));o=e.stateNode,a=e.memoizedProps;try{o.nodeValue=a}catch(v){X(e,e.return,v)}}break;case 3:if(gt(t,e),Et(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Fo(t.containerInfo)}catch(v){X(e,e.return,v)}break;case 4:gt(t,e),Et(e);break;case 13:gt(t,e),Et(e),o=e.child,o.flags&8192&&(a=o.memoizedState!==null,o.stateNode.isHidden=a,!a||o.alternate!==null&&o.alternate.memoizedState!==null||(Uc=ne())),r&4&&em(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(Le=(c=Le)||m,gt(t,e),Le=c):gt(t,e),Et(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!m&&(e.mode&1)!==0)for(L=e,m=e.child;m!==null;){for(u=L=m;L!==null;){switch(g=L,h=g.child,g.tag){case 0:case 11:case 14:case 15:Ro(4,g,g.return);break;case 1:Sr(g,g.return);var w=g.stateNode;if(typeof w.componentWillUnmount=="function"){r=g,n=g.return;try{t=r,w.props=t.memoizedProps,w.state=t.memoizedState,w.componentWillUnmount()}catch(v){X(r,n,v)}}break;case 5:Sr(g,g.return);break;case 22:if(g.memoizedState!==null){nm(u);continue}}h!==null?(h.return=g,L=h):nm(u)}m=m.sibling}e:for(m=null,u=e;;){if(u.tag===5){if(m===null){m=u;try{o=u.stateNode,c?(a=o.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(l=u.stateNode,s=u.memoizedProps.style,i=s!=null&&s.hasOwnProperty("display")?s.display:null,l.style.display=vm("display",i))}catch(v){X(e,e.return,v)}}}else if(u.tag===6){if(m===null)try{u.stateNode.nodeValue=c?"":u.memoizedProps}catch(v){X(e,e.return,v)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===e)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break e;for(;u.sibling===null;){if(u.return===null||u.return===e)break e;m===u&&(m=null),u=u.return}m===u&&(m=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:gt(t,e),Et(e),r&4&&em(e);break;case 21:break;default:gt(t,e),Et(e)}}function Et(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if($f(n)){var r=n;break e}n=n.return}throw Error(_(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(Uo(o,""),r.flags&=-33);var a=Ju(e);Ys(e,a,o);break;case 3:case 4:var i=r.stateNode.containerInfo,l=Ju(e);Ks(e,l,i);break;default:throw Error(_(161))}}catch(s){X(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function B0(e,t,n){L=e,Zf(e,t,n)}function Zf(e,t,n){for(var r=(e.mode&1)!==0;L!==null;){var o=L,a=o.child;if(o.tag===22&&r){var i=o.memoizedState!==null||Qa;if(!i){var l=o.alternate,s=l!==null&&l.memoizedState!==null||Le;l=Qa;var c=Le;if(Qa=i,(Le=s)&&!c)for(L=o;L!==null;)i=L,s=i.child,i.tag===22&&i.memoizedState!==null?rm(o):s!==null?(s.return=i,L=s):rm(o);for(;a!==null;)L=a,Zf(a,t,n),a=a.sibling;L=o,Qa=l,Le=c}tm(e,t,n)}else(o.subtreeFlags&8772)!==0&&a!==null?(a.return=o,L=a):tm(e,t,n)}}function tm(e){for(;L!==null;){var t=L;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Le||ji(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Le)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:ht(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&ju(t,a,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}ju(t,i,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var m=c.memoizedState;if(m!==null){var u=m.dehydrated;u!==null&&Fo(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_(163))}Le||t.flags&512&&Qs(t)}catch(g){X(t,t.return,g)}}if(t===e){L=null;break}if(n=t.sibling,n!==null){n.return=t.return,L=n;break}L=t.return}}function nm(e){for(;L!==null;){var t=L;if(t===e){L=null;break}var n=t.sibling;if(n!==null){n.return=t.return,L=n;break}L=t.return}}function rm(e){for(;L!==null;){var t=L;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{ji(4,t)}catch(s){X(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(s){X(t,o,s)}}var a=t.return;try{Qs(t)}catch(s){X(t,a,s)}break;case 5:var i=t.return;try{Qs(t)}catch(s){X(t,i,s)}}}catch(s){X(t,t.return,s)}if(t===e){L=null;break}var l=t.sibling;if(l!==null){l.return=t.return,L=l;break}L=t.return}}var F0=Math.ceil,Ii=Kt.ReactCurrentDispatcher,Tc=Kt.ReactCurrentOwner,lt=Kt.ReactCurrentBatchConfig,T=0,he=null,ie=null,xe=0,$e=0,Ir=In(0),ce=0,Xo=null,Gn=0,Bi=0,Ac=0,Mo=null,Ae=null,Uc=0,jr=1/0,Ft=null,Di=!1,Xs=null,xn=null,Ka=!1,pn=null,Li=0,To=0,Js=null,oi=-1,ai=0;function Re(){return(T&6)!==0?ne():oi!==-1?oi:oi=ne()}function wn(e){return(e.mode&1)===0?1:(T&2)!==0&&xe!==0?xe&-xe:_0.transition!==null?(ai===0&&(ai=Nm()),ai):(e=j,e!==0||(e=window.event,e=e===void 0?16:Om(e.type)),e)}function xt(e,t,n,r){if(50<To)throw To=0,Js=null,Error(_(185));Jo(e,n,r),((T&2)===0||e!==he)&&(e===he&&((T&2)===0&&(Bi|=n),ce===4&&mn(e,xe)),Be(e,r),n===1&&T===0&&(t.mode&1)===0&&(jr=ne()+500,Ai&&Dn()))}function Be(e,t){var n=e.callbackNode;Iy(e,t);var r=ui(e,e===he?xe:0);if(r===0)n!==null&&uu(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&uu(n),t===1)e.tag===0?C0(om.bind(null,e)):rf(om.bind(null,e)),b0(function(){(T&6)===0&&Dn()}),n=null;else{switch(zm(r)){case 1:n=cc;break;case 4:n=Em;break;case 16:n=di;break;case 536870912:n=Pm;break;default:n=di}n=np(n,Qf.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Qf(e,t){if(oi=-1,ai=0,(T&6)!==0)throw Error(_(327));var n=e.callbackNode;if(zr()&&e.callbackNode!==n)return null;var r=ui(e,e===he?xe:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Ei(e,r);else{t=r;var o=T;T|=2;var a=Yf();(he!==e||xe!==t)&&(Ft=null,jr=ne()+500,On(e,t));do try{V0();break}catch(l){Kf(e,l)}while(!0);kc(),Ii.current=a,T=o,ie!==null?t=0:(he=null,xe=0,t=ce)}if(t!==0){if(t===2&&(o=Is(e),o!==0&&(r=o,t=ec(e,o))),t===1)throw n=Xo,On(e,0),mn(e,r),Be(e,ne()),n;if(t===6)mn(e,r);else{if(o=e.current.alternate,(r&30)===0&&!q0(o)&&(t=Ei(e,r),t===2&&(a=Is(e),a!==0&&(r=a,t=ec(e,a))),t===1))throw n=Xo,On(e,0),mn(e,r),Be(e,ne()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(_(345));case 2:Mn(e,Ae,Ft);break;case 3:if(mn(e,r),(r&130023424)===r&&(t=Uc+500-ne(),10<t)){if(ui(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){Re(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Ms(Mn.bind(null,e,Ae,Ft),t);break}Mn(e,Ae,Ft);break;case 4:if(mn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var i=31-bt(r);a=1<<i,i=t[i],i>o&&(o=i),r&=~a}if(r=o,r=ne()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*F0(r/1960))-r,10<r){e.timeoutHandle=Ms(Mn.bind(null,e,Ae,Ft),r);break}Mn(e,Ae,Ft);break;case 5:Mn(e,Ae,Ft);break;default:throw Error(_(329))}}}return Be(e,ne()),e.callbackNode===n?Qf.bind(null,e):null}function ec(e,t){var n=Mo;return e.current.memoizedState.isDehydrated&&(On(e,t).flags|=256),e=Ei(e,t),e!==2&&(t=Ae,Ae=n,t!==null&&tc(t)),e}function tc(e){Ae===null?Ae=e:Ae.push.apply(Ae,e)}function q0(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],a=o.getSnapshot;o=o.value;try{if(!wt(a(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function mn(e,t){for(t&=~Ac,t&=~Bi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-bt(t),r=1<<n;e[n]=-1,t&=~r}}function om(e){if((T&6)!==0)throw Error(_(327));zr();var t=ui(e,0);if((t&1)===0)return Be(e,ne()),null;var n=Ei(e,t);if(e.tag!==0&&n===2){var r=Is(e);r!==0&&(t=r,n=ec(e,r))}if(n===1)throw n=Xo,On(e,0),mn(e,t),Be(e,ne()),n;if(n===6)throw Error(_(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Mn(e,Ae,Ft),Be(e,ne()),null}function Oc(e,t){var n=T;T|=1;try{return e(t)}finally{T=n,T===0&&(jr=ne()+500,Ai&&Dn())}}function Vn(e){pn!==null&&pn.tag===0&&(T&6)===0&&zr();var t=T;T|=1;var n=lt.transition,r=j;try{if(lt.transition=null,j=1,e)return e()}finally{j=r,lt.transition=n,T=t,(T&6)===0&&Dn()}}function jc(){$e=Ir.current,V(Ir)}function On(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,v0(n)),ie!==null)for(n=ie.return;n!==null;){var r=n;switch(bc(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&hi();break;case 3:Ur(),V(Oe),V(Ee),Lc();break;case 5:Dc(r);break;case 4:Ur();break;case 13:V(H);break;case 19:V(H);break;case 10:Cc(r.type._context);break;case 22:case 23:jc()}n=n.return}if(he=e,ie=e=kn(e.current,null),xe=$e=t,ce=0,Xo=null,Ac=Bi=Gn=0,Ae=Mo=null,An!==null){for(t=0;t<An.length;t++)if(n=An[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,a=n.pending;if(a!==null){var i=a.next;a.next=o,r.next=i}n.pending=r}An=null}return e}function Kf(e,t){do{var n=ie;try{if(kc(),ti.current=Si,_i){for(var r=Z.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}_i=!1}if(qn=0,ge=se=Z=null,zo=!1,Qo=0,Tc.current=null,n===null||n.return===null){ce=1,Xo=t,ie=null;break}e:{var a=e,i=n.return,l=n,s=t;if(t=xe,l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=s,m=l,u=m.tag;if((m.mode&1)===0&&(u===0||u===11||u===15)){var g=m.alternate;g?(m.updateQueue=g.updateQueue,m.memoizedState=g.memoizedState,m.lanes=g.lanes):(m.updateQueue=null,m.memoizedState=null)}var h=$u(i);if(h!==null){h.flags&=-257,Wu(h,i,l,a,t),h.mode&1&&Vu(a,c,t),t=h,s=c;var w=t.updateQueue;if(w===null){var v=new Set;v.add(s),t.updateQueue=v}else w.add(s);break e}else{if((t&1)===0){Vu(a,c,t),Bc();break e}s=Error(_(426))}}else if(W&&l.mode&1){var I=$u(i);if(I!==null){(I.flags&65536)===0&&(I.flags|=256),Wu(I,i,l,a,t),xc(Or(s,l));break e}}a=s=Or(s,l),ce!==4&&(ce=2),Mo===null?Mo=[a]:Mo.push(a),a=i;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var f=Rf(a,s,t);Ou(a,f);break e;case 1:l=s;var d=a.type,p=a.stateNode;if((a.flags&128)===0&&(typeof d.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(xn===null||!xn.has(p)))){a.flags|=65536,t&=-t,a.lanes|=t;var y=Mf(a,l,t);Ou(a,y);break e}}a=a.return}while(a!==null)}Jf(n)}catch(x){t=x,ie===n&&n!==null&&(ie=n=n.return);continue}break}while(!0)}function Yf(){var e=Ii.current;return Ii.current=Si,e===null?Si:e}function Bc(){(ce===0||ce===3||ce===2)&&(ce=4),he===null||(Gn&268435455)===0&&(Bi&268435455)===0||mn(he,xe)}function Ei(e,t){var n=T;T|=2;var r=Yf();(he!==e||xe!==t)&&(Ft=null,On(e,t));do try{G0();break}catch(o){Kf(e,o)}while(!0);if(kc(),T=n,Ii.current=r,ie!==null)throw Error(_(261));return he=null,xe=0,ce}function G0(){for(;ie!==null;)Xf(ie)}function V0(){for(;ie!==null&&!yy();)Xf(ie)}function Xf(e){var t=tp(e.alternate,e,$e);e.memoizedProps=e.pendingProps,t===null?Jf(e):ie=t,Tc.current=null}function Jf(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=A0(n,t,$e),n!==null){ie=n;return}}else{if(n=U0(n,t),n!==null){n.flags&=32767,ie=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ce=6,ie=null;return}}if(t=t.sibling,t!==null){ie=t;return}ie=t=e}while(t!==null);ce===0&&(ce=5)}function Mn(e,t,n){var r=j,o=lt.transition;try{lt.transition=null,j=1,$0(e,t,n,r)}finally{lt.transition=o,j=r}return null}function $0(e,t,n,r){do zr();while(pn!==null);if((T&6)!==0)throw Error(_(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(_(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(Dy(e,a),e===he&&(ie=he=null,xe=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Ka||(Ka=!0,np(di,function(){return zr(),null})),a=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||a){a=lt.transition,lt.transition=null;var i=j;j=1;var l=T;T|=4,Tc.current=null,j0(e,n),Hf(n,e),f0(zs),mi=!!Ns,zs=Ns=null,e.current=n,B0(n,e,o),vy(),T=l,j=i,lt.transition=a}else e.current=n;if(Ka&&(Ka=!1,pn=e,Li=o),a=e.pendingLanes,a===0&&(xn=null),wy(n.stateNode,r),Be(e,ne()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(Di)throw Di=!1,e=Xs,Xs=null,e;return(Li&1)!==0&&e.tag!==0&&zr(),a=e.pendingLanes,(a&1)!==0?e===Js?To++:(To=0,Js=e):To=0,Dn(),null}function zr(){if(pn!==null){var e=zm(Li),t=lt.transition,n=j;try{if(lt.transition=null,j=16>e?16:e,pn===null)var r=!1;else{if(e=pn,pn=null,Li=0,(T&6)!==0)throw Error(_(331));var o=T;for(T|=4,L=e.current;L!==null;){var a=L,i=a.child;if((L.flags&16)!==0){var l=a.deletions;if(l!==null){for(var s=0;s<l.length;s++){var c=l[s];for(L=c;L!==null;){var m=L;switch(m.tag){case 0:case 11:case 15:Ro(8,m,a)}var u=m.child;if(u!==null)u.return=m,L=u;else for(;L!==null;){m=L;var g=m.sibling,h=m.return;if(Vf(m),m===c){L=null;break}if(g!==null){g.return=h,L=g;break}L=h}}}var w=a.alternate;if(w!==null){var v=w.child;if(v!==null){w.child=null;do{var I=v.sibling;v.sibling=null,v=I}while(v!==null)}}L=a}}if((a.subtreeFlags&2064)!==0&&i!==null)i.return=a,L=i;else e:for(;L!==null;){if(a=L,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:Ro(9,a,a.return)}var f=a.sibling;if(f!==null){f.return=a.return,L=f;break e}L=a.return}}var d=e.current;for(L=d;L!==null;){i=L;var p=i.child;if((i.subtreeFlags&2064)!==0&&p!==null)p.return=i,L=p;else e:for(i=d;L!==null;){if(l=L,(l.flags&2048)!==0)try{switch(l.tag){case 0:case 11:case 15:ji(9,l)}}catch(x){X(l,l.return,x)}if(l===i){L=null;break e}var y=l.sibling;if(y!==null){y.return=l.return,L=y;break e}L=l.return}}if(T=o,Dn(),zt&&typeof zt.onPostCommitFiberRoot=="function")try{zt.onPostCommitFiberRoot(Ni,e)}catch{}r=!0}return r}finally{j=n,lt.transition=t}}return!1}function am(e,t,n){t=Or(n,t),t=Rf(e,t,1),e=bn(e,t,1),t=Re(),e!==null&&(Jo(e,1,t),Be(e,t))}function X(e,t,n){if(e.tag===3)am(e,e,n);else for(;t!==null;){if(t.tag===3){am(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(xn===null||!xn.has(r))){e=Or(n,e),e=Mf(t,e,1),t=bn(t,e,1),e=Re(),t!==null&&(Jo(t,1,e),Be(t,e));break}}t=t.return}}function W0(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Re(),e.pingedLanes|=e.suspendedLanes&n,he===e&&(xe&n)===n&&(ce===4||ce===3&&(xe&130023424)===xe&&500>ne()-Uc?On(e,0):Ac|=n),Be(e,t)}function ep(e,t){t===0&&((e.mode&1)===0?t=1:(t=Aa,Aa<<=1,(Aa&130023424)===0&&(Aa=4194304)));var n=Re();e=Zt(e,t),e!==null&&(Jo(e,t,n),Be(e,n))}function H0(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ep(e,n)}function Z0(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(_(314))}r!==null&&r.delete(t),ep(e,n)}var tp;tp=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Oe.current)Ue=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Ue=!1,T0(e,t,n);Ue=(e.flags&131072)!==0}else Ue=!1,W&&(t.flags&1048576)!==0&&of(t,bi,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;ri(e,t),e=t.pendingProps;var o=Mr(t,Ee.current);Nr(t,n),o=Pc(null,t,r,e,o,n);var a=Nc();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,je(r)?(a=!0,yi(t)):a=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Sc(t),o.updater=Oi,t.stateNode=o,o._reactInternals=t,Fs(t,r,e,n),t=Vs(null,t,r,!0,a,n)):(t.tag=0,W&&a&&vc(t),ze(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(ri(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=K0(r),e=ht(r,e),o){case 0:t=Gs(null,t,r,e,n);break e;case 1:t=Qu(null,t,r,e,n);break e;case 11:t=Hu(null,t,r,e,n);break e;case 14:t=Zu(null,t,r,ht(r.type,e),n);break e}throw Error(_(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:ht(r,o),Gs(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:ht(r,o),Qu(e,t,r,o,n);case 3:e:{if(Of(t),e===null)throw Error(_(387));r=t.pendingProps,a=t.memoizedState,o=a.element,uf(e,t),ki(t,r,null,n);var i=t.memoizedState;if(r=i.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){o=Or(Error(_(423)),t),t=Ku(e,t,r,n,o);break e}else if(r!==o){o=Or(Error(_(424)),t),t=Ku(e,t,r,n,o);break e}else for(We=vn(t.stateNode.containerInfo.firstChild),He=t,W=!0,vt=null,n=cf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Tr(),r===o){t=Qt(e,t,n);break e}ze(e,t,r,n)}t=t.child}return t;case 5:return mf(t),e===null&&Os(t),r=t.type,o=t.pendingProps,a=e!==null?e.memoizedProps:null,i=o.children,Rs(r,o)?i=null:a!==null&&Rs(r,a)&&(t.flags|=32),Uf(e,t),ze(e,t,i,n),t.child;case 6:return e===null&&Os(t),null;case 13:return jf(e,t,n);case 4:return Ic(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ar(t,null,r,n):ze(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:ht(r,o),Hu(e,t,r,o,n);case 7:return ze(e,t,t.pendingProps,n),t.child;case 8:return ze(e,t,t.pendingProps.children,n),t.child;case 12:return ze(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,a=t.memoizedProps,i=o.value,q(xi,r._currentValue),r._currentValue=i,a!==null)if(wt(a.value,i)){if(a.children===o.children&&!Oe.current){t=Qt(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var l=a.dependencies;if(l!==null){i=a.child;for(var s=l.firstContext;s!==null;){if(s.context===r){if(a.tag===1){s=$t(-1,n&-n),s.tag=2;var c=a.updateQueue;if(c!==null){c=c.shared;var m=c.pending;m===null?s.next=s:(s.next=m.next,m.next=s),c.pending=s}}a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),js(a.return,n,t),l.lanes|=n;break}s=s.next}}else if(a.tag===10)i=a.type===t.type?null:a.child;else if(a.tag===18){if(i=a.return,i===null)throw Error(_(341));i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),js(i,n,t),i=a.sibling}else i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===t){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}ze(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Nr(t,n),o=st(o),r=r(o),t.flags|=1,ze(e,t,r,n),t.child;case 14:return r=t.type,o=ht(r,t.pendingProps),o=ht(r.type,o),Zu(e,t,r,o,n);case 15:return Tf(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:ht(r,o),ri(e,t),t.tag=1,je(r)?(e=!0,yi(t)):e=!1,Nr(t,n),zf(t,r,o),Fs(t,r,o,n),Vs(null,t,r,!0,e,n);case 19:return Bf(e,t,n);case 22:return Af(e,t,n)}throw Error(_(156,t.tag))};function np(e,t){return Lm(e,t)}function Q0(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function it(e,t,n,r){return new Q0(e,t,n,r)}function Fc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function K0(e){if(typeof e=="function")return Fc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ic)return 11;if(e===lc)return 14}return 2}function kn(e,t){var n=e.alternate;return n===null?(n=it(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function ii(e,t,n,r,o,a){var i=2;if(r=e,typeof e=="function")Fc(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case hr:return jn(n.children,o,a,t);case ac:i=8,o|=8;break;case us:return e=it(12,n,t,o|2),e.elementType=us,e.lanes=a,e;case ms:return e=it(13,n,t,o),e.elementType=ms,e.lanes=a,e;case fs:return e=it(19,n,t,o),e.elementType=fs,e.lanes=a,e;case um:return Fi(n,o,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case cm:i=10;break e;case dm:i=9;break e;case ic:i=11;break e;case lc:i=14;break e;case cn:i=16,r=null;break e}throw Error(_(130,e==null?e:typeof e,""))}return t=it(i,n,t,o),t.elementType=e,t.type=r,t.lanes=a,t}function jn(e,t,n,r){return e=it(7,e,r,t),e.lanes=n,e}function Fi(e,t,n,r){return e=it(22,e,r,t),e.elementType=um,e.lanes=n,e.stateNode={isHidden:!1},e}function ss(e,t,n){return e=it(6,e,null,t),e.lanes=n,e}function cs(e,t,n){return t=it(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Y0(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wl(0),this.expirationTimes=Wl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wl(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function qc(e,t,n,r,o,a,i,l,s){return e=new Y0(e,t,n,l,s),t===1?(t=1,a===!0&&(t|=8)):t=0,a=it(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Sc(a),e}function X0(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:gr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function rp(e){if(!e)return _n;e=e._reactInternals;e:{if(Wn(e)!==e||e.tag!==1)throw Error(_(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(je(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(_(171))}if(e.tag===1){var n=e.type;if(je(n))return nf(e,n,t)}return t}function op(e,t,n,r,o,a,i,l,s){return e=qc(n,r,!0,e,o,a,i,l,s),e.context=rp(null),n=e.current,r=Re(),o=wn(n),a=$t(r,o),a.callback=t??null,bn(n,a,o),e.current.lanes=o,Jo(e,o,r),Be(e,r),e}function qi(e,t,n,r){var o=t.current,a=Re(),i=wn(o);return n=rp(n),t.context===null?t.context=n:t.pendingContext=n,t=$t(a,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=bn(o,t,i),e!==null&&(xt(e,o,i,a),ei(e,o,i)),i}function Pi(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function im(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Gc(e,t){im(e,t),(e=e.alternate)&&im(e,t)}function J0(){return null}var ap=typeof reportError=="function"?reportError:function(e){console.error(e)};function Vc(e){this._internalRoot=e}Gi.prototype.render=Vc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(_(409));qi(e,t,null,null)};Gi.prototype.unmount=Vc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Vn(function(){qi(null,e,null,null)}),t[Ht]=null}};function Gi(e){this._internalRoot=e}Gi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Tm();e={blockedOn:null,target:e,priority:t};for(var n=0;n<un.length&&t!==0&&t<un[n].priority;n++);un.splice(n,0,e),n===0&&Um(e)}};function $c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Vi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function lm(){}function ev(e,t,n,r,o){if(o){if(typeof r=="function"){var a=r;r=function(){var c=Pi(i);a.call(c)}}var i=op(t,r,e,0,null,!1,!1,"",lm);return e._reactRootContainer=i,e[Ht]=i.current,Vo(e.nodeType===8?e.parentNode:e),Vn(),i}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var l=r;r=function(){var c=Pi(s);l.call(c)}}var s=qc(e,0,!1,null,null,!1,!1,"",lm);return e._reactRootContainer=s,e[Ht]=s.current,Vo(e.nodeType===8?e.parentNode:e),Vn(function(){qi(t,s,n,r)}),s}function $i(e,t,n,r,o){var a=n._reactRootContainer;if(a){var i=a;if(typeof o=="function"){var l=o;o=function(){var s=Pi(i);l.call(s)}}qi(t,i,e,o)}else i=ev(n,t,e,o,r);return Pi(i)}Rm=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=So(t.pendingLanes);n!==0&&(dc(t,n|1),Be(t,ne()),(T&6)===0&&(jr=ne()+500,Dn()))}break;case 13:Vn(function(){var r=Zt(e,1);if(r!==null){var o=Re();xt(r,e,1,o)}}),Gc(e,1)}};uc=function(e){if(e.tag===13){var t=Zt(e,134217728);if(t!==null){var n=Re();xt(t,e,134217728,n)}Gc(e,134217728)}};Mm=function(e){if(e.tag===13){var t=wn(e),n=Zt(e,t);if(n!==null){var r=Re();xt(n,e,t,r)}Gc(e,t)}};Tm=function(){return j};Am=function(e,t){var n=j;try{return j=e,t()}finally{j=n}};Cs=function(e,t,n){switch(t){case"input":if(hs(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=Ti(r);if(!o)throw Error(_(90));fm(r),hs(r,o)}}}break;case"textarea":gm(e,n);break;case"select":t=n.value,t!=null&&Dr(e,!!n.multiple,t,!1)}};km=Oc;Cm=Vn;var tv={usingClientEntryPoint:!1,Events:[ta,xr,Ti,xm,wm,Oc]},wo={findFiberByHostInstance:Tn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},nv={bundleType:wo.bundleType,version:wo.version,rendererPackageName:wo.rendererPackageName,rendererConfig:wo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Kt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Im(e),e===null?null:e.stateNode},findFiberByHostInstance:wo.findFiberByHostInstance||J0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ko=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ko.isDisabled&&ko.supportsFiber))try{Ni=ko.inject(nv),zt=ko}catch{}var ko;Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=tv;Ke.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$c(t))throw Error(_(200));return X0(e,t,null,n)};Ke.createRoot=function(e,t){if(!$c(e))throw Error(_(299));var n=!1,r="",o=ap;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=qc(e,1,!1,null,null,n,!1,r,o),e[Ht]=t.current,Vo(e.nodeType===8?e.parentNode:e),new Vc(t)};Ke.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(_(188)):(e=Object.keys(e).join(","),Error(_(268,e)));return e=Im(t),e=e===null?null:e.stateNode,e};Ke.flushSync=function(e){return Vn(e)};Ke.hydrate=function(e,t,n){if(!Vi(t))throw Error(_(200));return $i(null,e,t,!0,n)};Ke.hydrateRoot=function(e,t,n){if(!$c(e))throw Error(_(405));var r=n!=null&&n.hydratedSources||null,o=!1,a="",i=ap;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=op(t,null,e,1,n??null,o,!1,a,i),e[Ht]=t.current,Vo(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new Gi(t)};Ke.render=function(e,t,n){if(!Vi(t))throw Error(_(200));return $i(null,e,t,!1,n)};Ke.unmountComponentAtNode=function(e){if(!Vi(e))throw Error(_(40));return e._reactRootContainer?(Vn(function(){$i(null,null,e,!1,function(){e._reactRootContainer=null,e[Ht]=null})}),!0):!1};Ke.unstable_batchedUpdates=Oc;Ke.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Vi(n))throw Error(_(200));if(e==null||e._reactInternals===void 0)throw Error(_(38));return $i(e,t,n,!1,r)};Ke.version="18.3.1-next-f1338f8080-20240426"});var Wc=Bt((px,sp)=>{"use strict";function lp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(lp)}catch(e){console.error(e)}}lp(),sp.exports=ip()});var dp=Bt(Hc=>{"use strict";var cp=Wc();Hc.createRoot=cp.createRoot,Hc.hydrateRoot=cp.hydrateRoot;var gx});var Dg=Bt(ul=>{"use strict";var pb=te(),gb=Symbol.for("react.element"),hb=Symbol.for("react.fragment"),yb=Object.prototype.hasOwnProperty,vb=pb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,bb={key:!0,ref:!0,__self:!0,__source:!0};function Ig(e,t,n){var r,o={},a=null,i=null;n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)yb.call(t,r)&&!bb.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:gb,type:e,key:a,ref:i,props:o,_owner:vb.current}}ul.Fragment=hb;ul.jsx=Ig;ul.jsxs=Ig});var R=Bt((iw,Lg)=>{"use strict";Lg.exports=Dg()});var Ch=P(dp(),1);var ut=P(te(),1);var b=P(te()),Xn=P(Wc());var re=P(te());function mp(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return(0,re.useMemo)(()=>r=>{t.forEach(o=>o(r))},t)}var ra=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function Hn(e){let t=Object.prototype.toString.call(e);return t==="[object Window]"||t==="[object global]"}function Wi(e){return"nodeType"in e}function Pe(e){var t,n;return e?Hn(e)?e:Wi(e)&&(t=(n=e.ownerDocument)==null?void 0:n.defaultView)!=null?t:window:window}function Hi(e){let{Document:t}=Pe(e);return e instanceof t}function qr(e){return Hn(e)?!1:e instanceof Pe(e).HTMLElement}function Qc(e){return e instanceof Pe(e).SVGElement}function Zn(e){return e?Hn(e)?e.document:Wi(e)?Hi(e)?e:qr(e)||Qc(e)?e.ownerDocument:document:document:document}var Xe=ra?re.useLayoutEffect:re.useEffect;function oa(e){let t=(0,re.useRef)(e);return Xe(()=>{t.current=e}),(0,re.useCallback)(function(){for(var n=arguments.length,r=new Array(n),o=0;o<n;o++)r[o]=arguments[o];return t.current==null?void 0:t.current(...r)},[])}function fp(){let e=(0,re.useRef)(null),t=(0,re.useCallback)((r,o)=>{e.current=setInterval(r,o)},[]),n=(0,re.useCallback)(()=>{e.current!==null&&(clearInterval(e.current),e.current=null)},[]);return[t,n]}function Gr(e,t){t===void 0&&(t=[e]);let n=(0,re.useRef)(e);return Xe(()=>{n.current!==e&&(n.current=e)},t),n}function Vr(e,t){let n=(0,re.useRef)();return(0,re.useMemo)(()=>{let r=e(n.current);return n.current=r,r},[...t])}function aa(e){let t=oa(e),n=(0,re.useRef)(null),r=(0,re.useCallback)(o=>{o!==n.current&&t?.(o,n.current),n.current=o},[]);return[n,r]}function ia(e){let t=(0,re.useRef)();return(0,re.useEffect)(()=>{t.current=e},[e]),t.current}var Zc={};function Qn(e,t){return(0,re.useMemo)(()=>{if(t)return t;let n=Zc[e]==null?0:Zc[e]+1;return Zc[e]=n,e+"-"+n},[e,t])}function pp(e){return function(t){for(var n=arguments.length,r=new Array(n>1?n-1:0),o=1;o<n;o++)r[o-1]=arguments[o];return r.reduce((a,i)=>{let l=Object.entries(i);for(let[s,c]of l){let m=a[s];m!=null&&(a[s]=m+e*c)}return a},{...t})}}var Kn=pp(1),$r=pp(-1);function rv(e){return"clientX"in e&&"clientY"in e}function Wr(e){if(!e)return!1;let{KeyboardEvent:t}=Pe(e.target);return t&&e instanceof t}function ov(e){if(!e)return!1;let{TouchEvent:t}=Pe(e.target);return t&&e instanceof t}function la(e){if(ov(e)){if(e.touches&&e.touches.length){let{clientX:t,clientY:n}=e.touches[0];return{x:t,y:n}}else if(e.changedTouches&&e.changedTouches.length){let{clientX:t,clientY:n}=e.changedTouches[0];return{x:t,y:n}}}return rv(e)?{x:e.clientX,y:e.clientY}:null}var Ye=Object.freeze({Translate:{toString(e){if(!e)return;let{x:t,y:n}=e;return"translate3d("+(t?Math.round(t):0)+"px, "+(n?Math.round(n):0)+"px, 0)"}},Scale:{toString(e){if(!e)return;let{scaleX:t,scaleY:n}=e;return"scaleX("+t+") scaleY("+n+")"}},Transform:{toString(e){if(e)return[Ye.Translate.toString(e),Ye.Scale.toString(e)].join(" ")}},Transition:{toString(e){let{property:t,duration:n,easing:r}=e;return t+" "+n+"ms "+r}}}),up="a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";function gp(e){return e.matches(up)?e:e.querySelector(up)}var Yn=P(te()),av={display:"none"};function hp(e){let{id:t,value:n}=e;return Yn.default.createElement("div",{id:t,style:av},n)}function yp(e){let{id:t,announcement:n,ariaLiveType:r="assertive"}=e,o={position:"fixed",top:0,left:0,width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0 0 0 0)",clipPath:"inset(100%)",whiteSpace:"nowrap"};return Yn.default.createElement("div",{id:t,style:o,role:"status","aria-live":r,"aria-atomic":!0},n)}function vp(){let[e,t]=(0,Yn.useState)("");return{announce:(0,Yn.useCallback)(r=>{r!=null&&t(r)},[]),announcement:e}}var Pp=(0,b.createContext)(null);function rd(e){let t=(0,b.useContext)(Pp);(0,b.useEffect)(()=>{if(!t)throw new Error("useDndMonitor must be used within a children of <DndContext>");return t(e)},[e,t])}function iv(){let[e]=(0,b.useState)(()=>new Set),t=(0,b.useCallback)(r=>(e.add(r),()=>e.delete(r)),[e]);return[(0,b.useCallback)(r=>{let{type:o,event:a}=r;e.forEach(i=>{var l;return(l=i[o])==null?void 0:l.call(i,a)})},[e]),t]}var lv={draggable:`
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `},sv={onDragStart(e){let{active:t}=e;return"Picked up draggable item "+t.id+"."},onDragOver(e){let{active:t,over:n}=e;return n?"Draggable item "+t.id+" was moved over droppable area "+n.id+".":"Draggable item "+t.id+" is no longer over a droppable area."},onDragEnd(e){let{active:t,over:n}=e;return n?"Draggable item "+t.id+" was dropped over droppable area "+n.id:"Draggable item "+t.id+" was dropped."},onDragCancel(e){let{active:t}=e;return"Dragging was cancelled. Draggable item "+t.id+" was dropped."}};function cv(e){let{announcements:t=sv,container:n,hiddenTextDescribedById:r,screenReaderInstructions:o=lv}=e,{announce:a,announcement:i}=vp(),l=Qn("DndLiveRegion"),[s,c]=(0,b.useState)(!1);if((0,b.useEffect)(()=>{c(!0)},[]),rd((0,b.useMemo)(()=>({onDragStart(u){let{active:g}=u;a(t.onDragStart({active:g}))},onDragMove(u){let{active:g,over:h}=u;t.onDragMove&&a(t.onDragMove({active:g,over:h}))},onDragOver(u){let{active:g,over:h}=u;a(t.onDragOver({active:g,over:h}))},onDragEnd(u){let{active:g,over:h}=u;a(t.onDragEnd({active:g,over:h}))},onDragCancel(u){let{active:g,over:h}=u;a(t.onDragCancel({active:g,over:h}))}}),[a,t])),!s)return null;let m=b.default.createElement(b.default.Fragment,null,b.default.createElement(hp,{id:r,value:o.draggable}),b.default.createElement(yp,{id:l,announcement:i}));return n?(0,Xn.createPortal)(m,n):m}var de;(function(e){e.DragStart="dragStart",e.DragMove="dragMove",e.DragEnd="dragEnd",e.DragCancel="dragCancel",e.DragOver="dragOver",e.RegisterDroppable="registerDroppable",e.SetDroppableDisabled="setDroppableDisabled",e.UnregisterDroppable="unregisterDroppable"})(de||(de={}));function Qi(){}function Yi(e,t){return(0,b.useMemo)(()=>({sensor:e,options:t??{}}),[e,t])}function Np(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return(0,b.useMemo)(()=>[...t].filter(r=>r!=null),[...t])}var kt=Object.freeze({x:0,y:0});function dv(e,t){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function uv(e,t){let n=la(e);if(!n)return"0 0";let r={x:(n.x-t.left)/t.width*100,y:(n.y-t.top)/t.height*100};return r.x+"% "+r.y+"%"}function mv(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return n-r}function fv(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return r-n}function pv(e){let{left:t,top:n,height:r,width:o}=e;return[{x:t,y:n},{x:t+o,y:n},{x:t,y:n+r},{x:t+o,y:n+r}]}function zp(e,t){if(!e||e.length===0)return null;let[n]=e;return t?n[t]:n}function gv(e,t){let n=Math.max(t.top,e.top),r=Math.max(t.left,e.left),o=Math.min(t.left+t.width,e.left+e.width),a=Math.min(t.top+t.height,e.top+e.height),i=o-r,l=a-n;if(r<o&&n<a){let s=t.width*t.height,c=e.width*e.height,m=i*l,u=m/(s+c-m);return Number(u.toFixed(4))}return 0}var hv=e=>{let{collisionRect:t,droppableRects:n,droppableContainers:r}=e,o=[];for(let a of r){let{id:i}=a,l=n.get(i);if(l){let s=gv(l,t);s>0&&o.push({id:i,data:{droppableContainer:a,value:s}})}}return o.sort(fv)};function yv(e,t){let{top:n,left:r,bottom:o,right:a}=t;return n<=e.y&&e.y<=o&&r<=e.x&&e.x<=a}var Rp=e=>{let{droppableContainers:t,droppableRects:n,pointerCoordinates:r}=e;if(!r)return[];let o=[];for(let a of t){let{id:i}=a,l=n.get(i);if(l&&yv(r,l)){let c=pv(l).reduce((u,g)=>u+dv(r,g),0),m=Number((c/4).toFixed(4));o.push({id:i,data:{droppableContainer:a,value:m}})}}return o.sort(mv)};function vv(e,t,n){return{...e,scaleX:t&&n?t.width/n.width:1,scaleY:t&&n?t.height/n.height:1}}function Mp(e,t){return e&&t?{x:e.left-t.left,y:e.top-t.top}:kt}function bv(e){return function(n){for(var r=arguments.length,o=new Array(r>1?r-1:0),a=1;a<r;a++)o[a-1]=arguments[a];return o.reduce((i,l)=>({...i,top:i.top+e*l.y,bottom:i.bottom+e*l.y,left:i.left+e*l.x,right:i.right+e*l.x}),{...n})}}var xv=bv(1);function Tp(e){if(e.startsWith("matrix3d(")){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}else if(e.startsWith("matrix(")){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}function wv(e,t,n){let r=Tp(t);if(!r)return e;let{scaleX:o,scaleY:a,x:i,y:l}=r,s=e.left-i-(1-o)*parseFloat(n),c=e.top-l-(1-a)*parseFloat(n.slice(n.indexOf(" ")+1)),m=o?e.width/o:e.width,u=a?e.height/a:e.height;return{width:m,height:u,top:c,right:s+m,bottom:c+u,left:s}}var kv={ignoreTransform:!1};function nr(e,t){t===void 0&&(t=kv);let n=e.getBoundingClientRect();if(t.ignoreTransform){let{transform:c,transformOrigin:m}=Pe(e).getComputedStyle(e);c&&(n=wv(n,c,m))}let{top:r,left:o,width:a,height:i,bottom:l,right:s}=n;return{top:r,left:o,width:a,height:i,bottom:l,right:s}}function bp(e){return nr(e,{ignoreTransform:!0})}function Cv(e){let t=e.innerWidth,n=e.innerHeight;return{top:0,left:0,right:t,bottom:n,width:t,height:n}}function _v(e,t){return t===void 0&&(t=Pe(e).getComputedStyle(e)),t.position==="fixed"}function Sv(e,t){t===void 0&&(t=Pe(e).getComputedStyle(e));let n=/(auto|scroll|overlay)/;return["overflow","overflowX","overflowY"].some(o=>{let a=t[o];return typeof a=="string"?n.test(a):!1})}function Xi(e,t){let n=[];function r(o){if(t!=null&&n.length>=t||!o)return n;if(Hi(o)&&o.scrollingElement!=null&&!n.includes(o.scrollingElement))return n.push(o.scrollingElement),n;if(!qr(o)||Qc(o)||n.includes(o))return n;let a=Pe(e).getComputedStyle(o);return o!==e&&Sv(o,a)&&n.push(o),_v(o,a)?n:r(o.parentNode)}return e?r(e):n}function Ap(e){let[t]=Xi(e,1);return t??null}function Kc(e){return!ra||!e?null:Hn(e)?e:Wi(e)?Hi(e)||e===Zn(e).scrollingElement?window:qr(e)?e:null:null}function Up(e){return Hn(e)?e.scrollX:e.scrollLeft}function Op(e){return Hn(e)?e.scrollY:e.scrollTop}function Jc(e){return{x:Up(e),y:Op(e)}}var ye;(function(e){e[e.Forward=1]="Forward",e[e.Backward=-1]="Backward"})(ye||(ye={}));function jp(e){return!ra||!e?!1:e===document.scrollingElement}function Bp(e){let t={x:0,y:0},n=jp(e)?{height:window.innerHeight,width:window.innerWidth}:{height:e.clientHeight,width:e.clientWidth},r={x:e.scrollWidth-n.width,y:e.scrollHeight-n.height},o=e.scrollTop<=t.y,a=e.scrollLeft<=t.x,i=e.scrollTop>=r.y,l=e.scrollLeft>=r.x;return{isTop:o,isLeft:a,isBottom:i,isRight:l,maxScroll:r,minScroll:t}}var Iv={x:.2,y:.2};function Dv(e,t,n,r,o){let{top:a,left:i,right:l,bottom:s}=n;r===void 0&&(r=10),o===void 0&&(o=Iv);let{isTop:c,isBottom:m,isLeft:u,isRight:g}=Bp(e),h={x:0,y:0},w={x:0,y:0},v={height:t.height*o.y,width:t.width*o.x};return!c&&a<=t.top+v.height?(h.y=ye.Backward,w.y=r*Math.abs((t.top+v.height-a)/v.height)):!m&&s>=t.bottom-v.height&&(h.y=ye.Forward,w.y=r*Math.abs((t.bottom-v.height-s)/v.height)),!g&&l>=t.right-v.width?(h.x=ye.Forward,w.x=r*Math.abs((t.right-v.width-l)/v.width)):!u&&i<=t.left+v.width&&(h.x=ye.Backward,w.x=r*Math.abs((t.left+v.width-i)/v.width)),{direction:h,speed:w}}function Lv(e){if(e===document.scrollingElement){let{innerWidth:a,innerHeight:i}=window;return{top:0,left:0,right:a,bottom:i,width:a,height:i}}let{top:t,left:n,right:r,bottom:o}=e.getBoundingClientRect();return{top:t,left:n,right:r,bottom:o,width:e.clientWidth,height:e.clientHeight}}function Fp(e){return e.reduce((t,n)=>Kn(t,Jc(n)),kt)}function Ev(e){return e.reduce((t,n)=>t+Up(n),0)}function Pv(e){return e.reduce((t,n)=>t+Op(n),0)}function qp(e,t){if(t===void 0&&(t=nr),!e)return;let{top:n,left:r,bottom:o,right:a}=t(e);Ap(e)&&(o<=0||a<=0||n>=window.innerHeight||r>=window.innerWidth)&&e.scrollIntoView({block:"center",inline:"center"})}var Nv=[["x",["left","right"],Ev],["y",["top","bottom"],Pv]],ca=class{constructor(t,n){this.rect=void 0,this.width=void 0,this.height=void 0,this.top=void 0,this.bottom=void 0,this.right=void 0,this.left=void 0;let r=Xi(n),o=Fp(r);this.rect={...t},this.width=t.width,this.height=t.height;for(let[a,i,l]of Nv)for(let s of i)Object.defineProperty(this,s,{get:()=>{let c=l(r),m=o[a]-c;return this.rect[s]+m},enumerable:!0});Object.defineProperty(this,"rect",{enumerable:!1})}},Jn=class{constructor(t){this.target=void 0,this.listeners=[],this.removeAll=()=>{this.listeners.forEach(n=>{var r;return(r=this.target)==null?void 0:r.removeEventListener(...n)})},this.target=t}add(t,n,r){var o;(o=this.target)==null||o.addEventListener(t,n,r),this.listeners.push([t,n,r])}};function zv(e){let{EventTarget:t}=Pe(e);return e instanceof t?e:Zn(e)}function Yc(e,t){let n=Math.abs(e.x),r=Math.abs(e.y);return typeof t=="number"?Math.sqrt(n**2+r**2)>t:"x"in t&&"y"in t?n>t.x&&r>t.y:"x"in t?n>t.x:"y"in t?r>t.y:!1}var dt;(function(e){e.Click="click",e.DragStart="dragstart",e.Keydown="keydown",e.ContextMenu="contextmenu",e.Resize="resize",e.SelectionChange="selectionchange",e.VisibilityChange="visibilitychange"})(dt||(dt={}));function xp(e){e.preventDefault()}function Rv(e){e.stopPropagation()}var O;(function(e){e.Space="Space",e.Down="ArrowDown",e.Right="ArrowRight",e.Left="ArrowLeft",e.Up="ArrowUp",e.Esc="Escape",e.Enter="Enter",e.Tab="Tab"})(O||(O={}));var Gp={start:[O.Space,O.Enter],cancel:[O.Esc],end:[O.Space,O.Enter,O.Tab]},Mv=(e,t)=>{let{currentCoordinates:n}=t;switch(e.code){case O.Right:return{...n,x:n.x+25};case O.Left:return{...n,x:n.x-25};case O.Down:return{...n,y:n.y+25};case O.Up:return{...n,y:n.y-25}}},Hr=class{constructor(t){this.props=void 0,this.autoScrollEnabled=!1,this.referenceCoordinates=void 0,this.listeners=void 0,this.windowListeners=void 0,this.props=t;let{event:{target:n}}=t;this.props=t,this.listeners=new Jn(Zn(n)),this.windowListeners=new Jn(Pe(n)),this.handleKeyDown=this.handleKeyDown.bind(this),this.handleCancel=this.handleCancel.bind(this),this.attach()}attach(){this.handleStart(),this.windowListeners.add(dt.Resize,this.handleCancel),this.windowListeners.add(dt.VisibilityChange,this.handleCancel),setTimeout(()=>this.listeners.add(dt.Keydown,this.handleKeyDown))}handleStart(){let{activeNode:t,onStart:n}=this.props,r=t.node.current;r&&qp(r),n(kt)}handleKeyDown(t){if(Wr(t)){let{active:n,context:r,options:o}=this.props,{keyboardCodes:a=Gp,coordinateGetter:i=Mv,scrollBehavior:l="smooth"}=o,{code:s}=t;if(a.end.includes(s)){this.handleEnd(t);return}if(a.cancel.includes(s)){this.handleCancel(t);return}let{collisionRect:c}=r.current,m=c?{x:c.left,y:c.top}:kt;this.referenceCoordinates||(this.referenceCoordinates=m);let u=i(t,{active:n,context:r.current,currentCoordinates:m});if(u){let g=$r(u,m),h={x:0,y:0},{scrollableAncestors:w}=r.current;for(let v of w){let I=t.code,{isTop:f,isRight:d,isLeft:p,isBottom:y,maxScroll:x,minScroll:C}=Bp(v),k=Lv(v),S={x:Math.min(I===O.Right?k.right-k.width/2:k.right,Math.max(I===O.Right?k.left:k.left+k.width/2,u.x)),y:Math.min(I===O.Down?k.bottom-k.height/2:k.bottom,Math.max(I===O.Down?k.top:k.top+k.height/2,u.y))},E=I===O.Right&&!d||I===O.Left&&!p,D=I===O.Down&&!y||I===O.Up&&!f;if(E&&S.x!==u.x){let N=v.scrollLeft+g.x,me=I===O.Right&&N<=x.x||I===O.Left&&N>=C.x;if(me&&!g.y){v.scrollTo({left:N,behavior:l});return}me?h.x=v.scrollLeft-N:h.x=I===O.Right?v.scrollLeft-x.x:v.scrollLeft-C.x,h.x&&v.scrollBy({left:-h.x,behavior:l});break}else if(D&&S.y!==u.y){let N=v.scrollTop+g.y,me=I===O.Down&&N<=x.y||I===O.Up&&N>=C.y;if(me&&!g.x){v.scrollTo({top:N,behavior:l});return}me?h.y=v.scrollTop-N:h.y=I===O.Down?v.scrollTop-x.y:v.scrollTop-C.y,h.y&&v.scrollBy({top:-h.y,behavior:l});break}}this.handleMove(t,Kn($r(u,this.referenceCoordinates),h))}}}handleMove(t,n){let{onMove:r}=this.props;t.preventDefault(),r(n)}handleEnd(t){let{onEnd:n}=this.props;t.preventDefault(),this.detach(),n()}handleCancel(t){let{onCancel:n}=this.props;t.preventDefault(),this.detach(),n()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll()}};Hr.activators=[{eventName:"onKeyDown",handler:(e,t,n)=>{let{keyboardCodes:r=Gp,onActivation:o}=t,{active:a}=n,{code:i}=e.nativeEvent;if(r.start.includes(i)){let l=a.activatorNode.current;return l&&e.target!==l?!1:(e.preventDefault(),o?.({event:e.nativeEvent}),!0)}return!1}}];function wp(e){return!!(e&&"distance"in e)}function kp(e){return!!(e&&"delay"in e)}var da=class{constructor(t,n,r){var o;r===void 0&&(r=zv(t.event.target)),this.props=void 0,this.events=void 0,this.autoScrollEnabled=!0,this.document=void 0,this.activated=!1,this.initialCoordinates=void 0,this.timeoutId=null,this.listeners=void 0,this.documentListeners=void 0,this.windowListeners=void 0,this.props=t,this.events=n;let{event:a}=t,{target:i}=a;this.props=t,this.events=n,this.document=Zn(i),this.documentListeners=new Jn(this.document),this.listeners=new Jn(r),this.windowListeners=new Jn(Pe(i)),this.initialCoordinates=(o=la(a))!=null?o:kt,this.handleStart=this.handleStart.bind(this),this.handleMove=this.handleMove.bind(this),this.handleEnd=this.handleEnd.bind(this),this.handleCancel=this.handleCancel.bind(this),this.handleKeydown=this.handleKeydown.bind(this),this.removeTextSelection=this.removeTextSelection.bind(this),this.attach()}attach(){let{events:t,props:{options:{activationConstraint:n,bypassActivationConstraint:r}}}=this;if(this.listeners.add(t.move.name,this.handleMove,{passive:!1}),this.listeners.add(t.end.name,this.handleEnd),t.cancel&&this.listeners.add(t.cancel.name,this.handleCancel),this.windowListeners.add(dt.Resize,this.handleCancel),this.windowListeners.add(dt.DragStart,xp),this.windowListeners.add(dt.VisibilityChange,this.handleCancel),this.windowListeners.add(dt.ContextMenu,xp),this.documentListeners.add(dt.Keydown,this.handleKeydown),n){if(r!=null&&r({event:this.props.event,activeNode:this.props.activeNode,options:this.props.options}))return this.handleStart();if(kp(n)){this.timeoutId=setTimeout(this.handleStart,n.delay),this.handlePending(n);return}if(wp(n)){this.handlePending(n);return}}this.handleStart()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll(),setTimeout(this.documentListeners.removeAll,50),this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null)}handlePending(t,n){let{active:r,onPending:o}=this.props;o(r,t,this.initialCoordinates,n)}handleStart(){let{initialCoordinates:t}=this,{onStart:n}=this.props;t&&(this.activated=!0,this.documentListeners.add(dt.Click,Rv,{capture:!0}),this.removeTextSelection(),this.documentListeners.add(dt.SelectionChange,this.removeTextSelection),n(t))}handleMove(t){var n;let{activated:r,initialCoordinates:o,props:a}=this,{onMove:i,options:{activationConstraint:l}}=a;if(!o)return;let s=(n=la(t))!=null?n:kt,c=$r(o,s);if(!r&&l){if(wp(l)){if(l.tolerance!=null&&Yc(c,l.tolerance))return this.handleCancel();if(Yc(c,l.distance))return this.handleStart()}if(kp(l)&&Yc(c,l.tolerance))return this.handleCancel();this.handlePending(l,c);return}t.cancelable&&t.preventDefault(),i(s)}handleEnd(){let{onAbort:t,onEnd:n}=this.props;this.detach(),this.activated||t(this.props.active),n()}handleCancel(){let{onAbort:t,onCancel:n}=this.props;this.detach(),this.activated||t(this.props.active),n()}handleKeydown(t){t.code===O.Esc&&this.handleCancel()}removeTextSelection(){var t;(t=this.document.getSelection())==null||t.removeAllRanges()}},Tv={cancel:{name:"pointercancel"},move:{name:"pointermove"},end:{name:"pointerup"}},tr=class extends da{constructor(t){let{event:n}=t,r=Zn(n.target);super(t,Tv,r)}};tr.activators=[{eventName:"onPointerDown",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return!n.isPrimary||n.button!==0?!1:(r?.({event:n}),!0)}}];var Av={move:{name:"mousemove"},end:{name:"mouseup"}},ed;(function(e){e[e.RightClick=2]="RightClick"})(ed||(ed={}));var td=class extends da{constructor(t){super(t,Av,Zn(t.event.target))}};td.activators=[{eventName:"onMouseDown",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return n.button===ed.RightClick?!1:(r?.({event:n}),!0)}}];var Xc={cancel:{name:"touchcancel"},move:{name:"touchmove"},end:{name:"touchend"}},Zr=class extends da{constructor(t){super(t,Xc)}static setup(){return window.addEventListener(Xc.move.name,t,{capture:!1,passive:!1}),function(){window.removeEventListener(Xc.move.name,t)};function t(){}}};Zr.activators=[{eventName:"onTouchStart",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t,{touches:o}=n;return o.length>1?!1:(r?.({event:n}),!0)}}];var sa;(function(e){e[e.Pointer=0]="Pointer",e[e.DraggableRect=1]="DraggableRect"})(sa||(sa={}));var Ki;(function(e){e[e.TreeOrder=0]="TreeOrder",e[e.ReversedTreeOrder=1]="ReversedTreeOrder"})(Ki||(Ki={}));function Uv(e){let{acceleration:t,activator:n=sa.Pointer,canScroll:r,draggingRect:o,enabled:a,interval:i=5,order:l=Ki.TreeOrder,pointerCoordinates:s,scrollableAncestors:c,scrollableAncestorRects:m,delta:u,threshold:g}=e,h=jv({delta:u,disabled:!a}),[w,v]=fp(),I=(0,b.useRef)({x:0,y:0}),f=(0,b.useRef)({x:0,y:0}),d=(0,b.useMemo)(()=>{switch(n){case sa.Pointer:return s?{top:s.y,bottom:s.y,left:s.x,right:s.x}:null;case sa.DraggableRect:return o}},[n,o,s]),p=(0,b.useRef)(null),y=(0,b.useCallback)(()=>{let C=p.current;if(!C)return;let k=I.current.x*f.current.x,S=I.current.y*f.current.y;C.scrollBy(k,S)},[]),x=(0,b.useMemo)(()=>l===Ki.TreeOrder?[...c].reverse():c,[l,c]);(0,b.useEffect)(()=>{if(!a||!c.length||!d){v();return}for(let C of x){if(r?.(C)===!1)continue;let k=c.indexOf(C),S=m[k];if(!S)continue;let{direction:E,speed:D}=Dv(C,S,d,t,g);for(let N of["x","y"])h[N][E[N]]||(D[N]=0,E[N]=0);if(D.x>0||D.y>0){v(),p.current=C,w(y,i),I.current=D,f.current=E;return}}I.current={x:0,y:0},f.current={x:0,y:0},v()},[t,y,r,v,a,i,JSON.stringify(d),JSON.stringify(h),w,c,x,m,JSON.stringify(g)])}var Ov={x:{[ye.Backward]:!1,[ye.Forward]:!1},y:{[ye.Backward]:!1,[ye.Forward]:!1}};function jv(e){let{delta:t,disabled:n}=e,r=ia(t);return Vr(o=>{if(n||!r||!o)return Ov;let a={x:Math.sign(t.x-r.x),y:Math.sign(t.y-r.y)};return{x:{[ye.Backward]:o.x[ye.Backward]||a.x===-1,[ye.Forward]:o.x[ye.Forward]||a.x===1},y:{[ye.Backward]:o.y[ye.Backward]||a.y===-1,[ye.Forward]:o.y[ye.Forward]||a.y===1}}},[n,t,r])}function Bv(e,t){let n=t!=null?e.get(t):void 0,r=n?n.node.current:null;return Vr(o=>{var a;return t==null?null:(a=r??o)!=null?a:null},[r,t])}function Fv(e,t){return(0,b.useMemo)(()=>e.reduce((n,r)=>{let{sensor:o}=r,a=o.activators.map(i=>({eventName:i.eventName,handler:t(i.handler,r)}));return[...n,...a]},[]),[e,t])}var ua;(function(e){e[e.Always=0]="Always",e[e.BeforeDragging=1]="BeforeDragging",e[e.WhileDragging=2]="WhileDragging"})(ua||(ua={}));var nd;(function(e){e.Optimized="optimized"})(nd||(nd={}));var Cp=new Map;function qv(e,t){let{dragging:n,dependencies:r,config:o}=t,[a,i]=(0,b.useState)(null),{frequency:l,measure:s,strategy:c}=o,m=(0,b.useRef)(e),u=I(),g=Gr(u),h=(0,b.useCallback)(function(f){f===void 0&&(f=[]),!g.current&&i(d=>d===null?f:d.concat(f.filter(p=>!d.includes(p))))},[g]),w=(0,b.useRef)(null),v=Vr(f=>{if(u&&!n)return Cp;if(!f||f===Cp||m.current!==e||a!=null){let d=new Map;for(let p of e){if(!p)continue;if(a&&a.length>0&&!a.includes(p.id)&&p.rect.current){d.set(p.id,p.rect.current);continue}let y=p.node.current,x=y?new ca(s(y),y):null;p.rect.current=x,x&&d.set(p.id,x)}return d}return f},[e,a,n,u,s]);return(0,b.useEffect)(()=>{m.current=e},[e]),(0,b.useEffect)(()=>{u||h()},[n,u]),(0,b.useEffect)(()=>{a&&a.length>0&&i(null)},[JSON.stringify(a)]),(0,b.useEffect)(()=>{u||typeof l!="number"||w.current!==null||(w.current=setTimeout(()=>{h(),w.current=null},l))},[l,u,h,...r]),{droppableRects:v,measureDroppableContainers:h,measuringScheduled:a!=null};function I(){switch(c){case ua.Always:return!1;case ua.BeforeDragging:return n;default:return!n}}}function od(e,t){return Vr(n=>e?n||(typeof t=="function"?t(e):e):null,[t,e])}function Gv(e,t){return od(e,t)}function Vv(e){let{callback:t,disabled:n}=e,r=oa(t),o=(0,b.useMemo)(()=>{if(n||typeof window>"u"||typeof window.MutationObserver>"u")return;let{MutationObserver:a}=window;return new a(r)},[r,n]);return(0,b.useEffect)(()=>()=>o?.disconnect(),[o]),o}function Ji(e){let{callback:t,disabled:n}=e,r=oa(t),o=(0,b.useMemo)(()=>{if(n||typeof window>"u"||typeof window.ResizeObserver>"u")return;let{ResizeObserver:a}=window;return new a(r)},[n]);return(0,b.useEffect)(()=>()=>o?.disconnect(),[o]),o}function $v(e){return new ca(nr(e),e)}function _p(e,t,n){t===void 0&&(t=$v);let[r,o]=(0,b.useState)(null);function a(){o(s=>{if(!e)return null;if(e.isConnected===!1){var c;return(c=s??n)!=null?c:null}let m=t(e);return JSON.stringify(s)===JSON.stringify(m)?s:m})}let i=Vv({callback(s){if(e)for(let c of s){let{type:m,target:u}=c;if(m==="childList"&&u instanceof HTMLElement&&u.contains(e)){a();break}}}}),l=Ji({callback:a});return Xe(()=>{a(),e?(l?.observe(e),i?.observe(document.body,{childList:!0,subtree:!0})):(l?.disconnect(),i?.disconnect())},[e]),r}function Wv(e){let t=od(e);return Mp(e,t)}var Sp=[];function Hv(e){let t=(0,b.useRef)(e),n=Vr(r=>e?r&&r!==Sp&&e&&t.current&&e.parentNode===t.current.parentNode?r:Xi(e):Sp,[e]);return(0,b.useEffect)(()=>{t.current=e},[e]),n}function Zv(e){let[t,n]=(0,b.useState)(null),r=(0,b.useRef)(e),o=(0,b.useCallback)(a=>{let i=Kc(a.target);i&&n(l=>l?(l.set(i,Jc(i)),new Map(l)):null)},[]);return(0,b.useEffect)(()=>{let a=r.current;if(e!==a){i(a);let l=e.map(s=>{let c=Kc(s);return c?(c.addEventListener("scroll",o,{passive:!0}),[c,Jc(c)]):null}).filter(s=>s!=null);n(l.length?new Map(l):null),r.current=e}return()=>{i(e),i(a)};function i(l){l.forEach(s=>{let c=Kc(s);c?.removeEventListener("scroll",o)})}},[o,e]),(0,b.useMemo)(()=>e.length?t?Array.from(t.values()).reduce((a,i)=>Kn(a,i),kt):Fp(e):kt,[e,t])}function Ip(e,t){t===void 0&&(t=[]);let n=(0,b.useRef)(null);return(0,b.useEffect)(()=>{n.current=null},t),(0,b.useEffect)(()=>{let r=e!==kt;r&&!n.current&&(n.current=e),!r&&n.current&&(n.current=null)},[e]),n.current?$r(e,n.current):kt}function Qv(e){(0,b.useEffect)(()=>{if(!ra)return;let t=e.map(n=>{let{sensor:r}=n;return r.setup==null?void 0:r.setup()});return()=>{for(let n of t)n?.()}},e.map(t=>{let{sensor:n}=t;return n}))}function Kv(e,t){return(0,b.useMemo)(()=>e.reduce((n,r)=>{let{eventName:o,handler:a}=r;return n[o]=i=>{a(i,t)},n},{}),[e,t])}function Vp(e){return(0,b.useMemo)(()=>e?Cv(e):null,[e])}var Dp=[];function Yv(e,t){t===void 0&&(t=nr);let[n]=e,r=Vp(n?Pe(n):null),[o,a]=(0,b.useState)(Dp);function i(){a(()=>e.length?e.map(s=>jp(s)?r:new ca(t(s),s)):Dp)}let l=Ji({callback:i});return Xe(()=>{l?.disconnect(),i(),e.forEach(s=>l?.observe(s))},[e]),o}function $p(e){if(!e)return null;if(e.children.length>1)return e;let t=e.children[0];return qr(t)?t:e}function Xv(e){let{measure:t}=e,[n,r]=(0,b.useState)(null),o=(0,b.useCallback)(c=>{for(let{target:m}of c)if(qr(m)){r(u=>{let g=t(m);return u?{...u,width:g.width,height:g.height}:g});break}},[t]),a=Ji({callback:o}),i=(0,b.useCallback)(c=>{let m=$p(c);a?.disconnect(),m&&a?.observe(m),r(m?t(m):null)},[t,a]),[l,s]=aa(i);return(0,b.useMemo)(()=>({nodeRef:l,rect:n,setRef:s}),[n,l,s])}var Jv=[{sensor:tr,options:{}},{sensor:Hr,options:{}}],e1={current:{}},Zi={draggable:{measure:bp},droppable:{measure:bp,strategy:ua.WhileDragging,frequency:nd.Optimized},dragOverlay:{measure:nr}},er=class extends Map{get(t){var n;return t!=null&&(n=super.get(t))!=null?n:void 0}toArray(){return Array.from(this.values())}getEnabled(){return this.toArray().filter(t=>{let{disabled:n}=t;return!n})}getNodeFor(t){var n,r;return(n=(r=this.get(t))==null?void 0:r.node.current)!=null?n:void 0}},t1={activatorEvent:null,active:null,activeNode:null,activeNodeRect:null,collisions:null,containerNodeRect:null,draggableNodes:new Map,droppableRects:new Map,droppableContainers:new er,over:null,dragOverlay:{nodeRef:{current:null},rect:null,setRef:Qi},scrollableAncestors:[],scrollableAncestorRects:[],measuringConfiguration:Zi,measureDroppableContainers:Qi,windowRect:null,measuringScheduled:!1},Wp={activatorEvent:null,activators:[],active:null,activeNodeRect:null,ariaDescribedById:{draggable:""},dispatch:Qi,draggableNodes:new Map,over:null,measureDroppableContainers:Qi},ma=(0,b.createContext)(Wp),Hp=(0,b.createContext)(t1);function n1(){return{draggable:{active:null,initialCoordinates:{x:0,y:0},nodes:new Map,translate:{x:0,y:0}},droppable:{containers:new er}}}function r1(e,t){switch(t.type){case de.DragStart:return{...e,draggable:{...e.draggable,initialCoordinates:t.initialCoordinates,active:t.active}};case de.DragMove:return e.draggable.active==null?e:{...e,draggable:{...e.draggable,translate:{x:t.coordinates.x-e.draggable.initialCoordinates.x,y:t.coordinates.y-e.draggable.initialCoordinates.y}}};case de.DragEnd:case de.DragCancel:return{...e,draggable:{...e.draggable,active:null,initialCoordinates:{x:0,y:0},translate:{x:0,y:0}}};case de.RegisterDroppable:{let{element:n}=t,{id:r}=n,o=new er(e.droppable.containers);return o.set(r,n),{...e,droppable:{...e.droppable,containers:o}}}case de.SetDroppableDisabled:{let{id:n,key:r,disabled:o}=t,a=e.droppable.containers.get(n);if(!a||r!==a.key)return e;let i=new er(e.droppable.containers);return i.set(n,{...a,disabled:o}),{...e,droppable:{...e.droppable,containers:i}}}case de.UnregisterDroppable:{let{id:n,key:r}=t,o=e.droppable.containers.get(n);if(!o||r!==o.key)return e;let a=new er(e.droppable.containers);return a.delete(n),{...e,droppable:{...e.droppable,containers:a}}}default:return e}}function o1(e){let{disabled:t}=e,{active:n,activatorEvent:r,draggableNodes:o}=(0,b.useContext)(ma),a=ia(r),i=ia(n?.id);return(0,b.useEffect)(()=>{if(!t&&!r&&a&&i!=null){if(!Wr(a)||document.activeElement===a.target)return;let l=o.get(i);if(!l)return;let{activatorNode:s,node:c}=l;if(!s.current&&!c.current)return;requestAnimationFrame(()=>{for(let m of[s.current,c.current]){if(!m)continue;let u=gp(m);if(u){u.focus();break}}})}},[r,t,o,i,a]),null}function Zp(e,t){let{transform:n,...r}=t;return e!=null&&e.length?e.reduce((o,a)=>a({transform:o,...r}),n):n}function a1(e){return(0,b.useMemo)(()=>({draggable:{...Zi.draggable,...e?.draggable},droppable:{...Zi.droppable,...e?.droppable},dragOverlay:{...Zi.dragOverlay,...e?.dragOverlay}}),[e?.draggable,e?.droppable,e?.dragOverlay])}function i1(e){let{activeNode:t,measure:n,initialRect:r,config:o=!0}=e,a=(0,b.useRef)(!1),{x:i,y:l}=typeof o=="boolean"?{x:o,y:o}:o;Xe(()=>{if(!i&&!l||!t){a.current=!1;return}if(a.current||!r)return;let c=t?.node.current;if(!c||c.isConnected===!1)return;let m=n(c),u=Mp(m,r);if(i||(u.x=0),l||(u.y=0),a.current=!0,Math.abs(u.x)>0||Math.abs(u.y)>0){let g=Ap(c);g&&g.scrollBy({top:u.y,left:u.x})}},[t,i,l,r,n])}var el=(0,b.createContext)({...kt,scaleX:1,scaleY:1}),Ln;(function(e){e[e.Uninitialized=0]="Uninitialized",e[e.Initializing=1]="Initializing",e[e.Initialized=2]="Initialized"})(Ln||(Ln={}));var Qp=(0,b.memo)(function(t){var n,r,o,a;let{id:i,accessibility:l,autoScroll:s=!0,children:c,sensors:m=Jv,collisionDetection:u=hv,measuring:g,modifiers:h,...w}=t,v=(0,b.useReducer)(r1,void 0,n1),[I,f]=v,[d,p]=iv(),[y,x]=(0,b.useState)(Ln.Uninitialized),C=y===Ln.Initialized,{draggable:{active:k,nodes:S,translate:E},droppable:{containers:D}}=I,N=k!=null?S.get(k):null,me=(0,b.useRef)({initial:null,translated:null}),fe=(0,b.useMemo)(()=>{var _e;return k!=null?{id:k,data:(_e=N?.data)!=null?_e:e1,rect:me}:null},[k,N]),Te=(0,b.useRef)(null),[mt,ft]=(0,b.useState)(null),[pe,$]=(0,b.useState)(null),ke=Gr(w,Object.values(w)),Y=Qn("DndDescribedBy",i),ee=(0,b.useMemo)(()=>D.getEnabled(),[D]),Ce=a1(g),{droppableRects:At,measureDroppableContainers:Nn,measuringScheduled:oo}=qv(ee,{dragging:C,dependencies:[E.x,E.y],config:Ce.droppable}),tt=Bv(S,k),wa=(0,b.useMemo)(()=>pe?la(pe):null,[pe]),en=Rh(),Ut=Gv(tt,Ce.draggable.measure);i1({activeNode:k!=null?S.get(k):null,config:en.layoutShiftCompensation,initialRect:Ut,measure:Ce.draggable.measure});let B=_p(tt,Ce.draggable.measure,Ut),ao=_p(tt?tt.parentElement:null),St=(0,b.useRef)({activatorEvent:null,active:null,activeNode:tt,collisionRect:null,collisions:null,droppableRects:At,draggableNodes:S,draggingNode:null,draggingNodeRect:null,droppableContainers:D,over:null,scrollableAncestors:[],scrollAdjustedTranslate:null}),ir=D.getNodeFor((n=St.current.over)==null?void 0:n.id),Ot=Xv({measure:Ce.dragOverlay.measure}),lr=(r=Ot.nodeRef.current)!=null?r:tt,sr=C?(o=Ot.rect)!=null?o:B:null,kd=!!(Ot.nodeRef.current&&Ot.rect),Cd=Wv(kd?null:B),Sl=Vp(lr?Pe(lr):null),tn=Hv(C?ir??tt:null),ka=Yv(tn),Ca=Zp(h,{transform:{x:E.x-Cd.x,y:E.y-Cd.y,scaleX:1,scaleY:1},activatorEvent:pe,active:fe,activeNodeRect:B,containerNodeRect:ao,draggingNodeRect:sr,over:St.current.over,overlayNodeRect:Ot.rect,scrollableAncestors:tn,scrollableAncestorRects:ka,windowRect:Sl}),_d=wa?Kn(wa,E):null,Sd=Zv(tn),Ih=Ip(Sd),Dh=Ip(Sd,[B]),cr=Kn(Ca,Ih),dr=sr?xv(sr,Ca):null,io=fe&&dr?u({active:fe,collisionRect:dr,droppableRects:At,droppableContainers:ee,pointerCoordinates:_d}):null,Id=zp(io,"id"),[nn,Dd]=(0,b.useState)(null),Lh=kd?Ca:Kn(Ca,Dh),Eh=vv(Lh,(a=nn?.rect)!=null?a:null,B),Il=(0,b.useRef)(null),Ld=(0,b.useCallback)((_e,qe)=>{let{sensor:Ge,options:rn}=qe;if(Te.current==null)return;let nt=S.get(Te.current);if(!nt)return;let Ve=_e.nativeEvent,It=new Ge({active:Te.current,activeNode:nt,event:Ve,options:rn,context:St,onAbort(ve){if(!S.get(ve))return;let{onDragAbort:Dt}=ke.current,jt={id:ve};Dt?.(jt),d({type:"onDragAbort",event:jt})},onPending(ve,on,Dt,jt){if(!S.get(ve))return;let{onDragPending:so}=ke.current,an={id:ve,constraint:on,initialCoordinates:Dt,offset:jt};so?.(an),d({type:"onDragPending",event:an})},onStart(ve){let on=Te.current;if(on==null)return;let Dt=S.get(on);if(!Dt)return;let{onDragStart:jt}=ke.current,lo={activatorEvent:Ve,active:{id:on,data:Dt.data,rect:me}};(0,Xn.unstable_batchedUpdates)(()=>{jt?.(lo),x(Ln.Initializing),f({type:de.DragStart,initialCoordinates:ve,active:on}),d({type:"onDragStart",event:lo}),ft(Il.current),$(Ve)})},onMove(ve){f({type:de.DragMove,coordinates:ve})},onEnd:ur(de.DragEnd),onCancel:ur(de.DragCancel)});Il.current=It;function ur(ve){return async function(){let{active:Dt,collisions:jt,over:lo,scrollAdjustedTranslate:so}=St.current,an=null;if(Dt&&so){let{cancelDrop:co}=ke.current;an={activatorEvent:Ve,active:Dt,collisions:jt,delta:so,over:lo},ve===de.DragEnd&&typeof co=="function"&&await Promise.resolve(co(an))&&(ve=de.DragCancel)}Te.current=null,(0,Xn.unstable_batchedUpdates)(()=>{f({type:ve}),x(Ln.Uninitialized),Dd(null),ft(null),$(null),Il.current=null;let co=ve===de.DragEnd?"onDragEnd":"onDragCancel";if(an){let Dl=ke.current[co];Dl?.(an),d({type:co,event:an})}})}}},[S]),Ph=(0,b.useCallback)((_e,qe)=>(Ge,rn)=>{let nt=Ge.nativeEvent,Ve=S.get(rn);if(Te.current!==null||!Ve||nt.dndKit||nt.defaultPrevented)return;let It={active:Ve};_e(Ge,qe.options,It)===!0&&(nt.dndKit={capturedBy:qe.sensor},Te.current=rn,Ld(Ge,qe))},[S,Ld]),Ed=Fv(m,Ph);Qv(m),Xe(()=>{B&&y===Ln.Initializing&&x(Ln.Initialized)},[B,y]),(0,b.useEffect)(()=>{let{onDragMove:_e}=ke.current,{active:qe,activatorEvent:Ge,collisions:rn,over:nt}=St.current;if(!qe||!Ge)return;let Ve={active:qe,activatorEvent:Ge,collisions:rn,delta:{x:cr.x,y:cr.y},over:nt};(0,Xn.unstable_batchedUpdates)(()=>{_e?.(Ve),d({type:"onDragMove",event:Ve})})},[cr.x,cr.y]),(0,b.useEffect)(()=>{let{active:_e,activatorEvent:qe,collisions:Ge,droppableContainers:rn,scrollAdjustedTranslate:nt}=St.current;if(!_e||Te.current==null||!qe||!nt)return;let{onDragOver:Ve}=ke.current,It=rn.get(Id),ur=It&&It.rect.current?{id:It.id,rect:It.rect.current,data:It.data,disabled:It.disabled}:null,ve={active:_e,activatorEvent:qe,collisions:Ge,delta:{x:nt.x,y:nt.y},over:ur};(0,Xn.unstable_batchedUpdates)(()=>{Dd(ur),Ve?.(ve),d({type:"onDragOver",event:ve})})},[Id]),Xe(()=>{St.current={activatorEvent:pe,active:fe,activeNode:tt,collisionRect:dr,collisions:io,droppableRects:At,draggableNodes:S,draggingNode:lr,draggingNodeRect:sr,droppableContainers:D,over:nn,scrollableAncestors:tn,scrollAdjustedTranslate:cr},me.current={initial:sr,translated:dr}},[fe,tt,io,dr,S,lr,sr,At,D,nn,tn,cr]),Uv({...en,delta:E,draggingRect:dr,pointerCoordinates:_d,scrollableAncestors:tn,scrollableAncestorRects:ka});let Nh=(0,b.useMemo)(()=>({active:fe,activeNode:tt,activeNodeRect:B,activatorEvent:pe,collisions:io,containerNodeRect:ao,dragOverlay:Ot,draggableNodes:S,droppableContainers:D,droppableRects:At,over:nn,measureDroppableContainers:Nn,scrollableAncestors:tn,scrollableAncestorRects:ka,measuringConfiguration:Ce,measuringScheduled:oo,windowRect:Sl}),[fe,tt,B,pe,io,ao,Ot,S,D,At,nn,Nn,tn,ka,Ce,oo,Sl]),zh=(0,b.useMemo)(()=>({activatorEvent:pe,activators:Ed,active:fe,activeNodeRect:B,ariaDescribedById:{draggable:Y},dispatch:f,draggableNodes:S,over:nn,measureDroppableContainers:Nn}),[pe,Ed,fe,B,f,Y,S,nn,Nn]);return b.default.createElement(Pp.Provider,{value:p},b.default.createElement(ma.Provider,{value:zh},b.default.createElement(Hp.Provider,{value:Nh},b.default.createElement(el.Provider,{value:Eh},c)),b.default.createElement(o1,{disabled:l?.restoreFocus===!1})),b.default.createElement(cv,{...l,hiddenTextDescribedById:Y}));function Rh(){let _e=mt?.autoScrollEnabled===!1,qe=typeof s=="object"?s.enabled===!1:s===!1,Ge=C&&!_e&&!qe;return typeof s=="object"?{...s,enabled:Ge}:{enabled:Ge}}}),l1=(0,b.createContext)(null),Lp="button",s1="Draggable";function Kp(e){let{id:t,data:n,disabled:r=!1,attributes:o}=e,a=Qn(s1),{activators:i,activatorEvent:l,active:s,activeNodeRect:c,ariaDescribedById:m,draggableNodes:u,over:g}=(0,b.useContext)(ma),{role:h=Lp,roleDescription:w="draggable",tabIndex:v=0}=o??{},I=s?.id===t,f=(0,b.useContext)(I?el:l1),[d,p]=aa(),[y,x]=aa(),C=Kv(i,t),k=Gr(n);Xe(()=>(u.set(t,{id:t,key:a,node:d,activatorNode:y,data:k}),()=>{let E=u.get(t);E&&E.key===a&&u.delete(t)}),[u,t]);let S=(0,b.useMemo)(()=>({role:h,tabIndex:v,"aria-disabled":r,"aria-pressed":I&&h===Lp?!0:void 0,"aria-roledescription":w,"aria-describedby":m.draggable}),[r,h,v,I,w,m.draggable]);return{active:s,activatorEvent:l,activeNodeRect:c,attributes:S,isDragging:I,listeners:r?void 0:C,node:d,over:g,setNodeRef:p,setActivatorNodeRef:x,transform:f}}function rr(){return(0,b.useContext)(Hp)}var c1="Droppable",d1={timeout:25};function fa(e){let{data:t,disabled:n=!1,id:r,resizeObserverConfig:o}=e,a=Qn(c1),{active:i,dispatch:l,over:s,measureDroppableContainers:c}=(0,b.useContext)(ma),m=(0,b.useRef)({disabled:n}),u=(0,b.useRef)(!1),g=(0,b.useRef)(null),h=(0,b.useRef)(null),{disabled:w,updateMeasurementsFor:v,timeout:I}={...d1,...o},f=Gr(v??r),d=(0,b.useCallback)(()=>{if(!u.current){u.current=!0;return}h.current!=null&&clearTimeout(h.current),h.current=setTimeout(()=>{c(Array.isArray(f.current)?f.current:[f.current]),h.current=null},I)},[I]),p=Ji({callback:d,disabled:w||!i}),y=(0,b.useCallback)((S,E)=>{p&&(E&&(p.unobserve(E),u.current=!1),S&&p.observe(S))},[p]),[x,C]=aa(y),k=Gr(t);return(0,b.useEffect)(()=>{!p||!x.current||(p.disconnect(),u.current=!1,p.observe(x.current))},[x,p]),(0,b.useEffect)(()=>(l({type:de.RegisterDroppable,element:{id:r,key:a,disabled:n,node:x,rect:g,data:k}}),()=>l({type:de.UnregisterDroppable,key:a,id:r})),[r]),(0,b.useEffect)(()=>{n!==m.current.disabled&&(l({type:de.SetDroppableDisabled,id:r,key:a,disabled:n}),m.current.disabled=n)},[r,a,n,l]),{active:i,rect:g,isOver:s?.id===r,node:x,over:s,setNodeRef:C}}function u1(e){let{animation:t,children:n}=e,[r,o]=(0,b.useState)(null),[a,i]=(0,b.useState)(null),l=ia(n);return!n&&!r&&l&&o(l),Xe(()=>{if(!a)return;let s=r?.key,c=r?.props.id;if(s==null||c==null){o(null);return}Promise.resolve(t(c,a)).then(()=>{o(null)})},[t,r,a]),b.default.createElement(b.default.Fragment,null,n,r?(0,b.cloneElement)(r,{ref:i}):null)}var m1={x:0,y:0,scaleX:1,scaleY:1};function f1(e){let{children:t}=e;return b.default.createElement(ma.Provider,{value:Wp},b.default.createElement(el.Provider,{value:m1},t))}var p1={position:"fixed",touchAction:"none"},g1=e=>Wr(e)?"transform 250ms ease":void 0,h1=(0,b.forwardRef)((e,t)=>{let{as:n,activatorEvent:r,adjustScale:o,children:a,className:i,rect:l,style:s,transform:c,transition:m=g1}=e;if(!l)return null;let u=o?c:{...c,scaleX:1,scaleY:1},g={...p1,width:l.width,height:l.height,top:l.top,left:l.left,transform:Ye.Transform.toString(u),transformOrigin:o&&r?uv(r,l):void 0,transition:typeof m=="function"?m(r):m,...s};return b.default.createElement(n,{className:i,style:g,ref:t},a)}),y1=e=>t=>{let{active:n,dragOverlay:r}=t,o={},{styles:a,className:i}=e;if(a!=null&&a.active)for(let[l,s]of Object.entries(a.active))s!==void 0&&(o[l]=n.node.style.getPropertyValue(l),n.node.style.setProperty(l,s));if(a!=null&&a.dragOverlay)for(let[l,s]of Object.entries(a.dragOverlay))s!==void 0&&r.node.style.setProperty(l,s);return i!=null&&i.active&&n.node.classList.add(i.active),i!=null&&i.dragOverlay&&r.node.classList.add(i.dragOverlay),function(){for(let[s,c]of Object.entries(o))n.node.style.setProperty(s,c);i!=null&&i.active&&n.node.classList.remove(i.active)}},v1=e=>{let{transform:{initial:t,final:n}}=e;return[{transform:Ye.Transform.toString(t)},{transform:Ye.Transform.toString(n)}]},b1={duration:250,easing:"ease",keyframes:v1,sideEffects:y1({styles:{active:{opacity:"0"}}})};function x1(e){let{config:t,draggableNodes:n,droppableContainers:r,measuringConfiguration:o}=e;return oa((a,i)=>{if(t===null)return;let l=n.get(a);if(!l)return;let s=l.node.current;if(!s)return;let c=$p(i);if(!c)return;let{transform:m}=Pe(i).getComputedStyle(i),u=Tp(m);if(!u)return;let g=typeof t=="function"?t:w1(t);return qp(s,o.draggable.measure),g({active:{id:a,data:l.data,node:s,rect:o.draggable.measure(s)},draggableNodes:n,dragOverlay:{node:i,rect:o.dragOverlay.measure(c)},droppableContainers:r,measuringConfiguration:o,transform:u})})}function w1(e){let{duration:t,easing:n,sideEffects:r,keyframes:o}={...b1,...e};return a=>{let{active:i,dragOverlay:l,transform:s,...c}=a;if(!t)return;let m={x:l.rect.left-i.rect.left,y:l.rect.top-i.rect.top},u={scaleX:s.scaleX!==1?i.rect.width*s.scaleX/l.rect.width:1,scaleY:s.scaleY!==1?i.rect.height*s.scaleY/l.rect.height:1},g={x:s.x-m.x,y:s.y-m.y,...u},h=o({...c,active:i,dragOverlay:l,transform:{initial:s,final:g}}),[w]=h,v=h[h.length-1];if(JSON.stringify(w)===JSON.stringify(v))return;let I=r?.({active:i,dragOverlay:l,...c}),f=l.node.animate(h,{duration:t,easing:n,fill:"forwards"});return new Promise(d=>{f.onfinish=()=>{I?.(),d()}})}}var Ep=0;function k1(e){return(0,b.useMemo)(()=>{if(e!=null)return Ep++,Ep},[e])}var Yp=b.default.memo(e=>{let{adjustScale:t=!1,children:n,dropAnimation:r,style:o,transition:a,modifiers:i,wrapperElement:l="div",className:s,zIndex:c=999}=e,{activatorEvent:m,active:u,activeNodeRect:g,containerNodeRect:h,draggableNodes:w,droppableContainers:v,dragOverlay:I,over:f,measuringConfiguration:d,scrollableAncestors:p,scrollableAncestorRects:y,windowRect:x}=rr(),C=(0,b.useContext)(el),k=k1(u?.id),S=Zp(i,{activatorEvent:m,active:u,activeNodeRect:g,containerNodeRect:h,draggingNodeRect:I.rect,over:f,overlayNodeRect:I.rect,scrollableAncestors:p,scrollableAncestorRects:y,transform:C,windowRect:x}),E=od(g),D=x1({config:r,draggableNodes:w,droppableContainers:v,measuringConfiguration:d}),N=E?I.setRef:void 0;return b.default.createElement(f1,null,b.default.createElement(u1,{animation:D},u&&k?b.default.createElement(h1,{key:k,id:u.id,ref:N,as:l,activatorEvent:m,adjustScale:t,className:s,transition:a,rect:E,style:{zIndex:c,...o},transform:S},n):null))});var Xp=e=>{let t=Rp(e);if(t.length<2)return t;let n=o=>{let a=e.droppableRects.get(o);return a?a.width*a.height:1/0},r=o=>e.droppableRects.get(o)?.top??-1/0;return[...t].sort((o,a)=>{let i=n(o.id),l=n(a.id);return Math.abs(i-l)>Math.max(i,l)*.01?i-l:r(a.id)-r(o.id)})};var Jp=P(te(),1);function eg(){let{active:e,measureDroppableContainers:t}=rr(),n=e!=null;return(0,Jp.useEffect)(()=>{if(!n)return;let r=0,o=()=>{r||(r=requestAnimationFrame(()=>{r=0,t([])}))};return window.addEventListener("scroll",o,{capture:!0,passive:!0}),()=>{window.removeEventListener("scroll",o,{capture:!0}),r&&cancelAnimationFrame(r)}},[n,t]),null}var C1={delay:250,tolerance:8},_1={distance:4},S1="button, input, select, textarea, a",[tg]=tr.activators,[ng]=Zr.activators,ad=class extends tr{static activators=[{eventName:tg.eventName,handler:(...t)=>{let[n]=t;return n.nativeEvent.pointerType==="touch"?!1:tg.handler(...t)}}]},id=class extends Zr{static activators=[{eventName:ng.eventName,handler:(...t)=>{let n=t[0].nativeEvent.target;return n instanceof Element&&n.closest(S1)?!1:ng.handler(...t)}}]};function rg(){return Np(Yi(ad,{activationConstraint:_1}),Yi(id,{activationConstraint:C1}),Yi(Hr))}var oe=P(te());function rl(e,t,n){let r=e.slice();return r.splice(n<0?r.length+n:n,0,r.splice(t,1)[0]),r}function I1(e,t){return e.reduce((n,r,o)=>{let a=t.get(r);return a&&(n[o]=a),n},Array(e.length))}function tl(e){return e!==null&&e>=0}function D1(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function L1(e){return typeof e=="boolean"?{draggable:e,droppable:e}:e}var pa=e=>{let{rects:t,activeIndex:n,overIndex:r,index:o}=e,a=rl(t,r,n),i=t[o],l=a[o];return!l||!i?null:{x:l.left-i.left,y:l.top-i.top,scaleX:l.width/i.width,scaleY:l.height/i.height}};var nl={scaleX:1,scaleY:1},og=e=>{var t;let{activeIndex:n,activeNodeRect:r,index:o,rects:a,overIndex:i}=e,l=(t=a[n])!=null?t:r;if(!l)return null;if(o===n){let c=a[i];return c?{x:0,y:n<i?c.top+c.height-(l.top+l.height):c.top-l.top,...nl}:null}let s=E1(a,o,n);return o>n&&o<=i?{x:0,y:-l.height-s,...nl}:o<n&&o>=i?{x:0,y:l.height+s,...nl}:{x:0,y:0,...nl}};function E1(e,t,n){let r=e[t],o=e[t-1],a=e[t+1];return r?n<t?o?r.top-(o.top+o.height):a?a.top-(r.top+r.height):0:a?a.top-(r.top+r.height):o?r.top-(o.top+o.height):0:0}var ag="Sortable",ig=oe.default.createContext({activeIndex:-1,containerId:ag,disableTransforms:!1,items:[],overIndex:-1,useDragOverlay:!1,sortedRects:[],strategy:pa,disabled:{draggable:!1,droppable:!1}});function lg(e){let{children:t,id:n,items:r,strategy:o=pa,disabled:a=!1}=e,{active:i,dragOverlay:l,droppableRects:s,over:c,measureDroppableContainers:m}=rr(),u=Qn(ag,n),g=l.rect!==null,h=(0,oe.useMemo)(()=>r.map(C=>typeof C=="object"&&"id"in C?C.id:C),[r]),w=i!=null,v=i?h.indexOf(i.id):-1,I=c?h.indexOf(c.id):-1,f=(0,oe.useRef)(h),d=!D1(h,f.current),p=I!==-1&&v===-1||d,y=L1(a);Xe(()=>{d&&w&&m(h)},[d,h,w,m]),(0,oe.useEffect)(()=>{f.current=h},[h]);let x=(0,oe.useMemo)(()=>({activeIndex:v,containerId:u,disabled:y,disableTransforms:p,items:h,overIndex:I,useDragOverlay:g,sortedRects:I1(h,s),strategy:o}),[v,u,y.draggable,y.droppable,p,h,I,s,g,o]);return oe.default.createElement(ig.Provider,{value:x},t)}var P1=e=>{let{id:t,items:n,activeIndex:r,overIndex:o}=e;return rl(n,r,o).indexOf(t)},N1=e=>{let{containerId:t,isSorting:n,wasDragging:r,index:o,items:a,newIndex:i,previousItems:l,previousContainerId:s,transition:c}=e;return!c||!r||l!==a&&o===i?!1:n?!0:i!==o&&t===s},z1={duration:200,easing:"ease"},sg="transform",R1=Ye.Transition.toString({property:sg,duration:0,easing:"linear"}),M1={roleDescription:"sortable"};function T1(e){let{disabled:t,index:n,node:r,rect:o}=e,[a,i]=(0,oe.useState)(null),l=(0,oe.useRef)(n);return Xe(()=>{if(!t&&n!==l.current&&r.current){let s=o.current;if(s){let c=nr(r.current,{ignoreTransform:!0}),m={x:s.left-c.left,y:s.top-c.top,scaleX:s.width/c.width,scaleY:s.height/c.height};(m.x||m.y)&&i(m)}}n!==l.current&&(l.current=n)},[t,n,r,o]),(0,oe.useEffect)(()=>{a&&i(null)},[a]),a}function ol(e){let{animateLayoutChanges:t=N1,attributes:n,disabled:r,data:o,getNewIndex:a=P1,id:i,strategy:l,resizeObserverConfig:s,transition:c=z1}=e,{items:m,containerId:u,activeIndex:g,disabled:h,disableTransforms:w,sortedRects:v,overIndex:I,useDragOverlay:f,strategy:d}=(0,oe.useContext)(ig),p=A1(r,h),y=m.indexOf(i),x=(0,oe.useMemo)(()=>({sortable:{containerId:u,index:y,items:m},...o}),[u,o,y,m]),C=(0,oe.useMemo)(()=>m.slice(m.indexOf(i)),[m,i]),{rect:k,node:S,isOver:E,setNodeRef:D}=fa({id:i,data:x,disabled:p.droppable,resizeObserverConfig:{updateMeasurementsFor:C,...s}}),{active:N,activatorEvent:me,activeNodeRect:fe,attributes:Te,setNodeRef:mt,listeners:ft,isDragging:pe,over:$,setActivatorNodeRef:ke,transform:Y}=Kp({id:i,data:x,attributes:{...M1,...n},disabled:p.draggable}),ee=mp(D,mt),Ce=!!N,At=Ce&&!w&&tl(g)&&tl(I),Nn=!f&&pe,oo=Nn&&At?Y:null,wa=At?oo??(l??d)({rects:v,activeNodeRect:fe,activeIndex:g,overIndex:I,index:y}):null,en=tl(g)&&tl(I)?a({id:i,items:m,activeIndex:g,overIndex:I}):y,Ut=N?.id,B=(0,oe.useRef)({activeId:Ut,items:m,newIndex:en,containerId:u}),ao=m!==B.current.items,St=t({active:N,containerId:u,isDragging:pe,isSorting:Ce,id:i,index:y,items:m,newIndex:B.current.newIndex,previousItems:B.current.items,previousContainerId:B.current.containerId,transition:c,wasDragging:B.current.activeId!=null}),ir=T1({disabled:!St,index:y,node:S,rect:k});return(0,oe.useEffect)(()=>{Ce&&B.current.newIndex!==en&&(B.current.newIndex=en),u!==B.current.containerId&&(B.current.containerId=u),m!==B.current.items&&(B.current.items=m)},[Ce,en,u,m]),(0,oe.useEffect)(()=>{if(Ut===B.current.activeId)return;if(Ut&&!B.current.activeId){B.current.activeId=Ut;return}let lr=setTimeout(()=>{B.current.activeId=Ut},50);return()=>clearTimeout(lr)},[Ut]),{active:N,activeIndex:g,attributes:Te,data:x,rect:k,index:y,newIndex:en,items:m,isOver:E,isSorting:Ce,isDragging:pe,listeners:ft,node:S,overIndex:I,over:$,setNodeRef:ee,setActivatorNodeRef:ke,setDroppableNodeRef:D,setDraggableNodeRef:mt,transform:ir??wa,transition:Ot()};function Ot(){if(ir||ao&&B.current.newIndex===y)return R1;if(!(Nn&&!Wr(me)||!c)&&(Ce||St))return Ye.Transition.toString({...c,property:sg})}}function A1(e,t){var n,r;return typeof e=="boolean"?{draggable:e,droppable:!1}:{draggable:(n=e?.draggable)!=null?n:t.draggable,droppable:(r=e?.droppable)!=null?r:t.droppable}}var Nx=[O.Down,O.Right,O.Up,O.Left];var al=["comandante","comandanteParceiro","mainDeck","sideboard","maybeboard"];function Qr(e){return e==="comandante"||e==="comandanteParceiro"}function or(e){return new Set(["Plains","Island","Swamp","Mountain","Forest","Wastes"]).has(e.trim())}function Fe(e,t){return t==="pt"?e.pageNamePt??e.name:e.name}var Kr=["Creature","Planeswalker","Instant","Sorcery","Artifact","Enchantment","Battle","Land","Other"],U1=["W","U","B","R","G"],O1={W:"White",U:"Blue",B:"Black",R:"Red",G:"Green"},ug={Creature:"Criatura",Planeswalker:"Planeswalker",Instant:"M\xE1gica Instant\xE2nea",Sorcery:"Feiti\xE7o",Artifact:"Artefato",Enchantment:"Encantamento",Battle:"Batalha",Land:"Terreno",Other:"Outro"},ll={Creature:"Criaturas",Planeswalker:"Planeswalkers",Instant:"M\xE1gicas Instant\xE2neas",Sorcery:"Feiti\xE7os",Artifact:"Artefatos",Enchantment:"Encantamentos",Battle:"Batalhas",Land:"Terrenos",Other:"Outros"},sl={Colorless:"Incolor",White:"Branco",Blue:"Azul",Black:"Preto",Red:"Vermelho",Green:"Verde",Multicolor:"Multicolor"};function ar(e){if(!e)return"Other";for(let t of Kr)if(e.includes(t))return t;return"Other"}function cg(e){if(!e||e.length===0)return"0-colorless";if(e.length>1)return"9-multi";let t=U1.indexOf(e[0]);return`1-${t===-1?9:t}`}function cl(e){return!e||e.length===0?"Colorless":e.length>1?"Multicolor":O1[e[0]]??"Colorless"}function mg(e){return ar(e.enrichment?.typeLine)}function Yt(e,t){return t==="color"?cl(e.enrichment?.colorIdentity):t==="cmc"?e.enrichment?.cmc!==void 0?String(e.enrichment.cmc):"?":mg(e)}function dg(e){return e.enrichment?.cmc??0}function j1(e,t){return cg(e.enrichment?.colorIdentity).localeCompare(cg(t.enrichment?.colorIdentity))}function fg(e,t,n){let r=n==="pt"?"pt-BR":void 0;return Fe(e,n).localeCompare(Fe(t,n),r)}function B1(e,t){return e.pageLowestPrice===void 0&&t.pageLowestPrice===void 0?0:e.pageLowestPrice===void 0?1:t.pageLowestPrice===void 0?-1:t.pageLowestPrice-e.pageLowestPrice}function F1(e,t){switch(e){case"name":return(n,r)=>fg(n,r,t);case"color":return j1;case"price":return B1;case"cmc":return(n,r)=>dg(n)-dg(r)}}function ld(e,t,n,r,o){let a=c=>c.customOrder?.axis===t&&c.customOrder?.groupKey===n,i=e.filter(a).sort((c,m)=>c.customOrder.rank-m.customOrder.rank),l=F1(r,o),s=e.filter(c=>!a(c)).sort((c,m)=>l(c,m)||fg(c,m,"en"));return[...i,...s]}function q1(e,t,n){let r=new Map;for(let a of e){let i=mg(a),l=r.get(i)??[];l.push(a),r.set(i,l)}let o=[];for(let a of Kr){let i=r.get(a);!i||i.length===0||o.push({type:a,cards:ld(i,"type",a,t,n)})}return o}var G1=["Colorless","White","Blue","Black","Red","Green","Multicolor"];function V1(e,t,n){let r=new Map;for(let a of e){let i=cl(a.enrichment?.colorIdentity),l=r.get(i)??[];l.push(a),r.set(i,l)}let o=[];for(let a of G1){let i=r.get(a);!i||i.length===0||o.push({type:a,cards:ld(i,"color",a,t,n)})}return o}var il="unknown";function $1(e,t,n){let r=new Map;for(let l of e){let s=l.enrichment?.cmc??il,c=r.get(s)??[];c.push(l),r.set(s,c)}let o=[...r.keys()].filter(l=>typeof l=="number").sort((l,s)=>l-s),a=r.has(il)?[...o,il]:o,i=[];for(let l of a){let s=r.get(l);if(!s||s.length===0)continue;let c=l===il?"?":String(l);i.push({type:c,cards:ld(s,"cmc",c,t,n)})}return i}function ga(e,t="type",n="cmc",r="en"){return t==="color"?V1(e,n,r):t==="cmc"?$1(e,n,r):q1(e,n,r)}function sd(e){let t={comandante:[],comandanteParceiro:[],mainDeck:[],sideboard:[],maybeboard:[]};for(let n of e)t[n.zone].push(n);return t}var W1=new Set(al);function H1(e){return typeof e=="string"&&W1.has(e)}function Z1(e){let t=e.over?.id;return H1(t)?t:void 0}function pg(e,t,n,r,o,a=!1){let i=e.active.id,l=Z1(e);if(l)return{kind:"move",cardId:i,toZone:l};let s=e.over?.id;if(s===void 0)return{kind:"noop"};let c=t.find(d=>d.id===i),m=t.find(d=>d.id===s);if(!c||!m||c.id===m.id)return{kind:"noop"};if(c.zone!==m.zone){let d=Q1(c,m,t,n,r,o,a);return{kind:"move",cardId:i,toZone:m.zone,...d&&{place:d}}}let u=Yt(c,n),g=Yt(m,n);if(u!==g)return{kind:"noop"};let h=t.filter(d=>d.zone===c.zone),w=ga(h,n,r,o).find(d=>d.type===u);if(!w)return{kind:"noop"};let v=w.cards.map(d=>d.id),I=v.indexOf(c.id),f=v.indexOf(m.id);return I===-1||f===-1?{kind:"noop"}:{kind:"reorder",groupingAxis:n,groupKey:u,orderedCardIds:rl(v,I,f)}}function gg(e,t,n,r=!1){if(!e||!t||e.id===t.id)return{kind:"none"};if(e.zone!==t.zone)return!hg(t.zone)&&Yt(e,n)===Yt(t,n)?{kind:"move",toZone:t.zone,gap:{cardId:t.id,after:r}}:{kind:"move",toZone:t.zone};let o=Yt(t,n);return Yt(e,n)!==o?{kind:"blocked",zone:t.zone,groupKey:o}:{kind:"none"}}function hg(e){return e==="comandante"||e==="comandanteParceiro"}function Q1(e,t,n,r,o,a,i){if(hg(t.zone))return;let l=Yt(t,r);if(Yt(e,r)!==l)return;let s=ga(n.filter(u=>u.zone===t.zone),r,o,a).find(u=>u.type===l);if(!s)return;let c=s.cards.map(u=>u.id),m=c.indexOf(t.id);if(m!==-1)return c.splice(m+(i?1:0),0,e.id),{groupingAxis:r,groupKey:l,orderedCardIds:c}}function ha(e,t,n){return!e||!t?!1:n?e.left+e.width/2>t.left+t.width/2:e.top+e.height/2>t.top+t.height/2}var K1=500,Y1=new Set(["mainDeck","comandanteParceiro","sideboard"]);function cd(e){return Y1.has(e.zone)&&!or(e.name)}function yg(e,t=K1){let n=0,r=[];for(let a of e)if(cd(a)){if(a.pageLowestPrice===void 0){r.push(a);continue}n+=a.pageLowestPrice*a.quantity}let o=n>t;return{cap:t,total:n,isOverCap:o,overAmount:o?n-t:0,isComplete:r.length===0,cardsMissingPrice:r}}var X1=new Set(["comandante","comandanteParceiro","mainDeck","sideboard"]);function vg(e){let t=0,n=[];for(let r of e)if(X1.has(r.zone)){if(r.pageLowestPrice===void 0){n.push(r);continue}t+=r.pageLowestPrice*r.quantity}return{total:t,isComplete:n.length===0,cardsMissingPrice:n}}var J1=new Set(["mainDeck","comandanteParceiro"]);function eb(e){return J1.has(e.zone)}function bg(e,t=99){let n=0;for(let o of e)eb(o)&&(n+=o.quantity);let r=n>t;return{cap:t,total:n,isOverCap:r,overAmount:r?n-t:0}}var tb=new Set(["comandante","comandanteParceiro","mainDeck"]);function xg(e){let t=0;for(let n of e)tb.has(n.zone)&&(t+=n.quantity);return t}var wg={asOf:"2026-07-27",source:"https://www.duelcommander.org/banlist/",bannedAsCompanion:["Lutri, the Spellchaser"],bannedAsCommander:["Ajani, Nacatl Pariah // Ajani, Nacatl Avenger","Arahbo, Roar of the World","Derevi, Empyrial Tactician","Dihada, Binder of Wills","Edgar Markov","Edric, Spymaster of Trest","Eris, Roar of the Storm","Ezio Auditore da Firenze","Geist of Saint Traft","Hogaak, Arisen Necropolis","Inalla, Archmage Ritualist","Krark, the Thumbless","Lumra, Bellow of the Woods","Minsc & Boo, Timeless Heroes","Old Stickfingers","Oloro, Ageless Ascetic","Omnath, Locus of Creation","Prime Speaker Vannifar","Raffine, Scheming Seer","Rograkh, Son of Rohgahh","Shorikai, Genesis Engine","Spider-Man 2099","Tamiyo, Inquisitive Student","The Fantasticar","Urza, Lord High Artificer","Vial Smasher the Fierce","Yuriko, the Tiger's Shadow"],bannedInDeck:["Ancestral Recall","Ancient Tomb","Back to Basics","Balance","Bazaar of Baghdad","Black Lotus","Blood Moon","Capture of Jingzhou","Cavern of Souls","Channel","Chrome Mox","Comet, Stellar Pup","Dark Ritual","Deadly Rollick","Deflecting Swat","Dig Through Time","Emrakul, the Aeons Torn","Entomb","Fastbond","Field of the Dead","Fierce Guardianship","Flawless Maneuver","Food Chain","Force of Will","Gaea's Cradle","Genesis Storm","Gifts Ungiven","Grim Monolith","Hermit Druid","Humility","Imperial Seal","Invert Polarity","Jeweled Lotus","Karakas","Library of Alexandria","Lion's Eye Diamond","Lotus Petal","Maddening Hex","Mana Crypt","Mana Drain","Mana Vault","Mishra's Workshop","Mox Amber","Mox Diamond","Mox Emerald","Mox Jet","Mox Opal","Mox Pearl","Mox Ruby","Mox Sapphire","Mystical Tutor","Nadu, Winged Wisdom","Natural Order","Oath of Druids","Price of Progress","Protean Hulk","Ragavan, Nimble Pilferer","Rain of Filth","Reanimate","Scapeshift","Sensei's Divining Top","Serra's Sanctum","Sol Ring","Strip Mine","Temporal Manipulation","Thassa's Oracle","The One Ring","The Tabernacle at Pendrell Vale","Time Vault","Time Walk","Time Warp","Timetwister","Tinker","Tolarian Academy","Treasure Cruise","Underworld Breach","Uro, Titan of Nature's Wrath","Vampiric Tutor","Wasteland","White Plume Adventurer"],bannedForOffensiveContent:["Cleanse","Crusade","Imprison","Invoke Prejudice","Jihad","Pradesh Gypsies","Stone-Throwing Devils"]};var rb=new RegExp("[\u0300-\u036F]","g");function dd(e){let n=e.normalize("NFD").replace(rb,"").replace(/\s+/g," ").trim();return(n.split(/\s*\/\/\s*/)[0]??n).trim()}var Yr=wg;function ud(e){return new Set(e.map(t=>dd(t).toLowerCase()))}var ob=ud(Yr.bannedAsCompanion),ab=ud(Yr.bannedAsCommander),ib=ud([...Yr.bannedInDeck,...Yr.bannedForOffensiveContent]),kg=Yr.asOf,Zx=Yr.source;function Cg(e){let t=dd(e).toLowerCase();return ob.has(t)?"banned-as-companion":ib.has(t)?"banned-in-deck":ab.has(t)?"banned-as-commander":"unrestricted"}var lb=new Set(["comandante","comandanteParceiro"]),sb=new Set(["legal","restricted"]);function cb(e,t){let n=e.enrichment,r=n.legalities?.[t];return r===void 0?t==="commander"?!n.legalInCommander:!1:!sb.has(r)}function db(e,t){let n=new Set,r=!1;for(let o of e){if(o.enrichmentStatus==="pending"||o.enrichmentStatus==="unavailable"){r=!0;continue}o.enrichment&&cb(o,t)&&n.add(o.id)}return{status:r?"unknown":"ok",illegalCardIds:n}}function ub(e){let t=new Set;for(let n of e){let r=Cg(n.name),o=lb.has(n.zone);(r==="banned-in-deck"||r==="banned-as-companion"||r==="banned-as-commander"&&o)&&t.add(n.id)}return{status:"ok",illegalCardIds:t}}function _g(e,t){switch(t.legality.kind){case"scryfall":return db(e,t.legality.key);case"duel500-banlist":return ub(e);case"none":return{status:"unchecked",illegalCardIds:new Set}}}function Sg(e,t){return{...t.budgetCap!==void 0?{budget:yg(e,t.budgetCap)}:{value:vg(e)},...t.cardCountCap!==void 0?{cardCount:bg(e,t.cardCountCap)}:{deckCards:xg(e)},legality:_g(e,t)}}var jg=P(te(),1);var Ag=P(te(),1);var ya=P(te(),1),nw=(0,ya.createContext)(!0);var mb=new Set,fb=(0,ya.createContext)(mb);function dl(e){return(0,ya.useContext)(fb).has(e)}function Xr(e){let t=e.pageImageUrl??e.enrichment?.imageUrl,n=!t&&(e.enrichmentStatus==="unavailable"||e.enrichmentStatus==="not-found");return{imageUrl:t,unresolved:n}}var Eg=P(te(),1),Jr=P(R(),1),xb="https://www.ligamagic.com.br/arquivos/img/mtg/symb";function va({symbols:e,symbolGroups:t}){let n=t??(e?[e]:[]);return n.length===0?null:(0,Jr.jsx)("span",{className:"lmde-mana-cost",children:n.map((r,o)=>(0,Jr.jsxs)(Eg.Fragment,{children:[o>0&&(0,Jr.jsx)("span",{className:"lmde-mana-cost__divider",children:"//"}),r.map((a,i)=>(0,Jr.jsx)("img",{className:"lmde-mana-cost__icon",src:`${xb}/${encodeURIComponent(a)}.svg`,alt:a},`${a}-${i}`))]},o))})}var md=P(te(),1),fd=P(R(),1);function wb(e){return e===void 0?"\u2014":`R$${e.toFixed(2).replace(".",",")}`}function ml({card:e,name:t,overBudget:n,className:r,as:o="span",title:a,onPriceChange:i}){let[l,s]=(0,md.useState)(!1),[c,m]=(0,md.useState)(""),u=e.pageLowestPrice===void 0,g=`${r}${u?" lmde-card__price--unknown":""}${n?" lmde-card__price--over-budget":""}`;function h(){i&&(m(e.pageLowestPrice!==void 0?String(e.pageLowestPrice):""),s(!0))}function w(){let f=Number.parseFloat(c.replace(",","."));!Number.isNaN(f)&&f>=0&&i?.(e.id,f),s(!1)}function v(f){f.key==="Enter"?w():f.key==="Escape"&&s(!1)}return l?(0,fd.jsx)("input",{type:"number",min:0,step:"0.01",className:"lmde-price-input",value:c,autoFocus:!0,onClick:f=>f.stopPropagation(),onPointerDown:f=>f.stopPropagation(),onChange:f=>m(f.target.value),onBlur:w,onKeyDown:v,"aria-label":`editar pre\xE7o de ${t}`}):(0,fd.jsx)(o,{className:g,title:a,onClick:f=>{f.stopPropagation(),h()},onPointerDown:f=>f.stopPropagation(),children:wb(e.pageLowestPrice)})}var eo=P(te(),1),pd=P(R(),1),fl=1,pl=99;function gl({card:e,name:t,onQuantityChange:n}){let[r,o]=(0,eo.useState)(String(e.quantity));(0,eo.useEffect)(()=>o(String(e.quantity)),[e.quantity]);let a=(0,eo.useRef)(!1);function i(){if(a.current){a.current=!1,o(String(e.quantity));return}let s=Number.parseInt(r,10);if(Number.isNaN(s)){o(String(e.quantity));return}let c=Math.min(pl,Math.max(fl,s));o(String(c)),c!==e.quantity&&n?.(e.id,c)}function l(s){s.stopPropagation()}return n?(0,pd.jsx)("input",{type:"text",inputMode:"numeric",className:"lmde-qty",value:r,size:2,maxLength:2,title:`Quantidade entre ${fl} e ${pl}`,"aria-label":`quantidade de ${t}`,onPointerDown:l,onClick:l,onChange:s=>o(s.target.value.replace(/\D/g,"")),onBlur:i,onKeyDown:s=>{s.stopPropagation(),s.key==="Enter"?s.currentTarget.blur():s.key==="Escape"&&(a.current=!0,s.currentTarget.blur())}}):(0,pd.jsx)("span",{className:"lmde-qty lmde-qty--static","aria-label":`quantidade de ${t}`,children:e.quantity})}var Ct=P(te(),1);function Pg(e){return`https://www.ligamagic.com.br/?view=cards/card&card=${encodeURIComponent(e.name).replace(/%20/g,"+")}`}function Ng(e){return`https://scryfall.com/search?q=${encodeURIComponent(`!"${e.name}"`)}`}function kb(e){navigator.clipboard?.writeText(e)}function Cb(e){window.open(e,"_blank","noopener,noreferrer")}function zg(e,t){let{nameLanguage:n="en",onMove:r,onRemove:o,onQuantityChange:a,copyText:i=kb,openPage:l=Cb}=t,s=Fe(e,n);return{quantity:a!==void 0&&!Qr(e.zone)?[{label:"Aumentar quantidade",run:()=>a(e.id,e.quantity+1),disabled:e.quantity>=pl},{label:"Diminuir quantidade",run:()=>a(e.id,e.quantity-1),disabled:e.quantity<=fl}]:[],move:al.filter(m=>m!==e.zone).map(m=>({label:`Mover para ${Xt[m]}`,run:()=>r(e.id,m)})),links:[{label:"Copiar nome",run:()=>i(s)},{label:"Ver na LigaMagic",run:()=>l(Pg(e))},{label:"Ver no Scryfall",run:()=>l(Ng(e))}],remove:[{label:"Excluir",run:()=>o(e.id),danger:!0}]}}var Mt=P(R(),1),hl=8;function yl({name:e,className:t,onOpen:n}){return(0,Mt.jsx)("button",{type:"button",className:t,"aria-label":`A\xE7\xF5es para ${e}`,"aria-haspopup":"menu",title:"A\xE7\xF5es da carta",onPointerDown:r=>r.stopPropagation(),onClick:r=>{r.stopPropagation();let o=r.currentTarget.getBoundingClientRect();n(o.left,o.bottom+4)},children:"\u22EE"})}var _b="button, input, select, textarea, a, label";function vl(e){let t=e.target;if(!(t instanceof Element))return!1;let n=t.closest(_b);return n===null||!e.currentTarget.contains(n)}function bl(e){if(e.clientX!==0||e.clientY!==0)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+16,y:t.top+t.height/2}}function Rg({card:e,x:t,y:n,nameLanguage:r="en",onMove:o,onRemove:a,onQuantityChange:i,copyText:l,openPage:s,onClose:c}){let m=(0,Ct.useRef)(null),[u,g]=(0,Ct.useState)({left:t,top:n});(0,Ct.useLayoutEffect)(()=>{let d=m.current;if(!d)return;let p=d.getBoundingClientRect(),y=window.innerWidth-p.width-hl,x=window.innerHeight-p.height-hl;g({left:Math.max(hl,Math.min(t,y)),top:Math.max(hl,Math.min(n,x))})},[t,n]),(0,Ct.useEffect)(()=>{m.current?.querySelector("[role='menuitem']:not(:disabled)")?.focus()},[]),(0,Ct.useEffect)(()=>{function d(p){let y=m.current;y&&p.composedPath().includes(y)||c()}return window.addEventListener("pointerdown",d,!0),window.addEventListener("scroll",c,!0),window.addEventListener("resize",c),window.addEventListener("blur",c),()=>{window.removeEventListener("pointerdown",d,!0),window.removeEventListener("scroll",c,!0),window.removeEventListener("resize",c),window.removeEventListener("blur",c)}},[c]);function h(d){let p=Array.from(m.current?.querySelectorAll("[role='menuitem']:not(:disabled)")??[]),y=p.indexOf(d.target);d.key==="Escape"||d.key==="Tab"?(d.preventDefault(),c()):d.key==="ArrowDown"?(d.preventDefault(),p[(y+1)%p.length]?.focus()):d.key==="ArrowUp"?(d.preventDefault(),p[(y-1+p.length)%p.length]?.focus()):d.key==="Home"?(d.preventDefault(),p[0]?.focus()):d.key==="End"&&(d.preventDefault(),p[p.length-1]?.focus())}let w=Fe(e,r),v=zg(e,{nameLanguage:r,onMove:o,onRemove:a,onQuantityChange:i,copyText:l,openPage:s}),I=[v.quantity,v.move,v.links,v.remove].filter(d=>d.length>0);function f(d){d.run(),c()}return(0,Mt.jsxs)("div",{ref:m,className:"lmde-context-menu",role:"menu","aria-label":`A\xE7\xF5es para ${w}`,style:{left:u.left,top:u.top},onKeyDown:h,onContextMenu:d=>d.preventDefault(),children:[(0,Mt.jsx)("div",{className:"lmde-context-menu__title","aria-hidden":"true",children:w}),I.map((d,p)=>(0,Mt.jsxs)(Ct.Fragment,{children:[p>0&&(0,Mt.jsx)(Ib,{}),d.map(y=>(0,Mt.jsx)(Sb,{danger:y.danger,disabled:y.disabled,onClick:()=>f(y),children:y.label},y.label))]},p))]})}function Sb({children:e,onClick:t,disabled:n,danger:r}){return(0,Mt.jsx)("button",{type:"button",role:"menuitem",className:`lmde-context-menu__item${r?" lmde-context-menu__item--danger":""}`,disabled:n,onClick:t,children:e})}function Ib(){return(0,Mt.jsx)("div",{className:"lmde-context-menu__separator",role:"separator"})}var ae=P(R(),1),Mg="O LigaMagic n\xE3o reconheceu esta linha";function Tg({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:o,onRemove:a,onPriceChange:i,onOpenMenu:l}){let s=Fe(e,r),c=or(e.name),m=dl(e.id);return(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsx)(gl,{card:e,name:s,onQuantityChange:Qr(e.zone)?void 0:o}),t&&(0,ae.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),m&&(0,ae.jsx)("span",{className:"lmde-card__flag",role:"img",title:Mg,"aria-label":Mg,children:"!"}),(0,ae.jsx)("span",{className:"lmde-card__name",title:s,children:s}),e.enrichment?.faceManaCosts?(0,ae.jsx)(va,{symbolGroups:e.enrichment.faceManaCosts}):(0,ae.jsx)(va,{symbols:e.pageManaCostSymbols??e.enrichment?.manaCost}),!c&&(0,ae.jsx)(ml,{card:e,name:s,overBudget:n,className:"lmde-card__price",title:n?"Conta para o deck estar acima do limite de or\xE7amento":void 0,onPriceChange:i}),l&&(0,ae.jsx)(yl,{name:s,className:"lmde-card__menu",onOpen:l})]})}function Db({card:e,x:t,y:n,nameLanguage:r="en"}){let{imageUrl:o,unresolved:a}=Xr(e),i=Fe(e,r);return(0,ae.jsx)("div",{className:"lmde-hover-preview",style:{left:t,top:n},children:o?(0,ae.jsx)("img",{src:o,alt:i,className:"lmde-tile__img"}):(0,ae.jsx)("div",{className:`lmde-tile__placeholder${a?" lmde-tile__placeholder--unresolved":""}`,children:i})})}function xl({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:o,onRemove:a,onPriceChange:i,className:l,onContextMenu:s,onTap:c,onHover:m,dragOverlay:u}){let[g,h]=(0,Ag.useState)(null);if(u)return(0,ae.jsx)("div",{className:`lmde-card${l?` ${l}`:""}`,children:(0,ae.jsx)(Tg,{card:e,illegal:t,overBudget:n,nameLanguage:r})});let{attributes:w,listeners:v,setNodeRef:I,isDragging:f,transform:d,transition:p}=ol({id:e.id,data:{card:e}}),y={transform:Ye.Transform.toString(d),transition:p};return(0,ae.jsxs)("div",{ref:I,className:`lmde-card${f?" lmde-card--dragging":""}${l?` ${l}`:""}`,style:y,...v,...w,onClick:c?x=>vl(x)&&c(e):void 0,onContextMenu:s?x=>{x.preventDefault();let{x:C,y:k}=bl(x);s(e,C,k)}:void 0,onPointerEnter:x=>m?m(e):h({x:x.clientX,y:x.clientY}),onPointerMove:m?void 0:x=>h({x:x.clientX,y:x.clientY}),onPointerLeave:m?void 0:()=>h(null),children:[(0,ae.jsx)(Tg,{card:e,illegal:t,overBudget:n,nameLanguage:r,onQuantityChange:o,onRemove:a,onPriceChange:i,onOpenMenu:s?(x,C)=>s(e,x,C):void 0}),g&&!f&&(0,ae.jsx)(Db,{card:e,x:g.x,y:g.y,nameLanguage:r})]})}var ue=P(R(),1),Ug="O LigaMagic n\xE3o reconheceu esta linha";function Og({card:e,variant:t,illegal:n,overBudget:r,nameLanguage:o="en",onQuantityChange:a,onRemove:i,onPriceChange:l,onOpenMenu:s}){let{imageUrl:c,unresolved:m}=Xr(e),u=Fe(e,o),g=or(e.name),h=dl(e.id);return(0,ue.jsxs)(ue.Fragment,{children:[(0,ue.jsxs)("div",{className:"lmde-tile__art",children:[c?(0,ue.jsx)("img",{src:c,alt:u,className:"lmde-tile__img"}):(0,ue.jsx)("div",{className:`lmde-tile__placeholder${m?" lmde-tile__placeholder--unresolved":""}`,children:u}),t!=="full"&&e.quantity>1&&(0,ue.jsxs)("span",{className:"lmde-tile__qty-badge","aria-label":`${e.quantity} c\xF3pias`,children:[e.quantity,"x"]}),n&&(0,ue.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),h&&(0,ue.jsx)("span",{className:"lmde-card__flag",role:"img",title:Ug,"aria-label":Ug,children:"!"}),s&&(0,ue.jsx)(yl,{name:u,className:"lmde-tile__menu",onOpen:s})]}),t==="full"&&(0,ue.jsxs)("div",{className:"lmde-tile__footer",children:[(0,ue.jsx)(gl,{card:e,name:u,onQuantityChange:Qr(e.zone)?void 0:a}),!g&&(0,ue.jsx)(ml,{card:e,name:u,overBudget:r,className:"lmde-tile__price",as:"div",onPriceChange:l})]})]})}function wl({card:e,variant:t="full",illegal:n,overBudget:r,nameLanguage:o="en",onQuantityChange:a,onRemove:i,onPriceChange:l,className:s,onContextMenu:c,onTap:m,dragOverlay:u,onHover:g}){let h=`${t!=="full"?` lmde-tile--${t}`:""}${n&&t!=="full"?" lmde-tile--illegal":""}`;if(u)return(0,ue.jsx)("div",{className:`lmde-tile${h}${s?` ${s}`:""}`,children:(0,ue.jsx)(Og,{card:e,variant:t,illegal:n,overBudget:r,nameLanguage:o})});let{attributes:w,listeners:v,setNodeRef:I,isDragging:f,transform:d,transition:p}=ol({id:e.id,data:{card:e}}),y={transform:Ye.Transform.toString(d),transition:p};return(0,ue.jsx)("div",{ref:I,className:`lmde-tile${h}${f?" lmde-tile--dragging":""}${s?` ${s}`:""}`,style:y,onPointerEnter:g?()=>g(e):void 0,...v,...w,onClick:m?x=>vl(x)&&m(e):void 0,onContextMenu:c?x=>{x.preventDefault();let{x:C,y:k}=bl(x);c(e,C,k)}:void 0,children:(0,ue.jsx)(Og,{card:e,variant:t,illegal:n,overBudget:r,nameLanguage:o,onQuantityChange:a,onRemove:i,onPriceChange:l,onOpenMenu:c?(x,C)=>c(e,x,C):void 0})})}var A=P(R(),1);function Lb(e,t){return e==="type"?ll[t]??t:e==="color"?sl[t]??t:t}function Eb({collapsed:e}){return(0,A.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 10 10","aria-hidden":"true",className:`lmde-zone__chevron-icon${e?" lmde-zone__chevron-icon--collapsed":""}`,children:(0,A.jsx)("path",{d:"M1 3 L5 7 L9 3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}function gd(e){return e==="visual"||e==="compact"}function hd(e){return e==="stacks"?"stack":e==="compact"?"compact":"full"}var Pb=()=>null,Nb={list:og,visual:pa,stacks:Pb,compact:pa},zb={list:"lmde-group__cards",visual:"lmde-tile-grid",stacks:"lmde-stack",compact:"lmde-tile-grid lmde-tile-grid--compact"},Rb={list:"lmde-zone__dropzone--columns",visual:"lmde-zone__dropzone--visual",stacks:"lmde-zone__dropzone--stacks",compact:"lmde-zone__dropzone--visual"},Xt={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro",mainDeck:"Main Deck",sideboard:"Sideboard",maybeboard:"Maybeboard"};function Bg({label:e,cards:t,blocked:n,gap:r,...o}){let a=o.viewMode!=="list";return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)("div",{className:"lmde-group__label",children:[e,(0,A.jsxs)("span",{className:"lmde-group__count",children:["(",t.reduce((i,l)=>i+l.quantity,0),")"]}),n&&(0,A.jsx)("span",{className:"lmde-group__hint",role:"status",children:"n\xE3o muda de grupo"})]}),(0,A.jsx)(lg,{items:t.map(i=>i.id),strategy:Nb[o.viewMode],children:(0,A.jsx)("div",{className:zb[o.viewMode],children:t.map(i=>{let l={card:i,illegal:o.illegalCardIds?.has(i.id),overBudget:!!o.isDeckOverBudget&&cd(i),nameLanguage:o.nameLanguage,onQuantityChange:o.onQuantityChange,onRemove:o.onRemoveCard,onPriceChange:o.onPriceChange,onContextMenu:o.onCardContextMenu,onTap:o.onCardTap,onHover:o.onCardHover},s=r?.cardId===i.id?`lmde-insert-mark lmde-insert-mark--${r.after?"after":"before"}`:void 0;return a?(0,A.jsx)(wl,{...l,variant:hd(o.viewMode),className:s},i.id):(0,A.jsx)(xl,{...l,className:s},i.id)})})})]})}function Mb({group:e,feedback:t,...n}){let{setNodeRef:r,isOver:o}=fa({id:e.zone}),a=o||t.kind==="move"&&t.toZone===e.zone;return(0,A.jsxs)("div",{ref:r,className:`lmde-group lmde-group--lead${a?" lmde-group--active":""}`,"data-zone":e.zone,children:[(0,A.jsx)(Bg,{...n,label:Xt[e.zone],cards:e.cards}),e.cards.length===0&&(0,A.jsxs)("p",{className:"lmde-group__empty",children:['Arraste uma carta para c\xE1 ou use "Mover para ',Xt[e.zone],'".']}),e.error&&(0,A.jsx)("div",{className:"lmde-zone__error",children:e.error})]})}function Fg({zone:e,cards:t,error:n,illegalCardIds:r,isDeckOverBudget:o,viewMode:a="list",groupingAxis:i="type",sortAxis:l="cmc",nameLanguage:s="en",sortNameLanguage:c="en",onQuantityChange:m,onRemoveCard:u,onPriceChange:g,onCardContextMenu:h,onCardTap:w,onCardHover:v,leadGroups:I=[],collapsed:f=!1,onToggleCollapse:d}){let{setNodeRef:p,isOver:y}=fa({id:e}),{active:x,over:C}=rr(),k=gd(a),[,S]=(0,jg.useState)(!1),E=$=>S(ha($.active.rect.current.translated,$.over?.rect,k));rd({onDragMove:E,onDragOver:E});let D=gg(x?.data.current?.card,C?.data.current?.card,i,ha(x?.rect?.current?.translated,C?.rect,k)),N=D.kind==="move"&&D.toZone===e?D.gap:void 0,me=y||D.kind==="move"&&D.toZone===e,fe=ga(t,i,l,c),Te=t.reduce(($,ke)=>$+ke.quantity,0),mt={illegalCardIds:r,isDeckOverBudget:o,viewMode:a,nameLanguage:s,onQuantityChange:m,onRemoveCard:u,onPriceChange:g,onCardContextMenu:h,onCardTap:w,onCardHover:v},ft=I.filter($=>$.cards.length>0||$.showWhenEmpty),pe=(0,A.jsxs)("span",{className:"lmde-zone__title",children:[Xt[e],(0,A.jsxs)("span",{className:"lmde-zone__count",children:["(",Te,")"]})]});return(0,A.jsxs)("section",{ref:f?p:void 0,className:`lmde-zone${f?" lmde-zone--collapsed":""}${f&&me?" lmde-zone--drop-active":""}`,"data-zone":e,children:[d?(0,A.jsxs)("button",{type:"button",className:"lmde-zone__header lmde-zone__header--toggle","aria-expanded":!f,"aria-label":f?`expandir ${Xt[e]}`:`recolher ${Xt[e]}`,title:f?`Expandir ${Xt[e]}`:`Recolher ${Xt[e]}`,onClick:d,children:[pe,(0,A.jsx)("span",{className:"lmde-zone__toggle","aria-hidden":"true",children:(0,A.jsx)("span",{className:"lmde-zone__chevron",children:(0,A.jsx)(Eb,{collapsed:f})})})]}):(0,A.jsx)("div",{className:"lmde-zone__header",children:pe}),n&&(0,A.jsx)("div",{className:"lmde-zone__error",children:n}),!f&&(0,A.jsxs)("div",{ref:p,className:`lmde-zone__dropzone${me?" lmde-zone__dropzone--active":""} ${Rb[a]}`,children:[fe.length===0&&ft.length===0&&(0,A.jsxs)("p",{className:"lmde-zone__empty",children:["Nenhuma carta nesta zona.",(0,A.jsx)("span",{className:"lmde-zone__empty-hint",children:"Arraste cartas para c\xE1 ou adicione pela busca."})]}),ft.map($=>(0,A.jsx)(Mb,{group:$,feedback:D,...mt},$.zone)),fe.map($=>{let ke=D.kind==="blocked"&&D.zone===e&&D.groupKey===$.type;return(0,A.jsx)("div",{className:`lmde-group${ke?" lmde-group--blocked":""}`,children:(0,A.jsx)(Bg,{...mt,label:Lb(i,$.type),cards:$.cards,blocked:ke,gap:N&&$.cards.some(Y=>Y.id===N.cardId)?N:void 0})},$.type)})]})]})}var Kg=P(te(),1);var ba=7,to={name:"",colors:[],cmc:[],types:[],priceMin:"",priceMax:""};function kl(e){let t=e.replace(/R\$/i,"").trim().replace(",",".");if(!t)return;let n=Number(t);return Number.isFinite(n)&&n>=0?n:void 0}function Tb(e,t){let n=t.trim().toLowerCase();return n?e.name.toLowerCase().includes(n)||(e.pageNamePt?.toLowerCase().includes(n)??!1):!0}function yd(e){return[e.name.trim()!=="",e.colors.length>0,e.cmc.length>0,e.types.length>0,kl(e.priceMin)!==void 0||kl(e.priceMax)!==void 0].filter(Boolean).length}function qg(e){return yd(e)>0}function Ab(e,t){if(t.length===0)return!0;let n=e.enrichment?.colorIdentity;return n?n.length===0?t.includes("C"):n.some(r=>t.includes(r)):!1}function Ub(e,t){if(t.length===0)return!0;let n=e.enrichment?.cmc;if(n===void 0)return!1;let r=Math.min(Math.floor(n),ba);return t.includes(r)}function Ob(e,t){if(t.length===0)return!0;let n=e.enrichment?.typeLine;return n?t.some(r=>r==="Other"?ar(n)==="Other":n.includes(r)):!1}function jb(e,t,n){let r=kl(t),o=kl(n);if(r===void 0&&o===void 0)return!0;let a=e.pageLowestPrice;return a===void 0?!1:(r===void 0||a>=r)&&(o===void 0||a<=o)}function Gg(e,t){return Tb(e,t.name)&&Ab(e,t.colors)&&Ub(e,t.cmc)&&Ob(e,t.types)&&jb(e,t.priceMin,t.priceMax)}var no=P(R(),1);function Vg({card:e,nameLanguage:t="en"}){if(!e)return(0,no.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta",children:(0,no.jsx)("div",{className:"lmde-preview__placeholder",children:"Passe o mouse sobre uma carta para v\xEA-la aqui."})});let{imageUrl:n,unresolved:r}=Xr(e),o=Fe(e,t);return(0,no.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta","data-card-id":e.id,children:n?(0,no.jsx)("img",{src:n,alt:o,className:"lmde-preview__img"}):(0,no.jsx)("div",{className:`lmde-preview__placeholder${r?" lmde-preview__placeholder--unresolved":""}`,children:o})})}var Bb={Colorless:"var(--lmde-mana-c)",White:"var(--lmde-mana-w)",Blue:"var(--lmde-mana-u)",Black:"var(--lmde-mana-b)",Red:"var(--lmde-mana-r)",Green:"var(--lmde-mana-g)",Multicolor:"var(--lmde-mana-gold)"},Fb="var(--lmde-line)";function $g(e){return Bb[e]??Fb}function vd(e){return e.filter(t=>t.zone==="mainDeck")}function Wg(e){let t=new Map;for(let n of vd(e)){let r=n.enrichment?.cmc;r!==void 0&&ar(n.enrichment?.typeLine)!=="Land"&&t.set(r,(t.get(r)??0)+n.quantity)}return[...t.entries()].sort(([n],[r])=>n-r).map(([n,r])=>({label:String(n),count:r}))}var Cl="Land",qb="Terrenos";function Hg(e){let t=new Map;for(let r of vd(e)){if(!r.enrichment)continue;let o=ar(r.enrichment.typeLine)==="Land"?Cl:cl(r.enrichment.colorIdentity);t.set(o,(t.get(o)??0)+r.quantity)}return["Colorless","White","Blue","Black","Red","Green","Multicolor",Cl].filter(r=>t.has(r)).map(r=>({label:r===Cl?qb:sl[r]??r,count:t.get(r),color:r===Cl?"var(--lmde-mana-land)":$g(r)}))}function Zg(e){let t=new Map;for(let n of vd(e)){if(!n.enrichment)continue;let r=ar(n.enrichment.typeLine);t.set(r,(t.get(r)??0)+n.quantity)}return Kr.filter(n=>t.has(n)).map(n=>({label:ug[n],count:t.get(n)}))}var _t=P(R(),1);function _l({title:e,buckets:t}){let n=Math.max(1,...t.map(r=>r.count));return(0,_t.jsxs)("div",{className:"lmde-chart",children:[(0,_t.jsx)("div",{className:"lmde-chart__title",children:e}),t.length===0?(0,_t.jsx)("p",{className:"lmde-chart__empty",children:"Ainda sem cartas no Main Deck"}):(0,_t.jsx)("div",{className:"lmde-chart__rows",role:"table","aria-label":e,children:t.map(r=>(0,_t.jsxs)("div",{className:"lmde-chart__row",role:"row",children:[(0,_t.jsx)("span",{className:"lmde-chart__label",role:"cell",children:r.label}),(0,_t.jsx)("div",{className:"lmde-chart__track",role:"cell",children:(0,_t.jsx)("div",{className:"lmde-chart__bar",style:{width:`${r.count/n*100}%`,backgroundColor:r.color}})}),(0,_t.jsx)("span",{className:"lmde-chart__count",role:"cell",children:r.count})]},r.label))})]})}var ro=P(R(),1);function Qg({cards:e}){return(0,ro.jsxs)("section",{className:"lmde-charts","aria-label":"Gr\xE1ficos do Main Deck",children:[(0,ro.jsx)(_l,{title:"Curva de Mana",buckets:Wg(e)}),(0,ro.jsx)(_l,{title:"Cor",buckets:Hg(e)}),(0,ro.jsx)(_l,{title:"Tipo",buckets:Zg(e)})]})}var En=P(R(),1);function Yg({cards:e,zoneError:t,illegalCardIds:n,isDeckOverBudget:r,viewMode:o,groupingAxis:a,sortAxis:i,sortNameLanguage:l,nameLanguage:s,filter:c=to,collapsedZones:m,onToggleCollapse:u,hasCommander:g=!1,onQuantityChange:h,onRemoveCard:w,onPriceChange:v,onCardContextMenu:I,onCardTap:f}){let[d,p]=(0,Kg.useState)(),y=sd(e),x=sd(e.filter(E=>Gg(E,c))),C=e.find(E=>E.id===d)??y.comandante[0]??y.comandanteParceiro[0]??y.mainDeck[0],k=E=>t?.zone===E?t.message:void 0;function S(E,D){return(0,En.jsx)(Fg,{zone:E,cards:x[E],error:k(E),illegalCardIds:n,isDeckOverBudget:r,viewMode:o,groupingAxis:a,sortAxis:i,sortNameLanguage:l,nameLanguage:s,onQuantityChange:h,onRemoveCard:w,onPriceChange:v,onCardContextMenu:I,onCardTap:f,onCardHover:N=>p(N.id),collapsed:m.has(E),onToggleCollapse:()=>u(E),...D})}return(0,En.jsxs)("div",{className:"lmde-tab__main-row",children:[(0,En.jsxs)("aside",{className:"lmde-tab__side",children:[(0,En.jsx)(Vg,{card:C,nameLanguage:s}),(0,En.jsx)(Qg,{cards:e})]}),(0,En.jsxs)("div",{className:"lmde-tab__deck-list",children:[S("mainDeck",{leadGroups:[{zone:"comandante",cards:x.comandante,error:k("comandante"),showWhenEmpty:g&&!qg(c)},{zone:"comandanteParceiro",cards:x.comandanteParceiro,error:k("comandanteParceiro")}]}),S("sideboard",{}),S("maybeboard",{})]})]})}var Tt=P(te(),1);var U=P(R(),1),Gb=[{color:"W",label:"Branco"},{color:"U",label:"Azul"},{color:"B",label:"Preto"},{color:"R",label:"Vermelho"},{color:"G",label:"Verde"},{color:"C",label:"Incolor"}],Vb=Array.from({length:ba+1},(e,t)=>t);function $b(){return(0,U.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:(0,U.jsx)("path",{d:"M1 2h12L8.5 7.5V12l-3 1.2V7.5z",fill:"currentColor"})})}function bd(e,t){return e.includes(t)?e.filter(n=>n!==t):[...e,t]}function Xg({filter:e,onFilterChange:t}){let[n,r]=(0,Tt.useState)(!1),o=(0,Tt.useRef)(null),a=(0,Tt.useRef)(null),i=(0,Tt.useRef)(null),l=(0,Tt.useId)(),s=yd(e),c=u=>t({...e,...u});(0,Tt.useEffect)(()=>{if(!n)return;i.current?.focus();function u(g){let h=o.current;h&&g.composedPath().includes(h)||r(!1)}return window.addEventListener("pointerdown",u,!0),()=>window.removeEventListener("pointerdown",u,!0)},[n]);function m(u){u.key==="Escape"&&(u.preventDefault(),r(!1),a.current?.focus())}return(0,U.jsxs)("div",{className:"lmde-filter",ref:o,onKeyDown:n?m:void 0,children:[(0,U.jsxs)("button",{ref:a,type:"button",className:`lmde-filter__button${s>0?" lmde-filter__button--active":""}`,"aria-expanded":n,"aria-controls":n?l:void 0,"aria-label":s>0?`Filtros (${s} em uso)`:"Filtros",onClick:()=>r(u=>!u),children:[(0,U.jsx)($b,{}),"Filtros",s>0&&(0,U.jsx)("span",{className:"lmde-filter__count","aria-hidden":"true",children:s})]}),n&&(0,U.jsxs)("div",{className:"lmde-filter__panel",id:l,role:"dialog","aria-label":"Filtrar cartas do deck",children:[(0,U.jsxs)("label",{className:"lmde-filter__section",children:[(0,U.jsx)("span",{className:"lmde-filter__heading",children:"Nome"}),(0,U.jsx)("input",{ref:i,type:"search",className:"lmde-filter__text",placeholder:"Parte do nome, em ingl\xEAs ou portugu\xEAs","aria-label":"Filtrar cartas do deck por nome",value:e.name,onChange:u=>c({name:u.target.value})})]}),(0,U.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,U.jsx)("legend",{className:"lmde-filter__heading",children:"Cor"}),(0,U.jsx)("div",{className:"lmde-filter__chips",children:Gb.map(({color:u,label:g})=>(0,U.jsx)("button",{type:"button",className:"lmde-filter__chip lmde-filter__chip--mana","aria-pressed":e.colors.includes(u),"aria-label":g,title:g,onClick:()=>c({colors:bd(e.colors,u)}),children:(0,U.jsx)(va,{symbols:[u]})},u))})]}),(0,U.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,U.jsx)("legend",{className:"lmde-filter__heading",children:"Custo de mana"}),(0,U.jsx)("div",{className:"lmde-filter__chips",children:Vb.map(u=>(0,U.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.cmc.includes(u),"aria-label":u===ba?`Custo ${u} ou mais`:`Custo ${u}`,onClick:()=>c({cmc:bd(e.cmc,u)}),children:u===ba?`${u}+`:u},u))})]}),(0,U.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,U.jsx)("legend",{className:"lmde-filter__heading",children:"Tipo"}),(0,U.jsx)("div",{className:"lmde-filter__chips",children:Kr.map(u=>(0,U.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.types.includes(u),onClick:()=>c({types:bd(e.types,u)}),children:ll[u]},u))})]}),(0,U.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,U.jsx)("legend",{className:"lmde-filter__heading",children:"Valor (R$)"}),(0,U.jsxs)("div",{className:"lmde-filter__range",children:[(0,U.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xEDn.","aria-label":"Valor m\xEDnimo, em reais",value:e.priceMin,onChange:u=>c({priceMin:u.target.value})}),(0,U.jsx)("span",{"aria-hidden":"true",children:"at\xE9"}),(0,U.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xE1x.","aria-label":"Valor m\xE1ximo, em reais",value:e.priceMax,onChange:u=>c({priceMax:u.target.value})})]})]}),(0,U.jsx)("div",{className:"lmde-filter__footer",children:(0,U.jsx)("button",{type:"button",className:"lmde-filter__clear",disabled:s===0,onClick:()=>t(to),children:"Limpar filtros"})})]})]})}var M=P(R(),1),Wb={type:"Tipo",color:"Cor",cmc:"Custo de Mana"},Hb={cmc:"Custo de Mana",name:"Nome",color:"Cor",price:"Valor (R$)"};function Zb(){return(0,M.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:[(0,M.jsx)("rect",{x:"1",y:"2",width:"12",height:"2",rx:"1",fill:"currentColor"}),(0,M.jsx)("rect",{x:"1",y:"6",width:"12",height:"2",rx:"1",fill:"currentColor"}),(0,M.jsx)("rect",{x:"1",y:"10",width:"12",height:"2",rx:"1",fill:"currentColor"})]})}function Qb(){return(0,M.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:[(0,M.jsx)("rect",{x:"1",y:"1",width:"5",height:"5",rx:"1",fill:"currentColor"}),(0,M.jsx)("rect",{x:"8",y:"1",width:"5",height:"5",rx:"1",fill:"currentColor"}),(0,M.jsx)("rect",{x:"1",y:"8",width:"5",height:"5",rx:"1",fill:"currentColor"}),(0,M.jsx)("rect",{x:"8",y:"8",width:"5",height:"5",rx:"1",fill:"currentColor"})]})}function Kb(){return(0,M.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:[(0,M.jsx)("rect",{x:"1",y:"1",width:"5",height:"2.5",rx:"0.75",fill:"currentColor"}),(0,M.jsx)("rect",{x:"1",y:"4.5",width:"5",height:"2.5",rx:"0.75",fill:"currentColor"}),(0,M.jsx)("rect",{x:"1",y:"8",width:"5",height:"5",rx:"1",fill:"currentColor"}),(0,M.jsx)("rect",{x:"8",y:"1",width:"5",height:"2.5",rx:"0.75",fill:"currentColor"}),(0,M.jsx)("rect",{x:"8",y:"4.5",width:"5",height:"8.5",rx:"1",fill:"currentColor"})]})}function Yb(){return(0,M.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:[1,5.25,9.5].flatMap(e=>[1,5.25,9.5].map(t=>(0,M.jsx)("rect",{x:t,y:e,width:"3.5",height:"3.5",rx:"0.75",fill:"currentColor"},`${t}-${e}`)))})}var Xb=[{mode:"list",label:"Ver em lista",Icon:Zb},{mode:"visual",label:"Ver em modo visual",Icon:Qb},{mode:"stacks",label:"Ver em pilhas",Icon:Kb},{mode:"compact",label:"Ver em grade compacta",Icon:Yb}];function Jg(e){return(0,M.jsxs)("div",{className:"lmde-toolbar",children:[(0,M.jsx)(Xg,{filter:e.filter,onFilterChange:e.onFilterChange}),(0,M.jsxs)("div",{className:"lmde-tab__view-toggle",role:"group","aria-label":"Modo de visualiza\xE7\xE3o",children:[(0,M.jsx)("span",{className:"lmde-tab__view-toggle-label",children:"Visualiza\xE7\xE3o"}),Xb.map(({mode:t,label:n,Icon:r})=>(0,M.jsx)("button",{type:"button","aria-pressed":e.viewMode===t,"aria-label":n,title:n,onClick:()=>e.onViewModeChange(t),children:(0,M.jsx)(r,{})},t))]}),(0,M.jsxs)("label",{className:"lmde-tab__grouping",children:[(0,M.jsx)("span",{className:"lmde-tab__grouping-text",children:"Agrupar por"}),(0,M.jsx)("select",{value:e.groupingAxis,onChange:t=>e.onGroupingAxisChange(t.target.value),children:Object.entries(Wb).map(([t,n])=>(0,M.jsx)("option",{value:t,children:n},t))})]}),(0,M.jsxs)("label",{className:"lmde-tab__grouping",children:[(0,M.jsx)("span",{className:"lmde-tab__grouping-text",children:"Ordenar por"}),(0,M.jsx)("select",{value:e.sortAxis,onChange:t=>e.onSortAxisChange(t.target.value),children:Object.entries(Hb).map(([t,n])=>(0,M.jsx)("option",{value:t,children:n},t))})]}),e.showResync&&(0,M.jsx)("button",{type:"button",className:"lmde-tab__resync-sort",title:"Redefine a ordena\xE7\xE3o para o eixo ativo, descartando a ordem manual","aria-label":"Redefinir ordena\xE7\xE3o para o eixo ativo",onClick:e.onResync,children:"\u21BB"}),e.search&&(0,M.jsx)("div",{className:"lmde-toolbar__end",children:e.search})]})}var Je=P(R(),1);function eh(){return(0,Je.jsxs)("span",{className:"lmde-legality__as-of",children:["Lista de banidos do Duel atualizada em ",kg]})}function th({legality:e,format:t}){let n=t.legality.kind==="duel500-banlist";if(e.status==="unchecked")return(0,Je.jsxs)("div",{className:"lmde-legality lmde-legality--unchecked",children:[(0,Je.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),"Legalidade n\xE3o verificada neste formato"]});if(e.status==="unknown")return(0,Je.jsxs)("div",{className:"lmde-legality lmde-legality--unknown",children:[(0,Je.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),"N\xE3o foi poss\xEDvel verificar a legalidade \u2014 o Scryfall est\xE1 inacess\xEDvel"]});let r=e.illegalCardIds.size;return r===0?(0,Je.jsxs)("div",{className:"lmde-legality",children:[(0,Je.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),"Nenhuma carta ilegal",n&&(0,Je.jsx)(eh,{})]}):(0,Je.jsxs)("div",{className:"lmde-legality lmde-legality--illegal",children:[(0,Je.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),r," ",r===1?"carta ilegal":"cartas ilegais",n&&(0,Je.jsx)(eh,{})]})}var oh=P(te(),1),Jt=P(R(),1);function Pn(e){return`R$${e.toFixed(2).replace(".",",")}`}function Jb(e,t){return`${Math.round(e/t*100)}%`}function nh(e){if(e!==0)return`${e} ${e===1?"carta sem pre\xE7o":"cartas sem pre\xE7o"}`}function rh({amount:e,state:t,details:n,label:r,className:o}){let a=(0,oh.useId)(),i=n.filter(l=>!!l);return(0,Jt.jsxs)("div",{className:`lmde-total lmde-total--${t} ${o}`,tabIndex:0,"aria-label":r,"aria-describedby":a,children:[(0,Jt.jsx)("span",{className:"lmde-total__amount",children:e}),(0,Jt.jsx)("span",{className:"lmde-total__tip",role:"tooltip",id:a,children:i.map(l=>(0,Jt.jsx)("span",{className:"lmde-total__tip-line",children:l},l))})]})}function ah({budget:e,value:t}){return(0,Jt.jsxs)("div",{className:"lmde-totals",children:[e&&(0,Jt.jsx)(rh,{className:"lmde-total--value",amount:Pn(e.total),state:e.isOverCap?"over":"ok",label:`Valor total: ${Pn(e.total)} de ${Pn(e.cap)}`,details:[`${Jb(e.total,e.cap)} do limite de ${Pn(e.cap)}`,e.isOverCap?`${Pn(e.overAmount)} acima do limite`:`${Pn(e.cap-e.total)} restantes`,nh(e.cardsMissingPrice.length)]}),t&&(0,Jt.jsx)(rh,{className:"lmde-total--value",amount:Pn(t.total),state:"neutral",label:`Valor total: ${Pn(t.total)}`,details:["Valor total do deck","Este formato n\xE3o tem limite de valor",nh(t.cardsMissingPrice.length)]})]})}var wd=P(te(),1);var ex=new Set(["comandante","comandanteParceiro"]),tx={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro"};function nx(e){return`${tx[e]} j\xE1 tem um comandante. Apenas um comandante parceiro pode ser adicionado, e somente no slot Comandante Parceiro.`}function ih(e,t,n){let r=e.find(o=>o.id===t);return r?r.zone===n?{cards:e}:ex.has(n)&&e.find(a=>a.zone===n&&a.id!==t)?{cards:e,error:nx(n)}:{cards:e.map(o=>o.id===t?{...o,zone:n}:o)}:{cards:e,error:"Carta n\xE3o encontrada."}}function lh(e,t,n){let r=Math.max(0,Math.floor(n));return e.map(o=>o.id===t?{...o,quantity:r}:o)}function sh(e,t,n){return n!==void 0&&(Number.isNaN(n)||n<0)?e:e.map(r=>{if(r.id!==t)return r;let{manualPrice:o,...a}=r;return n===void 0?{...a,pageLowestPrice:void 0}:{...a,pageLowestPrice:n,manualPrice:!0}})}function ch(e,t){return e.filter(n=>n.id!==t)}function dh(e,t,n,r){let o=new Map(r.map((a,i)=>[a,i]));return e.map(a=>{let i=o.get(a.id);return i===void 0?a:{...a,customOrder:{axis:t,groupKey:n,rank:i}}})}function uh(e){return e.map(t=>{if(t.customOrder===void 0)return t;let{customOrder:n,...r}=t;return r})}var le=e=>({kind:"scryfall",key:e}),xa={kind:"none"};function et(e,t,n,r,o){return{ligamagicId:e,label:t,legality:n,singleton:!0,cardCountCap:r,...o?{budgetCap:o}:{}}}function K(e,t,n=xa,r=!1){return{ligamagicId:e,label:t,legality:n,singleton:r}}var mh=[K("1","Standard",le("standard")),K("3","Modern",le("modern")),K("4","Legacy",le("legacy")),K("5","Vintage",le("vintage")),et("6","Brawl",le("standardbrawl"),59),K("7","Block"),K("8","Canadian Highlander",xa,!0),et("9","Commander",le("commander"),99),et("10","Duel Commander",le("duel"),99),K("11","Extended"),K("12","Frontier"),K("13","Highlander",xa,!0),K("14","Limited"),K("15","Pauper",le("pauper")),K("16","Peasant"),K("17","Silverblack"),K("18","THG"),et("19","Tiny Leaders",xa,49),K("20","Premodern",le("premodern")),K("21","Pioneer",le("pioneer")),K("22","Livre (Sem formato definido)"),K("23","Historic",le("historic")),K("24","Conquest"),et("25","Brawl Historic",le("brawl"),99),et("26","Leviathan Commander",le("commander"),99),K("27","Alchemy",le("alchemy")),K("28","Explorer"),et("29","Oathbreaker",le("oathbreaker"),59),et("30","Commander 250",le("commander"),99,250),et("31","Duel Commander 500",{kind:"duel500-banlist"},99,500),K("32","Atemporal",le("timeless")),K("33","Sacola 50"),et("34","Commander 300",le("commander"),99,300),et("35","Commander 500",le("commander"),99,500),et("36","Competitive Brawl",xa,99),et("37","Commander 10",le("commander"),99,10)],xd=new Map(mh.map(e=>[e.ligamagicId,e])),rx=e=>e.trim().toLowerCase().replace(/\s+/g," "),fh=new Map(mh.map(e=>[rx(e.label),e]));fh.set("commander 500 duel",xd.get("31"));fh.set("livre",xd.get("22"));var ph=xd.get("35");var gh=[{id:"demo-card-1",name:"Thranduil, the Elvenking",quantity:1,zone:"comandante",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a5e6ce576a18-nahbe-14lpz-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Thranduil, the Elvenking",enrichment:{name:"Thranduil, the Elvenking",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"fe2fe8fa-3b99-44c1-bab9-922e5c864952",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2fe8fa-3b99-44c1-bab9-922e5c864952.jpg?1784377043"},enrichmentStatus:"ok"},{id:"demo-card-2",name:"Dawnhand Dissident",quantity:1,zone:"mainDeck",pageLowestPrice:2.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c3178a824f-n5dg4-34lc6-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["B"],pageNamePt:"Dawnhand Dissident",enrichment:{name:"Dawnhand Dissident",typeLine:"Creature \u2014 Elf Warlock",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6ac1f765-f348-4813-88dc-26376e0f3f33",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ac1f765-f348-4813-88dc-26376e0f3f33.jpg?1783904467"},enrichmentStatus:"ok"},{id:"demo-card-3",name:"Fyndhorn Elves",quantity:1,zone:"mainDeck",pageLowestPrice:12.72,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db19d576c5-pa1v2-m1asz-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Fyndhorn",enrichment:{name:"Fyndhorn Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"450744cf-7eba-491b-97b0-ca80c6368bbb",imageUrl:"https://cards.scryfall.io/normal/front/4/5/450744cf-7eba-491b-97b0-ca80c6368bbb.jpg?1783928794"},enrichmentStatus:"ok"},{id:"demo-card-4",name:"Llanowar Elves",quantity:1,zone:"mainDeck",pageLowestPrice:.96,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176b3c7234-84n3j-mgl3x-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Llanowar",enrichment:{name:"Llanowar Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6a0b230b-d391-4998-a3f7-7b158a0ec2cd",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a0b230b-d391-4998-a3f7-7b158a0ec2cd.jpg?1783909057"},enrichmentStatus:"ok"},{id:"demo-card-5",name:"Elvish Mystic",quantity:1,zone:"mainDeck",pageLowestPrice:1.83,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd91dc56523-83j79-rz270-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["G"],pageNamePt:"M\xEDstico \xC9lfico",enrichment:{name:"Elvish Mystic",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"08b9a296-3b76-4f8f-9d71-7c9af92bb3b4",imageUrl:"https://cards.scryfall.io/normal/front/0/8/08b9a296-3b76-4f8f-9d71-7c9af92bb3b4.jpg?1785647413"},enrichmentStatus:"ok"},{id:"demo-card-6",name:"Quirion Ranger",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db2488f455-d0zf6-umfa2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Patrulheiro Quirion",enrichment:{name:"Quirion Ranger",typeLine:"Creature \u2014 Elf Ranger",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"320fdf89-e158-41c5-b0bf-fee9dec36a75",imageUrl:"https://cards.scryfall.io/normal/front/3/2/320fdf89-e158-41c5-b0bf-fee9dec36a75.jpg?1783926781"},enrichmentStatus:"ok"},{id:"demo-card-7",name:"Devoted Druid",quantity:1,zone:"mainDeck",pageLowestPrice:5.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68bbac398-9cnpj-a0etr-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida Devotado",enrichment:{name:"Devoted Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"22589a81-3ea8-4e78-98c9-c015e7539cf9",imageUrl:"https://cards.scryfall.io/normal/front/2/2/22589a81-3ea8-4e78-98c9-c015e7539cf9.jpg?1783904550"},enrichmentStatus:"ok"},{id:"demo-card-8",name:"Incubation Druid",quantity:1,zone:"mainDeck",pageLowestPrice:3.38,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d23566f82-63k1j-tmajh-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida da Incuba\xE7\xE3o",enrichment:{name:"Incubation Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d",imageUrl:"https://cards.scryfall.io/normal/front/b/3/b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d.jpg?1783917139"},enrichmentStatus:"ok"},{id:"demo-card-9",name:"Iron-Shield Elf",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c317e2fabd-d5821-xyzr0-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Iron-Shield Elf",enrichment:{name:"Iron-Shield Elf",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9e0140b2-0185-4adb-b365-2611ce89a0e2",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e0140b2-0185-4adb-b365-2611ce89a0e2.jpg?1783904461"},enrichmentStatus:"ok"},{id:"demo-card-10",name:"Muse Seeker",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d3f32a50749-v0ear-b7k3v-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Muse Seeker",enrichment:{name:"Muse Seeker",typeLine:"Creature \u2014 Elf Wizard",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"71cb4a6b-b500-4b28-bcdb-ec4188242f39",imageUrl:"https://cards.scryfall.io/normal/front/7/1/71cb4a6b-b500-4b28-bcdb-ec4188242f39.jpg?1783903688"},enrichmentStatus:"ok"},{id:"demo-card-11",name:"Priest of Titania",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66312e3d6622b-kmot7-16n0h-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Sacerdote de Tit\xE2nia",enrichment:{name:"Priest of Titania",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"eb11921b-1b28-483f-a707-4de21a6daa31",imageUrl:"https://cards.scryfall.io/normal/front/e/b/eb11921b-1b28-483f-a707-4de21a6daa31.jpg?1783911212"},enrichmentStatus:"ok"},{id:"demo-card-12",name:"Woodland Weavemaster",quantity:1,zone:"mainDeck",pageLowestPrice:.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6910417af8f-283uy-i6q58-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Woodland Weavemaster",enrichment:{name:"Woodland Weavemaster",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"fe2b4bcf-56de-44d3-83af-aeb27f82c25e",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2b4bcf-56de-44d3-83af-aeb27f82c25e.jpg?1785237990"},enrichmentStatus:"ok"},{id:"demo-card-13",name:"Elvish Harbinger",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db167564a9-tkw4f-5px6g-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Anunciadora \xC9lfica",enrichment:{name:"Elvish Harbinger",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"78db70ff-f68c-474a-9785-12a71be4f699",imageUrl:"https://cards.scryfall.io/normal/front/7/8/78db70ff-f68c-474a-9785-12a71be4f699.jpg?1783938774"},enrichmentStatus:"ok"},{id:"demo-card-14",name:"Elvish Archdruid",quantity:1,zone:"mainDeck",pageLowestPrice:3.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/6721757b8e260-zeb93-wyxj2-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Arqueodruida Elfo",enrichment:{name:"Elvish Archdruid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"006ff5a3-355b-4a7d-b402-bb3c8d32a585",imageUrl:"https://cards.scryfall.io/normal/front/0/0/006ff5a3-355b-4a7d-b402-bb3c8d32a585.jpg?1785497593"},enrichmentStatus:"ok"},{id:"demo-card-15",name:"Timberwatch Elf",quantity:1,zone:"mainDeck",pageLowestPrice:11.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479837/600ff139e7086-r75oz-qlb4o-2041509598600ff139e70e5.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Elfo Vigia dos Pinheiros",enrichment:{name:"Timberwatch Elf",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"38807f17-1cf2-4736-ad10-df6c8b1a9f55",imageUrl:"https://cards.scryfall.io/normal/front/3/8/38807f17-1cf2-4736-ad10-df6c8b1a9f55.jpg?1783928309"},enrichmentStatus:"ok"},{id:"demo-card-16",name:"Ezuri, Renegade Leader",quantity:1,zone:"mainDeck",pageLowestPrice:29.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/179141/5f42440dc788f-xocme8-50v8tr-a3c65c2974270fd093ee8a9bf8ae7d0b.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Ezuri, L\xEDder Renegado",enrichment:{name:"Ezuri, Renegade Leader",typeLine:"Legendary Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"8a448dbf-08a1-4145-a4b2-0265cc9f2e53",imageUrl:"https://cards.scryfall.io/normal/front/8/a/8a448dbf-08a1-4145-a4b2-0265cc9f2e53.jpg?1783935094"},enrichmentStatus:"ok"},{id:"demo-card-17",name:"Glissa Sunslayer",quantity:1,zone:"mainDeck",pageLowestPrice:5.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68dbcdef8-pwxiz-xae2c-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Glissa, Matadora do Sol",enrichment:{name:"Glissa Sunslayer",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"682b1b62-338a-49d1-9d4e-2d8ee2e6fc76",imageUrl:"https://cards.scryfall.io/normal/front/6/8/682b1b62-338a-49d1-9d4e-2d8ee2e6fc76.jpg?1783904544"},enrichmentStatus:"ok"},{id:"demo-card-18",name:"Marwyn, the Nurturer",quantity:1,zone:"mainDeck",pageLowestPrice:22.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176d57b0e4-w7jr0-6ylq1-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Marwyn, a Nutriz",enrichment:{name:"Marwyn, the Nurturer",typeLine:"Legendary Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"aad61d99-5c8e-47b7-ab1a-e70905f59205",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aad61d99-5c8e-47b7-ab1a-e70905f59205.jpg?1783928311"},enrichmentStatus:"ok"},{id:"demo-card-19",name:"Imperious Perfect",quantity:1,zone:"mainDeck",pageLowestPrice:1.02,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480138/637d14286ecf8-dj1ca-g2mfk-876114171637d14286ed45.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Perfeita Imperiosa",enrichment:{name:"Imperious Perfect",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"83b4a09f-ea53-42b4-a41a-4299192a6fd3",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83b4a09f-ea53-42b4-a41a-4299192a6fd3.jpg?1783908890"},enrichmentStatus:"ok"},{id:"demo-card-20",name:"Reclamation Sage",quantity:1,zone:"mainDeck",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545fc08375-5l0gb-sfnym-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"S\xE1bio da Reivindica\xE7\xE3o",enrichment:{name:"Reclamation Sage",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1918ea65-ab7f-4d40-97fd-a656c892a2a1",imageUrl:"https://cards.scryfall.io/normal/front/1/9/1918ea65-ab7f-4d40-97fd-a656c892a2a1.jpg?1783909055"},enrichmentStatus:"ok"},{id:"demo-card-21",name:"Greenhilt Trainee",quantity:1,zone:"mainDeck",pageLowestPrice:.08,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/176/626c500404cb0-wxy8r-xjk69-62069934626c500404cfa.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Aprendiz de Punho Verde",enrichment:{name:"Greenhilt Trainee",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"370f8ef5-c809-43cc-903a-077fad33cd30",imageUrl:"https://cards.scryfall.io/normal/front/3/7/370f8ef5-c809-43cc-903a-077fad33cd30.jpg?1783941301"},enrichmentStatus:"ok"},{id:"demo-card-22",name:"Jarad, Golgari Lich Lord",quantity:1,zone:"mainDeck",pageLowestPrice:2.51,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc3d4d988-vq1kh-dof0e-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","B","G","G"],pageNamePt:"Jarad, Senhor Lich dos Golgari",enrichment:{name:"Jarad, Golgari Lich Lord",typeLine:"Legendary Creature \u2014 Zombie Elf",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"6870b355-e53d-4fa2-887b-0f0445bcd9c5",imageUrl:"https://cards.scryfall.io/normal/front/6/8/6870b355-e53d-4fa2-887b-0f0445bcd9c5.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-23",name:"Lathril, Blade of the Elves",quantity:1,zone:"mainDeck",pageLowestPrice:6,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545c2ef3bb-a8jns-iu4rq-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Lathril, Espada dos Elfos",enrichment:{name:"Lathril, Blade of the Elves",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"8d4e5480-a287-4a25-b855-a26dae555b1c",imageUrl:"https://cards.scryfall.io/normal/front/8/d/8d4e5480-a287-4a25-b855-a26dae555b1c.jpg?1783909053"},enrichmentStatus:"ok"},{id:"demo-card-24",name:"Immaculate Magistrate",quantity:1,zone:"mainDeck",pageLowestPrice:2.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479823/5f9aded88f53c-awem6-uf89w-5669286755f9aded88f583.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Magistrado Imaculado",enrichment:{name:"Immaculate Magistrate",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d9208db8-1ba5-4f9c-90a4-03e377ae6f86",imageUrl:"https://cards.scryfall.io/normal/front/d/9/d9208db8-1ba5-4f9c-90a4-03e377ae6f86.jpg?1783928793"},enrichmentStatus:"ok"},{id:"demo-card-25",name:"Shadowheart, Dark Justiciar",quantity:1,zone:"mainDeck",pageLowestPrice:1.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479911/6287b7f6f048f-qz01e-jz6pw-18795836056287b7f6f04e1.jpg",pageManaCostSymbols:["3","B"],pageNamePt:"Sombralma, Justiciar Sombria",enrichment:{name:"Shadowheart, Dark Justiciar",typeLine:"Legendary Creature \u2014 Human Elf Cleric",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"13a0913d-776b-4ef8-adef-8861349df2b5",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13a0913d-776b-4ef8-adef-8861349df2b5.jpg?1783922752"},enrichmentStatus:"ok"},{id:"demo-card-26",name:"Yeva, Nature's Herald",quantity:1,zone:"mainDeck",pageLowestPrice:3.8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480402/6578ede2d4034-5lgtr-5wd30-9acbf35a50f4c1ad14351c9f25b1e71c.jpg",pageManaCostSymbols:["2","G","G"],pageNamePt:"Yeva, Arauto da Natureza",enrichment:{name:"Yeva, Nature's Herald",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"67ff9ba3-cd2b-4970-b4da-22104b10a4a4",imageUrl:"https://cards.scryfall.io/normal/front/6/7/67ff9ba3-cd2b-4970-b4da-22104b10a4a4.jpg?1783913297"},enrichmentStatus:"ok"},{id:"demo-card-27",name:"Underrealm Lich",quantity:1,zone:"mainDeck",pageLowestPrice:12.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480400/65b043858c8e4-vj8a3-go1q7-bfea4236c6d6078eec442ec802605fc9.jpg",pageManaCostSymbols:["3","B","G"],pageNamePt:"Lich do Reino Subterr\xE2neo",enrichment:{name:"Underrealm Lich",typeLine:"Creature \u2014 Zombie Elf Shaman",colorIdentity:["B","G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"30c94b1b-35be-4c98-b279-80d95b28201e",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30c94b1b-35be-4c98-b279-80d95b28201e.jpg?1783912513"},enrichmentStatus:"ok"},{id:"demo-card-28",name:"Maralen, Fae Ascendant",quantity:1,zone:"mainDeck",pageLowestPrice:1.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696007ac0366e-69j2v-s063z-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Maralen, Fae Ascendant",enrichment:{name:"Maralen, Fae Ascendant",typeLine:"Legendary Creature \u2014 Elf Faerie Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"c50f5408-5b5c-41dc-807e-136233403a09",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c50f5408-5b5c-41dc-807e-136233403a09.jpg?1783904406"},enrichmentStatus:"ok"},{id:"demo-card-29",name:"Selfless Safewright",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d7295dcea9-rvxkh-yi75r-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["3","G","G"],pageNamePt:"Selfless Safewright",enrichment:{name:"Selfless Safewright",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"ac95b1c3-9eb2-4f80-bb32-72b36817d622",imageUrl:"https://cards.scryfall.io/normal/front/a/c/ac95b1c3-9eb2-4f80-bb32-72b36817d622.jpg?1783904421"},enrichmentStatus:"ok"},{id:"demo-card-30",name:"Disciple of Freyalise",quantity:1,zone:"mainDeck",pageLowestPrice:10.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664e55891239a-s6ueb-fpbyx-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["3","G","G","G"],pageNamePt:"Disc\xEDpula de Freyalise",enrichment:{name:"Disciple of Freyalise // Garden of Freyalise",typeLine:"Creature \u2014 Elf Druid // Land",colorIdentity:["G"],cmc:6,layout:"modal_dfc",legalInCommander:!0,scryfallId:"a8e9ea5a-5e10-4b77-baef-0352ff035483",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e9ea5a-5e10-4b77-baef-0352ff035483.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-31",name:"Thranduil, Sindarin Liege // Silvan Rally",quantity:1,zone:"mainDeck",pageLowestPrice:.66,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6bc1b255414-57fxh-jhilr-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","GU","GU","1","GU","GU"],pageNamePt:"Thranduil, Sindarin Liege // Silvan Rally",enrichment:{name:"Thranduil, Sindarin Liege // Silvan Rally",typeLine:"Legendary Creature \u2014 Elf Noble // Sorcery \u2014 Adventure",colorIdentity:["G","U"],cmc:4,layout:"adventure",legalInCommander:!0,scryfallId:"481870ee-d1f7-421b-86e1-570ea933bbbc",imageUrl:"https://cards.scryfall.io/normal/front/4/8/481870ee-d1f7-421b-86e1-570ea933bbbc.jpg?1785412747"},enrichmentStatus:"ok"},{id:"demo-card-32",name:"Tyvar, Jubilant Brawler",quantity:1,zone:"mainDeck",pageLowestPrice:12.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480158/63d3ad9f1ff41-vsiet-datmu-95760902263d3ad9f1ff8c.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Tyvar, Lutador Jubiloso",enrichment:{name:"Tyvar, Jubilant Brawler",typeLine:"Legendary Planeswalker \u2014 Tyvar",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"66605fe1-9a20-4c95-b53e-1249cedb978b",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66605fe1-9a20-4c95-b53e-1249cedb978b.jpg?1783917995"},enrichmentStatus:"ok"},{id:"demo-card-33",name:"Louisoix's Sacrifice",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480676/683601d96fff3-7lkvi-3mvya-4367d22280db62c2ddd45a0a84121d3e.jpg",pageManaCostSymbols:["U"],pageNamePt:"Louisoix's Sacrifice",enrichment:{name:"Louisoix's Sacrifice",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"4a6976f2-0bd5-449a-8fcf-f5a732ce22c1",imageUrl:"https://cards.scryfall.io/normal/front/4/a/4a6976f2-0bd5-449a-8fcf-f5a732ce22c1.jpg?1783906634"},enrichmentStatus:"ok"},{id:"demo-card-34",name:"Revitalizing Repast",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664f9468cadea-r9h3z-t42cp-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["BG"],pageNamePt:"Refei\xE7\xE3o Revitalizante",enrichment:{name:"Revitalizing Repast // Old-Growth Grove",typeLine:"Instant // Land",colorIdentity:["B","G"],cmc:1,layout:"modal_dfc",legalInCommander:!0,scryfallId:"03522b6b-31ec-4126-8885-5dbb2248688b",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03522b6b-31ec-4126-8885-5dbb2248688b.jpg?1783911227"},enrichmentStatus:"ok"},{id:"demo-card-35",name:"Reclaim",quantity:1,zone:"mainDeck",pageLowestPrice:.09,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/44411/6307ce500bd0b-o8c2g-i0x5w-9060405716307ce500bd52.jpg",pageManaCostSymbols:["G"],pageNamePt:"Restituir",enrichment:{name:"Reclaim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9",imageUrl:"https://cards.scryfall.io/normal/front/8/8/88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9.jpg?1783938318"},enrichmentStatus:"ok"},{id:"demo-card-36",name:"Golgari Charm",quantity:1,zone:"mainDeck",pageLowestPrice:.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db323c213d-kmw70-hpi54-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Amuleto Golgari",enrichment:{name:"Golgari Charm",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9d467e61-bbec-4cea-bd5d-f10555910c9d",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9d467e61-bbec-4cea-bd5d-f10555910c9d.jpg?1783933777"},enrichmentStatus:"ok"},{id:"demo-card-37",name:"Arcane Denial",quantity:1,zone:"mainDeck",pageLowestPrice:9.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b115af25b3-rl2h5-cqist-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Contradi\xE7\xE3o Arcana",enrichment:{name:"Arcane Denial",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"5eb843ef-b223-40d0-a461-54b16d188d0e",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5eb843ef-b223-40d0-a461-54b16d188d0e.jpg?1783903242"},enrichmentStatus:"ok"},{id:"demo-card-38",name:"Counterspell",quantity:1,zone:"mainDeck",pageLowestPrice:8.81,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66df474525acc-6ejt7-ag1t9-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["U","U"],pageNamePt:"Contram\xE1gica",enrichment:{name:"Counterspell",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4f616706-ec97-4923-bb1e-11a69fbaa1f8",imageUrl:"https://cards.scryfall.io/normal/front/4/f/4f616706-ec97-4923-bb1e-11a69fbaa1f8.jpg?1783909630"},enrichmentStatus:"ok"},{id:"demo-card-39",name:"Abrupt Decay",quantity:1,zone:"mainDeck",pageLowestPrice:6.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480450/660c491e03d24-q04s9-h7xc8-eb39f987dd81dad7a11eb7db0dd02d75.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Degenera\xE7\xE3o Abrupta",enrichment:{name:"Abrupt Decay",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a8e328c6-3a84-49cf-a1a3-1d1e5373d274",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e328c6-3a84-49cf-a1a3-1d1e5373d274.jpg?1783936626"},enrichmentStatus:"ok"},{id:"demo-card-40",name:"Exsanguinate",quantity:1,zone:"mainDeck",pageLowestPrice:3.44,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d1f67b855-974zb-2oxwc-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["X","B","B"],pageNamePt:"Dessangrar",enrichment:{name:"Exsanguinate",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"f11d7311-4066-4a5d-ba28-9857fa707a0b",imageUrl:"https://cards.scryfall.io/normal/front/f/1/f11d7311-4066-4a5d-ba28-9857fa707a0b.jpg?1783909073"},enrichmentStatus:"ok"},{id:"demo-card-41",name:"Mana Leak",quantity:1,zone:"mainDeck",pageLowestPrice:.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b5d71e7bc14-stxrd-r2w9s-198835229162b5d71e7bc5b.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Fuga de Mana",enrichment:{name:"Mana Leak",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"179236d9-6fe2-4db6-bdfb-f851e8d531a2",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179236d9-6fe2-4db6-bdfb-f851e8d531a2.jpg?1783921915"},enrichmentStatus:"ok"},{id:"demo-card-42",name:"Midnight Tilling",quantity:1,zone:"mainDeck",pageLowestPrice:.1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695eabd973a33-6rsg3-te8vf-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Midnight Tilling",enrichment:{name:"Midnight Tilling",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"c5112bbf-752c-41e7-9c61-4c81e6a77463",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c5112bbf-752c-41e7-9c61-4c81e6a77463.jpg?1783904434"},enrichmentStatus:"ok"},{id:"demo-card-43",name:"Negate",quantity:1,zone:"mainDeck",pageLowestPrice:.05,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480900/69962818158ac-trmja-qbvey-80df8cb6bc679d01878360ae57f00e66.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Negar",enrichment:{name:"Negate",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"52d58fe4-6070-4022-9cd7-c35a11b44525",imageUrl:"https://cards.scryfall.io/normal/front/5/2/52d58fe4-6070-4022-9cd7-c35a11b44525.jpg?1783904112"},enrichmentStatus:"ok"},{id:"demo-card-44",name:"Lose Focus",quantity:1,zone:"mainDeck",pageLowestPrice:1.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b68ab209ecd-lcr49-j0mzw-210258255160b68ab209f24.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Perder o Foco",enrichment:{name:"Lose Focus",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"985bdb0c-ce6c-4506-8163-76f3b2fdf5fb",imageUrl:"https://cards.scryfall.io/normal/front/9/8/985bdb0c-ce6c-4506-8163-76f3b2fdf5fb.jpg?1783926877"},enrichmentStatus:"ok"},{id:"demo-card-45",name:"Tear Asunder",quantity:1,zone:"mainDeck",pageLowestPrice:2.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480784/686ec36d82091-dhybx-va6le-785a38bd45ce1afce3437167387b001b.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Rasgar em Dois",enrichment:{name:"Tear Asunder",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"e408c673-4a1f-45db-827a-75c501e1b3d6",imageUrl:"https://cards.scryfall.io/normal/front/e/4/e408c673-4a1f-45db-827a-75c501e1b3d6.jpg?1783906030"},enrichmentStatus:"ok"},{id:"demo-card-46",name:"Grisly Salvage",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc26a8e66-fknqr-gwvd4-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Salvamento Macabro",enrichment:{name:"Grisly Salvage",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"12a90f7a-28df-4017-b221-0e9234ff74a7",imageUrl:"https://cards.scryfall.io/normal/front/1/2/12a90f7a-28df-4017-b221-0e9234ff74a7.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-47",name:"Spider-Sense",quantity:1,zone:"mainDeck",pageLowestPrice:5.85,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480791/68b895ff98723-g7pvb-y8crs-3d26f9e7d29eaf5309e20e3f9fb4ce8d.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Spider-Sense",enrichment:{name:"Spider-Sense",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4499a25b-f4a5-4f2c-9ebd-bc68c7840b39",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4499a25b-f4a5-4f2c-9ebd-bc68c7840b39.jpg?1783905348"},enrichmentStatus:"ok"},{id:"demo-card-48",name:"Assassin's Trophy",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd9209b4d71-awurs-urlp8-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Trof\xE9u do Assassino",enrichment:{name:"Assassin's Trophy",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03.jpg?1783903757"},enrichmentStatus:"ok"},{id:"demo-card-49",name:"Dihada's Ploy",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b79e105afdd-tj2x0-98eo0-35850437960b79e105b036.jpg",pageManaCostSymbols:["1","U","B"],pageNamePt:"Ardil de Dihada",enrichment:{name:"Dihada's Ploy",typeLine:"Instant",colorIdentity:["B","U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9091e8dc-b546-4b74-9dc9-aef55f60d13a",imageUrl:"https://cards.scryfall.io/normal/front/9/0/9091e8dc-b546-4b74-9dc9-aef55f60d13a.jpg?1783926818"},enrichmentStatus:"ok"},{id:"demo-card-50",name:"Frantic Search",quantity:1,zone:"mainDeck",pageLowestPrice:8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480850/690bc549c5d2b-a6gsn-ajns2-fe263100baf80c78de94db91c0de5646.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Busca Fren\xE9tica",enrichment:{name:"Frantic Search",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"d8c5e52d-57ae-464b-8860-7dd39ebfef64",imageUrl:"https://cards.scryfall.io/normal/front/d/8/d8c5e52d-57ae-464b-8860-7dd39ebfef64.jpg?1783904806"},enrichmentStatus:"ok"},{id:"demo-card-51",name:"Confusticate and Bebother",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6ce655afc1b-ckrh0-y3841-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Confusticate and Bebother",enrichment:{name:"Confusticate and Bebother",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9de48690-e5ae-495a-addf-305f1db7ec21",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9de48690-e5ae-495a-addf-305f1db7ec21.jpg?1785496428"},enrichmentStatus:"ok"},{id:"demo-card-52",name:"Unwind",quantity:1,zone:"mainDeck",pageLowestPrice:3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/425127/5f42441739526-o9vz0f-qd1vfm-32bb90e8976aab5298d5da10fe66f21d.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Desenrolar",enrichment:{name:"Unwind",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"97da6607-9131-4f8b-8af3-63439a59b78b",imageUrl:"https://cards.scryfall.io/normal/front/9/7/97da6607-9131-4f8b-8af3-63439a59b78b.jpg?1783935018"},enrichmentStatus:"ok"},{id:"demo-card-53",name:"Dina's Guidance",quantity:1,zone:"mainDeck",pageLowestPrice:5.59,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d9428ee68d6-zdky5-thf8z-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Dina's Guidance",enrichment:{name:"Dina's Guidance",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"775c1e50-08a4-413f-ab0f-f1c2a79cfe94",imageUrl:"https://cards.scryfall.io/normal/front/7/7/775c1e50-08a4-413f-ab0f-f1c2a79cfe94.jpg?1783903646"},enrichmentStatus:"ok"},{id:"demo-card-54",name:"Buried Alive",quantity:1,zone:"mainDeck",pageLowestPrice:5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dacc66011e-e3y9j-mwlj2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Enterrado Vivo",enrichment:{name:"Buried Alive",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"76878b19-2916-4f3f-bee5-20846bc9e2db",imageUrl:"https://cards.scryfall.io/normal/front/7/6/76878b19-2916-4f3f-bee5-20846bc9e2db.jpg?1783911216"},enrichmentStatus:"ok"},{id:"demo-card-55",name:"Eldritch Evolution",quantity:1,zone:"mainDeck",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480623/67802efc09f3a-jg2x9-2w3xr-09935ff09e9040d2364f5de8eec7de52.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Evolu\xE7\xE3o Arcana",enrichment:{name:"Eldritch Evolution",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"606caf13-c0d3-4a61-9a1a-32f13b6448ab",imageUrl:"https://cards.scryfall.io/normal/front/6/0/606caf13-c0d3-4a61-9a1a-32f13b6448ab.jpg?1783908101"},enrichmentStatus:"ok"},{id:"demo-card-56",name:"Beast Within",quantity:1,zone:"mainDeck",pageLowestPrice:5.24,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b5128bc0b4-0c49l-8x2y7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Fera Interior",enrichment:{name:"Beast Within",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"400b43aa-c1d2-4435-b863-061f43889422",imageUrl:"https://cards.scryfall.io/normal/front/4/0/400b43aa-c1d2-4435-b863-061f43889422.jpg?1783903232"},enrichmentStatus:"ok"},{id:"demo-card-57",name:"Putrefy",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68eb51314-l06ko-rcapj-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Putrificar",enrichment:{name:"Putrefy",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc.jpg?1783904538"},enrichmentStatus:"ok"},{id:"demo-card-58",name:"Thirst for Discovery",quantity:1,zone:"mainDeck",pageLowestPrice:.39,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479876/6182cfc54c821-estij-s1h82-20362979276182cfc54c865.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Descoberta",enrichment:{name:"Thirst for Discovery",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1ea179e9-9c0d-46c1-9ee8-60be68e1f79c",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ea179e9-9c0d-46c1-9ee8-60be68e1f79c.jpg?1783924880"},enrichmentStatus:"ok"},{id:"demo-card-59",name:"Windfall",quantity:1,zone:"mainDeck",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dac7cc5a3a-rbmz6-zxb2r-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sorte Inesperada",enrichment:{name:"Windfall",typeLine:"Sorcery",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ce7113b-08f7-4584-b65f-a7b5caa90c2f",imageUrl:"https://cards.scryfall.io/normal/front/9/c/9ce7113b-08f7-4584-b65f-a7b5caa90c2f.jpg?1783911933"},enrichmentStatus:"ok"},{id:"demo-card-60",name:"Thirst for Identity",quantity:1,zone:"mainDeck",pageLowestPrice:.13,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696142e0663fe-4xvnb-crev4-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Thirst for Identity",enrichment:{name:"Thirst for Identity",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"c3949f8c-d1c5-45c2-80ed-a57f4f9af86e",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3949f8c-d1c5-45c2-80ed-a57f4f9af86e.jpg?1783904479"},enrichmentStatus:"ok"},{id:"demo-card-61",name:"Fact or Fiction",quantity:1,zone:"mainDeck",pageLowestPrice:.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480300/64e7a240d6b2b-jzy5w-e6z3g-185354827564e7a240d6b6a.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"Fato ou Fic\xE7\xE3o",enrichment:{name:"Fact or Fiction",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"04588d2f-9e90-4f83-b85e-67e4bc222a62",imageUrl:"https://cards.scryfall.io/normal/front/0/4/04588d2f-9e90-4f83-b85e-67e4bc222a62.jpg?1783915701"},enrichmentStatus:"ok"},{id:"demo-card-62",name:"Jarad's Orders",quantity:1,zone:"mainDeck",pageLowestPrice:1.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/326/62714f6edb704-50djm-yns81-145543165562714f6edb74b.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Ordens de Jarad",enrichment:{name:"Jarad's Orders",typeLine:"Sorcery",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"c59171ce-7dc6-4dd9-a124-3c2c3028d93d",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c59171ce-7dc6-4dd9-a124-3c2c3028d93d.jpg?1783940337"},enrichmentStatus:"ok"},{id:"demo-card-63",name:"Diabolic Tutor",quantity:1,zone:"mainDeck",pageLowestPrice:2.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dad026d2e6-nxh97-dplxg-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B","B"],pageNamePt:"Tutor Diab\xF3lico",enrichment:{name:"Diabolic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d650dd8c-edd8-44e4-ae95-aaaf84557a72",imageUrl:"https://cards.scryfall.io/normal/front/d/6/d650dd8c-edd8-44e4-ae95-aaaf84557a72.jpg?1783936288"},enrichmentStatus:"ok"},{id:"demo-card-64",name:"Harmonized Crescendo",quantity:1,zone:"mainDeck",pageLowestPrice:1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d729101702-1mxdo-4rlqb-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["4","U","U"],pageNamePt:"Harmonized Crescendo",enrichment:{name:"Harmonized Crescendo",typeLine:"Instant",colorIdentity:["U"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"2715e0c0-9913-4bea-9a42-ad1164f6130a",imageUrl:"https://cards.scryfall.io/normal/front/2/7/2715e0c0-9913-4bea-9a42-ad1164f6130a.jpg?1783904488"},enrichmentStatus:"ok"},{id:"demo-card-65",name:"Kindred Dominance",quantity:1,zone:"mainDeck",pageLowestPrice:19.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1168ee48e-295zn-wvrj7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["5","B","B"],pageNamePt:"Domin\xE2ncia da Estirpe",enrichment:{name:"Kindred Dominance",typeLine:"Sorcery",colorIdentity:["B"],cmc:7,layout:"normal",legalInCommander:!0,scryfallId:"f6cd7c08-f5d4-4bdc-a254-809d900b0fc3",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f6cd7c08-f5d4-4bdc-a254-809d900b0fc3.jpg?1783903243"},enrichmentStatus:"ok"},{id:"demo-card-66",name:"Dig Through Time",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd914f13066-l309u-s5bk7-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["6","U","U"],pageNamePt:"Revirar o Tempo",enrichment:{name:"Dig Through Time",typeLine:"Instant",colorIdentity:["U"],cmc:8,layout:"normal",legalInCommander:!0,scryfallId:"020939d6-72f0-4aa0-9ac2-d16cc896cd7f",imageUrl:"https://cards.scryfall.io/normal/front/0/2/020939d6-72f0-4aa0-9ac2-d16cc896cd7f.jpg?1783903792"},enrichmentStatus:"ok"},{id:"demo-card-67",name:"Sol Ring",quantity:1,zone:"mainDeck",pageLowestPrice:7.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e060f84-sencv-to1e9-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["1"],pageNamePt:"Anel Solar",enrichment:{name:"Sol Ring",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"91fdb56b-54d5-4272-8319-505ff987fe9b",imageUrl:"https://cards.scryfall.io/normal/front/9/1/91fdb56b-54d5-4272-8319-505ff987fe9b.jpg?1783903215"},enrichmentStatus:"ok"},{id:"demo-card-68",name:"Swiftfoot Boots",quantity:1,zone:"mainDeck",pageLowestPrice:11.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b128467b04-qug4s-1u5do-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Botas P\xE9-ligeiro",enrichment:{name:"Swiftfoot Boots",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"03f7e9fc-8e59-45c1-90fc-1d04d929b292",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03f7e9fc-8e59-45c1-90fc-1d04d929b292.jpg?1785759388"},enrichmentStatus:"ok"},{id:"demo-card-69",name:"Lightning Greaves",quantity:1,zone:"mainDeck",pageLowestPrice:24.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1273828fb-g2zxj-6ln8s-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Grevas Faiscantes",enrichment:{name:"Lightning Greaves",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b61634ae-05be-4b56-8ebb-9d4ade902e42",imageUrl:"https://cards.scryfall.io/normal/front/b/6/b61634ae-05be-4b56-8ebb-9d4ade902e42.jpg?1783903217"},enrichmentStatus:"ok"},{id:"demo-card-70",name:"Arcane Signet",quantity:1,zone:"mainDeck",pageLowestPrice:4.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90dea71cc-zfsq6-2lsrw-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["2"],pageNamePt:"Sinete Arcano",enrichment:{name:"Arcane Signet",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd.jpg?1783903222"},enrichmentStatus:"ok"},{id:"demo-card-71",name:"Umbral Mantle",quantity:1,zone:"mainDeck",pageLowestPrice:36.79,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/186/5f424339d123d-3o9md4-r6cyk9-eda80a3d5b344bc40f3bc04f65b7a357.jpg",pageManaCostSymbols:["3"],pageNamePt:"Manto Umbral",enrichment:{name:"Umbral Mantle",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"10e35711-aec9-4024-a2a6-9efff8c71df2",imageUrl:"https://cards.scryfall.io/normal/front/1/0/10e35711-aec9-4024-a2a6-9efff8c71df2.jpg?1783942708"},enrichmentStatus:"ok"},{id:"demo-card-72",name:"Wirewood Lodge",quantity:1,zone:"mainDeck",pageLowestPrice:15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/205/5f424345c959f-c06b39-6bl8fz-6faa8040da20ef399b63a72d0e4ab575.jpg",pageNamePt:"Cabana de Wirewood",enrichment:{name:"Wirewood Lodge",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"15a92571-1409-40c3-84c3-da01d6f1b104",imageUrl:"https://cards.scryfall.io/normal/front/1/5/15a92571-1409-40c3-84c3-da01d6f1b104.jpg?1783938770"},enrichmentStatus:"ok"},{id:"demo-card-73",name:"Path of Ancestry",quantity:1,zone:"mainDeck",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1362955f3-kbwmc-hl2wv-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Caminho da Ascend\xEAncia",enrichment:{name:"Path of Ancestry",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b1aaa7b0-1cac-4a92-b880-7ef1ac00618f",imageUrl:"https://cards.scryfall.io/normal/front/b/1/b1aaa7b0-1cac-4a92-b880-7ef1ac00618f.jpg?1785759407"},enrichmentStatus:"ok"},{id:"demo-card-74",name:"Woodland Cemetery",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92dece4c0-3wv0a-lfc7u-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Cemit\xE9rio da Floresta",enrichment:{name:"Woodland Cemetery",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8",imageUrl:"https://cards.scryfall.io/normal/front/4/d/4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8.jpg?1783903713"},enrichmentStatus:"ok"},{id:"demo-card-75",name:"Yavimaya Coast",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92e070809-6jy71-rz7kp-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Costa de Yavimaya",enrichment:{name:"Yavimaya Coast",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f4c1500b-1f4c-4d33-810c-25e3bb0a4666",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f4c1500b-1f4c-4d33-810c-25e3bb0a4666.jpg?1783903712"},enrichmentStatus:"ok"},{id:"demo-card-76",name:"Elven Passage",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db14f602-olw7t-sv758-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elven Passage",enrichment:{name:"Elven Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dd1fd2ab-2565-4798-a832-fc849df82f74",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd1fd2ab-2565-4798-a832-fc849df82f74.jpg?1785323319"},enrichmentStatus:"ok"},{id:"demo-card-77",name:"Elvenking's Halls",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db2ceca0-es14d-peqbd-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elvenking's Halls",enrichment:{name:"Elvenking's Halls",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"cd477096-41b1-4907-9cb3-852cb22c9ba2",imageUrl:"https://cards.scryfall.io/normal/front/c/d/cd477096-41b1-4907-9cb3-852cb22c9ba2.jpg?1785323590"},enrichmentStatus:"ok"},{id:"demo-card-78",name:"Forest",quantity:6,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f4244313d7fe-tbduo7-zfwcpv-cee631121c2ec9232f3a2f028ad5c89b.jpg",pageNamePt:"Floresta",enrichment:{name:"Forest",typeLine:"Basic Land \u2014 Forest",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dce15387-4114-4b3e-91aa-5b42b45c44ac",imageUrl:"https://cards.scryfall.io/normal/front/d/c/dce15387-4114-4b3e-91aa-5b42b45c44ac.jpg?1785981675"},enrichmentStatus:"ok"},{id:"demo-card-79",name:"Island",quantity:5,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424431e5c5b-5xrhej-hu0a89-5b69b9cb83065d403869739ae7f0995e.jpg",pageNamePt:"Ilha",enrichment:{name:"Island",typeLine:"Basic Land \u2014 Island",colorIdentity:["U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f3cc07cd-cc79-4745-b0b7-eade60175cc3",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3cc07cd-cc79-4745-b0b7-eade60175cc3.jpg?1785981645"},enrichmentStatus:"ok"},{id:"demo-card-80",name:"Tangled Islet",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92c999a0a-ur17g-01gcz-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Ilhota Emaranhada",enrichment:{name:"Tangled Islet",typeLine:"Land \u2014 Forest Island",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"bb1920f1-aab3-4066-8be9-029102886d03",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bb1920f1-aab3-4066-8be9-029102886d03.jpg?1783903717"},enrichmentStatus:"ok"},{id:"demo-card-81",name:"Vineglimmer Snarl",quantity:1,zone:"mainDeck",pageLowestPrice:1.54,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92d82bc0a-g40zm-0ugkh-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Liame da Luminovinha",enrichment:{name:"Vineglimmer Snarl",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"445bd162-b523-45f4-83d0-ffc702fc1fac",imageUrl:"https://cards.scryfall.io/normal/front/4/4/445bd162-b523-45f4-83d0-ffc702fc1fac.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-82",name:"Swamp",quantity:4,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424436a658a-0okjn9-47a69p-b337e84de8752b27eda3a12363109e80.jpg",pageNamePt:"P\xE2ntano",enrichment:{name:"Swamp",typeLine:"Basic Land \u2014 Swamp",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b7387103-1df1-4fd0-9e91-1544509792c7",imageUrl:"https://cards.scryfall.io/normal/front/b/7/b7387103-1df1-4fd0-9e91-1544509792c7.jpg?1785981659"},enrichmentStatus:"ok"},{id:"demo-card-83",name:"Rogue's Passage",quantity:1,zone:"mainDeck",pageLowestPrice:1.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92b762dc2-jq4au-7jl3p-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Passagem do Ladino",enrichment:{name:"Rogue's Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4493b62b-f354-47ff-9dcf-cc6e29de77c6",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4493b62b-f354-47ff-9dcf-cc6e29de77c6.jpg?1785497634"},enrichmentStatus:"ok"},{id:"demo-card-84",name:"Hinterland Harbor",quantity:1,zone:"mainDeck",pageLowestPrice:3.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b135c63659-7h1ny-xhcqa-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Porto do Interior",enrichment:{name:"Hinterland Harbor",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"892451a1-5527-4857-84f8-62028d147489",imageUrl:"https://cards.scryfall.io/normal/front/8/9/892451a1-5527-4857-84f8-62028d147489.jpg?1783903199"},enrichmentStatus:"ok"},{id:"demo-card-85",name:"Llanowar Wastes",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd929bbb94b-a4dil-ofsw3-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Regi\xF5es Agrestes de Llanowar",enrichment:{name:"Llanowar Wastes",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"266316d3-3bbc-4283-aab8-69629855909f",imageUrl:"https://cards.scryfall.io/normal/front/2/6/266316d3-3bbc-4283-aab8-69629855909f.jpg?1783903726"},enrichmentStatus:"ok"},{id:"demo-card-86",name:"Temple of Mystery",quantity:1,zone:"mainDeck",pageLowestPrice:.47,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92ce8451f-x25ms-6qwf5-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Templo do Mist\xE9rio",enrichment:{name:"Temple of Mystery",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"258077cf-edef-40fe-ab46-03c965ebe990",imageUrl:"https://cards.scryfall.io/normal/front/2/5/258077cf-edef-40fe-ab46-03c965ebe990.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-87",name:"Evolving Wilds",quantity:1,zone:"mainDeck",pageLowestPrice:.06,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b134dd0286-9az3v-w5ybi-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Terras em Desenvolvimento",enrichment:{name:"Evolving Wilds",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"c0318a48-30e4-4ef7-be3d-5e561c5ce428",imageUrl:"https://cards.scryfall.io/normal/front/c/0/c0318a48-30e4-4ef7-be3d-5e561c5ce428.jpg?1783903203"},enrichmentStatus:"ok"},{id:"demo-card-88",name:"Command Tower",quantity:1,zone:"mainDeck",pageLowestPrice:1.57,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e1ecee6-mqrtn-i3tse-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Torre de Comando",enrichment:{name:"Command Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"0548fb60-c843-4f8f-a029-6f10efc63a41",imageUrl:"https://cards.scryfall.io/normal/front/0/5/0548fb60-c843-4f8f-a029-6f10efc63a41.jpg?1783903206"},enrichmentStatus:"ok"},{id:"demo-card-89",name:"Analyze the Pollen",quantity:1,zone:"maybeboard",pageLowestPrice:2.52,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480392/65a6ec043713c-l2pxs-gwyih-c30f2eb234aa0038a1a2f2d3f9ea5c9c.jpg",pageManaCostSymbols:["G"],pageNamePt:"Analisar o P\xF3len",enrichment:{name:"Analyze the Pollen",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"5563967f-09fd-4ccf-8892-4dd0c2544c98",imageUrl:"https://cards.scryfall.io/normal/front/5/5/5563967f-09fd-4ccf-8892-4dd0c2544c98.jpg?1783912872"},enrichmentStatus:"ok"},{id:"demo-card-90",name:"Elves of Deep Shadow",quantity:1,zone:"maybeboard",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/225/5f424367c7f30-lytngh-aeksl5-87f5dbd386107733b6e9c28afac2fd25.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos das Sombras Profundas",enrichment:{name:"Elves of Deep Shadow",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6040ba5e-7042-4095-9000-89bcb8ce1ea6",imageUrl:"https://cards.scryfall.io/normal/front/6/0/6040ba5e-7042-4095-9000-89bcb8ce1ea6.jpg?1783940403"},enrichmentStatus:"ok"},{id:"demo-card-91",name:"Turn the Earth",quantity:1,zone:"maybeboard",pageLowestPrice:.3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479864/61378f0a0d10b-v8o5g-7rsa5-14673340061378f0a0d14a.jpg",pageManaCostSymbols:["G"],pageNamePt:"Revirar a Terra",enrichment:{name:"Turn the Earth",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"34076a93-9e8f-45d4-a1d7-31f40210a5b6",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34076a93-9e8f-45d4-a1d7-31f40210a5b6.jpg?1783925569"},enrichmentStatus:"ok"},{id:"demo-card-92",name:"Autumn's Veil",quantity:1,zone:"maybeboard",pageLowestPrice:2.7,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b49df5-o2ftwz-8vg0li-82aa4b0af34c2313a562076992e50aa3.jpg",pageManaCostSymbols:["G"],pageNamePt:"V\xE9u do Outono",enrichment:{name:"Autumn's Veil",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"b911fee0-c30b-4d68-a9e2-61c40ece68b0",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b911fee0-c30b-4d68-a9e2-61c40ece68b0.jpg?1783941063"},enrichmentStatus:"ok"},{id:"demo-card-93",name:"Auroral Procession",quantity:1,zone:"maybeboard",pageLowestPrice:.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480677/67dc631e7718c-e3mgl-vid1f-a9023aa77338fee36e1df9aa24ccc360.jpg",pageManaCostSymbols:["G","U"],pageNamePt:"Auroral Procession",enrichment:{name:"Auroral Procession",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"672f94ad-65d6-4c7d-925d-165ef264626f",imageUrl:"https://cards.scryfall.io/normal/front/6/7/672f94ad-65d6-4c7d-925d-165ef264626f.jpg?1783907327"},enrichmentStatus:"ok"},{id:"demo-card-94",name:"Urborg Elf",quantity:1,zone:"maybeboard",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/209/5f42435d76b8d-g7sy0w-gwry02-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Elfo de Urborg",enrichment:{name:"Urborg Elf",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1d8521bf-d026-4d26-831e-a2f253307c93",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8521bf-d026-4d26-831e-a2f253307c93.jpg?1783945338"},enrichmentStatus:"ok"},{id:"demo-card-95",name:"Marvin, Murderous Mimic",quantity:1,zone:"maybeboard",pageLowestPrice:18.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480556/66e0798cc0f0c-by5mx-wh481-09903de95ca8edf872f080cad8185917.jpg",pageManaCostSymbols:["2"],pageNamePt:"Marvin, Murderous Mimic",enrichment:{name:"Marvin, Murderous Mimic",typeLine:"Legendary Artifact Creature \u2014 Toy",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"66898970-b99b-48f2-9240-68c301c95500",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66898970-b99b-48f2-9240-68c301c95500.jpg?1783909431"},enrichmentStatus:"ok"},{id:"demo-card-96",name:"Lively Dirge",quantity:1,zone:"maybeboard",pageLowestPrice:16.71,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480447/6605ba84c92b4-x2dsq-ikoyx-8b7348065e7b65eeacb807363ff9592c.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"N\xEAnia Animada",enrichment:{name:"Lively Dirge",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"0c35a0d3-12f7-46f3-a6b3-02a490d45ca0",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0c35a0d3-12f7-46f3-a6b3-02a490d45ca0.jpg?1783911831"},enrichmentStatus:"ok"},{id:"demo-card-97",name:"Ripples of Undeath",quantity:1,zone:"maybeboard",pageLowestPrice:34.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66563cc94ae74-pj6na-swgxa-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Ondula\xE7\xF5es de Morte-Vida",enrichment:{name:"Ripples of Undeath",typeLine:"Enchantment",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a201d1bc-e3fe-4f59-bd48-3683996ac308",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a201d1bc-e3fe-4f59-bd48-3683996ac308.jpg?1783911276"},enrichmentStatus:"ok"},{id:"demo-card-98",name:"Likeness Looter",quantity:1,zone:"maybeboard",pageLowestPrice:9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480293/64dfb3635755b-oi3ef-2x0i9-60163185064dfb363575a6.jpg",pageManaCostSymbols:["U","B"],pageNamePt:"Saqueador de Semblantes",enrichment:{name:"Likeness Looter",typeLine:"Creature \u2014 Faerie Shapeshifter",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"2957472a-825e-4904-b7e8-62bef1cb432d",imageUrl:"https://cards.scryfall.io/normal/front/2/9/2957472a-825e-4904-b7e8-62bef1cb432d.jpg?1783915070"},enrichmentStatus:"ok"},{id:"demo-card-99",name:"Fauna Shaman",quantity:1,zone:"maybeboard",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480040/63656666720b6-6nsm9-bv5at-105385685163656666720fa.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Xam\xE3 da Fauna",enrichment:{name:"Fauna Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b8b906eb-3223-474c-9b74-eda2c280f9c5",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b8b906eb-3223-474c-9b74-eda2c280f9c5.jpg?1783920047"},enrichmentStatus:"ok"},{id:"demo-card-100",name:"Bridgeworks Battle",quantity:1,zone:"maybeboard",pageLowestPrice:3.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/6650e0e290066-b7v4m-l21n5-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Batalha na Ponte Suspensa",enrichment:{name:"Bridgeworks Battle // Tanglespan Bridgeworks",typeLine:"Sorcery // Land",colorIdentity:["G"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"ebef3db0-2b58-4581-a79c-fbca9a059e63",imageUrl:"https://cards.scryfall.io/normal/front/e/b/ebef3db0-2b58-4581-a79c-fbca9a059e63.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-101",name:"Confounding Riddle",quantity:1,zone:"maybeboard",pageLowestPrice:.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480326/653c004cb47c8-6mxya-91zwm-e3bebab5af4cf841773e957a08c286d6.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Charada Confusa",enrichment:{name:"Confounding Riddle",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"f2ae23db-c391-402c-9568-65447cada66e",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f2ae23db-c391-402c-9568-65447cada66e.jpg?1783913798"},enrichmentStatus:"ok"},{id:"demo-card-102",name:"Thirst for Meaning",quantity:1,zone:"maybeboard",pageLowestPrice:.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66e09c28c2f1b-6mvea-dojfr-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Significado",enrichment:{name:"Thirst for Meaning",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"b91bd773-b36b-4a7a-a9e4-3a07cff90646",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b91bd773-b36b-4a7a-a9e4-3a07cff90646.jpg?1783909622"},enrichmentStatus:"ok"},{id:"demo-card-103",name:"Dark Tutelage",quantity:1,zone:"maybeboard",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b35eee-ym4etd-5u6plq-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Tutela Sombria",enrichment:{name:"Dark Tutelage",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ec3dd9f-3969-4fd7-97f7-e9868eb19a64",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9ec3dd9f-3969-4fd7-97f7-e9868eb19a64.jpg?1783941817"},enrichmentStatus:"ok"},{id:"demo-card-104",name:"Silundi Vision",quantity:1,zone:"maybeboard",pageLowestPrice:4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479816/5f5657febce7f-l9whf-janc5-17443137605f5657febcec8.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Vis\xE3o de Silundi",enrichment:{name:"Silundi Vision // Silundi Isle",typeLine:"Instant // Land",colorIdentity:["U"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"11568cdf-6148-494c-8b98-f5ca5797d775",imageUrl:"https://cards.scryfall.io/normal/front/1/1/11568cdf-6148-494c-8b98-f5ca5797d775.jpg?1783929393"},enrichmentStatus:"ok"},{id:"demo-card-105",name:"Oakhame Adversary",quantity:1,zone:"maybeboard",pageLowestPrice:.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db21d9eefa-fq71c-r8ct3-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Advers\xE1rio de Carvalh\xE2ndia",enrichment:{name:"Oakhame Adversary",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"9fb4e77f-e189-4ad3-9fca-8da04289e396",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fb4e77f-e189-4ad3-9fca-8da04289e396.jpg?1783932606"},enrichmentStatus:"ok"},{id:"demo-card-106",name:"Gifts Ungiven",quantity:1,zone:"maybeboard",pageLowestPrice:20,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b1dfdcd6b95-4y1vu-q24yo-213157069562b1dfdcd6bde.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"D\xE1diva Retirada",enrichment:{name:"Gifts Ungiven",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"cc950b6c-0346-4939-b36b-9f10a75f7a32",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc950b6c-0346-4939-b36b-9f10a75f7a32.jpg?1783921916"},enrichmentStatus:"ok"},{id:"demo-card-107",name:"Final Parting",quantity:1,zone:"maybeboard",pageLowestPrice:5.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480263/64bac362d6605-5ugzv-gurhi-134797155264bac362d664f.jpg",pageManaCostSymbols:["3","B","B"],pageNamePt:"Despedida Final",enrichment:{name:"Final Parting",typeLine:"Sorcery",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"94f24b7c-4952-4abc-aaba-22a529012468",imageUrl:"https://cards.scryfall.io/normal/front/9/4/94f24b7c-4952-4abc-aaba-22a529012468.jpg?1783915675"},enrichmentStatus:"ok"},{id:"demo-card-108",name:"Izoni, Thousand-Eyed",quantity:1,zone:"maybeboard",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480483/665a046b70729-iyz5a-ldofe-2d207dccf740160b346964cd929616a2.jpg",pageManaCostSymbols:["2","B","B","G","G"],pageNamePt:"Izoni dos Mil Olhos",enrichment:{name:"Izoni, Thousand-Eyed",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"75955b0e-12d6-40ba-aab5-b7b7e2bde121",imageUrl:"https://cards.scryfall.io/normal/front/7/5/75955b0e-12d6-40ba-aab5-b7b7e2bde121.jpg?1783934132"},enrichmentStatus:"ok"}];function hh(){return gh.map(e=>({...e}))}function yh(){let[e,t]=(0,wd.useState)(()=>hh()),n=ph,[r,o]=(0,wd.useState)();function a(u,g){let h=ih(e,u,g);if(h.error){o({zone:g,message:h.error});return}o(void 0),t(h.cards)}function i(u,g){t(h=>lh(h,u,g))}function l(u,g){t(h=>sh(h,u,g))}function s(u){t(g=>ch(g,u))}function c(u,g,h){t(w=>dh(w,u,g,h))}function m(){t(u=>uh(u))}return{cards:e,pageStatus:"ok",format:n,zoneError:r,moveCard:a,setQuantity:i,setPrice:l,removeCard:s,reorderWithinGroup:c,clearCustomOrder:m}}var vh=P(te(),1);function ax(e){return e==="comandante"||e==="comandanteParceiro"?"mainDeck":e}var ix=["sideboard","maybeboard"];function bh(){let[e,t]=(0,vh.useState)(()=>new Set(ix));function n(o){t(a=>{let i=new Set(a);return i.has(o)?i.delete(o):i.add(o),i})}function r(o){let a=ax(o);t(i=>{if(!i.has(a))return i;let l=new Set(i);return l.delete(a),l})}return{collapsedZones:e,toggleZoneCollapsed:n,expandZoneOf:r}}var J=P(R(),1);function xh(){let{cards:e,format:t,zoneError:n,moveCard:r,setQuantity:o,setPrice:a,removeCard:i,reorderWithinGroup:l,clearCustomOrder:s}=yh(),c="en",[m,u]=(0,ut.useState)("list"),[g,h]=(0,ut.useState)("type"),[w,v]=(0,ut.useState)("cmc"),[I,f]=(0,ut.useState)(to),[d,p]=(0,ut.useState)(),{collapsedZones:y,toggleZoneCollapsed:x,expandZoneOf:C}=bh(),[k,S]=(0,ut.useState)(),E=(0,ut.useCallback)(()=>S(void 0),[]),D=rg(),N=(0,ut.useRef)(!1),me=(0,ut.useCallback)((Y,ee,Ce)=>{N.current||S({card:Y,x:ee,y:Ce})},[]),fe=Sg(e,t),{budget:Te,legality:mt}=fe,ft=e.some(Y=>Y.customOrder!==void 0);function pe(Y){N.current=!0,p(Y.active.data.current?.card)}function $(Y,ee){r(Y,ee),C(ee)}function ke(Y){N.current=!1,p(void 0);let ee=pg(Y,e,g,w,c,ha(Y.active.rect?.current?.translated,Y.over?.rect,gd(m)));ee.kind==="move"?($(ee.cardId,ee.toZone),ee.place&&l(ee.place.groupingAxis,ee.place.groupKey,ee.place.orderedCardIds)):ee.kind==="reorder"&&l(ee.groupingAxis,ee.groupKey,ee.orderedCardIds)}return(0,J.jsxs)("div",{className:"lmde-tab",children:[(0,J.jsxs)("header",{className:"lmde-tab__header",children:[(0,J.jsx)("h1",{className:"lmde-tab__wordmark",children:"Deckbuilder Enhancer"}),(0,J.jsx)("span",{className:"lmde-demo__badge",children:"Live Demo"})]}),(0,J.jsxs)("div",{className:"lmde-deckbar",children:[(0,J.jsxs)("div",{className:"lmde-deckbar__title",children:[(0,J.jsx)("span",{className:"lmde-deckbar__name",children:"Deck de demonstra\xE7\xE3o"}),(0,J.jsx)("span",{className:"lmde-deckbar__format",children:t.label})]}),(0,J.jsxs)("div",{className:"lmde-deckbar__checks",children:[(0,J.jsx)(ah,{budget:fe.budget,value:fe.value}),(0,J.jsx)(th,{legality:mt,format:t})]})]}),(0,J.jsxs)("div",{className:"lmde-tab__body",children:[(0,J.jsx)(Jg,{filter:I,onFilterChange:f,viewMode:m,onViewModeChange:u,groupingAxis:g,onGroupingAxisChange:h,sortAxis:w,onSortAxisChange:Y=>{Y!==w&&ft&&s(),v(Y)},showResync:ft,onResync:()=>{ft&&s()}}),(0,J.jsxs)(Qp,{sensors:D,collisionDetection:Xp,onDragStart:pe,onDragEnd:ke,onDragCancel:()=>{N.current=!1,p(void 0)},children:[(0,J.jsx)(Yg,{cards:e,zoneError:n,illegalCardIds:mt.illegalCardIds,isDeckOverBudget:Te?.isOverCap??!1,viewMode:m,groupingAxis:g,sortAxis:w,sortNameLanguage:c,nameLanguage:c,filter:I,collapsedZones:y,hasCommander:t.cardCountCap!==void 0,onToggleCollapse:x,onQuantityChange:o,onRemoveCard:i,onPriceChange:a,onCardContextMenu:me}),(0,J.jsx)(eg,{}),(0,J.jsx)(Yp,{dropAnimation:null,children:d&&(m!=="list"?(0,J.jsx)(wl,{card:d,nameLanguage:c,variant:hd(m),dragOverlay:!0,className:"lmde-drag-overlay"}):(0,J.jsx)(xl,{card:d,nameLanguage:c,dragOverlay:!0,className:"lmde-drag-overlay"}))})]})]}),k&&(0,J.jsx)(Rg,{card:k.card,x:k.x,y:k.y,nameLanguage:c,onMove:$,onRemove:i,onQuantityChange:o,onClose:E})]})}var wh=`/*\r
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
/* A card's "\u22EE" would cover the mana cost on its name bar: with a mouse it\r
   shows on the card under the pointer (or focused); a touch screen keeps it. */\r
@media (hover: hover) {\r
  .lmde-tile--stack .lmde-tile__menu {\r
    opacity: 0;\r
  }\r
\r
  .lmde-tile--stack:hover .lmde-tile__menu,\r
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
/* Unsaved-changes indicator, save notice and "Salvar no LigaMagic"\r
   (ligamagic-deck-save). */\r
.lmde-tab__unsaved,\r
.lmde-tab__saved {\r
  font-size: 12px;\r
  font-weight: 600;\r
  padding: 3px 10px;\r
  border-radius: 999px;\r
  white-space: nowrap;\r
  background: var(--lmde-bg);\r
}\r
\r
.lmde-tab__unsaved {\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-tab__saved {\r
  color: var(--lmde-status-good);\r
}\r
\r
.lmde-tab__save {\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 600;\r
  padding: 5px 12px;\r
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
  gap: 10px 20px;\r
  flex-wrap: wrap;\r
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
  max-width: 320px;\r
  flex-shrink: 1;\r
  margin-right: auto;\r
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
}\r
\r
/* On the white bar, chips get a border instead of sitting on orange. */\r
.lmde-toolbar .lmde-search__input,\r
.lmde-deckbar .lmde-tab__unsaved,\r
.lmde-deckbar .lmde-tab__saved {\r
  border: 1px solid var(--lmde-line-strong);\r
}\r
\r
.lmde-deckbar .lmde-tab__save {\r
  border-color: var(--lmde-primary-strong);\r
}\r
\r
/* "Salvar" stays orange with nothing to save; the save state beside it\r
   ("Salvo" / "Altera\xE7\xF5es n\xE3o salvas") says whether there is anything to save. */\r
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
.lmde-search__input {\r
  box-sizing: border-box;\r
  width: 100%;\r
  font: inherit;\r
  font-size: 14px;\r
  padding: 8px 12px;\r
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
.lmde-search__show-original {\r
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
.lmde-skeleton__filter {\r
  flex: 0 1 320px;\r
  min-width: 200px;\r
  height: var(--lmde-control-height);\r
  border-radius: var(--lmde-radius);\r
}\r
\r
.lmde-skeleton__controls {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 10px;\r
  margin-left: auto;\r
}\r
\r
.lmde-skeleton__control {\r
  width: 130px;\r
  height: var(--lmde-control-height);\r
  border-radius: var(--lmde-radius);\r
}\r
\r
.lmde-skeleton__control--square {\r
  width: var(--lmde-control-height);\r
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
  margin: 2px 0;\r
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
.lmde-skeleton__status {\r
  grid-column: 3;\r
  grid-row: 1;\r
  justify-self: end;\r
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
  flex-wrap: wrap;\r
  gap: 6px 16px;\r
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
.lmde-legality {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  font-size: 13px;\r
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
.lmde-legality__as-of {\r
  font-size: 11px;\r
  color: var(--lmde-text-soft);\r
  flex-shrink: 0;\r
}\r
\r
.lmde-tab__view-toggle {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
}\r
\r
.lmde-tab__view-toggle-label {\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-tab__view-toggle button {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-bg);\r
  color: var(--lmde-text);\r
  padding: 5px 7px;\r
  cursor: pointer;\r
}\r
\r
.lmde-tab__view-toggle button:hover {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-tab__view-toggle button[aria-pressed="true"] {\r
  background: var(--lmde-primary-strong);\r
  border-color: var(--lmde-primary-strong);\r
  color: #ffffff;\r
}\r
\r
.lmde-tab__grouping {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-tab__grouping select {\r
  font-family: var(--lmde-font-body);\r
  font-size: 13px;\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-bg);\r
  color: var(--lmde-text);\r
  padding: 4px 8px;\r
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
/* Deck bar and toolbar controls share one height, so the two text fields\r
   don't stand taller than the buttons beside them. */\r
.lmde-search__input,\r
.lmde-deckbar .lmde-tab__save,\r
.lmde-filter__button,\r
.lmde-toolbar select,\r
.lmde-toolbar .lmde-tab__view-toggle button,\r
.lmde-toolbar .lmde-tab__resync-sort {\r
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
.lmde-toolbar .lmde-tab__view-toggle button {\r
  width: var(--lmde-control-height);\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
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
  /* Deck bar: the menu, the deck's name and "Salvar" on top; the filters\r
     and view controls below them; then card search and the totals. */\r
  .lmde-deckbar,\r
  .lmde-tab__header {\r
    padding: 8px 12px;\r
    gap: 8px 10px;\r
  }\r
\r
  .lmde-deckbar__title {\r
    max-width: none;\r
    flex: 1 1 0;\r
  }\r
\r
  .lmde-deckbar__name {\r
    font-size: 16px;\r
  }\r
\r
  /* The value and legality get a row of their own under the deck's name\r
     and "Salvar", so the name keeps its width. */\r
  .lmde-deckbar__checks {\r
    order: 10;\r
    flex: 1 1 100%;\r
    gap: 6px 12px;\r
  }\r
\r
  .lmde-toolbar__end {\r
    flex: 1 1 100%;\r
    margin-left: 0;\r
  }\r
\r
  .lmde-toolbar__end .lmde-search {\r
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
  .lmde-skeleton__filter {\r
    flex: 1 1 100%;\r
    min-width: 0;\r
  }\r
\r
  .lmde-skeleton__controls {\r
    margin-left: 0;\r
  }\r
\r
  .lmde-tab__view-toggle-label {\r
    display: none;\r
  }\r
\r
  /* "Agrupar por" and "Ordenar por" stay for screen readers only, so\r
     "Filtros", the view toggle and both selects fit on one row and the\r
     sticky bar stays short. */\r
  .lmde-tab__grouping-text {\r
    position: absolute;\r
    width: 1px;\r
    height: 1px;\r
    overflow: hidden;\r
    clip: rect(0 0 0 0);\r
    white-space: nowrap;\r
  }\r
\r
  .lmde-toolbar {\r
    gap: 8px;\r
  }\r
\r
  /* Under "Filtros" and the view buttons when they fill the row. */\r
  .lmde-toolbar .lmde-tab__grouping {\r
    flex: 1 1 0;\r
    min-width: 130px;\r
  }\r
\r
  .lmde-toolbar .lmde-tab__grouping select {\r
    width: 100%;\r
    min-width: 0;\r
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
  .lmde-legality {\r
    font-size: 12px;\r
  }\r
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
`;var Sh=P(R(),1),_h=document.createElement("style");_h.textContent=wh;document.head.appendChild(_h);var kh=document.getElementById("root");kh&&(0,Ch.createRoot)(kh).render((0,Sh.jsx)(xh,{}));})();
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
