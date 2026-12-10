"use strict";(()=>{var Mh=Object.create;var Nc=Object.defineProperty;var Th=Object.getOwnPropertyDescriptor;var Ah=Object.getOwnPropertyNames;var Uh=Object.getPrototypeOf,Oh=Object.prototype.hasOwnProperty;var Bt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var jh=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Ah(t))!Oh.call(e,a)&&a!==n&&Nc(e,a,{get:()=>t[a],enumerable:!(r=Th(t,a))||r.enumerable});return e};var P=(e,t,n)=>(n=e!=null?Mh(Uh(e)):{},jh(t||!e||!e.__esModule?Nc(n,"default",{value:e,enumerable:!0}):n,e));var Gc=Bt(R=>{"use strict";var ca=Symbol.for("react.element"),Bh=Symbol.for("react.portal"),Fh=Symbol.for("react.fragment"),qh=Symbol.for("react.strict_mode"),Gh=Symbol.for("react.profiler"),Vh=Symbol.for("react.provider"),$h=Symbol.for("react.context"),Wh=Symbol.for("react.forward_ref"),Hh=Symbol.for("react.suspense"),Zh=Symbol.for("react.memo"),Qh=Symbol.for("react.lazy"),zc=Symbol.iterator;function Kh(e){return e===null||typeof e!="object"?null:(e=zc&&e[zc]||e["@@iterator"],typeof e=="function"?e:null)}var Tc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ac=Object.assign,Uc={};function mr(e,t,n){this.props=e,this.context=t,this.refs=Uc,this.updater=n||Tc}mr.prototype.isReactComponent={};mr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};mr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Oc(){}Oc.prototype=mr.prototype;function Pl(e,t,n){this.props=e,this.context=t,this.refs=Uc,this.updater=n||Tc}var Nl=Pl.prototype=new Oc;Nl.constructor=Pl;Ac(Nl,mr.prototype);Nl.isPureReactComponent=!0;var Rc=Array.isArray,jc=Object.prototype.hasOwnProperty,zl={current:null},Bc={key:!0,ref:!0,__self:!0,__source:!0};function Fc(e,t,n){var r,a={},o=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(o=""+t.key),t)jc.call(t,r)&&!Bc.hasOwnProperty(r)&&(a[r]=t[r]);var l=arguments.length-2;if(l===1)a.children=n;else if(1<l){for(var s=Array(l),d=0;d<l;d++)s[d]=arguments[d+2];a.children=s}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)a[r]===void 0&&(a[r]=l[r]);return{$$typeof:ca,type:e,key:o,ref:i,props:a,_owner:zl.current}}function Yh(e,t){return{$$typeof:ca,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Rl(e){return typeof e=="object"&&e!==null&&e.$$typeof===ca}function Xh(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Mc=/\/+/g;function El(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Xh(""+e.key):t.toString(36)}function Io(e,t,n,r,a){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case ca:case Bh:i=!0}}if(i)return i=e,a=a(i),e=r===""?"."+El(i,0):r,Rc(a)?(n="",e!=null&&(n=e.replace(Mc,"$&/")+"/"),Io(a,t,n,"",function(d){return d})):a!=null&&(Rl(a)&&(a=Yh(a,n+(!a.key||i&&i.key===a.key?"":(""+a.key).replace(Mc,"$&/")+"/")+e)),t.push(a)),1;if(i=0,r=r===""?".":r+":",Rc(e))for(var l=0;l<e.length;l++){o=e[l];var s=r+El(o,l);i+=Io(o,t,n,s,a)}else if(s=Kh(e),typeof s=="function")for(e=s.call(e),l=0;!(o=e.next()).done;)o=o.value,s=r+El(o,l++),i+=Io(o,t,n,s,a);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function So(e,t,n){if(e==null)return e;var r=[],a=0;return Io(e,r,"","",function(o){return t.call(n,o,a++)}),r}function Jh(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ne={current:null},Do={transition:null},ey={ReactCurrentDispatcher:Ne,ReactCurrentBatchConfig:Do,ReactCurrentOwner:zl};function qc(){throw Error("act(...) is not supported in production builds of React.")}R.Children={map:So,forEach:function(e,t,n){So(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return So(e,function(){t++}),t},toArray:function(e){return So(e,function(t){return t})||[]},only:function(e){if(!Rl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};R.Component=mr;R.Fragment=Fh;R.Profiler=Gh;R.PureComponent=Pl;R.StrictMode=qh;R.Suspense=Hh;R.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ey;R.act=qc;R.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Ac({},e.props),a=e.key,o=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,i=zl.current),t.key!==void 0&&(a=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(s in t)jc.call(t,s)&&!Bc.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&l!==void 0?l[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){l=Array(s);for(var d=0;d<s;d++)l[d]=arguments[d+2];r.children=l}return{$$typeof:ca,type:e.type,key:a,ref:o,props:r,_owner:i}};R.createContext=function(e){return e={$$typeof:$h,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Vh,_context:e},e.Consumer=e};R.createElement=Fc;R.createFactory=function(e){var t=Fc.bind(null,e);return t.type=e,t};R.createRef=function(){return{current:null}};R.forwardRef=function(e){return{$$typeof:Wh,render:e}};R.isValidElement=Rl;R.lazy=function(e){return{$$typeof:Qh,_payload:{_status:-1,_result:e},_init:Jh}};R.memo=function(e,t){return{$$typeof:Zh,type:e,compare:t===void 0?null:t}};R.startTransition=function(e){var t=Do.transition;Do.transition={};try{e()}finally{Do.transition=t}};R.unstable_act=qc;R.useCallback=function(e,t){return Ne.current.useCallback(e,t)};R.useContext=function(e){return Ne.current.useContext(e)};R.useDebugValue=function(){};R.useDeferredValue=function(e){return Ne.current.useDeferredValue(e)};R.useEffect=function(e,t){return Ne.current.useEffect(e,t)};R.useId=function(){return Ne.current.useId()};R.useImperativeHandle=function(e,t,n){return Ne.current.useImperativeHandle(e,t,n)};R.useInsertionEffect=function(e,t){return Ne.current.useInsertionEffect(e,t)};R.useLayoutEffect=function(e,t){return Ne.current.useLayoutEffect(e,t)};R.useMemo=function(e,t){return Ne.current.useMemo(e,t)};R.useReducer=function(e,t,n){return Ne.current.useReducer(e,t,n)};R.useRef=function(e){return Ne.current.useRef(e)};R.useState=function(e){return Ne.current.useState(e)};R.useSyncExternalStore=function(e,t,n){return Ne.current.useSyncExternalStore(e,t,n)};R.useTransition=function(){return Ne.current.useTransition()};R.version="18.3.1"});var te=Bt((ix,Vc)=>{"use strict";Vc.exports=Gc()});var eu=Bt(V=>{"use strict";function Ul(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<Lo(a,t))e[r]=t,e[n]=a,n=r;else break e}}function mt(e){return e.length===0?null:e[0]}function Po(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,a=e.length,o=a>>>1;r<o;){var i=2*(r+1)-1,l=e[i],s=i+1,d=e[s];if(0>Lo(l,n))s<a&&0>Lo(d,l)?(e[r]=d,e[s]=n,r=s):(e[r]=l,e[i]=n,r=i);else if(s<a&&0>Lo(d,n))e[r]=d,e[s]=n,r=s;else break e}}return t}function Lo(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?($c=performance,V.unstable_now=function(){return $c.now()}):(Ml=Date,Wc=Ml.now(),V.unstable_now=function(){return Ml.now()-Wc});var $c,Ml,Wc,Lt=[],ln=[],ty=1,rt=null,_e=3,No=!1,zn=!1,ma=!1,Qc=typeof setTimeout=="function"?setTimeout:null,Kc=typeof clearTimeout=="function"?clearTimeout:null,Hc=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Ol(e){for(var t=mt(ln);t!==null;){if(t.callback===null)Po(ln);else if(t.startTime<=e)Po(ln),t.sortIndex=t.expirationTime,Ul(Lt,t);else break;t=mt(ln)}}function jl(e){if(ma=!1,Ol(e),!zn)if(mt(Lt)!==null)zn=!0,Fl(Bl);else{var t=mt(ln);t!==null&&ql(jl,t.startTime-e)}}function Bl(e,t){zn=!1,ma&&(ma=!1,Kc(fa),fa=-1),No=!0;var n=_e;try{for(Ol(t),rt=mt(Lt);rt!==null&&(!(rt.expirationTime>t)||e&&!Jc());){var r=rt.callback;if(typeof r=="function"){rt.callback=null,_e=rt.priorityLevel;var a=r(rt.expirationTime<=t);t=V.unstable_now(),typeof a=="function"?rt.callback=a:rt===mt(Lt)&&Po(Lt),Ol(t)}else Po(Lt);rt=mt(Lt)}if(rt!==null)var o=!0;else{var i=mt(ln);i!==null&&ql(jl,i.startTime-t),o=!1}return o}finally{rt=null,_e=n,No=!1}}var zo=!1,Eo=null,fa=-1,Yc=5,Xc=-1;function Jc(){return!(V.unstable_now()-Xc<Yc)}function Tl(){if(Eo!==null){var e=V.unstable_now();Xc=e;var t=!0;try{t=Eo(!0,e)}finally{t?ua():(zo=!1,Eo=null)}}else zo=!1}var ua;typeof Hc=="function"?ua=function(){Hc(Tl)}:typeof MessageChannel<"u"?(Al=new MessageChannel,Zc=Al.port2,Al.port1.onmessage=Tl,ua=function(){Zc.postMessage(null)}):ua=function(){Qc(Tl,0)};var Al,Zc;function Fl(e){Eo=e,zo||(zo=!0,ua())}function ql(e,t){fa=Qc(function(){e(V.unstable_now())},t)}V.unstable_IdlePriority=5;V.unstable_ImmediatePriority=1;V.unstable_LowPriority=4;V.unstable_NormalPriority=3;V.unstable_Profiling=null;V.unstable_UserBlockingPriority=2;V.unstable_cancelCallback=function(e){e.callback=null};V.unstable_continueExecution=function(){zn||No||(zn=!0,Fl(Bl))};V.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Yc=0<e?Math.floor(1e3/e):5};V.unstable_getCurrentPriorityLevel=function(){return _e};V.unstable_getFirstCallbackNode=function(){return mt(Lt)};V.unstable_next=function(e){switch(_e){case 1:case 2:case 3:var t=3;break;default:t=_e}var n=_e;_e=t;try{return e()}finally{_e=n}};V.unstable_pauseExecution=function(){};V.unstable_requestPaint=function(){};V.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=_e;_e=e;try{return t()}finally{_e=n}};V.unstable_scheduleCallback=function(e,t,n){var r=V.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=n+a,e={id:ty++,callback:t,priorityLevel:e,startTime:n,expirationTime:a,sortIndex:-1},n>r?(e.sortIndex=n,Ul(ln,e),mt(Lt)===null&&e===mt(ln)&&(ma?(Kc(fa),fa=-1):ma=!0,ql(jl,n-r))):(e.sortIndex=a,Ul(Lt,e),zn||No||(zn=!0,Fl(Bl))),e};V.unstable_shouldYield=Jc;V.unstable_wrapCallback=function(e){var t=_e;return function(){var n=_e;_e=t;try{return e.apply(this,arguments)}finally{_e=n}}}});var nu=Bt((sx,tu)=>{"use strict";tu.exports=eu()});var lp=Bt(Ke=>{"use strict";var ny=te(),Ze=nu();function S(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var dm=new Set,Ta={};function $n(e,t){Rr(e,t),Rr(e+"Capture",t)}function Rr(e,t){for(Ta[e]=t,e=0;e<t.length;e++)dm.add(t[e])}var Wt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),us=Object.prototype.hasOwnProperty,ry=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ru={},au={};function ay(e){return us.call(au,e)?!0:us.call(ru,e)?!1:ry.test(e)?au[e]=!0:(ru[e]=!0,!1)}function oy(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function iy(e,t,n,r){if(t===null||typeof t>"u"||oy(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Me(e,t,n,r,a,o,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=a,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=i}var we={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){we[e]=new Me(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];we[t]=new Me(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){we[e]=new Me(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){we[e]=new Me(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){we[e]=new Me(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){we[e]=new Me(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){we[e]=new Me(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){we[e]=new Me(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){we[e]=new Me(e,5,!1,e.toLowerCase(),null,!1,!1)});var rd=/[\-:]([a-z])/g;function ad(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(rd,ad);we[t]=new Me(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(rd,ad);we[t]=new Me(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(rd,ad);we[t]=new Me(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){we[e]=new Me(e,1,!1,e.toLowerCase(),null,!1,!1)});we.xlinkHref=new Me("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){we[e]=new Me(e,1,!1,e.toLowerCase(),null,!0,!0)});function od(e,t,n,r){var a=we.hasOwnProperty(t)?we[t]:null;(a!==null?a.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(iy(t,n,a,r)&&(n=null),r||a===null?ay(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):a.mustUseProperty?e[a.propertyName]=n===null?a.type===3?!1:"":n:(t=a.attributeName,r=a.attributeNamespace,n===null?e.removeAttribute(t):(a=a.type,n=a===3||a===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Kt=ny.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ro=Symbol.for("react.element"),gr=Symbol.for("react.portal"),hr=Symbol.for("react.fragment"),id=Symbol.for("react.strict_mode"),ms=Symbol.for("react.profiler"),cm=Symbol.for("react.provider"),um=Symbol.for("react.context"),ld=Symbol.for("react.forward_ref"),fs=Symbol.for("react.suspense"),ps=Symbol.for("react.suspense_list"),sd=Symbol.for("react.memo"),dn=Symbol.for("react.lazy"),mm=Symbol.for("react.offscreen"),ou=Symbol.iterator;function pa(e){return e===null||typeof e!="object"?null:(e=ou&&e[ou]||e["@@iterator"],typeof e=="function"?e:null)}var Y=Object.assign,Gl;function ka(e){if(Gl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Gl=t&&t[1]||""}return`
`+Gl+e}var Vl=!1;function $l(e,t){if(!e||Vl)return"";Vl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var r=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){r=d}e.call(t.prototype)}else{try{throw Error()}catch(d){r=d}e()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var a=d.stack.split(`
`),o=r.stack.split(`
`),i=a.length-1,l=o.length-1;1<=i&&0<=l&&a[i]!==o[l];)l--;for(;1<=i&&0<=l;i--,l--)if(a[i]!==o[l]){if(i!==1||l!==1)do if(i--,l--,0>l||a[i]!==o[l]){var s=`
`+a[i].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=i&&0<=l);break}}}finally{Vl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?ka(e):""}function ly(e){switch(e.tag){case 5:return ka(e.type);case 16:return ka("Lazy");case 13:return ka("Suspense");case 19:return ka("SuspenseList");case 0:case 2:case 15:return e=$l(e.type,!1),e;case 11:return e=$l(e.type.render,!1),e;case 1:return e=$l(e.type,!0),e;default:return""}}function gs(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case hr:return"Fragment";case gr:return"Portal";case ms:return"Profiler";case id:return"StrictMode";case fs:return"Suspense";case ps:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case um:return(e.displayName||"Context")+".Consumer";case cm:return(e._context.displayName||"Context")+".Provider";case ld:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case sd:return t=e.displayName||null,t!==null?t:gs(e.type)||"Memo";case dn:t=e._payload,e=e._init;try{return gs(e(t))}catch{}}return null}function sy(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return gs(t);case 8:return t===id?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Cn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function fm(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function dy(e){var t=fm(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(i){r=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Mo(e){e._valueTracker||(e._valueTracker=dy(e))}function pm(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=fm(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function si(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function hs(e,t){var n=t.checked;return Y({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function iu(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Cn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function gm(e,t){t=t.checked,t!=null&&od(e,"checked",t,!1)}function ys(e,t){gm(e,t);var n=Cn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?vs(e,t.type,n):t.hasOwnProperty("defaultValue")&&vs(e,t.type,Cn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function lu(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function vs(e,t,n){(t!=="number"||si(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Ca=Array.isArray;function Dr(e,t,n,r){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Cn(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function bs(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(S(91));return Y({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function su(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(S(92));if(Ca(n)){if(1<n.length)throw Error(S(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Cn(n)}}function hm(e,t){var n=Cn(t.value),r=Cn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function du(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function ym(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function xs(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?ym(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var To,vm=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,a){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,a)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(To=To||document.createElement("div"),To.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=To.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Aa(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Ia={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},cy=["Webkit","ms","Moz","O"];Object.keys(Ia).forEach(function(e){cy.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Ia[t]=Ia[e]})});function bm(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Ia.hasOwnProperty(e)&&Ia[e]?(""+t).trim():t+"px"}function xm(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,a=bm(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,a):e[n]=a}}var uy=Y({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ws(e,t){if(t){if(uy[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(S(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(S(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(S(61))}if(t.style!=null&&typeof t.style!="object")throw Error(S(62))}}function ks(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Cs=null;function dd(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var _s=null,Lr=null,Er=null;function cu(e){if(e=eo(e)){if(typeof _s!="function")throw Error(S(280));var t=e.stateNode;t&&(t=Ai(t),_s(e.stateNode,e.type,t))}}function wm(e){Lr?Er?Er.push(e):Er=[e]:Lr=e}function km(){if(Lr){var e=Lr,t=Er;if(Er=Lr=null,cu(e),t)for(e=0;e<t.length;e++)cu(t[e])}}function Cm(e,t){return e(t)}function _m(){}var Wl=!1;function Sm(e,t,n){if(Wl)return e(t,n);Wl=!0;try{return Cm(e,t,n)}finally{Wl=!1,(Lr!==null||Er!==null)&&(_m(),km())}}function Ua(e,t){var n=e.stateNode;if(n===null)return null;var r=Ai(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(S(231,t,typeof n));return n}var Ss=!1;if(Wt)try{fr={},Object.defineProperty(fr,"passive",{get:function(){Ss=!0}}),window.addEventListener("test",fr,fr),window.removeEventListener("test",fr,fr)}catch{Ss=!1}var fr;function my(e,t,n,r,a,o,i,l,s){var d=Array.prototype.slice.call(arguments,3);try{t.apply(n,d)}catch(m){this.onError(m)}}var Da=!1,di=null,ci=!1,Is=null,fy={onError:function(e){Da=!0,di=e}};function py(e,t,n,r,a,o,i,l,s){Da=!1,di=null,my.apply(fy,arguments)}function gy(e,t,n,r,a,o,i,l,s){if(py.apply(this,arguments),Da){if(Da){var d=di;Da=!1,di=null}else throw Error(S(198));ci||(ci=!0,Is=d)}}function Wn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Im(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function uu(e){if(Wn(e)!==e)throw Error(S(188))}function hy(e){var t=e.alternate;if(!t){if(t=Wn(e),t===null)throw Error(S(188));return t!==e?null:e}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return uu(a),e;if(o===r)return uu(a),t;o=o.sibling}throw Error(S(188))}if(n.return!==r.return)n=a,r=o;else{for(var i=!1,l=a.child;l;){if(l===n){i=!0,n=a,r=o;break}if(l===r){i=!0,r=a,n=o;break}l=l.sibling}if(!i){for(l=o.child;l;){if(l===n){i=!0,n=o,r=a;break}if(l===r){i=!0,r=o,n=a;break}l=l.sibling}if(!i)throw Error(S(189))}}if(n.alternate!==r)throw Error(S(190))}if(n.tag!==3)throw Error(S(188));return n.stateNode.current===n?e:t}function Dm(e){return e=hy(e),e!==null?Lm(e):null}function Lm(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Lm(e);if(t!==null)return t;e=e.sibling}return null}var Em=Ze.unstable_scheduleCallback,mu=Ze.unstable_cancelCallback,yy=Ze.unstable_shouldYield,vy=Ze.unstable_requestPaint,ne=Ze.unstable_now,by=Ze.unstable_getCurrentPriorityLevel,cd=Ze.unstable_ImmediatePriority,Pm=Ze.unstable_UserBlockingPriority,ui=Ze.unstable_NormalPriority,xy=Ze.unstable_LowPriority,Nm=Ze.unstable_IdlePriority,zi=null,zt=null;function wy(e){if(zt&&typeof zt.onCommitFiberRoot=="function")try{zt.onCommitFiberRoot(zi,e,void 0,(e.current.flags&128)===128)}catch{}}var yt=Math.clz32?Math.clz32:_y,ky=Math.log,Cy=Math.LN2;function _y(e){return e>>>=0,e===0?32:31-(ky(e)/Cy|0)|0}var Ao=64,Uo=4194304;function _a(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function mi(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,a=e.suspendedLanes,o=e.pingedLanes,i=n&268435455;if(i!==0){var l=i&~a;l!==0?r=_a(l):(o&=i,o!==0&&(r=_a(o)))}else i=n&~a,i!==0?r=_a(i):o!==0&&(r=_a(o));if(r===0)return 0;if(t!==0&&t!==r&&(t&a)===0&&(a=r&-r,o=t&-t,a>=o||a===16&&(o&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-yt(t),a=1<<n,r|=e[n],t&=~a;return r}function Sy(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Iy(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,o=e.pendingLanes;0<o;){var i=31-yt(o),l=1<<i,s=a[i];s===-1?((l&n)===0||(l&r)!==0)&&(a[i]=Sy(l,t)):s<=t&&(e.expiredLanes|=l),o&=~l}}function Ds(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function zm(){var e=Ao;return Ao<<=1,(Ao&4194240)===0&&(Ao=64),e}function Hl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Xa(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-yt(t),e[t]=n}function Dy(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var a=31-yt(n),o=1<<a;t[a]=0,r[a]=-1,e[a]=-1,n&=~o}}function ud(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-yt(n),a=1<<r;a&t|e[r]&t&&(e[r]|=t),n&=~a}}var B=0;function Rm(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Mm,md,Tm,Am,Um,Ls=!1,Oo=[],gn=null,hn=null,yn=null,Oa=new Map,ja=new Map,un=[],Ly="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function fu(e,t){switch(e){case"focusin":case"focusout":gn=null;break;case"dragenter":case"dragleave":hn=null;break;case"mouseover":case"mouseout":yn=null;break;case"pointerover":case"pointerout":Oa.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ja.delete(t.pointerId)}}function ga(e,t,n,r,a,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[a]},t!==null&&(t=eo(t),t!==null&&md(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function Ey(e,t,n,r,a){switch(t){case"focusin":return gn=ga(gn,e,t,n,r,a),!0;case"dragenter":return hn=ga(hn,e,t,n,r,a),!0;case"mouseover":return yn=ga(yn,e,t,n,r,a),!0;case"pointerover":var o=a.pointerId;return Oa.set(o,ga(Oa.get(o)||null,e,t,n,r,a)),!0;case"gotpointercapture":return o=a.pointerId,ja.set(o,ga(ja.get(o)||null,e,t,n,r,a)),!0}return!1}function Om(e){var t=Tn(e.target);if(t!==null){var n=Wn(t);if(n!==null){if(t=n.tag,t===13){if(t=Im(n),t!==null){e.blockedOn=t,Um(e.priority,function(){Tm(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Xo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Es(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Cs=r,n.target.dispatchEvent(r),Cs=null}else return t=eo(n),t!==null&&md(t),e.blockedOn=n,!1;t.shift()}return!0}function pu(e,t,n){Xo(e)&&n.delete(t)}function Py(){Ls=!1,gn!==null&&Xo(gn)&&(gn=null),hn!==null&&Xo(hn)&&(hn=null),yn!==null&&Xo(yn)&&(yn=null),Oa.forEach(pu),ja.forEach(pu)}function ha(e,t){e.blockedOn===t&&(e.blockedOn=null,Ls||(Ls=!0,Ze.unstable_scheduleCallback(Ze.unstable_NormalPriority,Py)))}function Ba(e){function t(a){return ha(a,e)}if(0<Oo.length){ha(Oo[0],e);for(var n=1;n<Oo.length;n++){var r=Oo[n];r.blockedOn===e&&(r.blockedOn=null)}}for(gn!==null&&ha(gn,e),hn!==null&&ha(hn,e),yn!==null&&ha(yn,e),Oa.forEach(t),ja.forEach(t),n=0;n<un.length;n++)r=un[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<un.length&&(n=un[0],n.blockedOn===null);)Om(n),n.blockedOn===null&&un.shift()}var Pr=Kt.ReactCurrentBatchConfig,fi=!0;function Ny(e,t,n,r){var a=B,o=Pr.transition;Pr.transition=null;try{B=1,fd(e,t,n,r)}finally{B=a,Pr.transition=o}}function zy(e,t,n,r){var a=B,o=Pr.transition;Pr.transition=null;try{B=4,fd(e,t,n,r)}finally{B=a,Pr.transition=o}}function fd(e,t,n,r){if(fi){var a=Es(e,t,n,r);if(a===null)es(e,t,r,pi,n),fu(e,r);else if(Ey(a,e,t,n,r))r.stopPropagation();else if(fu(e,r),t&4&&-1<Ly.indexOf(e)){for(;a!==null;){var o=eo(a);if(o!==null&&Mm(o),o=Es(e,t,n,r),o===null&&es(e,t,r,pi,n),o===a)break;a=o}a!==null&&r.stopPropagation()}else es(e,t,r,null,n)}}var pi=null;function Es(e,t,n,r){if(pi=null,e=dd(r),e=Tn(e),e!==null)if(t=Wn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Im(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return pi=e,null}function jm(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(by()){case cd:return 1;case Pm:return 4;case ui:case xy:return 16;case Nm:return 536870912;default:return 16}default:return 16}}var fn=null,pd=null,Jo=null;function Bm(){if(Jo)return Jo;var e,t=pd,n=t.length,r,a="value"in fn?fn.value:fn.textContent,o=a.length;for(e=0;e<n&&t[e]===a[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===a[o-r];r++);return Jo=a.slice(e,1<r?1-r:void 0)}function ei(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function jo(){return!0}function gu(){return!1}function Qe(e){function t(n,r,a,o,i){this._reactName=n,this._targetInst=a,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?jo:gu,this.isPropagationStopped=gu,this}return Y(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=jo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=jo)},persist:function(){},isPersistent:jo}),t}var Br={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gd=Qe(Br),Ja=Y({},Br,{view:0,detail:0}),Ry=Qe(Ja),Zl,Ql,ya,Ri=Y({},Ja,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ya&&(ya&&e.type==="mousemove"?(Zl=e.screenX-ya.screenX,Ql=e.screenY-ya.screenY):Ql=Zl=0,ya=e),Zl)},movementY:function(e){return"movementY"in e?e.movementY:Ql}}),hu=Qe(Ri),My=Y({},Ri,{dataTransfer:0}),Ty=Qe(My),Ay=Y({},Ja,{relatedTarget:0}),Kl=Qe(Ay),Uy=Y({},Br,{animationName:0,elapsedTime:0,pseudoElement:0}),Oy=Qe(Uy),jy=Y({},Br,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),By=Qe(jy),Fy=Y({},Br,{data:0}),yu=Qe(Fy),qy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Vy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $y(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Vy[e])?!!t[e]:!1}function hd(){return $y}var Wy=Y({},Ja,{key:function(e){if(e.key){var t=qy[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ei(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Gy[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hd,charCode:function(e){return e.type==="keypress"?ei(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ei(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Hy=Qe(Wy),Zy=Y({},Ri,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),vu=Qe(Zy),Qy=Y({},Ja,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hd}),Ky=Qe(Qy),Yy=Y({},Br,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xy=Qe(Yy),Jy=Y({},Ri,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),e0=Qe(Jy),t0=[9,13,27,32],yd=Wt&&"CompositionEvent"in window,La=null;Wt&&"documentMode"in document&&(La=document.documentMode);var n0=Wt&&"TextEvent"in window&&!La,Fm=Wt&&(!yd||La&&8<La&&11>=La),bu=" ",xu=!1;function qm(e,t){switch(e){case"keyup":return t0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var yr=!1;function r0(e,t){switch(e){case"compositionend":return Gm(t);case"keypress":return t.which!==32?null:(xu=!0,bu);case"textInput":return e=t.data,e===bu&&xu?null:e;default:return null}}function a0(e,t){if(yr)return e==="compositionend"||!yd&&qm(e,t)?(e=Bm(),Jo=pd=fn=null,yr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Fm&&t.locale!=="ko"?null:t.data;default:return null}}var o0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!o0[e.type]:t==="textarea"}function Vm(e,t,n,r){wm(r),t=gi(t,"onChange"),0<t.length&&(n=new gd("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Ea=null,Fa=null;function i0(e){tf(e,0)}function Mi(e){var t=xr(e);if(pm(t))return e}function l0(e,t){if(e==="change")return t}var $m=!1;Wt&&(Wt?(Fo="oninput"in document,Fo||(Yl=document.createElement("div"),Yl.setAttribute("oninput","return;"),Fo=typeof Yl.oninput=="function"),Bo=Fo):Bo=!1,$m=Bo&&(!document.documentMode||9<document.documentMode));var Bo,Fo,Yl;function ku(){Ea&&(Ea.detachEvent("onpropertychange",Wm),Fa=Ea=null)}function Wm(e){if(e.propertyName==="value"&&Mi(Fa)){var t=[];Vm(t,Fa,e,dd(e)),Sm(i0,t)}}function s0(e,t,n){e==="focusin"?(ku(),Ea=t,Fa=n,Ea.attachEvent("onpropertychange",Wm)):e==="focusout"&&ku()}function d0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Mi(Fa)}function c0(e,t){if(e==="click")return Mi(t)}function u0(e,t){if(e==="input"||e==="change")return Mi(t)}function m0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var bt=typeof Object.is=="function"?Object.is:m0;function qa(e,t){if(bt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var a=n[r];if(!us.call(t,a)||!bt(e[a],t[a]))return!1}return!0}function Cu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function _u(e,t){var n=Cu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Cu(n)}}function Hm(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Hm(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Zm(){for(var e=window,t=si();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=si(e.document)}return t}function vd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function f0(e){var t=Zm(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Hm(n.ownerDocument.documentElement,n)){if(r!==null&&vd(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=n.textContent.length,o=Math.min(r.start,a);r=r.end===void 0?o:Math.min(r.end,a),!e.extend&&o>r&&(a=r,r=o,o=a),a=_u(n,o);var i=_u(n,r);a&&i&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var p0=Wt&&"documentMode"in document&&11>=document.documentMode,vr=null,Ps=null,Pa=null,Ns=!1;function Su(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ns||vr==null||vr!==si(r)||(r=vr,"selectionStart"in r&&vd(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Pa&&qa(Pa,r)||(Pa=r,r=gi(Ps,"onSelect"),0<r.length&&(t=new gd("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=vr)))}function qo(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var br={animationend:qo("Animation","AnimationEnd"),animationiteration:qo("Animation","AnimationIteration"),animationstart:qo("Animation","AnimationStart"),transitionend:qo("Transition","TransitionEnd")},Xl={},Qm={};Wt&&(Qm=document.createElement("div").style,"AnimationEvent"in window||(delete br.animationend.animation,delete br.animationiteration.animation,delete br.animationstart.animation),"TransitionEvent"in window||delete br.transitionend.transition);function Ti(e){if(Xl[e])return Xl[e];if(!br[e])return e;var t=br[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Qm)return Xl[e]=t[n];return e}var Km=Ti("animationend"),Ym=Ti("animationiteration"),Xm=Ti("animationstart"),Jm=Ti("transitionend"),ef=new Map,Iu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Sn(e,t){ef.set(e,t),$n(t,[e])}for(Go=0;Go<Iu.length;Go++)Vo=Iu[Go],Du=Vo.toLowerCase(),Lu=Vo[0].toUpperCase()+Vo.slice(1),Sn(Du,"on"+Lu);var Vo,Du,Lu,Go;Sn(Km,"onAnimationEnd");Sn(Ym,"onAnimationIteration");Sn(Xm,"onAnimationStart");Sn("dblclick","onDoubleClick");Sn("focusin","onFocus");Sn("focusout","onBlur");Sn(Jm,"onTransitionEnd");Rr("onMouseEnter",["mouseout","mouseover"]);Rr("onMouseLeave",["mouseout","mouseover"]);Rr("onPointerEnter",["pointerout","pointerover"]);Rr("onPointerLeave",["pointerout","pointerover"]);$n("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));$n("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));$n("onBeforeInput",["compositionend","keypress","textInput","paste"]);$n("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));$n("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));$n("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Sa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),g0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Sa));function Eu(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,gy(r,t,void 0,e),e.currentTarget=null}function tf(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],a=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var l=r[i],s=l.instance,d=l.currentTarget;if(l=l.listener,s!==o&&a.isPropagationStopped())break e;Eu(a,l,d),o=s}else for(i=0;i<r.length;i++){if(l=r[i],s=l.instance,d=l.currentTarget,l=l.listener,s!==o&&a.isPropagationStopped())break e;Eu(a,l,d),o=s}}}if(ci)throw e=Is,ci=!1,Is=null,e}function W(e,t){var n=t[As];n===void 0&&(n=t[As]=new Set);var r=e+"__bubble";n.has(r)||(nf(t,e,2,!1),n.add(r))}function Jl(e,t,n){var r=0;t&&(r|=4),nf(n,e,r,t)}var $o="_reactListening"+Math.random().toString(36).slice(2);function Ga(e){if(!e[$o]){e[$o]=!0,dm.forEach(function(n){n!=="selectionchange"&&(g0.has(n)||Jl(n,!1,e),Jl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[$o]||(t[$o]=!0,Jl("selectionchange",!1,t))}}function nf(e,t,n,r){switch(jm(t)){case 1:var a=Ny;break;case 4:a=zy;break;default:a=fd}n=a.bind(null,t,n,e),a=void 0,!Ss||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function es(e,t,n,r,a){var o=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var l=r.stateNode.containerInfo;if(l===a||l.nodeType===8&&l.parentNode===a)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&(s=i.stateNode.containerInfo,s===a||s.nodeType===8&&s.parentNode===a))return;i=i.return}for(;l!==null;){if(i=Tn(l),i===null)return;if(s=i.tag,s===5||s===6){r=o=i;continue e}l=l.parentNode}}r=r.return}Sm(function(){var d=o,m=dd(n),u=[];e:{var g=ef.get(e);if(g!==void 0){var h=gd,x=e;switch(e){case"keypress":if(ei(n)===0)break e;case"keydown":case"keyup":h=Hy;break;case"focusin":x="focus",h=Kl;break;case"focusout":x="blur",h=Kl;break;case"beforeblur":case"afterblur":h=Kl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=hu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=Ty;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Ky;break;case Km:case Ym:case Xm:h=Oy;break;case Jm:h=Xy;break;case"scroll":h=Ry;break;case"wheel":h=e0;break;case"copy":case"cut":case"paste":h=By;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=vu}var v=(t&4)!==0,I=!v&&e==="scroll",f=v?g!==null?g+"Capture":null:g;v=[];for(var c=d,p;c!==null;){p=c;var y=p.stateNode;if(p.tag===5&&y!==null&&(p=y,f!==null&&(y=Ua(c,f),y!=null&&v.push(Va(c,y,p)))),I)break;c=c.return}0<v.length&&(g=new h(g,x,null,n,m),u.push({event:g,listeners:v}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",g&&n!==Cs&&(x=n.relatedTarget||n.fromElement)&&(Tn(x)||x[Ht]))break e;if((h||g)&&(g=m.window===m?m:(g=m.ownerDocument)?g.defaultView||g.parentWindow:window,h?(x=n.relatedTarget||n.toElement,h=d,x=x?Tn(x):null,x!==null&&(I=Wn(x),x!==I||x.tag!==5&&x.tag!==6)&&(x=null)):(h=null,x=d),h!==x)){if(v=hu,y="onMouseLeave",f="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(v=vu,y="onPointerLeave",f="onPointerEnter",c="pointer"),I=h==null?g:xr(h),p=x==null?g:xr(x),g=new v(y,c+"leave",h,n,m),g.target=I,g.relatedTarget=p,y=null,Tn(m)===d&&(v=new v(f,c+"enter",x,n,m),v.target=p,v.relatedTarget=I,y=v),I=y,h&&x)t:{for(v=h,f=x,c=0,p=v;p;p=pr(p))c++;for(p=0,y=f;y;y=pr(y))p++;for(;0<c-p;)v=pr(v),c--;for(;0<p-c;)f=pr(f),p--;for(;c--;){if(v===f||f!==null&&v===f.alternate)break t;v=pr(v),f=pr(f)}v=null}else v=null;h!==null&&Pu(u,g,h,v,!1),x!==null&&I!==null&&Pu(u,I,x,v,!0)}}e:{if(g=d?xr(d):window,h=g.nodeName&&g.nodeName.toLowerCase(),h==="select"||h==="input"&&g.type==="file")var w=l0;else if(wu(g))if($m)w=u0;else{w=d0;var C=s0}else(h=g.nodeName)&&h.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(w=c0);if(w&&(w=w(e,d))){Vm(u,w,n,m);break e}C&&C(e,g,d),e==="focusout"&&(C=g._wrapperState)&&C.controlled&&g.type==="number"&&vs(g,"number",g.value)}switch(C=d?xr(d):window,e){case"focusin":(wu(C)||C.contentEditable==="true")&&(vr=C,Ps=d,Pa=null);break;case"focusout":Pa=Ps=vr=null;break;case"mousedown":Ns=!0;break;case"contextmenu":case"mouseup":case"dragend":Ns=!1,Su(u,n,m);break;case"selectionchange":if(p0)break;case"keydown":case"keyup":Su(u,n,m)}var k;if(yd)e:{switch(e){case"compositionstart":var _="onCompositionStart";break e;case"compositionend":_="onCompositionEnd";break e;case"compositionupdate":_="onCompositionUpdate";break e}_=void 0}else yr?qm(e,n)&&(_="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(_="onCompositionStart");_&&(Fm&&n.locale!=="ko"&&(yr||_!=="onCompositionStart"?_==="onCompositionEnd"&&yr&&(k=Bm()):(fn=m,pd="value"in fn?fn.value:fn.textContent,yr=!0)),C=gi(d,_),0<C.length&&(_=new yu(_,e,null,n,m),u.push({event:_,listeners:C}),k?_.data=k:(k=Gm(n),k!==null&&(_.data=k)))),(k=n0?r0(e,n):a0(e,n))&&(d=gi(d,"onBeforeInput"),0<d.length&&(m=new yu("onBeforeInput","beforeinput",null,n,m),u.push({event:m,listeners:d}),m.data=k))}tf(u,t)})}function Va(e,t,n){return{instance:e,listener:t,currentTarget:n}}function gi(e,t){for(var n=t+"Capture",r=[];e!==null;){var a=e,o=a.stateNode;a.tag===5&&o!==null&&(a=o,o=Ua(e,n),o!=null&&r.unshift(Va(e,o,a)),o=Ua(e,t),o!=null&&r.push(Va(e,o,a))),e=e.return}return r}function pr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Pu(e,t,n,r,a){for(var o=t._reactName,i=[];n!==null&&n!==r;){var l=n,s=l.alternate,d=l.stateNode;if(s!==null&&s===r)break;l.tag===5&&d!==null&&(l=d,a?(s=Ua(n,o),s!=null&&i.unshift(Va(n,s,l))):a||(s=Ua(n,o),s!=null&&i.push(Va(n,s,l)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var h0=/\r\n?/g,y0=/\u0000|\uFFFD/g;function Nu(e){return(typeof e=="string"?e:""+e).replace(h0,`
`).replace(y0,"")}function Wo(e,t,n){if(t=Nu(t),Nu(e)!==t&&n)throw Error(S(425))}function hi(){}var zs=null,Rs=null;function Ms(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ts=typeof setTimeout=="function"?setTimeout:void 0,v0=typeof clearTimeout=="function"?clearTimeout:void 0,zu=typeof Promise=="function"?Promise:void 0,b0=typeof queueMicrotask=="function"?queueMicrotask:typeof zu<"u"?function(e){return zu.resolve(null).then(e).catch(x0)}:Ts;function x0(e){setTimeout(function(){throw e})}function ts(e,t){var n=t,r=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(r===0){e.removeChild(a),Ba(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=a}while(n);Ba(t)}function vn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ru(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Fr=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Fr,$a="__reactProps$"+Fr,Ht="__reactContainer$"+Fr,As="__reactEvents$"+Fr,w0="__reactListeners$"+Fr,k0="__reactHandles$"+Fr;function Tn(e){var t=e[Nt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ht]||n[Nt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ru(e);e!==null;){if(n=e[Nt])return n;e=Ru(e)}return t}e=n,n=e.parentNode}return null}function eo(e){return e=e[Nt]||e[Ht],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function xr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(S(33))}function Ai(e){return e[$a]||null}var Us=[],wr=-1;function In(e){return{current:e}}function H(e){0>wr||(e.current=Us[wr],Us[wr]=null,wr--)}function $(e,t){wr++,Us[wr]=e.current,e.current=t}var _n={},Le=In(_n),Oe=In(!1),Bn=_n;function Mr(e,t){var n=e.type.contextTypes;if(!n)return _n;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var a={},o;for(o in n)a[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function je(e){return e=e.childContextTypes,e!=null}function yi(){H(Oe),H(Le)}function Mu(e,t,n){if(Le.current!==_n)throw Error(S(168));$(Le,t),$(Oe,n)}function rf(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var a in r)if(!(a in t))throw Error(S(108,sy(e)||"Unknown",a));return Y({},n,r)}function vi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||_n,Bn=Le.current,$(Le,e),$(Oe,Oe.current),!0}function Tu(e,t,n){var r=e.stateNode;if(!r)throw Error(S(169));n?(e=rf(e,t,Bn),r.__reactInternalMemoizedMergedChildContext=e,H(Oe),H(Le),$(Le,e)):H(Oe),$(Oe,n)}var qt=null,Ui=!1,ns=!1;function af(e){qt===null?qt=[e]:qt.push(e)}function C0(e){Ui=!0,af(e)}function Dn(){if(!ns&&qt!==null){ns=!0;var e=0,t=B;try{var n=qt;for(B=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}qt=null,Ui=!1}catch(a){throw qt!==null&&(qt=qt.slice(e+1)),Em(cd,Dn),a}finally{B=t,ns=!1}}return null}var kr=[],Cr=0,bi=null,xi=0,at=[],ot=0,Fn=null,Gt=1,Vt="";function Rn(e,t){kr[Cr++]=xi,kr[Cr++]=bi,bi=e,xi=t}function of(e,t,n){at[ot++]=Gt,at[ot++]=Vt,at[ot++]=Fn,Fn=e;var r=Gt;e=Vt;var a=32-yt(r)-1;r&=~(1<<a),n+=1;var o=32-yt(t)+a;if(30<o){var i=a-a%5;o=(r&(1<<i)-1).toString(32),r>>=i,a-=i,Gt=1<<32-yt(t)+a|n<<a|r,Vt=o+e}else Gt=1<<o|n<<a|r,Vt=e}function bd(e){e.return!==null&&(Rn(e,1),of(e,1,0))}function xd(e){for(;e===bi;)bi=kr[--Cr],kr[Cr]=null,xi=kr[--Cr],kr[Cr]=null;for(;e===Fn;)Fn=at[--ot],at[ot]=null,Vt=at[--ot],at[ot]=null,Gt=at[--ot],at[ot]=null}var He=null,We=null,Z=!1,ht=null;function lf(e,t){var n=it(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Au(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,He=e,We=vn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,He=e,We=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Fn!==null?{id:Gt,overflow:Vt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=it(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,He=e,We=null,!0):!1;default:return!1}}function Os(e){return(e.mode&1)!==0&&(e.flags&128)===0}function js(e){if(Z){var t=We;if(t){var n=t;if(!Au(e,t)){if(Os(e))throw Error(S(418));t=vn(n.nextSibling);var r=He;t&&Au(e,t)?lf(r,n):(e.flags=e.flags&-4097|2,Z=!1,He=e)}}else{if(Os(e))throw Error(S(418));e.flags=e.flags&-4097|2,Z=!1,He=e}}}function Uu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;He=e}function Ho(e){if(e!==He)return!1;if(!Z)return Uu(e),Z=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ms(e.type,e.memoizedProps)),t&&(t=We)){if(Os(e))throw sf(),Error(S(418));for(;t;)lf(e,t),t=vn(t.nextSibling)}if(Uu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(S(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){We=vn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}We=null}}else We=He?vn(e.stateNode.nextSibling):null;return!0}function sf(){for(var e=We;e;)e=vn(e.nextSibling)}function Tr(){We=He=null,Z=!1}function wd(e){ht===null?ht=[e]:ht.push(e)}var _0=Kt.ReactCurrentBatchConfig;function va(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(S(309));var r=n.stateNode}if(!r)throw Error(S(147,e));var a=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(i){var l=a.refs;i===null?delete l[o]:l[o]=i},t._stringRef=o,t)}if(typeof e!="string")throw Error(S(284));if(!n._owner)throw Error(S(290,e))}return e}function Zo(e,t){throw e=Object.prototype.toString.call(t),Error(S(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Ou(e){var t=e._init;return t(e._payload)}function df(e){function t(f,c){if(e){var p=f.deletions;p===null?(f.deletions=[c],f.flags|=16):p.push(c)}}function n(f,c){if(!e)return null;for(;c!==null;)t(f,c),c=c.sibling;return null}function r(f,c){for(f=new Map;c!==null;)c.key!==null?f.set(c.key,c):f.set(c.index,c),c=c.sibling;return f}function a(f,c){return f=kn(f,c),f.index=0,f.sibling=null,f}function o(f,c,p){return f.index=p,e?(p=f.alternate,p!==null?(p=p.index,p<c?(f.flags|=2,c):p):(f.flags|=2,c)):(f.flags|=1048576,c)}function i(f){return e&&f.alternate===null&&(f.flags|=2),f}function l(f,c,p,y){return c===null||c.tag!==6?(c=ds(p,f.mode,y),c.return=f,c):(c=a(c,p),c.return=f,c)}function s(f,c,p,y){var w=p.type;return w===hr?m(f,c,p.props.children,y,p.key):c!==null&&(c.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===dn&&Ou(w)===c.type)?(y=a(c,p.props),y.ref=va(f,c,p),y.return=f,y):(y=li(p.type,p.key,p.props,null,f.mode,y),y.ref=va(f,c,p),y.return=f,y)}function d(f,c,p,y){return c===null||c.tag!==4||c.stateNode.containerInfo!==p.containerInfo||c.stateNode.implementation!==p.implementation?(c=cs(p,f.mode,y),c.return=f,c):(c=a(c,p.children||[]),c.return=f,c)}function m(f,c,p,y,w){return c===null||c.tag!==7?(c=jn(p,f.mode,y,w),c.return=f,c):(c=a(c,p),c.return=f,c)}function u(f,c,p){if(typeof c=="string"&&c!==""||typeof c=="number")return c=ds(""+c,f.mode,p),c.return=f,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case Ro:return p=li(c.type,c.key,c.props,null,f.mode,p),p.ref=va(f,null,c),p.return=f,p;case gr:return c=cs(c,f.mode,p),c.return=f,c;case dn:var y=c._init;return u(f,y(c._payload),p)}if(Ca(c)||pa(c))return c=jn(c,f.mode,p,null),c.return=f,c;Zo(f,c)}return null}function g(f,c,p,y){var w=c!==null?c.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return w!==null?null:l(f,c,""+p,y);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Ro:return p.key===w?s(f,c,p,y):null;case gr:return p.key===w?d(f,c,p,y):null;case dn:return w=p._init,g(f,c,w(p._payload),y)}if(Ca(p)||pa(p))return w!==null?null:m(f,c,p,y,null);Zo(f,p)}return null}function h(f,c,p,y,w){if(typeof y=="string"&&y!==""||typeof y=="number")return f=f.get(p)||null,l(c,f,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ro:return f=f.get(y.key===null?p:y.key)||null,s(c,f,y,w);case gr:return f=f.get(y.key===null?p:y.key)||null,d(c,f,y,w);case dn:var C=y._init;return h(f,c,p,C(y._payload),w)}if(Ca(y)||pa(y))return f=f.get(p)||null,m(c,f,y,w,null);Zo(c,y)}return null}function x(f,c,p,y){for(var w=null,C=null,k=c,_=c=0,N=null;k!==null&&_<p.length;_++){k.index>_?(N=k,k=null):N=k.sibling;var L=g(f,k,p[_],y);if(L===null){k===null&&(k=N);break}e&&k&&L.alternate===null&&t(f,k),c=o(L,c,_),C===null?w=L:C.sibling=L,C=L,k=N}if(_===p.length)return n(f,k),Z&&Rn(f,_),w;if(k===null){for(;_<p.length;_++)k=u(f,p[_],y),k!==null&&(c=o(k,c,_),C===null?w=k:C.sibling=k,C=k);return Z&&Rn(f,_),w}for(k=r(f,k);_<p.length;_++)N=h(k,f,_,p[_],y),N!==null&&(e&&N.alternate!==null&&k.delete(N.key===null?_:N.key),c=o(N,c,_),C===null?w=N:C.sibling=N,C=N);return e&&k.forEach(function(E){return t(f,E)}),Z&&Rn(f,_),w}function v(f,c,p,y){var w=pa(p);if(typeof w!="function")throw Error(S(150));if(p=w.call(p),p==null)throw Error(S(151));for(var C=w=null,k=c,_=c=0,N=null,L=p.next();k!==null&&!L.done;_++,L=p.next()){k.index>_?(N=k,k=null):N=k.sibling;var E=g(f,k,L.value,y);if(E===null){k===null&&(k=N);break}e&&k&&E.alternate===null&&t(f,k),c=o(E,c,_),C===null?w=E:C.sibling=E,C=E,k=N}if(L.done)return n(f,k),Z&&Rn(f,_),w;if(k===null){for(;!L.done;_++,L=p.next())L=u(f,L.value,y),L!==null&&(c=o(L,c,_),C===null?w=L:C.sibling=L,C=L);return Z&&Rn(f,_),w}for(k=r(f,k);!L.done;_++,L=p.next())L=h(k,f,_,L.value,y),L!==null&&(e&&L.alternate!==null&&k.delete(L.key===null?_:L.key),c=o(L,c,_),C===null?w=L:C.sibling=L,C=L);return e&&k.forEach(function(j){return t(f,j)}),Z&&Rn(f,_),w}function I(f,c,p,y){if(typeof p=="object"&&p!==null&&p.type===hr&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case Ro:e:{for(var w=p.key,C=c;C!==null;){if(C.key===w){if(w=p.type,w===hr){if(C.tag===7){n(f,C.sibling),c=a(C,p.props.children),c.return=f,f=c;break e}}else if(C.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===dn&&Ou(w)===C.type){n(f,C.sibling),c=a(C,p.props),c.ref=va(f,C,p),c.return=f,f=c;break e}n(f,C);break}else t(f,C);C=C.sibling}p.type===hr?(c=jn(p.props.children,f.mode,y,p.key),c.return=f,f=c):(y=li(p.type,p.key,p.props,null,f.mode,y),y.ref=va(f,c,p),y.return=f,f=y)}return i(f);case gr:e:{for(C=p.key;c!==null;){if(c.key===C)if(c.tag===4&&c.stateNode.containerInfo===p.containerInfo&&c.stateNode.implementation===p.implementation){n(f,c.sibling),c=a(c,p.children||[]),c.return=f,f=c;break e}else{n(f,c);break}else t(f,c);c=c.sibling}c=cs(p,f.mode,y),c.return=f,f=c}return i(f);case dn:return C=p._init,I(f,c,C(p._payload),y)}if(Ca(p))return x(f,c,p,y);if(pa(p))return v(f,c,p,y);Zo(f,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,c!==null&&c.tag===6?(n(f,c.sibling),c=a(c,p),c.return=f,f=c):(n(f,c),c=ds(p,f.mode,y),c.return=f,f=c),i(f)):n(f,c)}return I}var Ar=df(!0),cf=df(!1),wi=In(null),ki=null,_r=null,kd=null;function Cd(){kd=_r=ki=null}function _d(e){var t=wi.current;H(wi),e._currentValue=t}function Bs(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Nr(e,t){ki=e,kd=_r=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ue=!0),e.firstContext=null)}function st(e){var t=e._currentValue;if(kd!==e)if(e={context:e,memoizedValue:t,next:null},_r===null){if(ki===null)throw Error(S(308));_r=e,ki.dependencies={lanes:0,firstContext:e}}else _r=_r.next=e;return t}var An=null;function Sd(e){An===null?An=[e]:An.push(e)}function uf(e,t,n,r){var a=t.interleaved;return a===null?(n.next=n,Sd(t)):(n.next=a.next,a.next=n),t.interleaved=n,Zt(e,r)}function Zt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var cn=!1;function Id(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function mf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function $t(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function bn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(T&2)!==0){var a=r.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),r.pending=t,Zt(e,n)}return a=r.interleaved,a===null?(t.next=t,Sd(r)):(t.next=a.next,a.next=t),r.interleaved=t,Zt(e,n)}function ti(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ud(e,n)}}function ju(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var a=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?a=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?a=o=t:o=o.next=t}else a=o=t;n={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ci(e,t,n,r){var a=e.updateQueue;cn=!1;var o=a.firstBaseUpdate,i=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var s=l,d=s.next;s.next=null,i===null?o=d:i.next=d,i=s;var m=e.alternate;m!==null&&(m=m.updateQueue,l=m.lastBaseUpdate,l!==i&&(l===null?m.firstBaseUpdate=d:l.next=d,m.lastBaseUpdate=s))}if(o!==null){var u=a.baseState;i=0,m=d=s=null,l=o;do{var g=l.lane,h=l.eventTime;if((r&g)===g){m!==null&&(m=m.next={eventTime:h,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var x=e,v=l;switch(g=t,h=n,v.tag){case 1:if(x=v.payload,typeof x=="function"){u=x.call(h,u,g);break e}u=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=v.payload,g=typeof x=="function"?x.call(h,u,g):x,g==null)break e;u=Y({},u,g);break e;case 2:cn=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,g=a.effects,g===null?a.effects=[l]:g.push(l))}else h={eventTime:h,lane:g,tag:l.tag,payload:l.payload,callback:l.callback,next:null},m===null?(d=m=h,s=u):m=m.next=h,i|=g;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;g=l,l=g.next,g.next=null,a.lastBaseUpdate=g,a.shared.pending=null}}while(!0);if(m===null&&(s=u),a.baseState=s,a.firstBaseUpdate=d,a.lastBaseUpdate=m,t=a.shared.interleaved,t!==null){a=t;do i|=a.lane,a=a.next;while(a!==t)}else o===null&&(a.shared.lanes=0);Gn|=i,e.lanes=i,e.memoizedState=u}}function Bu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],a=r.callback;if(a!==null){if(r.callback=null,r=n,typeof a!="function")throw Error(S(191,a));a.call(r)}}}var to={},Rt=In(to),Wa=In(to),Ha=In(to);function Un(e){if(e===to)throw Error(S(174));return e}function Dd(e,t){switch($(Ha,t),$(Wa,e),$(Rt,to),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:xs(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=xs(t,e)}H(Rt),$(Rt,t)}function Ur(){H(Rt),H(Wa),H(Ha)}function ff(e){Un(Ha.current);var t=Un(Rt.current),n=xs(t,e.type);t!==n&&($(Wa,e),$(Rt,n))}function Ld(e){Wa.current===e&&(H(Rt),H(Wa))}var Q=In(0);function _i(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var rs=[];function Ed(){for(var e=0;e<rs.length;e++)rs[e]._workInProgressVersionPrimary=null;rs.length=0}var ni=Kt.ReactCurrentDispatcher,as=Kt.ReactCurrentBatchConfig,qn=0,K=null,de=null,pe=null,Si=!1,Na=!1,Za=0,S0=0;function Se(){throw Error(S(321))}function Pd(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!bt(e[n],t[n]))return!1;return!0}function Nd(e,t,n,r,a,o){if(qn=o,K=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ni.current=e===null||e.memoizedState===null?E0:P0,e=n(r,a),Na){o=0;do{if(Na=!1,Za=0,25<=o)throw Error(S(301));o+=1,pe=de=null,t.updateQueue=null,ni.current=N0,e=n(r,a)}while(Na)}if(ni.current=Ii,t=de!==null&&de.next!==null,qn=0,pe=de=K=null,Si=!1,t)throw Error(S(300));return e}function zd(){var e=Za!==0;return Za=0,e}function Pt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pe===null?K.memoizedState=pe=e:pe=pe.next=e,pe}function dt(){if(de===null){var e=K.alternate;e=e!==null?e.memoizedState:null}else e=de.next;var t=pe===null?K.memoizedState:pe.next;if(t!==null)pe=t,de=e;else{if(e===null)throw Error(S(310));de=e,e={memoizedState:de.memoizedState,baseState:de.baseState,baseQueue:de.baseQueue,queue:de.queue,next:null},pe===null?K.memoizedState=pe=e:pe=pe.next=e}return pe}function Qa(e,t){return typeof t=="function"?t(e):t}function os(e){var t=dt(),n=t.queue;if(n===null)throw Error(S(311));n.lastRenderedReducer=e;var r=de,a=r.baseQueue,o=n.pending;if(o!==null){if(a!==null){var i=a.next;a.next=o.next,o.next=i}r.baseQueue=a=o,n.pending=null}if(a!==null){o=a.next,r=r.baseState;var l=i=null,s=null,d=o;do{var m=d.lane;if((qn&m)===m)s!==null&&(s=s.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:e(r,d.action);else{var u={lane:m,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};s===null?(l=s=u,i=r):s=s.next=u,K.lanes|=m,Gn|=m}d=d.next}while(d!==null&&d!==o);s===null?i=r:s.next=l,bt(r,t.memoizedState)||(Ue=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){a=e;do o=a.lane,K.lanes|=o,Gn|=o,a=a.next;while(a!==e)}else a===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function is(e){var t=dt(),n=t.queue;if(n===null)throw Error(S(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var i=a=a.next;do o=e(o,i.action),i=i.next;while(i!==a);bt(o,t.memoizedState)||(Ue=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function pf(){}function gf(e,t){var n=K,r=dt(),a=t(),o=!bt(r.memoizedState,a);if(o&&(r.memoizedState=a,Ue=!0),r=r.queue,Rd(vf.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||pe!==null&&pe.memoizedState.tag&1){if(n.flags|=2048,Ka(9,yf.bind(null,n,r,a,t),void 0,null),ge===null)throw Error(S(349));(qn&30)!==0||hf(n,t,a)}return a}function hf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=K.updateQueue,t===null?(t={lastEffect:null,stores:null},K.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function yf(e,t,n,r){t.value=n,t.getSnapshot=r,bf(t)&&xf(e)}function vf(e,t,n){return n(function(){bf(t)&&xf(e)})}function bf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!bt(e,n)}catch{return!0}}function xf(e){var t=Zt(e,1);t!==null&&vt(t,e,1,-1)}function Fu(e){var t=Pt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Qa,lastRenderedState:e},t.queue=e,e=e.dispatch=L0.bind(null,K,e),[t.memoizedState,e]}function Ka(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=K.updateQueue,t===null?(t={lastEffect:null,stores:null},K.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function wf(){return dt().memoizedState}function ri(e,t,n,r){var a=Pt();K.flags|=e,a.memoizedState=Ka(1|t,n,void 0,r===void 0?null:r)}function Oi(e,t,n,r){var a=dt();r=r===void 0?null:r;var o=void 0;if(de!==null){var i=de.memoizedState;if(o=i.destroy,r!==null&&Pd(r,i.deps)){a.memoizedState=Ka(t,n,o,r);return}}K.flags|=e,a.memoizedState=Ka(1|t,n,o,r)}function qu(e,t){return ri(8390656,8,e,t)}function Rd(e,t){return Oi(2048,8,e,t)}function kf(e,t){return Oi(4,2,e,t)}function Cf(e,t){return Oi(4,4,e,t)}function _f(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Sf(e,t,n){return n=n!=null?n.concat([e]):null,Oi(4,4,_f.bind(null,t,e),n)}function Md(){}function If(e,t){var n=dt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Pd(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Df(e,t){var n=dt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Pd(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Lf(e,t,n){return(qn&21)===0?(e.baseState&&(e.baseState=!1,Ue=!0),e.memoizedState=n):(bt(n,t)||(n=zm(),K.lanes|=n,Gn|=n,e.baseState=!0),t)}function I0(e,t){var n=B;B=n!==0&&4>n?n:4,e(!0);var r=as.transition;as.transition={};try{e(!1),t()}finally{B=n,as.transition=r}}function Ef(){return dt().memoizedState}function D0(e,t,n){var r=wn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Pf(e))Nf(t,n);else if(n=uf(e,t,n,r),n!==null){var a=Re();vt(n,e,r,a),zf(n,t,r)}}function L0(e,t,n){var r=wn(e),a={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Pf(e))Nf(t,a);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,l=o(i,n);if(a.hasEagerState=!0,a.eagerState=l,bt(l,i)){var s=t.interleaved;s===null?(a.next=a,Sd(t)):(a.next=s.next,s.next=a),t.interleaved=a;return}}catch{}n=uf(e,t,a,r),n!==null&&(a=Re(),vt(n,e,r,a),zf(n,t,r))}}function Pf(e){var t=e.alternate;return e===K||t!==null&&t===K}function Nf(e,t){Na=Si=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function zf(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ud(e,n)}}var Ii={readContext:st,useCallback:Se,useContext:Se,useEffect:Se,useImperativeHandle:Se,useInsertionEffect:Se,useLayoutEffect:Se,useMemo:Se,useReducer:Se,useRef:Se,useState:Se,useDebugValue:Se,useDeferredValue:Se,useTransition:Se,useMutableSource:Se,useSyncExternalStore:Se,useId:Se,unstable_isNewReconciler:!1},E0={readContext:st,useCallback:function(e,t){return Pt().memoizedState=[e,t===void 0?null:t],e},useContext:st,useEffect:qu,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,ri(4194308,4,_f.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ri(4194308,4,e,t)},useInsertionEffect:function(e,t){return ri(4,2,e,t)},useMemo:function(e,t){var n=Pt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Pt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=D0.bind(null,K,e),[r.memoizedState,e]},useRef:function(e){var t=Pt();return e={current:e},t.memoizedState=e},useState:Fu,useDebugValue:Md,useDeferredValue:function(e){return Pt().memoizedState=e},useTransition:function(){var e=Fu(!1),t=e[0];return e=I0.bind(null,e[1]),Pt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=K,a=Pt();if(Z){if(n===void 0)throw Error(S(407));n=n()}else{if(n=t(),ge===null)throw Error(S(349));(qn&30)!==0||hf(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,qu(vf.bind(null,r,o,e),[e]),r.flags|=2048,Ka(9,yf.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=Pt(),t=ge.identifierPrefix;if(Z){var n=Vt,r=Gt;n=(r&~(1<<32-yt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Za++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=S0++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},P0={readContext:st,useCallback:If,useContext:st,useEffect:Rd,useImperativeHandle:Sf,useInsertionEffect:kf,useLayoutEffect:Cf,useMemo:Df,useReducer:os,useRef:wf,useState:function(){return os(Qa)},useDebugValue:Md,useDeferredValue:function(e){var t=dt();return Lf(t,de.memoizedState,e)},useTransition:function(){var e=os(Qa)[0],t=dt().memoizedState;return[e,t]},useMutableSource:pf,useSyncExternalStore:gf,useId:Ef,unstable_isNewReconciler:!1},N0={readContext:st,useCallback:If,useContext:st,useEffect:Rd,useImperativeHandle:Sf,useInsertionEffect:kf,useLayoutEffect:Cf,useMemo:Df,useReducer:is,useRef:wf,useState:function(){return is(Qa)},useDebugValue:Md,useDeferredValue:function(e){var t=dt();return de===null?t.memoizedState=e:Lf(t,de.memoizedState,e)},useTransition:function(){var e=is(Qa)[0],t=dt().memoizedState;return[e,t]},useMutableSource:pf,useSyncExternalStore:gf,useId:Ef,unstable_isNewReconciler:!1};function pt(e,t){if(e&&e.defaultProps){t=Y({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Fs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:Y({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ji={isMounted:function(e){return(e=e._reactInternals)?Wn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Re(),a=wn(e),o=$t(r,a);o.payload=t,n!=null&&(o.callback=n),t=bn(e,o,a),t!==null&&(vt(t,e,a,r),ti(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Re(),a=wn(e),o=$t(r,a);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=bn(e,o,a),t!==null&&(vt(t,e,a,r),ti(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Re(),r=wn(e),a=$t(n,r);a.tag=2,t!=null&&(a.callback=t),t=bn(e,a,r),t!==null&&(vt(t,e,r,n),ti(t,e,r))}};function Gu(e,t,n,r,a,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!qa(n,r)||!qa(a,o):!0}function Rf(e,t,n){var r=!1,a=_n,o=t.contextType;return typeof o=="object"&&o!==null?o=st(o):(a=je(t)?Bn:Le.current,r=t.contextTypes,o=(r=r!=null)?Mr(e,a):_n),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ji,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=o),t}function Vu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ji.enqueueReplaceState(t,t.state,null)}function qs(e,t,n,r){var a=e.stateNode;a.props=n,a.state=e.memoizedState,a.refs={},Id(e);var o=t.contextType;typeof o=="object"&&o!==null?a.context=st(o):(o=je(t)?Bn:Le.current,a.context=Mr(e,o)),a.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Fs(e,t,o,n),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&ji.enqueueReplaceState(a,a.state,null),Ci(e,n,a,r),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function Or(e,t){try{var n="",r=t;do n+=ly(r),r=r.return;while(r);var a=n}catch(o){a=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:a,digest:null}}function ls(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Gs(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var z0=typeof WeakMap=="function"?WeakMap:Map;function Mf(e,t,n){n=$t(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Li||(Li=!0,Js=r),Gs(e,t)},n}function Tf(e,t,n){n=$t(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var a=t.value;n.payload=function(){return r(a)},n.callback=function(){Gs(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Gs(e,t),typeof r!="function"&&(xn===null?xn=new Set([this]):xn.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function $u(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new z0;var a=new Set;r.set(t,a)}else a=r.get(t),a===void 0&&(a=new Set,r.set(t,a));a.has(n)||(a.add(n),e=W0.bind(null,e,t,n),t.then(e,e))}function Wu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Hu(e,t,n,r,a){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=$t(-1,1),t.tag=2,bn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=a,e)}var R0=Kt.ReactCurrentOwner,Ue=!1;function ze(e,t,n,r){t.child=e===null?cf(t,null,n,r):Ar(t,e.child,n,r)}function Zu(e,t,n,r,a){n=n.render;var o=t.ref;return Nr(t,a),r=Nd(e,t,n,r,o,a),n=zd(),e!==null&&!Ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Qt(e,t,a)):(Z&&n&&bd(t),t.flags|=1,ze(e,t,r,a),t.child)}function Qu(e,t,n,r,a){if(e===null){var o=n.type;return typeof o=="function"&&!qd(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Af(e,t,o,r,a)):(e=li(n.type,null,r,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,(e.lanes&a)===0){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:qa,n(i,r)&&e.ref===t.ref)return Qt(e,t,a)}return t.flags|=1,e=kn(o,r),e.ref=t.ref,e.return=t,t.child=e}function Af(e,t,n,r,a){if(e!==null){var o=e.memoizedProps;if(qa(o,r)&&e.ref===t.ref)if(Ue=!1,t.pendingProps=r=o,(e.lanes&a)!==0)(e.flags&131072)!==0&&(Ue=!0);else return t.lanes=e.lanes,Qt(e,t,a)}return Vs(e,t,n,r,a)}function Uf(e,t,n){var r=t.pendingProps,a=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},$(Ir,$e),$e|=n;else{if((n&1073741824)===0)return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,$(Ir,$e),$e|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,$(Ir,$e),$e|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,$(Ir,$e),$e|=r;return ze(e,t,a,n),t.child}function Of(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Vs(e,t,n,r,a){var o=je(n)?Bn:Le.current;return o=Mr(t,o),Nr(t,a),n=Nd(e,t,n,r,o,a),r=zd(),e!==null&&!Ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Qt(e,t,a)):(Z&&r&&bd(t),t.flags|=1,ze(e,t,n,a),t.child)}function Ku(e,t,n,r,a){if(je(n)){var o=!0;vi(t)}else o=!1;if(Nr(t,a),t.stateNode===null)ai(e,t),Rf(t,n,r),qs(t,n,r,a),r=!0;else if(e===null){var i=t.stateNode,l=t.memoizedProps;i.props=l;var s=i.context,d=n.contextType;typeof d=="object"&&d!==null?d=st(d):(d=je(n)?Bn:Le.current,d=Mr(t,d));var m=n.getDerivedStateFromProps,u=typeof m=="function"||typeof i.getSnapshotBeforeUpdate=="function";u||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==r||s!==d)&&Vu(t,i,r,d),cn=!1;var g=t.memoizedState;i.state=g,Ci(t,r,i,a),s=t.memoizedState,l!==r||g!==s||Oe.current||cn?(typeof m=="function"&&(Fs(t,n,m,r),s=t.memoizedState),(l=cn||Gu(t,n,l,r,g,s,d))?(u||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),i.props=r,i.state=s,i.context=d,r=l):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,mf(e,t),l=t.memoizedProps,d=t.type===t.elementType?l:pt(t.type,l),i.props=d,u=t.pendingProps,g=i.context,s=n.contextType,typeof s=="object"&&s!==null?s=st(s):(s=je(n)?Bn:Le.current,s=Mr(t,s));var h=n.getDerivedStateFromProps;(m=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==u||g!==s)&&Vu(t,i,r,s),cn=!1,g=t.memoizedState,i.state=g,Ci(t,r,i,a);var x=t.memoizedState;l!==u||g!==x||Oe.current||cn?(typeof h=="function"&&(Fs(t,n,h,r),x=t.memoizedState),(d=cn||Gu(t,n,d,r,g,x,s)||!1)?(m||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,x,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,x,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=x),i.props=r,i.state=x,i.context=s,r=d):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return $s(e,t,n,r,o,a)}function $s(e,t,n,r,a,o){Of(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return a&&Tu(t,n,!1),Qt(e,t,o);r=t.stateNode,R0.current=t;var l=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Ar(t,e.child,null,o),t.child=Ar(t,null,l,o)):ze(e,t,l,o),t.memoizedState=r.state,a&&Tu(t,n,!0),t.child}function jf(e){var t=e.stateNode;t.pendingContext?Mu(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Mu(e,t.context,!1),Dd(e,t.containerInfo)}function Yu(e,t,n,r,a){return Tr(),wd(a),t.flags|=256,ze(e,t,n,r),t.child}var Ws={dehydrated:null,treeContext:null,retryLane:0};function Hs(e){return{baseLanes:e,cachePool:null,transitions:null}}function Bf(e,t,n){var r=t.pendingProps,a=Q.current,o=!1,i=(t.flags&128)!==0,l;if((l=i)||(l=e!==null&&e.memoizedState===null?!1:(a&2)!==0),l?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),$(Q,a&1),e===null)return js(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=r.children,e=r.fallback,o?(r=t.mode,o=t.child,i={mode:"hidden",children:i},(r&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=i):o=qi(i,r,0,null),e=jn(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=Hs(n),t.memoizedState=Ws,e):Td(t,i));if(a=e.memoizedState,a!==null&&(l=a.dehydrated,l!==null))return M0(e,t,i,r,l,a,n);if(o){o=r.fallback,i=t.mode,a=e.child,l=a.sibling;var s={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==a?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=kn(a,s),r.subtreeFlags=a.subtreeFlags&14680064),l!==null?o=kn(l,o):(o=jn(o,i,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,i=e.child.memoizedState,i=i===null?Hs(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},o.memoizedState=i,o.childLanes=e.childLanes&~n,t.memoizedState=Ws,r}return o=e.child,e=o.sibling,r=kn(o,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Td(e,t){return t=qi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Qo(e,t,n,r){return r!==null&&wd(r),Ar(t,e.child,null,n),e=Td(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function M0(e,t,n,r,a,o,i){if(n)return t.flags&256?(t.flags&=-257,r=ls(Error(S(422))),Qo(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,a=t.mode,r=qi({mode:"visible",children:r.children},a,0,null),o=jn(o,a,i,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,(t.mode&1)!==0&&Ar(t,e.child,null,i),t.child.memoizedState=Hs(i),t.memoizedState=Ws,o);if((t.mode&1)===0)return Qo(e,t,i,null);if(a.data==="$!"){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,o=Error(S(419)),r=ls(o,r,void 0),Qo(e,t,i,r)}if(l=(i&e.childLanes)!==0,Ue||l){if(r=ge,r!==null){switch(i&-i){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(r.suspendedLanes|i))!==0?0:a,a!==0&&a!==o.retryLane&&(o.retryLane=a,Zt(e,a),vt(r,e,a,-1))}return Fd(),r=ls(Error(S(421))),Qo(e,t,i,r)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=H0.bind(null,e),a._reactRetry=t,null):(e=o.treeContext,We=vn(a.nextSibling),He=t,Z=!0,ht=null,e!==null&&(at[ot++]=Gt,at[ot++]=Vt,at[ot++]=Fn,Gt=e.id,Vt=e.overflow,Fn=t),t=Td(t,r.children),t.flags|=4096,t)}function Xu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Bs(e.return,t,n)}function ss(e,t,n,r,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=a)}function Ff(e,t,n){var r=t.pendingProps,a=r.revealOrder,o=r.tail;if(ze(e,t,r.children,n),r=Q.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Xu(e,n,t);else if(e.tag===19)Xu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if($(Q,r),(t.mode&1)===0)t.memoizedState=null;else switch(a){case"forwards":for(n=t.child,a=null;n!==null;)e=n.alternate,e!==null&&_i(e)===null&&(a=n),n=n.sibling;n=a,n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),ss(t,!1,a,n,o);break;case"backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&_i(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}ss(t,!0,n,null,o);break;case"together":ss(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ai(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Qt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(S(153));if(t.child!==null){for(e=t.child,n=kn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=kn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function T0(e,t,n){switch(t.tag){case 3:jf(t),Tr();break;case 5:ff(t);break;case 1:je(t.type)&&vi(t);break;case 4:Dd(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,a=t.memoizedProps.value;$(wi,r._currentValue),r._currentValue=a;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?($(Q,Q.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Bf(e,t,n):($(Q,Q.current&1),e=Qt(e,t,n),e!==null?e.sibling:null);$(Q,Q.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Ff(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),$(Q,Q.current),r)break;return null;case 22:case 23:return t.lanes=0,Uf(e,t,n)}return Qt(e,t,n)}var qf,Zs,Gf,Vf;qf=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Zs=function(){};Gf=function(e,t,n,r){var a=e.memoizedProps;if(a!==r){e=t.stateNode,Un(Rt.current);var o=null;switch(n){case"input":a=hs(e,a),r=hs(e,r),o=[];break;case"select":a=Y({},a,{value:void 0}),r=Y({},r,{value:void 0}),o=[];break;case"textarea":a=bs(e,a),r=bs(e,r),o=[];break;default:typeof a.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=hi)}ws(n,r);var i;n=null;for(d in a)if(!r.hasOwnProperty(d)&&a.hasOwnProperty(d)&&a[d]!=null)if(d==="style"){var l=a[d];for(i in l)l.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Ta.hasOwnProperty(d)?o||(o=[]):(o=o||[]).push(d,null));for(d in r){var s=r[d];if(l=a?.[d],r.hasOwnProperty(d)&&s!==l&&(s!=null||l!=null))if(d==="style")if(l){for(i in l)!l.hasOwnProperty(i)||s&&s.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in s)s.hasOwnProperty(i)&&l[i]!==s[i]&&(n||(n={}),n[i]=s[i])}else n||(o||(o=[]),o.push(d,n)),n=s;else d==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,l=l?l.__html:void 0,s!=null&&l!==s&&(o=o||[]).push(d,s)):d==="children"?typeof s!="string"&&typeof s!="number"||(o=o||[]).push(d,""+s):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Ta.hasOwnProperty(d)?(s!=null&&d==="onScroll"&&W("scroll",e),o||l===s||(o=[])):(o=o||[]).push(d,s))}n&&(o=o||[]).push("style",n);var d=o;(t.updateQueue=d)&&(t.flags|=4)}};Vf=function(e,t,n,r){n!==r&&(t.flags|=4)};function ba(e,t){if(!Z)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ie(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags&14680064,r|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function A0(e,t,n){var r=t.pendingProps;switch(xd(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ie(t),null;case 1:return je(t.type)&&yi(),Ie(t),null;case 3:return r=t.stateNode,Ur(),H(Oe),H(Le),Ed(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Ho(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ht!==null&&(nd(ht),ht=null))),Zs(e,t),Ie(t),null;case 5:Ld(t);var a=Un(Ha.current);if(n=t.type,e!==null&&t.stateNode!=null)Gf(e,t,n,r,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(S(166));return Ie(t),null}if(e=Un(Rt.current),Ho(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[Nt]=t,r[$a]=o,e=(t.mode&1)!==0,n){case"dialog":W("cancel",r),W("close",r);break;case"iframe":case"object":case"embed":W("load",r);break;case"video":case"audio":for(a=0;a<Sa.length;a++)W(Sa[a],r);break;case"source":W("error",r);break;case"img":case"image":case"link":W("error",r),W("load",r);break;case"details":W("toggle",r);break;case"input":iu(r,o),W("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},W("invalid",r);break;case"textarea":su(r,o),W("invalid",r)}ws(n,o),a=null;for(var i in o)if(o.hasOwnProperty(i)){var l=o[i];i==="children"?typeof l=="string"?r.textContent!==l&&(o.suppressHydrationWarning!==!0&&Wo(r.textContent,l,e),a=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(o.suppressHydrationWarning!==!0&&Wo(r.textContent,l,e),a=["children",""+l]):Ta.hasOwnProperty(i)&&l!=null&&i==="onScroll"&&W("scroll",r)}switch(n){case"input":Mo(r),lu(r,o,!0);break;case"textarea":Mo(r),du(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=hi)}r=a,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=ym(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Nt]=t,e[$a]=r,qf(e,t,!1,!1),t.stateNode=e;e:{switch(i=ks(n,r),n){case"dialog":W("cancel",e),W("close",e),a=r;break;case"iframe":case"object":case"embed":W("load",e),a=r;break;case"video":case"audio":for(a=0;a<Sa.length;a++)W(Sa[a],e);a=r;break;case"source":W("error",e),a=r;break;case"img":case"image":case"link":W("error",e),W("load",e),a=r;break;case"details":W("toggle",e),a=r;break;case"input":iu(e,r),a=hs(e,r),W("invalid",e);break;case"option":a=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},a=Y({},r,{value:void 0}),W("invalid",e);break;case"textarea":su(e,r),a=bs(e,r),W("invalid",e);break;default:a=r}ws(n,a),l=a;for(o in l)if(l.hasOwnProperty(o)){var s=l[o];o==="style"?xm(e,s):o==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&vm(e,s)):o==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&Aa(e,s):typeof s=="number"&&Aa(e,""+s):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Ta.hasOwnProperty(o)?s!=null&&o==="onScroll"&&W("scroll",e):s!=null&&od(e,o,s,i))}switch(n){case"input":Mo(e),lu(e,r,!1);break;case"textarea":Mo(e),du(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Cn(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?Dr(e,!!r.multiple,o,!1):r.defaultValue!=null&&Dr(e,!!r.multiple,r.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=hi)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ie(t),null;case 6:if(e&&t.stateNode!=null)Vf(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(S(166));if(n=Un(Ha.current),Un(Rt.current),Ho(t)){if(r=t.stateNode,n=t.memoizedProps,r[Nt]=t,(o=r.nodeValue!==n)&&(e=He,e!==null))switch(e.tag){case 3:Wo(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Wo(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Nt]=t,t.stateNode=r}return Ie(t),null;case 13:if(H(Q),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Z&&We!==null&&(t.mode&1)!==0&&(t.flags&128)===0)sf(),Tr(),t.flags|=98560,o=!1;else if(o=Ho(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(S(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(S(317));o[Nt]=t}else Tr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ie(t),o=!1}else ht!==null&&(nd(ht),ht=null),o=!0;if(!o)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Q.current&1)!==0?ce===0&&(ce=3):Fd())),t.updateQueue!==null&&(t.flags|=4),Ie(t),null);case 4:return Ur(),Zs(e,t),e===null&&Ga(t.stateNode.containerInfo),Ie(t),null;case 10:return _d(t.type._context),Ie(t),null;case 17:return je(t.type)&&yi(),Ie(t),null;case 19:if(H(Q),o=t.memoizedState,o===null)return Ie(t),null;if(r=(t.flags&128)!==0,i=o.rendering,i===null)if(r)ba(o,!1);else{if(ce!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=_i(e),i!==null){for(t.flags|=128,ba(o,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,i=o.alternate,i===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,o.type=i.type,e=i.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return $(Q,Q.current&1|2),t.child}e=e.sibling}o.tail!==null&&ne()>jr&&(t.flags|=128,r=!0,ba(o,!1),t.lanes=4194304)}else{if(!r)if(e=_i(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),ba(o,!0),o.tail===null&&o.tailMode==="hidden"&&!i.alternate&&!Z)return Ie(t),null}else 2*ne()-o.renderingStartTime>jr&&n!==1073741824&&(t.flags|=128,r=!0,ba(o,!1),t.lanes=4194304);o.isBackwards?(i.sibling=t.child,t.child=i):(n=o.last,n!==null?n.sibling=i:t.child=i,o.last=i)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=ne(),t.sibling=null,n=Q.current,$(Q,r?n&1|2:n&1),t):(Ie(t),null);case 22:case 23:return Bd(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?($e&1073741824)!==0&&(Ie(t),t.subtreeFlags&6&&(t.flags|=8192)):Ie(t),null;case 24:return null;case 25:return null}throw Error(S(156,t.tag))}function U0(e,t){switch(xd(t),t.tag){case 1:return je(t.type)&&yi(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ur(),H(Oe),H(Le),Ed(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Ld(t),null;case 13:if(H(Q),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(S(340));Tr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return H(Q),null;case 4:return Ur(),null;case 10:return _d(t.type._context),null;case 22:case 23:return Bd(),null;case 24:return null;default:return null}}var Ko=!1,De=!1,O0=typeof WeakSet=="function"?WeakSet:Set,D=null;function Sr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){J(e,t,r)}else n.current=null}function Qs(e,t,n){try{n()}catch(r){J(e,t,r)}}var Ju=!1;function j0(e,t){if(zs=fi,e=Zm(),vd(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var i=0,l=-1,s=-1,d=0,m=0,u=e,g=null;t:for(;;){for(var h;u!==n||a!==0&&u.nodeType!==3||(l=i+a),u!==o||r!==0&&u.nodeType!==3||(s=i+r),u.nodeType===3&&(i+=u.nodeValue.length),(h=u.firstChild)!==null;)g=u,u=h;for(;;){if(u===e)break t;if(g===n&&++d===a&&(l=i),g===o&&++m===r&&(s=i),(h=u.nextSibling)!==null)break;u=g,g=u.parentNode}u=h}n=l===-1||s===-1?null:{start:l,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(Rs={focusedElem:e,selectionRange:n},fi=!1,D=t;D!==null;)if(t=D,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,D=e;else for(;D!==null;){t=D;try{var x=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var v=x.memoizedProps,I=x.memoizedState,f=t.stateNode,c=f.getSnapshotBeforeUpdate(t.elementType===t.type?v:pt(t.type,v),I);f.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(S(163))}}catch(y){J(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,D=e;break}D=t.return}return x=Ju,Ju=!1,x}function za(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&e)===e){var o=a.destroy;a.destroy=void 0,o!==void 0&&Qs(t,n,o)}a=a.next}while(a!==r)}}function Bi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Ks(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t=="function"?t(e):t.current=e}}function $f(e){var t=e.alternate;t!==null&&(e.alternate=null,$f(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Nt],delete t[$a],delete t[As],delete t[w0],delete t[k0])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Wf(e){return e.tag===5||e.tag===3||e.tag===4}function em(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Wf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ys(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=hi));else if(r!==4&&(e=e.child,e!==null))for(Ys(e,t,n),e=e.sibling;e!==null;)Ys(e,t,n),e=e.sibling}function Xs(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Xs(e,t,n),e=e.sibling;e!==null;)Xs(e,t,n),e=e.sibling}var be=null,gt=!1;function sn(e,t,n){for(n=n.child;n!==null;)Hf(e,t,n),n=n.sibling}function Hf(e,t,n){if(zt&&typeof zt.onCommitFiberUnmount=="function")try{zt.onCommitFiberUnmount(zi,n)}catch{}switch(n.tag){case 5:De||Sr(n,t);case 6:var r=be,a=gt;be=null,sn(e,t,n),be=r,gt=a,be!==null&&(gt?(e=be,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):be.removeChild(n.stateNode));break;case 18:be!==null&&(gt?(e=be,n=n.stateNode,e.nodeType===8?ts(e.parentNode,n):e.nodeType===1&&ts(e,n),Ba(e)):ts(be,n.stateNode));break;case 4:r=be,a=gt,be=n.stateNode.containerInfo,gt=!0,sn(e,t,n),be=r,gt=a;break;case 0:case 11:case 14:case 15:if(!De&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){a=r=r.next;do{var o=a,i=o.destroy;o=o.tag,i!==void 0&&((o&2)!==0||(o&4)!==0)&&Qs(n,t,i),a=a.next}while(a!==r)}sn(e,t,n);break;case 1:if(!De&&(Sr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){J(n,t,l)}sn(e,t,n);break;case 21:sn(e,t,n);break;case 22:n.mode&1?(De=(r=De)||n.memoizedState!==null,sn(e,t,n),De=r):sn(e,t,n);break;default:sn(e,t,n)}}function tm(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new O0),t.forEach(function(r){var a=Z0.bind(null,e,r);n.has(r)||(n.add(r),r.then(a,a))})}}function ft(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];try{var o=e,i=t,l=i;e:for(;l!==null;){switch(l.tag){case 5:be=l.stateNode,gt=!1;break e;case 3:be=l.stateNode.containerInfo,gt=!0;break e;case 4:be=l.stateNode.containerInfo,gt=!0;break e}l=l.return}if(be===null)throw Error(S(160));Hf(o,i,a),be=null,gt=!1;var s=a.alternate;s!==null&&(s.return=null),a.return=null}catch(d){J(a,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Zf(t,e),t=t.sibling}function Zf(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ft(t,e),Et(e),r&4){try{za(3,e,e.return),Bi(3,e)}catch(v){J(e,e.return,v)}try{za(5,e,e.return)}catch(v){J(e,e.return,v)}}break;case 1:ft(t,e),Et(e),r&512&&n!==null&&Sr(n,n.return);break;case 5:if(ft(t,e),Et(e),r&512&&n!==null&&Sr(n,n.return),e.flags&32){var a=e.stateNode;try{Aa(a,"")}catch(v){J(e,e.return,v)}}if(r&4&&(a=e.stateNode,a!=null)){var o=e.memoizedProps,i=n!==null?n.memoizedProps:o,l=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{l==="input"&&o.type==="radio"&&o.name!=null&&gm(a,o),ks(l,i);var d=ks(l,o);for(i=0;i<s.length;i+=2){var m=s[i],u=s[i+1];m==="style"?xm(a,u):m==="dangerouslySetInnerHTML"?vm(a,u):m==="children"?Aa(a,u):od(a,m,u,d)}switch(l){case"input":ys(a,o);break;case"textarea":hm(a,o);break;case"select":var g=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!o.multiple;var h=o.value;h!=null?Dr(a,!!o.multiple,h,!1):g!==!!o.multiple&&(o.defaultValue!=null?Dr(a,!!o.multiple,o.defaultValue,!0):Dr(a,!!o.multiple,o.multiple?[]:"",!1))}a[$a]=o}catch(v){J(e,e.return,v)}}break;case 6:if(ft(t,e),Et(e),r&4){if(e.stateNode===null)throw Error(S(162));a=e.stateNode,o=e.memoizedProps;try{a.nodeValue=o}catch(v){J(e,e.return,v)}}break;case 3:if(ft(t,e),Et(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Ba(t.containerInfo)}catch(v){J(e,e.return,v)}break;case 4:ft(t,e),Et(e);break;case 13:ft(t,e),Et(e),a=e.child,a.flags&8192&&(o=a.memoizedState!==null,a.stateNode.isHidden=o,!o||a.alternate!==null&&a.alternate.memoizedState!==null||(Od=ne())),r&4&&tm(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(De=(d=De)||m,ft(t,e),De=d):ft(t,e),Et(e),r&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!m&&(e.mode&1)!==0)for(D=e,m=e.child;m!==null;){for(u=D=m;D!==null;){switch(g=D,h=g.child,g.tag){case 0:case 11:case 14:case 15:za(4,g,g.return);break;case 1:Sr(g,g.return);var x=g.stateNode;if(typeof x.componentWillUnmount=="function"){r=g,n=g.return;try{t=r,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(v){J(r,n,v)}}break;case 5:Sr(g,g.return);break;case 22:if(g.memoizedState!==null){rm(u);continue}}h!==null?(h.return=g,D=h):rm(u)}m=m.sibling}e:for(m=null,u=e;;){if(u.tag===5){if(m===null){m=u;try{a=u.stateNode,d?(o=a.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(l=u.stateNode,s=u.memoizedProps.style,i=s!=null&&s.hasOwnProperty("display")?s.display:null,l.style.display=bm("display",i))}catch(v){J(e,e.return,v)}}}else if(u.tag===6){if(m===null)try{u.stateNode.nodeValue=d?"":u.memoizedProps}catch(v){J(e,e.return,v)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===e)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break e;for(;u.sibling===null;){if(u.return===null||u.return===e)break e;m===u&&(m=null),u=u.return}m===u&&(m=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:ft(t,e),Et(e),r&4&&tm(e);break;case 21:break;default:ft(t,e),Et(e)}}function Et(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Wf(n)){var r=n;break e}n=n.return}throw Error(S(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(Aa(a,""),r.flags&=-33);var o=em(e);Xs(e,o,a);break;case 3:case 4:var i=r.stateNode.containerInfo,l=em(e);Ys(e,l,i);break;default:throw Error(S(161))}}catch(s){J(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function B0(e,t,n){D=e,Qf(e,t,n)}function Qf(e,t,n){for(var r=(e.mode&1)!==0;D!==null;){var a=D,o=a.child;if(a.tag===22&&r){var i=a.memoizedState!==null||Ko;if(!i){var l=a.alternate,s=l!==null&&l.memoizedState!==null||De;l=Ko;var d=De;if(Ko=i,(De=s)&&!d)for(D=a;D!==null;)i=D,s=i.child,i.tag===22&&i.memoizedState!==null?am(a):s!==null?(s.return=i,D=s):am(a);for(;o!==null;)D=o,Qf(o,t,n),o=o.sibling;D=a,Ko=l,De=d}nm(e,t,n)}else(a.subtreeFlags&8772)!==0&&o!==null?(o.return=a,D=o):nm(e,t,n)}}function nm(e){for(;D!==null;){var t=D;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:De||Bi(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!De)if(n===null)r.componentDidMount();else{var a=t.elementType===t.type?n.memoizedProps:pt(t.type,n.memoizedProps);r.componentDidUpdate(a,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&Bu(t,o,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Bu(t,i,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var m=d.memoizedState;if(m!==null){var u=m.dehydrated;u!==null&&Ba(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(S(163))}De||t.flags&512&&Ks(t)}catch(g){J(t,t.return,g)}}if(t===e){D=null;break}if(n=t.sibling,n!==null){n.return=t.return,D=n;break}D=t.return}}function rm(e){for(;D!==null;){var t=D;if(t===e){D=null;break}var n=t.sibling;if(n!==null){n.return=t.return,D=n;break}D=t.return}}function am(e){for(;D!==null;){var t=D;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Bi(4,t)}catch(s){J(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var a=t.return;try{r.componentDidMount()}catch(s){J(t,a,s)}}var o=t.return;try{Ks(t)}catch(s){J(t,o,s)}break;case 5:var i=t.return;try{Ks(t)}catch(s){J(t,i,s)}}}catch(s){J(t,t.return,s)}if(t===e){D=null;break}var l=t.sibling;if(l!==null){l.return=t.return,D=l;break}D=t.return}}var F0=Math.ceil,Di=Kt.ReactCurrentDispatcher,Ad=Kt.ReactCurrentOwner,lt=Kt.ReactCurrentBatchConfig,T=0,ge=null,ie=null,xe=0,$e=0,Ir=In(0),ce=0,Ya=null,Gn=0,Fi=0,Ud=0,Ra=null,Ae=null,Od=0,jr=1/0,Ft=null,Li=!1,Js=null,xn=null,Yo=!1,pn=null,Ei=0,Ma=0,ed=null,oi=-1,ii=0;function Re(){return(T&6)!==0?ne():oi!==-1?oi:oi=ne()}function wn(e){return(e.mode&1)===0?1:(T&2)!==0&&xe!==0?xe&-xe:_0.transition!==null?(ii===0&&(ii=zm()),ii):(e=B,e!==0||(e=window.event,e=e===void 0?16:jm(e.type)),e)}function vt(e,t,n,r){if(50<Ma)throw Ma=0,ed=null,Error(S(185));Xa(e,n,r),((T&2)===0||e!==ge)&&(e===ge&&((T&2)===0&&(Fi|=n),ce===4&&mn(e,xe)),Be(e,r),n===1&&T===0&&(t.mode&1)===0&&(jr=ne()+500,Ui&&Dn()))}function Be(e,t){var n=e.callbackNode;Iy(e,t);var r=mi(e,e===ge?xe:0);if(r===0)n!==null&&mu(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&mu(n),t===1)e.tag===0?C0(om.bind(null,e)):af(om.bind(null,e)),b0(function(){(T&6)===0&&Dn()}),n=null;else{switch(Rm(r)){case 1:n=cd;break;case 4:n=Pm;break;case 16:n=ui;break;case 536870912:n=Nm;break;default:n=ui}n=rp(n,Kf.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Kf(e,t){if(oi=-1,ii=0,(T&6)!==0)throw Error(S(327));var n=e.callbackNode;if(zr()&&e.callbackNode!==n)return null;var r=mi(e,e===ge?xe:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Pi(e,r);else{t=r;var a=T;T|=2;var o=Xf();(ge!==e||xe!==t)&&(Ft=null,jr=ne()+500,On(e,t));do try{V0();break}catch(l){Yf(e,l)}while(!0);Cd(),Di.current=o,T=a,ie!==null?t=0:(ge=null,xe=0,t=ce)}if(t!==0){if(t===2&&(a=Ds(e),a!==0&&(r=a,t=td(e,a))),t===1)throw n=Ya,On(e,0),mn(e,r),Be(e,ne()),n;if(t===6)mn(e,r);else{if(a=e.current.alternate,(r&30)===0&&!q0(a)&&(t=Pi(e,r),t===2&&(o=Ds(e),o!==0&&(r=o,t=td(e,o))),t===1))throw n=Ya,On(e,0),mn(e,r),Be(e,ne()),n;switch(e.finishedWork=a,e.finishedLanes=r,t){case 0:case 1:throw Error(S(345));case 2:Mn(e,Ae,Ft);break;case 3:if(mn(e,r),(r&130023424)===r&&(t=Od+500-ne(),10<t)){if(mi(e,0)!==0)break;if(a=e.suspendedLanes,(a&r)!==r){Re(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Ts(Mn.bind(null,e,Ae,Ft),t);break}Mn(e,Ae,Ft);break;case 4:if(mn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,a=-1;0<r;){var i=31-yt(r);o=1<<i,i=t[i],i>a&&(a=i),r&=~o}if(r=a,r=ne()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*F0(r/1960))-r,10<r){e.timeoutHandle=Ts(Mn.bind(null,e,Ae,Ft),r);break}Mn(e,Ae,Ft);break;case 5:Mn(e,Ae,Ft);break;default:throw Error(S(329))}}}return Be(e,ne()),e.callbackNode===n?Kf.bind(null,e):null}function td(e,t){var n=Ra;return e.current.memoizedState.isDehydrated&&(On(e,t).flags|=256),e=Pi(e,t),e!==2&&(t=Ae,Ae=n,t!==null&&nd(t)),e}function nd(e){Ae===null?Ae=e:Ae.push.apply(Ae,e)}function q0(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var a=n[r],o=a.getSnapshot;a=a.value;try{if(!bt(o(),a))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function mn(e,t){for(t&=~Ud,t&=~Fi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-yt(t),r=1<<n;e[n]=-1,t&=~r}}function om(e){if((T&6)!==0)throw Error(S(327));zr();var t=mi(e,0);if((t&1)===0)return Be(e,ne()),null;var n=Pi(e,t);if(e.tag!==0&&n===2){var r=Ds(e);r!==0&&(t=r,n=td(e,r))}if(n===1)throw n=Ya,On(e,0),mn(e,t),Be(e,ne()),n;if(n===6)throw Error(S(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Mn(e,Ae,Ft),Be(e,ne()),null}function jd(e,t){var n=T;T|=1;try{return e(t)}finally{T=n,T===0&&(jr=ne()+500,Ui&&Dn())}}function Vn(e){pn!==null&&pn.tag===0&&(T&6)===0&&zr();var t=T;T|=1;var n=lt.transition,r=B;try{if(lt.transition=null,B=1,e)return e()}finally{B=r,lt.transition=n,T=t,(T&6)===0&&Dn()}}function Bd(){$e=Ir.current,H(Ir)}function On(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,v0(n)),ie!==null)for(n=ie.return;n!==null;){var r=n;switch(xd(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&yi();break;case 3:Ur(),H(Oe),H(Le),Ed();break;case 5:Ld(r);break;case 4:Ur();break;case 13:H(Q);break;case 19:H(Q);break;case 10:_d(r.type._context);break;case 22:case 23:Bd()}n=n.return}if(ge=e,ie=e=kn(e.current,null),xe=$e=t,ce=0,Ya=null,Ud=Fi=Gn=0,Ae=Ra=null,An!==null){for(t=0;t<An.length;t++)if(n=An[t],r=n.interleaved,r!==null){n.interleaved=null;var a=r.next,o=n.pending;if(o!==null){var i=o.next;o.next=a,r.next=i}n.pending=r}An=null}return e}function Yf(e,t){do{var n=ie;try{if(Cd(),ni.current=Ii,Si){for(var r=K.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}Si=!1}if(qn=0,pe=de=K=null,Na=!1,Za=0,Ad.current=null,n===null||n.return===null){ce=1,Ya=t,ie=null;break}e:{var o=e,i=n.return,l=n,s=t;if(t=xe,l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=s,m=l,u=m.tag;if((m.mode&1)===0&&(u===0||u===11||u===15)){var g=m.alternate;g?(m.updateQueue=g.updateQueue,m.memoizedState=g.memoizedState,m.lanes=g.lanes):(m.updateQueue=null,m.memoizedState=null)}var h=Wu(i);if(h!==null){h.flags&=-257,Hu(h,i,l,o,t),h.mode&1&&$u(o,d,t),t=h,s=d;var x=t.updateQueue;if(x===null){var v=new Set;v.add(s),t.updateQueue=v}else x.add(s);break e}else{if((t&1)===0){$u(o,d,t),Fd();break e}s=Error(S(426))}}else if(Z&&l.mode&1){var I=Wu(i);if(I!==null){(I.flags&65536)===0&&(I.flags|=256),Hu(I,i,l,o,t),wd(Or(s,l));break e}}o=s=Or(s,l),ce!==4&&(ce=2),Ra===null?Ra=[o]:Ra.push(o),o=i;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var f=Mf(o,s,t);ju(o,f);break e;case 1:l=s;var c=o.type,p=o.stateNode;if((o.flags&128)===0&&(typeof c.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(xn===null||!xn.has(p)))){o.flags|=65536,t&=-t,o.lanes|=t;var y=Tf(o,l,t);ju(o,y);break e}}o=o.return}while(o!==null)}ep(n)}catch(w){t=w,ie===n&&n!==null&&(ie=n=n.return);continue}break}while(!0)}function Xf(){var e=Di.current;return Di.current=Ii,e===null?Ii:e}function Fd(){(ce===0||ce===3||ce===2)&&(ce=4),ge===null||(Gn&268435455)===0&&(Fi&268435455)===0||mn(ge,xe)}function Pi(e,t){var n=T;T|=2;var r=Xf();(ge!==e||xe!==t)&&(Ft=null,On(e,t));do try{G0();break}catch(a){Yf(e,a)}while(!0);if(Cd(),T=n,Di.current=r,ie!==null)throw Error(S(261));return ge=null,xe=0,ce}function G0(){for(;ie!==null;)Jf(ie)}function V0(){for(;ie!==null&&!yy();)Jf(ie)}function Jf(e){var t=np(e.alternate,e,$e);e.memoizedProps=e.pendingProps,t===null?ep(e):ie=t,Ad.current=null}function ep(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=A0(n,t,$e),n!==null){ie=n;return}}else{if(n=U0(n,t),n!==null){n.flags&=32767,ie=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ce=6,ie=null;return}}if(t=t.sibling,t!==null){ie=t;return}ie=t=e}while(t!==null);ce===0&&(ce=5)}function Mn(e,t,n){var r=B,a=lt.transition;try{lt.transition=null,B=1,$0(e,t,n,r)}finally{lt.transition=a,B=r}return null}function $0(e,t,n,r){do zr();while(pn!==null);if((T&6)!==0)throw Error(S(327));n=e.finishedWork;var a=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(S(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(Dy(e,o),e===ge&&(ie=ge=null,xe=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Yo||(Yo=!0,rp(ui,function(){return zr(),null})),o=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||o){o=lt.transition,lt.transition=null;var i=B;B=1;var l=T;T|=4,Ad.current=null,j0(e,n),Zf(n,e),f0(Rs),fi=!!zs,Rs=zs=null,e.current=n,B0(n,e,a),vy(),T=l,B=i,lt.transition=o}else e.current=n;if(Yo&&(Yo=!1,pn=e,Ei=a),o=e.pendingLanes,o===0&&(xn=null),wy(n.stateNode,r),Be(e,ne()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)a=t[n],r(a.value,{componentStack:a.stack,digest:a.digest});if(Li)throw Li=!1,e=Js,Js=null,e;return(Ei&1)!==0&&e.tag!==0&&zr(),o=e.pendingLanes,(o&1)!==0?e===ed?Ma++:(Ma=0,ed=e):Ma=0,Dn(),null}function zr(){if(pn!==null){var e=Rm(Ei),t=lt.transition,n=B;try{if(lt.transition=null,B=16>e?16:e,pn===null)var r=!1;else{if(e=pn,pn=null,Ei=0,(T&6)!==0)throw Error(S(331));var a=T;for(T|=4,D=e.current;D!==null;){var o=D,i=o.child;if((D.flags&16)!==0){var l=o.deletions;if(l!==null){for(var s=0;s<l.length;s++){var d=l[s];for(D=d;D!==null;){var m=D;switch(m.tag){case 0:case 11:case 15:za(8,m,o)}var u=m.child;if(u!==null)u.return=m,D=u;else for(;D!==null;){m=D;var g=m.sibling,h=m.return;if($f(m),m===d){D=null;break}if(g!==null){g.return=h,D=g;break}D=h}}}var x=o.alternate;if(x!==null){var v=x.child;if(v!==null){x.child=null;do{var I=v.sibling;v.sibling=null,v=I}while(v!==null)}}D=o}}if((o.subtreeFlags&2064)!==0&&i!==null)i.return=o,D=i;else e:for(;D!==null;){if(o=D,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:za(9,o,o.return)}var f=o.sibling;if(f!==null){f.return=o.return,D=f;break e}D=o.return}}var c=e.current;for(D=c;D!==null;){i=D;var p=i.child;if((i.subtreeFlags&2064)!==0&&p!==null)p.return=i,D=p;else e:for(i=c;D!==null;){if(l=D,(l.flags&2048)!==0)try{switch(l.tag){case 0:case 11:case 15:Bi(9,l)}}catch(w){J(l,l.return,w)}if(l===i){D=null;break e}var y=l.sibling;if(y!==null){y.return=l.return,D=y;break e}D=l.return}}if(T=a,Dn(),zt&&typeof zt.onPostCommitFiberRoot=="function")try{zt.onPostCommitFiberRoot(zi,e)}catch{}r=!0}return r}finally{B=n,lt.transition=t}}return!1}function im(e,t,n){t=Or(n,t),t=Mf(e,t,1),e=bn(e,t,1),t=Re(),e!==null&&(Xa(e,1,t),Be(e,t))}function J(e,t,n){if(e.tag===3)im(e,e,n);else for(;t!==null;){if(t.tag===3){im(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(xn===null||!xn.has(r))){e=Or(n,e),e=Tf(t,e,1),t=bn(t,e,1),e=Re(),t!==null&&(Xa(t,1,e),Be(t,e));break}}t=t.return}}function W0(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Re(),e.pingedLanes|=e.suspendedLanes&n,ge===e&&(xe&n)===n&&(ce===4||ce===3&&(xe&130023424)===xe&&500>ne()-Od?On(e,0):Ud|=n),Be(e,t)}function tp(e,t){t===0&&((e.mode&1)===0?t=1:(t=Uo,Uo<<=1,(Uo&130023424)===0&&(Uo=4194304)));var n=Re();e=Zt(e,t),e!==null&&(Xa(e,t,n),Be(e,n))}function H0(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),tp(e,n)}function Z0(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(S(314))}r!==null&&r.delete(t),tp(e,n)}var np;np=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Oe.current)Ue=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Ue=!1,T0(e,t,n);Ue=(e.flags&131072)!==0}else Ue=!1,Z&&(t.flags&1048576)!==0&&of(t,xi,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;ai(e,t),e=t.pendingProps;var a=Mr(t,Le.current);Nr(t,n),a=Nd(null,t,r,e,a,n);var o=zd();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,je(r)?(o=!0,vi(t)):o=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,Id(t),a.updater=ji,t.stateNode=a,a._reactInternals=t,qs(t,r,e,n),t=$s(null,t,r,!0,o,n)):(t.tag=0,Z&&o&&bd(t),ze(null,t,a,n),t=t.child),t;case 16:r=t.elementType;e:{switch(ai(e,t),e=t.pendingProps,a=r._init,r=a(r._payload),t.type=r,a=t.tag=K0(r),e=pt(r,e),a){case 0:t=Vs(null,t,r,e,n);break e;case 1:t=Ku(null,t,r,e,n);break e;case 11:t=Zu(null,t,r,e,n);break e;case 14:t=Qu(null,t,r,pt(r.type,e),n);break e}throw Error(S(306,r,""))}return t;case 0:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:pt(r,a),Vs(e,t,r,a,n);case 1:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:pt(r,a),Ku(e,t,r,a,n);case 3:e:{if(jf(t),e===null)throw Error(S(387));r=t.pendingProps,o=t.memoizedState,a=o.element,mf(e,t),Ci(t,r,null,n);var i=t.memoizedState;if(r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){a=Or(Error(S(423)),t),t=Yu(e,t,r,n,a);break e}else if(r!==a){a=Or(Error(S(424)),t),t=Yu(e,t,r,n,a);break e}else for(We=vn(t.stateNode.containerInfo.firstChild),He=t,Z=!0,ht=null,n=cf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Tr(),r===a){t=Qt(e,t,n);break e}ze(e,t,r,n)}t=t.child}return t;case 5:return ff(t),e===null&&js(t),r=t.type,a=t.pendingProps,o=e!==null?e.memoizedProps:null,i=a.children,Ms(r,a)?i=null:o!==null&&Ms(r,o)&&(t.flags|=32),Of(e,t),ze(e,t,i,n),t.child;case 6:return e===null&&js(t),null;case 13:return Bf(e,t,n);case 4:return Dd(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ar(t,null,r,n):ze(e,t,r,n),t.child;case 11:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:pt(r,a),Zu(e,t,r,a,n);case 7:return ze(e,t,t.pendingProps,n),t.child;case 8:return ze(e,t,t.pendingProps.children,n),t.child;case 12:return ze(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,a=t.pendingProps,o=t.memoizedProps,i=a.value,$(wi,r._currentValue),r._currentValue=i,o!==null)if(bt(o.value,i)){if(o.children===a.children&&!Oe.current){t=Qt(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var l=o.dependencies;if(l!==null){i=o.child;for(var s=l.firstContext;s!==null;){if(s.context===r){if(o.tag===1){s=$t(-1,n&-n),s.tag=2;var d=o.updateQueue;if(d!==null){d=d.shared;var m=d.pending;m===null?s.next=s:(s.next=m.next,m.next=s),d.pending=s}}o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),Bs(o.return,n,t),l.lanes|=n;break}s=s.next}}else if(o.tag===10)i=o.type===t.type?null:o.child;else if(o.tag===18){if(i=o.return,i===null)throw Error(S(341));i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),Bs(i,n,t),i=o.sibling}else i=o.child;if(i!==null)i.return=o;else for(i=o;i!==null;){if(i===t){i=null;break}if(o=i.sibling,o!==null){o.return=i.return,i=o;break}i=i.return}o=i}ze(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,r=t.pendingProps.children,Nr(t,n),a=st(a),r=r(a),t.flags|=1,ze(e,t,r,n),t.child;case 14:return r=t.type,a=pt(r,t.pendingProps),a=pt(r.type,a),Qu(e,t,r,a,n);case 15:return Af(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:pt(r,a),ai(e,t),t.tag=1,je(r)?(e=!0,vi(t)):e=!1,Nr(t,n),Rf(t,r,a),qs(t,r,a,n),$s(null,t,r,!0,e,n);case 19:return Ff(e,t,n);case 22:return Uf(e,t,n)}throw Error(S(156,t.tag))};function rp(e,t){return Em(e,t)}function Q0(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function it(e,t,n,r){return new Q0(e,t,n,r)}function qd(e){return e=e.prototype,!(!e||!e.isReactComponent)}function K0(e){if(typeof e=="function")return qd(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ld)return 11;if(e===sd)return 14}return 2}function kn(e,t){var n=e.alternate;return n===null?(n=it(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function li(e,t,n,r,a,o){var i=2;if(r=e,typeof e=="function")qd(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case hr:return jn(n.children,a,o,t);case id:i=8,a|=8;break;case ms:return e=it(12,n,t,a|2),e.elementType=ms,e.lanes=o,e;case fs:return e=it(13,n,t,a),e.elementType=fs,e.lanes=o,e;case ps:return e=it(19,n,t,a),e.elementType=ps,e.lanes=o,e;case mm:return qi(n,a,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case cm:i=10;break e;case um:i=9;break e;case ld:i=11;break e;case sd:i=14;break e;case dn:i=16,r=null;break e}throw Error(S(130,e==null?e:typeof e,""))}return t=it(i,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function jn(e,t,n,r){return e=it(7,e,r,t),e.lanes=n,e}function qi(e,t,n,r){return e=it(22,e,r,t),e.elementType=mm,e.lanes=n,e.stateNode={isHidden:!1},e}function ds(e,t,n){return e=it(6,e,null,t),e.lanes=n,e}function cs(e,t,n){return t=it(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Y0(e,t,n,r,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Hl(0),this.expirationTimes=Hl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Hl(0),this.identifierPrefix=r,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Gd(e,t,n,r,a,o,i,l,s){return e=new Y0(e,t,n,l,s),t===1?(t=1,o===!0&&(t|=8)):t=0,o=it(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Id(o),e}function X0(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:gr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function ap(e){if(!e)return _n;e=e._reactInternals;e:{if(Wn(e)!==e||e.tag!==1)throw Error(S(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(je(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(S(171))}if(e.tag===1){var n=e.type;if(je(n))return rf(e,n,t)}return t}function op(e,t,n,r,a,o,i,l,s){return e=Gd(n,r,!0,e,a,o,i,l,s),e.context=ap(null),n=e.current,r=Re(),a=wn(n),o=$t(r,a),o.callback=t??null,bn(n,o,a),e.current.lanes=a,Xa(e,a,r),Be(e,r),e}function Gi(e,t,n,r){var a=t.current,o=Re(),i=wn(a);return n=ap(n),t.context===null?t.context=n:t.pendingContext=n,t=$t(o,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=bn(a,t,i),e!==null&&(vt(e,a,i,o),ti(e,a,i)),i}function Ni(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function lm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Vd(e,t){lm(e,t),(e=e.alternate)&&lm(e,t)}function J0(){return null}var ip=typeof reportError=="function"?reportError:function(e){console.error(e)};function $d(e){this._internalRoot=e}Vi.prototype.render=$d.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(S(409));Gi(e,t,null,null)};Vi.prototype.unmount=$d.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Vn(function(){Gi(null,e,null,null)}),t[Ht]=null}};function Vi(e){this._internalRoot=e}Vi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Am();e={blockedOn:null,target:e,priority:t};for(var n=0;n<un.length&&t!==0&&t<un[n].priority;n++);un.splice(n,0,e),n===0&&Om(e)}};function Wd(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function $i(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function sm(){}function ev(e,t,n,r,a){if(a){if(typeof r=="function"){var o=r;r=function(){var d=Ni(i);o.call(d)}}var i=op(t,r,e,0,null,!1,!1,"",sm);return e._reactRootContainer=i,e[Ht]=i.current,Ga(e.nodeType===8?e.parentNode:e),Vn(),i}for(;a=e.lastChild;)e.removeChild(a);if(typeof r=="function"){var l=r;r=function(){var d=Ni(s);l.call(d)}}var s=Gd(e,0,!1,null,null,!1,!1,"",sm);return e._reactRootContainer=s,e[Ht]=s.current,Ga(e.nodeType===8?e.parentNode:e),Vn(function(){Gi(t,s,n,r)}),s}function Wi(e,t,n,r,a){var o=n._reactRootContainer;if(o){var i=o;if(typeof a=="function"){var l=a;a=function(){var s=Ni(i);l.call(s)}}Gi(t,i,e,a)}else i=ev(n,t,e,a,r);return Ni(i)}Mm=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=_a(t.pendingLanes);n!==0&&(ud(t,n|1),Be(t,ne()),(T&6)===0&&(jr=ne()+500,Dn()))}break;case 13:Vn(function(){var r=Zt(e,1);if(r!==null){var a=Re();vt(r,e,1,a)}}),Vd(e,1)}};md=function(e){if(e.tag===13){var t=Zt(e,134217728);if(t!==null){var n=Re();vt(t,e,134217728,n)}Vd(e,134217728)}};Tm=function(e){if(e.tag===13){var t=wn(e),n=Zt(e,t);if(n!==null){var r=Re();vt(n,e,t,r)}Vd(e,t)}};Am=function(){return B};Um=function(e,t){var n=B;try{return B=e,t()}finally{B=n}};_s=function(e,t,n){switch(t){case"input":if(ys(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=Ai(r);if(!a)throw Error(S(90));pm(r),ys(r,a)}}}break;case"textarea":hm(e,n);break;case"select":t=n.value,t!=null&&Dr(e,!!n.multiple,t,!1)}};Cm=jd;_m=Vn;var tv={usingClientEntryPoint:!1,Events:[eo,xr,Ai,wm,km,jd]},xa={findFiberByHostInstance:Tn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},nv={bundleType:xa.bundleType,version:xa.version,rendererPackageName:xa.rendererPackageName,rendererConfig:xa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Kt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Dm(e),e===null?null:e.stateNode},findFiberByHostInstance:xa.findFiberByHostInstance||J0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(wa=__REACT_DEVTOOLS_GLOBAL_HOOK__,!wa.isDisabled&&wa.supportsFiber))try{zi=wa.inject(nv),zt=wa}catch{}var wa;Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=tv;Ke.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Wd(t))throw Error(S(200));return X0(e,t,null,n)};Ke.createRoot=function(e,t){if(!Wd(e))throw Error(S(299));var n=!1,r="",a=ip;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=Gd(e,1,!1,null,null,n,!1,r,a),e[Ht]=t.current,Ga(e.nodeType===8?e.parentNode:e),new $d(t)};Ke.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(S(188)):(e=Object.keys(e).join(","),Error(S(268,e)));return e=Dm(t),e=e===null?null:e.stateNode,e};Ke.flushSync=function(e){return Vn(e)};Ke.hydrate=function(e,t,n){if(!$i(t))throw Error(S(200));return Wi(null,e,t,!0,n)};Ke.hydrateRoot=function(e,t,n){if(!Wd(e))throw Error(S(405));var r=n!=null&&n.hydratedSources||null,a=!1,o="",i=ip;if(n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=op(t,null,e,1,n??null,a,!1,o,i),e[Ht]=t.current,Ga(e),r)for(e=0;e<r.length;e++)n=r[e],a=n._getVersion,a=a(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,a]:t.mutableSourceEagerHydrationData.push(n,a);return new Vi(t)};Ke.render=function(e,t,n){if(!$i(t))throw Error(S(200));return Wi(null,e,t,!1,n)};Ke.unmountComponentAtNode=function(e){if(!$i(e))throw Error(S(40));return e._reactRootContainer?(Vn(function(){Wi(null,null,e,!1,function(){e._reactRootContainer=null,e[Ht]=null})}),!0):!1};Ke.unstable_batchedUpdates=jd;Ke.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!$i(n))throw Error(S(200));if(e==null||e._reactInternals===void 0)throw Error(S(38));return Wi(e,t,n,!1,r)};Ke.version="18.3.1-next-f1338f8080-20240426"});var Hd=Bt((cx,dp)=>{"use strict";function sp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(sp)}catch(e){console.error(e)}}sp(),dp.exports=lp()});var up=Bt(Zd=>{"use strict";var cp=Hd();Zd.createRoot=cp.createRoot,Zd.hydrateRoot=cp.hydrateRoot;var ux});var Lg=Bt(ml=>{"use strict";var pb=te(),gb=Symbol.for("react.element"),hb=Symbol.for("react.fragment"),yb=Object.prototype.hasOwnProperty,vb=pb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,bb={key:!0,ref:!0,__self:!0,__source:!0};function Dg(e,t,n){var r,a={},o=null,i=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)yb.call(t,r)&&!bb.hasOwnProperty(r)&&(a[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)a[r]===void 0&&(a[r]=t[r]);return{$$typeof:gb,type:e,key:o,ref:i,props:a,_owner:vb.current}}ml.Fragment=hb;ml.jsx=Dg;ml.jsxs=Dg});var M=Bt((nw,Eg)=>{"use strict";Eg.exports=Lg()});var Ch=P(up(),1);var ut=P(te(),1);var b=P(te()),Xn=P(Hd());var re=P(te());function fp(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return(0,re.useMemo)(()=>r=>{t.forEach(a=>a(r))},t)}var no=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function Hn(e){let t=Object.prototype.toString.call(e);return t==="[object Window]"||t==="[object global]"}function Hi(e){return"nodeType"in e}function Ee(e){var t,n;return e?Hn(e)?e:Hi(e)&&(t=(n=e.ownerDocument)==null?void 0:n.defaultView)!=null?t:window:window}function Zi(e){let{Document:t}=Ee(e);return e instanceof t}function qr(e){return Hn(e)?!1:e instanceof Ee(e).HTMLElement}function Kd(e){return e instanceof Ee(e).SVGElement}function Zn(e){return e?Hn(e)?e.document:Hi(e)?Zi(e)?e:qr(e)||Kd(e)?e.ownerDocument:document:document:document}var Xe=no?re.useLayoutEffect:re.useEffect;function ro(e){let t=(0,re.useRef)(e);return Xe(()=>{t.current=e}),(0,re.useCallback)(function(){for(var n=arguments.length,r=new Array(n),a=0;a<n;a++)r[a]=arguments[a];return t.current==null?void 0:t.current(...r)},[])}function pp(){let e=(0,re.useRef)(null),t=(0,re.useCallback)((r,a)=>{e.current=setInterval(r,a)},[]),n=(0,re.useCallback)(()=>{e.current!==null&&(clearInterval(e.current),e.current=null)},[]);return[t,n]}function Gr(e,t){t===void 0&&(t=[e]);let n=(0,re.useRef)(e);return Xe(()=>{n.current!==e&&(n.current=e)},t),n}function Vr(e,t){let n=(0,re.useRef)();return(0,re.useMemo)(()=>{let r=e(n.current);return n.current=r,r},[...t])}function ao(e){let t=ro(e),n=(0,re.useRef)(null),r=(0,re.useCallback)(a=>{a!==n.current&&t?.(a,n.current),n.current=a},[]);return[n,r]}function oo(e){let t=(0,re.useRef)();return(0,re.useEffect)(()=>{t.current=e},[e]),t.current}var Qd={};function Qn(e,t){return(0,re.useMemo)(()=>{if(t)return t;let n=Qd[e]==null?0:Qd[e]+1;return Qd[e]=n,e+"-"+n},[e,t])}function gp(e){return function(t){for(var n=arguments.length,r=new Array(n>1?n-1:0),a=1;a<n;a++)r[a-1]=arguments[a];return r.reduce((o,i)=>{let l=Object.entries(i);for(let[s,d]of l){let m=o[s];m!=null&&(o[s]=m+e*d)}return o},{...t})}}var Kn=gp(1),$r=gp(-1);function rv(e){return"clientX"in e&&"clientY"in e}function Wr(e){if(!e)return!1;let{KeyboardEvent:t}=Ee(e.target);return t&&e instanceof t}function av(e){if(!e)return!1;let{TouchEvent:t}=Ee(e.target);return t&&e instanceof t}function io(e){if(av(e)){if(e.touches&&e.touches.length){let{clientX:t,clientY:n}=e.touches[0];return{x:t,y:n}}else if(e.changedTouches&&e.changedTouches.length){let{clientX:t,clientY:n}=e.changedTouches[0];return{x:t,y:n}}}return rv(e)?{x:e.clientX,y:e.clientY}:null}var Ye=Object.freeze({Translate:{toString(e){if(!e)return;let{x:t,y:n}=e;return"translate3d("+(t?Math.round(t):0)+"px, "+(n?Math.round(n):0)+"px, 0)"}},Scale:{toString(e){if(!e)return;let{scaleX:t,scaleY:n}=e;return"scaleX("+t+") scaleY("+n+")"}},Transform:{toString(e){if(e)return[Ye.Translate.toString(e),Ye.Scale.toString(e)].join(" ")}},Transition:{toString(e){let{property:t,duration:n,easing:r}=e;return t+" "+n+"ms "+r}}}),mp="a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";function hp(e){return e.matches(mp)?e:e.querySelector(mp)}var Yn=P(te()),ov={display:"none"};function yp(e){let{id:t,value:n}=e;return Yn.default.createElement("div",{id:t,style:ov},n)}function vp(e){let{id:t,announcement:n,ariaLiveType:r="assertive"}=e,a={position:"fixed",top:0,left:0,width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0 0 0 0)",clipPath:"inset(100%)",whiteSpace:"nowrap"};return Yn.default.createElement("div",{id:t,style:a,role:"status","aria-live":r,"aria-atomic":!0},n)}function bp(){let[e,t]=(0,Yn.useState)("");return{announce:(0,Yn.useCallback)(r=>{r!=null&&t(r)},[]),announcement:e}}var Np=(0,b.createContext)(null);function ac(e){let t=(0,b.useContext)(Np);(0,b.useEffect)(()=>{if(!t)throw new Error("useDndMonitor must be used within a children of <DndContext>");return t(e)},[e,t])}function iv(){let[e]=(0,b.useState)(()=>new Set),t=(0,b.useCallback)(r=>(e.add(r),()=>e.delete(r)),[e]);return[(0,b.useCallback)(r=>{let{type:a,event:o}=r;e.forEach(i=>{var l;return(l=i[a])==null?void 0:l.call(i,o)})},[e]),t]}var lv={draggable:`
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `},sv={onDragStart(e){let{active:t}=e;return"Picked up draggable item "+t.id+"."},onDragOver(e){let{active:t,over:n}=e;return n?"Draggable item "+t.id+" was moved over droppable area "+n.id+".":"Draggable item "+t.id+" is no longer over a droppable area."},onDragEnd(e){let{active:t,over:n}=e;return n?"Draggable item "+t.id+" was dropped over droppable area "+n.id:"Draggable item "+t.id+" was dropped."},onDragCancel(e){let{active:t}=e;return"Dragging was cancelled. Draggable item "+t.id+" was dropped."}};function dv(e){let{announcements:t=sv,container:n,hiddenTextDescribedById:r,screenReaderInstructions:a=lv}=e,{announce:o,announcement:i}=bp(),l=Qn("DndLiveRegion"),[s,d]=(0,b.useState)(!1);if((0,b.useEffect)(()=>{d(!0)},[]),ac((0,b.useMemo)(()=>({onDragStart(u){let{active:g}=u;o(t.onDragStart({active:g}))},onDragMove(u){let{active:g,over:h}=u;t.onDragMove&&o(t.onDragMove({active:g,over:h}))},onDragOver(u){let{active:g,over:h}=u;o(t.onDragOver({active:g,over:h}))},onDragEnd(u){let{active:g,over:h}=u;o(t.onDragEnd({active:g,over:h}))},onDragCancel(u){let{active:g,over:h}=u;o(t.onDragCancel({active:g,over:h}))}}),[o,t])),!s)return null;let m=b.default.createElement(b.default.Fragment,null,b.default.createElement(yp,{id:r,value:a.draggable}),b.default.createElement(vp,{id:l,announcement:i}));return n?(0,Xn.createPortal)(m,n):m}var ue;(function(e){e.DragStart="dragStart",e.DragMove="dragMove",e.DragEnd="dragEnd",e.DragCancel="dragCancel",e.DragOver="dragOver",e.RegisterDroppable="registerDroppable",e.SetDroppableDisabled="setDroppableDisabled",e.UnregisterDroppable="unregisterDroppable"})(ue||(ue={}));function Ki(){}function Xi(e,t){return(0,b.useMemo)(()=>({sensor:e,options:t??{}}),[e,t])}function zp(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return(0,b.useMemo)(()=>[...t].filter(r=>r!=null),[...t])}var xt=Object.freeze({x:0,y:0});function cv(e,t){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function uv(e,t){let n=io(e);if(!n)return"0 0";let r={x:(n.x-t.left)/t.width*100,y:(n.y-t.top)/t.height*100};return r.x+"% "+r.y+"%"}function mv(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return n-r}function fv(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return r-n}function pv(e){let{left:t,top:n,height:r,width:a}=e;return[{x:t,y:n},{x:t+a,y:n},{x:t,y:n+r},{x:t+a,y:n+r}]}function Rp(e,t){if(!e||e.length===0)return null;let[n]=e;return t?n[t]:n}function gv(e,t){let n=Math.max(t.top,e.top),r=Math.max(t.left,e.left),a=Math.min(t.left+t.width,e.left+e.width),o=Math.min(t.top+t.height,e.top+e.height),i=a-r,l=o-n;if(r<a&&n<o){let s=t.width*t.height,d=e.width*e.height,m=i*l,u=m/(s+d-m);return Number(u.toFixed(4))}return 0}var hv=e=>{let{collisionRect:t,droppableRects:n,droppableContainers:r}=e,a=[];for(let o of r){let{id:i}=o,l=n.get(i);if(l){let s=gv(l,t);s>0&&a.push({id:i,data:{droppableContainer:o,value:s}})}}return a.sort(fv)};function yv(e,t){let{top:n,left:r,bottom:a,right:o}=t;return n<=e.y&&e.y<=a&&r<=e.x&&e.x<=o}var Mp=e=>{let{droppableContainers:t,droppableRects:n,pointerCoordinates:r}=e;if(!r)return[];let a=[];for(let o of t){let{id:i}=o,l=n.get(i);if(l&&yv(r,l)){let d=pv(l).reduce((u,g)=>u+cv(r,g),0),m=Number((d/4).toFixed(4));a.push({id:i,data:{droppableContainer:o,value:m}})}}return a.sort(mv)};function vv(e,t,n){return{...e,scaleX:t&&n?t.width/n.width:1,scaleY:t&&n?t.height/n.height:1}}function Tp(e,t){return e&&t?{x:e.left-t.left,y:e.top-t.top}:xt}function bv(e){return function(n){for(var r=arguments.length,a=new Array(r>1?r-1:0),o=1;o<r;o++)a[o-1]=arguments[o];return a.reduce((i,l)=>({...i,top:i.top+e*l.y,bottom:i.bottom+e*l.y,left:i.left+e*l.x,right:i.right+e*l.x}),{...n})}}var xv=bv(1);function Ap(e){if(e.startsWith("matrix3d(")){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}else if(e.startsWith("matrix(")){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}function wv(e,t,n){let r=Ap(t);if(!r)return e;let{scaleX:a,scaleY:o,x:i,y:l}=r,s=e.left-i-(1-a)*parseFloat(n),d=e.top-l-(1-o)*parseFloat(n.slice(n.indexOf(" ")+1)),m=a?e.width/a:e.width,u=o?e.height/o:e.height;return{width:m,height:u,top:d,right:s+m,bottom:d+u,left:s}}var kv={ignoreTransform:!1};function nr(e,t){t===void 0&&(t=kv);let n=e.getBoundingClientRect();if(t.ignoreTransform){let{transform:d,transformOrigin:m}=Ee(e).getComputedStyle(e);d&&(n=wv(n,d,m))}let{top:r,left:a,width:o,height:i,bottom:l,right:s}=n;return{top:r,left:a,width:o,height:i,bottom:l,right:s}}function xp(e){return nr(e,{ignoreTransform:!0})}function Cv(e){let t=e.innerWidth,n=e.innerHeight;return{top:0,left:0,right:t,bottom:n,width:t,height:n}}function _v(e,t){return t===void 0&&(t=Ee(e).getComputedStyle(e)),t.position==="fixed"}function Sv(e,t){t===void 0&&(t=Ee(e).getComputedStyle(e));let n=/(auto|scroll|overlay)/;return["overflow","overflowX","overflowY"].some(a=>{let o=t[a];return typeof o=="string"?n.test(o):!1})}function Ji(e,t){let n=[];function r(a){if(t!=null&&n.length>=t||!a)return n;if(Zi(a)&&a.scrollingElement!=null&&!n.includes(a.scrollingElement))return n.push(a.scrollingElement),n;if(!qr(a)||Kd(a)||n.includes(a))return n;let o=Ee(e).getComputedStyle(a);return a!==e&&Sv(a,o)&&n.push(a),_v(a,o)?n:r(a.parentNode)}return e?r(e):n}function Up(e){let[t]=Ji(e,1);return t??null}function Yd(e){return!no||!e?null:Hn(e)?e:Hi(e)?Zi(e)||e===Zn(e).scrollingElement?window:qr(e)?e:null:null}function Op(e){return Hn(e)?e.scrollX:e.scrollLeft}function jp(e){return Hn(e)?e.scrollY:e.scrollTop}function ec(e){return{x:Op(e),y:jp(e)}}var he;(function(e){e[e.Forward=1]="Forward",e[e.Backward=-1]="Backward"})(he||(he={}));function Bp(e){return!no||!e?!1:e===document.scrollingElement}function Fp(e){let t={x:0,y:0},n=Bp(e)?{height:window.innerHeight,width:window.innerWidth}:{height:e.clientHeight,width:e.clientWidth},r={x:e.scrollWidth-n.width,y:e.scrollHeight-n.height},a=e.scrollTop<=t.y,o=e.scrollLeft<=t.x,i=e.scrollTop>=r.y,l=e.scrollLeft>=r.x;return{isTop:a,isLeft:o,isBottom:i,isRight:l,maxScroll:r,minScroll:t}}var Iv={x:.2,y:.2};function Dv(e,t,n,r,a){let{top:o,left:i,right:l,bottom:s}=n;r===void 0&&(r=10),a===void 0&&(a=Iv);let{isTop:d,isBottom:m,isLeft:u,isRight:g}=Fp(e),h={x:0,y:0},x={x:0,y:0},v={height:t.height*a.y,width:t.width*a.x};return!d&&o<=t.top+v.height?(h.y=he.Backward,x.y=r*Math.abs((t.top+v.height-o)/v.height)):!m&&s>=t.bottom-v.height&&(h.y=he.Forward,x.y=r*Math.abs((t.bottom-v.height-s)/v.height)),!g&&l>=t.right-v.width?(h.x=he.Forward,x.x=r*Math.abs((t.right-v.width-l)/v.width)):!u&&i<=t.left+v.width&&(h.x=he.Backward,x.x=r*Math.abs((t.left+v.width-i)/v.width)),{direction:h,speed:x}}function Lv(e){if(e===document.scrollingElement){let{innerWidth:o,innerHeight:i}=window;return{top:0,left:0,right:o,bottom:i,width:o,height:i}}let{top:t,left:n,right:r,bottom:a}=e.getBoundingClientRect();return{top:t,left:n,right:r,bottom:a,width:e.clientWidth,height:e.clientHeight}}function qp(e){return e.reduce((t,n)=>Kn(t,ec(n)),xt)}function Ev(e){return e.reduce((t,n)=>t+Op(n),0)}function Pv(e){return e.reduce((t,n)=>t+jp(n),0)}function Gp(e,t){if(t===void 0&&(t=nr),!e)return;let{top:n,left:r,bottom:a,right:o}=t(e);Up(e)&&(a<=0||o<=0||n>=window.innerHeight||r>=window.innerWidth)&&e.scrollIntoView({block:"center",inline:"center"})}var Nv=[["x",["left","right"],Ev],["y",["top","bottom"],Pv]],so=class{constructor(t,n){this.rect=void 0,this.width=void 0,this.height=void 0,this.top=void 0,this.bottom=void 0,this.right=void 0,this.left=void 0;let r=Ji(n),a=qp(r);this.rect={...t},this.width=t.width,this.height=t.height;for(let[o,i,l]of Nv)for(let s of i)Object.defineProperty(this,s,{get:()=>{let d=l(r),m=a[o]-d;return this.rect[s]+m},enumerable:!0});Object.defineProperty(this,"rect",{enumerable:!1})}},Jn=class{constructor(t){this.target=void 0,this.listeners=[],this.removeAll=()=>{this.listeners.forEach(n=>{var r;return(r=this.target)==null?void 0:r.removeEventListener(...n)})},this.target=t}add(t,n,r){var a;(a=this.target)==null||a.addEventListener(t,n,r),this.listeners.push([t,n,r])}};function zv(e){let{EventTarget:t}=Ee(e);return e instanceof t?e:Zn(e)}function Xd(e,t){let n=Math.abs(e.x),r=Math.abs(e.y);return typeof t=="number"?Math.sqrt(n**2+r**2)>t:"x"in t&&"y"in t?n>t.x&&r>t.y:"x"in t?n>t.x:"y"in t?r>t.y:!1}var ct;(function(e){e.Click="click",e.DragStart="dragstart",e.Keydown="keydown",e.ContextMenu="contextmenu",e.Resize="resize",e.SelectionChange="selectionchange",e.VisibilityChange="visibilitychange"})(ct||(ct={}));function wp(e){e.preventDefault()}function Rv(e){e.stopPropagation()}var O;(function(e){e.Space="Space",e.Down="ArrowDown",e.Right="ArrowRight",e.Left="ArrowLeft",e.Up="ArrowUp",e.Esc="Escape",e.Enter="Enter",e.Tab="Tab"})(O||(O={}));var Vp={start:[O.Space,O.Enter],cancel:[O.Esc],end:[O.Space,O.Enter,O.Tab]},Mv=(e,t)=>{let{currentCoordinates:n}=t;switch(e.code){case O.Right:return{...n,x:n.x+25};case O.Left:return{...n,x:n.x-25};case O.Down:return{...n,y:n.y+25};case O.Up:return{...n,y:n.y-25}}},Hr=class{constructor(t){this.props=void 0,this.autoScrollEnabled=!1,this.referenceCoordinates=void 0,this.listeners=void 0,this.windowListeners=void 0,this.props=t;let{event:{target:n}}=t;this.props=t,this.listeners=new Jn(Zn(n)),this.windowListeners=new Jn(Ee(n)),this.handleKeyDown=this.handleKeyDown.bind(this),this.handleCancel=this.handleCancel.bind(this),this.attach()}attach(){this.handleStart(),this.windowListeners.add(ct.Resize,this.handleCancel),this.windowListeners.add(ct.VisibilityChange,this.handleCancel),setTimeout(()=>this.listeners.add(ct.Keydown,this.handleKeyDown))}handleStart(){let{activeNode:t,onStart:n}=this.props,r=t.node.current;r&&Gp(r),n(xt)}handleKeyDown(t){if(Wr(t)){let{active:n,context:r,options:a}=this.props,{keyboardCodes:o=Vp,coordinateGetter:i=Mv,scrollBehavior:l="smooth"}=a,{code:s}=t;if(o.end.includes(s)){this.handleEnd(t);return}if(o.cancel.includes(s)){this.handleCancel(t);return}let{collisionRect:d}=r.current,m=d?{x:d.left,y:d.top}:xt;this.referenceCoordinates||(this.referenceCoordinates=m);let u=i(t,{active:n,context:r.current,currentCoordinates:m});if(u){let g=$r(u,m),h={x:0,y:0},{scrollableAncestors:x}=r.current;for(let v of x){let I=t.code,{isTop:f,isRight:c,isLeft:p,isBottom:y,maxScroll:w,minScroll:C}=Fp(v),k=Lv(v),_={x:Math.min(I===O.Right?k.right-k.width/2:k.right,Math.max(I===O.Right?k.left:k.left+k.width/2,u.x)),y:Math.min(I===O.Down?k.bottom-k.height/2:k.bottom,Math.max(I===O.Down?k.top:k.top+k.height/2,u.y))},N=I===O.Right&&!c||I===O.Left&&!p,L=I===O.Down&&!y||I===O.Up&&!f;if(N&&_.x!==u.x){let E=v.scrollLeft+g.x,j=I===O.Right&&E<=w.x||I===O.Left&&E>=C.x;if(j&&!g.y){v.scrollTo({left:E,behavior:l});return}j?h.x=v.scrollLeft-E:h.x=I===O.Right?v.scrollLeft-w.x:v.scrollLeft-C.x,h.x&&v.scrollBy({left:-h.x,behavior:l});break}else if(L&&_.y!==u.y){let E=v.scrollTop+g.y,j=I===O.Down&&E<=w.y||I===O.Up&&E>=C.y;if(j&&!g.x){v.scrollTo({top:E,behavior:l});return}j?h.y=v.scrollTop-E:h.y=I===O.Down?v.scrollTop-w.y:v.scrollTop-C.y,h.y&&v.scrollBy({top:-h.y,behavior:l});break}}this.handleMove(t,Kn($r(u,this.referenceCoordinates),h))}}}handleMove(t,n){let{onMove:r}=this.props;t.preventDefault(),r(n)}handleEnd(t){let{onEnd:n}=this.props;t.preventDefault(),this.detach(),n()}handleCancel(t){let{onCancel:n}=this.props;t.preventDefault(),this.detach(),n()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll()}};Hr.activators=[{eventName:"onKeyDown",handler:(e,t,n)=>{let{keyboardCodes:r=Vp,onActivation:a}=t,{active:o}=n,{code:i}=e.nativeEvent;if(r.start.includes(i)){let l=o.activatorNode.current;return l&&e.target!==l?!1:(e.preventDefault(),a?.({event:e.nativeEvent}),!0)}return!1}}];function kp(e){return!!(e&&"distance"in e)}function Cp(e){return!!(e&&"delay"in e)}var co=class{constructor(t,n,r){var a;r===void 0&&(r=zv(t.event.target)),this.props=void 0,this.events=void 0,this.autoScrollEnabled=!0,this.document=void 0,this.activated=!1,this.initialCoordinates=void 0,this.timeoutId=null,this.listeners=void 0,this.documentListeners=void 0,this.windowListeners=void 0,this.props=t,this.events=n;let{event:o}=t,{target:i}=o;this.props=t,this.events=n,this.document=Zn(i),this.documentListeners=new Jn(this.document),this.listeners=new Jn(r),this.windowListeners=new Jn(Ee(i)),this.initialCoordinates=(a=io(o))!=null?a:xt,this.handleStart=this.handleStart.bind(this),this.handleMove=this.handleMove.bind(this),this.handleEnd=this.handleEnd.bind(this),this.handleCancel=this.handleCancel.bind(this),this.handleKeydown=this.handleKeydown.bind(this),this.removeTextSelection=this.removeTextSelection.bind(this),this.attach()}attach(){let{events:t,props:{options:{activationConstraint:n,bypassActivationConstraint:r}}}=this;if(this.listeners.add(t.move.name,this.handleMove,{passive:!1}),this.listeners.add(t.end.name,this.handleEnd),t.cancel&&this.listeners.add(t.cancel.name,this.handleCancel),this.windowListeners.add(ct.Resize,this.handleCancel),this.windowListeners.add(ct.DragStart,wp),this.windowListeners.add(ct.VisibilityChange,this.handleCancel),this.windowListeners.add(ct.ContextMenu,wp),this.documentListeners.add(ct.Keydown,this.handleKeydown),n){if(r!=null&&r({event:this.props.event,activeNode:this.props.activeNode,options:this.props.options}))return this.handleStart();if(Cp(n)){this.timeoutId=setTimeout(this.handleStart,n.delay),this.handlePending(n);return}if(kp(n)){this.handlePending(n);return}}this.handleStart()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll(),setTimeout(this.documentListeners.removeAll,50),this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null)}handlePending(t,n){let{active:r,onPending:a}=this.props;a(r,t,this.initialCoordinates,n)}handleStart(){let{initialCoordinates:t}=this,{onStart:n}=this.props;t&&(this.activated=!0,this.documentListeners.add(ct.Click,Rv,{capture:!0}),this.removeTextSelection(),this.documentListeners.add(ct.SelectionChange,this.removeTextSelection),n(t))}handleMove(t){var n;let{activated:r,initialCoordinates:a,props:o}=this,{onMove:i,options:{activationConstraint:l}}=o;if(!a)return;let s=(n=io(t))!=null?n:xt,d=$r(a,s);if(!r&&l){if(kp(l)){if(l.tolerance!=null&&Xd(d,l.tolerance))return this.handleCancel();if(Xd(d,l.distance))return this.handleStart()}if(Cp(l)&&Xd(d,l.tolerance))return this.handleCancel();this.handlePending(l,d);return}t.cancelable&&t.preventDefault(),i(s)}handleEnd(){let{onAbort:t,onEnd:n}=this.props;this.detach(),this.activated||t(this.props.active),n()}handleCancel(){let{onAbort:t,onCancel:n}=this.props;this.detach(),this.activated||t(this.props.active),n()}handleKeydown(t){t.code===O.Esc&&this.handleCancel()}removeTextSelection(){var t;(t=this.document.getSelection())==null||t.removeAllRanges()}},Tv={cancel:{name:"pointercancel"},move:{name:"pointermove"},end:{name:"pointerup"}},tr=class extends co{constructor(t){let{event:n}=t,r=Zn(n.target);super(t,Tv,r)}};tr.activators=[{eventName:"onPointerDown",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return!n.isPrimary||n.button!==0?!1:(r?.({event:n}),!0)}}];var Av={move:{name:"mousemove"},end:{name:"mouseup"}},tc;(function(e){e[e.RightClick=2]="RightClick"})(tc||(tc={}));var nc=class extends co{constructor(t){super(t,Av,Zn(t.event.target))}};nc.activators=[{eventName:"onMouseDown",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return n.button===tc.RightClick?!1:(r?.({event:n}),!0)}}];var Jd={cancel:{name:"touchcancel"},move:{name:"touchmove"},end:{name:"touchend"}},Zr=class extends co{constructor(t){super(t,Jd)}static setup(){return window.addEventListener(Jd.move.name,t,{capture:!1,passive:!1}),function(){window.removeEventListener(Jd.move.name,t)};function t(){}}};Zr.activators=[{eventName:"onTouchStart",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t,{touches:a}=n;return a.length>1?!1:(r?.({event:n}),!0)}}];var lo;(function(e){e[e.Pointer=0]="Pointer",e[e.DraggableRect=1]="DraggableRect"})(lo||(lo={}));var Yi;(function(e){e[e.TreeOrder=0]="TreeOrder",e[e.ReversedTreeOrder=1]="ReversedTreeOrder"})(Yi||(Yi={}));function Uv(e){let{acceleration:t,activator:n=lo.Pointer,canScroll:r,draggingRect:a,enabled:o,interval:i=5,order:l=Yi.TreeOrder,pointerCoordinates:s,scrollableAncestors:d,scrollableAncestorRects:m,delta:u,threshold:g}=e,h=jv({delta:u,disabled:!o}),[x,v]=pp(),I=(0,b.useRef)({x:0,y:0}),f=(0,b.useRef)({x:0,y:0}),c=(0,b.useMemo)(()=>{switch(n){case lo.Pointer:return s?{top:s.y,bottom:s.y,left:s.x,right:s.x}:null;case lo.DraggableRect:return a}},[n,a,s]),p=(0,b.useRef)(null),y=(0,b.useCallback)(()=>{let C=p.current;if(!C)return;let k=I.current.x*f.current.x,_=I.current.y*f.current.y;C.scrollBy(k,_)},[]),w=(0,b.useMemo)(()=>l===Yi.TreeOrder?[...d].reverse():d,[l,d]);(0,b.useEffect)(()=>{if(!o||!d.length||!c){v();return}for(let C of w){if(r?.(C)===!1)continue;let k=d.indexOf(C),_=m[k];if(!_)continue;let{direction:N,speed:L}=Dv(C,_,c,t,g);for(let E of["x","y"])h[E][N[E]]||(L[E]=0,N[E]=0);if(L.x>0||L.y>0){v(),p.current=C,x(y,i),I.current=L,f.current=N;return}}I.current={x:0,y:0},f.current={x:0,y:0},v()},[t,y,r,v,o,i,JSON.stringify(c),JSON.stringify(h),x,d,w,m,JSON.stringify(g)])}var Ov={x:{[he.Backward]:!1,[he.Forward]:!1},y:{[he.Backward]:!1,[he.Forward]:!1}};function jv(e){let{delta:t,disabled:n}=e,r=oo(t);return Vr(a=>{if(n||!r||!a)return Ov;let o={x:Math.sign(t.x-r.x),y:Math.sign(t.y-r.y)};return{x:{[he.Backward]:a.x[he.Backward]||o.x===-1,[he.Forward]:a.x[he.Forward]||o.x===1},y:{[he.Backward]:a.y[he.Backward]||o.y===-1,[he.Forward]:a.y[he.Forward]||o.y===1}}},[n,t,r])}function Bv(e,t){let n=t!=null?e.get(t):void 0,r=n?n.node.current:null;return Vr(a=>{var o;return t==null?null:(o=r??a)!=null?o:null},[r,t])}function Fv(e,t){return(0,b.useMemo)(()=>e.reduce((n,r)=>{let{sensor:a}=r,o=a.activators.map(i=>({eventName:i.eventName,handler:t(i.handler,r)}));return[...n,...o]},[]),[e,t])}var uo;(function(e){e[e.Always=0]="Always",e[e.BeforeDragging=1]="BeforeDragging",e[e.WhileDragging=2]="WhileDragging"})(uo||(uo={}));var rc;(function(e){e.Optimized="optimized"})(rc||(rc={}));var _p=new Map;function qv(e,t){let{dragging:n,dependencies:r,config:a}=t,[o,i]=(0,b.useState)(null),{frequency:l,measure:s,strategy:d}=a,m=(0,b.useRef)(e),u=I(),g=Gr(u),h=(0,b.useCallback)(function(f){f===void 0&&(f=[]),!g.current&&i(c=>c===null?f:c.concat(f.filter(p=>!c.includes(p))))},[g]),x=(0,b.useRef)(null),v=Vr(f=>{if(u&&!n)return _p;if(!f||f===_p||m.current!==e||o!=null){let c=new Map;for(let p of e){if(!p)continue;if(o&&o.length>0&&!o.includes(p.id)&&p.rect.current){c.set(p.id,p.rect.current);continue}let y=p.node.current,w=y?new so(s(y),y):null;p.rect.current=w,w&&c.set(p.id,w)}return c}return f},[e,o,n,u,s]);return(0,b.useEffect)(()=>{m.current=e},[e]),(0,b.useEffect)(()=>{u||h()},[n,u]),(0,b.useEffect)(()=>{o&&o.length>0&&i(null)},[JSON.stringify(o)]),(0,b.useEffect)(()=>{u||typeof l!="number"||x.current!==null||(x.current=setTimeout(()=>{h(),x.current=null},l))},[l,u,h,...r]),{droppableRects:v,measureDroppableContainers:h,measuringScheduled:o!=null};function I(){switch(d){case uo.Always:return!1;case uo.BeforeDragging:return n;default:return!n}}}function oc(e,t){return Vr(n=>e?n||(typeof t=="function"?t(e):e):null,[t,e])}function Gv(e,t){return oc(e,t)}function Vv(e){let{callback:t,disabled:n}=e,r=ro(t),a=(0,b.useMemo)(()=>{if(n||typeof window>"u"||typeof window.MutationObserver>"u")return;let{MutationObserver:o}=window;return new o(r)},[r,n]);return(0,b.useEffect)(()=>()=>a?.disconnect(),[a]),a}function el(e){let{callback:t,disabled:n}=e,r=ro(t),a=(0,b.useMemo)(()=>{if(n||typeof window>"u"||typeof window.ResizeObserver>"u")return;let{ResizeObserver:o}=window;return new o(r)},[n]);return(0,b.useEffect)(()=>()=>a?.disconnect(),[a]),a}function $v(e){return new so(nr(e),e)}function Sp(e,t,n){t===void 0&&(t=$v);let[r,a]=(0,b.useState)(null);function o(){a(s=>{if(!e)return null;if(e.isConnected===!1){var d;return(d=s??n)!=null?d:null}let m=t(e);return JSON.stringify(s)===JSON.stringify(m)?s:m})}let i=Vv({callback(s){if(e)for(let d of s){let{type:m,target:u}=d;if(m==="childList"&&u instanceof HTMLElement&&u.contains(e)){o();break}}}}),l=el({callback:o});return Xe(()=>{o(),e?(l?.observe(e),i?.observe(document.body,{childList:!0,subtree:!0})):(l?.disconnect(),i?.disconnect())},[e]),r}function Wv(e){let t=oc(e);return Tp(e,t)}var Ip=[];function Hv(e){let t=(0,b.useRef)(e),n=Vr(r=>e?r&&r!==Ip&&e&&t.current&&e.parentNode===t.current.parentNode?r:Ji(e):Ip,[e]);return(0,b.useEffect)(()=>{t.current=e},[e]),n}function Zv(e){let[t,n]=(0,b.useState)(null),r=(0,b.useRef)(e),a=(0,b.useCallback)(o=>{let i=Yd(o.target);i&&n(l=>l?(l.set(i,ec(i)),new Map(l)):null)},[]);return(0,b.useEffect)(()=>{let o=r.current;if(e!==o){i(o);let l=e.map(s=>{let d=Yd(s);return d?(d.addEventListener("scroll",a,{passive:!0}),[d,ec(d)]):null}).filter(s=>s!=null);n(l.length?new Map(l):null),r.current=e}return()=>{i(e),i(o)};function i(l){l.forEach(s=>{let d=Yd(s);d?.removeEventListener("scroll",a)})}},[a,e]),(0,b.useMemo)(()=>e.length?t?Array.from(t.values()).reduce((o,i)=>Kn(o,i),xt):qp(e):xt,[e,t])}function Dp(e,t){t===void 0&&(t=[]);let n=(0,b.useRef)(null);return(0,b.useEffect)(()=>{n.current=null},t),(0,b.useEffect)(()=>{let r=e!==xt;r&&!n.current&&(n.current=e),!r&&n.current&&(n.current=null)},[e]),n.current?$r(e,n.current):xt}function Qv(e){(0,b.useEffect)(()=>{if(!no)return;let t=e.map(n=>{let{sensor:r}=n;return r.setup==null?void 0:r.setup()});return()=>{for(let n of t)n?.()}},e.map(t=>{let{sensor:n}=t;return n}))}function Kv(e,t){return(0,b.useMemo)(()=>e.reduce((n,r)=>{let{eventName:a,handler:o}=r;return n[a]=i=>{o(i,t)},n},{}),[e,t])}function $p(e){return(0,b.useMemo)(()=>e?Cv(e):null,[e])}var Lp=[];function Yv(e,t){t===void 0&&(t=nr);let[n]=e,r=$p(n?Ee(n):null),[a,o]=(0,b.useState)(Lp);function i(){o(()=>e.length?e.map(s=>Bp(s)?r:new so(t(s),s)):Lp)}let l=el({callback:i});return Xe(()=>{l?.disconnect(),i(),e.forEach(s=>l?.observe(s))},[e]),a}function Wp(e){if(!e)return null;if(e.children.length>1)return e;let t=e.children[0];return qr(t)?t:e}function Xv(e){let{measure:t}=e,[n,r]=(0,b.useState)(null),a=(0,b.useCallback)(d=>{for(let{target:m}of d)if(qr(m)){r(u=>{let g=t(m);return u?{...u,width:g.width,height:g.height}:g});break}},[t]),o=el({callback:a}),i=(0,b.useCallback)(d=>{let m=Wp(d);o?.disconnect(),m&&o?.observe(m),r(m?t(m):null)},[t,o]),[l,s]=ao(i);return(0,b.useMemo)(()=>({nodeRef:l,rect:n,setRef:s}),[n,l,s])}var Jv=[{sensor:tr,options:{}},{sensor:Hr,options:{}}],e1={current:{}},Qi={draggable:{measure:xp},droppable:{measure:xp,strategy:uo.WhileDragging,frequency:rc.Optimized},dragOverlay:{measure:nr}},er=class extends Map{get(t){var n;return t!=null&&(n=super.get(t))!=null?n:void 0}toArray(){return Array.from(this.values())}getEnabled(){return this.toArray().filter(t=>{let{disabled:n}=t;return!n})}getNodeFor(t){var n,r;return(n=(r=this.get(t))==null?void 0:r.node.current)!=null?n:void 0}},t1={activatorEvent:null,active:null,activeNode:null,activeNodeRect:null,collisions:null,containerNodeRect:null,draggableNodes:new Map,droppableRects:new Map,droppableContainers:new er,over:null,dragOverlay:{nodeRef:{current:null},rect:null,setRef:Ki},scrollableAncestors:[],scrollableAncestorRects:[],measuringConfiguration:Qi,measureDroppableContainers:Ki,windowRect:null,measuringScheduled:!1},Hp={activatorEvent:null,activators:[],active:null,activeNodeRect:null,ariaDescribedById:{draggable:""},dispatch:Ki,draggableNodes:new Map,over:null,measureDroppableContainers:Ki},mo=(0,b.createContext)(Hp),Zp=(0,b.createContext)(t1);function n1(){return{draggable:{active:null,initialCoordinates:{x:0,y:0},nodes:new Map,translate:{x:0,y:0}},droppable:{containers:new er}}}function r1(e,t){switch(t.type){case ue.DragStart:return{...e,draggable:{...e.draggable,initialCoordinates:t.initialCoordinates,active:t.active}};case ue.DragMove:return e.draggable.active==null?e:{...e,draggable:{...e.draggable,translate:{x:t.coordinates.x-e.draggable.initialCoordinates.x,y:t.coordinates.y-e.draggable.initialCoordinates.y}}};case ue.DragEnd:case ue.DragCancel:return{...e,draggable:{...e.draggable,active:null,initialCoordinates:{x:0,y:0},translate:{x:0,y:0}}};case ue.RegisterDroppable:{let{element:n}=t,{id:r}=n,a=new er(e.droppable.containers);return a.set(r,n),{...e,droppable:{...e.droppable,containers:a}}}case ue.SetDroppableDisabled:{let{id:n,key:r,disabled:a}=t,o=e.droppable.containers.get(n);if(!o||r!==o.key)return e;let i=new er(e.droppable.containers);return i.set(n,{...o,disabled:a}),{...e,droppable:{...e.droppable,containers:i}}}case ue.UnregisterDroppable:{let{id:n,key:r}=t,a=e.droppable.containers.get(n);if(!a||r!==a.key)return e;let o=new er(e.droppable.containers);return o.delete(n),{...e,droppable:{...e.droppable,containers:o}}}default:return e}}function a1(e){let{disabled:t}=e,{active:n,activatorEvent:r,draggableNodes:a}=(0,b.useContext)(mo),o=oo(r),i=oo(n?.id);return(0,b.useEffect)(()=>{if(!t&&!r&&o&&i!=null){if(!Wr(o)||document.activeElement===o.target)return;let l=a.get(i);if(!l)return;let{activatorNode:s,node:d}=l;if(!s.current&&!d.current)return;requestAnimationFrame(()=>{for(let m of[s.current,d.current]){if(!m)continue;let u=hp(m);if(u){u.focus();break}}})}},[r,t,a,i,o]),null}function Qp(e,t){let{transform:n,...r}=t;return e!=null&&e.length?e.reduce((a,o)=>o({transform:a,...r}),n):n}function o1(e){return(0,b.useMemo)(()=>({draggable:{...Qi.draggable,...e?.draggable},droppable:{...Qi.droppable,...e?.droppable},dragOverlay:{...Qi.dragOverlay,...e?.dragOverlay}}),[e?.draggable,e?.droppable,e?.dragOverlay])}function i1(e){let{activeNode:t,measure:n,initialRect:r,config:a=!0}=e,o=(0,b.useRef)(!1),{x:i,y:l}=typeof a=="boolean"?{x:a,y:a}:a;Xe(()=>{if(!i&&!l||!t){o.current=!1;return}if(o.current||!r)return;let d=t?.node.current;if(!d||d.isConnected===!1)return;let m=n(d),u=Tp(m,r);if(i||(u.x=0),l||(u.y=0),o.current=!0,Math.abs(u.x)>0||Math.abs(u.y)>0){let g=Up(d);g&&g.scrollBy({top:u.y,left:u.x})}},[t,i,l,r,n])}var tl=(0,b.createContext)({...xt,scaleX:1,scaleY:1}),Ln;(function(e){e[e.Uninitialized=0]="Uninitialized",e[e.Initializing=1]="Initializing",e[e.Initialized=2]="Initialized"})(Ln||(Ln={}));var Kp=(0,b.memo)(function(t){var n,r,a,o;let{id:i,accessibility:l,autoScroll:s=!0,children:d,sensors:m=Jv,collisionDetection:u=hv,measuring:g,modifiers:h,...x}=t,v=(0,b.useReducer)(r1,void 0,n1),[I,f]=v,[c,p]=iv(),[y,w]=(0,b.useState)(Ln.Uninitialized),C=y===Ln.Initialized,{draggable:{active:k,nodes:_,translate:N},droppable:{containers:L}}=I,E=k!=null?_.get(k):null,j=(0,b.useRef)({initial:null,translated:null}),F=(0,b.useMemo)(()=>{var Ce;return k!=null?{id:k,data:(Ce=E?.data)!=null?Ce:e1,rect:j}:null},[k,E]),ke=(0,b.useRef)(null),[Pe,Ct]=(0,b.useState)(null),[me,_t]=(0,b.useState)(null),Te=Gr(x,Object.values(x)),z=Qn("DndDescribedBy",i),G=(0,b.useMemo)(()=>L.getEnabled(),[L]),fe=o1(g),{droppableRects:At,measureDroppableContainers:Nn,measuringScheduled:aa}=qv(G,{dragging:C,dependencies:[N.x,N.y],config:fe.droppable}),tt=Bv(_,k),ko=(0,b.useMemo)(()=>me?io(me):null,[me]),en=Rh(),Ut=Gv(tt,fe.draggable.measure);i1({activeNode:k!=null?_.get(k):null,config:en.layoutShiftCompensation,initialRect:Ut,measure:fe.draggable.measure});let q=Sp(tt,fe.draggable.measure,Ut),oa=Sp(tt?tt.parentElement:null),St=(0,b.useRef)({activatorEvent:null,active:null,activeNode:tt,collisionRect:null,collisions:null,droppableRects:At,draggableNodes:_,draggingNode:null,draggingNodeRect:null,droppableContainers:L,over:null,scrollableAncestors:[],scrollAdjustedTranslate:null}),ir=L.getNodeFor((n=St.current.over)==null?void 0:n.id),Ot=Xv({measure:fe.dragOverlay.measure}),lr=(r=Ot.nodeRef.current)!=null?r:tt,sr=C?(a=Ot.rect)!=null?a:q:null,Cc=!!(Ot.nodeRef.current&&Ot.rect),_c=Wv(Cc?null:q),Il=$p(lr?Ee(lr):null),tn=Hv(C?ir??tt:null),Co=Yv(tn),_o=Qp(h,{transform:{x:N.x-_c.x,y:N.y-_c.y,scaleX:1,scaleY:1},activatorEvent:me,active:F,activeNodeRect:q,containerNodeRect:oa,draggingNodeRect:sr,over:St.current.over,overlayNodeRect:Ot.rect,scrollableAncestors:tn,scrollableAncestorRects:Co,windowRect:Il}),Sc=ko?Kn(ko,N):null,Ic=Zv(tn),Ih=Dp(Ic),Dh=Dp(Ic,[q]),dr=Kn(_o,Ih),cr=sr?xv(sr,_o):null,ia=F&&cr?u({active:F,collisionRect:cr,droppableRects:At,droppableContainers:G,pointerCoordinates:Sc}):null,Dc=Rp(ia,"id"),[nn,Lc]=(0,b.useState)(null),Lh=Cc?_o:Kn(_o,Dh),Eh=vv(Lh,(o=nn?.rect)!=null?o:null,q),Dl=(0,b.useRef)(null),Ec=(0,b.useCallback)((Ce,qe)=>{let{sensor:Ge,options:rn}=qe;if(ke.current==null)return;let nt=_.get(ke.current);if(!nt)return;let Ve=Ce.nativeEvent,It=new Ge({active:ke.current,activeNode:nt,event:Ve,options:rn,context:St,onAbort(ve){if(!_.get(ve))return;let{onDragAbort:Dt}=Te.current,jt={id:ve};Dt?.(jt),c({type:"onDragAbort",event:jt})},onPending(ve,an,Dt,jt){if(!_.get(ve))return;let{onDragPending:sa}=Te.current,on={id:ve,constraint:an,initialCoordinates:Dt,offset:jt};sa?.(on),c({type:"onDragPending",event:on})},onStart(ve){let an=ke.current;if(an==null)return;let Dt=_.get(an);if(!Dt)return;let{onDragStart:jt}=Te.current,la={activatorEvent:Ve,active:{id:an,data:Dt.data,rect:j}};(0,Xn.unstable_batchedUpdates)(()=>{jt?.(la),w(Ln.Initializing),f({type:ue.DragStart,initialCoordinates:ve,active:an}),c({type:"onDragStart",event:la}),Ct(Dl.current),_t(Ve)})},onMove(ve){f({type:ue.DragMove,coordinates:ve})},onEnd:ur(ue.DragEnd),onCancel:ur(ue.DragCancel)});Dl.current=It;function ur(ve){return async function(){let{active:Dt,collisions:jt,over:la,scrollAdjustedTranslate:sa}=St.current,on=null;if(Dt&&sa){let{cancelDrop:da}=Te.current;on={activatorEvent:Ve,active:Dt,collisions:jt,delta:sa,over:la},ve===ue.DragEnd&&typeof da=="function"&&await Promise.resolve(da(on))&&(ve=ue.DragCancel)}ke.current=null,(0,Xn.unstable_batchedUpdates)(()=>{f({type:ve}),w(Ln.Uninitialized),Lc(null),Ct(null),_t(null),Dl.current=null;let da=ve===ue.DragEnd?"onDragEnd":"onDragCancel";if(on){let Ll=Te.current[da];Ll?.(on),c({type:da,event:on})}})}}},[_]),Ph=(0,b.useCallback)((Ce,qe)=>(Ge,rn)=>{let nt=Ge.nativeEvent,Ve=_.get(rn);if(ke.current!==null||!Ve||nt.dndKit||nt.defaultPrevented)return;let It={active:Ve};Ce(Ge,qe.options,It)===!0&&(nt.dndKit={capturedBy:qe.sensor},ke.current=rn,Ec(Ge,qe))},[_,Ec]),Pc=Fv(m,Ph);Qv(m),Xe(()=>{q&&y===Ln.Initializing&&w(Ln.Initialized)},[q,y]),(0,b.useEffect)(()=>{let{onDragMove:Ce}=Te.current,{active:qe,activatorEvent:Ge,collisions:rn,over:nt}=St.current;if(!qe||!Ge)return;let Ve={active:qe,activatorEvent:Ge,collisions:rn,delta:{x:dr.x,y:dr.y},over:nt};(0,Xn.unstable_batchedUpdates)(()=>{Ce?.(Ve),c({type:"onDragMove",event:Ve})})},[dr.x,dr.y]),(0,b.useEffect)(()=>{let{active:Ce,activatorEvent:qe,collisions:Ge,droppableContainers:rn,scrollAdjustedTranslate:nt}=St.current;if(!Ce||ke.current==null||!qe||!nt)return;let{onDragOver:Ve}=Te.current,It=rn.get(Dc),ur=It&&It.rect.current?{id:It.id,rect:It.rect.current,data:It.data,disabled:It.disabled}:null,ve={active:Ce,activatorEvent:qe,collisions:Ge,delta:{x:nt.x,y:nt.y},over:ur};(0,Xn.unstable_batchedUpdates)(()=>{Lc(ur),Ve?.(ve),c({type:"onDragOver",event:ve})})},[Dc]),Xe(()=>{St.current={activatorEvent:me,active:F,activeNode:tt,collisionRect:cr,collisions:ia,droppableRects:At,draggableNodes:_,draggingNode:lr,draggingNodeRect:sr,droppableContainers:L,over:nn,scrollableAncestors:tn,scrollAdjustedTranslate:dr},j.current={initial:sr,translated:cr}},[F,tt,ia,cr,_,lr,sr,At,L,nn,tn,dr]),Uv({...en,delta:N,draggingRect:cr,pointerCoordinates:Sc,scrollableAncestors:tn,scrollableAncestorRects:Co});let Nh=(0,b.useMemo)(()=>({active:F,activeNode:tt,activeNodeRect:q,activatorEvent:me,collisions:ia,containerNodeRect:oa,dragOverlay:Ot,draggableNodes:_,droppableContainers:L,droppableRects:At,over:nn,measureDroppableContainers:Nn,scrollableAncestors:tn,scrollableAncestorRects:Co,measuringConfiguration:fe,measuringScheduled:aa,windowRect:Il}),[F,tt,q,me,ia,oa,Ot,_,L,At,nn,Nn,tn,Co,fe,aa,Il]),zh=(0,b.useMemo)(()=>({activatorEvent:me,activators:Pc,active:F,activeNodeRect:q,ariaDescribedById:{draggable:z},dispatch:f,draggableNodes:_,over:nn,measureDroppableContainers:Nn}),[me,Pc,F,q,f,z,_,nn,Nn]);return b.default.createElement(Np.Provider,{value:p},b.default.createElement(mo.Provider,{value:zh},b.default.createElement(Zp.Provider,{value:Nh},b.default.createElement(tl.Provider,{value:Eh},d)),b.default.createElement(a1,{disabled:l?.restoreFocus===!1})),b.default.createElement(dv,{...l,hiddenTextDescribedById:z}));function Rh(){let Ce=Pe?.autoScrollEnabled===!1,qe=typeof s=="object"?s.enabled===!1:s===!1,Ge=C&&!Ce&&!qe;return typeof s=="object"?{...s,enabled:Ge}:{enabled:Ge}}}),l1=(0,b.createContext)(null),Ep="button",s1="Draggable";function Yp(e){let{id:t,data:n,disabled:r=!1,attributes:a}=e,o=Qn(s1),{activators:i,activatorEvent:l,active:s,activeNodeRect:d,ariaDescribedById:m,draggableNodes:u,over:g}=(0,b.useContext)(mo),{role:h=Ep,roleDescription:x="draggable",tabIndex:v=0}=a??{},I=s?.id===t,f=(0,b.useContext)(I?tl:l1),[c,p]=ao(),[y,w]=ao(),C=Kv(i,t),k=Gr(n);Xe(()=>(u.set(t,{id:t,key:o,node:c,activatorNode:y,data:k}),()=>{let N=u.get(t);N&&N.key===o&&u.delete(t)}),[u,t]);let _=(0,b.useMemo)(()=>({role:h,tabIndex:v,"aria-disabled":r,"aria-pressed":I&&h===Ep?!0:void 0,"aria-roledescription":x,"aria-describedby":m.draggable}),[r,h,v,I,x,m.draggable]);return{active:s,activatorEvent:l,activeNodeRect:d,attributes:_,isDragging:I,listeners:r?void 0:C,node:c,over:g,setNodeRef:p,setActivatorNodeRef:w,transform:f}}function rr(){return(0,b.useContext)(Zp)}var d1="Droppable",c1={timeout:25};function fo(e){let{data:t,disabled:n=!1,id:r,resizeObserverConfig:a}=e,o=Qn(d1),{active:i,dispatch:l,over:s,measureDroppableContainers:d}=(0,b.useContext)(mo),m=(0,b.useRef)({disabled:n}),u=(0,b.useRef)(!1),g=(0,b.useRef)(null),h=(0,b.useRef)(null),{disabled:x,updateMeasurementsFor:v,timeout:I}={...c1,...a},f=Gr(v??r),c=(0,b.useCallback)(()=>{if(!u.current){u.current=!0;return}h.current!=null&&clearTimeout(h.current),h.current=setTimeout(()=>{d(Array.isArray(f.current)?f.current:[f.current]),h.current=null},I)},[I]),p=el({callback:c,disabled:x||!i}),y=(0,b.useCallback)((_,N)=>{p&&(N&&(p.unobserve(N),u.current=!1),_&&p.observe(_))},[p]),[w,C]=ao(y),k=Gr(t);return(0,b.useEffect)(()=>{!p||!w.current||(p.disconnect(),u.current=!1,p.observe(w.current))},[w,p]),(0,b.useEffect)(()=>(l({type:ue.RegisterDroppable,element:{id:r,key:o,disabled:n,node:w,rect:g,data:k}}),()=>l({type:ue.UnregisterDroppable,key:o,id:r})),[r]),(0,b.useEffect)(()=>{n!==m.current.disabled&&(l({type:ue.SetDroppableDisabled,id:r,key:o,disabled:n}),m.current.disabled=n)},[r,o,n,l]),{active:i,rect:g,isOver:s?.id===r,node:w,over:s,setNodeRef:C}}function u1(e){let{animation:t,children:n}=e,[r,a]=(0,b.useState)(null),[o,i]=(0,b.useState)(null),l=oo(n);return!n&&!r&&l&&a(l),Xe(()=>{if(!o)return;let s=r?.key,d=r?.props.id;if(s==null||d==null){a(null);return}Promise.resolve(t(d,o)).then(()=>{a(null)})},[t,r,o]),b.default.createElement(b.default.Fragment,null,n,r?(0,b.cloneElement)(r,{ref:i}):null)}var m1={x:0,y:0,scaleX:1,scaleY:1};function f1(e){let{children:t}=e;return b.default.createElement(mo.Provider,{value:Hp},b.default.createElement(tl.Provider,{value:m1},t))}var p1={position:"fixed",touchAction:"none"},g1=e=>Wr(e)?"transform 250ms ease":void 0,h1=(0,b.forwardRef)((e,t)=>{let{as:n,activatorEvent:r,adjustScale:a,children:o,className:i,rect:l,style:s,transform:d,transition:m=g1}=e;if(!l)return null;let u=a?d:{...d,scaleX:1,scaleY:1},g={...p1,width:l.width,height:l.height,top:l.top,left:l.left,transform:Ye.Transform.toString(u),transformOrigin:a&&r?uv(r,l):void 0,transition:typeof m=="function"?m(r):m,...s};return b.default.createElement(n,{className:i,style:g,ref:t},o)}),y1=e=>t=>{let{active:n,dragOverlay:r}=t,a={},{styles:o,className:i}=e;if(o!=null&&o.active)for(let[l,s]of Object.entries(o.active))s!==void 0&&(a[l]=n.node.style.getPropertyValue(l),n.node.style.setProperty(l,s));if(o!=null&&o.dragOverlay)for(let[l,s]of Object.entries(o.dragOverlay))s!==void 0&&r.node.style.setProperty(l,s);return i!=null&&i.active&&n.node.classList.add(i.active),i!=null&&i.dragOverlay&&r.node.classList.add(i.dragOverlay),function(){for(let[s,d]of Object.entries(a))n.node.style.setProperty(s,d);i!=null&&i.active&&n.node.classList.remove(i.active)}},v1=e=>{let{transform:{initial:t,final:n}}=e;return[{transform:Ye.Transform.toString(t)},{transform:Ye.Transform.toString(n)}]},b1={duration:250,easing:"ease",keyframes:v1,sideEffects:y1({styles:{active:{opacity:"0"}}})};function x1(e){let{config:t,draggableNodes:n,droppableContainers:r,measuringConfiguration:a}=e;return ro((o,i)=>{if(t===null)return;let l=n.get(o);if(!l)return;let s=l.node.current;if(!s)return;let d=Wp(i);if(!d)return;let{transform:m}=Ee(i).getComputedStyle(i),u=Ap(m);if(!u)return;let g=typeof t=="function"?t:w1(t);return Gp(s,a.draggable.measure),g({active:{id:o,data:l.data,node:s,rect:a.draggable.measure(s)},draggableNodes:n,dragOverlay:{node:i,rect:a.dragOverlay.measure(d)},droppableContainers:r,measuringConfiguration:a,transform:u})})}function w1(e){let{duration:t,easing:n,sideEffects:r,keyframes:a}={...b1,...e};return o=>{let{active:i,dragOverlay:l,transform:s,...d}=o;if(!t)return;let m={x:l.rect.left-i.rect.left,y:l.rect.top-i.rect.top},u={scaleX:s.scaleX!==1?i.rect.width*s.scaleX/l.rect.width:1,scaleY:s.scaleY!==1?i.rect.height*s.scaleY/l.rect.height:1},g={x:s.x-m.x,y:s.y-m.y,...u},h=a({...d,active:i,dragOverlay:l,transform:{initial:s,final:g}}),[x]=h,v=h[h.length-1];if(JSON.stringify(x)===JSON.stringify(v))return;let I=r?.({active:i,dragOverlay:l,...d}),f=l.node.animate(h,{duration:t,easing:n,fill:"forwards"});return new Promise(c=>{f.onfinish=()=>{I?.(),c()}})}}var Pp=0;function k1(e){return(0,b.useMemo)(()=>{if(e!=null)return Pp++,Pp},[e])}var Xp=b.default.memo(e=>{let{adjustScale:t=!1,children:n,dropAnimation:r,style:a,transition:o,modifiers:i,wrapperElement:l="div",className:s,zIndex:d=999}=e,{activatorEvent:m,active:u,activeNodeRect:g,containerNodeRect:h,draggableNodes:x,droppableContainers:v,dragOverlay:I,over:f,measuringConfiguration:c,scrollableAncestors:p,scrollableAncestorRects:y,windowRect:w}=rr(),C=(0,b.useContext)(tl),k=k1(u?.id),_=Qp(i,{activatorEvent:m,active:u,activeNodeRect:g,containerNodeRect:h,draggingNodeRect:I.rect,over:f,overlayNodeRect:I.rect,scrollableAncestors:p,scrollableAncestorRects:y,transform:C,windowRect:w}),N=oc(g),L=x1({config:r,draggableNodes:x,droppableContainers:v,measuringConfiguration:c}),E=N?I.setRef:void 0;return b.default.createElement(f1,null,b.default.createElement(u1,{animation:L},u&&k?b.default.createElement(h1,{key:k,id:u.id,ref:E,as:l,activatorEvent:m,adjustScale:t,className:s,transition:o,rect:N,style:{zIndex:d,...a},transform:_},n):null))});var Jp=e=>{let t=Mp(e);if(t.length<2)return t;let n=a=>{let o=e.droppableRects.get(a);return o?o.width*o.height:1/0},r=a=>e.droppableRects.get(a)?.top??-1/0;return[...t].sort((a,o)=>{let i=n(a.id),l=n(o.id);return Math.abs(i-l)>Math.max(i,l)*.01?i-l:r(o.id)-r(a.id)})};var eg=P(te(),1);function tg(){let{active:e,measureDroppableContainers:t}=rr(),n=e!=null;return(0,eg.useEffect)(()=>{if(!n)return;let r=0,a=()=>{r||(r=requestAnimationFrame(()=>{r=0,t([])}))};return window.addEventListener("scroll",a,{capture:!0,passive:!0}),()=>{window.removeEventListener("scroll",a,{capture:!0}),r&&cancelAnimationFrame(r)}},[n,t]),null}var C1={delay:250,tolerance:8},_1={distance:4},S1="button, input, select, textarea, a",[ng]=tr.activators,[rg]=Zr.activators,ic=class extends tr{static activators=[{eventName:ng.eventName,handler:(...t)=>{let[n]=t;return n.nativeEvent.pointerType==="touch"?!1:ng.handler(...t)}}]},lc=class extends Zr{static activators=[{eventName:rg.eventName,handler:(...t)=>{let n=t[0].nativeEvent.target;return n instanceof Element&&n.closest(S1)?!1:rg.handler(...t)}}]};function ag(){return zp(Xi(ic,{activationConstraint:_1}),Xi(lc,{activationConstraint:C1}),Xi(Hr))}var ae=P(te());function al(e,t,n){let r=e.slice();return r.splice(n<0?r.length+n:n,0,r.splice(t,1)[0]),r}function I1(e,t){return e.reduce((n,r,a)=>{let o=t.get(r);return o&&(n[a]=o),n},Array(e.length))}function nl(e){return e!==null&&e>=0}function D1(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function L1(e){return typeof e=="boolean"?{draggable:e,droppable:e}:e}var po=e=>{let{rects:t,activeIndex:n,overIndex:r,index:a}=e,o=al(t,r,n),i=t[a],l=o[a];return!l||!i?null:{x:l.left-i.left,y:l.top-i.top,scaleX:l.width/i.width,scaleY:l.height/i.height}};var rl={scaleX:1,scaleY:1},og=e=>{var t;let{activeIndex:n,activeNodeRect:r,index:a,rects:o,overIndex:i}=e,l=(t=o[n])!=null?t:r;if(!l)return null;if(a===n){let d=o[i];return d?{x:0,y:n<i?d.top+d.height-(l.top+l.height):d.top-l.top,...rl}:null}let s=E1(o,a,n);return a>n&&a<=i?{x:0,y:-l.height-s,...rl}:a<n&&a>=i?{x:0,y:l.height+s,...rl}:{x:0,y:0,...rl}};function E1(e,t,n){let r=e[t],a=e[t-1],o=e[t+1];return r?n<t?a?r.top-(a.top+a.height):o?o.top-(r.top+r.height):0:o?o.top-(r.top+r.height):a?r.top-(a.top+a.height):0:0}var ig="Sortable",lg=ae.default.createContext({activeIndex:-1,containerId:ig,disableTransforms:!1,items:[],overIndex:-1,useDragOverlay:!1,sortedRects:[],strategy:po,disabled:{draggable:!1,droppable:!1}});function sg(e){let{children:t,id:n,items:r,strategy:a=po,disabled:o=!1}=e,{active:i,dragOverlay:l,droppableRects:s,over:d,measureDroppableContainers:m}=rr(),u=Qn(ig,n),g=l.rect!==null,h=(0,ae.useMemo)(()=>r.map(C=>typeof C=="object"&&"id"in C?C.id:C),[r]),x=i!=null,v=i?h.indexOf(i.id):-1,I=d?h.indexOf(d.id):-1,f=(0,ae.useRef)(h),c=!D1(h,f.current),p=I!==-1&&v===-1||c,y=L1(o);Xe(()=>{c&&x&&m(h)},[c,h,x,m]),(0,ae.useEffect)(()=>{f.current=h},[h]);let w=(0,ae.useMemo)(()=>({activeIndex:v,containerId:u,disabled:y,disableTransforms:p,items:h,overIndex:I,useDragOverlay:g,sortedRects:I1(h,s),strategy:a}),[v,u,y.draggable,y.droppable,p,h,I,s,g,a]);return ae.default.createElement(lg.Provider,{value:w},t)}var P1=e=>{let{id:t,items:n,activeIndex:r,overIndex:a}=e;return al(n,r,a).indexOf(t)},N1=e=>{let{containerId:t,isSorting:n,wasDragging:r,index:a,items:o,newIndex:i,previousItems:l,previousContainerId:s,transition:d}=e;return!d||!r||l!==o&&a===i?!1:n?!0:i!==a&&t===s},z1={duration:200,easing:"ease"},dg="transform",R1=Ye.Transition.toString({property:dg,duration:0,easing:"linear"}),M1={roleDescription:"sortable"};function T1(e){let{disabled:t,index:n,node:r,rect:a}=e,[o,i]=(0,ae.useState)(null),l=(0,ae.useRef)(n);return Xe(()=>{if(!t&&n!==l.current&&r.current){let s=a.current;if(s){let d=nr(r.current,{ignoreTransform:!0}),m={x:s.left-d.left,y:s.top-d.top,scaleX:s.width/d.width,scaleY:s.height/d.height};(m.x||m.y)&&i(m)}}n!==l.current&&(l.current=n)},[t,n,r,a]),(0,ae.useEffect)(()=>{o&&i(null)},[o]),o}function ol(e){let{animateLayoutChanges:t=N1,attributes:n,disabled:r,data:a,getNewIndex:o=P1,id:i,strategy:l,resizeObserverConfig:s,transition:d=z1}=e,{items:m,containerId:u,activeIndex:g,disabled:h,disableTransforms:x,sortedRects:v,overIndex:I,useDragOverlay:f,strategy:c}=(0,ae.useContext)(lg),p=A1(r,h),y=m.indexOf(i),w=(0,ae.useMemo)(()=>({sortable:{containerId:u,index:y,items:m},...a}),[u,a,y,m]),C=(0,ae.useMemo)(()=>m.slice(m.indexOf(i)),[m,i]),{rect:k,node:_,isOver:N,setNodeRef:L}=fo({id:i,data:w,disabled:p.droppable,resizeObserverConfig:{updateMeasurementsFor:C,...s}}),{active:E,activatorEvent:j,activeNodeRect:F,attributes:ke,setNodeRef:Pe,listeners:Ct,isDragging:me,over:_t,setActivatorNodeRef:Te,transform:z}=Yp({id:i,data:w,attributes:{...M1,...n},disabled:p.draggable}),G=fp(L,Pe),fe=!!E,At=fe&&!x&&nl(g)&&nl(I),Nn=!f&&me,aa=Nn&&At?z:null,ko=At?aa??(l??c)({rects:v,activeNodeRect:F,activeIndex:g,overIndex:I,index:y}):null,en=nl(g)&&nl(I)?o({id:i,items:m,activeIndex:g,overIndex:I}):y,Ut=E?.id,q=(0,ae.useRef)({activeId:Ut,items:m,newIndex:en,containerId:u}),oa=m!==q.current.items,St=t({active:E,containerId:u,isDragging:me,isSorting:fe,id:i,index:y,items:m,newIndex:q.current.newIndex,previousItems:q.current.items,previousContainerId:q.current.containerId,transition:d,wasDragging:q.current.activeId!=null}),ir=T1({disabled:!St,index:y,node:_,rect:k});return(0,ae.useEffect)(()=>{fe&&q.current.newIndex!==en&&(q.current.newIndex=en),u!==q.current.containerId&&(q.current.containerId=u),m!==q.current.items&&(q.current.items=m)},[fe,en,u,m]),(0,ae.useEffect)(()=>{if(Ut===q.current.activeId)return;if(Ut&&!q.current.activeId){q.current.activeId=Ut;return}let lr=setTimeout(()=>{q.current.activeId=Ut},50);return()=>clearTimeout(lr)},[Ut]),{active:E,activeIndex:g,attributes:ke,data:w,rect:k,index:y,newIndex:en,items:m,isOver:N,isSorting:fe,isDragging:me,listeners:Ct,node:_,overIndex:I,over:_t,setNodeRef:G,setActivatorNodeRef:Te,setDroppableNodeRef:L,setDraggableNodeRef:Pe,transform:ir??ko,transition:Ot()};function Ot(){if(ir||oa&&q.current.newIndex===y)return R1;if(!(Nn&&!Wr(j)||!d)&&(fe||St))return Ye.Transition.toString({...d,property:dg})}}function A1(e,t){var n,r;return typeof e=="boolean"?{draggable:e,droppable:!1}:{draggable:(n=e?.draggable)!=null?n:t.draggable,droppable:(r=e?.droppable)!=null?r:t.droppable}}var Dx=[O.Down,O.Right,O.Up,O.Left];var il=["comandante","comandanteParceiro","mainDeck","sideboard","maybeboard"];function Qr(e){return e==="comandante"||e==="comandanteParceiro"}function ar(e){return new Set(["Plains","Island","Swamp","Mountain","Forest","Wastes"]).has(e.trim())}function Fe(e,t){return t==="pt"?e.pageNamePt??e.name:e.name}var Kr=["Creature","Planeswalker","Instant","Sorcery","Artifact","Enchantment","Battle","Land","Other"],U1=["W","U","B","R","G"],O1={W:"White",U:"Blue",B:"Black",R:"Red",G:"Green"},mg={Creature:"Criatura",Planeswalker:"Planeswalker",Instant:"M\xE1gica Instant\xE2nea",Sorcery:"Feiti\xE7o",Artifact:"Artefato",Enchantment:"Encantamento",Battle:"Batalha",Land:"Terreno",Other:"Outro"},sl={Creature:"Criaturas",Planeswalker:"Planeswalkers",Instant:"M\xE1gicas Instant\xE2neas",Sorcery:"Feiti\xE7os",Artifact:"Artefatos",Enchantment:"Encantamentos",Battle:"Batalhas",Land:"Terrenos",Other:"Outros"},dl={Colorless:"Incolor",White:"Branco",Blue:"Azul",Black:"Preto",Red:"Vermelho",Green:"Verde",Multicolor:"Multicolor"};function or(e){if(!e)return"Other";for(let t of Kr)if(e.includes(t))return t;return"Other"}function cg(e){if(!e||e.length===0)return"0-colorless";if(e.length>1)return"9-multi";let t=U1.indexOf(e[0]);return`1-${t===-1?9:t}`}function cl(e){return!e||e.length===0?"Colorless":e.length>1?"Multicolor":O1[e[0]]??"Colorless"}function fg(e){return or(e.enrichment?.typeLine)}function Yt(e,t){return t==="color"?cl(e.enrichment?.colorIdentity):t==="cmc"?e.enrichment?.cmc!==void 0?String(e.enrichment.cmc):"?":fg(e)}function ug(e){return e.enrichment?.cmc??0}function j1(e,t){return cg(e.enrichment?.colorIdentity).localeCompare(cg(t.enrichment?.colorIdentity))}function pg(e,t,n){let r=n==="pt"?"pt-BR":void 0;return Fe(e,n).localeCompare(Fe(t,n),r)}function B1(e,t){return e.pageLowestPrice===void 0&&t.pageLowestPrice===void 0?0:e.pageLowestPrice===void 0?1:t.pageLowestPrice===void 0?-1:t.pageLowestPrice-e.pageLowestPrice}function F1(e,t){switch(e){case"name":return(n,r)=>pg(n,r,t);case"color":return j1;case"price":return B1;case"cmc":return(n,r)=>ug(n)-ug(r)}}function sc(e,t,n,r,a){let o=d=>d.customOrder?.axis===t&&d.customOrder?.groupKey===n,i=e.filter(o).sort((d,m)=>d.customOrder.rank-m.customOrder.rank),l=F1(r,a),s=e.filter(d=>!o(d)).sort((d,m)=>l(d,m)||pg(d,m,"en"));return[...i,...s]}function q1(e,t,n){let r=new Map;for(let o of e){let i=fg(o),l=r.get(i)??[];l.push(o),r.set(i,l)}let a=[];for(let o of Kr){let i=r.get(o);!i||i.length===0||a.push({type:o,cards:sc(i,"type",o,t,n)})}return a}var G1=["Colorless","White","Blue","Black","Red","Green","Multicolor"];function V1(e,t,n){let r=new Map;for(let o of e){let i=cl(o.enrichment?.colorIdentity),l=r.get(i)??[];l.push(o),r.set(i,l)}let a=[];for(let o of G1){let i=r.get(o);!i||i.length===0||a.push({type:o,cards:sc(i,"color",o,t,n)})}return a}var ll="unknown";function $1(e,t,n){let r=new Map;for(let l of e){let s=l.enrichment?.cmc??ll,d=r.get(s)??[];d.push(l),r.set(s,d)}let a=[...r.keys()].filter(l=>typeof l=="number").sort((l,s)=>l-s),o=r.has(ll)?[...a,ll]:a,i=[];for(let l of o){let s=r.get(l);if(!s||s.length===0)continue;let d=l===ll?"?":String(l);i.push({type:d,cards:sc(s,"cmc",d,t,n)})}return i}function go(e,t="type",n="cmc",r="en"){return t==="color"?V1(e,n,r):t==="cmc"?$1(e,n,r):q1(e,n,r)}function dc(e){let t={comandante:[],comandanteParceiro:[],mainDeck:[],sideboard:[],maybeboard:[]};for(let n of e)t[n.zone].push(n);return t}var W1=new Set(il);function H1(e){return typeof e=="string"&&W1.has(e)}function Z1(e){let t=e.over?.id;return H1(t)?t:void 0}function gg(e,t,n,r,a,o=!1){let i=e.active.id,l=Z1(e);if(l)return{kind:"move",cardId:i,toZone:l};let s=e.over?.id;if(s===void 0)return{kind:"noop"};let d=t.find(c=>c.id===i),m=t.find(c=>c.id===s);if(!d||!m||d.id===m.id)return{kind:"noop"};if(d.zone!==m.zone){let c=Q1(d,m,t,n,r,a,o);return{kind:"move",cardId:i,toZone:m.zone,...c&&{place:c}}}let u=Yt(d,n),g=Yt(m,n);if(u!==g)return{kind:"noop"};let h=t.filter(c=>c.zone===d.zone),x=go(h,n,r,a).find(c=>c.type===u);if(!x)return{kind:"noop"};let v=x.cards.map(c=>c.id),I=v.indexOf(d.id),f=v.indexOf(m.id);return I===-1||f===-1?{kind:"noop"}:{kind:"reorder",groupingAxis:n,groupKey:u,orderedCardIds:al(v,I,f)}}function hg(e,t,n,r=!1){if(!e||!t||e.id===t.id)return{kind:"none"};if(e.zone!==t.zone)return!yg(t.zone)&&Yt(e,n)===Yt(t,n)?{kind:"move",toZone:t.zone,gap:{cardId:t.id,after:r}}:{kind:"move",toZone:t.zone};let a=Yt(t,n);return Yt(e,n)!==a?{kind:"blocked",zone:t.zone,groupKey:a}:{kind:"none"}}function yg(e){return e==="comandante"||e==="comandanteParceiro"}function Q1(e,t,n,r,a,o,i){if(yg(t.zone))return;let l=Yt(t,r);if(Yt(e,r)!==l)return;let s=go(n.filter(u=>u.zone===t.zone),r,a,o).find(u=>u.type===l);if(!s)return;let d=s.cards.map(u=>u.id),m=d.indexOf(t.id);if(m!==-1)return d.splice(m+(i?1:0),0,e.id),{groupingAxis:r,groupKey:l,orderedCardIds:d}}function ho(e,t,n){return!e||!t?!1:n?e.left+e.width/2>t.left+t.width/2:e.top+e.height/2>t.top+t.height/2}var K1=500,Y1=new Set(["mainDeck","comandanteParceiro","sideboard"]);function cc(e){return Y1.has(e.zone)&&!ar(e.name)}function vg(e,t=K1){let n=0,r=[];for(let o of e)if(cc(o)){if(o.pageLowestPrice===void 0){r.push(o);continue}n+=o.pageLowestPrice*o.quantity}let a=n>t;return{cap:t,total:n,isOverCap:a,overAmount:a?n-t:0,isComplete:r.length===0,cardsMissingPrice:r}}var X1=new Set(["comandante","comandanteParceiro","mainDeck","sideboard"]);function bg(e){let t=0,n=[];for(let r of e)if(X1.has(r.zone)){if(r.pageLowestPrice===void 0){n.push(r);continue}t+=r.pageLowestPrice*r.quantity}return{total:t,isComplete:n.length===0,cardsMissingPrice:n}}var J1=new Set(["mainDeck","comandanteParceiro"]);function eb(e){return J1.has(e.zone)}function xg(e,t=99){let n=0;for(let a of e)eb(a)&&(n+=a.quantity);let r=n>t;return{cap:t,total:n,isOverCap:r,overAmount:r?n-t:0}}var tb=new Set(["comandante","comandanteParceiro","mainDeck"]);function wg(e){let t=0;for(let n of e)tb.has(n.zone)&&(t+=n.quantity);return t}var kg={asOf:"2026-07-27",source:"https://www.duelcommander.org/banlist/",bannedAsCompanion:["Lutri, the Spellchaser"],bannedAsCommander:["Ajani, Nacatl Pariah // Ajani, Nacatl Avenger","Arahbo, Roar of the World","Derevi, Empyrial Tactician","Dihada, Binder of Wills","Edgar Markov","Edric, Spymaster of Trest","Eris, Roar of the Storm","Ezio Auditore da Firenze","Geist of Saint Traft","Hogaak, Arisen Necropolis","Inalla, Archmage Ritualist","Krark, the Thumbless","Lumra, Bellow of the Woods","Minsc & Boo, Timeless Heroes","Old Stickfingers","Oloro, Ageless Ascetic","Omnath, Locus of Creation","Prime Speaker Vannifar","Raffine, Scheming Seer","Rograkh, Son of Rohgahh","Shorikai, Genesis Engine","Spider-Man 2099","Tamiyo, Inquisitive Student","The Fantasticar","Urza, Lord High Artificer","Vial Smasher the Fierce","Yuriko, the Tiger's Shadow"],bannedInDeck:["Ancestral Recall","Ancient Tomb","Back to Basics","Balance","Bazaar of Baghdad","Black Lotus","Blood Moon","Capture of Jingzhou","Cavern of Souls","Channel","Chrome Mox","Comet, Stellar Pup","Dark Ritual","Deadly Rollick","Deflecting Swat","Dig Through Time","Emrakul, the Aeons Torn","Entomb","Fastbond","Field of the Dead","Fierce Guardianship","Flawless Maneuver","Food Chain","Force of Will","Gaea's Cradle","Genesis Storm","Gifts Ungiven","Grim Monolith","Hermit Druid","Humility","Imperial Seal","Invert Polarity","Jeweled Lotus","Karakas","Library of Alexandria","Lion's Eye Diamond","Lotus Petal","Maddening Hex","Mana Crypt","Mana Drain","Mana Vault","Mishra's Workshop","Mox Amber","Mox Diamond","Mox Emerald","Mox Jet","Mox Opal","Mox Pearl","Mox Ruby","Mox Sapphire","Mystical Tutor","Nadu, Winged Wisdom","Natural Order","Oath of Druids","Price of Progress","Protean Hulk","Ragavan, Nimble Pilferer","Rain of Filth","Reanimate","Scapeshift","Sensei's Divining Top","Serra's Sanctum","Sol Ring","Strip Mine","Temporal Manipulation","Thassa's Oracle","The One Ring","The Tabernacle at Pendrell Vale","Time Vault","Time Walk","Time Warp","Timetwister","Tinker","Tolarian Academy","Treasure Cruise","Underworld Breach","Uro, Titan of Nature's Wrath","Vampiric Tutor","Wasteland","White Plume Adventurer"],bannedForOffensiveContent:["Cleanse","Crusade","Imprison","Invoke Prejudice","Jihad","Pradesh Gypsies","Stone-Throwing Devils"]};var rb=new RegExp("[\u0300-\u036F]","g");function uc(e){let n=e.normalize("NFD").replace(rb,"").replace(/\s+/g," ").trim();return(n.split(/\s*\/\/\s*/)[0]??n).trim()}var Yr=kg;function mc(e){return new Set(e.map(t=>uc(t).toLowerCase()))}var ab=mc(Yr.bannedAsCompanion),ob=mc(Yr.bannedAsCommander),ib=mc([...Yr.bannedInDeck,...Yr.bannedForOffensiveContent]),Cg=Yr.asOf,Vx=Yr.source;function _g(e){let t=uc(e).toLowerCase();return ab.has(t)?"banned-as-companion":ib.has(t)?"banned-in-deck":ob.has(t)?"banned-as-commander":"unrestricted"}var lb=new Set(["comandante","comandanteParceiro"]),sb=new Set(["legal","restricted"]);function db(e,t){let n=e.enrichment,r=n.legalities?.[t];return r===void 0?t==="commander"?!n.legalInCommander:!1:!sb.has(r)}function cb(e,t){let n=new Set,r=!1;for(let a of e){if(a.enrichmentStatus==="pending"||a.enrichmentStatus==="unavailable"){r=!0;continue}a.enrichment&&db(a,t)&&n.add(a.id)}return{status:r?"unknown":"ok",illegalCardIds:n}}function ub(e){let t=new Set;for(let n of e){let r=_g(n.name),a=lb.has(n.zone);(r==="banned-in-deck"||r==="banned-as-companion"||r==="banned-as-commander"&&a)&&t.add(n.id)}return{status:"ok",illegalCardIds:t}}function Sg(e,t){switch(t.legality.kind){case"scryfall":return cb(e,t.legality.key);case"duel500-banlist":return ub(e);case"none":return{status:"unchecked",illegalCardIds:new Set}}}function Ig(e,t){return{...t.budgetCap!==void 0?{budget:vg(e,t.budgetCap)}:{value:bg(e)},...t.cardCountCap!==void 0?{cardCount:xg(e,t.cardCountCap)}:{deckCards:wg(e)},legality:Sg(e,t)}}var Bg=P(te(),1);var Ug=P(te(),1);var yo=P(te(),1),Xx=(0,yo.createContext)(!0);var mb=new Set,fb=(0,yo.createContext)(mb);function ul(e){return(0,yo.useContext)(fb).has(e)}function Xr(e){let t=e.pageImageUrl??e.enrichment?.imageUrl,n=!t&&(e.enrichmentStatus==="unavailable"||e.enrichmentStatus==="not-found");return{imageUrl:t,unresolved:n}}var Pg=P(te(),1),Jr=P(M(),1),xb="https://www.ligamagic.com.br/arquivos/img/mtg/symb";function vo({symbols:e,symbolGroups:t}){let n=t??(e?[e]:[]);return n.length===0?null:(0,Jr.jsx)("span",{className:"lmde-mana-cost",children:n.map((r,a)=>(0,Jr.jsxs)(Pg.Fragment,{children:[a>0&&(0,Jr.jsx)("span",{className:"lmde-mana-cost__divider",children:"//"}),r.map((o,i)=>(0,Jr.jsx)("img",{className:"lmde-mana-cost__icon",src:`${xb}/${encodeURIComponent(o)}.svg`,alt:o},`${o}-${i}`))]},a))})}var fc=P(te(),1),pc=P(M(),1);function wb(e){return e===void 0?"\u2014":`R$${e.toFixed(2).replace(".",",")}`}function fl({card:e,name:t,overBudget:n,className:r,as:a="span",title:o,onPriceChange:i}){let[l,s]=(0,fc.useState)(!1),[d,m]=(0,fc.useState)(""),u=e.pageLowestPrice===void 0,g=`${r}${u?" lmde-card__price--unknown":""}${n?" lmde-card__price--over-budget":""}`;function h(){i&&(m(e.pageLowestPrice!==void 0?String(e.pageLowestPrice):""),s(!0))}function x(){let f=Number.parseFloat(d.replace(",","."));!Number.isNaN(f)&&f>=0&&i?.(e.id,f),s(!1)}function v(f){f.key==="Enter"?x():f.key==="Escape"&&s(!1)}return l?(0,pc.jsx)("input",{type:"number",min:0,step:"0.01",className:"lmde-price-input",value:d,autoFocus:!0,onClick:f=>f.stopPropagation(),onPointerDown:f=>f.stopPropagation(),onChange:f=>m(f.target.value),onBlur:x,onKeyDown:v,"aria-label":`editar pre\xE7o de ${t}`}):(0,pc.jsx)(a,{className:g,title:o,onClick:f=>{f.stopPropagation(),h()},onPointerDown:f=>f.stopPropagation(),children:wb(e.pageLowestPrice)})}var ea=P(te(),1),gc=P(M(),1),pl=1,gl=99;function hl({card:e,name:t,onQuantityChange:n}){let[r,a]=(0,ea.useState)(String(e.quantity));(0,ea.useEffect)(()=>a(String(e.quantity)),[e.quantity]);let o=(0,ea.useRef)(!1);function i(){if(o.current){o.current=!1,a(String(e.quantity));return}let s=Number.parseInt(r,10);if(Number.isNaN(s)){a(String(e.quantity));return}let d=Math.min(gl,Math.max(pl,s));a(String(d)),d!==e.quantity&&n?.(e.id,d)}function l(s){s.stopPropagation()}return n?(0,gc.jsx)("input",{type:"text",inputMode:"numeric",className:"lmde-qty",value:r,size:2,maxLength:2,title:`Quantidade entre ${pl} e ${gl}`,"aria-label":`quantidade de ${t}`,onPointerDown:l,onClick:l,onChange:s=>a(s.target.value.replace(/\D/g,"")),onBlur:i,onKeyDown:s=>{s.stopPropagation(),s.key==="Enter"?s.currentTarget.blur():s.key==="Escape"&&(o.current=!0,s.currentTarget.blur())}}):(0,gc.jsx)("span",{className:"lmde-qty lmde-qty--static","aria-label":`quantidade de ${t}`,children:e.quantity})}var wt=P(te(),1);function Ng(e){return`https://www.ligamagic.com.br/?view=cards/card&card=${encodeURIComponent(e.name).replace(/%20/g,"+")}`}function zg(e){return`https://scryfall.com/search?q=${encodeURIComponent(`!"${e.name}"`)}`}function kb(e){navigator.clipboard?.writeText(e)}function Cb(e){window.open(e,"_blank","noopener,noreferrer")}function Rg(e,t){let{nameLanguage:n="en",onMove:r,onRemove:a,onQuantityChange:o,copyText:i=kb,openPage:l=Cb}=t,s=Fe(e,n);return{quantity:o!==void 0&&!Qr(e.zone)?[{label:"Aumentar quantidade",run:()=>o(e.id,e.quantity+1),disabled:e.quantity>=gl},{label:"Diminuir quantidade",run:()=>o(e.id,e.quantity-1),disabled:e.quantity<=pl}]:[],move:il.filter(m=>m!==e.zone).map(m=>({label:`Mover para ${Xt[m]}`,run:()=>r(e.id,m)})),links:[{label:"Copiar nome",run:()=>i(s)},{label:"Ver na LigaMagic",run:()=>l(Ng(e))},{label:"Ver no Scryfall",run:()=>l(zg(e))}],remove:[{label:"Excluir",run:()=>a(e.id),danger:!0}]}}var Mt=P(M(),1),yl=8;function vl({name:e,className:t,onOpen:n}){return(0,Mt.jsx)("button",{type:"button",className:t,"aria-label":`A\xE7\xF5es para ${e}`,"aria-haspopup":"menu",title:"A\xE7\xF5es da carta",onPointerDown:r=>r.stopPropagation(),onClick:r=>{r.stopPropagation();let a=r.currentTarget.getBoundingClientRect();n(a.left,a.bottom+4)},children:"\u22EE"})}var _b="button, input, select, textarea, a, label";function bl(e){let t=e.target;if(!(t instanceof Element))return!1;let n=t.closest(_b);return n===null||!e.currentTarget.contains(n)}function xl(e){if(e.clientX!==0||e.clientY!==0)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+16,y:t.top+t.height/2}}function Mg({card:e,x:t,y:n,nameLanguage:r="en",onMove:a,onRemove:o,onQuantityChange:i,copyText:l,openPage:s,onClose:d}){let m=(0,wt.useRef)(null),[u,g]=(0,wt.useState)({left:t,top:n});(0,wt.useLayoutEffect)(()=>{let c=m.current;if(!c)return;let p=c.getBoundingClientRect(),y=window.innerWidth-p.width-yl,w=window.innerHeight-p.height-yl;g({left:Math.max(yl,Math.min(t,y)),top:Math.max(yl,Math.min(n,w))})},[t,n]),(0,wt.useEffect)(()=>{m.current?.querySelector("[role='menuitem']:not(:disabled)")?.focus()},[]),(0,wt.useEffect)(()=>{function c(p){let y=m.current;y&&p.composedPath().includes(y)||d()}return window.addEventListener("pointerdown",c,!0),window.addEventListener("scroll",d,!0),window.addEventListener("resize",d),window.addEventListener("blur",d),()=>{window.removeEventListener("pointerdown",c,!0),window.removeEventListener("scroll",d,!0),window.removeEventListener("resize",d),window.removeEventListener("blur",d)}},[d]);function h(c){let p=Array.from(m.current?.querySelectorAll("[role='menuitem']:not(:disabled)")??[]),y=p.indexOf(c.target);c.key==="Escape"||c.key==="Tab"?(c.preventDefault(),d()):c.key==="ArrowDown"?(c.preventDefault(),p[(y+1)%p.length]?.focus()):c.key==="ArrowUp"?(c.preventDefault(),p[(y-1+p.length)%p.length]?.focus()):c.key==="Home"?(c.preventDefault(),p[0]?.focus()):c.key==="End"&&(c.preventDefault(),p[p.length-1]?.focus())}let x=Fe(e,r),v=Rg(e,{nameLanguage:r,onMove:a,onRemove:o,onQuantityChange:i,copyText:l,openPage:s}),I=[v.quantity,v.move,v.links,v.remove].filter(c=>c.length>0);function f(c){c.run(),d()}return(0,Mt.jsxs)("div",{ref:m,className:"lmde-context-menu",role:"menu","aria-label":`A\xE7\xF5es para ${x}`,style:{left:u.left,top:u.top},onKeyDown:h,onContextMenu:c=>c.preventDefault(),children:[(0,Mt.jsx)("div",{className:"lmde-context-menu__title","aria-hidden":"true",children:x}),I.map((c,p)=>(0,Mt.jsxs)(wt.Fragment,{children:[p>0&&(0,Mt.jsx)(Ib,{}),c.map(y=>(0,Mt.jsx)(Sb,{danger:y.danger,disabled:y.disabled,onClick:()=>f(y),children:y.label},y.label))]},p))]})}function Sb({children:e,onClick:t,disabled:n,danger:r}){return(0,Mt.jsx)("button",{type:"button",role:"menuitem",className:`lmde-context-menu__item${r?" lmde-context-menu__item--danger":""}`,disabled:n,onClick:t,children:e})}function Ib(){return(0,Mt.jsx)("div",{className:"lmde-context-menu__separator",role:"separator"})}var oe=P(M(),1),Tg="O LigaMagic n\xE3o reconheceu esta linha";function Ag({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:a,onRemove:o,onPriceChange:i,onOpenMenu:l}){let s=Fe(e,r),d=ar(e.name),m=ul(e.id);return(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)(hl,{card:e,name:s,onQuantityChange:Qr(e.zone)?void 0:a}),t&&(0,oe.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),m&&(0,oe.jsx)("span",{className:"lmde-card__flag",role:"img",title:Tg,"aria-label":Tg,children:"!"}),(0,oe.jsx)("span",{className:"lmde-card__name",title:s,children:s}),e.enrichment?.faceManaCosts?(0,oe.jsx)(vo,{symbolGroups:e.enrichment.faceManaCosts}):(0,oe.jsx)(vo,{symbols:e.pageManaCostSymbols??e.enrichment?.manaCost}),!d&&(0,oe.jsx)(fl,{card:e,name:s,overBudget:n,className:"lmde-card__price",title:n?"Conta para o deck estar acima do limite de or\xE7amento":void 0,onPriceChange:i}),l&&(0,oe.jsx)(vl,{name:s,className:"lmde-card__menu",onOpen:l})]})}function Db({card:e,x:t,y:n,nameLanguage:r="en"}){let{imageUrl:a,unresolved:o}=Xr(e),i=Fe(e,r);return(0,oe.jsx)("div",{className:"lmde-hover-preview",style:{left:t,top:n},children:a?(0,oe.jsx)("img",{src:a,alt:i,className:"lmde-tile__img"}):(0,oe.jsx)("div",{className:`lmde-tile__placeholder${o?" lmde-tile__placeholder--unresolved":""}`,children:i})})}function wl({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:a,onRemove:o,onPriceChange:i,className:l,onContextMenu:s,onTap:d,onHover:m,dragOverlay:u}){let[g,h]=(0,Ug.useState)(null);if(u)return(0,oe.jsx)("div",{className:`lmde-card${l?` ${l}`:""}`,children:(0,oe.jsx)(Ag,{card:e,illegal:t,overBudget:n,nameLanguage:r})});let{attributes:x,listeners:v,setNodeRef:I,isDragging:f,transform:c,transition:p}=ol({id:e.id,data:{card:e}}),y={transform:Ye.Transform.toString(c),transition:p};return(0,oe.jsxs)("div",{ref:I,className:`lmde-card${f?" lmde-card--dragging":""}${l?` ${l}`:""}`,style:y,...v,...x,onClick:d?w=>bl(w)&&d(e):void 0,onContextMenu:s?w=>{w.preventDefault();let{x:C,y:k}=xl(w);s(e,C,k)}:void 0,onPointerEnter:w=>m?m(e):h({x:w.clientX,y:w.clientY}),onPointerMove:m?void 0:w=>h({x:w.clientX,y:w.clientY}),onPointerLeave:m?void 0:()=>h(null),children:[(0,oe.jsx)(Ag,{card:e,illegal:t,overBudget:n,nameLanguage:r,onQuantityChange:a,onRemove:o,onPriceChange:i,onOpenMenu:s?(w,C)=>s(e,w,C):void 0}),g&&!f&&(0,oe.jsx)(Db,{card:e,x:g.x,y:g.y,nameLanguage:r})]})}var le=P(M(),1),Og="O LigaMagic n\xE3o reconheceu esta linha";function jg({card:e,variant:t,illegal:n,overBudget:r,nameLanguage:a="en",onQuantityChange:o,onRemove:i,onPriceChange:l,onOpenMenu:s}){let{imageUrl:d,unresolved:m}=Xr(e),u=Fe(e,a),g=ar(e.name),h=ul(e.id);return(0,le.jsxs)(le.Fragment,{children:[(0,le.jsxs)("div",{className:"lmde-tile__art",children:[d?(0,le.jsx)("img",{src:d,alt:u,className:"lmde-tile__img"}):(0,le.jsx)("div",{className:`lmde-tile__placeholder${m?" lmde-tile__placeholder--unresolved":""}`,children:u}),t==="compact"&&e.quantity>1&&(0,le.jsxs)("span",{className:"lmde-tile__qty-badge","aria-label":`${e.quantity} c\xF3pias`,children:[e.quantity,"x"]}),n&&(0,le.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),h&&(0,le.jsx)("span",{className:"lmde-card__flag",role:"img",title:Og,"aria-label":Og,children:"!"}),s&&(0,le.jsx)(vl,{name:u,className:"lmde-tile__menu",onOpen:s})]}),t==="stack"&&(0,le.jsx)("span",{className:`lmde-tile__qty-badge lmde-tile__qty-badge--side${e.quantity===1?" lmde-tile__qty-badge--single":""}`,"aria-label":`${e.quantity} ${e.quantity===1?"c\xF3pia":"c\xF3pias"}`,children:e.quantity}),t==="full"&&(0,le.jsxs)("div",{className:"lmde-tile__footer",children:[(0,le.jsx)(hl,{card:e,name:u,onQuantityChange:Qr(e.zone)?void 0:o}),!g&&(0,le.jsx)(fl,{card:e,name:u,overBudget:r,className:"lmde-tile__price",as:"div",onPriceChange:l})]})]})}function kl({card:e,variant:t="full",illegal:n,overBudget:r,nameLanguage:a="en",onQuantityChange:o,onRemove:i,onPriceChange:l,className:s,onContextMenu:d,onTap:m,dragOverlay:u,onHover:g,pinned:h,onPin:x}){let v=`${t!=="full"?` lmde-tile--${t}`:""}${n&&t!=="full"?" lmde-tile--illegal":""}`;if(u)return(0,le.jsx)("div",{className:`lmde-tile${v}${s?` ${s}`:""}`,children:(0,le.jsx)(jg,{card:e,variant:t,illegal:n,overBudget:r,nameLanguage:a})});let{attributes:I,listeners:f,setNodeRef:c,isDragging:p,transform:y,transition:w}=ol({id:e.id,data:{card:e}}),C={transform:Ye.Transform.toString(y),transition:w};return(0,le.jsx)("div",{ref:c,className:`lmde-tile${v}${h?" lmde-tile--pinned":""}${p?" lmde-tile--dragging":""}${s?` ${s}`:""}`,style:C,onPointerEnter:g?()=>g(e):void 0,...f,...I,onClick:m||x?k=>{bl(k)&&(m?.(e),x?.(e))}:void 0,onContextMenu:d?k=>{k.preventDefault();let{x:_,y:N}=xl(k);d(e,_,N)}:void 0,children:(0,le.jsx)(jg,{card:e,variant:t,illegal:n,overBudget:r,nameLanguage:a,onQuantityChange:o,onRemove:i,onPriceChange:l,onOpenMenu:d?(k,_)=>d(e,k,_):void 0})})}var A=P(M(),1);function Lb(e,t){return e==="type"?sl[t]??t:e==="color"?dl[t]??t:t}function Eb({collapsed:e}){return(0,A.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 10 10","aria-hidden":"true",className:`lmde-zone__chevron-icon${e?" lmde-zone__chevron-icon--collapsed":""}`,children:(0,A.jsx)("path",{d:"M1 3 L5 7 L9 3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}function hc(e){return e==="visual"||e==="compact"}function yc(e){return e==="stacks"?"stack":e==="compact"?"compact":"full"}var Pb=()=>null,Nb={list:og,visual:po,stacks:Pb,compact:po},zb={list:"lmde-group__cards",visual:"lmde-tile-grid",stacks:"lmde-stack",compact:"lmde-tile-grid lmde-tile-grid--compact"},Rb={list:"lmde-zone__dropzone--columns",visual:"lmde-zone__dropzone--visual",stacks:"lmde-zone__dropzone--stacks",compact:"lmde-zone__dropzone--visual"},Xt={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro",mainDeck:"Main Deck",sideboard:"Sideboard",maybeboard:"Maybeboard"};function Fg({label:e,cards:t,blocked:n,gap:r,...a}){let o=a.viewMode!=="list",i=a.viewMode==="stacks";return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)("div",{className:"lmde-group__label",children:[e,(0,A.jsxs)("span",{className:"lmde-group__count",children:["(",t.reduce((l,s)=>l+s.quantity,0),")"]}),n&&(0,A.jsx)("span",{className:"lmde-group__hint",role:"status",children:"n\xE3o muda de grupo"})]}),(0,A.jsx)(sg,{items:t.map(l=>l.id),strategy:Nb[a.viewMode],children:(0,A.jsx)("div",{className:zb[a.viewMode],children:t.map(l=>{let s={card:l,illegal:a.illegalCardIds?.has(l.id),overBudget:!!a.isDeckOverBudget&&cc(l),nameLanguage:a.nameLanguage,onQuantityChange:a.onQuantityChange,onRemove:a.onRemoveCard,onPriceChange:a.onPriceChange,onContextMenu:a.onCardContextMenu,onTap:a.onCardTap,onHover:a.onCardHover},d=r?.cardId===l.id?`lmde-insert-mark lmde-insert-mark--${r.after?"after":"before"}`:void 0;return o?(0,A.jsx)(kl,{...s,variant:yc(a.viewMode),pinned:i&&a.pinnedCardId===l.id,onPin:i?a.onCardPin:void 0,className:d},l.id):(0,A.jsx)(wl,{...s,className:d},l.id)})})})]})}function Mb({group:e,feedback:t,...n}){let{setNodeRef:r,isOver:a}=fo({id:e.zone}),o=a||t.kind==="move"&&t.toZone===e.zone;return(0,A.jsxs)("div",{ref:r,className:`lmde-group lmde-group--lead${o?" lmde-group--active":""}`,"data-zone":e.zone,children:[(0,A.jsx)(Fg,{...n,label:Xt[e.zone],cards:e.cards}),e.cards.length===0&&(0,A.jsxs)("p",{className:"lmde-group__empty",children:['Arraste uma carta para c\xE1 ou use "Mover para ',Xt[e.zone],'".']}),e.error&&(0,A.jsx)("div",{className:"lmde-zone__error",children:e.error})]})}function qg({zone:e,cards:t,error:n,illegalCardIds:r,isDeckOverBudget:a,viewMode:o="list",groupingAxis:i="type",sortAxis:l="cmc",nameLanguage:s="en",sortNameLanguage:d="en",onQuantityChange:m,onRemoveCard:u,onPriceChange:g,onCardContextMenu:h,onCardTap:x,onCardHover:v,pinnedCardId:I,onCardPin:f,leadGroups:c=[],collapsed:p=!1,onToggleCollapse:y}){let{setNodeRef:w,isOver:C}=fo({id:e}),{active:k,over:_}=rr(),N=hc(o),[,L]=(0,Bg.useState)(!1),E=z=>L(ho(z.active.rect.current.translated,z.over?.rect,N));ac({onDragMove:E,onDragOver:E});let j=hg(k?.data.current?.card,_?.data.current?.card,i,ho(k?.rect?.current?.translated,_?.rect,N)),F=j.kind==="move"&&j.toZone===e?j.gap:void 0,ke=C||j.kind==="move"&&j.toZone===e,Pe=go(t,i,l,d),Ct=t.reduce((z,G)=>z+G.quantity,0),me={illegalCardIds:r,isDeckOverBudget:a,viewMode:o,nameLanguage:s,onQuantityChange:m,onRemoveCard:u,onPriceChange:g,onCardContextMenu:h,onCardTap:x,onCardHover:v,pinnedCardId:I,onCardPin:f},_t=c.filter(z=>z.cards.length>0||z.showWhenEmpty),Te=(0,A.jsxs)("span",{className:"lmde-zone__title",children:[Xt[e],(0,A.jsxs)("span",{className:"lmde-zone__count",children:["(",Ct,")"]})]});return(0,A.jsxs)("section",{ref:p?w:void 0,className:`lmde-zone${p?" lmde-zone--collapsed":""}${p&&ke?" lmde-zone--drop-active":""}`,"data-zone":e,children:[y?(0,A.jsxs)("button",{type:"button",className:"lmde-zone__header lmde-zone__header--toggle","aria-expanded":!p,"aria-label":p?`expandir ${Xt[e]}`:`recolher ${Xt[e]}`,title:p?`Expandir ${Xt[e]}`:`Recolher ${Xt[e]}`,onClick:y,children:[Te,(0,A.jsx)("span",{className:"lmde-zone__toggle","aria-hidden":"true",children:(0,A.jsx)("span",{className:"lmde-zone__chevron",children:(0,A.jsx)(Eb,{collapsed:p})})})]}):(0,A.jsx)("div",{className:"lmde-zone__header",children:Te}),n&&(0,A.jsx)("div",{className:"lmde-zone__error",children:n}),!p&&(0,A.jsxs)("div",{ref:w,className:`lmde-zone__dropzone${ke?" lmde-zone__dropzone--active":""} ${Rb[o]}`,children:[Pe.length===0&&_t.length===0&&(0,A.jsxs)("p",{className:"lmde-zone__empty",children:["Nenhuma carta nesta zona.",(0,A.jsx)("span",{className:"lmde-zone__empty-hint",children:"Arraste cartas para c\xE1 ou adicione pela busca."})]}),_t.map(z=>(0,A.jsx)(Mb,{group:z,feedback:j,...me},z.zone)),Pe.map(z=>{let G=j.kind==="blocked"&&j.zone===e&&j.groupKey===z.type;return(0,A.jsx)("div",{className:`lmde-group${G?" lmde-group--blocked":""}`,children:(0,A.jsx)(Fg,{...me,label:Lb(i,z.type),cards:z.cards,blocked:G,gap:F&&z.cards.some(fe=>fe.id===F.cardId)?F:void 0})},z.type)})]})]})}var xo=P(te(),1);var bo=7,ta={name:"",colors:[],cmc:[],types:[],priceMin:"",priceMax:""};function Cl(e){let t=e.replace(/R\$/i,"").trim().replace(",",".");if(!t)return;let n=Number(t);return Number.isFinite(n)&&n>=0?n:void 0}function Tb(e,t){let n=t.trim().toLowerCase();return n?e.name.toLowerCase().includes(n)||(e.pageNamePt?.toLowerCase().includes(n)??!1):!0}function vc(e){return[e.name.trim()!=="",e.colors.length>0,e.cmc.length>0,e.types.length>0,Cl(e.priceMin)!==void 0||Cl(e.priceMax)!==void 0].filter(Boolean).length}function Gg(e){return vc(e)>0}function Ab(e,t){if(t.length===0)return!0;let n=e.enrichment?.colorIdentity;return n?n.length===0?t.includes("C"):n.some(r=>t.includes(r)):!1}function Ub(e,t){if(t.length===0)return!0;let n=e.enrichment?.cmc;if(n===void 0)return!1;let r=Math.min(Math.floor(n),bo);return t.includes(r)}function Ob(e,t){if(t.length===0)return!0;let n=e.enrichment?.typeLine;return n?t.some(r=>r==="Other"?or(n)==="Other":n.includes(r)):!1}function jb(e,t,n){let r=Cl(t),a=Cl(n);if(r===void 0&&a===void 0)return!0;let o=e.pageLowestPrice;return o===void 0?!1:(r===void 0||o>=r)&&(a===void 0||o<=a)}function Vg(e,t){return Tb(e,t.name)&&Ab(e,t.colors)&&Ub(e,t.cmc)&&Ob(e,t.types)&&jb(e,t.priceMin,t.priceMax)}var na=P(M(),1);function $g({card:e,nameLanguage:t="en"}){if(!e)return(0,na.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta",children:(0,na.jsx)("div",{className:"lmde-preview__placeholder",children:"Passe o mouse sobre uma carta para v\xEA-la aqui."})});let{imageUrl:n,unresolved:r}=Xr(e),a=Fe(e,t);return(0,na.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta","data-card-id":e.id,children:n?(0,na.jsx)("img",{src:n,alt:a,className:"lmde-preview__img"}):(0,na.jsx)("div",{className:`lmde-preview__placeholder${r?" lmde-preview__placeholder--unresolved":""}`,children:a})})}var Bb={Colorless:"var(--lmde-mana-c)",White:"var(--lmde-mana-w)",Blue:"var(--lmde-mana-u)",Black:"var(--lmde-mana-b)",Red:"var(--lmde-mana-r)",Green:"var(--lmde-mana-g)",Multicolor:"var(--lmde-mana-gold)"},Fb="var(--lmde-line)";function Wg(e){return Bb[e]??Fb}function bc(e){return e.filter(t=>t.zone==="mainDeck")}function Hg(e){let t=new Map;for(let n of bc(e)){let r=n.enrichment?.cmc;r!==void 0&&or(n.enrichment?.typeLine)!=="Land"&&t.set(r,(t.get(r)??0)+n.quantity)}return[...t.entries()].sort(([n],[r])=>n-r).map(([n,r])=>({label:String(n),count:r}))}var _l="Land",qb="Terrenos";function Zg(e){let t=new Map;for(let r of bc(e)){if(!r.enrichment)continue;let a=or(r.enrichment.typeLine)==="Land"?_l:cl(r.enrichment.colorIdentity);t.set(a,(t.get(a)??0)+r.quantity)}return["Colorless","White","Blue","Black","Red","Green","Multicolor",_l].filter(r=>t.has(r)).map(r=>({label:r===_l?qb:dl[r]??r,count:t.get(r),color:r===_l?"var(--lmde-mana-land)":Wg(r)}))}function Qg(e){let t=new Map;for(let n of bc(e)){if(!n.enrichment)continue;let r=or(n.enrichment.typeLine);t.set(r,(t.get(r)??0)+n.quantity)}return Kr.filter(n=>t.has(n)).map(n=>({label:mg[n],count:t.get(n)}))}var kt=P(M(),1);function Sl({title:e,buckets:t}){let n=Math.max(1,...t.map(r=>r.count));return(0,kt.jsxs)("div",{className:"lmde-chart",children:[(0,kt.jsx)("div",{className:"lmde-chart__title",children:e}),t.length===0?(0,kt.jsx)("p",{className:"lmde-chart__empty",children:"Ainda sem cartas no Main Deck"}):(0,kt.jsx)("div",{className:"lmde-chart__rows",role:"table","aria-label":e,children:t.map(r=>(0,kt.jsxs)("div",{className:"lmde-chart__row",role:"row",children:[(0,kt.jsx)("span",{className:"lmde-chart__label",role:"cell",children:r.label}),(0,kt.jsx)("div",{className:"lmde-chart__track",role:"cell",children:(0,kt.jsx)("div",{className:"lmde-chart__bar",style:{width:`${r.count/n*100}%`,backgroundColor:r.color}})}),(0,kt.jsx)("span",{className:"lmde-chart__count",role:"cell",children:r.count})]},r.label))})]})}var ra=P(M(),1);function Kg({cards:e}){return(0,ra.jsxs)("section",{className:"lmde-charts","aria-label":"Gr\xE1ficos do Main Deck",children:[(0,ra.jsx)(Sl,{title:"Curva de Mana",buckets:Hg(e)}),(0,ra.jsx)(Sl,{title:"Cor",buckets:Zg(e)}),(0,ra.jsx)(Sl,{title:"Tipo",buckets:Qg(e)})]})}var En=P(M(),1);function Yg({cards:e,zoneError:t,illegalCardIds:n,isDeckOverBudget:r,viewMode:a,groupingAxis:o,sortAxis:i,sortNameLanguage:l,nameLanguage:s,filter:d=ta,collapsedZones:m,onToggleCollapse:u,hasCommander:g=!1,onQuantityChange:h,onRemoveCard:x,onPriceChange:v,onCardContextMenu:I,onCardTap:f}){let[c,p]=(0,xo.useState)(),[y,w]=(0,xo.useState)();(0,xo.useEffect)(()=>{if(y===void 0)return;let E=F=>{F.composedPath().some(Pe=>Pe instanceof Element&&(Pe.classList.contains("lmde-tile--pinned")||Pe.getAttribute("role")==="menu"))||w(void 0)},j=F=>{F.key==="Escape"&&w(void 0)};return document.addEventListener("pointerdown",E,!0),document.addEventListener("keydown",j),()=>{document.removeEventListener("pointerdown",E,!0),document.removeEventListener("keydown",j)}},[y]);let C=dc(e),k=dc(e.filter(E=>Vg(E,d))),_=e.find(E=>E.id===c)??C.comandante[0]??C.comandanteParceiro[0]??C.mainDeck[0],N=E=>t?.zone===E?t.message:void 0;function L(E,j){return(0,En.jsx)(qg,{zone:E,cards:k[E],error:N(E),illegalCardIds:n,isDeckOverBudget:r,viewMode:a,groupingAxis:o,sortAxis:i,sortNameLanguage:l,nameLanguage:s,onQuantityChange:h,onRemoveCard:x,onPriceChange:v,onCardContextMenu:I,onCardTap:f,onCardHover:F=>p(F.id),pinnedCardId:a==="stacks"?y:void 0,onCardPin:F=>{w(F.id),p(F.id)},collapsed:m.has(E),onToggleCollapse:()=>u(E),...j})}return(0,En.jsxs)("div",{className:"lmde-tab__main-row",children:[(0,En.jsxs)("aside",{className:"lmde-tab__side",children:[(0,En.jsx)($g,{card:_,nameLanguage:s}),(0,En.jsx)(Kg,{cards:e})]}),(0,En.jsxs)("div",{className:"lmde-tab__deck-list",children:[L("mainDeck",{leadGroups:[{zone:"comandante",cards:k.comandante,error:N("comandante"),showWhenEmpty:g&&!Gg(d)},{zone:"comandanteParceiro",cards:k.comandanteParceiro,error:N("comandanteParceiro")}]}),L("sideboard",{}),L("maybeboard",{})]})]})}var Tt=P(te(),1);var U=P(M(),1),Gb=[{color:"W",label:"Branco"},{color:"U",label:"Azul"},{color:"B",label:"Preto"},{color:"R",label:"Vermelho"},{color:"G",label:"Verde"},{color:"C",label:"Incolor"}],Vb=Array.from({length:bo+1},(e,t)=>t);function $b(){return(0,U.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:(0,U.jsx)("path",{d:"M1 2h12L8.5 7.5V12l-3 1.2V7.5z",fill:"currentColor"})})}function xc(e,t){return e.includes(t)?e.filter(n=>n!==t):[...e,t]}function Xg({filter:e,onFilterChange:t}){let[n,r]=(0,Tt.useState)(!1),a=(0,Tt.useRef)(null),o=(0,Tt.useRef)(null),i=(0,Tt.useRef)(null),l=(0,Tt.useId)(),s=vc(e),d=u=>t({...e,...u});(0,Tt.useEffect)(()=>{if(!n)return;i.current?.focus();function u(g){let h=a.current;h&&g.composedPath().includes(h)||r(!1)}return window.addEventListener("pointerdown",u,!0),()=>window.removeEventListener("pointerdown",u,!0)},[n]);function m(u){u.key==="Escape"&&(u.preventDefault(),r(!1),o.current?.focus())}return(0,U.jsxs)("div",{className:"lmde-filter",ref:a,onKeyDown:n?m:void 0,children:[(0,U.jsxs)("button",{ref:o,type:"button",className:`lmde-filter__button${s>0?" lmde-filter__button--active":""}`,"aria-expanded":n,"aria-controls":n?l:void 0,"aria-label":s>0?`Filtros (${s} em uso)`:"Filtros",onClick:()=>r(u=>!u),children:[(0,U.jsx)($b,{}),"Filtros",s>0&&(0,U.jsx)("span",{className:"lmde-filter__count","aria-hidden":"true",children:s})]}),n&&(0,U.jsxs)("div",{className:"lmde-filter__panel",id:l,role:"dialog","aria-label":"Filtrar cartas do deck",children:[(0,U.jsxs)("label",{className:"lmde-filter__section",children:[(0,U.jsx)("span",{className:"lmde-filter__heading",children:"Nome"}),(0,U.jsx)("input",{ref:i,type:"search",className:"lmde-filter__text",placeholder:"Parte do nome, em ingl\xEAs ou portugu\xEAs","aria-label":"Filtrar cartas do deck por nome",value:e.name,onChange:u=>d({name:u.target.value})})]}),(0,U.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,U.jsx)("legend",{className:"lmde-filter__heading",children:"Cor"}),(0,U.jsx)("div",{className:"lmde-filter__chips",children:Gb.map(({color:u,label:g})=>(0,U.jsx)("button",{type:"button",className:"lmde-filter__chip lmde-filter__chip--mana","aria-pressed":e.colors.includes(u),"aria-label":g,title:g,onClick:()=>d({colors:xc(e.colors,u)}),children:(0,U.jsx)(vo,{symbols:[u]})},u))})]}),(0,U.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,U.jsx)("legend",{className:"lmde-filter__heading",children:"Custo de mana"}),(0,U.jsx)("div",{className:"lmde-filter__chips",children:Vb.map(u=>(0,U.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.cmc.includes(u),"aria-label":u===bo?`Custo ${u} ou mais`:`Custo ${u}`,onClick:()=>d({cmc:xc(e.cmc,u)}),children:u===bo?`${u}+`:u},u))})]}),(0,U.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,U.jsx)("legend",{className:"lmde-filter__heading",children:"Tipo"}),(0,U.jsx)("div",{className:"lmde-filter__chips",children:Kr.map(u=>(0,U.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.types.includes(u),onClick:()=>d({types:xc(e.types,u)}),children:sl[u]},u))})]}),(0,U.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,U.jsx)("legend",{className:"lmde-filter__heading",children:"Valor (R$)"}),(0,U.jsxs)("div",{className:"lmde-filter__range",children:[(0,U.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xEDn.","aria-label":"Valor m\xEDnimo, em reais",value:e.priceMin,onChange:u=>d({priceMin:u.target.value})}),(0,U.jsx)("span",{"aria-hidden":"true",children:"at\xE9"}),(0,U.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xE1x.","aria-label":"Valor m\xE1ximo, em reais",value:e.priceMax,onChange:u=>d({priceMax:u.target.value})})]})]}),(0,U.jsx)("div",{className:"lmde-filter__footer",children:(0,U.jsx)("button",{type:"button",className:"lmde-filter__clear",disabled:s===0,onClick:()=>t(ta),children:"Limpar filtros"})})]})]})}var ye=P(M(),1),Wb={type:"Tipo",color:"Cor",cmc:"Custo de Mana"},Hb={cmc:"Custo de Mana",name:"Nome",color:"Cor",price:"Valor (R$)"},Zb={list:"Texto",stacks:"Pilhas",visual:"Grade",compact:"Grade Compacta"};function Jg(e){return(0,ye.jsxs)("div",{className:"lmde-toolbar",children:[(0,ye.jsx)(Xg,{filter:e.filter,onFilterChange:e.onFilterChange}),(0,ye.jsxs)("label",{className:"lmde-tab__grouping",children:[(0,ye.jsx)("span",{className:"lmde-tab__grouping-text",children:"Visualiza\xE7\xE3o"}),(0,ye.jsx)("select",{value:e.viewMode,onChange:t=>e.onViewModeChange(t.target.value),children:Object.entries(Zb).map(([t,n])=>(0,ye.jsx)("option",{value:t,children:n},t))})]}),(0,ye.jsxs)("label",{className:"lmde-tab__grouping",children:[(0,ye.jsx)("span",{className:"lmde-tab__grouping-text",children:"Agrupar por"}),(0,ye.jsx)("select",{value:e.groupingAxis,onChange:t=>e.onGroupingAxisChange(t.target.value),children:Object.entries(Wb).map(([t,n])=>(0,ye.jsx)("option",{value:t,children:n},t))})]}),(0,ye.jsxs)("label",{className:"lmde-tab__grouping",children:[(0,ye.jsx)("span",{className:"lmde-tab__grouping-text",children:"Ordenar por"}),(0,ye.jsx)("select",{value:e.sortAxis,onChange:t=>e.onSortAxisChange(t.target.value),children:Object.entries(Hb).map(([t,n])=>(0,ye.jsx)("option",{value:t,children:n},t))})]}),e.showResync&&(0,ye.jsx)("button",{type:"button",className:"lmde-tab__resync-sort",title:"Redefine a ordena\xE7\xE3o para o eixo ativo, descartando a ordem manual","aria-label":"Redefinir ordena\xE7\xE3o para o eixo ativo",onClick:e.onResync,children:"\u21BB"}),e.search&&(0,ye.jsx)("div",{className:"lmde-toolbar__end",children:e.search})]})}var Je=P(M(),1);function eh(){return(0,Je.jsxs)("span",{className:"lmde-legality__as-of",children:["Lista de banidos do Duel atualizada em ",Cg]})}function th({legality:e,format:t}){let n=t.legality.kind==="duel500-banlist";if(e.status==="unchecked")return(0,Je.jsxs)("div",{className:"lmde-legality lmde-legality--unchecked",children:[(0,Je.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),"Legalidade n\xE3o verificada neste formato"]});if(e.status==="unknown")return(0,Je.jsxs)("div",{className:"lmde-legality lmde-legality--unknown",children:[(0,Je.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),"N\xE3o foi poss\xEDvel verificar a legalidade \u2014 o Scryfall est\xE1 inacess\xEDvel"]});let r=e.illegalCardIds.size;return r===0?(0,Je.jsxs)("div",{className:"lmde-legality",children:[(0,Je.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),"Nenhuma carta ilegal",n&&(0,Je.jsx)(eh,{})]}):(0,Je.jsxs)("div",{className:"lmde-legality lmde-legality--illegal",children:[(0,Je.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),r," ",r===1?"carta ilegal":"cartas ilegais",n&&(0,Je.jsx)(eh,{})]})}var ah=P(te(),1),Jt=P(M(),1);function Pn(e){return`R$${e.toFixed(2).replace(".",",")}`}function Qb(e,t){return`${Math.round(e/t*100)}%`}function nh(e){if(e!==0)return`${e} ${e===1?"carta sem pre\xE7o":"cartas sem pre\xE7o"}`}function rh({amount:e,state:t,details:n,label:r,className:a}){let o=(0,ah.useId)(),i=n.filter(l=>!!l);return(0,Jt.jsxs)("div",{className:`lmde-total lmde-total--${t} ${a}`,tabIndex:0,"aria-label":r,"aria-describedby":o,children:[(0,Jt.jsx)("span",{className:"lmde-total__amount",children:e}),(0,Jt.jsx)("span",{className:"lmde-total__tip",role:"tooltip",id:o,children:i.map(l=>(0,Jt.jsx)("span",{className:"lmde-total__tip-line",children:l},l))})]})}function oh({budget:e,value:t}){return(0,Jt.jsxs)("div",{className:"lmde-totals",children:[e&&(0,Jt.jsx)(rh,{className:"lmde-total--value",amount:Pn(e.total),state:e.isOverCap?"over":"ok",label:`Valor total: ${Pn(e.total)} de ${Pn(e.cap)}`,details:[`${Qb(e.total,e.cap)} do limite de ${Pn(e.cap)}`,e.isOverCap?`${Pn(e.overAmount)} acima do limite`:`${Pn(e.cap-e.total)} restantes`,nh(e.cardsMissingPrice.length)]}),t&&(0,Jt.jsx)(rh,{className:"lmde-total--value",amount:Pn(t.total),state:"neutral",label:`Valor total: ${Pn(t.total)}`,details:["Valor total do deck","Este formato n\xE3o tem limite de valor",nh(t.cardsMissingPrice.length)]})]})}var kc=P(te(),1);var Kb=new Set(["comandante","comandanteParceiro"]),Yb={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro"};function Xb(e){return`${Yb[e]} j\xE1 tem um comandante. Apenas um comandante parceiro pode ser adicionado, e somente no slot Comandante Parceiro.`}function ih(e,t,n){let r=e.find(a=>a.id===t);return r?r.zone===n?{cards:e}:Kb.has(n)&&e.find(o=>o.zone===n&&o.id!==t)?{cards:e,error:Xb(n)}:{cards:e.map(a=>a.id===t?{...a,zone:n}:a)}:{cards:e,error:"Carta n\xE3o encontrada."}}function lh(e,t,n){let r=Math.max(0,Math.floor(n));return e.map(a=>a.id===t?{...a,quantity:r}:a)}function sh(e,t,n){return n!==void 0&&(Number.isNaN(n)||n<0)?e:e.map(r=>{if(r.id!==t)return r;let{manualPrice:a,...o}=r;return n===void 0?{...o,pageLowestPrice:void 0}:{...o,pageLowestPrice:n,manualPrice:!0}})}function dh(e,t){return e.filter(n=>n.id!==t)}function ch(e,t,n,r){let a=new Map(r.map((o,i)=>[o,i]));return e.map(o=>{let i=a.get(o.id);return i===void 0?o:{...o,customOrder:{axis:t,groupKey:n,rank:i}}})}function uh(e){return e.map(t=>{if(t.customOrder===void 0)return t;let{customOrder:n,...r}=t;return r})}var se=e=>({kind:"scryfall",key:e}),wo={kind:"none"};function et(e,t,n,r,a){return{ligamagicId:e,label:t,legality:n,singleton:!0,cardCountCap:r,...a?{budgetCap:a}:{}}}function X(e,t,n=wo,r=!1){return{ligamagicId:e,label:t,legality:n,singleton:r}}var mh=[X("1","Standard",se("standard")),X("3","Modern",se("modern")),X("4","Legacy",se("legacy")),X("5","Vintage",se("vintage")),et("6","Brawl",se("standardbrawl"),59),X("7","Block"),X("8","Canadian Highlander",wo,!0),et("9","Commander",se("commander"),99),et("10","Duel Commander",se("duel"),99),X("11","Extended"),X("12","Frontier"),X("13","Highlander",wo,!0),X("14","Limited"),X("15","Pauper",se("pauper")),X("16","Peasant"),X("17","Silverblack"),X("18","THG"),et("19","Tiny Leaders",wo,49),X("20","Premodern",se("premodern")),X("21","Pioneer",se("pioneer")),X("22","Livre (Sem formato definido)"),X("23","Historic",se("historic")),X("24","Conquest"),et("25","Brawl Historic",se("brawl"),99),et("26","Leviathan Commander",se("commander"),99),X("27","Alchemy",se("alchemy")),X("28","Explorer"),et("29","Oathbreaker",se("oathbreaker"),59),et("30","Commander 250",se("commander"),99,250),et("31","Duel Commander 500",{kind:"duel500-banlist"},99,500),X("32","Atemporal",se("timeless")),X("33","Sacola 50"),et("34","Commander 300",se("commander"),99,300),et("35","Commander 500",se("commander"),99,500),et("36","Competitive Brawl",wo,99),et("37","Commander 10",se("commander"),99,10)],wc=new Map(mh.map(e=>[e.ligamagicId,e])),Jb=e=>e.trim().toLowerCase().replace(/\s+/g," "),fh=new Map(mh.map(e=>[Jb(e.label),e]));fh.set("commander 500 duel",wc.get("31"));fh.set("livre",wc.get("22"));var ph=wc.get("35");var gh=[{id:"demo-card-1",name:"Thranduil, the Elvenking",quantity:1,zone:"comandante",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a5e6ce576a18-nahbe-14lpz-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Thranduil, the Elvenking",enrichment:{name:"Thranduil, the Elvenking",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"fe2fe8fa-3b99-44c1-bab9-922e5c864952",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2fe8fa-3b99-44c1-bab9-922e5c864952.jpg?1784377043"},enrichmentStatus:"ok"},{id:"demo-card-2",name:"Dawnhand Dissident",quantity:1,zone:"mainDeck",pageLowestPrice:2.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c3178a824f-n5dg4-34lc6-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["B"],pageNamePt:"Dawnhand Dissident",enrichment:{name:"Dawnhand Dissident",typeLine:"Creature \u2014 Elf Warlock",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6ac1f765-f348-4813-88dc-26376e0f3f33",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ac1f765-f348-4813-88dc-26376e0f3f33.jpg?1783904467"},enrichmentStatus:"ok"},{id:"demo-card-3",name:"Fyndhorn Elves",quantity:1,zone:"mainDeck",pageLowestPrice:12.72,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db19d576c5-pa1v2-m1asz-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Fyndhorn",enrichment:{name:"Fyndhorn Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"450744cf-7eba-491b-97b0-ca80c6368bbb",imageUrl:"https://cards.scryfall.io/normal/front/4/5/450744cf-7eba-491b-97b0-ca80c6368bbb.jpg?1783928794"},enrichmentStatus:"ok"},{id:"demo-card-4",name:"Llanowar Elves",quantity:1,zone:"mainDeck",pageLowestPrice:.96,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176b3c7234-84n3j-mgl3x-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Llanowar",enrichment:{name:"Llanowar Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6a0b230b-d391-4998-a3f7-7b158a0ec2cd",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a0b230b-d391-4998-a3f7-7b158a0ec2cd.jpg?1783909057"},enrichmentStatus:"ok"},{id:"demo-card-5",name:"Elvish Mystic",quantity:1,zone:"mainDeck",pageLowestPrice:1.83,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd91dc56523-83j79-rz270-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["G"],pageNamePt:"M\xEDstico \xC9lfico",enrichment:{name:"Elvish Mystic",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"08b9a296-3b76-4f8f-9d71-7c9af92bb3b4",imageUrl:"https://cards.scryfall.io/normal/front/0/8/08b9a296-3b76-4f8f-9d71-7c9af92bb3b4.jpg?1785647413"},enrichmentStatus:"ok"},{id:"demo-card-6",name:"Quirion Ranger",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db2488f455-d0zf6-umfa2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Patrulheiro Quirion",enrichment:{name:"Quirion Ranger",typeLine:"Creature \u2014 Elf Ranger",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"320fdf89-e158-41c5-b0bf-fee9dec36a75",imageUrl:"https://cards.scryfall.io/normal/front/3/2/320fdf89-e158-41c5-b0bf-fee9dec36a75.jpg?1783926781"},enrichmentStatus:"ok"},{id:"demo-card-7",name:"Devoted Druid",quantity:1,zone:"mainDeck",pageLowestPrice:5.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68bbac398-9cnpj-a0etr-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida Devotado",enrichment:{name:"Devoted Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"22589a81-3ea8-4e78-98c9-c015e7539cf9",imageUrl:"https://cards.scryfall.io/normal/front/2/2/22589a81-3ea8-4e78-98c9-c015e7539cf9.jpg?1783904550"},enrichmentStatus:"ok"},{id:"demo-card-8",name:"Incubation Druid",quantity:1,zone:"mainDeck",pageLowestPrice:3.38,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d23566f82-63k1j-tmajh-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida da Incuba\xE7\xE3o",enrichment:{name:"Incubation Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d",imageUrl:"https://cards.scryfall.io/normal/front/b/3/b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d.jpg?1783917139"},enrichmentStatus:"ok"},{id:"demo-card-9",name:"Iron-Shield Elf",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c317e2fabd-d5821-xyzr0-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Iron-Shield Elf",enrichment:{name:"Iron-Shield Elf",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9e0140b2-0185-4adb-b365-2611ce89a0e2",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e0140b2-0185-4adb-b365-2611ce89a0e2.jpg?1783904461"},enrichmentStatus:"ok"},{id:"demo-card-10",name:"Muse Seeker",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d3f32a50749-v0ear-b7k3v-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Muse Seeker",enrichment:{name:"Muse Seeker",typeLine:"Creature \u2014 Elf Wizard",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"71cb4a6b-b500-4b28-bcdb-ec4188242f39",imageUrl:"https://cards.scryfall.io/normal/front/7/1/71cb4a6b-b500-4b28-bcdb-ec4188242f39.jpg?1783903688"},enrichmentStatus:"ok"},{id:"demo-card-11",name:"Priest of Titania",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66312e3d6622b-kmot7-16n0h-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Sacerdote de Tit\xE2nia",enrichment:{name:"Priest of Titania",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"eb11921b-1b28-483f-a707-4de21a6daa31",imageUrl:"https://cards.scryfall.io/normal/front/e/b/eb11921b-1b28-483f-a707-4de21a6daa31.jpg?1783911212"},enrichmentStatus:"ok"},{id:"demo-card-12",name:"Woodland Weavemaster",quantity:1,zone:"mainDeck",pageLowestPrice:.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6910417af8f-283uy-i6q58-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Woodland Weavemaster",enrichment:{name:"Woodland Weavemaster",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"fe2b4bcf-56de-44d3-83af-aeb27f82c25e",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2b4bcf-56de-44d3-83af-aeb27f82c25e.jpg?1785237990"},enrichmentStatus:"ok"},{id:"demo-card-13",name:"Elvish Harbinger",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db167564a9-tkw4f-5px6g-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Anunciadora \xC9lfica",enrichment:{name:"Elvish Harbinger",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"78db70ff-f68c-474a-9785-12a71be4f699",imageUrl:"https://cards.scryfall.io/normal/front/7/8/78db70ff-f68c-474a-9785-12a71be4f699.jpg?1783938774"},enrichmentStatus:"ok"},{id:"demo-card-14",name:"Elvish Archdruid",quantity:1,zone:"mainDeck",pageLowestPrice:3.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/6721757b8e260-zeb93-wyxj2-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Arqueodruida Elfo",enrichment:{name:"Elvish Archdruid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"006ff5a3-355b-4a7d-b402-bb3c8d32a585",imageUrl:"https://cards.scryfall.io/normal/front/0/0/006ff5a3-355b-4a7d-b402-bb3c8d32a585.jpg?1785497593"},enrichmentStatus:"ok"},{id:"demo-card-15",name:"Timberwatch Elf",quantity:1,zone:"mainDeck",pageLowestPrice:11.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479837/600ff139e7086-r75oz-qlb4o-2041509598600ff139e70e5.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Elfo Vigia dos Pinheiros",enrichment:{name:"Timberwatch Elf",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"38807f17-1cf2-4736-ad10-df6c8b1a9f55",imageUrl:"https://cards.scryfall.io/normal/front/3/8/38807f17-1cf2-4736-ad10-df6c8b1a9f55.jpg?1783928309"},enrichmentStatus:"ok"},{id:"demo-card-16",name:"Ezuri, Renegade Leader",quantity:1,zone:"mainDeck",pageLowestPrice:29.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/179141/5f42440dc788f-xocme8-50v8tr-a3c65c2974270fd093ee8a9bf8ae7d0b.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Ezuri, L\xEDder Renegado",enrichment:{name:"Ezuri, Renegade Leader",typeLine:"Legendary Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"8a448dbf-08a1-4145-a4b2-0265cc9f2e53",imageUrl:"https://cards.scryfall.io/normal/front/8/a/8a448dbf-08a1-4145-a4b2-0265cc9f2e53.jpg?1783935094"},enrichmentStatus:"ok"},{id:"demo-card-17",name:"Glissa Sunslayer",quantity:1,zone:"mainDeck",pageLowestPrice:5.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68dbcdef8-pwxiz-xae2c-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Glissa, Matadora do Sol",enrichment:{name:"Glissa Sunslayer",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"682b1b62-338a-49d1-9d4e-2d8ee2e6fc76",imageUrl:"https://cards.scryfall.io/normal/front/6/8/682b1b62-338a-49d1-9d4e-2d8ee2e6fc76.jpg?1783904544"},enrichmentStatus:"ok"},{id:"demo-card-18",name:"Marwyn, the Nurturer",quantity:1,zone:"mainDeck",pageLowestPrice:22.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176d57b0e4-w7jr0-6ylq1-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Marwyn, a Nutriz",enrichment:{name:"Marwyn, the Nurturer",typeLine:"Legendary Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"aad61d99-5c8e-47b7-ab1a-e70905f59205",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aad61d99-5c8e-47b7-ab1a-e70905f59205.jpg?1783928311"},enrichmentStatus:"ok"},{id:"demo-card-19",name:"Imperious Perfect",quantity:1,zone:"mainDeck",pageLowestPrice:1.02,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480138/637d14286ecf8-dj1ca-g2mfk-876114171637d14286ed45.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Perfeita Imperiosa",enrichment:{name:"Imperious Perfect",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"83b4a09f-ea53-42b4-a41a-4299192a6fd3",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83b4a09f-ea53-42b4-a41a-4299192a6fd3.jpg?1783908890"},enrichmentStatus:"ok"},{id:"demo-card-20",name:"Reclamation Sage",quantity:1,zone:"mainDeck",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545fc08375-5l0gb-sfnym-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"S\xE1bio da Reivindica\xE7\xE3o",enrichment:{name:"Reclamation Sage",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1918ea65-ab7f-4d40-97fd-a656c892a2a1",imageUrl:"https://cards.scryfall.io/normal/front/1/9/1918ea65-ab7f-4d40-97fd-a656c892a2a1.jpg?1783909055"},enrichmentStatus:"ok"},{id:"demo-card-21",name:"Greenhilt Trainee",quantity:1,zone:"mainDeck",pageLowestPrice:.08,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/176/626c500404cb0-wxy8r-xjk69-62069934626c500404cfa.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Aprendiz de Punho Verde",enrichment:{name:"Greenhilt Trainee",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"370f8ef5-c809-43cc-903a-077fad33cd30",imageUrl:"https://cards.scryfall.io/normal/front/3/7/370f8ef5-c809-43cc-903a-077fad33cd30.jpg?1783941301"},enrichmentStatus:"ok"},{id:"demo-card-22",name:"Jarad, Golgari Lich Lord",quantity:1,zone:"mainDeck",pageLowestPrice:2.51,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc3d4d988-vq1kh-dof0e-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","B","G","G"],pageNamePt:"Jarad, Senhor Lich dos Golgari",enrichment:{name:"Jarad, Golgari Lich Lord",typeLine:"Legendary Creature \u2014 Zombie Elf",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"6870b355-e53d-4fa2-887b-0f0445bcd9c5",imageUrl:"https://cards.scryfall.io/normal/front/6/8/6870b355-e53d-4fa2-887b-0f0445bcd9c5.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-23",name:"Lathril, Blade of the Elves",quantity:1,zone:"mainDeck",pageLowestPrice:6,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545c2ef3bb-a8jns-iu4rq-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Lathril, Espada dos Elfos",enrichment:{name:"Lathril, Blade of the Elves",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"8d4e5480-a287-4a25-b855-a26dae555b1c",imageUrl:"https://cards.scryfall.io/normal/front/8/d/8d4e5480-a287-4a25-b855-a26dae555b1c.jpg?1783909053"},enrichmentStatus:"ok"},{id:"demo-card-24",name:"Immaculate Magistrate",quantity:1,zone:"mainDeck",pageLowestPrice:2.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479823/5f9aded88f53c-awem6-uf89w-5669286755f9aded88f583.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Magistrado Imaculado",enrichment:{name:"Immaculate Magistrate",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d9208db8-1ba5-4f9c-90a4-03e377ae6f86",imageUrl:"https://cards.scryfall.io/normal/front/d/9/d9208db8-1ba5-4f9c-90a4-03e377ae6f86.jpg?1783928793"},enrichmentStatus:"ok"},{id:"demo-card-25",name:"Shadowheart, Dark Justiciar",quantity:1,zone:"mainDeck",pageLowestPrice:1.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479911/6287b7f6f048f-qz01e-jz6pw-18795836056287b7f6f04e1.jpg",pageManaCostSymbols:["3","B"],pageNamePt:"Sombralma, Justiciar Sombria",enrichment:{name:"Shadowheart, Dark Justiciar",typeLine:"Legendary Creature \u2014 Human Elf Cleric",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"13a0913d-776b-4ef8-adef-8861349df2b5",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13a0913d-776b-4ef8-adef-8861349df2b5.jpg?1783922752"},enrichmentStatus:"ok"},{id:"demo-card-26",name:"Yeva, Nature's Herald",quantity:1,zone:"mainDeck",pageLowestPrice:3.8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480402/6578ede2d4034-5lgtr-5wd30-9acbf35a50f4c1ad14351c9f25b1e71c.jpg",pageManaCostSymbols:["2","G","G"],pageNamePt:"Yeva, Arauto da Natureza",enrichment:{name:"Yeva, Nature's Herald",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"67ff9ba3-cd2b-4970-b4da-22104b10a4a4",imageUrl:"https://cards.scryfall.io/normal/front/6/7/67ff9ba3-cd2b-4970-b4da-22104b10a4a4.jpg?1783913297"},enrichmentStatus:"ok"},{id:"demo-card-27",name:"Underrealm Lich",quantity:1,zone:"mainDeck",pageLowestPrice:12.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480400/65b043858c8e4-vj8a3-go1q7-bfea4236c6d6078eec442ec802605fc9.jpg",pageManaCostSymbols:["3","B","G"],pageNamePt:"Lich do Reino Subterr\xE2neo",enrichment:{name:"Underrealm Lich",typeLine:"Creature \u2014 Zombie Elf Shaman",colorIdentity:["B","G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"30c94b1b-35be-4c98-b279-80d95b28201e",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30c94b1b-35be-4c98-b279-80d95b28201e.jpg?1783912513"},enrichmentStatus:"ok"},{id:"demo-card-28",name:"Maralen, Fae Ascendant",quantity:1,zone:"mainDeck",pageLowestPrice:1.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696007ac0366e-69j2v-s063z-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Maralen, Fae Ascendant",enrichment:{name:"Maralen, Fae Ascendant",typeLine:"Legendary Creature \u2014 Elf Faerie Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"c50f5408-5b5c-41dc-807e-136233403a09",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c50f5408-5b5c-41dc-807e-136233403a09.jpg?1783904406"},enrichmentStatus:"ok"},{id:"demo-card-29",name:"Selfless Safewright",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d7295dcea9-rvxkh-yi75r-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["3","G","G"],pageNamePt:"Selfless Safewright",enrichment:{name:"Selfless Safewright",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"ac95b1c3-9eb2-4f80-bb32-72b36817d622",imageUrl:"https://cards.scryfall.io/normal/front/a/c/ac95b1c3-9eb2-4f80-bb32-72b36817d622.jpg?1783904421"},enrichmentStatus:"ok"},{id:"demo-card-30",name:"Disciple of Freyalise",quantity:1,zone:"mainDeck",pageLowestPrice:10.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664e55891239a-s6ueb-fpbyx-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["3","G","G","G"],pageNamePt:"Disc\xEDpula de Freyalise",enrichment:{name:"Disciple of Freyalise // Garden of Freyalise",typeLine:"Creature \u2014 Elf Druid // Land",colorIdentity:["G"],cmc:6,layout:"modal_dfc",legalInCommander:!0,scryfallId:"a8e9ea5a-5e10-4b77-baef-0352ff035483",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e9ea5a-5e10-4b77-baef-0352ff035483.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-31",name:"Thranduil, Sindarin Liege // Silvan Rally",quantity:1,zone:"mainDeck",pageLowestPrice:.66,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6bc1b255414-57fxh-jhilr-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","GU","GU","1","GU","GU"],pageNamePt:"Thranduil, Sindarin Liege // Silvan Rally",enrichment:{name:"Thranduil, Sindarin Liege // Silvan Rally",typeLine:"Legendary Creature \u2014 Elf Noble // Sorcery \u2014 Adventure",colorIdentity:["G","U"],cmc:4,layout:"adventure",legalInCommander:!0,scryfallId:"481870ee-d1f7-421b-86e1-570ea933bbbc",imageUrl:"https://cards.scryfall.io/normal/front/4/8/481870ee-d1f7-421b-86e1-570ea933bbbc.jpg?1785412747"},enrichmentStatus:"ok"},{id:"demo-card-32",name:"Tyvar, Jubilant Brawler",quantity:1,zone:"mainDeck",pageLowestPrice:12.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480158/63d3ad9f1ff41-vsiet-datmu-95760902263d3ad9f1ff8c.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Tyvar, Lutador Jubiloso",enrichment:{name:"Tyvar, Jubilant Brawler",typeLine:"Legendary Planeswalker \u2014 Tyvar",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"66605fe1-9a20-4c95-b53e-1249cedb978b",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66605fe1-9a20-4c95-b53e-1249cedb978b.jpg?1783917995"},enrichmentStatus:"ok"},{id:"demo-card-33",name:"Louisoix's Sacrifice",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480676/683601d96fff3-7lkvi-3mvya-4367d22280db62c2ddd45a0a84121d3e.jpg",pageManaCostSymbols:["U"],pageNamePt:"Louisoix's Sacrifice",enrichment:{name:"Louisoix's Sacrifice",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"4a6976f2-0bd5-449a-8fcf-f5a732ce22c1",imageUrl:"https://cards.scryfall.io/normal/front/4/a/4a6976f2-0bd5-449a-8fcf-f5a732ce22c1.jpg?1783906634"},enrichmentStatus:"ok"},{id:"demo-card-34",name:"Revitalizing Repast",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664f9468cadea-r9h3z-t42cp-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["BG"],pageNamePt:"Refei\xE7\xE3o Revitalizante",enrichment:{name:"Revitalizing Repast // Old-Growth Grove",typeLine:"Instant // Land",colorIdentity:["B","G"],cmc:1,layout:"modal_dfc",legalInCommander:!0,scryfallId:"03522b6b-31ec-4126-8885-5dbb2248688b",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03522b6b-31ec-4126-8885-5dbb2248688b.jpg?1783911227"},enrichmentStatus:"ok"},{id:"demo-card-35",name:"Reclaim",quantity:1,zone:"mainDeck",pageLowestPrice:.09,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/44411/6307ce500bd0b-o8c2g-i0x5w-9060405716307ce500bd52.jpg",pageManaCostSymbols:["G"],pageNamePt:"Restituir",enrichment:{name:"Reclaim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9",imageUrl:"https://cards.scryfall.io/normal/front/8/8/88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9.jpg?1783938318"},enrichmentStatus:"ok"},{id:"demo-card-36",name:"Golgari Charm",quantity:1,zone:"mainDeck",pageLowestPrice:.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db323c213d-kmw70-hpi54-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Amuleto Golgari",enrichment:{name:"Golgari Charm",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9d467e61-bbec-4cea-bd5d-f10555910c9d",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9d467e61-bbec-4cea-bd5d-f10555910c9d.jpg?1783933777"},enrichmentStatus:"ok"},{id:"demo-card-37",name:"Arcane Denial",quantity:1,zone:"mainDeck",pageLowestPrice:9.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b115af25b3-rl2h5-cqist-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Contradi\xE7\xE3o Arcana",enrichment:{name:"Arcane Denial",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"5eb843ef-b223-40d0-a461-54b16d188d0e",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5eb843ef-b223-40d0-a461-54b16d188d0e.jpg?1783903242"},enrichmentStatus:"ok"},{id:"demo-card-38",name:"Counterspell",quantity:1,zone:"mainDeck",pageLowestPrice:8.81,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66df474525acc-6ejt7-ag1t9-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["U","U"],pageNamePt:"Contram\xE1gica",enrichment:{name:"Counterspell",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4f616706-ec97-4923-bb1e-11a69fbaa1f8",imageUrl:"https://cards.scryfall.io/normal/front/4/f/4f616706-ec97-4923-bb1e-11a69fbaa1f8.jpg?1783909630"},enrichmentStatus:"ok"},{id:"demo-card-39",name:"Abrupt Decay",quantity:1,zone:"mainDeck",pageLowestPrice:6.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480450/660c491e03d24-q04s9-h7xc8-eb39f987dd81dad7a11eb7db0dd02d75.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Degenera\xE7\xE3o Abrupta",enrichment:{name:"Abrupt Decay",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a8e328c6-3a84-49cf-a1a3-1d1e5373d274",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e328c6-3a84-49cf-a1a3-1d1e5373d274.jpg?1783936626"},enrichmentStatus:"ok"},{id:"demo-card-40",name:"Exsanguinate",quantity:1,zone:"mainDeck",pageLowestPrice:3.44,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d1f67b855-974zb-2oxwc-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["X","B","B"],pageNamePt:"Dessangrar",enrichment:{name:"Exsanguinate",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"f11d7311-4066-4a5d-ba28-9857fa707a0b",imageUrl:"https://cards.scryfall.io/normal/front/f/1/f11d7311-4066-4a5d-ba28-9857fa707a0b.jpg?1783909073"},enrichmentStatus:"ok"},{id:"demo-card-41",name:"Mana Leak",quantity:1,zone:"mainDeck",pageLowestPrice:.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b5d71e7bc14-stxrd-r2w9s-198835229162b5d71e7bc5b.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Fuga de Mana",enrichment:{name:"Mana Leak",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"179236d9-6fe2-4db6-bdfb-f851e8d531a2",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179236d9-6fe2-4db6-bdfb-f851e8d531a2.jpg?1783921915"},enrichmentStatus:"ok"},{id:"demo-card-42",name:"Midnight Tilling",quantity:1,zone:"mainDeck",pageLowestPrice:.1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695eabd973a33-6rsg3-te8vf-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Midnight Tilling",enrichment:{name:"Midnight Tilling",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"c5112bbf-752c-41e7-9c61-4c81e6a77463",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c5112bbf-752c-41e7-9c61-4c81e6a77463.jpg?1783904434"},enrichmentStatus:"ok"},{id:"demo-card-43",name:"Negate",quantity:1,zone:"mainDeck",pageLowestPrice:.05,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480900/69962818158ac-trmja-qbvey-80df8cb6bc679d01878360ae57f00e66.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Negar",enrichment:{name:"Negate",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"52d58fe4-6070-4022-9cd7-c35a11b44525",imageUrl:"https://cards.scryfall.io/normal/front/5/2/52d58fe4-6070-4022-9cd7-c35a11b44525.jpg?1783904112"},enrichmentStatus:"ok"},{id:"demo-card-44",name:"Lose Focus",quantity:1,zone:"mainDeck",pageLowestPrice:1.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b68ab209ecd-lcr49-j0mzw-210258255160b68ab209f24.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Perder o Foco",enrichment:{name:"Lose Focus",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"985bdb0c-ce6c-4506-8163-76f3b2fdf5fb",imageUrl:"https://cards.scryfall.io/normal/front/9/8/985bdb0c-ce6c-4506-8163-76f3b2fdf5fb.jpg?1783926877"},enrichmentStatus:"ok"},{id:"demo-card-45",name:"Tear Asunder",quantity:1,zone:"mainDeck",pageLowestPrice:2.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480784/686ec36d82091-dhybx-va6le-785a38bd45ce1afce3437167387b001b.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Rasgar em Dois",enrichment:{name:"Tear Asunder",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"e408c673-4a1f-45db-827a-75c501e1b3d6",imageUrl:"https://cards.scryfall.io/normal/front/e/4/e408c673-4a1f-45db-827a-75c501e1b3d6.jpg?1783906030"},enrichmentStatus:"ok"},{id:"demo-card-46",name:"Grisly Salvage",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc26a8e66-fknqr-gwvd4-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Salvamento Macabro",enrichment:{name:"Grisly Salvage",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"12a90f7a-28df-4017-b221-0e9234ff74a7",imageUrl:"https://cards.scryfall.io/normal/front/1/2/12a90f7a-28df-4017-b221-0e9234ff74a7.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-47",name:"Spider-Sense",quantity:1,zone:"mainDeck",pageLowestPrice:5.85,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480791/68b895ff98723-g7pvb-y8crs-3d26f9e7d29eaf5309e20e3f9fb4ce8d.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Spider-Sense",enrichment:{name:"Spider-Sense",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4499a25b-f4a5-4f2c-9ebd-bc68c7840b39",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4499a25b-f4a5-4f2c-9ebd-bc68c7840b39.jpg?1783905348"},enrichmentStatus:"ok"},{id:"demo-card-48",name:"Assassin's Trophy",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd9209b4d71-awurs-urlp8-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Trof\xE9u do Assassino",enrichment:{name:"Assassin's Trophy",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03.jpg?1783903757"},enrichmentStatus:"ok"},{id:"demo-card-49",name:"Dihada's Ploy",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b79e105afdd-tj2x0-98eo0-35850437960b79e105b036.jpg",pageManaCostSymbols:["1","U","B"],pageNamePt:"Ardil de Dihada",enrichment:{name:"Dihada's Ploy",typeLine:"Instant",colorIdentity:["B","U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9091e8dc-b546-4b74-9dc9-aef55f60d13a",imageUrl:"https://cards.scryfall.io/normal/front/9/0/9091e8dc-b546-4b74-9dc9-aef55f60d13a.jpg?1783926818"},enrichmentStatus:"ok"},{id:"demo-card-50",name:"Frantic Search",quantity:1,zone:"mainDeck",pageLowestPrice:8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480850/690bc549c5d2b-a6gsn-ajns2-fe263100baf80c78de94db91c0de5646.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Busca Fren\xE9tica",enrichment:{name:"Frantic Search",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"d8c5e52d-57ae-464b-8860-7dd39ebfef64",imageUrl:"https://cards.scryfall.io/normal/front/d/8/d8c5e52d-57ae-464b-8860-7dd39ebfef64.jpg?1783904806"},enrichmentStatus:"ok"},{id:"demo-card-51",name:"Confusticate and Bebother",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6ce655afc1b-ckrh0-y3841-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Confusticate and Bebother",enrichment:{name:"Confusticate and Bebother",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9de48690-e5ae-495a-addf-305f1db7ec21",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9de48690-e5ae-495a-addf-305f1db7ec21.jpg?1785496428"},enrichmentStatus:"ok"},{id:"demo-card-52",name:"Unwind",quantity:1,zone:"mainDeck",pageLowestPrice:3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/425127/5f42441739526-o9vz0f-qd1vfm-32bb90e8976aab5298d5da10fe66f21d.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Desenrolar",enrichment:{name:"Unwind",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"97da6607-9131-4f8b-8af3-63439a59b78b",imageUrl:"https://cards.scryfall.io/normal/front/9/7/97da6607-9131-4f8b-8af3-63439a59b78b.jpg?1783935018"},enrichmentStatus:"ok"},{id:"demo-card-53",name:"Dina's Guidance",quantity:1,zone:"mainDeck",pageLowestPrice:5.59,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d9428ee68d6-zdky5-thf8z-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Dina's Guidance",enrichment:{name:"Dina's Guidance",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"775c1e50-08a4-413f-ab0f-f1c2a79cfe94",imageUrl:"https://cards.scryfall.io/normal/front/7/7/775c1e50-08a4-413f-ab0f-f1c2a79cfe94.jpg?1783903646"},enrichmentStatus:"ok"},{id:"demo-card-54",name:"Buried Alive",quantity:1,zone:"mainDeck",pageLowestPrice:5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dacc66011e-e3y9j-mwlj2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Enterrado Vivo",enrichment:{name:"Buried Alive",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"76878b19-2916-4f3f-bee5-20846bc9e2db",imageUrl:"https://cards.scryfall.io/normal/front/7/6/76878b19-2916-4f3f-bee5-20846bc9e2db.jpg?1783911216"},enrichmentStatus:"ok"},{id:"demo-card-55",name:"Eldritch Evolution",quantity:1,zone:"mainDeck",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480623/67802efc09f3a-jg2x9-2w3xr-09935ff09e9040d2364f5de8eec7de52.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Evolu\xE7\xE3o Arcana",enrichment:{name:"Eldritch Evolution",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"606caf13-c0d3-4a61-9a1a-32f13b6448ab",imageUrl:"https://cards.scryfall.io/normal/front/6/0/606caf13-c0d3-4a61-9a1a-32f13b6448ab.jpg?1783908101"},enrichmentStatus:"ok"},{id:"demo-card-56",name:"Beast Within",quantity:1,zone:"mainDeck",pageLowestPrice:5.24,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b5128bc0b4-0c49l-8x2y7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Fera Interior",enrichment:{name:"Beast Within",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"400b43aa-c1d2-4435-b863-061f43889422",imageUrl:"https://cards.scryfall.io/normal/front/4/0/400b43aa-c1d2-4435-b863-061f43889422.jpg?1783903232"},enrichmentStatus:"ok"},{id:"demo-card-57",name:"Putrefy",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68eb51314-l06ko-rcapj-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Putrificar",enrichment:{name:"Putrefy",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc.jpg?1783904538"},enrichmentStatus:"ok"},{id:"demo-card-58",name:"Thirst for Discovery",quantity:1,zone:"mainDeck",pageLowestPrice:.39,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479876/6182cfc54c821-estij-s1h82-20362979276182cfc54c865.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Descoberta",enrichment:{name:"Thirst for Discovery",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1ea179e9-9c0d-46c1-9ee8-60be68e1f79c",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ea179e9-9c0d-46c1-9ee8-60be68e1f79c.jpg?1783924880"},enrichmentStatus:"ok"},{id:"demo-card-59",name:"Windfall",quantity:1,zone:"mainDeck",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dac7cc5a3a-rbmz6-zxb2r-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sorte Inesperada",enrichment:{name:"Windfall",typeLine:"Sorcery",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ce7113b-08f7-4584-b65f-a7b5caa90c2f",imageUrl:"https://cards.scryfall.io/normal/front/9/c/9ce7113b-08f7-4584-b65f-a7b5caa90c2f.jpg?1783911933"},enrichmentStatus:"ok"},{id:"demo-card-60",name:"Thirst for Identity",quantity:1,zone:"mainDeck",pageLowestPrice:.13,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696142e0663fe-4xvnb-crev4-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Thirst for Identity",enrichment:{name:"Thirst for Identity",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"c3949f8c-d1c5-45c2-80ed-a57f4f9af86e",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3949f8c-d1c5-45c2-80ed-a57f4f9af86e.jpg?1783904479"},enrichmentStatus:"ok"},{id:"demo-card-61",name:"Fact or Fiction",quantity:1,zone:"mainDeck",pageLowestPrice:.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480300/64e7a240d6b2b-jzy5w-e6z3g-185354827564e7a240d6b6a.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"Fato ou Fic\xE7\xE3o",enrichment:{name:"Fact or Fiction",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"04588d2f-9e90-4f83-b85e-67e4bc222a62",imageUrl:"https://cards.scryfall.io/normal/front/0/4/04588d2f-9e90-4f83-b85e-67e4bc222a62.jpg?1783915701"},enrichmentStatus:"ok"},{id:"demo-card-62",name:"Jarad's Orders",quantity:1,zone:"mainDeck",pageLowestPrice:1.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/326/62714f6edb704-50djm-yns81-145543165562714f6edb74b.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Ordens de Jarad",enrichment:{name:"Jarad's Orders",typeLine:"Sorcery",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"c59171ce-7dc6-4dd9-a124-3c2c3028d93d",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c59171ce-7dc6-4dd9-a124-3c2c3028d93d.jpg?1783940337"},enrichmentStatus:"ok"},{id:"demo-card-63",name:"Diabolic Tutor",quantity:1,zone:"mainDeck",pageLowestPrice:2.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dad026d2e6-nxh97-dplxg-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B","B"],pageNamePt:"Tutor Diab\xF3lico",enrichment:{name:"Diabolic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d650dd8c-edd8-44e4-ae95-aaaf84557a72",imageUrl:"https://cards.scryfall.io/normal/front/d/6/d650dd8c-edd8-44e4-ae95-aaaf84557a72.jpg?1783936288"},enrichmentStatus:"ok"},{id:"demo-card-64",name:"Harmonized Crescendo",quantity:1,zone:"mainDeck",pageLowestPrice:1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d729101702-1mxdo-4rlqb-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["4","U","U"],pageNamePt:"Harmonized Crescendo",enrichment:{name:"Harmonized Crescendo",typeLine:"Instant",colorIdentity:["U"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"2715e0c0-9913-4bea-9a42-ad1164f6130a",imageUrl:"https://cards.scryfall.io/normal/front/2/7/2715e0c0-9913-4bea-9a42-ad1164f6130a.jpg?1783904488"},enrichmentStatus:"ok"},{id:"demo-card-65",name:"Kindred Dominance",quantity:1,zone:"mainDeck",pageLowestPrice:19.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1168ee48e-295zn-wvrj7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["5","B","B"],pageNamePt:"Domin\xE2ncia da Estirpe",enrichment:{name:"Kindred Dominance",typeLine:"Sorcery",colorIdentity:["B"],cmc:7,layout:"normal",legalInCommander:!0,scryfallId:"f6cd7c08-f5d4-4bdc-a254-809d900b0fc3",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f6cd7c08-f5d4-4bdc-a254-809d900b0fc3.jpg?1783903243"},enrichmentStatus:"ok"},{id:"demo-card-66",name:"Dig Through Time",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd914f13066-l309u-s5bk7-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["6","U","U"],pageNamePt:"Revirar o Tempo",enrichment:{name:"Dig Through Time",typeLine:"Instant",colorIdentity:["U"],cmc:8,layout:"normal",legalInCommander:!0,scryfallId:"020939d6-72f0-4aa0-9ac2-d16cc896cd7f",imageUrl:"https://cards.scryfall.io/normal/front/0/2/020939d6-72f0-4aa0-9ac2-d16cc896cd7f.jpg?1783903792"},enrichmentStatus:"ok"},{id:"demo-card-67",name:"Sol Ring",quantity:1,zone:"mainDeck",pageLowestPrice:7.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e060f84-sencv-to1e9-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["1"],pageNamePt:"Anel Solar",enrichment:{name:"Sol Ring",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"91fdb56b-54d5-4272-8319-505ff987fe9b",imageUrl:"https://cards.scryfall.io/normal/front/9/1/91fdb56b-54d5-4272-8319-505ff987fe9b.jpg?1783903215"},enrichmentStatus:"ok"},{id:"demo-card-68",name:"Swiftfoot Boots",quantity:1,zone:"mainDeck",pageLowestPrice:11.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b128467b04-qug4s-1u5do-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Botas P\xE9-ligeiro",enrichment:{name:"Swiftfoot Boots",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"03f7e9fc-8e59-45c1-90fc-1d04d929b292",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03f7e9fc-8e59-45c1-90fc-1d04d929b292.jpg?1785759388"},enrichmentStatus:"ok"},{id:"demo-card-69",name:"Lightning Greaves",quantity:1,zone:"mainDeck",pageLowestPrice:24.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1273828fb-g2zxj-6ln8s-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Grevas Faiscantes",enrichment:{name:"Lightning Greaves",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b61634ae-05be-4b56-8ebb-9d4ade902e42",imageUrl:"https://cards.scryfall.io/normal/front/b/6/b61634ae-05be-4b56-8ebb-9d4ade902e42.jpg?1783903217"},enrichmentStatus:"ok"},{id:"demo-card-70",name:"Arcane Signet",quantity:1,zone:"mainDeck",pageLowestPrice:4.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90dea71cc-zfsq6-2lsrw-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["2"],pageNamePt:"Sinete Arcano",enrichment:{name:"Arcane Signet",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd.jpg?1783903222"},enrichmentStatus:"ok"},{id:"demo-card-71",name:"Umbral Mantle",quantity:1,zone:"mainDeck",pageLowestPrice:36.79,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/186/5f424339d123d-3o9md4-r6cyk9-eda80a3d5b344bc40f3bc04f65b7a357.jpg",pageManaCostSymbols:["3"],pageNamePt:"Manto Umbral",enrichment:{name:"Umbral Mantle",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"10e35711-aec9-4024-a2a6-9efff8c71df2",imageUrl:"https://cards.scryfall.io/normal/front/1/0/10e35711-aec9-4024-a2a6-9efff8c71df2.jpg?1783942708"},enrichmentStatus:"ok"},{id:"demo-card-72",name:"Wirewood Lodge",quantity:1,zone:"mainDeck",pageLowestPrice:15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/205/5f424345c959f-c06b39-6bl8fz-6faa8040da20ef399b63a72d0e4ab575.jpg",pageNamePt:"Cabana de Wirewood",enrichment:{name:"Wirewood Lodge",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"15a92571-1409-40c3-84c3-da01d6f1b104",imageUrl:"https://cards.scryfall.io/normal/front/1/5/15a92571-1409-40c3-84c3-da01d6f1b104.jpg?1783938770"},enrichmentStatus:"ok"},{id:"demo-card-73",name:"Path of Ancestry",quantity:1,zone:"mainDeck",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1362955f3-kbwmc-hl2wv-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Caminho da Ascend\xEAncia",enrichment:{name:"Path of Ancestry",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b1aaa7b0-1cac-4a92-b880-7ef1ac00618f",imageUrl:"https://cards.scryfall.io/normal/front/b/1/b1aaa7b0-1cac-4a92-b880-7ef1ac00618f.jpg?1785759407"},enrichmentStatus:"ok"},{id:"demo-card-74",name:"Woodland Cemetery",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92dece4c0-3wv0a-lfc7u-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Cemit\xE9rio da Floresta",enrichment:{name:"Woodland Cemetery",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8",imageUrl:"https://cards.scryfall.io/normal/front/4/d/4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8.jpg?1783903713"},enrichmentStatus:"ok"},{id:"demo-card-75",name:"Yavimaya Coast",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92e070809-6jy71-rz7kp-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Costa de Yavimaya",enrichment:{name:"Yavimaya Coast",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f4c1500b-1f4c-4d33-810c-25e3bb0a4666",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f4c1500b-1f4c-4d33-810c-25e3bb0a4666.jpg?1783903712"},enrichmentStatus:"ok"},{id:"demo-card-76",name:"Elven Passage",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db14f602-olw7t-sv758-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elven Passage",enrichment:{name:"Elven Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dd1fd2ab-2565-4798-a832-fc849df82f74",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd1fd2ab-2565-4798-a832-fc849df82f74.jpg?1785323319"},enrichmentStatus:"ok"},{id:"demo-card-77",name:"Elvenking's Halls",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db2ceca0-es14d-peqbd-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elvenking's Halls",enrichment:{name:"Elvenking's Halls",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"cd477096-41b1-4907-9cb3-852cb22c9ba2",imageUrl:"https://cards.scryfall.io/normal/front/c/d/cd477096-41b1-4907-9cb3-852cb22c9ba2.jpg?1785323590"},enrichmentStatus:"ok"},{id:"demo-card-78",name:"Forest",quantity:6,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f4244313d7fe-tbduo7-zfwcpv-cee631121c2ec9232f3a2f028ad5c89b.jpg",pageNamePt:"Floresta",enrichment:{name:"Forest",typeLine:"Basic Land \u2014 Forest",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dce15387-4114-4b3e-91aa-5b42b45c44ac",imageUrl:"https://cards.scryfall.io/normal/front/d/c/dce15387-4114-4b3e-91aa-5b42b45c44ac.jpg?1785981675"},enrichmentStatus:"ok"},{id:"demo-card-79",name:"Island",quantity:5,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424431e5c5b-5xrhej-hu0a89-5b69b9cb83065d403869739ae7f0995e.jpg",pageNamePt:"Ilha",enrichment:{name:"Island",typeLine:"Basic Land \u2014 Island",colorIdentity:["U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f3cc07cd-cc79-4745-b0b7-eade60175cc3",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3cc07cd-cc79-4745-b0b7-eade60175cc3.jpg?1785981645"},enrichmentStatus:"ok"},{id:"demo-card-80",name:"Tangled Islet",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92c999a0a-ur17g-01gcz-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Ilhota Emaranhada",enrichment:{name:"Tangled Islet",typeLine:"Land \u2014 Forest Island",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"bb1920f1-aab3-4066-8be9-029102886d03",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bb1920f1-aab3-4066-8be9-029102886d03.jpg?1783903717"},enrichmentStatus:"ok"},{id:"demo-card-81",name:"Vineglimmer Snarl",quantity:1,zone:"mainDeck",pageLowestPrice:1.54,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92d82bc0a-g40zm-0ugkh-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Liame da Luminovinha",enrichment:{name:"Vineglimmer Snarl",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"445bd162-b523-45f4-83d0-ffc702fc1fac",imageUrl:"https://cards.scryfall.io/normal/front/4/4/445bd162-b523-45f4-83d0-ffc702fc1fac.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-82",name:"Swamp",quantity:4,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424436a658a-0okjn9-47a69p-b337e84de8752b27eda3a12363109e80.jpg",pageNamePt:"P\xE2ntano",enrichment:{name:"Swamp",typeLine:"Basic Land \u2014 Swamp",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b7387103-1df1-4fd0-9e91-1544509792c7",imageUrl:"https://cards.scryfall.io/normal/front/b/7/b7387103-1df1-4fd0-9e91-1544509792c7.jpg?1785981659"},enrichmentStatus:"ok"},{id:"demo-card-83",name:"Rogue's Passage",quantity:1,zone:"mainDeck",pageLowestPrice:1.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92b762dc2-jq4au-7jl3p-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Passagem do Ladino",enrichment:{name:"Rogue's Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4493b62b-f354-47ff-9dcf-cc6e29de77c6",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4493b62b-f354-47ff-9dcf-cc6e29de77c6.jpg?1785497634"},enrichmentStatus:"ok"},{id:"demo-card-84",name:"Hinterland Harbor",quantity:1,zone:"mainDeck",pageLowestPrice:3.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b135c63659-7h1ny-xhcqa-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Porto do Interior",enrichment:{name:"Hinterland Harbor",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"892451a1-5527-4857-84f8-62028d147489",imageUrl:"https://cards.scryfall.io/normal/front/8/9/892451a1-5527-4857-84f8-62028d147489.jpg?1783903199"},enrichmentStatus:"ok"},{id:"demo-card-85",name:"Llanowar Wastes",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd929bbb94b-a4dil-ofsw3-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Regi\xF5es Agrestes de Llanowar",enrichment:{name:"Llanowar Wastes",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"266316d3-3bbc-4283-aab8-69629855909f",imageUrl:"https://cards.scryfall.io/normal/front/2/6/266316d3-3bbc-4283-aab8-69629855909f.jpg?1783903726"},enrichmentStatus:"ok"},{id:"demo-card-86",name:"Temple of Mystery",quantity:1,zone:"mainDeck",pageLowestPrice:.47,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92ce8451f-x25ms-6qwf5-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Templo do Mist\xE9rio",enrichment:{name:"Temple of Mystery",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"258077cf-edef-40fe-ab46-03c965ebe990",imageUrl:"https://cards.scryfall.io/normal/front/2/5/258077cf-edef-40fe-ab46-03c965ebe990.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-87",name:"Evolving Wilds",quantity:1,zone:"mainDeck",pageLowestPrice:.06,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b134dd0286-9az3v-w5ybi-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Terras em Desenvolvimento",enrichment:{name:"Evolving Wilds",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"c0318a48-30e4-4ef7-be3d-5e561c5ce428",imageUrl:"https://cards.scryfall.io/normal/front/c/0/c0318a48-30e4-4ef7-be3d-5e561c5ce428.jpg?1783903203"},enrichmentStatus:"ok"},{id:"demo-card-88",name:"Command Tower",quantity:1,zone:"mainDeck",pageLowestPrice:1.57,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e1ecee6-mqrtn-i3tse-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Torre de Comando",enrichment:{name:"Command Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"0548fb60-c843-4f8f-a029-6f10efc63a41",imageUrl:"https://cards.scryfall.io/normal/front/0/5/0548fb60-c843-4f8f-a029-6f10efc63a41.jpg?1783903206"},enrichmentStatus:"ok"},{id:"demo-card-89",name:"Analyze the Pollen",quantity:1,zone:"maybeboard",pageLowestPrice:2.52,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480392/65a6ec043713c-l2pxs-gwyih-c30f2eb234aa0038a1a2f2d3f9ea5c9c.jpg",pageManaCostSymbols:["G"],pageNamePt:"Analisar o P\xF3len",enrichment:{name:"Analyze the Pollen",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"5563967f-09fd-4ccf-8892-4dd0c2544c98",imageUrl:"https://cards.scryfall.io/normal/front/5/5/5563967f-09fd-4ccf-8892-4dd0c2544c98.jpg?1783912872"},enrichmentStatus:"ok"},{id:"demo-card-90",name:"Elves of Deep Shadow",quantity:1,zone:"maybeboard",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/225/5f424367c7f30-lytngh-aeksl5-87f5dbd386107733b6e9c28afac2fd25.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos das Sombras Profundas",enrichment:{name:"Elves of Deep Shadow",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6040ba5e-7042-4095-9000-89bcb8ce1ea6",imageUrl:"https://cards.scryfall.io/normal/front/6/0/6040ba5e-7042-4095-9000-89bcb8ce1ea6.jpg?1783940403"},enrichmentStatus:"ok"},{id:"demo-card-91",name:"Turn the Earth",quantity:1,zone:"maybeboard",pageLowestPrice:.3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479864/61378f0a0d10b-v8o5g-7rsa5-14673340061378f0a0d14a.jpg",pageManaCostSymbols:["G"],pageNamePt:"Revirar a Terra",enrichment:{name:"Turn the Earth",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"34076a93-9e8f-45d4-a1d7-31f40210a5b6",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34076a93-9e8f-45d4-a1d7-31f40210a5b6.jpg?1783925569"},enrichmentStatus:"ok"},{id:"demo-card-92",name:"Autumn's Veil",quantity:1,zone:"maybeboard",pageLowestPrice:2.7,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b49df5-o2ftwz-8vg0li-82aa4b0af34c2313a562076992e50aa3.jpg",pageManaCostSymbols:["G"],pageNamePt:"V\xE9u do Outono",enrichment:{name:"Autumn's Veil",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"b911fee0-c30b-4d68-a9e2-61c40ece68b0",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b911fee0-c30b-4d68-a9e2-61c40ece68b0.jpg?1783941063"},enrichmentStatus:"ok"},{id:"demo-card-93",name:"Auroral Procession",quantity:1,zone:"maybeboard",pageLowestPrice:.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480677/67dc631e7718c-e3mgl-vid1f-a9023aa77338fee36e1df9aa24ccc360.jpg",pageManaCostSymbols:["G","U"],pageNamePt:"Auroral Procession",enrichment:{name:"Auroral Procession",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"672f94ad-65d6-4c7d-925d-165ef264626f",imageUrl:"https://cards.scryfall.io/normal/front/6/7/672f94ad-65d6-4c7d-925d-165ef264626f.jpg?1783907327"},enrichmentStatus:"ok"},{id:"demo-card-94",name:"Urborg Elf",quantity:1,zone:"maybeboard",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/209/5f42435d76b8d-g7sy0w-gwry02-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Elfo de Urborg",enrichment:{name:"Urborg Elf",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1d8521bf-d026-4d26-831e-a2f253307c93",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8521bf-d026-4d26-831e-a2f253307c93.jpg?1783945338"},enrichmentStatus:"ok"},{id:"demo-card-95",name:"Marvin, Murderous Mimic",quantity:1,zone:"maybeboard",pageLowestPrice:18.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480556/66e0798cc0f0c-by5mx-wh481-09903de95ca8edf872f080cad8185917.jpg",pageManaCostSymbols:["2"],pageNamePt:"Marvin, Murderous Mimic",enrichment:{name:"Marvin, Murderous Mimic",typeLine:"Legendary Artifact Creature \u2014 Toy",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"66898970-b99b-48f2-9240-68c301c95500",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66898970-b99b-48f2-9240-68c301c95500.jpg?1783909431"},enrichmentStatus:"ok"},{id:"demo-card-96",name:"Lively Dirge",quantity:1,zone:"maybeboard",pageLowestPrice:16.71,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480447/6605ba84c92b4-x2dsq-ikoyx-8b7348065e7b65eeacb807363ff9592c.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"N\xEAnia Animada",enrichment:{name:"Lively Dirge",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"0c35a0d3-12f7-46f3-a6b3-02a490d45ca0",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0c35a0d3-12f7-46f3-a6b3-02a490d45ca0.jpg?1783911831"},enrichmentStatus:"ok"},{id:"demo-card-97",name:"Ripples of Undeath",quantity:1,zone:"maybeboard",pageLowestPrice:34.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66563cc94ae74-pj6na-swgxa-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Ondula\xE7\xF5es de Morte-Vida",enrichment:{name:"Ripples of Undeath",typeLine:"Enchantment",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a201d1bc-e3fe-4f59-bd48-3683996ac308",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a201d1bc-e3fe-4f59-bd48-3683996ac308.jpg?1783911276"},enrichmentStatus:"ok"},{id:"demo-card-98",name:"Likeness Looter",quantity:1,zone:"maybeboard",pageLowestPrice:9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480293/64dfb3635755b-oi3ef-2x0i9-60163185064dfb363575a6.jpg",pageManaCostSymbols:["U","B"],pageNamePt:"Saqueador de Semblantes",enrichment:{name:"Likeness Looter",typeLine:"Creature \u2014 Faerie Shapeshifter",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"2957472a-825e-4904-b7e8-62bef1cb432d",imageUrl:"https://cards.scryfall.io/normal/front/2/9/2957472a-825e-4904-b7e8-62bef1cb432d.jpg?1783915070"},enrichmentStatus:"ok"},{id:"demo-card-99",name:"Fauna Shaman",quantity:1,zone:"maybeboard",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480040/63656666720b6-6nsm9-bv5at-105385685163656666720fa.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Xam\xE3 da Fauna",enrichment:{name:"Fauna Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b8b906eb-3223-474c-9b74-eda2c280f9c5",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b8b906eb-3223-474c-9b74-eda2c280f9c5.jpg?1783920047"},enrichmentStatus:"ok"},{id:"demo-card-100",name:"Bridgeworks Battle",quantity:1,zone:"maybeboard",pageLowestPrice:3.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/6650e0e290066-b7v4m-l21n5-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Batalha na Ponte Suspensa",enrichment:{name:"Bridgeworks Battle // Tanglespan Bridgeworks",typeLine:"Sorcery // Land",colorIdentity:["G"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"ebef3db0-2b58-4581-a79c-fbca9a059e63",imageUrl:"https://cards.scryfall.io/normal/front/e/b/ebef3db0-2b58-4581-a79c-fbca9a059e63.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-101",name:"Confounding Riddle",quantity:1,zone:"maybeboard",pageLowestPrice:.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480326/653c004cb47c8-6mxya-91zwm-e3bebab5af4cf841773e957a08c286d6.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Charada Confusa",enrichment:{name:"Confounding Riddle",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"f2ae23db-c391-402c-9568-65447cada66e",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f2ae23db-c391-402c-9568-65447cada66e.jpg?1783913798"},enrichmentStatus:"ok"},{id:"demo-card-102",name:"Thirst for Meaning",quantity:1,zone:"maybeboard",pageLowestPrice:.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66e09c28c2f1b-6mvea-dojfr-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Significado",enrichment:{name:"Thirst for Meaning",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"b91bd773-b36b-4a7a-a9e4-3a07cff90646",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b91bd773-b36b-4a7a-a9e4-3a07cff90646.jpg?1783909622"},enrichmentStatus:"ok"},{id:"demo-card-103",name:"Dark Tutelage",quantity:1,zone:"maybeboard",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b35eee-ym4etd-5u6plq-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Tutela Sombria",enrichment:{name:"Dark Tutelage",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ec3dd9f-3969-4fd7-97f7-e9868eb19a64",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9ec3dd9f-3969-4fd7-97f7-e9868eb19a64.jpg?1783941817"},enrichmentStatus:"ok"},{id:"demo-card-104",name:"Silundi Vision",quantity:1,zone:"maybeboard",pageLowestPrice:4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479816/5f5657febce7f-l9whf-janc5-17443137605f5657febcec8.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Vis\xE3o de Silundi",enrichment:{name:"Silundi Vision // Silundi Isle",typeLine:"Instant // Land",colorIdentity:["U"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"11568cdf-6148-494c-8b98-f5ca5797d775",imageUrl:"https://cards.scryfall.io/normal/front/1/1/11568cdf-6148-494c-8b98-f5ca5797d775.jpg?1783929393"},enrichmentStatus:"ok"},{id:"demo-card-105",name:"Oakhame Adversary",quantity:1,zone:"maybeboard",pageLowestPrice:.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db21d9eefa-fq71c-r8ct3-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Advers\xE1rio de Carvalh\xE2ndia",enrichment:{name:"Oakhame Adversary",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"9fb4e77f-e189-4ad3-9fca-8da04289e396",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fb4e77f-e189-4ad3-9fca-8da04289e396.jpg?1783932606"},enrichmentStatus:"ok"},{id:"demo-card-106",name:"Gifts Ungiven",quantity:1,zone:"maybeboard",pageLowestPrice:20,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b1dfdcd6b95-4y1vu-q24yo-213157069562b1dfdcd6bde.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"D\xE1diva Retirada",enrichment:{name:"Gifts Ungiven",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"cc950b6c-0346-4939-b36b-9f10a75f7a32",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc950b6c-0346-4939-b36b-9f10a75f7a32.jpg?1783921916"},enrichmentStatus:"ok"},{id:"demo-card-107",name:"Final Parting",quantity:1,zone:"maybeboard",pageLowestPrice:5.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480263/64bac362d6605-5ugzv-gurhi-134797155264bac362d664f.jpg",pageManaCostSymbols:["3","B","B"],pageNamePt:"Despedida Final",enrichment:{name:"Final Parting",typeLine:"Sorcery",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"94f24b7c-4952-4abc-aaba-22a529012468",imageUrl:"https://cards.scryfall.io/normal/front/9/4/94f24b7c-4952-4abc-aaba-22a529012468.jpg?1783915675"},enrichmentStatus:"ok"},{id:"demo-card-108",name:"Izoni, Thousand-Eyed",quantity:1,zone:"maybeboard",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480483/665a046b70729-iyz5a-ldofe-2d207dccf740160b346964cd929616a2.jpg",pageManaCostSymbols:["2","B","B","G","G"],pageNamePt:"Izoni dos Mil Olhos",enrichment:{name:"Izoni, Thousand-Eyed",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"75955b0e-12d6-40ba-aab5-b7b7e2bde121",imageUrl:"https://cards.scryfall.io/normal/front/7/5/75955b0e-12d6-40ba-aab5-b7b7e2bde121.jpg?1783934132"},enrichmentStatus:"ok"}];function hh(){return gh.map(e=>({...e}))}function yh(){let[e,t]=(0,kc.useState)(()=>hh()),n=ph,[r,a]=(0,kc.useState)();function o(u,g){let h=ih(e,u,g);if(h.error){a({zone:g,message:h.error});return}a(void 0),t(h.cards)}function i(u,g){t(h=>lh(h,u,g))}function l(u,g){t(h=>sh(h,u,g))}function s(u){t(g=>dh(g,u))}function d(u,g,h){t(x=>ch(x,u,g,h))}function m(){t(u=>uh(u))}return{cards:e,pageStatus:"ok",format:n,zoneError:r,moveCard:o,setQuantity:i,setPrice:l,removeCard:s,reorderWithinGroup:d,clearCustomOrder:m}}var vh=P(te(),1);function tx(e){return e==="comandante"||e==="comandanteParceiro"?"mainDeck":e}var nx=["sideboard","maybeboard"];function bh(){let[e,t]=(0,vh.useState)(()=>new Set(nx));function n(a){t(o=>{let i=new Set(o);return i.has(a)?i.delete(a):i.add(a),i})}function r(a){let o=tx(a);t(i=>{if(!i.has(o))return i;let l=new Set(i);return l.delete(o),l})}return{collapsedZones:e,toggleZoneCollapsed:n,expandZoneOf:r}}var ee=P(M(),1);function xh(){let{cards:e,format:t,zoneError:n,moveCard:r,setQuantity:a,setPrice:o,removeCard:i,reorderWithinGroup:l,clearCustomOrder:s}=yh(),d="en",[m,u]=(0,ut.useState)("list"),[g,h]=(0,ut.useState)("type"),[x,v]=(0,ut.useState)("cmc"),[I,f]=(0,ut.useState)(ta),[c,p]=(0,ut.useState)(),{collapsedZones:y,toggleZoneCollapsed:w,expandZoneOf:C}=bh(),[k,_]=(0,ut.useState)(),N=(0,ut.useCallback)(()=>_(void 0),[]),L=ag(),E=(0,ut.useRef)(!1),j=(0,ut.useCallback)((z,G,fe)=>{E.current||_({card:z,x:G,y:fe})},[]),F=Ig(e,t),{budget:ke,legality:Pe}=F,Ct=e.some(z=>z.customOrder!==void 0);function me(z){E.current=!0,p(z.active.data.current?.card)}function _t(z,G){r(z,G),C(G)}function Te(z){E.current=!1,p(void 0);let G=gg(z,e,g,x,d,ho(z.active.rect?.current?.translated,z.over?.rect,hc(m)));G.kind==="move"?(_t(G.cardId,G.toZone),G.place&&l(G.place.groupingAxis,G.place.groupKey,G.place.orderedCardIds)):G.kind==="reorder"&&l(G.groupingAxis,G.groupKey,G.orderedCardIds)}return(0,ee.jsxs)("div",{className:"lmde-tab",children:[(0,ee.jsxs)("header",{className:"lmde-tab__header",children:[(0,ee.jsx)("h1",{className:"lmde-tab__wordmark",children:"Deckbuilder Enhancer"}),(0,ee.jsx)("span",{className:"lmde-demo__badge",children:"Live Demo"})]}),(0,ee.jsxs)("div",{className:"lmde-deckbar",children:[(0,ee.jsxs)("div",{className:"lmde-deckbar__title",children:[(0,ee.jsx)("span",{className:"lmde-deckbar__name",children:"Deck de demonstra\xE7\xE3o"}),(0,ee.jsx)("span",{className:"lmde-deckbar__format",children:t.label})]}),(0,ee.jsxs)("div",{className:"lmde-deckbar__checks",children:[(0,ee.jsx)(oh,{budget:F.budget,value:F.value}),(0,ee.jsx)(th,{legality:Pe,format:t})]})]}),(0,ee.jsxs)("div",{className:"lmde-tab__body",children:[(0,ee.jsx)(Jg,{filter:I,onFilterChange:f,viewMode:m,onViewModeChange:u,groupingAxis:g,onGroupingAxisChange:h,sortAxis:x,onSortAxisChange:z=>{z!==x&&Ct&&s(),v(z)},showResync:Ct,onResync:()=>{Ct&&s()}}),(0,ee.jsxs)(Kp,{sensors:L,collisionDetection:Jp,onDragStart:me,onDragEnd:Te,onDragCancel:()=>{E.current=!1,p(void 0)},children:[(0,ee.jsx)(Yg,{cards:e,zoneError:n,illegalCardIds:Pe.illegalCardIds,isDeckOverBudget:ke?.isOverCap??!1,viewMode:m,groupingAxis:g,sortAxis:x,sortNameLanguage:d,nameLanguage:d,filter:I,collapsedZones:y,hasCommander:t.cardCountCap!==void 0,onToggleCollapse:w,onQuantityChange:a,onRemoveCard:i,onPriceChange:o,onCardContextMenu:j}),(0,ee.jsx)(tg,{}),(0,ee.jsx)(Xp,{dropAnimation:null,children:c&&(m!=="list"?(0,ee.jsx)(kl,{card:c,nameLanguage:d,variant:yc(m),dragOverlay:!0,className:"lmde-drag-overlay"}):(0,ee.jsx)(wl,{card:c,nameLanguage:d,dragOverlay:!0,className:"lmde-drag-overlay"}))})]})]}),k&&(0,ee.jsx)(Mg,{card:k.card,x:k.x,y:k.y,nameLanguage:d,onMove:_t,onRemove:i,onQuantityChange:a,onClose:N})]})}var wh=`/*\r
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
  /* "Visualiza\xE7\xE3o", "Agrupar por" and "Ordenar por" stay for screen\r
     readers only, so the selects take less room. */\r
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
  /* Beside "Filtros", then wrapping to the next row. */\r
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
`;var Sh=P(M(),1),_h=document.createElement("style");_h.textContent=wh;document.head.appendChild(_h);var kh=document.getElementById("root");kh&&(0,Ch.createRoot)(kh).render((0,Sh.jsx)(xh,{}));})();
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
