"use strict";(()=>{var gb=Object.create;var wu=Object.defineProperty;var pb=Object.getOwnPropertyDescriptor;var fb=Object.getOwnPropertyNames;var hb=Object.getPrototypeOf,yb=Object.prototype.hasOwnProperty;var aa=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}};var bb=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of fb(t))!yb.call(e,r)&&r!==a&&wu(e,r,{get:()=>t[r],enumerable:!(n=pb(t,r))||n.enumerable});return e};var E=(e,t,a)=>(a=e!=null?gb(hb(e)):{},bb(t||!e||!e.__esModule?wu(a,"default",{value:e,enumerable:!0}):a,e));var Ru=aa(O=>{"use strict";var Pr=Symbol.for("react.element"),vb=Symbol.for("react.portal"),_b=Symbol.for("react.fragment"),wb=Symbol.for("react.strict_mode"),xb=Symbol.for("react.profiler"),kb=Symbol.for("react.provider"),Cb=Symbol.for("react.context"),Sb=Symbol.for("react.forward_ref"),Ib=Symbol.for("react.suspense"),Lb=Symbol.for("react.memo"),Db=Symbol.for("react.lazy"),xu=Symbol.iterator;function Eb(e){return e===null||typeof e!="object"?null:(e=xu&&e[xu]||e["@@iterator"],typeof e=="function"?e:null)}var Su={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Iu=Object.assign,Lu={};function Un(e,t,a){this.props=e,this.context=t,this.refs=Lu,this.updater=a||Su}Un.prototype.isReactComponent={};Un.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Un.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Du(){}Du.prototype=Un.prototype;function os(e,t,a){this.props=e,this.context=t,this.refs=Lu,this.updater=a||Su}var is=os.prototype=new Du;is.constructor=os;Iu(is,Un.prototype);is.isPureReactComponent=!0;var ku=Array.isArray,Eu=Object.prototype.hasOwnProperty,ss={current:null},Mu={key:!0,ref:!0,__self:!0,__source:!0};function Nu(e,t,a){var n,r={},l=null,o=null;if(t!=null)for(n in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(l=""+t.key),t)Eu.call(t,n)&&!Mu.hasOwnProperty(n)&&(r[n]=t[n]);var i=arguments.length-2;if(i===1)r.children=a;else if(1<i){for(var s=Array(i),d=0;d<i;d++)s[d]=arguments[d+2];r.children=s}if(e&&e.defaultProps)for(n in i=e.defaultProps,i)r[n]===void 0&&(r[n]=i[n]);return{$$typeof:Pr,type:e,key:l,ref:o,props:r,_owner:ss.current}}function Mb(e,t){return{$$typeof:Pr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function ds(e){return typeof e=="object"&&e!==null&&e.$$typeof===Pr}function Nb(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var Cu=/\/+/g;function ls(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Nb(""+e.key):t.toString(36)}function Wl(e,t,a,n,r){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(l){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Pr:case vb:o=!0}}if(o)return o=e,r=r(o),e=n===""?"."+ls(o,0):n,ku(r)?(a="",e!=null&&(a=e.replace(Cu,"$&/")+"/"),Wl(r,t,a,"",function(d){return d})):r!=null&&(ds(r)&&(r=Mb(r,a+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Cu,"$&/")+"/")+e)),t.push(r)),1;if(o=0,n=n===""?".":n+":",ku(e))for(var i=0;i<e.length;i++){l=e[i];var s=n+ls(l,i);o+=Wl(l,t,a,s,r)}else if(s=Eb(e),typeof s=="function")for(e=s.call(e),i=0;!(l=e.next()).done;)l=l.value,s=n+ls(l,i++),o+=Wl(l,t,a,s,r);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function Hl(e,t,a){if(e==null)return e;var n=[],r=0;return Wl(e,n,"","",function(l){return t.call(a,l,r++)}),n}function Pb(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a)},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var je={current:null},Kl={transition:null},Rb={ReactCurrentDispatcher:je,ReactCurrentBatchConfig:Kl,ReactCurrentOwner:ss};function Pu(){throw Error("act(...) is not supported in production builds of React.")}O.Children={map:Hl,forEach:function(e,t,a){Hl(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Hl(e,function(){t++}),t},toArray:function(e){return Hl(e,function(t){return t})||[]},only:function(e){if(!ds(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};O.Component=Un;O.Fragment=_b;O.Profiler=xb;O.PureComponent=os;O.StrictMode=wb;O.Suspense=Ib;O.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Rb;O.act=Pu;O.cloneElement=function(e,t,a){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var n=Iu({},e.props),r=e.key,l=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,o=ss.current),t.key!==void 0&&(r=""+t.key),e.type&&e.type.defaultProps)var i=e.type.defaultProps;for(s in t)Eu.call(t,s)&&!Mu.hasOwnProperty(s)&&(n[s]=t[s]===void 0&&i!==void 0?i[s]:t[s])}var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){i=Array(s);for(var d=0;d<s;d++)i[d]=arguments[d+2];n.children=i}return{$$typeof:Pr,type:e.type,key:r,ref:l,props:n,_owner:o}};O.createContext=function(e){return e={$$typeof:Cb,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:kb,_context:e},e.Consumer=e};O.createElement=Nu;O.createFactory=function(e){var t=Nu.bind(null,e);return t.type=e,t};O.createRef=function(){return{current:null}};O.forwardRef=function(e){return{$$typeof:Sb,render:e}};O.isValidElement=ds;O.lazy=function(e){return{$$typeof:Db,_payload:{_status:-1,_result:e},_init:Pb}};O.memo=function(e,t){return{$$typeof:Lb,type:e,compare:t===void 0?null:t}};O.startTransition=function(e){var t=Kl.transition;Kl.transition={};try{e()}finally{Kl.transition=t}};O.unstable_act=Pu;O.useCallback=function(e,t){return je.current.useCallback(e,t)};O.useContext=function(e){return je.current.useContext(e)};O.useDebugValue=function(){};O.useDeferredValue=function(e){return je.current.useDeferredValue(e)};O.useEffect=function(e,t){return je.current.useEffect(e,t)};O.useId=function(){return je.current.useId()};O.useImperativeHandle=function(e,t,a){return je.current.useImperativeHandle(e,t,a)};O.useInsertionEffect=function(e,t){return je.current.useInsertionEffect(e,t)};O.useLayoutEffect=function(e,t){return je.current.useLayoutEffect(e,t)};O.useMemo=function(e,t){return je.current.useMemo(e,t)};O.useReducer=function(e,t,a){return je.current.useReducer(e,t,a)};O.useRef=function(e){return je.current.useRef(e)};O.useState=function(e){return je.current.useState(e)};O.useSyncExternalStore=function(e,t,a){return je.current.useSyncExternalStore(e,t,a)};O.useTransition=function(){return je.current.useTransition()};O.version="18.3.1"});var B=aa((qw,Tu)=>{"use strict";Tu.exports=Ru()});var $u=aa(Z=>{"use strict";function gs(e,t){var a=e.length;e.push(t);e:for(;0<a;){var n=a-1>>>1,r=e[n];if(0<Zl(r,t))e[n]=t,e[a]=r,a=n;else break e}}function It(e){return e.length===0?null:e[0]}function Ql(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var n=0,r=e.length,l=r>>>1;n<l;){var o=2*(n+1)-1,i=e[o],s=o+1,d=e[s];if(0>Zl(i,a))s<r&&0>Zl(d,i)?(e[n]=d,e[s]=a,n=s):(e[n]=i,e[o]=a,n=o);else if(s<r&&0>Zl(d,a))e[n]=d,e[s]=a,n=s;else break e}}return t}function Zl(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(zu=performance,Z.unstable_now=function(){return zu.now()}):(cs=Date,Uu=cs.now(),Z.unstable_now=function(){return cs.now()-Uu});var zu,cs,Uu,jt=[],ka=[],Tb=1,ht=null,Ne=3,Xl=!1,Qa=!1,Tr=!1,ju=typeof setTimeout=="function"?setTimeout:null,Bu=typeof clearTimeout=="function"?clearTimeout:null,Au=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function ps(e){for(var t=It(ka);t!==null;){if(t.callback===null)Ql(ka);else if(t.startTime<=e)Ql(ka),t.sortIndex=t.expirationTime,gs(jt,t);else break;t=It(ka)}}function fs(e){if(Tr=!1,ps(e),!Qa)if(It(jt)!==null)Qa=!0,ys(hs);else{var t=It(ka);t!==null&&bs(fs,t.startTime-e)}}function hs(e,t){Qa=!1,Tr&&(Tr=!1,Bu(zr),zr=-1),Xl=!0;var a=Ne;try{for(ps(t),ht=It(jt);ht!==null&&(!(ht.expirationTime>t)||e&&!qu());){var n=ht.callback;if(typeof n=="function"){ht.callback=null,Ne=ht.priorityLevel;var r=n(ht.expirationTime<=t);t=Z.unstable_now(),typeof r=="function"?ht.callback=r:ht===It(jt)&&Ql(jt),ps(t)}else Ql(jt);ht=It(jt)}if(ht!==null)var l=!0;else{var o=It(ka);o!==null&&bs(fs,o.startTime-t),l=!1}return l}finally{ht=null,Ne=a,Xl=!1}}var Jl=!1,Yl=null,zr=-1,Gu=5,Fu=-1;function qu(){return!(Z.unstable_now()-Fu<Gu)}function us(){if(Yl!==null){var e=Z.unstable_now();Fu=e;var t=!0;try{t=Yl(!0,e)}finally{t?Rr():(Jl=!1,Yl=null)}}else Jl=!1}var Rr;typeof Au=="function"?Rr=function(){Au(us)}:typeof MessageChannel<"u"?(ms=new MessageChannel,Ou=ms.port2,ms.port1.onmessage=us,Rr=function(){Ou.postMessage(null)}):Rr=function(){ju(us,0)};var ms,Ou;function ys(e){Yl=e,Jl||(Jl=!0,Rr())}function bs(e,t){zr=ju(function(){e(Z.unstable_now())},t)}Z.unstable_IdlePriority=5;Z.unstable_ImmediatePriority=1;Z.unstable_LowPriority=4;Z.unstable_NormalPriority=3;Z.unstable_Profiling=null;Z.unstable_UserBlockingPriority=2;Z.unstable_cancelCallback=function(e){e.callback=null};Z.unstable_continueExecution=function(){Qa||Xl||(Qa=!0,ys(hs))};Z.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Gu=0<e?Math.floor(1e3/e):5};Z.unstable_getCurrentPriorityLevel=function(){return Ne};Z.unstable_getFirstCallbackNode=function(){return It(jt)};Z.unstable_next=function(e){switch(Ne){case 1:case 2:case 3:var t=3;break;default:t=Ne}var a=Ne;Ne=t;try{return e()}finally{Ne=a}};Z.unstable_pauseExecution=function(){};Z.unstable_requestPaint=function(){};Z.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=Ne;Ne=e;try{return t()}finally{Ne=a}};Z.unstable_scheduleCallback=function(e,t,a){var n=Z.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=a+r,e={id:Tb++,callback:t,priorityLevel:e,startTime:a,expirationTime:r,sortIndex:-1},a>n?(e.sortIndex=a,gs(ka,e),It(jt)===null&&e===It(ka)&&(Tr?(Bu(zr),zr=-1):Tr=!0,bs(fs,a-n))):(e.sortIndex=r,gs(jt,e),Qa||Xl||(Qa=!0,ys(hs))),e};Z.unstable_shouldYield=qu;Z.unstable_wrapCallback=function(e){var t=Ne;return function(){var a=Ne;Ne=t;try{return e.apply(this,arguments)}finally{Ne=a}}}});var Hu=aa((Vw,Vu)=>{"use strict";Vu.exports=$u()});var Yp=aa(st=>{"use strict";var zb=B(),ot=Hu();function I(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,a=1;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Jm=new Set,nl={};function un(e,t){nr(e,t),nr(e+"Capture",t)}function nr(e,t){for(nl[e]=t,e=0;e<t.length;e++)Jm.add(t[e])}var sa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Gs=Object.prototype.hasOwnProperty,Ub=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Wu={},Ku={};function Ab(e){return Gs.call(Ku,e)?!0:Gs.call(Wu,e)?!1:Ub.test(e)?Ku[e]=!0:(Wu[e]=!0,!1)}function Ob(e,t,a,n){if(a!==null&&a.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:a!==null?!a.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function jb(e,t,a,n){if(t===null||typeof t>"u"||Ob(e,t,a,n))return!0;if(n)return!1;if(a!==null)switch(a.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Fe(e,t,a,n,r,l,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=r,this.mustUseProperty=a,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=o}var Ee={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Ee[e]=new Fe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Ee[t]=new Fe(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Ee[e]=new Fe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Ee[e]=new Fe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Ee[e]=new Fe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Ee[e]=new Fe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Ee[e]=new Fe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Ee[e]=new Fe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Ee[e]=new Fe(e,5,!1,e.toLowerCase(),null,!1,!1)});var Rd=/[\-:]([a-z])/g;function Td(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Rd,Td);Ee[t]=new Fe(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Rd,Td);Ee[t]=new Fe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Rd,Td);Ee[t]=new Fe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Ee[e]=new Fe(e,1,!1,e.toLowerCase(),null,!1,!1)});Ee.xlinkHref=new Fe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Ee[e]=new Fe(e,1,!1,e.toLowerCase(),null,!0,!0)});function zd(e,t,a,n){var r=Ee.hasOwnProperty(t)?Ee[t]:null;(r!==null?r.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(jb(t,a,r,n)&&(a=null),n||r===null?Ab(t)&&(a===null?e.removeAttribute(t):e.setAttribute(t,""+a)):r.mustUseProperty?e[r.propertyName]=a===null?r.type===3?!1:"":a:(t=r.attributeName,n=r.attributeNamespace,a===null?e.removeAttribute(t):(r=r.type,a=r===3||r===4&&a===!0?"":""+a,n?e.setAttributeNS(n,t,a):e.setAttribute(t,a))))}var ma=zb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,eo=Symbol.for("react.element"),jn=Symbol.for("react.portal"),Bn=Symbol.for("react.fragment"),Ud=Symbol.for("react.strict_mode"),Fs=Symbol.for("react.profiler"),eg=Symbol.for("react.provider"),tg=Symbol.for("react.context"),Ad=Symbol.for("react.forward_ref"),qs=Symbol.for("react.suspense"),$s=Symbol.for("react.suspense_list"),Od=Symbol.for("react.memo"),Sa=Symbol.for("react.lazy"),ag=Symbol.for("react.offscreen"),Zu=Symbol.iterator;function Ur(e){return e===null||typeof e!="object"?null:(e=Zu&&e[Zu]||e["@@iterator"],typeof e=="function"?e:null)}var re=Object.assign,vs;function $r(e){if(vs===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);vs=t&&t[1]||""}return`
`+vs+e}var _s=!1;function ws(e,t){if(!e||_s)return"";_s=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var n=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){n=d}e.call(t.prototype)}else{try{throw Error()}catch(d){n=d}e()}}catch(d){if(d&&n&&typeof d.stack=="string"){for(var r=d.stack.split(`
`),l=n.stack.split(`
`),o=r.length-1,i=l.length-1;1<=o&&0<=i&&r[o]!==l[i];)i--;for(;1<=o&&0<=i;o--,i--)if(r[o]!==l[i]){if(o!==1||i!==1)do if(o--,i--,0>i||r[o]!==l[i]){var s=`
`+r[o].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=o&&0<=i);break}}}finally{_s=!1,Error.prepareStackTrace=a}return(e=e?e.displayName||e.name:"")?$r(e):""}function Bb(e){switch(e.tag){case 5:return $r(e.type);case 16:return $r("Lazy");case 13:return $r("Suspense");case 19:return $r("SuspenseList");case 0:case 2:case 15:return e=ws(e.type,!1),e;case 11:return e=ws(e.type.render,!1),e;case 1:return e=ws(e.type,!0),e;default:return""}}function Vs(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Bn:return"Fragment";case jn:return"Portal";case Fs:return"Profiler";case Ud:return"StrictMode";case qs:return"Suspense";case $s:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case tg:return(e.displayName||"Context")+".Consumer";case eg:return(e._context.displayName||"Context")+".Provider";case Ad:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Od:return t=e.displayName||null,t!==null?t:Vs(e.type)||"Memo";case Sa:t=e._payload,e=e._init;try{return Vs(e(t))}catch{}}return null}function Gb(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Vs(t);case 8:return t===Ud?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ja(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ng(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Fb(e){var t=ng(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,l=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(o){n=""+o,l.call(this,o)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(o){n=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function to(e){e._valueTracker||(e._valueTracker=Fb(e))}function rg(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=ng(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function Mo(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Hs(e,t){var a=t.checked;return re({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??e._wrapperState.initialChecked})}function Yu(e,t){var a=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;a=ja(t.value!=null?t.value:a),e._wrapperState={initialChecked:n,initialValue:a,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function lg(e,t){t=t.checked,t!=null&&zd(e,"checked",t,!1)}function Ws(e,t){lg(e,t);var a=ja(t.value),n=t.type;if(a!=null)n==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+a):e.value!==""+a&&(e.value=""+a);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ks(e,t.type,a):t.hasOwnProperty("defaultValue")&&Ks(e,t.type,ja(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Qu(e,t,a){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,a||t===e.value||(e.value=t),e.defaultValue=t}a=e.name,a!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,a!==""&&(e.name=a)}function Ks(e,t,a){(t!=="number"||Mo(e.ownerDocument)!==e)&&(a==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+a&&(e.defaultValue=""+a))}var Vr=Array.isArray;function Qn(e,t,a,n){if(e=e.options,t){t={};for(var r=0;r<a.length;r++)t["$"+a[r]]=!0;for(a=0;a<e.length;a++)r=t.hasOwnProperty("$"+e[a].value),e[a].selected!==r&&(e[a].selected=r),r&&n&&(e[a].defaultSelected=!0)}else{for(a=""+ja(a),t=null,r=0;r<e.length;r++){if(e[r].value===a){e[r].selected=!0,n&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function Zs(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(I(91));return re({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Xu(e,t){var a=t.value;if(a==null){if(a=t.children,t=t.defaultValue,a!=null){if(t!=null)throw Error(I(92));if(Vr(a)){if(1<a.length)throw Error(I(93));a=a[0]}t=a}t==null&&(t=""),a=t}e._wrapperState={initialValue:ja(a)}}function og(e,t){var a=ja(t.value),n=ja(t.defaultValue);a!=null&&(a=""+a,a!==e.value&&(e.value=a),t.defaultValue==null&&e.defaultValue!==a&&(e.defaultValue=a)),n!=null&&(e.defaultValue=""+n)}function Ju(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function ig(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ys(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?ig(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ao,sg=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,a,n,r){MSApp.execUnsafeLocalFunction(function(){return e(t,a,n,r)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(ao=ao||document.createElement("div"),ao.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=ao.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function rl(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Kr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},qb=["Webkit","ms","Moz","O"];Object.keys(Kr).forEach(function(e){qb.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Kr[t]=Kr[e]})});function dg(e,t,a){return t==null||typeof t=="boolean"||t===""?"":a||typeof t!="number"||t===0||Kr.hasOwnProperty(e)&&Kr[e]?(""+t).trim():t+"px"}function cg(e,t){e=e.style;for(var a in t)if(t.hasOwnProperty(a)){var n=a.indexOf("--")===0,r=dg(a,t[a],n);a==="float"&&(a="cssFloat"),n?e.setProperty(a,r):e[a]=r}}var $b=re({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Qs(e,t){if(t){if($b[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(I(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(I(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(I(61))}if(t.style!=null&&typeof t.style!="object")throw Error(I(62))}}function Xs(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Js=null;function jd(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ed=null,Xn=null,Jn=null;function em(e){if(e=xl(e)){if(typeof ed!="function")throw Error(I(280));var t=e.stateNode;t&&(t=ri(t),ed(e.stateNode,e.type,t))}}function ug(e){Xn?Jn?Jn.push(e):Jn=[e]:Xn=e}function mg(){if(Xn){var e=Xn,t=Jn;if(Jn=Xn=null,em(e),t)for(e=0;e<t.length;e++)em(t[e])}}function gg(e,t){return e(t)}function pg(){}var xs=!1;function fg(e,t,a){if(xs)return e(t,a);xs=!0;try{return gg(e,t,a)}finally{xs=!1,(Xn!==null||Jn!==null)&&(pg(),mg())}}function ll(e,t){var a=e.stateNode;if(a===null)return null;var n=ri(a);if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(I(231,t,typeof a));return a}var td=!1;if(sa)try{An={},Object.defineProperty(An,"passive",{get:function(){td=!0}}),window.addEventListener("test",An,An),window.removeEventListener("test",An,An)}catch{td=!1}var An;function Vb(e,t,a,n,r,l,o,i,s){var d=Array.prototype.slice.call(arguments,3);try{t.apply(a,d)}catch(c){this.onError(c)}}var Zr=!1,No=null,Po=!1,ad=null,Hb={onError:function(e){Zr=!0,No=e}};function Wb(e,t,a,n,r,l,o,i,s){Zr=!1,No=null,Vb.apply(Hb,arguments)}function Kb(e,t,a,n,r,l,o,i,s){if(Wb.apply(this,arguments),Zr){if(Zr){var d=No;Zr=!1,No=null}else throw Error(I(198));Po||(Po=!0,ad=d)}}function mn(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function hg(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function tm(e){if(mn(e)!==e)throw Error(I(188))}function Zb(e){var t=e.alternate;if(!t){if(t=mn(e),t===null)throw Error(I(188));return t!==e?null:e}for(var a=e,n=t;;){var r=a.return;if(r===null)break;var l=r.alternate;if(l===null){if(n=r.return,n!==null){a=n;continue}break}if(r.child===l.child){for(l=r.child;l;){if(l===a)return tm(r),e;if(l===n)return tm(r),t;l=l.sibling}throw Error(I(188))}if(a.return!==n.return)a=r,n=l;else{for(var o=!1,i=r.child;i;){if(i===a){o=!0,a=r,n=l;break}if(i===n){o=!0,n=r,a=l;break}i=i.sibling}if(!o){for(i=l.child;i;){if(i===a){o=!0,a=l,n=r;break}if(i===n){o=!0,n=l,a=r;break}i=i.sibling}if(!o)throw Error(I(189))}}if(a.alternate!==n)throw Error(I(190))}if(a.tag!==3)throw Error(I(188));return a.stateNode.current===a?e:t}function yg(e){return e=Zb(e),e!==null?bg(e):null}function bg(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=bg(e);if(t!==null)return t;e=e.sibling}return null}var vg=ot.unstable_scheduleCallback,am=ot.unstable_cancelCallback,Yb=ot.unstable_shouldYield,Qb=ot.unstable_requestPaint,se=ot.unstable_now,Xb=ot.unstable_getCurrentPriorityLevel,Bd=ot.unstable_ImmediatePriority,_g=ot.unstable_UserBlockingPriority,Ro=ot.unstable_NormalPriority,Jb=ot.unstable_LowPriority,wg=ot.unstable_IdlePriority,ei=null,qt=null;function e0(e){if(qt&&typeof qt.onCommitFiberRoot=="function")try{qt.onCommitFiberRoot(ei,e,void 0,(e.current.flags&128)===128)}catch{}}var Nt=Math.clz32?Math.clz32:n0,t0=Math.log,a0=Math.LN2;function n0(e){return e>>>=0,e===0?32:31-(t0(e)/a0|0)|0}var no=64,ro=4194304;function Hr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function To(e,t){var a=e.pendingLanes;if(a===0)return 0;var n=0,r=e.suspendedLanes,l=e.pingedLanes,o=a&268435455;if(o!==0){var i=o&~r;i!==0?n=Hr(i):(l&=o,l!==0&&(n=Hr(l)))}else o=a&~r,o!==0?n=Hr(o):l!==0&&(n=Hr(l));if(n===0)return 0;if(t!==0&&t!==n&&(t&r)===0&&(r=n&-n,l=t&-t,r>=l||r===16&&(l&4194240)!==0))return t;if((n&4)!==0&&(n|=a&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)a=31-Nt(t),r=1<<a,n|=e[a],t&=~r;return n}function r0(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function l0(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,r=e.expirationTimes,l=e.pendingLanes;0<l;){var o=31-Nt(l),i=1<<o,s=r[o];s===-1?((i&a)===0||(i&n)!==0)&&(r[o]=r0(i,t)):s<=t&&(e.expiredLanes|=i),l&=~i}}function nd(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function xg(){var e=no;return no<<=1,(no&4194240)===0&&(no=64),e}function ks(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function _l(e,t,a){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Nt(t),e[t]=a}function o0(e,t){var a=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<a;){var r=31-Nt(a),l=1<<r;t[r]=0,n[r]=-1,e[r]=-1,a&=~l}}function Gd(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-Nt(a),r=1<<n;r&t|e[n]&t&&(e[n]|=t),a&=~r}}var V=0;function kg(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Cg,Fd,Sg,Ig,Lg,rd=!1,lo=[],Na=null,Pa=null,Ra=null,ol=new Map,il=new Map,La=[],i0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function nm(e,t){switch(e){case"focusin":case"focusout":Na=null;break;case"dragenter":case"dragleave":Pa=null;break;case"mouseover":case"mouseout":Ra=null;break;case"pointerover":case"pointerout":ol.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":il.delete(t.pointerId)}}function Ar(e,t,a,n,r,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:l,targetContainers:[r]},t!==null&&(t=xl(t),t!==null&&Fd(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function s0(e,t,a,n,r){switch(t){case"focusin":return Na=Ar(Na,e,t,a,n,r),!0;case"dragenter":return Pa=Ar(Pa,e,t,a,n,r),!0;case"mouseover":return Ra=Ar(Ra,e,t,a,n,r),!0;case"pointerover":var l=r.pointerId;return ol.set(l,Ar(ol.get(l)||null,e,t,a,n,r)),!0;case"gotpointercapture":return l=r.pointerId,il.set(l,Ar(il.get(l)||null,e,t,a,n,r)),!0}return!1}function Dg(e){var t=en(e.target);if(t!==null){var a=mn(t);if(a!==null){if(t=a.tag,t===13){if(t=hg(a),t!==null){e.blockedOn=t,Lg(e.priority,function(){Sg(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function _o(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=ld(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Js=n,a.target.dispatchEvent(n),Js=null}else return t=xl(a),t!==null&&Fd(t),e.blockedOn=a,!1;t.shift()}return!0}function rm(e,t,a){_o(e)&&a.delete(t)}function d0(){rd=!1,Na!==null&&_o(Na)&&(Na=null),Pa!==null&&_o(Pa)&&(Pa=null),Ra!==null&&_o(Ra)&&(Ra=null),ol.forEach(rm),il.forEach(rm)}function Or(e,t){e.blockedOn===t&&(e.blockedOn=null,rd||(rd=!0,ot.unstable_scheduleCallback(ot.unstable_NormalPriority,d0)))}function sl(e){function t(r){return Or(r,e)}if(0<lo.length){Or(lo[0],e);for(var a=1;a<lo.length;a++){var n=lo[a];n.blockedOn===e&&(n.blockedOn=null)}}for(Na!==null&&Or(Na,e),Pa!==null&&Or(Pa,e),Ra!==null&&Or(Ra,e),ol.forEach(t),il.forEach(t),a=0;a<La.length;a++)n=La[a],n.blockedOn===e&&(n.blockedOn=null);for(;0<La.length&&(a=La[0],a.blockedOn===null);)Dg(a),a.blockedOn===null&&La.shift()}var er=ma.ReactCurrentBatchConfig,zo=!0;function c0(e,t,a,n){var r=V,l=er.transition;er.transition=null;try{V=1,qd(e,t,a,n)}finally{V=r,er.transition=l}}function u0(e,t,a,n){var r=V,l=er.transition;er.transition=null;try{V=4,qd(e,t,a,n)}finally{V=r,er.transition=l}}function qd(e,t,a,n){if(zo){var r=ld(e,t,a,n);if(r===null)Ms(e,t,n,Uo,a),nm(e,n);else if(s0(r,e,t,a,n))n.stopPropagation();else if(nm(e,n),t&4&&-1<i0.indexOf(e)){for(;r!==null;){var l=xl(r);if(l!==null&&Cg(l),l=ld(e,t,a,n),l===null&&Ms(e,t,n,Uo,a),l===r)break;r=l}r!==null&&n.stopPropagation()}else Ms(e,t,n,null,a)}}var Uo=null;function ld(e,t,a,n){if(Uo=null,e=jd(n),e=en(e),e!==null)if(t=mn(e),t===null)e=null;else if(a=t.tag,a===13){if(e=hg(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Uo=e,null}function Eg(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Xb()){case Bd:return 1;case _g:return 4;case Ro:case Jb:return 16;case wg:return 536870912;default:return 16}default:return 16}}var Ea=null,$d=null,wo=null;function Mg(){if(wo)return wo;var e,t=$d,a=t.length,n,r="value"in Ea?Ea.value:Ea.textContent,l=r.length;for(e=0;e<a&&t[e]===r[e];e++);var o=a-e;for(n=1;n<=o&&t[a-n]===r[l-n];n++);return wo=r.slice(e,1<n?1-n:void 0)}function xo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function oo(){return!0}function lm(){return!1}function it(e){function t(a,n,r,l,o){this._reactName=a,this._targetInst=r,this.type=n,this.nativeEvent=l,this.target=o,this.currentTarget=null;for(var i in e)e.hasOwnProperty(i)&&(a=e[i],this[i]=a?a(l):l[i]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?oo:lm,this.isPropagationStopped=lm,this}return re(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=oo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=oo)},persist:function(){},isPersistent:oo}),t}var cr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vd=it(cr),wl=re({},cr,{view:0,detail:0}),m0=it(wl),Cs,Ss,jr,ti=re({},wl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==jr&&(jr&&e.type==="mousemove"?(Cs=e.screenX-jr.screenX,Ss=e.screenY-jr.screenY):Ss=Cs=0,jr=e),Cs)},movementY:function(e){return"movementY"in e?e.movementY:Ss}}),om=it(ti),g0=re({},ti,{dataTransfer:0}),p0=it(g0),f0=re({},wl,{relatedTarget:0}),Is=it(f0),h0=re({},cr,{animationName:0,elapsedTime:0,pseudoElement:0}),y0=it(h0),b0=re({},cr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),v0=it(b0),_0=re({},cr,{data:0}),im=it(_0),w0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},x0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},k0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function C0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=k0[e])?!!t[e]:!1}function Hd(){return C0}var S0=re({},wl,{key:function(e){if(e.key){var t=w0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=xo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?x0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hd,charCode:function(e){return e.type==="keypress"?xo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?xo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),I0=it(S0),L0=re({},ti,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sm=it(L0),D0=re({},wl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hd}),E0=it(D0),M0=re({},cr,{propertyName:0,elapsedTime:0,pseudoElement:0}),N0=it(M0),P0=re({},ti,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),R0=it(P0),T0=[9,13,27,32],Wd=sa&&"CompositionEvent"in window,Yr=null;sa&&"documentMode"in document&&(Yr=document.documentMode);var z0=sa&&"TextEvent"in window&&!Yr,Ng=sa&&(!Wd||Yr&&8<Yr&&11>=Yr),dm=" ",cm=!1;function Pg(e,t){switch(e){case"keyup":return T0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Rg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Gn=!1;function U0(e,t){switch(e){case"compositionend":return Rg(t);case"keypress":return t.which!==32?null:(cm=!0,dm);case"textInput":return e=t.data,e===dm&&cm?null:e;default:return null}}function A0(e,t){if(Gn)return e==="compositionend"||!Wd&&Pg(e,t)?(e=Mg(),wo=$d=Ea=null,Gn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ng&&t.locale!=="ko"?null:t.data;default:return null}}var O0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function um(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!O0[e.type]:t==="textarea"}function Tg(e,t,a,n){ug(n),t=Ao(t,"onChange"),0<t.length&&(a=new Vd("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Qr=null,dl=null;function j0(e){Vg(e,0)}function ai(e){var t=$n(e);if(rg(t))return e}function B0(e,t){if(e==="change")return t}var zg=!1;sa&&(sa?(so="oninput"in document,so||(Ls=document.createElement("div"),Ls.setAttribute("oninput","return;"),so=typeof Ls.oninput=="function"),io=so):io=!1,zg=io&&(!document.documentMode||9<document.documentMode));var io,so,Ls;function mm(){Qr&&(Qr.detachEvent("onpropertychange",Ug),dl=Qr=null)}function Ug(e){if(e.propertyName==="value"&&ai(dl)){var t=[];Tg(t,dl,e,jd(e)),fg(j0,t)}}function G0(e,t,a){e==="focusin"?(mm(),Qr=t,dl=a,Qr.attachEvent("onpropertychange",Ug)):e==="focusout"&&mm()}function F0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ai(dl)}function q0(e,t){if(e==="click")return ai(t)}function $0(e,t){if(e==="input"||e==="change")return ai(t)}function V0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Rt=typeof Object.is=="function"?Object.is:V0;function cl(e,t){if(Rt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var r=a[n];if(!Gs.call(t,r)||!Rt(e[r],t[r]))return!1}return!0}function gm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function pm(e,t){var a=gm(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=gm(a)}}function Ag(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ag(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Og(){for(var e=window,t=Mo();t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Mo(e.document)}return t}function Kd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function H0(e){var t=Og(),a=e.focusedElem,n=e.selectionRange;if(t!==a&&a&&a.ownerDocument&&Ag(a.ownerDocument.documentElement,a)){if(n!==null&&Kd(a)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in a)a.selectionStart=t,a.selectionEnd=Math.min(e,a.value.length);else if(e=(t=a.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var r=a.textContent.length,l=Math.min(n.start,r);n=n.end===void 0?l:Math.min(n.end,r),!e.extend&&l>n&&(r=n,n=l,l=r),r=pm(a,l);var o=pm(a,n);r&&o&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(r.node,r.offset),e.removeAllRanges(),l>n?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=a;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<t.length;a++)e=t[a],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var W0=sa&&"documentMode"in document&&11>=document.documentMode,Fn=null,od=null,Xr=null,id=!1;function fm(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;id||Fn==null||Fn!==Mo(n)||(n=Fn,"selectionStart"in n&&Kd(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Xr&&cl(Xr,n)||(Xr=n,n=Ao(od,"onSelect"),0<n.length&&(t=new Vd("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=Fn)))}function co(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var qn={animationend:co("Animation","AnimationEnd"),animationiteration:co("Animation","AnimationIteration"),animationstart:co("Animation","AnimationStart"),transitionend:co("Transition","TransitionEnd")},Ds={},jg={};sa&&(jg=document.createElement("div").style,"AnimationEvent"in window||(delete qn.animationend.animation,delete qn.animationiteration.animation,delete qn.animationstart.animation),"TransitionEvent"in window||delete qn.transitionend.transition);function ni(e){if(Ds[e])return Ds[e];if(!qn[e])return e;var t=qn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in jg)return Ds[e]=t[a];return e}var Bg=ni("animationend"),Gg=ni("animationiteration"),Fg=ni("animationstart"),qg=ni("transitionend"),$g=new Map,hm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ga(e,t){$g.set(e,t),un(t,[e])}for(uo=0;uo<hm.length;uo++)mo=hm[uo],ym=mo.toLowerCase(),bm=mo[0].toUpperCase()+mo.slice(1),Ga(ym,"on"+bm);var mo,ym,bm,uo;Ga(Bg,"onAnimationEnd");Ga(Gg,"onAnimationIteration");Ga(Fg,"onAnimationStart");Ga("dblclick","onDoubleClick");Ga("focusin","onFocus");Ga("focusout","onBlur");Ga(qg,"onTransitionEnd");nr("onMouseEnter",["mouseout","mouseover"]);nr("onMouseLeave",["mouseout","mouseover"]);nr("onPointerEnter",["pointerout","pointerover"]);nr("onPointerLeave",["pointerout","pointerover"]);un("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));un("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));un("onBeforeInput",["compositionend","keypress","textInput","paste"]);un("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));un("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));un("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),K0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Wr));function vm(e,t,a){var n=e.type||"unknown-event";e.currentTarget=a,Kb(n,t,void 0,e),e.currentTarget=null}function Vg(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],r=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var o=n.length-1;0<=o;o--){var i=n[o],s=i.instance,d=i.currentTarget;if(i=i.listener,s!==l&&r.isPropagationStopped())break e;vm(r,i,d),l=s}else for(o=0;o<n.length;o++){if(i=n[o],s=i.instance,d=i.currentTarget,i=i.listener,s!==l&&r.isPropagationStopped())break e;vm(r,i,d),l=s}}}if(Po)throw e=ad,Po=!1,ad=null,e}function Q(e,t){var a=t[md];a===void 0&&(a=t[md]=new Set);var n=e+"__bubble";a.has(n)||(Hg(t,e,2,!1),a.add(n))}function Es(e,t,a){var n=0;t&&(n|=4),Hg(a,e,n,t)}var go="_reactListening"+Math.random().toString(36).slice(2);function ul(e){if(!e[go]){e[go]=!0,Jm.forEach(function(a){a!=="selectionchange"&&(K0.has(a)||Es(a,!1,e),Es(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[go]||(t[go]=!0,Es("selectionchange",!1,t))}}function Hg(e,t,a,n){switch(Eg(t)){case 1:var r=c0;break;case 4:r=u0;break;default:r=qd}a=r.bind(null,t,a,e),r=void 0,!td||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),n?r!==void 0?e.addEventListener(t,a,{capture:!0,passive:r}):e.addEventListener(t,a,!0):r!==void 0?e.addEventListener(t,a,{passive:r}):e.addEventListener(t,a,!1)}function Ms(e,t,a,n,r){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var o=n.tag;if(o===3||o===4){var i=n.stateNode.containerInfo;if(i===r||i.nodeType===8&&i.parentNode===r)break;if(o===4)for(o=n.return;o!==null;){var s=o.tag;if((s===3||s===4)&&(s=o.stateNode.containerInfo,s===r||s.nodeType===8&&s.parentNode===r))return;o=o.return}for(;i!==null;){if(o=en(i),o===null)return;if(s=o.tag,s===5||s===6){n=l=o;continue e}i=i.parentNode}}n=n.return}fg(function(){var d=l,c=jd(a),u=[];e:{var g=$g.get(e);if(g!==void 0){var h=Vd,b=e;switch(e){case"keypress":if(xo(a)===0)break e;case"keydown":case"keyup":h=I0;break;case"focusin":b="focus",h=Is;break;case"focusout":b="blur",h=Is;break;case"beforeblur":case"afterblur":h=Is;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=om;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=p0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=E0;break;case Bg:case Gg:case Fg:h=y0;break;case qg:h=N0;break;case"scroll":h=m0;break;case"wheel":h=R0;break;case"copy":case"cut":case"paste":h=v0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=sm}var v=(t&4)!==0,w=!v&&e==="scroll",f=v?g!==null?g+"Capture":null:g;v=[];for(var m=d,p;m!==null;){p=m;var y=p.stateNode;if(p.tag===5&&y!==null&&(p=y,f!==null&&(y=ll(m,f),y!=null&&v.push(ml(m,y,p)))),w)break;m=m.return}0<v.length&&(g=new h(g,b,null,a,c),u.push({event:g,listeners:v}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",g&&a!==Js&&(b=a.relatedTarget||a.fromElement)&&(en(b)||b[da]))break e;if((h||g)&&(g=c.window===c?c:(g=c.ownerDocument)?g.defaultView||g.parentWindow:window,h?(b=a.relatedTarget||a.toElement,h=d,b=b?en(b):null,b!==null&&(w=mn(b),b!==w||b.tag!==5&&b.tag!==6)&&(b=null)):(h=null,b=d),h!==b)){if(v=om,y="onMouseLeave",f="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(v=sm,y="onPointerLeave",f="onPointerEnter",m="pointer"),w=h==null?g:$n(h),p=b==null?g:$n(b),g=new v(y,m+"leave",h,a,c),g.target=w,g.relatedTarget=p,y=null,en(c)===d&&(v=new v(f,m+"enter",b,a,c),v.target=p,v.relatedTarget=w,y=v),w=y,h&&b)t:{for(v=h,f=b,m=0,p=v;p;p=On(p))m++;for(p=0,y=f;y;y=On(y))p++;for(;0<m-p;)v=On(v),m--;for(;0<p-m;)f=On(f),p--;for(;m--;){if(v===f||f!==null&&v===f.alternate)break t;v=On(v),f=On(f)}v=null}else v=null;h!==null&&_m(u,g,h,v,!1),b!==null&&w!==null&&_m(u,w,b,v,!0)}}e:{if(g=d?$n(d):window,h=g.nodeName&&g.nodeName.toLowerCase(),h==="select"||h==="input"&&g.type==="file")var _=B0;else if(um(g))if(zg)_=$0;else{_=F0;var k=G0}else(h=g.nodeName)&&h.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(_=q0);if(_&&(_=_(e,d))){Tg(u,_,a,c);break e}k&&k(e,g,d),e==="focusout"&&(k=g._wrapperState)&&k.controlled&&g.type==="number"&&Ks(g,"number",g.value)}switch(k=d?$n(d):window,e){case"focusin":(um(k)||k.contentEditable==="true")&&(Fn=k,od=d,Xr=null);break;case"focusout":Xr=od=Fn=null;break;case"mousedown":id=!0;break;case"contextmenu":case"mouseup":case"dragend":id=!1,fm(u,a,c);break;case"selectionchange":if(W0)break;case"keydown":case"keyup":fm(u,a,c)}var C;if(Wd)e:{switch(e){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Gn?Pg(e,a)&&(S="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(S="onCompositionStart");S&&(Ng&&a.locale!=="ko"&&(Gn||S!=="onCompositionStart"?S==="onCompositionEnd"&&Gn&&(C=Mg()):(Ea=c,$d="value"in Ea?Ea.value:Ea.textContent,Gn=!0)),k=Ao(d,S),0<k.length&&(S=new im(S,e,null,a,c),u.push({event:S,listeners:k}),C?S.data=C:(C=Rg(a),C!==null&&(S.data=C)))),(C=z0?U0(e,a):A0(e,a))&&(d=Ao(d,"onBeforeInput"),0<d.length&&(c=new im("onBeforeInput","beforeinput",null,a,c),u.push({event:c,listeners:d}),c.data=C))}Vg(u,t)})}function ml(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Ao(e,t){for(var a=t+"Capture",n=[];e!==null;){var r=e,l=r.stateNode;r.tag===5&&l!==null&&(r=l,l=ll(e,a),l!=null&&n.unshift(ml(e,l,r)),l=ll(e,t),l!=null&&n.push(ml(e,l,r))),e=e.return}return n}function On(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function _m(e,t,a,n,r){for(var l=t._reactName,o=[];a!==null&&a!==n;){var i=a,s=i.alternate,d=i.stateNode;if(s!==null&&s===n)break;i.tag===5&&d!==null&&(i=d,r?(s=ll(a,l),s!=null&&o.unshift(ml(a,s,i))):r||(s=ll(a,l),s!=null&&o.push(ml(a,s,i)))),a=a.return}o.length!==0&&e.push({event:t,listeners:o})}var Z0=/\r\n?/g,Y0=/\u0000|\uFFFD/g;function wm(e){return(typeof e=="string"?e:""+e).replace(Z0,`
`).replace(Y0,"")}function po(e,t,a){if(t=wm(t),wm(e)!==t&&a)throw Error(I(425))}function Oo(){}var sd=null,dd=null;function cd(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ud=typeof setTimeout=="function"?setTimeout:void 0,Q0=typeof clearTimeout=="function"?clearTimeout:void 0,xm=typeof Promise=="function"?Promise:void 0,X0=typeof queueMicrotask=="function"?queueMicrotask:typeof xm<"u"?function(e){return xm.resolve(null).then(e).catch(J0)}:ud;function J0(e){setTimeout(function(){throw e})}function Ns(e,t){var a=t,n=0;do{var r=a.nextSibling;if(e.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(n===0){e.removeChild(r),sl(t);return}n--}else a!=="$"&&a!=="$?"&&a!=="$!"||n++;a=r}while(a);sl(t)}function Ta(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function km(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}var ur=Math.random().toString(36).slice(2),Ft="__reactFiber$"+ur,gl="__reactProps$"+ur,da="__reactContainer$"+ur,md="__reactEvents$"+ur,ev="__reactListeners$"+ur,tv="__reactHandles$"+ur;function en(e){var t=e[Ft];if(t)return t;for(var a=e.parentNode;a;){if(t=a[da]||a[Ft]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=km(e);e!==null;){if(a=e[Ft])return a;e=km(e)}return t}e=a,a=e.parentNode}return null}function xl(e){return e=e[Ft]||e[da],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function $n(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(I(33))}function ri(e){return e[gl]||null}var gd=[],Vn=-1;function Fa(e){return{current:e}}function X(e){0>Vn||(e.current=gd[Vn],gd[Vn]=null,Vn--)}function Y(e,t){Vn++,gd[Vn]=e.current,e.current=t}var Ba={},ze=Fa(Ba),Ze=Fa(!1),ln=Ba;function rr(e,t){var a=e.type.contextTypes;if(!a)return Ba;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var r={},l;for(l in a)r[l]=t[l];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=r),r}function Ye(e){return e=e.childContextTypes,e!=null}function jo(){X(Ze),X(ze)}function Cm(e,t,a){if(ze.current!==Ba)throw Error(I(168));Y(ze,t),Y(Ze,a)}function Wg(e,t,a){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return a;n=n.getChildContext();for(var r in n)if(!(r in t))throw Error(I(108,Gb(e)||"Unknown",r));return re({},a,n)}function Bo(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ba,ln=ze.current,Y(ze,e),Y(Ze,Ze.current),!0}function Sm(e,t,a){var n=e.stateNode;if(!n)throw Error(I(169));a?(e=Wg(e,t,ln),n.__reactInternalMemoizedMergedChildContext=e,X(Ze),X(ze),Y(ze,e)):X(Ze),Y(Ze,a)}var ra=null,li=!1,Ps=!1;function Kg(e){ra===null?ra=[e]:ra.push(e)}function av(e){li=!0,Kg(e)}function qa(){if(!Ps&&ra!==null){Ps=!0;var e=0,t=V;try{var a=ra;for(V=1;e<a.length;e++){var n=a[e];do n=n(!0);while(n!==null)}ra=null,li=!1}catch(r){throw ra!==null&&(ra=ra.slice(e+1)),vg(Bd,qa),r}finally{V=t,Ps=!1}}return null}var Hn=[],Wn=0,Go=null,Fo=0,yt=[],bt=0,on=null,la=1,oa="";function Xa(e,t){Hn[Wn++]=Fo,Hn[Wn++]=Go,Go=e,Fo=t}function Zg(e,t,a){yt[bt++]=la,yt[bt++]=oa,yt[bt++]=on,on=e;var n=la;e=oa;var r=32-Nt(n)-1;n&=~(1<<r),a+=1;var l=32-Nt(t)+r;if(30<l){var o=r-r%5;l=(n&(1<<o)-1).toString(32),n>>=o,r-=o,la=1<<32-Nt(t)+r|a<<r|n,oa=l+e}else la=1<<l|a<<r|n,oa=e}function Zd(e){e.return!==null&&(Xa(e,1),Zg(e,1,0))}function Yd(e){for(;e===Go;)Go=Hn[--Wn],Hn[Wn]=null,Fo=Hn[--Wn],Hn[Wn]=null;for(;e===on;)on=yt[--bt],yt[bt]=null,oa=yt[--bt],yt[bt]=null,la=yt[--bt],yt[bt]=null}var lt=null,rt=null,ee=!1,Mt=null;function Yg(e,t){var a=vt(5,null,null,0);a.elementType="DELETED",a.stateNode=t,a.return=e,t=e.deletions,t===null?(e.deletions=[a],e.flags|=16):t.push(a)}function Im(e,t){switch(e.tag){case 5:var a=e.type;return t=t.nodeType!==1||a.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,lt=e,rt=Ta(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,lt=e,rt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(a=on!==null?{id:la,overflow:oa}:null,e.memoizedState={dehydrated:t,treeContext:a,retryLane:1073741824},a=vt(18,null,null,0),a.stateNode=t,a.return=e,e.child=a,lt=e,rt=null,!0):!1;default:return!1}}function pd(e){return(e.mode&1)!==0&&(e.flags&128)===0}function fd(e){if(ee){var t=rt;if(t){var a=t;if(!Im(e,t)){if(pd(e))throw Error(I(418));t=Ta(a.nextSibling);var n=lt;t&&Im(e,t)?Yg(n,a):(e.flags=e.flags&-4097|2,ee=!1,lt=e)}}else{if(pd(e))throw Error(I(418));e.flags=e.flags&-4097|2,ee=!1,lt=e}}}function Lm(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;lt=e}function fo(e){if(e!==lt)return!1;if(!ee)return Lm(e),ee=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!cd(e.type,e.memoizedProps)),t&&(t=rt)){if(pd(e))throw Qg(),Error(I(418));for(;t;)Yg(e,t),t=Ta(t.nextSibling)}if(Lm(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"){if(t===0){rt=Ta(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++}e=e.nextSibling}rt=null}}else rt=lt?Ta(e.stateNode.nextSibling):null;return!0}function Qg(){for(var e=rt;e;)e=Ta(e.nextSibling)}function lr(){rt=lt=null,ee=!1}function Qd(e){Mt===null?Mt=[e]:Mt.push(e)}var nv=ma.ReactCurrentBatchConfig;function Br(e,t,a){if(e=a.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(I(309));var n=a.stateNode}if(!n)throw Error(I(147,e));var r=n,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(o){var i=r.refs;o===null?delete i[l]:i[l]=o},t._stringRef=l,t)}if(typeof e!="string")throw Error(I(284));if(!a._owner)throw Error(I(290,e))}return e}function ho(e,t){throw e=Object.prototype.toString.call(t),Error(I(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Dm(e){var t=e._init;return t(e._payload)}function Xg(e){function t(f,m){if(e){var p=f.deletions;p===null?(f.deletions=[m],f.flags|=16):p.push(m)}}function a(f,m){if(!e)return null;for(;m!==null;)t(f,m),m=m.sibling;return null}function n(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=Oa(f,m),f.index=0,f.sibling=null,f}function l(f,m,p){return f.index=p,e?(p=f.alternate,p!==null?(p=p.index,p<m?(f.flags|=2,m):p):(f.flags|=2,m)):(f.flags|=1048576,m)}function o(f){return e&&f.alternate===null&&(f.flags|=2),f}function i(f,m,p,y){return m===null||m.tag!==6?(m=js(p,f.mode,y),m.return=f,m):(m=r(m,p),m.return=f,m)}function s(f,m,p,y){var _=p.type;return _===Bn?c(f,m,p.props.children,y,p.key):m!==null&&(m.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Sa&&Dm(_)===m.type)?(y=r(m,p.props),y.ref=Br(f,m,p),y.return=f,y):(y=Eo(p.type,p.key,p.props,null,f.mode,y),y.ref=Br(f,m,p),y.return=f,y)}function d(f,m,p,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==p.containerInfo||m.stateNode.implementation!==p.implementation?(m=Bs(p,f.mode,y),m.return=f,m):(m=r(m,p.children||[]),m.return=f,m)}function c(f,m,p,y,_){return m===null||m.tag!==7?(m=rn(p,f.mode,y,_),m.return=f,m):(m=r(m,p),m.return=f,m)}function u(f,m,p){if(typeof m=="string"&&m!==""||typeof m=="number")return m=js(""+m,f.mode,p),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case eo:return p=Eo(m.type,m.key,m.props,null,f.mode,p),p.ref=Br(f,null,m),p.return=f,p;case jn:return m=Bs(m,f.mode,p),m.return=f,m;case Sa:var y=m._init;return u(f,y(m._payload),p)}if(Vr(m)||Ur(m))return m=rn(m,f.mode,p,null),m.return=f,m;ho(f,m)}return null}function g(f,m,p,y){var _=m!==null?m.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return _!==null?null:i(f,m,""+p,y);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case eo:return p.key===_?s(f,m,p,y):null;case jn:return p.key===_?d(f,m,p,y):null;case Sa:return _=p._init,g(f,m,_(p._payload),y)}if(Vr(p)||Ur(p))return _!==null?null:c(f,m,p,y,null);ho(f,p)}return null}function h(f,m,p,y,_){if(typeof y=="string"&&y!==""||typeof y=="number")return f=f.get(p)||null,i(m,f,""+y,_);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case eo:return f=f.get(y.key===null?p:y.key)||null,s(m,f,y,_);case jn:return f=f.get(y.key===null?p:y.key)||null,d(m,f,y,_);case Sa:var k=y._init;return h(f,m,p,k(y._payload),_)}if(Vr(y)||Ur(y))return f=f.get(p)||null,c(m,f,y,_,null);ho(m,y)}return null}function b(f,m,p,y){for(var _=null,k=null,C=m,S=m=0,L=null;C!==null&&S<p.length;S++){C.index>S?(L=C,C=null):L=C.sibling;var D=g(f,C,p[S],y);if(D===null){C===null&&(C=L);break}e&&C&&D.alternate===null&&t(f,C),m=l(D,m,S),k===null?_=D:k.sibling=D,k=D,C=L}if(S===p.length)return a(f,C),ee&&Xa(f,S),_;if(C===null){for(;S<p.length;S++)C=u(f,p[S],y),C!==null&&(m=l(C,m,S),k===null?_=C:k.sibling=C,k=C);return ee&&Xa(f,S),_}for(C=n(f,C);S<p.length;S++)L=h(C,f,S,p[S],y),L!==null&&(e&&L.alternate!==null&&C.delete(L.key===null?S:L.key),m=l(L,m,S),k===null?_=L:k.sibling=L,k=L);return e&&C.forEach(function(N){return t(f,N)}),ee&&Xa(f,S),_}function v(f,m,p,y){var _=Ur(p);if(typeof _!="function")throw Error(I(150));if(p=_.call(p),p==null)throw Error(I(151));for(var k=_=null,C=m,S=m=0,L=null,D=p.next();C!==null&&!D.done;S++,D=p.next()){C.index>S?(L=C,C=null):L=C.sibling;var N=g(f,C,D.value,y);if(N===null){C===null&&(C=L);break}e&&C&&N.alternate===null&&t(f,C),m=l(N,m,S),k===null?_=N:k.sibling=N,k=N,C=L}if(D.done)return a(f,C),ee&&Xa(f,S),_;if(C===null){for(;!D.done;S++,D=p.next())D=u(f,D.value,y),D!==null&&(m=l(D,m,S),k===null?_=D:k.sibling=D,k=D);return ee&&Xa(f,S),_}for(C=n(f,C);!D.done;S++,D=p.next())D=h(C,f,S,D.value,y),D!==null&&(e&&D.alternate!==null&&C.delete(D.key===null?S:D.key),m=l(D,m,S),k===null?_=D:k.sibling=D,k=D);return e&&C.forEach(function(T){return t(f,T)}),ee&&Xa(f,S),_}function w(f,m,p,y){if(typeof p=="object"&&p!==null&&p.type===Bn&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case eo:e:{for(var _=p.key,k=m;k!==null;){if(k.key===_){if(_=p.type,_===Bn){if(k.tag===7){a(f,k.sibling),m=r(k,p.props.children),m.return=f,f=m;break e}}else if(k.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Sa&&Dm(_)===k.type){a(f,k.sibling),m=r(k,p.props),m.ref=Br(f,k,p),m.return=f,f=m;break e}a(f,k);break}else t(f,k);k=k.sibling}p.type===Bn?(m=rn(p.props.children,f.mode,y,p.key),m.return=f,f=m):(y=Eo(p.type,p.key,p.props,null,f.mode,y),y.ref=Br(f,m,p),y.return=f,f=y)}return o(f);case jn:e:{for(k=p.key;m!==null;){if(m.key===k)if(m.tag===4&&m.stateNode.containerInfo===p.containerInfo&&m.stateNode.implementation===p.implementation){a(f,m.sibling),m=r(m,p.children||[]),m.return=f,f=m;break e}else{a(f,m);break}else t(f,m);m=m.sibling}m=Bs(p,f.mode,y),m.return=f,f=m}return o(f);case Sa:return k=p._init,w(f,m,k(p._payload),y)}if(Vr(p))return b(f,m,p,y);if(Ur(p))return v(f,m,p,y);ho(f,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,m!==null&&m.tag===6?(a(f,m.sibling),m=r(m,p),m.return=f,f=m):(a(f,m),m=js(p,f.mode,y),m.return=f,f=m),o(f)):a(f,m)}return w}var or=Xg(!0),Jg=Xg(!1),qo=Fa(null),$o=null,Kn=null,Xd=null;function Jd(){Xd=Kn=$o=null}function ec(e){var t=qo.current;X(qo),e._currentValue=t}function hd(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function tr(e,t){$o=e,Xd=Kn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ke=!0),e.firstContext=null)}function wt(e){var t=e._currentValue;if(Xd!==e)if(e={context:e,memoizedValue:t,next:null},Kn===null){if($o===null)throw Error(I(308));Kn=e,$o.dependencies={lanes:0,firstContext:e}}else Kn=Kn.next=e;return t}var tn=null;function tc(e){tn===null?tn=[e]:tn.push(e)}function ep(e,t,a,n){var r=t.interleaved;return r===null?(a.next=a,tc(t)):(a.next=r.next,r.next=a),t.interleaved=a,ca(e,n)}function ca(e,t){e.lanes|=t;var a=e.alternate;for(a!==null&&(a.lanes|=t),a=e,e=e.return;e!==null;)e.childLanes|=t,a=e.alternate,a!==null&&(a.childLanes|=t),a=e,e=e.return;return a.tag===3?a.stateNode:null}var Ia=!1;function ac(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function tp(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function ia(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function za(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(G&2)!==0){var r=n.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),n.pending=t,ca(e,a)}return r=n.interleaved,r===null?(t.next=t,tc(n)):(t.next=r.next,r.next=t),n.interleaved=t,ca(e,a)}function ko(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Gd(e,a)}}function Em(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var r=null,l=null;if(a=a.firstBaseUpdate,a!==null){do{var o={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};l===null?r=l=o:l=l.next=o,a=a.next}while(a!==null);l===null?r=l=t:l=l.next=t}else r=l=t;a={baseState:n.baseState,firstBaseUpdate:r,lastBaseUpdate:l,shared:n.shared,effects:n.effects},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}function Vo(e,t,a,n){var r=e.updateQueue;Ia=!1;var l=r.firstBaseUpdate,o=r.lastBaseUpdate,i=r.shared.pending;if(i!==null){r.shared.pending=null;var s=i,d=s.next;s.next=null,o===null?l=d:o.next=d,o=s;var c=e.alternate;c!==null&&(c=c.updateQueue,i=c.lastBaseUpdate,i!==o&&(i===null?c.firstBaseUpdate=d:i.next=d,c.lastBaseUpdate=s))}if(l!==null){var u=r.baseState;o=0,c=d=s=null,i=l;do{var g=i.lane,h=i.eventTime;if((n&g)===g){c!==null&&(c=c.next={eventTime:h,lane:0,tag:i.tag,payload:i.payload,callback:i.callback,next:null});e:{var b=e,v=i;switch(g=t,h=a,v.tag){case 1:if(b=v.payload,typeof b=="function"){u=b.call(h,u,g);break e}u=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=v.payload,g=typeof b=="function"?b.call(h,u,g):b,g==null)break e;u=re({},u,g);break e;case 2:Ia=!0}}i.callback!==null&&i.lane!==0&&(e.flags|=64,g=r.effects,g===null?r.effects=[i]:g.push(i))}else h={eventTime:h,lane:g,tag:i.tag,payload:i.payload,callback:i.callback,next:null},c===null?(d=c=h,s=u):c=c.next=h,o|=g;if(i=i.next,i===null){if(i=r.shared.pending,i===null)break;g=i,i=g.next,g.next=null,r.lastBaseUpdate=g,r.shared.pending=null}}while(!0);if(c===null&&(s=u),r.baseState=s,r.firstBaseUpdate=d,r.lastBaseUpdate=c,t=r.shared.interleaved,t!==null){r=t;do o|=r.lane,r=r.next;while(r!==t)}else l===null&&(r.shared.lanes=0);dn|=o,e.lanes=o,e.memoizedState=u}}function Mm(e,t,a){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],r=n.callback;if(r!==null){if(n.callback=null,n=a,typeof r!="function")throw Error(I(191,r));r.call(n)}}}var kl={},$t=Fa(kl),pl=Fa(kl),fl=Fa(kl);function an(e){if(e===kl)throw Error(I(174));return e}function nc(e,t){switch(Y(fl,t),Y(pl,e),Y($t,kl),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Ys(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Ys(t,e)}X($t),Y($t,t)}function ir(){X($t),X(pl),X(fl)}function ap(e){an(fl.current);var t=an($t.current),a=Ys(t,e.type);t!==a&&(Y(pl,e),Y($t,a))}function rc(e){pl.current===e&&(X($t),X(pl))}var ae=Fa(0);function Ho(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Rs=[];function lc(){for(var e=0;e<Rs.length;e++)Rs[e]._workInProgressVersionPrimary=null;Rs.length=0}var Co=ma.ReactCurrentDispatcher,Ts=ma.ReactCurrentBatchConfig,sn=0,ne=null,_e=null,ke=null,Wo=!1,Jr=!1,hl=0,rv=0;function Pe(){throw Error(I(321))}function oc(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Rt(e[a],t[a]))return!1;return!0}function ic(e,t,a,n,r,l){if(sn=l,ne=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Co.current=e===null||e.memoizedState===null?sv:dv,e=a(n,r),Jr){l=0;do{if(Jr=!1,hl=0,25<=l)throw Error(I(301));l+=1,ke=_e=null,t.updateQueue=null,Co.current=cv,e=a(n,r)}while(Jr)}if(Co.current=Ko,t=_e!==null&&_e.next!==null,sn=0,ke=_e=ne=null,Wo=!1,t)throw Error(I(300));return e}function sc(){var e=hl!==0;return hl=0,e}function Gt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ke===null?ne.memoizedState=ke=e:ke=ke.next=e,ke}function xt(){if(_e===null){var e=ne.alternate;e=e!==null?e.memoizedState:null}else e=_e.next;var t=ke===null?ne.memoizedState:ke.next;if(t!==null)ke=t,_e=e;else{if(e===null)throw Error(I(310));_e=e,e={memoizedState:_e.memoizedState,baseState:_e.baseState,baseQueue:_e.baseQueue,queue:_e.queue,next:null},ke===null?ne.memoizedState=ke=e:ke=ke.next=e}return ke}function yl(e,t){return typeof t=="function"?t(e):t}function zs(e){var t=xt(),a=t.queue;if(a===null)throw Error(I(311));a.lastRenderedReducer=e;var n=_e,r=n.baseQueue,l=a.pending;if(l!==null){if(r!==null){var o=r.next;r.next=l.next,l.next=o}n.baseQueue=r=l,a.pending=null}if(r!==null){l=r.next,n=n.baseState;var i=o=null,s=null,d=l;do{var c=d.lane;if((sn&c)===c)s!==null&&(s=s.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),n=d.hasEagerState?d.eagerState:e(n,d.action);else{var u={lane:c,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};s===null?(i=s=u,o=n):s=s.next=u,ne.lanes|=c,dn|=c}d=d.next}while(d!==null&&d!==l);s===null?o=n:s.next=i,Rt(n,t.memoizedState)||(Ke=!0),t.memoizedState=n,t.baseState=o,t.baseQueue=s,a.lastRenderedState=n}if(e=a.interleaved,e!==null){r=e;do l=r.lane,ne.lanes|=l,dn|=l,r=r.next;while(r!==e)}else r===null&&(a.lanes=0);return[t.memoizedState,a.dispatch]}function Us(e){var t=xt(),a=t.queue;if(a===null)throw Error(I(311));a.lastRenderedReducer=e;var n=a.dispatch,r=a.pending,l=t.memoizedState;if(r!==null){a.pending=null;var o=r=r.next;do l=e(l,o.action),o=o.next;while(o!==r);Rt(l,t.memoizedState)||(Ke=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),a.lastRenderedState=l}return[l,n]}function np(){}function rp(e,t){var a=ne,n=xt(),r=t(),l=!Rt(n.memoizedState,r);if(l&&(n.memoizedState=r,Ke=!0),n=n.queue,dc(ip.bind(null,a,n,e),[e]),n.getSnapshot!==t||l||ke!==null&&ke.memoizedState.tag&1){if(a.flags|=2048,bl(9,op.bind(null,a,n,r,t),void 0,null),Ce===null)throw Error(I(349));(sn&30)!==0||lp(a,t,r)}return r}function lp(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ne.updateQueue,t===null?(t={lastEffect:null,stores:null},ne.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function op(e,t,a,n){t.value=a,t.getSnapshot=n,sp(t)&&dp(e)}function ip(e,t,a){return a(function(){sp(t)&&dp(e)})}function sp(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Rt(e,a)}catch{return!0}}function dp(e){var t=ca(e,1);t!==null&&Pt(t,e,1,-1)}function Nm(e){var t=Gt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:yl,lastRenderedState:e},t.queue=e,e=e.dispatch=iv.bind(null,ne,e),[t.memoizedState,e]}function bl(e,t,a,n){return e={tag:e,create:t,destroy:a,deps:n,next:null},t=ne.updateQueue,t===null?(t={lastEffect:null,stores:null},ne.updateQueue=t,t.lastEffect=e.next=e):(a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e)),e}function cp(){return xt().memoizedState}function So(e,t,a,n){var r=Gt();ne.flags|=e,r.memoizedState=bl(1|t,a,void 0,n===void 0?null:n)}function oi(e,t,a,n){var r=xt();n=n===void 0?null:n;var l=void 0;if(_e!==null){var o=_e.memoizedState;if(l=o.destroy,n!==null&&oc(n,o.deps)){r.memoizedState=bl(t,a,l,n);return}}ne.flags|=e,r.memoizedState=bl(1|t,a,l,n)}function Pm(e,t){return So(8390656,8,e,t)}function dc(e,t){return oi(2048,8,e,t)}function up(e,t){return oi(4,2,e,t)}function mp(e,t){return oi(4,4,e,t)}function gp(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function pp(e,t,a){return a=a!=null?a.concat([e]):null,oi(4,4,gp.bind(null,t,e),a)}function cc(){}function fp(e,t){var a=xt();t=t===void 0?null:t;var n=a.memoizedState;return n!==null&&t!==null&&oc(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function hp(e,t){var a=xt();t=t===void 0?null:t;var n=a.memoizedState;return n!==null&&t!==null&&oc(t,n[1])?n[0]:(e=e(),a.memoizedState=[e,t],e)}function yp(e,t,a){return(sn&21)===0?(e.baseState&&(e.baseState=!1,Ke=!0),e.memoizedState=a):(Rt(a,t)||(a=xg(),ne.lanes|=a,dn|=a,e.baseState=!0),t)}function lv(e,t){var a=V;V=a!==0&&4>a?a:4,e(!0);var n=Ts.transition;Ts.transition={};try{e(!1),t()}finally{V=a,Ts.transition=n}}function bp(){return xt().memoizedState}function ov(e,t,a){var n=Aa(e);if(a={lane:n,action:a,hasEagerState:!1,eagerState:null,next:null},vp(e))_p(t,a);else if(a=ep(e,t,a,n),a!==null){var r=Ge();Pt(a,e,n,r),wp(a,t,n)}}function iv(e,t,a){var n=Aa(e),r={lane:n,action:a,hasEagerState:!1,eagerState:null,next:null};if(vp(e))_p(t,r);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var o=t.lastRenderedState,i=l(o,a);if(r.hasEagerState=!0,r.eagerState=i,Rt(i,o)){var s=t.interleaved;s===null?(r.next=r,tc(t)):(r.next=s.next,s.next=r),t.interleaved=r;return}}catch{}a=ep(e,t,r,n),a!==null&&(r=Ge(),Pt(a,e,n,r),wp(a,t,n))}}function vp(e){var t=e.alternate;return e===ne||t!==null&&t===ne}function _p(e,t){Jr=Wo=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function wp(e,t,a){if((a&4194240)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Gd(e,a)}}var Ko={readContext:wt,useCallback:Pe,useContext:Pe,useEffect:Pe,useImperativeHandle:Pe,useInsertionEffect:Pe,useLayoutEffect:Pe,useMemo:Pe,useReducer:Pe,useRef:Pe,useState:Pe,useDebugValue:Pe,useDeferredValue:Pe,useTransition:Pe,useMutableSource:Pe,useSyncExternalStore:Pe,useId:Pe,unstable_isNewReconciler:!1},sv={readContext:wt,useCallback:function(e,t){return Gt().memoizedState=[e,t===void 0?null:t],e},useContext:wt,useEffect:Pm,useImperativeHandle:function(e,t,a){return a=a!=null?a.concat([e]):null,So(4194308,4,gp.bind(null,t,e),a)},useLayoutEffect:function(e,t){return So(4194308,4,e,t)},useInsertionEffect:function(e,t){return So(4,2,e,t)},useMemo:function(e,t){var a=Gt();return t=t===void 0?null:t,e=e(),a.memoizedState=[e,t],e},useReducer:function(e,t,a){var n=Gt();return t=a!==void 0?a(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=ov.bind(null,ne,e),[n.memoizedState,e]},useRef:function(e){var t=Gt();return e={current:e},t.memoizedState=e},useState:Nm,useDebugValue:cc,useDeferredValue:function(e){return Gt().memoizedState=e},useTransition:function(){var e=Nm(!1),t=e[0];return e=lv.bind(null,e[1]),Gt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,a){var n=ne,r=Gt();if(ee){if(a===void 0)throw Error(I(407));a=a()}else{if(a=t(),Ce===null)throw Error(I(349));(sn&30)!==0||lp(n,t,a)}r.memoizedState=a;var l={value:a,getSnapshot:t};return r.queue=l,Pm(ip.bind(null,n,l,e),[e]),n.flags|=2048,bl(9,op.bind(null,n,l,a,t),void 0,null),a},useId:function(){var e=Gt(),t=Ce.identifierPrefix;if(ee){var a=oa,n=la;a=(n&~(1<<32-Nt(n)-1)).toString(32)+a,t=":"+t+"R"+a,a=hl++,0<a&&(t+="H"+a.toString(32)),t+=":"}else a=rv++,t=":"+t+"r"+a.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},dv={readContext:wt,useCallback:fp,useContext:wt,useEffect:dc,useImperativeHandle:pp,useInsertionEffect:up,useLayoutEffect:mp,useMemo:hp,useReducer:zs,useRef:cp,useState:function(){return zs(yl)},useDebugValue:cc,useDeferredValue:function(e){var t=xt();return yp(t,_e.memoizedState,e)},useTransition:function(){var e=zs(yl)[0],t=xt().memoizedState;return[e,t]},useMutableSource:np,useSyncExternalStore:rp,useId:bp,unstable_isNewReconciler:!1},cv={readContext:wt,useCallback:fp,useContext:wt,useEffect:dc,useImperativeHandle:pp,useInsertionEffect:up,useLayoutEffect:mp,useMemo:hp,useReducer:Us,useRef:cp,useState:function(){return Us(yl)},useDebugValue:cc,useDeferredValue:function(e){var t=xt();return _e===null?t.memoizedState=e:yp(t,_e.memoizedState,e)},useTransition:function(){var e=Us(yl)[0],t=xt().memoizedState;return[e,t]},useMutableSource:np,useSyncExternalStore:rp,useId:bp,unstable_isNewReconciler:!1};function Dt(e,t){if(e&&e.defaultProps){t=re({},t),e=e.defaultProps;for(var a in e)t[a]===void 0&&(t[a]=e[a]);return t}return t}function yd(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:re({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var ii={isMounted:function(e){return(e=e._reactInternals)?mn(e)===e:!1},enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Ge(),r=Aa(e),l=ia(n,r);l.payload=t,a!=null&&(l.callback=a),t=za(e,l,r),t!==null&&(Pt(t,e,r,n),ko(t,e,r))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Ge(),r=Aa(e),l=ia(n,r);l.tag=1,l.payload=t,a!=null&&(l.callback=a),t=za(e,l,r),t!==null&&(Pt(t,e,r,n),ko(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Ge(),n=Aa(e),r=ia(a,n);r.tag=2,t!=null&&(r.callback=t),t=za(e,r,n),t!==null&&(Pt(t,e,n,a),ko(t,e,n))}};function Rm(e,t,a,n,r,l,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,o):t.prototype&&t.prototype.isPureReactComponent?!cl(a,n)||!cl(r,l):!0}function xp(e,t,a){var n=!1,r=Ba,l=t.contextType;return typeof l=="object"&&l!==null?l=wt(l):(r=Ye(t)?ln:ze.current,n=t.contextTypes,l=(n=n!=null)?rr(e,r):Ba),t=new t(a,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ii,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=l),t}function Tm(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&ii.enqueueReplaceState(t,t.state,null)}function bd(e,t,a,n){var r=e.stateNode;r.props=a,r.state=e.memoizedState,r.refs={},ac(e);var l=t.contextType;typeof l=="object"&&l!==null?r.context=wt(l):(l=Ye(t)?ln:ze.current,r.context=rr(e,l)),r.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(yd(e,t,l,a),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(t=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),t!==r.state&&ii.enqueueReplaceState(r,r.state,null),Vo(e,a,r,n),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function sr(e,t){try{var a="",n=t;do a+=Bb(n),n=n.return;while(n);var r=a}catch(l){r=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:r,digest:null}}function As(e,t,a){return{value:e,source:null,stack:a??null,digest:t??null}}function vd(e,t){try{console.error(t.value)}catch(a){setTimeout(function(){throw a})}}var uv=typeof WeakMap=="function"?WeakMap:Map;function kp(e,t,a){a=ia(-1,a),a.tag=3,a.payload={element:null};var n=t.value;return a.callback=function(){Yo||(Yo=!0,Ed=n),vd(e,t)},a}function Cp(e,t,a){a=ia(-1,a),a.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var r=t.value;a.payload=function(){return n(r)},a.callback=function(){vd(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(a.callback=function(){vd(e,t),typeof n!="function"&&(Ua===null?Ua=new Set([this]):Ua.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),a}function zm(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new uv;var r=new Set;n.set(t,r)}else r=n.get(t),r===void 0&&(r=new Set,n.set(t,r));r.has(a)||(r.add(a),e=Sv.bind(null,e,t,a),t.then(e,e))}function Um(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Am(e,t,a,n,r){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(t=ia(-1,1),t.tag=2,za(a,t,1))),a.lanes|=1),e):(e.flags|=65536,e.lanes=r,e)}var mv=ma.ReactCurrentOwner,Ke=!1;function Be(e,t,a,n){t.child=e===null?Jg(t,null,a,n):or(t,e.child,a,n)}function Om(e,t,a,n,r){a=a.render;var l=t.ref;return tr(t,r),n=ic(e,t,a,n,l,r),a=sc(),e!==null&&!Ke?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,ua(e,t,r)):(ee&&a&&Zd(t),t.flags|=1,Be(e,t,n,r),t.child)}function jm(e,t,a,n,r){if(e===null){var l=a.type;return typeof l=="function"&&!bc(l)&&l.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(t.tag=15,t.type=l,Sp(e,t,l,n,r)):(e=Eo(a.type,null,n,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,(e.lanes&r)===0){var o=l.memoizedProps;if(a=a.compare,a=a!==null?a:cl,a(o,n)&&e.ref===t.ref)return ua(e,t,r)}return t.flags|=1,e=Oa(l,n),e.ref=t.ref,e.return=t,t.child=e}function Sp(e,t,a,n,r){if(e!==null){var l=e.memoizedProps;if(cl(l,n)&&e.ref===t.ref)if(Ke=!1,t.pendingProps=n=l,(e.lanes&r)!==0)(e.flags&131072)!==0&&(Ke=!0);else return t.lanes=e.lanes,ua(e,t,r)}return _d(e,t,a,n,r)}function Ip(e,t,a){var n=t.pendingProps,r=n.children,l=e!==null?e.memoizedState:null;if(n.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Y(Yn,nt),nt|=a;else{if((a&1073741824)===0)return e=l!==null?l.baseLanes|a:a,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Y(Yn,nt),nt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=l!==null?l.baseLanes:a,Y(Yn,nt),nt|=n}else l!==null?(n=l.baseLanes|a,t.memoizedState=null):n=a,Y(Yn,nt),nt|=n;return Be(e,t,r,a),t.child}function Lp(e,t){var a=t.ref;(e===null&&a!==null||e!==null&&e.ref!==a)&&(t.flags|=512,t.flags|=2097152)}function _d(e,t,a,n,r){var l=Ye(a)?ln:ze.current;return l=rr(t,l),tr(t,r),a=ic(e,t,a,n,l,r),n=sc(),e!==null&&!Ke?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,ua(e,t,r)):(ee&&n&&Zd(t),t.flags|=1,Be(e,t,a,r),t.child)}function Bm(e,t,a,n,r){if(Ye(a)){var l=!0;Bo(t)}else l=!1;if(tr(t,r),t.stateNode===null)Io(e,t),xp(t,a,n),bd(t,a,n,r),n=!0;else if(e===null){var o=t.stateNode,i=t.memoizedProps;o.props=i;var s=o.context,d=a.contextType;typeof d=="object"&&d!==null?d=wt(d):(d=Ye(a)?ln:ze.current,d=rr(t,d));var c=a.getDerivedStateFromProps,u=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";u||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==n||s!==d)&&Tm(t,o,n,d),Ia=!1;var g=t.memoizedState;o.state=g,Vo(t,n,o,r),s=t.memoizedState,i!==n||g!==s||Ze.current||Ia?(typeof c=="function"&&(yd(t,a,c,n),s=t.memoizedState),(i=Ia||Rm(t,a,i,n,g,s,d))?(u||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=s),o.props=n,o.state=s,o.context=d,n=i):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{o=t.stateNode,tp(e,t),i=t.memoizedProps,d=t.type===t.elementType?i:Dt(t.type,i),o.props=d,u=t.pendingProps,g=o.context,s=a.contextType,typeof s=="object"&&s!==null?s=wt(s):(s=Ye(a)?ln:ze.current,s=rr(t,s));var h=a.getDerivedStateFromProps;(c=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==u||g!==s)&&Tm(t,o,n,s),Ia=!1,g=t.memoizedState,o.state=g,Vo(t,n,o,r);var b=t.memoizedState;i!==u||g!==b||Ze.current||Ia?(typeof h=="function"&&(yd(t,a,h,n),b=t.memoizedState),(d=Ia||Rm(t,a,d,n,g,b,s)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(n,b,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(n,b,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=b),o.props=n,o.state=b,o.context=s,n=d):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),n=!1)}return wd(e,t,a,n,l,r)}function wd(e,t,a,n,r,l){Lp(e,t);var o=(t.flags&128)!==0;if(!n&&!o)return r&&Sm(t,a,!1),ua(e,t,l);n=t.stateNode,mv.current=t;var i=o&&typeof a.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&o?(t.child=or(t,e.child,null,l),t.child=or(t,null,i,l)):Be(e,t,i,l),t.memoizedState=n.state,r&&Sm(t,a,!0),t.child}function Dp(e){var t=e.stateNode;t.pendingContext?Cm(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Cm(e,t.context,!1),nc(e,t.containerInfo)}function Gm(e,t,a,n,r){return lr(),Qd(r),t.flags|=256,Be(e,t,a,n),t.child}var xd={dehydrated:null,treeContext:null,retryLane:0};function kd(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ep(e,t,a){var n=t.pendingProps,r=ae.current,l=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(r&2)!==0),i?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),Y(ae,r&1),e===null)return fd(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(o=n.children,e=n.fallback,l?(n=t.mode,l=t.child,o={mode:"hidden",children:o},(n&1)===0&&l!==null?(l.childLanes=0,l.pendingProps=o):l=ci(o,n,0,null),e=rn(e,n,a,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=kd(a),t.memoizedState=xd,e):uc(t,o));if(r=e.memoizedState,r!==null&&(i=r.dehydrated,i!==null))return gv(e,t,o,n,i,r,a);if(l){l=n.fallback,o=t.mode,r=e.child,i=r.sibling;var s={mode:"hidden",children:n.children};return(o&1)===0&&t.child!==r?(n=t.child,n.childLanes=0,n.pendingProps=s,t.deletions=null):(n=Oa(r,s),n.subtreeFlags=r.subtreeFlags&14680064),i!==null?l=Oa(i,l):(l=rn(l,o,a,null),l.flags|=2),l.return=t,n.return=t,n.sibling=l,t.child=n,n=l,l=t.child,o=e.child.memoizedState,o=o===null?kd(a):{baseLanes:o.baseLanes|a,cachePool:null,transitions:o.transitions},l.memoizedState=o,l.childLanes=e.childLanes&~a,t.memoizedState=xd,n}return l=e.child,e=l.sibling,n=Oa(l,{mode:"visible",children:n.children}),(t.mode&1)===0&&(n.lanes=a),n.return=t,n.sibling=null,e!==null&&(a=t.deletions,a===null?(t.deletions=[e],t.flags|=16):a.push(e)),t.child=n,t.memoizedState=null,n}function uc(e,t){return t=ci({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function yo(e,t,a,n){return n!==null&&Qd(n),or(t,e.child,null,a),e=uc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function gv(e,t,a,n,r,l,o){if(a)return t.flags&256?(t.flags&=-257,n=As(Error(I(422))),yo(e,t,o,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=n.fallback,r=t.mode,n=ci({mode:"visible",children:n.children},r,0,null),l=rn(l,r,o,null),l.flags|=2,n.return=t,l.return=t,n.sibling=l,t.child=n,(t.mode&1)!==0&&or(t,e.child,null,o),t.child.memoizedState=kd(o),t.memoizedState=xd,l);if((t.mode&1)===0)return yo(e,t,o,null);if(r.data==="$!"){if(n=r.nextSibling&&r.nextSibling.dataset,n)var i=n.dgst;return n=i,l=Error(I(419)),n=As(l,n,void 0),yo(e,t,o,n)}if(i=(o&e.childLanes)!==0,Ke||i){if(n=Ce,n!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(n.suspendedLanes|o))!==0?0:r,r!==0&&r!==l.retryLane&&(l.retryLane=r,ca(e,r),Pt(n,e,r,-1))}return yc(),n=As(Error(I(421))),yo(e,t,o,n)}return r.data==="$?"?(t.flags|=128,t.child=e.child,t=Iv.bind(null,e),r._reactRetry=t,null):(e=l.treeContext,rt=Ta(r.nextSibling),lt=t,ee=!0,Mt=null,e!==null&&(yt[bt++]=la,yt[bt++]=oa,yt[bt++]=on,la=e.id,oa=e.overflow,on=t),t=uc(t,n.children),t.flags|=4096,t)}function Fm(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),hd(e.return,t,a)}function Os(e,t,a,n,r){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:r}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=n,l.tail=a,l.tailMode=r)}function Mp(e,t,a){var n=t.pendingProps,r=n.revealOrder,l=n.tail;if(Be(e,t,n.children,a),n=ae.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Fm(e,a,t);else if(e.tag===19)Fm(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(Y(ae,n),(t.mode&1)===0)t.memoizedState=null;else switch(r){case"forwards":for(a=t.child,r=null;a!==null;)e=a.alternate,e!==null&&Ho(e)===null&&(r=a),a=a.sibling;a=r,a===null?(r=t.child,t.child=null):(r=a.sibling,a.sibling=null),Os(t,!1,r,a,l);break;case"backwards":for(a=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Ho(e)===null){t.child=r;break}e=r.sibling,r.sibling=a,a=r,r=e}Os(t,!0,a,null,l);break;case"together":Os(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Io(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function ua(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),dn|=t.lanes,(a&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(I(153));if(t.child!==null){for(e=t.child,a=Oa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Oa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function pv(e,t,a){switch(t.tag){case 3:Dp(t),lr();break;case 5:ap(t);break;case 1:Ye(t.type)&&Bo(t);break;case 4:nc(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,r=t.memoizedProps.value;Y(qo,n._currentValue),n._currentValue=r;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(Y(ae,ae.current&1),t.flags|=128,null):(a&t.child.childLanes)!==0?Ep(e,t,a):(Y(ae,ae.current&1),e=ua(e,t,a),e!==null?e.sibling:null);Y(ae,ae.current&1);break;case 19:if(n=(a&t.childLanes)!==0,(e.flags&128)!==0){if(n)return Mp(e,t,a);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Y(ae,ae.current),n)break;return null;case 22:case 23:return t.lanes=0,Ip(e,t,a)}return ua(e,t,a)}var Np,Cd,Pp,Rp;Np=function(e,t){for(var a=t.child;a!==null;){if(a.tag===5||a.tag===6)e.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return;a=a.return}a.sibling.return=a.return,a=a.sibling}};Cd=function(){};Pp=function(e,t,a,n){var r=e.memoizedProps;if(r!==n){e=t.stateNode,an($t.current);var l=null;switch(a){case"input":r=Hs(e,r),n=Hs(e,n),l=[];break;case"select":r=re({},r,{value:void 0}),n=re({},n,{value:void 0}),l=[];break;case"textarea":r=Zs(e,r),n=Zs(e,n),l=[];break;default:typeof r.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=Oo)}Qs(a,n);var o;a=null;for(d in r)if(!n.hasOwnProperty(d)&&r.hasOwnProperty(d)&&r[d]!=null)if(d==="style"){var i=r[d];for(o in i)i.hasOwnProperty(o)&&(a||(a={}),a[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(nl.hasOwnProperty(d)?l||(l=[]):(l=l||[]).push(d,null));for(d in n){var s=n[d];if(i=r?.[d],n.hasOwnProperty(d)&&s!==i&&(s!=null||i!=null))if(d==="style")if(i){for(o in i)!i.hasOwnProperty(o)||s&&s.hasOwnProperty(o)||(a||(a={}),a[o]="");for(o in s)s.hasOwnProperty(o)&&i[o]!==s[o]&&(a||(a={}),a[o]=s[o])}else a||(l||(l=[]),l.push(d,a)),a=s;else d==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,i=i?i.__html:void 0,s!=null&&i!==s&&(l=l||[]).push(d,s)):d==="children"?typeof s!="string"&&typeof s!="number"||(l=l||[]).push(d,""+s):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(nl.hasOwnProperty(d)?(s!=null&&d==="onScroll"&&Q("scroll",e),l||i===s||(l=[])):(l=l||[]).push(d,s))}a&&(l=l||[]).push("style",a);var d=l;(t.updateQueue=d)&&(t.flags|=4)}};Rp=function(e,t,a,n){a!==n&&(t.flags|=4)};function Gr(e,t){if(!ee)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Re(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var r=e.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags&14680064,n|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags,n|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function fv(e,t,a){var n=t.pendingProps;switch(Yd(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Re(t),null;case 1:return Ye(t.type)&&jo(),Re(t),null;case 3:return n=t.stateNode,ir(),X(Ze),X(ze),lc(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(fo(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Mt!==null&&(Pd(Mt),Mt=null))),Cd(e,t),Re(t),null;case 5:rc(t);var r=an(fl.current);if(a=t.type,e!==null&&t.stateNode!=null)Pp(e,t,a,n,r),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(I(166));return Re(t),null}if(e=an($t.current),fo(t)){n=t.stateNode,a=t.type;var l=t.memoizedProps;switch(n[Ft]=t,n[gl]=l,e=(t.mode&1)!==0,a){case"dialog":Q("cancel",n),Q("close",n);break;case"iframe":case"object":case"embed":Q("load",n);break;case"video":case"audio":for(r=0;r<Wr.length;r++)Q(Wr[r],n);break;case"source":Q("error",n);break;case"img":case"image":case"link":Q("error",n),Q("load",n);break;case"details":Q("toggle",n);break;case"input":Yu(n,l),Q("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!l.multiple},Q("invalid",n);break;case"textarea":Xu(n,l),Q("invalid",n)}Qs(a,l),r=null;for(var o in l)if(l.hasOwnProperty(o)){var i=l[o];o==="children"?typeof i=="string"?n.textContent!==i&&(l.suppressHydrationWarning!==!0&&po(n.textContent,i,e),r=["children",i]):typeof i=="number"&&n.textContent!==""+i&&(l.suppressHydrationWarning!==!0&&po(n.textContent,i,e),r=["children",""+i]):nl.hasOwnProperty(o)&&i!=null&&o==="onScroll"&&Q("scroll",n)}switch(a){case"input":to(n),Qu(n,l,!0);break;case"textarea":to(n),Ju(n);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(n.onclick=Oo)}n=r,t.updateQueue=n,n!==null&&(t.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=ig(a)),e==="http://www.w3.org/1999/xhtml"?a==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=o.createElement(a,{is:n.is}):(e=o.createElement(a),a==="select"&&(o=e,n.multiple?o.multiple=!0:n.size&&(o.size=n.size))):e=o.createElementNS(e,a),e[Ft]=t,e[gl]=n,Np(e,t,!1,!1),t.stateNode=e;e:{switch(o=Xs(a,n),a){case"dialog":Q("cancel",e),Q("close",e),r=n;break;case"iframe":case"object":case"embed":Q("load",e),r=n;break;case"video":case"audio":for(r=0;r<Wr.length;r++)Q(Wr[r],e);r=n;break;case"source":Q("error",e),r=n;break;case"img":case"image":case"link":Q("error",e),Q("load",e),r=n;break;case"details":Q("toggle",e),r=n;break;case"input":Yu(e,n),r=Hs(e,n),Q("invalid",e);break;case"option":r=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},r=re({},n,{value:void 0}),Q("invalid",e);break;case"textarea":Xu(e,n),r=Zs(e,n),Q("invalid",e);break;default:r=n}Qs(a,r),i=r;for(l in i)if(i.hasOwnProperty(l)){var s=i[l];l==="style"?cg(e,s):l==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&sg(e,s)):l==="children"?typeof s=="string"?(a!=="textarea"||s!=="")&&rl(e,s):typeof s=="number"&&rl(e,""+s):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(nl.hasOwnProperty(l)?s!=null&&l==="onScroll"&&Q("scroll",e):s!=null&&zd(e,l,s,o))}switch(a){case"input":to(e),Qu(e,n,!1);break;case"textarea":to(e),Ju(e);break;case"option":n.value!=null&&e.setAttribute("value",""+ja(n.value));break;case"select":e.multiple=!!n.multiple,l=n.value,l!=null?Qn(e,!!n.multiple,l,!1):n.defaultValue!=null&&Qn(e,!!n.multiple,n.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=Oo)}switch(a){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Re(t),null;case 6:if(e&&t.stateNode!=null)Rp(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(I(166));if(a=an(fl.current),an($t.current),fo(t)){if(n=t.stateNode,a=t.memoizedProps,n[Ft]=t,(l=n.nodeValue!==a)&&(e=lt,e!==null))switch(e.tag){case 3:po(n.nodeValue,a,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&po(n.nodeValue,a,(e.mode&1)!==0)}l&&(t.flags|=4)}else n=(a.nodeType===9?a:a.ownerDocument).createTextNode(n),n[Ft]=t,t.stateNode=n}return Re(t),null;case 13:if(X(ae),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ee&&rt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Qg(),lr(),t.flags|=98560,l=!1;else if(l=fo(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(I(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(I(317));l[Ft]=t}else lr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Re(t),l=!1}else Mt!==null&&(Pd(Mt),Mt=null),l=!0;if(!l)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=a,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(ae.current&1)!==0?we===0&&(we=3):yc())),t.updateQueue!==null&&(t.flags|=4),Re(t),null);case 4:return ir(),Cd(e,t),e===null&&ul(t.stateNode.containerInfo),Re(t),null;case 10:return ec(t.type._context),Re(t),null;case 17:return Ye(t.type)&&jo(),Re(t),null;case 19:if(X(ae),l=t.memoizedState,l===null)return Re(t),null;if(n=(t.flags&128)!==0,o=l.rendering,o===null)if(n)Gr(l,!1);else{if(we!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Ho(e),o!==null){for(t.flags|=128,Gr(l,!1),n=o.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=a,a=t.child;a!==null;)l=a,e=n,l.flags&=14680066,o=l.alternate,o===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=o.childLanes,l.lanes=o.lanes,l.child=o.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=o.memoizedProps,l.memoizedState=o.memoizedState,l.updateQueue=o.updateQueue,l.type=o.type,e=o.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a=a.sibling;return Y(ae,ae.current&1|2),t.child}e=e.sibling}l.tail!==null&&se()>dr&&(t.flags|=128,n=!0,Gr(l,!1),t.lanes=4194304)}else{if(!n)if(e=Ho(o),e!==null){if(t.flags|=128,n=!0,a=e.updateQueue,a!==null&&(t.updateQueue=a,t.flags|=4),Gr(l,!0),l.tail===null&&l.tailMode==="hidden"&&!o.alternate&&!ee)return Re(t),null}else 2*se()-l.renderingStartTime>dr&&a!==1073741824&&(t.flags|=128,n=!0,Gr(l,!1),t.lanes=4194304);l.isBackwards?(o.sibling=t.child,t.child=o):(a=l.last,a!==null?a.sibling=o:t.child=o,l.last=o)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=se(),t.sibling=null,a=ae.current,Y(ae,n?a&1|2:a&1),t):(Re(t),null);case 22:case 23:return hc(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&(t.mode&1)!==0?(nt&1073741824)!==0&&(Re(t),t.subtreeFlags&6&&(t.flags|=8192)):Re(t),null;case 24:return null;case 25:return null}throw Error(I(156,t.tag))}function hv(e,t){switch(Yd(t),t.tag){case 1:return Ye(t.type)&&jo(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ir(),X(Ze),X(ze),lc(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return rc(t),null;case 13:if(X(ae),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(I(340));lr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return X(ae),null;case 4:return ir(),null;case 10:return ec(t.type._context),null;case 22:case 23:return hc(),null;case 24:return null;default:return null}}var bo=!1,Te=!1,yv=typeof WeakSet=="function"?WeakSet:Set,M=null;function Zn(e,t){var a=e.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(n){oe(e,t,n)}else a.current=null}function Sd(e,t,a){try{a()}catch(n){oe(e,t,n)}}var qm=!1;function bv(e,t){if(sd=zo,e=Og(),Kd(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var r=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var o=0,i=-1,s=-1,d=0,c=0,u=e,g=null;t:for(;;){for(var h;u!==a||r!==0&&u.nodeType!==3||(i=o+r),u!==l||n!==0&&u.nodeType!==3||(s=o+n),u.nodeType===3&&(o+=u.nodeValue.length),(h=u.firstChild)!==null;)g=u,u=h;for(;;){if(u===e)break t;if(g===a&&++d===r&&(i=o),g===l&&++c===n&&(s=o),(h=u.nextSibling)!==null)break;u=g,g=u.parentNode}u=h}a=i===-1||s===-1?null:{start:i,end:s}}else a=null}a=a||{start:0,end:0}}else a=null;for(dd={focusedElem:e,selectionRange:a},zo=!1,M=t;M!==null;)if(t=M,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,M=e;else for(;M!==null;){t=M;try{var b=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(b!==null){var v=b.memoizedProps,w=b.memoizedState,f=t.stateNode,m=f.getSnapshotBeforeUpdate(t.elementType===t.type?v:Dt(t.type,v),w);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(I(163))}}catch(y){oe(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,M=e;break}M=t.return}return b=qm,qm=!1,b}function el(e,t,a){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&e)===e){var l=r.destroy;r.destroy=void 0,l!==void 0&&Sd(t,a,l)}r=r.next}while(r!==n)}}function si(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var a=t=t.next;do{if((a.tag&e)===e){var n=a.create;a.destroy=n()}a=a.next}while(a!==t)}}function Id(e){var t=e.ref;if(t!==null){var a=e.stateNode;e.tag,e=a,typeof t=="function"?t(e):t.current=e}}function Tp(e){var t=e.alternate;t!==null&&(e.alternate=null,Tp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ft],delete t[gl],delete t[md],delete t[ev],delete t[tv])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function zp(e){return e.tag===5||e.tag===3||e.tag===4}function $m(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||zp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ld(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.nodeType===8?a.parentNode.insertBefore(e,t):a.insertBefore(e,t):(a.nodeType===8?(t=a.parentNode,t.insertBefore(e,a)):(t=a,t.appendChild(e)),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Oo));else if(n!==4&&(e=e.child,e!==null))for(Ld(e,t,a),e=e.sibling;e!==null;)Ld(e,t,a),e=e.sibling}function Dd(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(Dd(e,t,a),e=e.sibling;e!==null;)Dd(e,t,a),e=e.sibling}var Le=null,Et=!1;function Ca(e,t,a){for(a=a.child;a!==null;)Up(e,t,a),a=a.sibling}function Up(e,t,a){if(qt&&typeof qt.onCommitFiberUnmount=="function")try{qt.onCommitFiberUnmount(ei,a)}catch{}switch(a.tag){case 5:Te||Zn(a,t);case 6:var n=Le,r=Et;Le=null,Ca(e,t,a),Le=n,Et=r,Le!==null&&(Et?(e=Le,a=a.stateNode,e.nodeType===8?e.parentNode.removeChild(a):e.removeChild(a)):Le.removeChild(a.stateNode));break;case 18:Le!==null&&(Et?(e=Le,a=a.stateNode,e.nodeType===8?Ns(e.parentNode,a):e.nodeType===1&&Ns(e,a),sl(e)):Ns(Le,a.stateNode));break;case 4:n=Le,r=Et,Le=a.stateNode.containerInfo,Et=!0,Ca(e,t,a),Le=n,Et=r;break;case 0:case 11:case 14:case 15:if(!Te&&(n=a.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){r=n=n.next;do{var l=r,o=l.destroy;l=l.tag,o!==void 0&&((l&2)!==0||(l&4)!==0)&&Sd(a,t,o),r=r.next}while(r!==n)}Ca(e,t,a);break;case 1:if(!Te&&(Zn(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=a.memoizedProps,n.state=a.memoizedState,n.componentWillUnmount()}catch(i){oe(a,t,i)}Ca(e,t,a);break;case 21:Ca(e,t,a);break;case 22:a.mode&1?(Te=(n=Te)||a.memoizedState!==null,Ca(e,t,a),Te=n):Ca(e,t,a);break;default:Ca(e,t,a)}}function Vm(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var a=e.stateNode;a===null&&(a=e.stateNode=new yv),t.forEach(function(n){var r=Lv.bind(null,e,n);a.has(n)||(a.add(n),n.then(r,r))})}}function Lt(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var r=a[n];try{var l=e,o=t,i=o;e:for(;i!==null;){switch(i.tag){case 5:Le=i.stateNode,Et=!1;break e;case 3:Le=i.stateNode.containerInfo,Et=!0;break e;case 4:Le=i.stateNode.containerInfo,Et=!0;break e}i=i.return}if(Le===null)throw Error(I(160));Up(l,o,r),Le=null,Et=!1;var s=r.alternate;s!==null&&(s.return=null),r.return=null}catch(d){oe(r,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Ap(t,e),t=t.sibling}function Ap(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Lt(t,e),Bt(e),n&4){try{el(3,e,e.return),si(3,e)}catch(v){oe(e,e.return,v)}try{el(5,e,e.return)}catch(v){oe(e,e.return,v)}}break;case 1:Lt(t,e),Bt(e),n&512&&a!==null&&Zn(a,a.return);break;case 5:if(Lt(t,e),Bt(e),n&512&&a!==null&&Zn(a,a.return),e.flags&32){var r=e.stateNode;try{rl(r,"")}catch(v){oe(e,e.return,v)}}if(n&4&&(r=e.stateNode,r!=null)){var l=e.memoizedProps,o=a!==null?a.memoizedProps:l,i=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{i==="input"&&l.type==="radio"&&l.name!=null&&lg(r,l),Xs(i,o);var d=Xs(i,l);for(o=0;o<s.length;o+=2){var c=s[o],u=s[o+1];c==="style"?cg(r,u):c==="dangerouslySetInnerHTML"?sg(r,u):c==="children"?rl(r,u):zd(r,c,u,d)}switch(i){case"input":Ws(r,l);break;case"textarea":og(r,l);break;case"select":var g=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!l.multiple;var h=l.value;h!=null?Qn(r,!!l.multiple,h,!1):g!==!!l.multiple&&(l.defaultValue!=null?Qn(r,!!l.multiple,l.defaultValue,!0):Qn(r,!!l.multiple,l.multiple?[]:"",!1))}r[gl]=l}catch(v){oe(e,e.return,v)}}break;case 6:if(Lt(t,e),Bt(e),n&4){if(e.stateNode===null)throw Error(I(162));r=e.stateNode,l=e.memoizedProps;try{r.nodeValue=l}catch(v){oe(e,e.return,v)}}break;case 3:if(Lt(t,e),Bt(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{sl(t.containerInfo)}catch(v){oe(e,e.return,v)}break;case 4:Lt(t,e),Bt(e);break;case 13:Lt(t,e),Bt(e),r=e.child,r.flags&8192&&(l=r.memoizedState!==null,r.stateNode.isHidden=l,!l||r.alternate!==null&&r.alternate.memoizedState!==null||(pc=se())),n&4&&Vm(e);break;case 22:if(c=a!==null&&a.memoizedState!==null,e.mode&1?(Te=(d=Te)||c,Lt(t,e),Te=d):Lt(t,e),Bt(e),n&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!c&&(e.mode&1)!==0)for(M=e,c=e.child;c!==null;){for(u=M=c;M!==null;){switch(g=M,h=g.child,g.tag){case 0:case 11:case 14:case 15:el(4,g,g.return);break;case 1:Zn(g,g.return);var b=g.stateNode;if(typeof b.componentWillUnmount=="function"){n=g,a=g.return;try{t=n,b.props=t.memoizedProps,b.state=t.memoizedState,b.componentWillUnmount()}catch(v){oe(n,a,v)}}break;case 5:Zn(g,g.return);break;case 22:if(g.memoizedState!==null){Wm(u);continue}}h!==null?(h.return=g,M=h):Wm(u)}c=c.sibling}e:for(c=null,u=e;;){if(u.tag===5){if(c===null){c=u;try{r=u.stateNode,d?(l=r.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(i=u.stateNode,s=u.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null,i.style.display=dg("display",o))}catch(v){oe(e,e.return,v)}}}else if(u.tag===6){if(c===null)try{u.stateNode.nodeValue=d?"":u.memoizedProps}catch(v){oe(e,e.return,v)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===e)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break e;for(;u.sibling===null;){if(u.return===null||u.return===e)break e;c===u&&(c=null),u=u.return}c===u&&(c=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:Lt(t,e),Bt(e),n&4&&Vm(e);break;case 21:break;default:Lt(t,e),Bt(e)}}function Bt(e){var t=e.flags;if(t&2){try{e:{for(var a=e.return;a!==null;){if(zp(a)){var n=a;break e}a=a.return}throw Error(I(160))}switch(n.tag){case 5:var r=n.stateNode;n.flags&32&&(rl(r,""),n.flags&=-33);var l=$m(e);Dd(e,l,r);break;case 3:case 4:var o=n.stateNode.containerInfo,i=$m(e);Ld(e,i,o);break;default:throw Error(I(161))}}catch(s){oe(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function vv(e,t,a){M=e,Op(e,t,a)}function Op(e,t,a){for(var n=(e.mode&1)!==0;M!==null;){var r=M,l=r.child;if(r.tag===22&&n){var o=r.memoizedState!==null||bo;if(!o){var i=r.alternate,s=i!==null&&i.memoizedState!==null||Te;i=bo;var d=Te;if(bo=o,(Te=s)&&!d)for(M=r;M!==null;)o=M,s=o.child,o.tag===22&&o.memoizedState!==null?Km(r):s!==null?(s.return=o,M=s):Km(r);for(;l!==null;)M=l,Op(l,t,a),l=l.sibling;M=r,bo=i,Te=d}Hm(e,t,a)}else(r.subtreeFlags&8772)!==0&&l!==null?(l.return=r,M=l):Hm(e,t,a)}}function Hm(e){for(;M!==null;){var t=M;if((t.flags&8772)!==0){var a=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Te||si(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!Te)if(a===null)n.componentDidMount();else{var r=t.elementType===t.type?a.memoizedProps:Dt(t.type,a.memoizedProps);n.componentDidUpdate(r,a.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&Mm(t,l,n);break;case 3:var o=t.updateQueue;if(o!==null){if(a=null,t.child!==null)switch(t.child.tag){case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}Mm(t,o,a)}break;case 5:var i=t.stateNode;if(a===null&&t.flags&4){a=i;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&a.focus();break;case"img":s.src&&(a.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var c=d.memoizedState;if(c!==null){var u=c.dehydrated;u!==null&&sl(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(I(163))}Te||t.flags&512&&Id(t)}catch(g){oe(t,t.return,g)}}if(t===e){M=null;break}if(a=t.sibling,a!==null){a.return=t.return,M=a;break}M=t.return}}function Wm(e){for(;M!==null;){var t=M;if(t===e){M=null;break}var a=t.sibling;if(a!==null){a.return=t.return,M=a;break}M=t.return}}function Km(e){for(;M!==null;){var t=M;try{switch(t.tag){case 0:case 11:case 15:var a=t.return;try{si(4,t)}catch(s){oe(t,a,s)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var r=t.return;try{n.componentDidMount()}catch(s){oe(t,r,s)}}var l=t.return;try{Id(t)}catch(s){oe(t,l,s)}break;case 5:var o=t.return;try{Id(t)}catch(s){oe(t,o,s)}}}catch(s){oe(t,t.return,s)}if(t===e){M=null;break}var i=t.sibling;if(i!==null){i.return=t.return,M=i;break}M=t.return}}var _v=Math.ceil,Zo=ma.ReactCurrentDispatcher,mc=ma.ReactCurrentOwner,_t=ma.ReactCurrentBatchConfig,G=0,Ce=null,pe=null,De=0,nt=0,Yn=Fa(0),we=0,vl=null,dn=0,di=0,gc=0,tl=null,We=null,pc=0,dr=1/0,na=null,Yo=!1,Ed=null,Ua=null,vo=!1,Ma=null,Qo=0,al=0,Md=null,Lo=-1,Do=0;function Ge(){return(G&6)!==0?se():Lo!==-1?Lo:Lo=se()}function Aa(e){return(e.mode&1)===0?1:(G&2)!==0&&De!==0?De&-De:nv.transition!==null?(Do===0&&(Do=xg()),Do):(e=V,e!==0||(e=window.event,e=e===void 0?16:Eg(e.type)),e)}function Pt(e,t,a,n){if(50<al)throw al=0,Md=null,Error(I(185));_l(e,a,n),((G&2)===0||e!==Ce)&&(e===Ce&&((G&2)===0&&(di|=a),we===4&&Da(e,De)),Qe(e,n),a===1&&G===0&&(t.mode&1)===0&&(dr=se()+500,li&&qa()))}function Qe(e,t){var a=e.callbackNode;l0(e,t);var n=To(e,e===Ce?De:0);if(n===0)a!==null&&am(a),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(a!=null&&am(a),t===1)e.tag===0?av(Zm.bind(null,e)):Kg(Zm.bind(null,e)),X0(function(){(G&6)===0&&qa()}),a=null;else{switch(kg(n)){case 1:a=Bd;break;case 4:a=_g;break;case 16:a=Ro;break;case 536870912:a=wg;break;default:a=Ro}a=Hp(a,jp.bind(null,e))}e.callbackPriority=t,e.callbackNode=a}}function jp(e,t){if(Lo=-1,Do=0,(G&6)!==0)throw Error(I(327));var a=e.callbackNode;if(ar()&&e.callbackNode!==a)return null;var n=To(e,e===Ce?De:0);if(n===0)return null;if((n&30)!==0||(n&e.expiredLanes)!==0||t)t=Xo(e,n);else{t=n;var r=G;G|=2;var l=Gp();(Ce!==e||De!==t)&&(na=null,dr=se()+500,nn(e,t));do try{kv();break}catch(i){Bp(e,i)}while(!0);Jd(),Zo.current=l,G=r,pe!==null?t=0:(Ce=null,De=0,t=we)}if(t!==0){if(t===2&&(r=nd(e),r!==0&&(n=r,t=Nd(e,r))),t===1)throw a=vl,nn(e,0),Da(e,n),Qe(e,se()),a;if(t===6)Da(e,n);else{if(r=e.current.alternate,(n&30)===0&&!wv(r)&&(t=Xo(e,n),t===2&&(l=nd(e),l!==0&&(n=l,t=Nd(e,l))),t===1))throw a=vl,nn(e,0),Da(e,n),Qe(e,se()),a;switch(e.finishedWork=r,e.finishedLanes=n,t){case 0:case 1:throw Error(I(345));case 2:Ja(e,We,na);break;case 3:if(Da(e,n),(n&130023424)===n&&(t=pc+500-se(),10<t)){if(To(e,0)!==0)break;if(r=e.suspendedLanes,(r&n)!==n){Ge(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=ud(Ja.bind(null,e,We,na),t);break}Ja(e,We,na);break;case 4:if(Da(e,n),(n&4194240)===n)break;for(t=e.eventTimes,r=-1;0<n;){var o=31-Nt(n);l=1<<o,o=t[o],o>r&&(r=o),n&=~l}if(n=r,n=se()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*_v(n/1960))-n,10<n){e.timeoutHandle=ud(Ja.bind(null,e,We,na),n);break}Ja(e,We,na);break;case 5:Ja(e,We,na);break;default:throw Error(I(329))}}}return Qe(e,se()),e.callbackNode===a?jp.bind(null,e):null}function Nd(e,t){var a=tl;return e.current.memoizedState.isDehydrated&&(nn(e,t).flags|=256),e=Xo(e,t),e!==2&&(t=We,We=a,t!==null&&Pd(t)),e}function Pd(e){We===null?We=e:We.push.apply(We,e)}function wv(e){for(var t=e;;){if(t.flags&16384){var a=t.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var n=0;n<a.length;n++){var r=a[n],l=r.getSnapshot;r=r.value;try{if(!Rt(l(),r))return!1}catch{return!1}}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Da(e,t){for(t&=~gc,t&=~di,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var a=31-Nt(t),n=1<<a;e[a]=-1,t&=~n}}function Zm(e){if((G&6)!==0)throw Error(I(327));ar();var t=To(e,0);if((t&1)===0)return Qe(e,se()),null;var a=Xo(e,t);if(e.tag!==0&&a===2){var n=nd(e);n!==0&&(t=n,a=Nd(e,n))}if(a===1)throw a=vl,nn(e,0),Da(e,t),Qe(e,se()),a;if(a===6)throw Error(I(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Ja(e,We,na),Qe(e,se()),null}function fc(e,t){var a=G;G|=1;try{return e(t)}finally{G=a,G===0&&(dr=se()+500,li&&qa())}}function cn(e){Ma!==null&&Ma.tag===0&&(G&6)===0&&ar();var t=G;G|=1;var a=_t.transition,n=V;try{if(_t.transition=null,V=1,e)return e()}finally{V=n,_t.transition=a,G=t,(G&6)===0&&qa()}}function hc(){nt=Yn.current,X(Yn)}function nn(e,t){e.finishedWork=null,e.finishedLanes=0;var a=e.timeoutHandle;if(a!==-1&&(e.timeoutHandle=-1,Q0(a)),pe!==null)for(a=pe.return;a!==null;){var n=a;switch(Yd(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&jo();break;case 3:ir(),X(Ze),X(ze),lc();break;case 5:rc(n);break;case 4:ir();break;case 13:X(ae);break;case 19:X(ae);break;case 10:ec(n.type._context);break;case 22:case 23:hc()}a=a.return}if(Ce=e,pe=e=Oa(e.current,null),De=nt=t,we=0,vl=null,gc=di=dn=0,We=tl=null,tn!==null){for(t=0;t<tn.length;t++)if(a=tn[t],n=a.interleaved,n!==null){a.interleaved=null;var r=n.next,l=a.pending;if(l!==null){var o=l.next;l.next=r,n.next=o}a.pending=n}tn=null}return e}function Bp(e,t){do{var a=pe;try{if(Jd(),Co.current=Ko,Wo){for(var n=ne.memoizedState;n!==null;){var r=n.queue;r!==null&&(r.pending=null),n=n.next}Wo=!1}if(sn=0,ke=_e=ne=null,Jr=!1,hl=0,mc.current=null,a===null||a.return===null){we=1,vl=t,pe=null;break}e:{var l=e,o=a.return,i=a,s=t;if(t=De,i.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=s,c=i,u=c.tag;if((c.mode&1)===0&&(u===0||u===11||u===15)){var g=c.alternate;g?(c.updateQueue=g.updateQueue,c.memoizedState=g.memoizedState,c.lanes=g.lanes):(c.updateQueue=null,c.memoizedState=null)}var h=Um(o);if(h!==null){h.flags&=-257,Am(h,o,i,l,t),h.mode&1&&zm(l,d,t),t=h,s=d;var b=t.updateQueue;if(b===null){var v=new Set;v.add(s),t.updateQueue=v}else b.add(s);break e}else{if((t&1)===0){zm(l,d,t),yc();break e}s=Error(I(426))}}else if(ee&&i.mode&1){var w=Um(o);if(w!==null){(w.flags&65536)===0&&(w.flags|=256),Am(w,o,i,l,t),Qd(sr(s,i));break e}}l=s=sr(s,i),we!==4&&(we=2),tl===null?tl=[l]:tl.push(l),l=o;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var f=kp(l,s,t);Em(l,f);break e;case 1:i=s;var m=l.type,p=l.stateNode;if((l.flags&128)===0&&(typeof m.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(Ua===null||!Ua.has(p)))){l.flags|=65536,t&=-t,l.lanes|=t;var y=Cp(l,i,t);Em(l,y);break e}}l=l.return}while(l!==null)}qp(a)}catch(_){t=_,pe===a&&a!==null&&(pe=a=a.return);continue}break}while(!0)}function Gp(){var e=Zo.current;return Zo.current=Ko,e===null?Ko:e}function yc(){(we===0||we===3||we===2)&&(we=4),Ce===null||(dn&268435455)===0&&(di&268435455)===0||Da(Ce,De)}function Xo(e,t){var a=G;G|=2;var n=Gp();(Ce!==e||De!==t)&&(na=null,nn(e,t));do try{xv();break}catch(r){Bp(e,r)}while(!0);if(Jd(),G=a,Zo.current=n,pe!==null)throw Error(I(261));return Ce=null,De=0,we}function xv(){for(;pe!==null;)Fp(pe)}function kv(){for(;pe!==null&&!Yb();)Fp(pe)}function Fp(e){var t=Vp(e.alternate,e,nt);e.memoizedProps=e.pendingProps,t===null?qp(e):pe=t,mc.current=null}function qp(e){var t=e;do{var a=t.alternate;if(e=t.return,(t.flags&32768)===0){if(a=fv(a,t,nt),a!==null){pe=a;return}}else{if(a=hv(a,t),a!==null){a.flags&=32767,pe=a;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{we=6,pe=null;return}}if(t=t.sibling,t!==null){pe=t;return}pe=t=e}while(t!==null);we===0&&(we=5)}function Ja(e,t,a){var n=V,r=_t.transition;try{_t.transition=null,V=1,Cv(e,t,a,n)}finally{_t.transition=r,V=n}return null}function Cv(e,t,a,n){do ar();while(Ma!==null);if((G&6)!==0)throw Error(I(327));a=e.finishedWork;var r=e.finishedLanes;if(a===null)return null;if(e.finishedWork=null,e.finishedLanes=0,a===e.current)throw Error(I(177));e.callbackNode=null,e.callbackPriority=0;var l=a.lanes|a.childLanes;if(o0(e,l),e===Ce&&(pe=Ce=null,De=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||vo||(vo=!0,Hp(Ro,function(){return ar(),null})),l=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||l){l=_t.transition,_t.transition=null;var o=V;V=1;var i=G;G|=4,mc.current=null,bv(e,a),Ap(a,e),H0(dd),zo=!!sd,dd=sd=null,e.current=a,vv(a,e,r),Qb(),G=i,V=o,_t.transition=l}else e.current=a;if(vo&&(vo=!1,Ma=e,Qo=r),l=e.pendingLanes,l===0&&(Ua=null),e0(a.stateNode,n),Qe(e,se()),t!==null)for(n=e.onRecoverableError,a=0;a<t.length;a++)r=t[a],n(r.value,{componentStack:r.stack,digest:r.digest});if(Yo)throw Yo=!1,e=Ed,Ed=null,e;return(Qo&1)!==0&&e.tag!==0&&ar(),l=e.pendingLanes,(l&1)!==0?e===Md?al++:(al=0,Md=e):al=0,qa(),null}function ar(){if(Ma!==null){var e=kg(Qo),t=_t.transition,a=V;try{if(_t.transition=null,V=16>e?16:e,Ma===null)var n=!1;else{if(e=Ma,Ma=null,Qo=0,(G&6)!==0)throw Error(I(331));var r=G;for(G|=4,M=e.current;M!==null;){var l=M,o=l.child;if((M.flags&16)!==0){var i=l.deletions;if(i!==null){for(var s=0;s<i.length;s++){var d=i[s];for(M=d;M!==null;){var c=M;switch(c.tag){case 0:case 11:case 15:el(8,c,l)}var u=c.child;if(u!==null)u.return=c,M=u;else for(;M!==null;){c=M;var g=c.sibling,h=c.return;if(Tp(c),c===d){M=null;break}if(g!==null){g.return=h,M=g;break}M=h}}}var b=l.alternate;if(b!==null){var v=b.child;if(v!==null){b.child=null;do{var w=v.sibling;v.sibling=null,v=w}while(v!==null)}}M=l}}if((l.subtreeFlags&2064)!==0&&o!==null)o.return=l,M=o;else e:for(;M!==null;){if(l=M,(l.flags&2048)!==0)switch(l.tag){case 0:case 11:case 15:el(9,l,l.return)}var f=l.sibling;if(f!==null){f.return=l.return,M=f;break e}M=l.return}}var m=e.current;for(M=m;M!==null;){o=M;var p=o.child;if((o.subtreeFlags&2064)!==0&&p!==null)p.return=o,M=p;else e:for(o=m;M!==null;){if(i=M,(i.flags&2048)!==0)try{switch(i.tag){case 0:case 11:case 15:si(9,i)}}catch(_){oe(i,i.return,_)}if(i===o){M=null;break e}var y=i.sibling;if(y!==null){y.return=i.return,M=y;break e}M=i.return}}if(G=r,qa(),qt&&typeof qt.onPostCommitFiberRoot=="function")try{qt.onPostCommitFiberRoot(ei,e)}catch{}n=!0}return n}finally{V=a,_t.transition=t}}return!1}function Ym(e,t,a){t=sr(a,t),t=kp(e,t,1),e=za(e,t,1),t=Ge(),e!==null&&(_l(e,1,t),Qe(e,t))}function oe(e,t,a){if(e.tag===3)Ym(e,e,a);else for(;t!==null;){if(t.tag===3){Ym(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ua===null||!Ua.has(n))){e=sr(a,e),e=Cp(t,e,1),t=za(t,e,1),e=Ge(),t!==null&&(_l(t,1,e),Qe(t,e));break}}t=t.return}}function Sv(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),t=Ge(),e.pingedLanes|=e.suspendedLanes&a,Ce===e&&(De&a)===a&&(we===4||we===3&&(De&130023424)===De&&500>se()-pc?nn(e,0):gc|=a),Qe(e,t)}function $p(e,t){t===0&&((e.mode&1)===0?t=1:(t=ro,ro<<=1,(ro&130023424)===0&&(ro=4194304)));var a=Ge();e=ca(e,t),e!==null&&(_l(e,t,a),Qe(e,a))}function Iv(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),$p(e,a)}function Lv(e,t){var a=0;switch(e.tag){case 13:var n=e.stateNode,r=e.memoizedState;r!==null&&(a=r.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(I(314))}n!==null&&n.delete(t),$p(e,a)}var Vp;Vp=function(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ze.current)Ke=!0;else{if((e.lanes&a)===0&&(t.flags&128)===0)return Ke=!1,pv(e,t,a);Ke=(e.flags&131072)!==0}else Ke=!1,ee&&(t.flags&1048576)!==0&&Zg(t,Fo,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;Io(e,t),e=t.pendingProps;var r=rr(t,ze.current);tr(t,a),r=ic(null,t,n,e,r,a);var l=sc();return t.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ye(n)?(l=!0,Bo(t)):l=!1,t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,ac(t),r.updater=ii,t.stateNode=r,r._reactInternals=t,bd(t,n,e,a),t=wd(null,t,n,!0,l,a)):(t.tag=0,ee&&l&&Zd(t),Be(null,t,r,a),t=t.child),t;case 16:n=t.elementType;e:{switch(Io(e,t),e=t.pendingProps,r=n._init,n=r(n._payload),t.type=n,r=t.tag=Ev(n),e=Dt(n,e),r){case 0:t=_d(null,t,n,e,a);break e;case 1:t=Bm(null,t,n,e,a);break e;case 11:t=Om(null,t,n,e,a);break e;case 14:t=jm(null,t,n,Dt(n.type,e),a);break e}throw Error(I(306,n,""))}return t;case 0:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:Dt(n,r),_d(e,t,n,r,a);case 1:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:Dt(n,r),Bm(e,t,n,r,a);case 3:e:{if(Dp(t),e===null)throw Error(I(387));n=t.pendingProps,l=t.memoizedState,r=l.element,tp(e,t),Vo(t,n,null,a);var o=t.memoizedState;if(n=o.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){r=sr(Error(I(423)),t),t=Gm(e,t,n,a,r);break e}else if(n!==r){r=sr(Error(I(424)),t),t=Gm(e,t,n,a,r);break e}else for(rt=Ta(t.stateNode.containerInfo.firstChild),lt=t,ee=!0,Mt=null,a=Jg(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(lr(),n===r){t=ua(e,t,a);break e}Be(e,t,n,a)}t=t.child}return t;case 5:return ap(t),e===null&&fd(t),n=t.type,r=t.pendingProps,l=e!==null?e.memoizedProps:null,o=r.children,cd(n,r)?o=null:l!==null&&cd(n,l)&&(t.flags|=32),Lp(e,t),Be(e,t,o,a),t.child;case 6:return e===null&&fd(t),null;case 13:return Ep(e,t,a);case 4:return nc(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=or(t,null,n,a):Be(e,t,n,a),t.child;case 11:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:Dt(n,r),Om(e,t,n,r,a);case 7:return Be(e,t,t.pendingProps,a),t.child;case 8:return Be(e,t,t.pendingProps.children,a),t.child;case 12:return Be(e,t,t.pendingProps.children,a),t.child;case 10:e:{if(n=t.type._context,r=t.pendingProps,l=t.memoizedProps,o=r.value,Y(qo,n._currentValue),n._currentValue=o,l!==null)if(Rt(l.value,o)){if(l.children===r.children&&!Ze.current){t=ua(e,t,a);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var i=l.dependencies;if(i!==null){o=l.child;for(var s=i.firstContext;s!==null;){if(s.context===n){if(l.tag===1){s=ia(-1,a&-a),s.tag=2;var d=l.updateQueue;if(d!==null){d=d.shared;var c=d.pending;c===null?s.next=s:(s.next=c.next,c.next=s),d.pending=s}}l.lanes|=a,s=l.alternate,s!==null&&(s.lanes|=a),hd(l.return,a,t),i.lanes|=a;break}s=s.next}}else if(l.tag===10)o=l.type===t.type?null:l.child;else if(l.tag===18){if(o=l.return,o===null)throw Error(I(341));o.lanes|=a,i=o.alternate,i!==null&&(i.lanes|=a),hd(o,a,t),o=l.sibling}else o=l.child;if(o!==null)o.return=l;else for(o=l;o!==null;){if(o===t){o=null;break}if(l=o.sibling,l!==null){l.return=o.return,o=l;break}o=o.return}l=o}Be(e,t,r.children,a),t=t.child}return t;case 9:return r=t.type,n=t.pendingProps.children,tr(t,a),r=wt(r),n=n(r),t.flags|=1,Be(e,t,n,a),t.child;case 14:return n=t.type,r=Dt(n,t.pendingProps),r=Dt(n.type,r),jm(e,t,n,r,a);case 15:return Sp(e,t,t.type,t.pendingProps,a);case 17:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:Dt(n,r),Io(e,t),t.tag=1,Ye(n)?(e=!0,Bo(t)):e=!1,tr(t,a),xp(t,n,r),bd(t,n,r,a),wd(null,t,n,!0,e,a);case 19:return Mp(e,t,a);case 22:return Ip(e,t,a)}throw Error(I(156,t.tag))};function Hp(e,t){return vg(e,t)}function Dv(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vt(e,t,a,n){return new Dv(e,t,a,n)}function bc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ev(e){if(typeof e=="function")return bc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ad)return 11;if(e===Od)return 14}return 2}function Oa(e,t){var a=e.alternate;return a===null?(a=vt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&14680064,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a}function Eo(e,t,a,n,r,l){var o=2;if(n=e,typeof e=="function")bc(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Bn:return rn(a.children,r,l,t);case Ud:o=8,r|=8;break;case Fs:return e=vt(12,a,t,r|2),e.elementType=Fs,e.lanes=l,e;case qs:return e=vt(13,a,t,r),e.elementType=qs,e.lanes=l,e;case $s:return e=vt(19,a,t,r),e.elementType=$s,e.lanes=l,e;case ag:return ci(a,r,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case eg:o=10;break e;case tg:o=9;break e;case Ad:o=11;break e;case Od:o=14;break e;case Sa:o=16,n=null;break e}throw Error(I(130,e==null?e:typeof e,""))}return t=vt(o,a,t,r),t.elementType=e,t.type=n,t.lanes=l,t}function rn(e,t,a,n){return e=vt(7,e,n,t),e.lanes=a,e}function ci(e,t,a,n){return e=vt(22,e,n,t),e.elementType=ag,e.lanes=a,e.stateNode={isHidden:!1},e}function js(e,t,a){return e=vt(6,e,null,t),e.lanes=a,e}function Bs(e,t,a){return t=vt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Mv(e,t,a,n,r){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ks(0),this.expirationTimes=ks(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ks(0),this.identifierPrefix=n,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function vc(e,t,a,n,r,l,o,i,s){return e=new Mv(e,t,a,i,s),t===1?(t=1,l===!0&&(t|=8)):t=0,l=vt(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:n,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},ac(l),e}function Nv(e,t,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:jn,key:n==null?null:""+n,children:e,containerInfo:t,implementation:a}}function Wp(e){if(!e)return Ba;e=e._reactInternals;e:{if(mn(e)!==e||e.tag!==1)throw Error(I(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ye(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(I(171))}if(e.tag===1){var a=e.type;if(Ye(a))return Wg(e,a,t)}return t}function Kp(e,t,a,n,r,l,o,i,s){return e=vc(a,n,!0,e,r,l,o,i,s),e.context=Wp(null),a=e.current,n=Ge(),r=Aa(a),l=ia(n,r),l.callback=t??null,za(a,l,r),e.current.lanes=r,_l(e,r,n),Qe(e,n),e}function ui(e,t,a,n){var r=t.current,l=Ge(),o=Aa(r);return a=Wp(a),t.context===null?t.context=a:t.pendingContext=a,t=ia(l,o),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=za(r,t,o),e!==null&&(Pt(e,r,o,l),ko(e,r,o)),o}function Jo(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function Qm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function _c(e,t){Qm(e,t),(e=e.alternate)&&Qm(e,t)}function Pv(){return null}var Zp=typeof reportError=="function"?reportError:function(e){console.error(e)};function wc(e){this._internalRoot=e}mi.prototype.render=wc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(I(409));ui(e,t,null,null)};mi.prototype.unmount=wc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;cn(function(){ui(null,e,null,null)}),t[da]=null}};function mi(e){this._internalRoot=e}mi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ig();e={blockedOn:null,target:e,priority:t};for(var a=0;a<La.length&&t!==0&&t<La[a].priority;a++);La.splice(a,0,e),a===0&&Dg(e)}};function xc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function gi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Xm(){}function Rv(e,t,a,n,r){if(r){if(typeof n=="function"){var l=n;n=function(){var d=Jo(o);l.call(d)}}var o=Kp(t,n,e,0,null,!1,!1,"",Xm);return e._reactRootContainer=o,e[da]=o.current,ul(e.nodeType===8?e.parentNode:e),cn(),o}for(;r=e.lastChild;)e.removeChild(r);if(typeof n=="function"){var i=n;n=function(){var d=Jo(s);i.call(d)}}var s=vc(e,0,!1,null,null,!1,!1,"",Xm);return e._reactRootContainer=s,e[da]=s.current,ul(e.nodeType===8?e.parentNode:e),cn(function(){ui(t,s,a,n)}),s}function pi(e,t,a,n,r){var l=a._reactRootContainer;if(l){var o=l;if(typeof r=="function"){var i=r;r=function(){var s=Jo(o);i.call(s)}}ui(t,o,e,r)}else o=Rv(a,t,e,r,n);return Jo(o)}Cg=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var a=Hr(t.pendingLanes);a!==0&&(Gd(t,a|1),Qe(t,se()),(G&6)===0&&(dr=se()+500,qa()))}break;case 13:cn(function(){var n=ca(e,1);if(n!==null){var r=Ge();Pt(n,e,1,r)}}),_c(e,1)}};Fd=function(e){if(e.tag===13){var t=ca(e,134217728);if(t!==null){var a=Ge();Pt(t,e,134217728,a)}_c(e,134217728)}};Sg=function(e){if(e.tag===13){var t=Aa(e),a=ca(e,t);if(a!==null){var n=Ge();Pt(a,e,t,n)}_c(e,t)}};Ig=function(){return V};Lg=function(e,t){var a=V;try{return V=e,t()}finally{V=a}};ed=function(e,t,a){switch(t){case"input":if(Ws(e,a),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var r=ri(n);if(!r)throw Error(I(90));rg(n),Ws(n,r)}}}break;case"textarea":og(e,a);break;case"select":t=a.value,t!=null&&Qn(e,!!a.multiple,t,!1)}};gg=fc;pg=cn;var Tv={usingClientEntryPoint:!1,Events:[xl,$n,ri,ug,mg,fc]},Fr={findFiberByHostInstance:en,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},zv={bundleType:Fr.bundleType,version:Fr.version,rendererPackageName:Fr.rendererPackageName,rendererConfig:Fr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ma.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=yg(e),e===null?null:e.stateNode},findFiberByHostInstance:Fr.findFiberByHostInstance||Pv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(qr=__REACT_DEVTOOLS_GLOBAL_HOOK__,!qr.isDisabled&&qr.supportsFiber))try{ei=qr.inject(zv),qt=qr}catch{}var qr;st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Tv;st.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!xc(t))throw Error(I(200));return Nv(e,t,null,a)};st.createRoot=function(e,t){if(!xc(e))throw Error(I(299));var a=!1,n="",r=Zp;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=vc(e,1,!1,null,null,a,!1,n,r),e[da]=t.current,ul(e.nodeType===8?e.parentNode:e),new wc(t)};st.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(I(188)):(e=Object.keys(e).join(","),Error(I(268,e)));return e=yg(t),e=e===null?null:e.stateNode,e};st.flushSync=function(e){return cn(e)};st.hydrate=function(e,t,a){if(!gi(t))throw Error(I(200));return pi(null,e,t,!0,a)};st.hydrateRoot=function(e,t,a){if(!xc(e))throw Error(I(405));var n=a!=null&&a.hydratedSources||null,r=!1,l="",o=Zp;if(a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onRecoverableError!==void 0&&(o=a.onRecoverableError)),t=Kp(t,null,e,1,a??null,r,!1,l,o),e[da]=t.current,ul(e),n)for(e=0;e<n.length;e++)a=n[e],r=a._getVersion,r=r(a._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[a,r]:t.mutableSourceEagerHydrationData.push(a,r);return new mi(t)};st.render=function(e,t,a){if(!gi(t))throw Error(I(200));return pi(null,e,t,!1,a)};st.unmountComponentAtNode=function(e){if(!gi(e))throw Error(I(40));return e._reactRootContainer?(cn(function(){pi(null,null,e,!1,function(){e._reactRootContainer=null,e[da]=null})}),!0):!1};st.unstable_batchedUpdates=fc;st.unstable_renderSubtreeIntoContainer=function(e,t,a,n){if(!gi(a))throw Error(I(200));if(e==null||e._reactInternals===void 0)throw Error(I(38));return pi(e,t,a,!1,n)};st.version="18.3.1-next-f1338f8080-20240426"});var kc=aa((Ww,Xp)=>{"use strict";function Qp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Qp)}catch(e){console.error(e)}}Qp(),Xp.exports=Yp()});var ef=aa(Cc=>{"use strict";var Jp=kc();Cc.createRoot=Jp.createRoot,Cc.hydrateRoot=Jp.hydrateRoot;var Kw});var _h=aa(Ni=>{"use strict";var W_=B(),K_=Symbol.for("react.element"),Z_=Symbol.for("react.fragment"),Y_=Object.prototype.hasOwnProperty,Q_=W_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,X_={key:!0,ref:!0,__self:!0,__source:!0};function vh(e,t,a){var n,r={},l=null,o=null;a!==void 0&&(l=""+a),t.key!==void 0&&(l=""+t.key),t.ref!==void 0&&(o=t.ref);for(n in t)Y_.call(t,n)&&!X_.hasOwnProperty(n)&&(r[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps,t)r[n]===void 0&&(r[n]=t[n]);return{$$typeof:K_,type:e,key:l,ref:o,props:r,_owner:Q_.current}}Ni.Fragment=Z_;Ni.jsx=vh;Ni.jsxs=vh});var z=aa((j2,wh)=>{"use strict";wh.exports=_h()});var nb=E(ef(),1);var mt=E(B(),1);var x=E(B()),bn=E(kc());var de=E(B());function af(){for(var e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];return(0,de.useMemo)(()=>n=>{t.forEach(r=>r(n))},t)}var Cl=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function gn(e){let t=Object.prototype.toString.call(e);return t==="[object Window]"||t==="[object global]"}function fi(e){return"nodeType"in e}function Ue(e){var t,a;return e?gn(e)?e:fi(e)&&(t=(a=e.ownerDocument)==null?void 0:a.defaultView)!=null?t:window:window}function hi(e){let{Document:t}=Ue(e);return e instanceof t}function mr(e){return gn(e)?!1:e instanceof Ue(e).HTMLElement}function Ic(e){return e instanceof Ue(e).SVGElement}function pn(e){return e?gn(e)?e.document:fi(e)?hi(e)?e:mr(e)||Ic(e)?e.ownerDocument:document:document:document}var ct=Cl?de.useLayoutEffect:de.useEffect;function Sl(e){let t=(0,de.useRef)(e);return ct(()=>{t.current=e}),(0,de.useCallback)(function(){for(var a=arguments.length,n=new Array(a),r=0;r<a;r++)n[r]=arguments[r];return t.current==null?void 0:t.current(...n)},[])}function nf(){let e=(0,de.useRef)(null),t=(0,de.useCallback)((n,r)=>{e.current=setInterval(n,r)},[]),a=(0,de.useCallback)(()=>{e.current!==null&&(clearInterval(e.current),e.current=null)},[]);return[t,a]}function gr(e,t){t===void 0&&(t=[e]);let a=(0,de.useRef)(e);return ct(()=>{a.current!==e&&(a.current=e)},t),a}function pr(e,t){let a=(0,de.useRef)();return(0,de.useMemo)(()=>{let n=e(a.current);return a.current=n,n},[...t])}function Il(e){let t=Sl(e),a=(0,de.useRef)(null),n=(0,de.useCallback)(r=>{r!==a.current&&t?.(r,a.current),a.current=r},[]);return[a,n]}function Ll(e){let t=(0,de.useRef)();return(0,de.useEffect)(()=>{t.current=e},[e]),t.current}var Sc={};function fn(e,t){return(0,de.useMemo)(()=>{if(t)return t;let a=Sc[e]==null?0:Sc[e]+1;return Sc[e]=a,e+"-"+a},[e,t])}function rf(e){return function(t){for(var a=arguments.length,n=new Array(a>1?a-1:0),r=1;r<a;r++)n[r-1]=arguments[r];return n.reduce((l,o)=>{let i=Object.entries(o);for(let[s,d]of i){let c=l[s];c!=null&&(l[s]=c+e*d)}return l},{...t})}}var hn=rf(1),fr=rf(-1);function Uv(e){return"clientX"in e&&"clientY"in e}function hr(e){if(!e)return!1;let{KeyboardEvent:t}=Ue(e.target);return t&&e instanceof t}function Av(e){if(!e)return!1;let{TouchEvent:t}=Ue(e.target);return t&&e instanceof t}function Dl(e){if(Av(e)){if(e.touches&&e.touches.length){let{clientX:t,clientY:a}=e.touches[0];return{x:t,y:a}}else if(e.changedTouches&&e.changedTouches.length){let{clientX:t,clientY:a}=e.changedTouches[0];return{x:t,y:a}}}return Uv(e)?{x:e.clientX,y:e.clientY}:null}var dt=Object.freeze({Translate:{toString(e){if(!e)return;let{x:t,y:a}=e;return"translate3d("+(t?Math.round(t):0)+"px, "+(a?Math.round(a):0)+"px, 0)"}},Scale:{toString(e){if(!e)return;let{scaleX:t,scaleY:a}=e;return"scaleX("+t+") scaleY("+a+")"}},Transform:{toString(e){if(e)return[dt.Translate.toString(e),dt.Scale.toString(e)].join(" ")}},Transition:{toString(e){let{property:t,duration:a,easing:n}=e;return t+" "+a+"ms "+n}}}),tf="a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";function lf(e){return e.matches(tf)?e:e.querySelector(tf)}var yn=E(B()),Ov={display:"none"};function of(e){let{id:t,value:a}=e;return yn.default.createElement("div",{id:t,style:Ov},a)}function sf(e){let{id:t,announcement:a,ariaLiveType:n="assertive"}=e,r={position:"fixed",top:0,left:0,width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0 0 0 0)",clipPath:"inset(100%)",whiteSpace:"nowrap"};return yn.default.createElement("div",{id:t,style:r,role:"status","aria-live":n,"aria-atomic":!0},a)}function df(){let[e,t]=(0,yn.useState)("");return{announce:(0,yn.useCallback)(n=>{n!=null&&t(n)},[]),announcement:e}}var wf=(0,x.createContext)(null);function Tc(e){let t=(0,x.useContext)(wf);(0,x.useEffect)(()=>{if(!t)throw new Error("useDndMonitor must be used within a children of <DndContext>");return t(e)},[e,t])}function jv(){let[e]=(0,x.useState)(()=>new Set),t=(0,x.useCallback)(n=>(e.add(n),()=>e.delete(n)),[e]);return[(0,x.useCallback)(n=>{let{type:r,event:l}=n;e.forEach(o=>{var i;return(i=o[r])==null?void 0:i.call(o,l)})},[e]),t]}var Bv={draggable:`
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `},Gv={onDragStart(e){let{active:t}=e;return"Picked up draggable item "+t.id+"."},onDragOver(e){let{active:t,over:a}=e;return a?"Draggable item "+t.id+" was moved over droppable area "+a.id+".":"Draggable item "+t.id+" is no longer over a droppable area."},onDragEnd(e){let{active:t,over:a}=e;return a?"Draggable item "+t.id+" was dropped over droppable area "+a.id:"Draggable item "+t.id+" was dropped."},onDragCancel(e){let{active:t}=e;return"Dragging was cancelled. Draggable item "+t.id+" was dropped."}};function Fv(e){let{announcements:t=Gv,container:a,hiddenTextDescribedById:n,screenReaderInstructions:r=Bv}=e,{announce:l,announcement:o}=df(),i=fn("DndLiveRegion"),[s,d]=(0,x.useState)(!1);if((0,x.useEffect)(()=>{d(!0)},[]),Tc((0,x.useMemo)(()=>({onDragStart(u){let{active:g}=u;l(t.onDragStart({active:g}))},onDragMove(u){let{active:g,over:h}=u;t.onDragMove&&l(t.onDragMove({active:g,over:h}))},onDragOver(u){let{active:g,over:h}=u;l(t.onDragOver({active:g,over:h}))},onDragEnd(u){let{active:g,over:h}=u;l(t.onDragEnd({active:g,over:h}))},onDragCancel(u){let{active:g,over:h}=u;l(t.onDragCancel({active:g,over:h}))}}),[l,t])),!s)return null;let c=x.default.createElement(x.default.Fragment,null,x.default.createElement(of,{id:n,value:r.draggable}),x.default.createElement(sf,{id:i,announcement:o}));return a?(0,bn.createPortal)(c,a):c}var xe;(function(e){e.DragStart="dragStart",e.DragMove="dragMove",e.DragEnd="dragEnd",e.DragCancel="dragCancel",e.DragOver="dragOver",e.RegisterDroppable="registerDroppable",e.SetDroppableDisabled="setDroppableDisabled",e.UnregisterDroppable="unregisterDroppable"})(xe||(xe={}));function bi(){}function _i(e,t){return(0,x.useMemo)(()=>({sensor:e,options:t??{}}),[e,t])}function xf(){for(var e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];return(0,x.useMemo)(()=>[...t].filter(n=>n!=null),[...t])}var Tt=Object.freeze({x:0,y:0});function qv(e,t){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function $v(e,t){let a=Dl(e);if(!a)return"0 0";let n={x:(a.x-t.left)/t.width*100,y:(a.y-t.top)/t.height*100};return n.x+"% "+n.y+"%"}function Vv(e,t){let{data:{value:a}}=e,{data:{value:n}}=t;return a-n}function Hv(e,t){let{data:{value:a}}=e,{data:{value:n}}=t;return n-a}function Wv(e){let{left:t,top:a,height:n,width:r}=e;return[{x:t,y:a},{x:t+r,y:a},{x:t,y:a+n},{x:t+r,y:a+n}]}function kf(e,t){if(!e||e.length===0)return null;let[a]=e;return t?a[t]:a}function Kv(e,t){let a=Math.max(t.top,e.top),n=Math.max(t.left,e.left),r=Math.min(t.left+t.width,e.left+e.width),l=Math.min(t.top+t.height,e.top+e.height),o=r-n,i=l-a;if(n<r&&a<l){let s=t.width*t.height,d=e.width*e.height,c=o*i,u=c/(s+d-c);return Number(u.toFixed(4))}return 0}var Zv=e=>{let{collisionRect:t,droppableRects:a,droppableContainers:n}=e,r=[];for(let l of n){let{id:o}=l,i=a.get(o);if(i){let s=Kv(i,t);s>0&&r.push({id:o,data:{droppableContainer:l,value:s}})}}return r.sort(Hv)};function Yv(e,t){let{top:a,left:n,bottom:r,right:l}=t;return a<=e.y&&e.y<=r&&n<=e.x&&e.x<=l}var Cf=e=>{let{droppableContainers:t,droppableRects:a,pointerCoordinates:n}=e;if(!n)return[];let r=[];for(let l of t){let{id:o}=l,i=a.get(o);if(i&&Yv(n,i)){let d=Wv(i).reduce((u,g)=>u+qv(n,g),0),c=Number((d/4).toFixed(4));r.push({id:o,data:{droppableContainer:l,value:c}})}}return r.sort(Vv)};function Qv(e,t,a){return{...e,scaleX:t&&a?t.width/a.width:1,scaleY:t&&a?t.height/a.height:1}}function Sf(e,t){return e&&t?{x:e.left-t.left,y:e.top-t.top}:Tt}function Xv(e){return function(a){for(var n=arguments.length,r=new Array(n>1?n-1:0),l=1;l<n;l++)r[l-1]=arguments[l];return r.reduce((o,i)=>({...o,top:o.top+e*i.y,bottom:o.bottom+e*i.y,left:o.left+e*i.x,right:o.right+e*i.x}),{...a})}}var Jv=Xv(1);function If(e){if(e.startsWith("matrix3d(")){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}else if(e.startsWith("matrix(")){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}function e1(e,t,a){let n=If(t);if(!n)return e;let{scaleX:r,scaleY:l,x:o,y:i}=n,s=e.left-o-(1-r)*parseFloat(a),d=e.top-i-(1-l)*parseFloat(a.slice(a.indexOf(" ")+1)),c=r?e.width/r:e.width,u=l?e.height/l:e.height;return{width:c,height:u,top:d,right:s+c,bottom:d+u,left:s}}var t1={ignoreTransform:!1};function xn(e,t){t===void 0&&(t=t1);let a=e.getBoundingClientRect();if(t.ignoreTransform){let{transform:d,transformOrigin:c}=Ue(e).getComputedStyle(e);d&&(a=e1(a,d,c))}let{top:n,left:r,width:l,height:o,bottom:i,right:s}=a;return{top:n,left:r,width:l,height:o,bottom:i,right:s}}function cf(e){return xn(e,{ignoreTransform:!0})}function a1(e){let t=e.innerWidth,a=e.innerHeight;return{top:0,left:0,right:t,bottom:a,width:t,height:a}}function n1(e,t){return t===void 0&&(t=Ue(e).getComputedStyle(e)),t.position==="fixed"}function r1(e,t){t===void 0&&(t=Ue(e).getComputedStyle(e));let a=/(auto|scroll|overlay)/;return["overflow","overflowX","overflowY"].some(r=>{let l=t[r];return typeof l=="string"?a.test(l):!1})}function wi(e,t){let a=[];function n(r){if(t!=null&&a.length>=t||!r)return a;if(hi(r)&&r.scrollingElement!=null&&!a.includes(r.scrollingElement))return a.push(r.scrollingElement),a;if(!mr(r)||Ic(r)||a.includes(r))return a;let l=Ue(e).getComputedStyle(r);return r!==e&&r1(r,l)&&a.push(r),n1(r,l)?a:n(r.parentNode)}return e?n(e):a}function Lf(e){let[t]=wi(e,1);return t??null}function Lc(e){return!Cl||!e?null:gn(e)?e:fi(e)?hi(e)||e===pn(e).scrollingElement?window:mr(e)?e:null:null}function Df(e){return gn(e)?e.scrollX:e.scrollLeft}function Ef(e){return gn(e)?e.scrollY:e.scrollTop}function Mc(e){return{x:Df(e),y:Ef(e)}}var Se;(function(e){e[e.Forward=1]="Forward",e[e.Backward=-1]="Backward"})(Se||(Se={}));function Mf(e){return!Cl||!e?!1:e===document.scrollingElement}function Nf(e){let t={x:0,y:0},a=Mf(e)?{height:window.innerHeight,width:window.innerWidth}:{height:e.clientHeight,width:e.clientWidth},n={x:e.scrollWidth-a.width,y:e.scrollHeight-a.height},r=e.scrollTop<=t.y,l=e.scrollLeft<=t.x,o=e.scrollTop>=n.y,i=e.scrollLeft>=n.x;return{isTop:r,isLeft:l,isBottom:o,isRight:i,maxScroll:n,minScroll:t}}var l1={x:.2,y:.2};function o1(e,t,a,n,r){let{top:l,left:o,right:i,bottom:s}=a;n===void 0&&(n=10),r===void 0&&(r=l1);let{isTop:d,isBottom:c,isLeft:u,isRight:g}=Nf(e),h={x:0,y:0},b={x:0,y:0},v={height:t.height*r.y,width:t.width*r.x};return!d&&l<=t.top+v.height?(h.y=Se.Backward,b.y=n*Math.abs((t.top+v.height-l)/v.height)):!c&&s>=t.bottom-v.height&&(h.y=Se.Forward,b.y=n*Math.abs((t.bottom-v.height-s)/v.height)),!g&&i>=t.right-v.width?(h.x=Se.Forward,b.x=n*Math.abs((t.right-v.width-i)/v.width)):!u&&o<=t.left+v.width&&(h.x=Se.Backward,b.x=n*Math.abs((t.left+v.width-o)/v.width)),{direction:h,speed:b}}function i1(e){if(e===document.scrollingElement){let{innerWidth:l,innerHeight:o}=window;return{top:0,left:0,right:l,bottom:o,width:l,height:o}}let{top:t,left:a,right:n,bottom:r}=e.getBoundingClientRect();return{top:t,left:a,right:n,bottom:r,width:e.clientWidth,height:e.clientHeight}}function Pf(e){return e.reduce((t,a)=>hn(t,Mc(a)),Tt)}function s1(e){return e.reduce((t,a)=>t+Df(a),0)}function d1(e){return e.reduce((t,a)=>t+Ef(a),0)}function Rf(e,t){if(t===void 0&&(t=xn),!e)return;let{top:a,left:n,bottom:r,right:l}=t(e);Lf(e)&&(r<=0||l<=0||a>=window.innerHeight||n>=window.innerWidth)&&e.scrollIntoView({block:"center",inline:"center"})}var c1=[["x",["left","right"],s1],["y",["top","bottom"],d1]],Ml=class{constructor(t,a){this.rect=void 0,this.width=void 0,this.height=void 0,this.top=void 0,this.bottom=void 0,this.right=void 0,this.left=void 0;let n=wi(a),r=Pf(n);this.rect={...t},this.width=t.width,this.height=t.height;for(let[l,o,i]of c1)for(let s of o)Object.defineProperty(this,s,{get:()=>{let d=i(n),c=r[l]-d;return this.rect[s]+c},enumerable:!0});Object.defineProperty(this,"rect",{enumerable:!1})}},vn=class{constructor(t){this.target=void 0,this.listeners=[],this.removeAll=()=>{this.listeners.forEach(a=>{var n;return(n=this.target)==null?void 0:n.removeEventListener(...a)})},this.target=t}add(t,a,n){var r;(r=this.target)==null||r.addEventListener(t,a,n),this.listeners.push([t,a,n])}};function u1(e){let{EventTarget:t}=Ue(e);return e instanceof t?e:pn(e)}function Dc(e,t){let a=Math.abs(e.x),n=Math.abs(e.y);return typeof t=="number"?Math.sqrt(a**2+n**2)>t:"x"in t&&"y"in t?a>t.x&&n>t.y:"x"in t?a>t.x:"y"in t?n>t.y:!1}var kt;(function(e){e.Click="click",e.DragStart="dragstart",e.Keydown="keydown",e.ContextMenu="contextmenu",e.Resize="resize",e.SelectionChange="selectionchange",e.VisibilityChange="visibilitychange"})(kt||(kt={}));function uf(e){e.preventDefault()}function m1(e){e.stopPropagation()}var $;(function(e){e.Space="Space",e.Down="ArrowDown",e.Right="ArrowRight",e.Left="ArrowLeft",e.Up="ArrowUp",e.Esc="Escape",e.Enter="Enter",e.Tab="Tab"})($||($={}));var Tf={start:[$.Space,$.Enter],cancel:[$.Esc],end:[$.Space,$.Enter,$.Tab]},g1=(e,t)=>{let{currentCoordinates:a}=t;switch(e.code){case $.Right:return{...a,x:a.x+25};case $.Left:return{...a,x:a.x-25};case $.Down:return{...a,y:a.y+25};case $.Up:return{...a,y:a.y-25}}},yr=class{constructor(t){this.props=void 0,this.autoScrollEnabled=!1,this.referenceCoordinates=void 0,this.listeners=void 0,this.windowListeners=void 0,this.props=t;let{event:{target:a}}=t;this.props=t,this.listeners=new vn(pn(a)),this.windowListeners=new vn(Ue(a)),this.handleKeyDown=this.handleKeyDown.bind(this),this.handleCancel=this.handleCancel.bind(this),this.attach()}attach(){this.handleStart(),this.windowListeners.add(kt.Resize,this.handleCancel),this.windowListeners.add(kt.VisibilityChange,this.handleCancel),setTimeout(()=>this.listeners.add(kt.Keydown,this.handleKeyDown))}handleStart(){let{activeNode:t,onStart:a}=this.props,n=t.node.current;n&&Rf(n),a(Tt)}handleKeyDown(t){if(hr(t)){let{active:a,context:n,options:r}=this.props,{keyboardCodes:l=Tf,coordinateGetter:o=g1,scrollBehavior:i="smooth"}=r,{code:s}=t;if(l.end.includes(s)){this.handleEnd(t);return}if(l.cancel.includes(s)){this.handleCancel(t);return}let{collisionRect:d}=n.current,c=d?{x:d.left,y:d.top}:Tt;this.referenceCoordinates||(this.referenceCoordinates=c);let u=o(t,{active:a,context:n.current,currentCoordinates:c});if(u){let g=fr(u,c),h={x:0,y:0},{scrollableAncestors:b}=n.current;for(let v of b){let w=t.code,{isTop:f,isRight:m,isLeft:p,isBottom:y,maxScroll:_,minScroll:k}=Nf(v),C=i1(v),S={x:Math.min(w===$.Right?C.right-C.width/2:C.right,Math.max(w===$.Right?C.left:C.left+C.width/2,u.x)),y:Math.min(w===$.Down?C.bottom-C.height/2:C.bottom,Math.max(w===$.Down?C.top:C.top+C.height/2,u.y))},L=w===$.Right&&!m||w===$.Left&&!p,D=w===$.Down&&!y||w===$.Up&&!f;if(L&&S.x!==u.x){let N=v.scrollLeft+g.x,T=w===$.Right&&N<=_.x||w===$.Left&&N>=k.x;if(T&&!g.y){v.scrollTo({left:N,behavior:i});return}T?h.x=v.scrollLeft-N:h.x=w===$.Right?v.scrollLeft-_.x:v.scrollLeft-k.x,h.x&&v.scrollBy({left:-h.x,behavior:i});break}else if(D&&S.y!==u.y){let N=v.scrollTop+g.y,T=w===$.Down&&N<=_.y||w===$.Up&&N>=k.y;if(T&&!g.x){v.scrollTo({top:N,behavior:i});return}T?h.y=v.scrollTop-N:h.y=w===$.Down?v.scrollTop-_.y:v.scrollTop-k.y,h.y&&v.scrollBy({top:-h.y,behavior:i});break}}this.handleMove(t,hn(fr(u,this.referenceCoordinates),h))}}}handleMove(t,a){let{onMove:n}=this.props;t.preventDefault(),n(a)}handleEnd(t){let{onEnd:a}=this.props;t.preventDefault(),this.detach(),a()}handleCancel(t){let{onCancel:a}=this.props;t.preventDefault(),this.detach(),a()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll()}};yr.activators=[{eventName:"onKeyDown",handler:(e,t,a)=>{let{keyboardCodes:n=Tf,onActivation:r}=t,{active:l}=a,{code:o}=e.nativeEvent;if(n.start.includes(o)){let i=l.activatorNode.current;return i&&e.target!==i?!1:(e.preventDefault(),r?.({event:e.nativeEvent}),!0)}return!1}}];function mf(e){return!!(e&&"distance"in e)}function gf(e){return!!(e&&"delay"in e)}var Nl=class{constructor(t,a,n){var r;n===void 0&&(n=u1(t.event.target)),this.props=void 0,this.events=void 0,this.autoScrollEnabled=!0,this.document=void 0,this.activated=!1,this.initialCoordinates=void 0,this.timeoutId=null,this.listeners=void 0,this.documentListeners=void 0,this.windowListeners=void 0,this.props=t,this.events=a;let{event:l}=t,{target:o}=l;this.props=t,this.events=a,this.document=pn(o),this.documentListeners=new vn(this.document),this.listeners=new vn(n),this.windowListeners=new vn(Ue(o)),this.initialCoordinates=(r=Dl(l))!=null?r:Tt,this.handleStart=this.handleStart.bind(this),this.handleMove=this.handleMove.bind(this),this.handleEnd=this.handleEnd.bind(this),this.handleCancel=this.handleCancel.bind(this),this.handleKeydown=this.handleKeydown.bind(this),this.removeTextSelection=this.removeTextSelection.bind(this),this.attach()}attach(){let{events:t,props:{options:{activationConstraint:a,bypassActivationConstraint:n}}}=this;if(this.listeners.add(t.move.name,this.handleMove,{passive:!1}),this.listeners.add(t.end.name,this.handleEnd),t.cancel&&this.listeners.add(t.cancel.name,this.handleCancel),this.windowListeners.add(kt.Resize,this.handleCancel),this.windowListeners.add(kt.DragStart,uf),this.windowListeners.add(kt.VisibilityChange,this.handleCancel),this.windowListeners.add(kt.ContextMenu,uf),this.documentListeners.add(kt.Keydown,this.handleKeydown),a){if(n!=null&&n({event:this.props.event,activeNode:this.props.activeNode,options:this.props.options}))return this.handleStart();if(gf(a)){this.timeoutId=setTimeout(this.handleStart,a.delay),this.handlePending(a);return}if(mf(a)){this.handlePending(a);return}}this.handleStart()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll(),setTimeout(this.documentListeners.removeAll,50),this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null)}handlePending(t,a){let{active:n,onPending:r}=this.props;r(n,t,this.initialCoordinates,a)}handleStart(){let{initialCoordinates:t}=this,{onStart:a}=this.props;t&&(this.activated=!0,this.documentListeners.add(kt.Click,m1,{capture:!0}),this.removeTextSelection(),this.documentListeners.add(kt.SelectionChange,this.removeTextSelection),a(t))}handleMove(t){var a;let{activated:n,initialCoordinates:r,props:l}=this,{onMove:o,options:{activationConstraint:i}}=l;if(!r)return;let s=(a=Dl(t))!=null?a:Tt,d=fr(r,s);if(!n&&i){if(mf(i)){if(i.tolerance!=null&&Dc(d,i.tolerance))return this.handleCancel();if(Dc(d,i.distance))return this.handleStart()}if(gf(i)&&Dc(d,i.tolerance))return this.handleCancel();this.handlePending(i,d);return}t.cancelable&&t.preventDefault(),o(s)}handleEnd(){let{onAbort:t,onEnd:a}=this.props;this.detach(),this.activated||t(this.props.active),a()}handleCancel(){let{onAbort:t,onCancel:a}=this.props;this.detach(),this.activated||t(this.props.active),a()}handleKeydown(t){t.code===$.Esc&&this.handleCancel()}removeTextSelection(){var t;(t=this.document.getSelection())==null||t.removeAllRanges()}},p1={cancel:{name:"pointercancel"},move:{name:"pointermove"},end:{name:"pointerup"}},wn=class extends Nl{constructor(t){let{event:a}=t,n=pn(a.target);super(t,p1,n)}};wn.activators=[{eventName:"onPointerDown",handler:(e,t)=>{let{nativeEvent:a}=e,{onActivation:n}=t;return!a.isPrimary||a.button!==0?!1:(n?.({event:a}),!0)}}];var f1={move:{name:"mousemove"},end:{name:"mouseup"}},Nc;(function(e){e[e.RightClick=2]="RightClick"})(Nc||(Nc={}));var Pc=class extends Nl{constructor(t){super(t,f1,pn(t.event.target))}};Pc.activators=[{eventName:"onMouseDown",handler:(e,t)=>{let{nativeEvent:a}=e,{onActivation:n}=t;return a.button===Nc.RightClick?!1:(n?.({event:a}),!0)}}];var Ec={cancel:{name:"touchcancel"},move:{name:"touchmove"},end:{name:"touchend"}},br=class extends Nl{constructor(t){super(t,Ec)}static setup(){return window.addEventListener(Ec.move.name,t,{capture:!1,passive:!1}),function(){window.removeEventListener(Ec.move.name,t)};function t(){}}};br.activators=[{eventName:"onTouchStart",handler:(e,t)=>{let{nativeEvent:a}=e,{onActivation:n}=t,{touches:r}=a;return r.length>1?!1:(n?.({event:a}),!0)}}];var El;(function(e){e[e.Pointer=0]="Pointer",e[e.DraggableRect=1]="DraggableRect"})(El||(El={}));var vi;(function(e){e[e.TreeOrder=0]="TreeOrder",e[e.ReversedTreeOrder=1]="ReversedTreeOrder"})(vi||(vi={}));function h1(e){let{acceleration:t,activator:a=El.Pointer,canScroll:n,draggingRect:r,enabled:l,interval:o=5,order:i=vi.TreeOrder,pointerCoordinates:s,scrollableAncestors:d,scrollableAncestorRects:c,delta:u,threshold:g}=e,h=b1({delta:u,disabled:!l}),[b,v]=nf(),w=(0,x.useRef)({x:0,y:0}),f=(0,x.useRef)({x:0,y:0}),m=(0,x.useMemo)(()=>{switch(a){case El.Pointer:return s?{top:s.y,bottom:s.y,left:s.x,right:s.x}:null;case El.DraggableRect:return r}},[a,r,s]),p=(0,x.useRef)(null),y=(0,x.useCallback)(()=>{let k=p.current;if(!k)return;let C=w.current.x*f.current.x,S=w.current.y*f.current.y;k.scrollBy(C,S)},[]),_=(0,x.useMemo)(()=>i===vi.TreeOrder?[...d].reverse():d,[i,d]);(0,x.useEffect)(()=>{if(!l||!d.length||!m){v();return}for(let k of _){if(n?.(k)===!1)continue;let C=d.indexOf(k),S=c[C];if(!S)continue;let{direction:L,speed:D}=o1(k,S,m,t,g);for(let N of["x","y"])h[N][L[N]]||(D[N]=0,L[N]=0);if(D.x>0||D.y>0){v(),p.current=k,b(y,o),w.current=D,f.current=L;return}}w.current={x:0,y:0},f.current={x:0,y:0},v()},[t,y,n,v,l,o,JSON.stringify(m),JSON.stringify(h),b,d,_,c,JSON.stringify(g)])}var y1={x:{[Se.Backward]:!1,[Se.Forward]:!1},y:{[Se.Backward]:!1,[Se.Forward]:!1}};function b1(e){let{delta:t,disabled:a}=e,n=Ll(t);return pr(r=>{if(a||!n||!r)return y1;let l={x:Math.sign(t.x-n.x),y:Math.sign(t.y-n.y)};return{x:{[Se.Backward]:r.x[Se.Backward]||l.x===-1,[Se.Forward]:r.x[Se.Forward]||l.x===1},y:{[Se.Backward]:r.y[Se.Backward]||l.y===-1,[Se.Forward]:r.y[Se.Forward]||l.y===1}}},[a,t,n])}function v1(e,t){let a=t!=null?e.get(t):void 0,n=a?a.node.current:null;return pr(r=>{var l;return t==null?null:(l=n??r)!=null?l:null},[n,t])}function _1(e,t){return(0,x.useMemo)(()=>e.reduce((a,n)=>{let{sensor:r}=n,l=r.activators.map(o=>({eventName:o.eventName,handler:t(o.handler,n)}));return[...a,...l]},[]),[e,t])}var Pl;(function(e){e[e.Always=0]="Always",e[e.BeforeDragging=1]="BeforeDragging",e[e.WhileDragging=2]="WhileDragging"})(Pl||(Pl={}));var Rc;(function(e){e.Optimized="optimized"})(Rc||(Rc={}));var pf=new Map;function w1(e,t){let{dragging:a,dependencies:n,config:r}=t,[l,o]=(0,x.useState)(null),{frequency:i,measure:s,strategy:d}=r,c=(0,x.useRef)(e),u=w(),g=gr(u),h=(0,x.useCallback)(function(f){f===void 0&&(f=[]),!g.current&&o(m=>m===null?f:m.concat(f.filter(p=>!m.includes(p))))},[g]),b=(0,x.useRef)(null),v=pr(f=>{if(u&&!a)return pf;if(!f||f===pf||c.current!==e||l!=null){let m=new Map;for(let p of e){if(!p)continue;if(l&&l.length>0&&!l.includes(p.id)&&p.rect.current){m.set(p.id,p.rect.current);continue}let y=p.node.current,_=y?new Ml(s(y),y):null;p.rect.current=_,_&&m.set(p.id,_)}return m}return f},[e,l,a,u,s]);return(0,x.useEffect)(()=>{c.current=e},[e]),(0,x.useEffect)(()=>{u||h()},[a,u]),(0,x.useEffect)(()=>{l&&l.length>0&&o(null)},[JSON.stringify(l)]),(0,x.useEffect)(()=>{u||typeof i!="number"||b.current!==null||(b.current=setTimeout(()=>{h(),b.current=null},i))},[i,u,h,...n]),{droppableRects:v,measureDroppableContainers:h,measuringScheduled:l!=null};function w(){switch(d){case Pl.Always:return!1;case Pl.BeforeDragging:return a;default:return!a}}}function zc(e,t){return pr(a=>e?a||(typeof t=="function"?t(e):e):null,[t,e])}function x1(e,t){return zc(e,t)}function k1(e){let{callback:t,disabled:a}=e,n=Sl(t),r=(0,x.useMemo)(()=>{if(a||typeof window>"u"||typeof window.MutationObserver>"u")return;let{MutationObserver:l}=window;return new l(n)},[n,a]);return(0,x.useEffect)(()=>()=>r?.disconnect(),[r]),r}function xi(e){let{callback:t,disabled:a}=e,n=Sl(t),r=(0,x.useMemo)(()=>{if(a||typeof window>"u"||typeof window.ResizeObserver>"u")return;let{ResizeObserver:l}=window;return new l(n)},[a]);return(0,x.useEffect)(()=>()=>r?.disconnect(),[r]),r}function C1(e){return new Ml(xn(e),e)}function ff(e,t,a){t===void 0&&(t=C1);let[n,r]=(0,x.useState)(null);function l(){r(s=>{if(!e)return null;if(e.isConnected===!1){var d;return(d=s??a)!=null?d:null}let c=t(e);return JSON.stringify(s)===JSON.stringify(c)?s:c})}let o=k1({callback(s){if(e)for(let d of s){let{type:c,target:u}=d;if(c==="childList"&&u instanceof HTMLElement&&u.contains(e)){l();break}}}}),i=xi({callback:l});return ct(()=>{l(),e?(i?.observe(e),o?.observe(document.body,{childList:!0,subtree:!0})):(i?.disconnect(),o?.disconnect())},[e]),n}function S1(e){let t=zc(e);return Sf(e,t)}var hf=[];function I1(e){let t=(0,x.useRef)(e),a=pr(n=>e?n&&n!==hf&&e&&t.current&&e.parentNode===t.current.parentNode?n:wi(e):hf,[e]);return(0,x.useEffect)(()=>{t.current=e},[e]),a}function L1(e){let[t,a]=(0,x.useState)(null),n=(0,x.useRef)(e),r=(0,x.useCallback)(l=>{let o=Lc(l.target);o&&a(i=>i?(i.set(o,Mc(o)),new Map(i)):null)},[]);return(0,x.useEffect)(()=>{let l=n.current;if(e!==l){o(l);let i=e.map(s=>{let d=Lc(s);return d?(d.addEventListener("scroll",r,{passive:!0}),[d,Mc(d)]):null}).filter(s=>s!=null);a(i.length?new Map(i):null),n.current=e}return()=>{o(e),o(l)};function o(i){i.forEach(s=>{let d=Lc(s);d?.removeEventListener("scroll",r)})}},[r,e]),(0,x.useMemo)(()=>e.length?t?Array.from(t.values()).reduce((l,o)=>hn(l,o),Tt):Pf(e):Tt,[e,t])}function yf(e,t){t===void 0&&(t=[]);let a=(0,x.useRef)(null);return(0,x.useEffect)(()=>{a.current=null},t),(0,x.useEffect)(()=>{let n=e!==Tt;n&&!a.current&&(a.current=e),!n&&a.current&&(a.current=null)},[e]),a.current?fr(e,a.current):Tt}function D1(e){(0,x.useEffect)(()=>{if(!Cl)return;let t=e.map(a=>{let{sensor:n}=a;return n.setup==null?void 0:n.setup()});return()=>{for(let a of t)a?.()}},e.map(t=>{let{sensor:a}=t;return a}))}function E1(e,t){return(0,x.useMemo)(()=>e.reduce((a,n)=>{let{eventName:r,handler:l}=n;return a[r]=o=>{l(o,t)},a},{}),[e,t])}function zf(e){return(0,x.useMemo)(()=>e?a1(e):null,[e])}var bf=[];function M1(e,t){t===void 0&&(t=xn);let[a]=e,n=zf(a?Ue(a):null),[r,l]=(0,x.useState)(bf);function o(){l(()=>e.length?e.map(s=>Mf(s)?n:new Ml(t(s),s)):bf)}let i=xi({callback:o});return ct(()=>{i?.disconnect(),o(),e.forEach(s=>i?.observe(s))},[e]),r}function Uf(e){if(!e)return null;if(e.children.length>1)return e;let t=e.children[0];return mr(t)?t:e}function N1(e){let{measure:t}=e,[a,n]=(0,x.useState)(null),r=(0,x.useCallback)(d=>{for(let{target:c}of d)if(mr(c)){n(u=>{let g=t(c);return u?{...u,width:g.width,height:g.height}:g});break}},[t]),l=xi({callback:r}),o=(0,x.useCallback)(d=>{let c=Uf(d);l?.disconnect(),c&&l?.observe(c),n(c?t(c):null)},[t,l]),[i,s]=Il(o);return(0,x.useMemo)(()=>({nodeRef:i,rect:a,setRef:s}),[a,i,s])}var P1=[{sensor:wn,options:{}},{sensor:yr,options:{}}],R1={current:{}},yi={draggable:{measure:cf},droppable:{measure:cf,strategy:Pl.WhileDragging,frequency:Rc.Optimized},dragOverlay:{measure:xn}},_n=class extends Map{get(t){var a;return t!=null&&(a=super.get(t))!=null?a:void 0}toArray(){return Array.from(this.values())}getEnabled(){return this.toArray().filter(t=>{let{disabled:a}=t;return!a})}getNodeFor(t){var a,n;return(a=(n=this.get(t))==null?void 0:n.node.current)!=null?a:void 0}},T1={activatorEvent:null,active:null,activeNode:null,activeNodeRect:null,collisions:null,containerNodeRect:null,draggableNodes:new Map,droppableRects:new Map,droppableContainers:new _n,over:null,dragOverlay:{nodeRef:{current:null},rect:null,setRef:bi},scrollableAncestors:[],scrollableAncestorRects:[],measuringConfiguration:yi,measureDroppableContainers:bi,windowRect:null,measuringScheduled:!1},Af={activatorEvent:null,activators:[],active:null,activeNodeRect:null,ariaDescribedById:{draggable:""},dispatch:bi,draggableNodes:new Map,over:null,measureDroppableContainers:bi},Rl=(0,x.createContext)(Af),Of=(0,x.createContext)(T1);function z1(){return{draggable:{active:null,initialCoordinates:{x:0,y:0},nodes:new Map,translate:{x:0,y:0}},droppable:{containers:new _n}}}function U1(e,t){switch(t.type){case xe.DragStart:return{...e,draggable:{...e.draggable,initialCoordinates:t.initialCoordinates,active:t.active}};case xe.DragMove:return e.draggable.active==null?e:{...e,draggable:{...e.draggable,translate:{x:t.coordinates.x-e.draggable.initialCoordinates.x,y:t.coordinates.y-e.draggable.initialCoordinates.y}}};case xe.DragEnd:case xe.DragCancel:return{...e,draggable:{...e.draggable,active:null,initialCoordinates:{x:0,y:0},translate:{x:0,y:0}}};case xe.RegisterDroppable:{let{element:a}=t,{id:n}=a,r=new _n(e.droppable.containers);return r.set(n,a),{...e,droppable:{...e.droppable,containers:r}}}case xe.SetDroppableDisabled:{let{id:a,key:n,disabled:r}=t,l=e.droppable.containers.get(a);if(!l||n!==l.key)return e;let o=new _n(e.droppable.containers);return o.set(a,{...l,disabled:r}),{...e,droppable:{...e.droppable,containers:o}}}case xe.UnregisterDroppable:{let{id:a,key:n}=t,r=e.droppable.containers.get(a);if(!r||n!==r.key)return e;let l=new _n(e.droppable.containers);return l.delete(a),{...e,droppable:{...e.droppable,containers:l}}}default:return e}}function A1(e){let{disabled:t}=e,{active:a,activatorEvent:n,draggableNodes:r}=(0,x.useContext)(Rl),l=Ll(n),o=Ll(a?.id);return(0,x.useEffect)(()=>{if(!t&&!n&&l&&o!=null){if(!hr(l)||document.activeElement===l.target)return;let i=r.get(o);if(!i)return;let{activatorNode:s,node:d}=i;if(!s.current&&!d.current)return;requestAnimationFrame(()=>{for(let c of[s.current,d.current]){if(!c)continue;let u=lf(c);if(u){u.focus();break}}})}},[n,t,r,o,l]),null}function jf(e,t){let{transform:a,...n}=t;return e!=null&&e.length?e.reduce((r,l)=>l({transform:r,...n}),a):a}function O1(e){return(0,x.useMemo)(()=>({draggable:{...yi.draggable,...e?.draggable},droppable:{...yi.droppable,...e?.droppable},dragOverlay:{...yi.dragOverlay,...e?.dragOverlay}}),[e?.draggable,e?.droppable,e?.dragOverlay])}function j1(e){let{activeNode:t,measure:a,initialRect:n,config:r=!0}=e,l=(0,x.useRef)(!1),{x:o,y:i}=typeof r=="boolean"?{x:r,y:r}:r;ct(()=>{if(!o&&!i||!t){l.current=!1;return}if(l.current||!n)return;let d=t?.node.current;if(!d||d.isConnected===!1)return;let c=a(d),u=Sf(c,n);if(o||(u.x=0),i||(u.y=0),l.current=!0,Math.abs(u.x)>0||Math.abs(u.y)>0){let g=Lf(d);g&&g.scrollBy({top:u.y,left:u.x})}},[t,o,i,n,a])}var ki=(0,x.createContext)({...Tt,scaleX:1,scaleY:1}),$a;(function(e){e[e.Uninitialized=0]="Uninitialized",e[e.Initializing=1]="Initializing",e[e.Initialized=2]="Initialized"})($a||($a={}));var Bf=(0,x.memo)(function(t){var a,n,r,l;let{id:o,accessibility:i,autoScroll:s=!0,children:d,sensors:c=P1,collisionDetection:u=Zv,measuring:g,modifiers:h,...b}=t,v=(0,x.useReducer)(U1,void 0,z1),[w,f]=v,[m,p]=jv(),[y,_]=(0,x.useState)($a.Uninitialized),k=y===$a.Initialized,{draggable:{active:C,nodes:S,translate:L},droppable:{containers:D}}=w,N=C!=null?S.get(C):null,T=(0,x.useRef)({initial:null,translated:null}),q=(0,x.useMemo)(()=>{var Me;return C!=null?{id:C,data:(Me=N?.data)!=null?Me:R1,rect:T}:null},[C,N]),K=(0,x.useRef)(null),[$e,gt]=(0,x.useState)(null),[ie,Xt]=(0,x.useState)(null),Oe=gr(b,Object.values(b)),J=fn("DndDescribedBy",o),St=(0,x.useMemo)(()=>D.getEnabled(),[D]),ve=O1(g),{droppableRects:pt,measureDroppableContainers:Jt,measuringScheduled:ya}=w1(St,{dragging:k,dependencies:[L.x,L.y],config:ve.droppable}),Ve=v1(S,C),ge=(0,x.useMemo)(()=>ie?Dl(ie):null,[ie]),H=mb(),He=x1(Ve,ve.draggable.measure);j1({activeNode:C!=null?S.get(C):null,config:H.layoutShiftCompensation,initialRect:He,measure:ve.draggable.measure});let W=ff(Ve,ve.draggable.measure,He),Lr=ff(Ve?Ve.parentElement:null),Ut=(0,x.useRef)({activatorEvent:null,active:null,activeNode:Ve,collisionRect:null,collisions:null,droppableRects:pt,draggableNodes:S,draggingNode:null,draggingNodeRect:null,droppableContainers:D,over:null,scrollableAncestors:[],scrollAdjustedTranslate:null}),Mn=D.getNodeFor((a=Ut.current.over)==null?void 0:a.id),ea=N1({measure:ve.dragOverlay.measure}),Nn=(n=ea.nodeRef.current)!=null?n:Ve,Pn=k?(r=ea.rect)!=null?r:W:null,gu=!!(ea.nodeRef.current&&ea.rect),pu=S1(gu?null:W),as=zf(Nn?Ue(Nn):null),ba=I1(k?Mn??Ve:null),$l=M1(ba),Vl=jf(h,{transform:{x:L.x-pu.x,y:L.y-pu.y,scaleX:1,scaleY:1},activatorEvent:ie,active:q,activeNodeRect:W,containerNodeRect:Lr,draggingNodeRect:Pn,over:Ut.current.over,overlayNodeRect:ea.rect,scrollableAncestors:ba,scrollableAncestorRects:$l,windowRect:as}),fu=ge?hn(ge,L):null,hu=L1(ba),lb=yf(hu),ob=yf(hu,[W]),Rn=hn(Vl,lb),Tn=Pn?Jv(Pn,Vl):null,Dr=q&&Tn?u({active:q,collisionRect:Tn,droppableRects:pt,droppableContainers:St,pointerCoordinates:fu}):null,yu=kf(Dr,"id"),[va,bu]=(0,x.useState)(null),ib=gu?Vl:hn(Vl,ob),sb=Qv(ib,(l=va?.rect)!=null?l:null,W),ns=(0,x.useRef)(null),vu=(0,x.useCallback)((Me,et)=>{let{sensor:tt,options:_a}=et;if(K.current==null)return;let ft=S.get(K.current);if(!ft)return;let at=Me.nativeEvent,At=new tt({active:K.current,activeNode:ft,event:at,options:_a,context:Ut,onAbort(Ie){if(!S.get(Ie))return;let{onDragAbort:Ot}=Oe.current,ta={id:Ie};Ot?.(ta),m({type:"onDragAbort",event:ta})},onPending(Ie,wa,Ot,ta){if(!S.get(Ie))return;let{onDragPending:Mr}=Oe.current,xa={id:Ie,constraint:wa,initialCoordinates:Ot,offset:ta};Mr?.(xa),m({type:"onDragPending",event:xa})},onStart(Ie){let wa=K.current;if(wa==null)return;let Ot=S.get(wa);if(!Ot)return;let{onDragStart:ta}=Oe.current,Er={activatorEvent:at,active:{id:wa,data:Ot.data,rect:T}};(0,bn.unstable_batchedUpdates)(()=>{ta?.(Er),_($a.Initializing),f({type:xe.DragStart,initialCoordinates:Ie,active:wa}),m({type:"onDragStart",event:Er}),gt(ns.current),Xt(at)})},onMove(Ie){f({type:xe.DragMove,coordinates:Ie})},onEnd:zn(xe.DragEnd),onCancel:zn(xe.DragCancel)});ns.current=At;function zn(Ie){return async function(){let{active:Ot,collisions:ta,over:Er,scrollAdjustedTranslate:Mr}=Ut.current,xa=null;if(Ot&&Mr){let{cancelDrop:Nr}=Oe.current;xa={activatorEvent:at,active:Ot,collisions:ta,delta:Mr,over:Er},Ie===xe.DragEnd&&typeof Nr=="function"&&await Promise.resolve(Nr(xa))&&(Ie=xe.DragCancel)}K.current=null,(0,bn.unstable_batchedUpdates)(()=>{f({type:Ie}),_($a.Uninitialized),bu(null),gt(null),Xt(null),ns.current=null;let Nr=Ie===xe.DragEnd?"onDragEnd":"onDragCancel";if(xa){let rs=Oe.current[Nr];rs?.(xa),m({type:Nr,event:xa})}})}}},[S]),db=(0,x.useCallback)((Me,et)=>(tt,_a)=>{let ft=tt.nativeEvent,at=S.get(_a);if(K.current!==null||!at||ft.dndKit||ft.defaultPrevented)return;let At={active:at};Me(tt,et.options,At)===!0&&(ft.dndKit={capturedBy:et.sensor},K.current=_a,vu(tt,et))},[S,vu]),_u=_1(c,db);D1(c),ct(()=>{W&&y===$a.Initializing&&_($a.Initialized)},[W,y]),(0,x.useEffect)(()=>{let{onDragMove:Me}=Oe.current,{active:et,activatorEvent:tt,collisions:_a,over:ft}=Ut.current;if(!et||!tt)return;let at={active:et,activatorEvent:tt,collisions:_a,delta:{x:Rn.x,y:Rn.y},over:ft};(0,bn.unstable_batchedUpdates)(()=>{Me?.(at),m({type:"onDragMove",event:at})})},[Rn.x,Rn.y]),(0,x.useEffect)(()=>{let{active:Me,activatorEvent:et,collisions:tt,droppableContainers:_a,scrollAdjustedTranslate:ft}=Ut.current;if(!Me||K.current==null||!et||!ft)return;let{onDragOver:at}=Oe.current,At=_a.get(yu),zn=At&&At.rect.current?{id:At.id,rect:At.rect.current,data:At.data,disabled:At.disabled}:null,Ie={active:Me,activatorEvent:et,collisions:tt,delta:{x:ft.x,y:ft.y},over:zn};(0,bn.unstable_batchedUpdates)(()=>{bu(zn),at?.(Ie),m({type:"onDragOver",event:Ie})})},[yu]),ct(()=>{Ut.current={activatorEvent:ie,active:q,activeNode:Ve,collisionRect:Tn,collisions:Dr,droppableRects:pt,draggableNodes:S,draggingNode:Nn,draggingNodeRect:Pn,droppableContainers:D,over:va,scrollableAncestors:ba,scrollAdjustedTranslate:Rn},T.current={initial:Pn,translated:Tn}},[q,Ve,Dr,Tn,S,Nn,Pn,pt,D,va,ba,Rn]),h1({...H,delta:L,draggingRect:Tn,pointerCoordinates:fu,scrollableAncestors:ba,scrollableAncestorRects:$l});let cb=(0,x.useMemo)(()=>({active:q,activeNode:Ve,activeNodeRect:W,activatorEvent:ie,collisions:Dr,containerNodeRect:Lr,dragOverlay:ea,draggableNodes:S,droppableContainers:D,droppableRects:pt,over:va,measureDroppableContainers:Jt,scrollableAncestors:ba,scrollableAncestorRects:$l,measuringConfiguration:ve,measuringScheduled:ya,windowRect:as}),[q,Ve,W,ie,Dr,Lr,ea,S,D,pt,va,Jt,ba,$l,ve,ya,as]),ub=(0,x.useMemo)(()=>({activatorEvent:ie,activators:_u,active:q,activeNodeRect:W,ariaDescribedById:{draggable:J},dispatch:f,draggableNodes:S,over:va,measureDroppableContainers:Jt}),[ie,_u,q,W,f,J,S,va,Jt]);return x.default.createElement(wf.Provider,{value:p},x.default.createElement(Rl.Provider,{value:ub},x.default.createElement(Of.Provider,{value:cb},x.default.createElement(ki.Provider,{value:sb},d)),x.default.createElement(A1,{disabled:i?.restoreFocus===!1})),x.default.createElement(Fv,{...i,hiddenTextDescribedById:J}));function mb(){let Me=$e?.autoScrollEnabled===!1,et=typeof s=="object"?s.enabled===!1:s===!1,tt=k&&!Me&&!et;return typeof s=="object"?{...s,enabled:tt}:{enabled:tt}}}),B1=(0,x.createContext)(null),vf="button",G1="Draggable";function Gf(e){let{id:t,data:a,disabled:n=!1,attributes:r}=e,l=fn(G1),{activators:o,activatorEvent:i,active:s,activeNodeRect:d,ariaDescribedById:c,draggableNodes:u,over:g}=(0,x.useContext)(Rl),{role:h=vf,roleDescription:b="draggable",tabIndex:v=0}=r??{},w=s?.id===t,f=(0,x.useContext)(w?ki:B1),[m,p]=Il(),[y,_]=Il(),k=E1(o,t),C=gr(a);ct(()=>(u.set(t,{id:t,key:l,node:m,activatorNode:y,data:C}),()=>{let L=u.get(t);L&&L.key===l&&u.delete(t)}),[u,t]);let S=(0,x.useMemo)(()=>({role:h,tabIndex:v,"aria-disabled":n,"aria-pressed":w&&h===vf?!0:void 0,"aria-roledescription":b,"aria-describedby":c.draggable}),[n,h,v,w,b,c.draggable]);return{active:s,activatorEvent:i,activeNodeRect:d,attributes:S,isDragging:w,listeners:n?void 0:k,node:m,over:g,setNodeRef:p,setActivatorNodeRef:_,transform:f}}function kn(){return(0,x.useContext)(Of)}var F1="Droppable",q1={timeout:25};function Tl(e){let{data:t,disabled:a=!1,id:n,resizeObserverConfig:r}=e,l=fn(F1),{active:o,dispatch:i,over:s,measureDroppableContainers:d}=(0,x.useContext)(Rl),c=(0,x.useRef)({disabled:a}),u=(0,x.useRef)(!1),g=(0,x.useRef)(null),h=(0,x.useRef)(null),{disabled:b,updateMeasurementsFor:v,timeout:w}={...q1,...r},f=gr(v??n),m=(0,x.useCallback)(()=>{if(!u.current){u.current=!0;return}h.current!=null&&clearTimeout(h.current),h.current=setTimeout(()=>{d(Array.isArray(f.current)?f.current:[f.current]),h.current=null},w)},[w]),p=xi({callback:m,disabled:b||!o}),y=(0,x.useCallback)((S,L)=>{p&&(L&&(p.unobserve(L),u.current=!1),S&&p.observe(S))},[p]),[_,k]=Il(y),C=gr(t);return(0,x.useEffect)(()=>{!p||!_.current||(p.disconnect(),u.current=!1,p.observe(_.current))},[_,p]),(0,x.useEffect)(()=>(i({type:xe.RegisterDroppable,element:{id:n,key:l,disabled:a,node:_,rect:g,data:C}}),()=>i({type:xe.UnregisterDroppable,key:l,id:n})),[n]),(0,x.useEffect)(()=>{a!==c.current.disabled&&(i({type:xe.SetDroppableDisabled,id:n,key:l,disabled:a}),c.current.disabled=a)},[n,l,a,i]),{active:o,rect:g,isOver:s?.id===n,node:_,over:s,setNodeRef:k}}function $1(e){let{animation:t,children:a}=e,[n,r]=(0,x.useState)(null),[l,o]=(0,x.useState)(null),i=Ll(a);return!a&&!n&&i&&r(i),ct(()=>{if(!l)return;let s=n?.key,d=n?.props.id;if(s==null||d==null){r(null);return}Promise.resolve(t(d,l)).then(()=>{r(null)})},[t,n,l]),x.default.createElement(x.default.Fragment,null,a,n?(0,x.cloneElement)(n,{ref:o}):null)}var V1={x:0,y:0,scaleX:1,scaleY:1};function H1(e){let{children:t}=e;return x.default.createElement(Rl.Provider,{value:Af},x.default.createElement(ki.Provider,{value:V1},t))}var W1={position:"fixed",touchAction:"none"},K1=e=>hr(e)?"transform 250ms ease":void 0,Z1=(0,x.forwardRef)((e,t)=>{let{as:a,activatorEvent:n,adjustScale:r,children:l,className:o,rect:i,style:s,transform:d,transition:c=K1}=e;if(!i)return null;let u=r?d:{...d,scaleX:1,scaleY:1},g={...W1,width:i.width,height:i.height,top:i.top,left:i.left,transform:dt.Transform.toString(u),transformOrigin:r&&n?$v(n,i):void 0,transition:typeof c=="function"?c(n):c,...s};return x.default.createElement(a,{className:o,style:g,ref:t},l)}),Y1=e=>t=>{let{active:a,dragOverlay:n}=t,r={},{styles:l,className:o}=e;if(l!=null&&l.active)for(let[i,s]of Object.entries(l.active))s!==void 0&&(r[i]=a.node.style.getPropertyValue(i),a.node.style.setProperty(i,s));if(l!=null&&l.dragOverlay)for(let[i,s]of Object.entries(l.dragOverlay))s!==void 0&&n.node.style.setProperty(i,s);return o!=null&&o.active&&a.node.classList.add(o.active),o!=null&&o.dragOverlay&&n.node.classList.add(o.dragOverlay),function(){for(let[s,d]of Object.entries(r))a.node.style.setProperty(s,d);o!=null&&o.active&&a.node.classList.remove(o.active)}},Q1=e=>{let{transform:{initial:t,final:a}}=e;return[{transform:dt.Transform.toString(t)},{transform:dt.Transform.toString(a)}]},X1={duration:250,easing:"ease",keyframes:Q1,sideEffects:Y1({styles:{active:{opacity:"0"}}})};function J1(e){let{config:t,draggableNodes:a,droppableContainers:n,measuringConfiguration:r}=e;return Sl((l,o)=>{if(t===null)return;let i=a.get(l);if(!i)return;let s=i.node.current;if(!s)return;let d=Uf(o);if(!d)return;let{transform:c}=Ue(o).getComputedStyle(o),u=If(c);if(!u)return;let g=typeof t=="function"?t:e_(t);return Rf(s,r.draggable.measure),g({active:{id:l,data:i.data,node:s,rect:r.draggable.measure(s)},draggableNodes:a,dragOverlay:{node:o,rect:r.dragOverlay.measure(d)},droppableContainers:n,measuringConfiguration:r,transform:u})})}function e_(e){let{duration:t,easing:a,sideEffects:n,keyframes:r}={...X1,...e};return l=>{let{active:o,dragOverlay:i,transform:s,...d}=l;if(!t)return;let c={x:i.rect.left-o.rect.left,y:i.rect.top-o.rect.top},u={scaleX:s.scaleX!==1?o.rect.width*s.scaleX/i.rect.width:1,scaleY:s.scaleY!==1?o.rect.height*s.scaleY/i.rect.height:1},g={x:s.x-c.x,y:s.y-c.y,...u},h=r({...d,active:o,dragOverlay:i,transform:{initial:s,final:g}}),[b]=h,v=h[h.length-1];if(JSON.stringify(b)===JSON.stringify(v))return;let w=n?.({active:o,dragOverlay:i,...d}),f=i.node.animate(h,{duration:t,easing:a,fill:"forwards"});return new Promise(m=>{f.onfinish=()=>{w?.(),m()}})}}var _f=0;function t_(e){return(0,x.useMemo)(()=>{if(e!=null)return _f++,_f},[e])}var Ff=x.default.memo(e=>{let{adjustScale:t=!1,children:a,dropAnimation:n,style:r,transition:l,modifiers:o,wrapperElement:i="div",className:s,zIndex:d=999}=e,{activatorEvent:c,active:u,activeNodeRect:g,containerNodeRect:h,draggableNodes:b,droppableContainers:v,dragOverlay:w,over:f,measuringConfiguration:m,scrollableAncestors:p,scrollableAncestorRects:y,windowRect:_}=kn(),k=(0,x.useContext)(ki),C=t_(u?.id),S=jf(o,{activatorEvent:c,active:u,activeNodeRect:g,containerNodeRect:h,draggingNodeRect:w.rect,over:f,overlayNodeRect:w.rect,scrollableAncestors:p,scrollableAncestorRects:y,transform:k,windowRect:_}),L=zc(g),D=J1({config:n,draggableNodes:b,droppableContainers:v,measuringConfiguration:m}),N=L?w.setRef:void 0;return x.default.createElement(H1,null,x.default.createElement($1,{animation:D},u&&C?x.default.createElement(Z1,{key:C,id:u.id,ref:N,as:i,activatorEvent:c,adjustScale:t,className:s,transition:l,rect:L,style:{zIndex:d,...r},transform:S},a):null))});var qf=e=>{let t=Cf(e);if(t.length<2)return t;let a=r=>{let l=e.droppableRects.get(r);return l?l.width*l.height:1/0},n=r=>e.droppableRects.get(r)?.top??-1/0;return[...t].sort((r,l)=>{let o=a(r.id),i=a(l.id);return Math.abs(o-i)>Math.max(o,i)*.01?o-i:n(l.id)-n(r.id)})};var $f=E(B(),1);function Vf(){let{active:e,measureDroppableContainers:t}=kn(),a=e!=null;return(0,$f.useEffect)(()=>{if(!a)return;let n=0,r=()=>{n||(n=requestAnimationFrame(()=>{n=0,t([])}))};return window.addEventListener("scroll",r,{capture:!0,passive:!0}),()=>{window.removeEventListener("scroll",r,{capture:!0}),n&&cancelAnimationFrame(n)}},[a,t]),null}var a_={delay:250,tolerance:8},n_={distance:4},r_="button, input, select, textarea, a",[Hf]=wn.activators,[Wf]=br.activators,Uc=class extends wn{static activators=[{eventName:Hf.eventName,handler:(...t)=>{let[a]=t;return a.nativeEvent.pointerType==="touch"?!1:Hf.handler(...t)}}]},Ac=class extends br{static activators=[{eventName:Wf.eventName,handler:(...t)=>{let a=t[0].nativeEvent.target;return a instanceof Element&&a.closest(r_)?!1:Wf.handler(...t)}}]};function Kf(){return xf(_i(Uc,{activationConstraint:n_}),_i(Ac,{activationConstraint:a_}),_i(yr))}var ce=E(B());function Ii(e,t,a){let n=e.slice();return n.splice(a<0?n.length+a:a,0,n.splice(t,1)[0]),n}function l_(e,t){return e.reduce((a,n,r)=>{let l=t.get(n);return l&&(a[r]=l),a},Array(e.length))}function Ci(e){return e!==null&&e>=0}function o_(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let a=0;a<e.length;a++)if(e[a]!==t[a])return!1;return!0}function i_(e){return typeof e=="boolean"?{draggable:e,droppable:e}:e}var zl=e=>{let{rects:t,activeIndex:a,overIndex:n,index:r}=e,l=Ii(t,n,a),o=t[r],i=l[r];return!i||!o?null:{x:i.left-o.left,y:i.top-o.top,scaleX:i.width/o.width,scaleY:i.height/o.height}};var Si={scaleX:1,scaleY:1},Zf=e=>{var t;let{activeIndex:a,activeNodeRect:n,index:r,rects:l,overIndex:o}=e,i=(t=l[a])!=null?t:n;if(!i)return null;if(r===a){let d=l[o];return d?{x:0,y:a<o?d.top+d.height-(i.top+i.height):d.top-i.top,...Si}:null}let s=s_(l,r,a);return r>a&&r<=o?{x:0,y:-i.height-s,...Si}:r<a&&r>=o?{x:0,y:i.height+s,...Si}:{x:0,y:0,...Si}};function s_(e,t,a){let n=e[t],r=e[t-1],l=e[t+1];return n?a<t?r?n.top-(r.top+r.height):l?l.top-(n.top+n.height):0:l?l.top-(n.top+n.height):r?n.top-(r.top+r.height):0:0}var Yf="Sortable",Qf=ce.default.createContext({activeIndex:-1,containerId:Yf,disableTransforms:!1,items:[],overIndex:-1,useDragOverlay:!1,sortedRects:[],strategy:zl,disabled:{draggable:!1,droppable:!1}});function Xf(e){let{children:t,id:a,items:n,strategy:r=zl,disabled:l=!1}=e,{active:o,dragOverlay:i,droppableRects:s,over:d,measureDroppableContainers:c}=kn(),u=fn(Yf,a),g=i.rect!==null,h=(0,ce.useMemo)(()=>n.map(k=>typeof k=="object"&&"id"in k?k.id:k),[n]),b=o!=null,v=o?h.indexOf(o.id):-1,w=d?h.indexOf(d.id):-1,f=(0,ce.useRef)(h),m=!o_(h,f.current),p=w!==-1&&v===-1||m,y=i_(l);ct(()=>{m&&b&&c(h)},[m,h,b,c]),(0,ce.useEffect)(()=>{f.current=h},[h]);let _=(0,ce.useMemo)(()=>({activeIndex:v,containerId:u,disabled:y,disableTransforms:p,items:h,overIndex:w,useDragOverlay:g,sortedRects:l_(h,s),strategy:r}),[v,u,y.draggable,y.droppable,p,h,w,s,g,r]);return ce.default.createElement(Qf.Provider,{value:_},t)}var d_=e=>{let{id:t,items:a,activeIndex:n,overIndex:r}=e;return Ii(a,n,r).indexOf(t)},c_=e=>{let{containerId:t,isSorting:a,wasDragging:n,index:r,items:l,newIndex:o,previousItems:i,previousContainerId:s,transition:d}=e;return!d||!n||i!==l&&r===o?!1:a?!0:o!==r&&t===s},u_={duration:200,easing:"ease"},Jf="transform",m_=dt.Transition.toString({property:Jf,duration:0,easing:"linear"}),g_={roleDescription:"sortable"};function p_(e){let{disabled:t,index:a,node:n,rect:r}=e,[l,o]=(0,ce.useState)(null),i=(0,ce.useRef)(a);return ct(()=>{if(!t&&a!==i.current&&n.current){let s=r.current;if(s){let d=xn(n.current,{ignoreTransform:!0}),c={x:s.left-d.left,y:s.top-d.top,scaleX:s.width/d.width,scaleY:s.height/d.height};(c.x||c.y)&&o(c)}}a!==i.current&&(i.current=a)},[t,a,n,r]),(0,ce.useEffect)(()=>{l&&o(null)},[l]),l}function Li(e){let{animateLayoutChanges:t=c_,attributes:a,disabled:n,data:r,getNewIndex:l=d_,id:o,strategy:i,resizeObserverConfig:s,transition:d=u_}=e,{items:c,containerId:u,activeIndex:g,disabled:h,disableTransforms:b,sortedRects:v,overIndex:w,useDragOverlay:f,strategy:m}=(0,ce.useContext)(Qf),p=f_(n,h),y=c.indexOf(o),_=(0,ce.useMemo)(()=>({sortable:{containerId:u,index:y,items:c},...r}),[u,r,y,c]),k=(0,ce.useMemo)(()=>c.slice(c.indexOf(o)),[c,o]),{rect:C,node:S,isOver:L,setNodeRef:D}=Tl({id:o,data:_,disabled:p.droppable,resizeObserverConfig:{updateMeasurementsFor:k,...s}}),{active:N,activatorEvent:T,activeNodeRect:q,attributes:K,setNodeRef:$e,listeners:gt,isDragging:ie,over:Xt,setActivatorNodeRef:Oe,transform:J}=Gf({id:o,data:_,attributes:{...g_,...a},disabled:p.draggable}),St=af(D,$e),ve=!!N,pt=ve&&!b&&Ci(g)&&Ci(w),Jt=!f&&ie,ya=Jt&&pt?J:null,ge=pt?ya??(i??m)({rects:v,activeNodeRect:q,activeIndex:g,overIndex:w,index:y}):null,H=Ci(g)&&Ci(w)?l({id:o,items:c,activeIndex:g,overIndex:w}):y,He=N?.id,W=(0,ce.useRef)({activeId:He,items:c,newIndex:H,containerId:u}),Lr=c!==W.current.items,Ut=t({active:N,containerId:u,isDragging:ie,isSorting:ve,id:o,index:y,items:c,newIndex:W.current.newIndex,previousItems:W.current.items,previousContainerId:W.current.containerId,transition:d,wasDragging:W.current.activeId!=null}),Mn=p_({disabled:!Ut,index:y,node:S,rect:C});return(0,ce.useEffect)(()=>{ve&&W.current.newIndex!==H&&(W.current.newIndex=H),u!==W.current.containerId&&(W.current.containerId=u),c!==W.current.items&&(W.current.items=c)},[ve,H,u,c]),(0,ce.useEffect)(()=>{if(He===W.current.activeId)return;if(He&&!W.current.activeId){W.current.activeId=He;return}let Nn=setTimeout(()=>{W.current.activeId=He},50);return()=>clearTimeout(Nn)},[He]),{active:N,activeIndex:g,attributes:K,data:_,rect:C,index:y,newIndex:H,items:c,isOver:L,isSorting:ve,isDragging:ie,listeners:gt,node:S,overIndex:w,over:Xt,setNodeRef:St,setActivatorNodeRef:Oe,setDroppableNodeRef:D,setDraggableNodeRef:$e,transform:Mn??ge,transition:ea()};function ea(){if(Mn||Lr&&W.current.newIndex===y)return m_;if(!(Jt&&!hr(T)||!d)&&(ve||Ut))return dt.Transition.toString({...d,property:Jf})}}function f_(e,t){var a,n;return typeof e=="boolean"?{draggable:e,droppable:!1}:{draggable:(a=e?.draggable)!=null?a:t.draggable,droppable:(n=e?.droppable)!=null?n:t.droppable}}var c2=[$.Down,$.Right,$.Up,$.Left];var Cn=["comandante","comandanteParceiro","mainDeck","sideboard","maybeboard"];function Va(e){return e==="comandante"||e==="comandanteParceiro"}function Vt(e){return new Set(["Plains","Island","Swamp","Mountain","Forest","Wastes"]).has(e.trim())}function fe(e,t){return t==="pt"?e.pageNamePt??e.name:e.name}var vr=["Creature","Planeswalker","Instant","Sorcery","Artifact","Enchantment","Battle","Land","Other"],h_=["W","U","B","R","G"],y_={W:"White",U:"Blue",B:"Black",R:"Red",G:"Green"},ah={Creature:"Criatura",Planeswalker:"Planeswalker",Instant:"M\xE1gica Instant\xE2nea",Sorcery:"Feiti\xE7o",Artifact:"Artefato",Enchantment:"Encantamento",Battle:"Batalha",Land:"Terreno",Other:"Outro"},Ei={Creature:"Criaturas",Planeswalker:"Planeswalkers",Instant:"M\xE1gicas Instant\xE2neas",Sorcery:"Feiti\xE7os",Artifact:"Artefatos",Enchantment:"Encantamentos",Battle:"Batalhas",Land:"Terrenos",Other:"Outros"},nh={Colorless:"Incolor",White:"Branco",Blue:"Azul",Black:"Preto",Red:"Vermelho",Green:"Verde",Multicolor:"Multicolor"};function _r(e){if(!e)return"Other";for(let t of vr)if(e.includes(t))return t;return"Other"}function eh(e){if(!e||e.length===0)return"0-colorless";if(e.length>1)return"9-multi";let t=h_.indexOf(e[0]);return`1-${t===-1?9:t}`}function rh(e){return!e||e.length===0?"Colorless":e.length>1?"Multicolor":y_[e[0]]??"Colorless"}function lh(e){return _r(e.enrichment?.typeLine)}function ga(e,t){return t==="color"?rh(e.enrichment?.colorIdentity):t==="cmc"?e.enrichment?.cmc!==void 0?String(e.enrichment.cmc):"?":lh(e)}function th(e){return e.enrichment?.cmc??0}function b_(e,t){return eh(e.enrichment?.colorIdentity).localeCompare(eh(t.enrichment?.colorIdentity))}function oh(e,t,a){let n=a==="pt"?"pt-BR":void 0;return fe(e,a).localeCompare(fe(t,a),n)}function v_(e,t){return e.pageLowestPrice===void 0&&t.pageLowestPrice===void 0?0:e.pageLowestPrice===void 0?1:t.pageLowestPrice===void 0?-1:t.pageLowestPrice-e.pageLowestPrice}function __(e,t){switch(e){case"name":return(a,n)=>oh(a,n,t);case"color":return b_;case"price":return v_;case"cmc":return(a,n)=>th(a)-th(n)}}function Oc(e,t,a,n,r){let l=d=>d.customOrder?.axis===t&&d.customOrder?.groupKey===a,o=e.filter(l).sort((d,c)=>d.customOrder.rank-c.customOrder.rank),i=__(n,r),s=e.filter(d=>!l(d)).sort((d,c)=>i(d,c)||oh(d,c,"en"));return[...o,...s]}function w_(e,t,a){let n=new Map;for(let l of e){let o=lh(l),i=n.get(o)??[];i.push(l),n.set(o,i)}let r=[];for(let l of vr){let o=n.get(l);!o||o.length===0||r.push({type:l,cards:Oc(o,"type",l,t,a)})}return r}var x_=["Colorless","White","Blue","Black","Red","Green","Multicolor"];function k_(e,t,a){let n=new Map;for(let l of e){let o=rh(l.enrichment?.colorIdentity),i=n.get(o)??[];i.push(l),n.set(o,i)}let r=[];for(let l of x_){let o=n.get(l);!o||o.length===0||r.push({type:l,cards:Oc(o,"color",l,t,a)})}return r}var Di="unknown";function C_(e,t,a){let n=new Map;for(let i of e){let s=i.enrichment?.cmc??Di,d=n.get(s)??[];d.push(i),n.set(s,d)}let r=[...n.keys()].filter(i=>typeof i=="number").sort((i,s)=>i-s),l=n.has(Di)?[...r,Di]:r,o=[];for(let i of l){let s=n.get(i);if(!s||s.length===0)continue;let d=i===Di?"?":String(i);o.push({type:d,cards:Oc(s,"cmc",d,t,a)})}return o}function Ul(e,t="type",a="cmc",n="en"){return t==="color"?k_(e,a,n):t==="cmc"?C_(e,a,n):w_(e,a,n)}function jc(e){let t={comandante:[],comandanteParceiro:[],mainDeck:[],sideboard:[],maybeboard:[]};for(let a of e)t[a.zone].push(a);return t}var S_=new Set(Cn);function I_(e){return typeof e=="string"&&S_.has(e)}function L_(e){let t=e.over?.id;return I_(t)?t:void 0}function ih(e,t,a,n,r,l=!1){let o=e.active.id,i=L_(e);if(i)return{kind:"move",cardId:o,toZone:i};let s=e.over?.id;if(s===void 0)return{kind:"noop"};let d=t.find(m=>m.id===o),c=t.find(m=>m.id===s);if(!d||!c||d.id===c.id)return{kind:"noop"};if(d.zone!==c.zone){let m=D_(d,c,t,a,n,r,l);return{kind:"move",cardId:o,toZone:c.zone,...m&&{place:m}}}let u=ga(d,a),g=ga(c,a);if(u!==g)return{kind:"noop"};let h=t.filter(m=>m.zone===d.zone),b=Ul(h,a,n,r).find(m=>m.type===u);if(!b)return{kind:"noop"};let v=b.cards.map(m=>m.id),w=v.indexOf(d.id),f=v.indexOf(c.id);return w===-1||f===-1?{kind:"noop"}:{kind:"reorder",groupingAxis:a,groupKey:u,orderedCardIds:Ii(v,w,f)}}function sh(e,t,a,n=!1){if(!e||!t||e.id===t.id)return{kind:"none"};if(e.zone!==t.zone)return!dh(t.zone)&&ga(e,a)===ga(t,a)?{kind:"move",toZone:t.zone,gap:{cardId:t.id,after:n}}:{kind:"move",toZone:t.zone};let r=ga(t,a);return ga(e,a)!==r?{kind:"blocked",zone:t.zone,groupKey:r}:{kind:"none"}}function dh(e){return e==="comandante"||e==="comandanteParceiro"}function D_(e,t,a,n,r,l,o){if(dh(t.zone))return;let i=ga(t,n);if(ga(e,n)!==i)return;let s=Ul(a.filter(u=>u.zone===t.zone),n,r,l).find(u=>u.type===i);if(!s)return;let d=s.cards.map(u=>u.id),c=d.indexOf(t.id);if(c!==-1)return d.splice(c+(o?1:0),0,e.id),{groupingAxis:n,groupKey:i,orderedCardIds:d}}function Al(e,t,a){return!e||!t?!1:a?e.left+e.width/2>t.left+t.width/2:e.top+e.height/2>t.top+t.height/2}var E_=500,M_=new Set(["mainDeck","comandanteParceiro","sideboard"]);function Bc(e){return M_.has(e.zone)&&!Vt(e.name)}function ch(e,t=E_){let a=0,n=[];for(let l of e)if(Bc(l)){if(l.pageLowestPrice===void 0){n.push(l);continue}a+=l.pageLowestPrice*l.quantity}let r=a>t;return{cap:t,total:a,isOverCap:r,overAmount:r?a-t:0,isComplete:n.length===0,cardsMissingPrice:n}}var N_=new Set(["comandante","comandanteParceiro","mainDeck","sideboard"]);function uh(e){let t=0,a=[];for(let n of e)if(N_.has(n.zone)){if(n.pageLowestPrice===void 0){a.push(n);continue}t+=n.pageLowestPrice*n.quantity}return{total:t,isComplete:a.length===0,cardsMissingPrice:a}}var P_=new Set(["mainDeck","comandanteParceiro"]);function R_(e){return P_.has(e.zone)}function mh(e,t=99){let a=0;for(let r of e)R_(r)&&(a+=r.quantity);let n=a>t;return{cap:t,total:a,isOverCap:n,overAmount:n?a-t:0}}var T_=new Set(["comandante","comandanteParceiro","mainDeck"]);function gh(e){let t=0;for(let a of e)T_.has(a.zone)&&(t+=a.quantity);return t}var ph={asOf:"2026-07-27",source:"https://www.duelcommander.org/banlist/",bannedAsCompanion:["Lutri, the Spellchaser"],bannedAsCommander:["Ajani, Nacatl Pariah // Ajani, Nacatl Avenger","Arahbo, Roar of the World","Derevi, Empyrial Tactician","Dihada, Binder of Wills","Edgar Markov","Edric, Spymaster of Trest","Eris, Roar of the Storm","Ezio Auditore da Firenze","Geist of Saint Traft","Hogaak, Arisen Necropolis","Inalla, Archmage Ritualist","Krark, the Thumbless","Lumra, Bellow of the Woods","Minsc & Boo, Timeless Heroes","Old Stickfingers","Oloro, Ageless Ascetic","Omnath, Locus of Creation","Prime Speaker Vannifar","Raffine, Scheming Seer","Rograkh, Son of Rohgahh","Shorikai, Genesis Engine","Spider-Man 2099","Tamiyo, Inquisitive Student","The Fantasticar","Urza, Lord High Artificer","Vial Smasher the Fierce","Yuriko, the Tiger's Shadow"],bannedInDeck:["Ancestral Recall","Ancient Tomb","Back to Basics","Balance","Bazaar of Baghdad","Black Lotus","Blood Moon","Capture of Jingzhou","Cavern of Souls","Channel","Chrome Mox","Comet, Stellar Pup","Dark Ritual","Deadly Rollick","Deflecting Swat","Dig Through Time","Emrakul, the Aeons Torn","Entomb","Fastbond","Field of the Dead","Fierce Guardianship","Flawless Maneuver","Food Chain","Force of Will","Gaea's Cradle","Genesis Storm","Gifts Ungiven","Grim Monolith","Hermit Druid","Humility","Imperial Seal","Invert Polarity","Jeweled Lotus","Karakas","Library of Alexandria","Lion's Eye Diamond","Lotus Petal","Maddening Hex","Mana Crypt","Mana Drain","Mana Vault","Mishra's Workshop","Mox Amber","Mox Diamond","Mox Emerald","Mox Jet","Mox Opal","Mox Pearl","Mox Ruby","Mox Sapphire","Mystical Tutor","Nadu, Winged Wisdom","Natural Order","Oath of Druids","Price of Progress","Protean Hulk","Ragavan, Nimble Pilferer","Rain of Filth","Reanimate","Scapeshift","Sensei's Divining Top","Serra's Sanctum","Sol Ring","Strip Mine","Temporal Manipulation","Thassa's Oracle","The One Ring","The Tabernacle at Pendrell Vale","Time Vault","Time Walk","Time Warp","Timetwister","Tinker","Tolarian Academy","Treasure Cruise","Underworld Breach","Uro, Titan of Nature's Wrath","Vampiric Tutor","Wasteland","White Plume Adventurer"],bannedForOffensiveContent:["Cleanse","Crusade","Imprison","Invoke Prejudice","Jihad","Pradesh Gypsies","Stone-Throwing Devils"]};var U_=new RegExp("[\u0300-\u036F]","g");function Gc(e){let a=e.normalize("NFD").replace(U_,"").replace(/\s+/g," ").trim();return(a.split(/\s*\/\/\s*/)[0]??a).trim()}var wr=ph;function Fc(e){return new Set(e.map(t=>Gc(t).toLowerCase()))}var A_=Fc(wr.bannedAsCompanion),O_=Fc(wr.bannedAsCommander),j_=Fc([...wr.bannedInDeck,...wr.bannedForOffensiveContent]),fh=wr.asOf,L2=wr.source;function hh(e){let t=Gc(e).toLowerCase();return A_.has(t)?"banned-as-companion":j_.has(t)?"banned-in-deck":O_.has(t)?"banned-as-commander":"unrestricted"}var B_=new Set(["comandante","comandanteParceiro"]),G_=new Set(["legal","restricted"]);function F_(e,t){let a=e.enrichment,n=a.legalities?.[t];if(n===void 0)return t==="commander"&&!a.legalInCommander?"not-legal":void 0;if(!G_.has(n))return n==="banned"?"banned":"not-legal"}function q_(e,t){let a=new Set,n=new Map,r=!1;for(let l of e){if(l.enrichmentStatus==="pending"||l.enrichmentStatus==="unavailable"){r=!0;continue}let o=l.enrichment?F_(l,t):void 0;o&&(a.add(l.id),n.set(l.id,o))}return{status:r?"unknown":"ok",illegalCardIds:a,reasons:n}}function $_(e){let t=new Set,a=new Map;for(let n of e){let r=hh(n.name),l=B_.has(n.zone),o;r==="banned-in-deck"?o="banned":r==="banned-as-companion"?o="banned-as-companion":r==="banned-as-commander"&&l&&(o="banned-as-commander"),o&&(t.add(n.id),a.set(n.id,o))}return{status:"ok",illegalCardIds:t,reasons:a}}function yh(e,t){switch(t.legality.kind){case"scryfall":return q_(e,t.legality.key);case"duel500-banlist":return $_(e);case"none":return{status:"unchecked",illegalCardIds:new Set,reasons:new Map}}}function bh(e,t){return{...t.budgetCap!==void 0?{budget:ch(e,t.budgetCap)}:{value:uh(e)},...t.cardCountCap!==void 0?{cardCount:mh(e,t.cardCountCap)}:{deckCards:gh(e)},legality:yh(e,t)}}var Nh=E(B(),1);var Dh=E(B(),1);var Ol=E(B(),1),z2=(0,Ol.createContext)(!0);var V_=new Set,H_=(0,Ol.createContext)(V_);function Mi(e){return(0,Ol.useContext)(H_).has(e)}function xr(e){let t=e.pageImageUrl??e.enrichment?.imageUrl,a=!t&&(e.enrichmentStatus==="unavailable"||e.enrichmentStatus==="not-found");return{imageUrl:t,unresolved:a}}var Cr=E(B(),1),kr=E(z(),1),J_="https://www.ligamagic.com.br/arquivos/img/mtg/symb",qc=(0,Cr.createContext)(J_);function pa({symbols:e,symbolGroups:t}){let a=(0,Cr.useContext)(qc),n=t??(e?[e]:[]);return n.length===0?null:(0,kr.jsx)("span",{className:"lmde-mana-cost",children:n.map((r,l)=>(0,kr.jsxs)(Cr.Fragment,{children:[l>0&&(0,kr.jsx)("span",{className:"lmde-mana-cost__divider",children:"//"}),r.map((o,i)=>(0,kr.jsx)("img",{className:"lmde-mana-cost__icon",src:`${a}/${encodeURIComponent(o)}.svg`,alt:o},`${o}-${i}`))]},l))})}var $c=E(B(),1),Vc=E(z(),1);function e4(e){return e===void 0?"\u2014":`R$${e.toFixed(2).replace(".",",")}`}function Pi({card:e,name:t,overBudget:a,className:n,as:r="span",title:l,onPriceChange:o}){let[i,s]=(0,$c.useState)(!1),[d,c]=(0,$c.useState)(""),u=e.pageLowestPrice===void 0,g=`${n}${u?" lmde-card__price--unknown":""}${a?" lmde-card__price--over-budget":""}`;function h(){o&&(c(e.pageLowestPrice!==void 0?String(e.pageLowestPrice):""),s(!0))}function b(){let f=Number.parseFloat(d.replace(",","."));!Number.isNaN(f)&&f>=0&&o?.(e.id,f),s(!1)}function v(f){f.key==="Enter"?b():f.key==="Escape"&&s(!1)}return i?(0,Vc.jsx)("input",{type:"number",min:0,step:"0.01",className:"lmde-price-input",value:d,autoFocus:!0,onClick:f=>f.stopPropagation(),onPointerDown:f=>f.stopPropagation(),onChange:f=>c(f.target.value),onBlur:b,onKeyDown:v,"aria-label":`editar pre\xE7o de ${t}`}):(0,Vc.jsx)(r,{className:g,title:l,onClick:f=>{f.stopPropagation(),h()},onPointerDown:f=>f.stopPropagation(),children:e4(e.pageLowestPrice)})}var Sr=E(B(),1),Hc=E(z(),1),Ri=1,Ti=99;function zi({card:e,name:t,onQuantityChange:a}){let[n,r]=(0,Sr.useState)(String(e.quantity));(0,Sr.useEffect)(()=>r(String(e.quantity)),[e.quantity]);let l=(0,Sr.useRef)(!1);function o(){if(l.current){l.current=!1,r(String(e.quantity));return}let s=Number.parseInt(n,10);if(Number.isNaN(s)){r(String(e.quantity));return}let d=Math.min(Ti,Math.max(Ri,s));r(String(d)),d!==e.quantity&&a?.(e.id,d)}function i(s){s.stopPropagation()}return a?(0,Hc.jsx)("input",{type:"text",inputMode:"numeric",className:"lmde-qty",value:n,size:2,maxLength:2,title:`Quantidade entre ${Ri} e ${Ti}`,"aria-label":`quantidade de ${t}`,onPointerDown:i,onClick:i,onChange:s=>r(s.target.value.replace(/\D/g,"")),onBlur:o,onKeyDown:s=>{s.stopPropagation(),s.key==="Enter"?s.currentTarget.blur():s.key==="Escape"&&(l.current=!0,s.currentTarget.blur())}}):(0,Hc.jsx)("span",{className:"lmde-qty lmde-qty--static","aria-label":`quantidade de ${t}`,children:e.quantity})}var zt=E(B(),1);function xh(e){return`https://www.ligamagic.com.br/?view=cards/card&card=${encodeURIComponent(e.name).replace(/%20/g,"+")}`}function kh(e){return`https://scryfall.com/search?q=${encodeURIComponent(`!"${e.name}"`)}`}function t4(e){navigator.clipboard?.writeText(e)}function Wc(e){window.open(e,"_blank","noopener,noreferrer")}function Ch(e,t){let{nameLanguage:a="en",onMove:n,onRemove:r,onQuantityChange:l,copyText:o=t4,openPage:i=Wc}=t,s=fe(e,a);return{quantity:l!==void 0&&!Va(e.zone)?[{label:"Aumentar quantidade",run:()=>l(e.id,e.quantity+1),disabled:e.quantity>=Ti},{label:"Diminuir quantidade",run:()=>l(e.id,e.quantity-1),disabled:e.quantity<=Ri}]:[],move:Cn.filter(c=>c!==e.zone).map(c=>({label:`Mover para ${Xe[c]}`,run:()=>n(e.id,c)})),links:[{label:"Copiar nome",run:()=>o(s)},{label:"Ver na LigaMagic",run:()=>i(xh(e))},{label:"Ver no Scryfall",run:()=>i(kh(e))}],remove:[{label:"Excluir",run:()=>r(e.id),danger:!0}]}}var Ht=E(z(),1),Ui=8;function Ai({name:e,className:t,onOpen:a}){return(0,Ht.jsx)("button",{type:"button",className:t,"aria-label":`A\xE7\xF5es para ${e}`,"aria-haspopup":"menu",title:"A\xE7\xF5es da carta",onPointerDown:n=>n.stopPropagation(),onClick:n=>{n.stopPropagation();let r=n.currentTarget.getBoundingClientRect();a(r.left,r.bottom+4)},children:"\u22EE"})}var a4="button, input, select, textarea, a, label";function Oi(e){let t=e.target;if(!(t instanceof Element))return!1;let a=t.closest(a4);return a===null||!e.currentTarget.contains(a)}function ji(e){if(e.clientX!==0||e.clientY!==0)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+16,y:t.top+t.height/2}}function Sh({card:e,x:t,y:a,nameLanguage:n="en",onMove:r,onRemove:l,onQuantityChange:o,copyText:i,openPage:s,onClose:d}){let c=(0,zt.useRef)(null),[u,g]=(0,zt.useState)({left:t,top:a});(0,zt.useLayoutEffect)(()=>{let m=c.current;if(!m)return;let p=m.getBoundingClientRect(),y=window.innerWidth-p.width-Ui,_=window.innerHeight-p.height-Ui;g({left:Math.max(Ui,Math.min(t,y)),top:Math.max(Ui,Math.min(a,_))})},[t,a]),(0,zt.useEffect)(()=>{c.current?.querySelector("[role='menuitem']:not(:disabled)")?.focus()},[]),(0,zt.useEffect)(()=>{function m(p){let y=c.current;y&&p.composedPath().includes(y)||d()}return window.addEventListener("pointerdown",m,!0),window.addEventListener("scroll",d,!0),window.addEventListener("resize",d),window.addEventListener("blur",d),()=>{window.removeEventListener("pointerdown",m,!0),window.removeEventListener("scroll",d,!0),window.removeEventListener("resize",d),window.removeEventListener("blur",d)}},[d]);function h(m){let p=Array.from(c.current?.querySelectorAll("[role='menuitem']:not(:disabled)")??[]),y=p.indexOf(m.target);m.key==="Escape"||m.key==="Tab"?(m.preventDefault(),d()):m.key==="ArrowDown"?(m.preventDefault(),p[(y+1)%p.length]?.focus()):m.key==="ArrowUp"?(m.preventDefault(),p[(y-1+p.length)%p.length]?.focus()):m.key==="Home"?(m.preventDefault(),p[0]?.focus()):m.key==="End"&&(m.preventDefault(),p[p.length-1]?.focus())}let b=fe(e,n),v=Ch(e,{nameLanguage:n,onMove:r,onRemove:l,onQuantityChange:o,copyText:i,openPage:s}),w=[v.quantity,v.move,v.links,v.remove].filter(m=>m.length>0);function f(m){m.run(),d()}return(0,Ht.jsxs)("div",{ref:c,className:"lmde-context-menu",role:"menu","aria-label":`A\xE7\xF5es para ${b}`,style:{left:u.left,top:u.top},onKeyDown:h,onContextMenu:m=>m.preventDefault(),children:[(0,Ht.jsx)("div",{className:"lmde-context-menu__title","aria-hidden":"true",children:b}),w.map((m,p)=>(0,Ht.jsxs)(zt.Fragment,{children:[p>0&&(0,Ht.jsx)(r4,{}),m.map(y=>(0,Ht.jsx)(n4,{danger:y.danger,disabled:y.disabled,onClick:()=>f(y),children:y.label},y.label))]},p))]})}function n4({children:e,onClick:t,disabled:a,danger:n}){return(0,Ht.jsx)("button",{type:"button",role:"menuitem",className:`lmde-context-menu__item${n?" lmde-context-menu__item--danger":""}`,disabled:a,onClick:t,children:e})}function r4(){return(0,Ht.jsx)("div",{className:"lmde-context-menu__separator",role:"separator"})}var ue=E(z(),1),Ih="O LigaMagic n\xE3o reconheceu esta linha";function Lh({card:e,illegal:t,overBudget:a,nameLanguage:n="en",onQuantityChange:r,onRemove:l,onPriceChange:o,onOpenMenu:i}){let s=fe(e,n),d=Vt(e.name),c=Mi(e.id);return(0,ue.jsxs)(ue.Fragment,{children:[(0,ue.jsx)(zi,{card:e,name:s,onQuantityChange:Va(e.zone)?void 0:r}),t&&(0,ue.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),c&&(0,ue.jsx)("span",{className:"lmde-card__flag",role:"img",title:Ih,"aria-label":Ih,children:"!"}),(0,ue.jsx)("span",{className:"lmde-card__name",title:s,children:s}),e.enrichment?.faceManaCosts?(0,ue.jsx)(pa,{symbolGroups:e.enrichment.faceManaCosts}):(0,ue.jsx)(pa,{symbols:e.pageManaCostSymbols??e.enrichment?.manaCost}),!d&&(0,ue.jsx)(Pi,{card:e,name:s,overBudget:a,className:"lmde-card__price",title:a?"Conta para o deck estar acima do limite de or\xE7amento":void 0,onPriceChange:o}),i&&(0,ue.jsx)(Ai,{name:s,className:"lmde-card__menu",onOpen:i})]})}function l4({card:e,x:t,y:a,nameLanguage:n="en"}){let{imageUrl:r,unresolved:l}=xr(e),o=fe(e,n);return(0,ue.jsx)("div",{className:"lmde-hover-preview",style:{left:t,top:a},children:r?(0,ue.jsx)("img",{src:r,alt:o,className:"lmde-tile__img"}):(0,ue.jsx)("div",{className:`lmde-tile__placeholder${l?" lmde-tile__placeholder--unresolved":""}`,children:o})})}function Bi({card:e,illegal:t,overBudget:a,nameLanguage:n="en",onQuantityChange:r,onRemove:l,onPriceChange:o,className:i,onContextMenu:s,onTap:d,onHover:c,dragOverlay:u}){let[g,h]=(0,Dh.useState)(null);if(u)return(0,ue.jsx)("div",{className:`lmde-card${i?` ${i}`:""}`,children:(0,ue.jsx)(Lh,{card:e,illegal:t,overBudget:a,nameLanguage:n})});let{attributes:b,listeners:v,setNodeRef:w,isDragging:f,transform:m,transition:p}=Li({id:e.id,data:{card:e}}),y={transform:dt.Transform.toString(m),transition:p};return(0,ue.jsxs)("div",{ref:w,"data-card-id":e.id,className:`lmde-card${f?" lmde-card--dragging":""}${i?` ${i}`:""}`,style:y,...v,...b,onClick:d?_=>Oi(_)&&d(e):void 0,onContextMenu:s?_=>{_.preventDefault();let{x:k,y:C}=ji(_);s(e,k,C)}:void 0,onPointerEnter:_=>c?c(e):h({x:_.clientX,y:_.clientY}),onPointerMove:c?void 0:_=>h({x:_.clientX,y:_.clientY}),onPointerLeave:c?void 0:()=>h(null),children:[(0,ue.jsx)(Lh,{card:e,illegal:t,overBudget:a,nameLanguage:n,onQuantityChange:r,onRemove:l,onPriceChange:o,onOpenMenu:s?(_,k)=>s(e,_,k):void 0}),g&&!f&&(0,ue.jsx)(l4,{card:e,x:g.x,y:g.y,nameLanguage:n})]})}var he=E(z(),1),Eh="O LigaMagic n\xE3o reconheceu esta linha";function Mh({card:e,variant:t,illegal:a,overBudget:n,nameLanguage:r="en",onQuantityChange:l,onRemove:o,onPriceChange:i,onOpenMenu:s}){let{imageUrl:d,unresolved:c}=xr(e),u=fe(e,r),g=Vt(e.name),h=Mi(e.id);return(0,he.jsxs)(he.Fragment,{children:[(0,he.jsxs)("div",{className:"lmde-tile__art",children:[d?(0,he.jsx)("img",{src:d,alt:u,className:"lmde-tile__img"}):(0,he.jsx)("div",{className:`lmde-tile__placeholder${c?" lmde-tile__placeholder--unresolved":""}`,children:u}),t==="compact"&&e.quantity>1&&(0,he.jsxs)("span",{className:"lmde-tile__qty-badge","aria-label":`${e.quantity} c\xF3pias`,children:[e.quantity,"x"]}),a&&(0,he.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),h&&(0,he.jsx)("span",{className:"lmde-card__flag",role:"img",title:Eh,"aria-label":Eh,children:"!"}),s&&(0,he.jsx)(Ai,{name:u,className:"lmde-tile__menu",onOpen:s})]}),t==="stack"&&(0,he.jsx)("span",{className:`lmde-tile__qty-badge lmde-tile__qty-badge--side${e.quantity===1?" lmde-tile__qty-badge--single":""}`,"aria-label":`${e.quantity} ${e.quantity===1?"c\xF3pia":"c\xF3pias"}`,children:e.quantity}),t==="full"&&(0,he.jsxs)("div",{className:"lmde-tile__footer",children:[(0,he.jsx)(zi,{card:e,name:u,onQuantityChange:Va(e.zone)?void 0:l}),!g&&(0,he.jsx)(Pi,{card:e,name:u,overBudget:n,className:"lmde-tile__price",as:"div",onPriceChange:i})]})]})}function Gi({card:e,variant:t="full",illegal:a,overBudget:n,nameLanguage:r="en",onQuantityChange:l,onRemove:o,onPriceChange:i,className:s,onContextMenu:d,onTap:c,dragOverlay:u,onHover:g,pinned:h,onPin:b}){let v=`${t!=="full"?` lmde-tile--${t}`:""}${a&&t!=="full"?" lmde-tile--illegal":""}`;if(u)return(0,he.jsx)("div",{className:`lmde-tile${v}${s?` ${s}`:""}`,children:(0,he.jsx)(Mh,{card:e,variant:t,illegal:a,overBudget:n,nameLanguage:r})});let{attributes:w,listeners:f,setNodeRef:m,isDragging:p,transform:y,transition:_}=Li({id:e.id,data:{card:e}}),k={transform:dt.Transform.toString(y),transition:_};return(0,he.jsx)("div",{ref:m,"data-card-id":e.id,className:`lmde-tile${v}${h?" lmde-tile--pinned":""}${p?" lmde-tile--dragging":""}${s?` ${s}`:""}`,style:k,onPointerEnter:g?()=>g(e):void 0,...f,...w,onClick:c||b?C=>{Oi(C)&&(c?.(e),b?.(e))}:void 0,onContextMenu:d?C=>{C.preventDefault();let{x:S,y:L}=ji(C);d(e,S,L)}:void 0,children:(0,he.jsx)(Mh,{card:e,variant:t,illegal:a,overBudget:n,nameLanguage:r,onQuantityChange:l,onRemove:o,onPriceChange:i,onOpenMenu:d?(C,S)=>d(e,C,S):void 0})})}var F=E(z(),1);function o4(e,t){return e==="type"?Ei[t]??t:e==="color"?nh[t]??t:t}function i4({collapsed:e}){return(0,F.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 10 10","aria-hidden":"true",className:`lmde-zone__chevron-icon${e?" lmde-zone__chevron-icon--collapsed":""}`,children:(0,F.jsx)("path",{d:"M1 3 L5 7 L9 3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}function Kc(e){return e==="visual"||e==="compact"}function Zc(e){return e==="stacks"?"stack":e==="compact"?"compact":"full"}var s4=()=>null,d4={list:Zf,visual:zl,stacks:s4,compact:zl},c4={list:"lmde-group__cards",visual:"lmde-tile-grid",stacks:"lmde-stack",compact:"lmde-tile-grid lmde-tile-grid--compact"},u4={list:"lmde-zone__dropzone--columns",visual:"lmde-zone__dropzone--visual",stacks:"lmde-zone__dropzone--stacks",compact:"lmde-zone__dropzone--visual"},Xe={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro",mainDeck:"Main Deck",sideboard:"Sideboard",maybeboard:"Maybeboard"};function Ph({label:e,cards:t,blocked:a,gap:n,...r}){let l=r.viewMode!=="list",o=r.viewMode==="stacks";return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)("div",{className:"lmde-group__label",children:[e,(0,F.jsxs)("span",{className:"lmde-group__count",children:["(",t.reduce((i,s)=>i+s.quantity,0),")"]}),a&&(0,F.jsx)("span",{className:"lmde-group__hint",role:"status",children:"n\xE3o muda de grupo"})]}),(0,F.jsx)(Xf,{items:t.map(i=>i.id),strategy:d4[r.viewMode],children:(0,F.jsx)("div",{className:c4[r.viewMode],children:t.map(i=>{let s={card:i,illegal:r.illegalCardIds?.has(i.id),overBudget:!!r.isDeckOverBudget&&Bc(i),nameLanguage:r.nameLanguage,onQuantityChange:r.onQuantityChange,onRemove:r.onRemoveCard,onPriceChange:r.onPriceChange,onContextMenu:r.onCardContextMenu,onTap:r.onCardTap,onHover:r.onCardHover},d=n?.cardId===i.id?`lmde-insert-mark lmde-insert-mark--${n.after?"after":"before"}`:void 0;return l?(0,F.jsx)(Gi,{...s,variant:Zc(r.viewMode),pinned:o&&r.pinnedCardId===i.id,onPin:o?r.onCardPin:void 0,className:d},i.id):(0,F.jsx)(Bi,{...s,className:d},i.id)})})})]})}function m4({group:e,feedback:t,...a}){let{setNodeRef:n,isOver:r}=Tl({id:e.zone}),l=r||t.kind==="move"&&t.toZone===e.zone;return(0,F.jsxs)("div",{ref:n,className:`lmde-group lmde-group--lead${l?" lmde-group--active":""}`,"data-zone":e.zone,children:[(0,F.jsx)(Ph,{...a,label:Xe[e.zone],cards:e.cards}),e.cards.length===0&&(0,F.jsxs)("p",{className:"lmde-group__empty",children:['Arraste uma carta para c\xE1 ou use "Mover para ',Xe[e.zone],'".']}),e.error&&(0,F.jsx)("div",{className:"lmde-zone__error",children:e.error})]})}function Rh({zone:e,cards:t,error:a,illegalCardIds:n,isDeckOverBudget:r,viewMode:l="list",groupingAxis:o="type",sortAxis:i="cmc",nameLanguage:s="en",sortNameLanguage:d="en",onQuantityChange:c,onRemoveCard:u,onPriceChange:g,onCardContextMenu:h,onCardTap:b,onCardHover:v,pinnedCardId:w,onCardPin:f,leadGroups:m=[],collapsed:p=!1,onToggleCollapse:y}){let{setNodeRef:_,isOver:k}=Tl({id:e}),{active:C,over:S}=kn(),L=Kc(l),[,D]=(0,Nh.useState)(!1),N=J=>D(Al(J.active.rect.current.translated,J.over?.rect,L));Tc({onDragMove:N,onDragOver:N});let T=sh(C?.data.current?.card,S?.data.current?.card,o,Al(C?.rect?.current?.translated,S?.rect,L)),q=T.kind==="move"&&T.toZone===e?T.gap:void 0,K=k||T.kind==="move"&&T.toZone===e,$e=Ul(t,o,i,d),gt=t.reduce((J,St)=>J+St.quantity,0),ie={illegalCardIds:n,isDeckOverBudget:r,viewMode:l,nameLanguage:s,onQuantityChange:c,onRemoveCard:u,onPriceChange:g,onCardContextMenu:h,onCardTap:b,onCardHover:v,pinnedCardId:w,onCardPin:f},Xt=m.filter(J=>J.cards.length>0||J.showWhenEmpty),Oe=(0,F.jsxs)("span",{className:"lmde-zone__title",children:[Xe[e],(0,F.jsxs)("span",{className:"lmde-zone__count",children:["(",gt,")"]})]});return(0,F.jsxs)("section",{ref:p?_:void 0,className:`lmde-zone${p?" lmde-zone--collapsed":""}${p&&K?" lmde-zone--drop-active":""}`,"data-zone":e,children:[y?(0,F.jsxs)("button",{type:"button",className:"lmde-zone__header lmde-zone__header--toggle","aria-expanded":!p,"aria-label":p?`expandir ${Xe[e]}`:`recolher ${Xe[e]}`,title:p?`Expandir ${Xe[e]}`:`Recolher ${Xe[e]}`,onClick:y,children:[Oe,(0,F.jsx)("span",{className:"lmde-zone__toggle","aria-hidden":"true",children:(0,F.jsx)("span",{className:"lmde-zone__chevron",children:(0,F.jsx)(i4,{collapsed:p})})})]}):(0,F.jsx)("div",{className:"lmde-zone__header",children:Oe}),a&&(0,F.jsx)("div",{className:"lmde-zone__error",children:a}),!p&&(0,F.jsxs)("div",{ref:_,className:`lmde-zone__dropzone${K?" lmde-zone__dropzone--active":""} ${u4[l]}`,children:[$e.length===0&&Xt.length===0&&(0,F.jsxs)("p",{className:"lmde-zone__empty",children:["Nenhuma carta nesta zona.",(0,F.jsx)("span",{className:"lmde-zone__empty-hint",children:"Arraste cartas para c\xE1 ou adicione pela busca."})]}),Xt.map(J=>(0,F.jsx)(m4,{group:J,feedback:T,...ie},J.zone)),$e.map(J=>{let St=T.kind==="blocked"&&T.zone===e&&T.groupKey===J.type;return(0,F.jsx)("div",{className:`lmde-group${St?" lmde-group--blocked":""}`,children:(0,F.jsx)(Ph,{...ie,label:o4(o,J.type),cards:J.cards,blocked:St,gap:q&&J.cards.some(ve=>ve.id===q.cardId)?q:void 0})},J.type)})]})]})}var Bl=E(B(),1);var fa=7,Wt={name:"",colors:[],cmc:[],types:[],priceMin:"",priceMax:""};function Fi(e){let t=e.replace(/R\$/i,"").trim().replace(",",".");if(!t)return;let a=Number(t);return Number.isFinite(a)&&a>=0?a:void 0}function g4(e,t){let a=t.trim().toLowerCase();return a?e.name.toLowerCase().includes(a)||(e.pageNamePt?.toLowerCase().includes(a)??!1):!0}function Yc(e){return[e.name.trim()!=="",e.colors.length>0,e.cmc.length>0,e.types.length>0,Fi(e.priceMin)!==void 0||Fi(e.priceMax)!==void 0,e.chart!==void 0].filter(Boolean).length}function qi(e){return Yc(e)>0}function p4(e,t){if(t.length===0)return!0;let a=e.enrichment?.colorIdentity;return a?a.length===0?t.includes("C"):a.some(n=>t.includes(n)):!1}function f4(e,t){if(t.length===0)return!0;let a=e.enrichment?.cmc;if(a===void 0)return!1;let n=Math.min(Math.floor(a),fa);return t.includes(n)}function h4(e,t){if(t.length===0)return!0;let a=e.enrichment?.typeLine;return a?t.some(n=>n==="Other"?_r(a)==="Other":a.includes(n)):!1}function y4(e,t,a){let n=Fi(t),r=Fi(a);if(n===void 0&&r===void 0)return!0;let l=e.pageLowestPrice;return l===void 0?!1:(n===void 0||l>=n)&&(r===void 0||l<=r)}function $i(e,t){return g4(e,t.name)&&p4(e,t.colors)&&f4(e,t.cmc)&&h4(e,t.types)&&y4(e,t.priceMin,t.priceMax)&&(t.chart===void 0||t.chart.cardIds.includes(e.id))}var Ir=E(z(),1);function Th({card:e,nameLanguage:t="en"}){if(!e)return(0,Ir.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta",children:(0,Ir.jsx)("div",{className:"lmde-preview__placeholder",children:"Passe o mouse sobre uma carta para v\xEA-la aqui."})});let{imageUrl:a,unresolved:n}=xr(e),r=fe(e,t);return(0,Ir.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta","data-card-id":e.id,children:a?(0,Ir.jsx)("img",{src:a,alt:r,className:"lmde-preview__img"}):(0,Ir.jsx)("div",{className:`lmde-preview__placeholder${n?" lmde-preview__placeholder--unresolved":""}`,children:r})})}var Kt=E(B(),1);var Sn=[{key:"W",label:"Branco",color:"var(--lmde-mana-w)"},{key:"U",label:"Azul",color:"var(--lmde-mana-u)"},{key:"B",label:"Preto",color:"var(--lmde-mana-b)"},{key:"R",label:"Vermelho",color:"var(--lmde-mana-r)"},{key:"G",label:"Verde",color:"var(--lmde-mana-g)"},{key:"M",label:"Multicolor",color:"var(--lmde-mana-gold)"},{key:"C",label:"Incolor",color:"var(--lmde-mana-c)"}],Hi=[{key:"permanent",label:"Permanentes",color:"var(--lmde-chart-permanent)"},{key:"spell",label:"M\xE1gicas",color:"var(--lmde-chart-spell)"}];function Wi(e){return e.filter(t=>t.zone==="mainDeck"&&t.enrichment)}function Vi(e){return _r(e.enrichment?.typeLine)==="Land"}function zh(e){let t=e.enrichment?.colorIdentity??[];return t.length===0?"C":t.length>1?"M":t[0]}function b4(e){return/\b(Instant|Sorcery)\b/.test(e.enrichment?.typeLine??"")?"spell":"permanent"}function Uh(e,t,a,n,r){let l=r.map(o=>{let i=a.filter(s=>n(s)===o.key);return{series:o.key,count:i.reduce((s,d)=>s+d.quantity,0),cards:i}}).filter(o=>o.count>0);return{key:e,label:t,total:l.reduce((o,i)=>o+i.count,0),segments:l}}function v4(e){return Math.min(Math.floor(e.enrichment?.cmc??0),fa)}function Ah(e,t){let a=Wi(e).filter(n=>!Vi(n));return Array.from({length:fa+1},(n,r)=>Uh(String(r),r===fa?`${r}+`:String(r),a.filter(l=>v4(l)===r),t==="color"?zh:b4,t==="color"?Sn:Hi))}function Oh(e){let t=Wi(e);return vr.map(a=>Uh(a,ah[a],t.filter(n=>_r(n.enrichment?.typeLine)===a),zh,Sn)).filter(a=>a.total>0)}function jh(e){let t=Wi(e),a=l=>l.reduce((o,i)=>o+i.quantity,0),n=l=>l.reduce((o,i)=>o+(i.enrichment?.cmc??0)*i.quantity,0),r=t.filter(l=>!Vi(l));if(a(t)!==0)return{withoutLands:a(r)?n(r)/a(r):0,withLands:n(t)/a(t)}}var Bh=["W","U","B","R","G","C"],_4={Plains:"W",Island:"U",Swamp:"B",Mountain:"R",Forest:"G",Wastes:"C"};function w4(e){return e.enrichment?.faceManaCosts?.[0]??e.pageManaCostSymbols??e.enrichment?.manaCost??[]}function x4(e){return e==="C"?["C"]:[...e].filter(t=>"WUBRG".includes(t))}function k4(e){let t=e.enrichment?.producedMana;if(t)return t.filter(n=>Bh.includes(n));let a=_4[e.name.trim()];return a?[a]:void 0}function Gh(e){let t=Wi(e),a=new Map,n=new Map,r=(c,u,g,h)=>{let b=c.get(u)??{count:0,cards:[]};b.count+=h,b.cards.includes(g)||b.cards.push(g),c.set(u,b)},l=0;for(let c of t){if(!Vi(c))for(let g of w4(c))for(let h of x4(g))r(a,h,c,c.quantity);let u=k4(c);if(u===void 0){Vi(c)&&(l+=c.quantity);continue}for(let g of u)r(n,g,c,c.quantity)}let o=c=>[...c.values()].reduce((u,g)=>u+g.count,0),i=o(a),s=o(n);return{rows:Bh.map(c=>{let u=a.get(c),g=n.get(c);return{color:c,label:Sn.find(h=>h.key===c).label,pips:u?.count??0,pipShare:i?(u?.count??0)/i:0,sources:g?.count??0,sourceShare:s?(g?.count??0)/s:0,pipCards:u?.cards??[],sourceCards:g?.cards??[]}}).filter(c=>c.pips>0||c.sources>0),unknownSources:l}}var In=E(B(),1);var qe=E(z(),1);function Ha(e){return`${e} ${e===1?"carta":"cartas"}`}function Wa(e,t){return`${t?Math.round(e/t*100):0}%`}function Fh(e){return e.reduce((t,a)=>t+a.quantity,0)}var C4=8;function qh({id:e,tip:t,containerRef:a,selected:n,nameLanguage:r}){let l=(0,In.useRef)(null),[o,i]=(0,In.useState)();(0,In.useLayoutEffect)(()=>{let u=a.current,g=l.current;if(!u||!g)return;let h=u.getBoundingClientRect(),b=t.anchor.getBoundingClientRect(),v=g.offsetWidth,w=b.left-h.left+b.width/2-v/2;i({left:Math.max(4,Math.min(w,h.width-v-4)),top:b.bottom-h.top+6})},[t,a]);let{content:s}=t,d=[...s.cards].sort((u,g)=>fe(u,r).localeCompare(fe(g,r))),c=d.slice(0,C4);return(0,qe.jsxs)("div",{ref:l,id:e,role:"tooltip",className:"lmde-chart-tip",style:o?{left:o.left,top:o.top}:{visibility:"hidden"},children:[(0,qe.jsx)("div",{className:"lmde-chart-tip__title",children:s.title}),(0,qe.jsx)("div",{className:"lmde-chart-tip__summary",children:s.summary}),s.lines&&s.lines.length>1&&(0,qe.jsx)("ul",{className:"lmde-chart-tip__lines",children:s.lines.map(u=>(0,qe.jsxs)("li",{children:[(0,qe.jsx)("span",{className:"lmde-chart-tip__swatch",style:{background:u.color},"aria-hidden":"true"}),u.label,": ",u.value]},u.label))}),c.length>0&&(0,qe.jsxs)("ul",{className:"lmde-chart-tip__cards",children:[c.map(u=>(0,qe.jsxs)("li",{children:[u.quantity," ",fe(u,r)]},u.id)),d.length>c.length&&(0,qe.jsxs)("li",{className:"lmde-chart-tip__more",children:["e mais ",d.length-c.length]})]}),(0,qe.jsx)("div",{className:"lmde-chart-tip__hint",children:n?"Clique de novo para tirar o filtro":"Clique para filtrar o deck"})]})}function Qc({series:e,hidden:t,onToggle:a}){return e.length===0?null:(0,qe.jsx)("div",{className:"lmde-chart-legend",role:"group","aria-label":"Legenda: mostrar ou ocultar",children:e.map(n=>(0,qe.jsxs)("button",{type:"button",className:"lmde-chart-legend__item","aria-pressed":!t.has(n.key),title:t.has(n.key)?`Mostrar ${n.label}`:`Ocultar ${n.label}`,onClick:()=>a(n.key),children:[(0,qe.jsx)("span",{className:"lmde-chart-legend__swatch",style:{background:n.color},"aria-hidden":"true"}),n.label]},n.key))})}function Ki(e){let[t,a]=(0,In.useState)(0),n=Math.min(t,Math.max(0,e-1));return{onKeyDown:l=>{let o={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1},i;l.key in o?i=(n+o[l.key]+e)%e:l.key==="Home"?i=0:l.key==="End"&&(i=e-1),i!==void 0&&(l.preventDefault(),a(i),l.currentTarget.querySelectorAll("[data-chart-item]")[i]?.focus())},itemProps:l=>({"data-chart-item":"",tabIndex:l===n?0:-1,onFocusCapture:()=>a(l)})}}var R=E(z(),1),jl=[{id:"curve",label:"Curva"},{id:"colors",label:"Cores"},{id:"types",label:"Tipos"}],S4=[...Sn,...Hi],Ln=e=>S4.find(t=>t.key===e);function Vh({cards:e,nameLanguage:t="en",filter:a=Wt,onFilterChange:n}){let[r,l]=(0,Kt.useState)("curve"),[o,i]=(0,Kt.useState)(new Set),[s,d]=(0,Kt.useState)(),c=(0,Kt.useRef)(null),u=(0,Kt.useId)(),g=(0,Kt.useId)(),h={hidden:o,toggleSeries:w=>i(f=>{let m=new Set(f);return m.delete(w)||m.add(w),m}),show:(w,f,m)=>d(p=>p?.anchor===w&&(m||p.content.key===f.key)?p:{anchor:w,content:f}),hide:()=>d(void 0),select:w=>{n&&n({...a,chart:a.chart?.key===w.key?void 0:w})},selectedKey:a.chart?.key,tipId:s?u:void 0,shownKey:s?.content.key},b=e.some(w=>w.zone==="mainDeck"&&w.enrichment);return(0,R.jsxs)("section",{className:"lmde-charts","aria-label":"Gr\xE1ficos do Main Deck",ref:c,onKeyDown:w=>{w.key==="Escape"&&s&&d(void 0)},children:[(0,R.jsx)("div",{className:"lmde-charts__tabs",role:"tablist","aria-label":"Gr\xE1fico",onKeyDown:w=>{let f=jl.findIndex(y=>y.id===r),m=w.key==="ArrowRight"?1:w.key==="ArrowLeft"?-1:0;if(!m)return;w.preventDefault();let p=(f+m+jl.length)%jl.length;l(jl[p].id),d(void 0),w.currentTarget.querySelectorAll("[role=tab]")[p]?.focus()},children:jl.map(w=>(0,R.jsx)("button",{id:`${g}-${w.id}`,type:"button",role:"tab",className:"lmde-charts__tab","aria-selected":r===w.id,"aria-controls":`${g}-panel`,tabIndex:r===w.id?0:-1,onClick:()=>{l(w.id),d(void 0)},children:w.label},w.id))}),(0,R.jsx)("div",{className:"lmde-charts__panel",id:`${g}-panel`,role:"tabpanel","aria-labelledby":`${g}-${r}`,children:b?r==="curve"?(0,R.jsx)(L4,{cards:e,host:h}):r==="colors"?(0,R.jsx)(E4,{cards:e,host:h}):(0,R.jsx)(D4,{cards:e,host:h}):(0,R.jsx)("p",{className:"lmde-chart__empty",children:"Ainda sem cartas no Main Deck"})}),a.chart&&n&&(0,R.jsxs)("div",{className:"lmde-charts__filter",role:"status",children:[(0,R.jsxs)("span",{children:["Filtrando: ",a.chart.label," (",Ha(a.chart.cardIds.length),")"]}),(0,R.jsx)("button",{type:"button",className:"lmde-charts__filter-clear",onClick:()=>n({...a,chart:void 0}),children:"Limpar"})]}),s&&(0,R.jsx)(qh,{id:u,tip:s,containerRef:c,selected:s.content.key===a.chart?.key,nameLanguage:t})]})}function I4(e){return{key:e.key,label:e.title,cardIds:e.cards.map(t=>t.id)}}function Xc(e,t,a){let n=l=>{let o=l instanceof Element?l.closest("[data-series]")?.dataset.series:void 0;return o&&a(o)||t},r=l=>e.show(l.currentTarget,n(l.target));return{type:"button","aria-pressed":e.selectedKey===t.key,"aria-describedby":e.shownKey===t.key?e.tipId:void 0,onPointerMove:r,onPointerDown:r,onPointerLeave:l=>{l.pointerType==="mouse"&&document.activeElement!==l.currentTarget&&e.hide()},onFocus:l=>e.show(l.currentTarget,t,!0),onBlur:()=>e.hide(),onClick:l=>e.select(I4(n(l.target)))}}function Hh(e,t){return e.segments.filter(a=>!t.has(a.series))}function Jc(e,t){return Hh(e,t).reduce((a,n)=>a+n.count,0)}function Wh(e,t){return t.filter(a=>e.some(n=>n.segments.some(r=>r.series===a.key)))}function $h(e){return e.toFixed(2).replace(".",",")}function Kh(e,t,a,n,r){let l=Hh(e,t),o=Jc(e,t);return{barContent:{key:a,title:n,summary:`${Ha(o)} \xB7 ${r}`,lines:l.map(d=>({label:Ln(d.series).label,value:d.count,color:Ln(d.series).color})),cards:l.flatMap(d=>d.cards)},segmentContent:d=>{let c=l.find(u=>u.series===d);if(c)return{key:`${a}:${d}`,title:`${n} \xB7 ${Ln(c.series).label}`,summary:`${Ha(c.count)} \xB7 ${Wa(c.count,o)} de ${n.toLowerCase()}`,cards:c.cards}},segments:l,total:o}}function Zh({segments:e,total:t,vertical:a}){return(0,R.jsx)(R.Fragment,{children:e.map(n=>(0,R.jsx)("span",{"data-series":n.series,className:"lmde-chart-seg",style:{[a?"height":"width"]:`${n.count/t*100}%`,background:Ln(n.series).color}},n.series))})}function L4({cards:e,host:t}){let[a,n]=(0,Kt.useState)("color"),r=Ah(e,a),l=jh(e),o=r.map(c=>Jc(c,t.hidden)),i=Math.max(1,...o),s=o.reduce((c,u)=>c+u,0),d=Ki(r.length);return(0,R.jsxs)("div",{className:"lmde-chart",children:[l&&(0,R.jsxs)("p",{className:"lmde-chart__summary",children:["Custo m\xE9dio ",(0,R.jsx)("strong",{children:$h(l.withoutLands)})," \xB7 ",$h(l.withLands)," com terrenos"]}),(0,R.jsx)("div",{className:"lmde-chart__switch",role:"radiogroup","aria-label":"Dividir as colunas por",children:[["color","Cor"],["kind","Permanente/m\xE1gica"]].map(([c,u])=>(0,R.jsx)("button",{type:"button",role:"radio","aria-checked":a===c,onClick:()=>n(c),children:u},c))}),(0,R.jsx)("div",{className:"lmde-curve",role:"group","aria-label":"Curva de mana: cartas por custo, sem os terrenos",onKeyDown:d.onKeyDown,children:r.map((c,u)=>{let{barContent:g,segmentContent:h,segments:b,total:v}=Kh(c,t.hidden,`curve:${a}:${c.key}`,`Custo ${c.label}`,`${Wa(o[u],s)} das m\xE1gicas`),w=b.map(f=>`${Ln(f.series).label} ${f.count}`).join(", ");return(0,R.jsxs)("button",{className:"lmde-curve__col","aria-label":`Custo ${c.label}: ${Ha(v)}${w?` (${w})`:""}`,...d.itemProps(u),...Xc(t,g,h),children:[(0,R.jsxs)("span",{className:"lmde-curve__plot",children:[(0,R.jsx)("span",{className:"lmde-curve__count","aria-hidden":"true",children:v||""}),(0,R.jsx)("span",{className:"lmde-curve__stack",style:{height:`${v/i*100}%`},children:(0,R.jsx)(Zh,{segments:b,total:v,vertical:!0})})]}),(0,R.jsx)("span",{className:"lmde-curve__label","aria-hidden":"true",children:c.label})]},c.key)})}),(0,R.jsx)(Qc,{series:Wh(r,a==="color"?Sn:Hi),hidden:t.hidden,onToggle:t.toggleSeries})]})}function D4({cards:e,host:t}){let a=Oh(e),n=a.map(i=>Jc(i,t.hidden)),r=Math.max(1,...n),l=n.reduce((i,s)=>i+s,0),o=Ki(a.length);return(0,R.jsxs)("div",{className:"lmde-chart",children:[(0,R.jsx)("div",{className:"lmde-hbars",role:"group","aria-label":"Cartas por tipo",onKeyDown:o.onKeyDown,children:a.map((i,s)=>{let{barContent:d,segmentContent:c,segments:u,total:g}=Kh(i,t.hidden,`type:${i.key}`,i.label,`${Wa(n[s],l)} do deck`),h=u.map(b=>`${Ln(b.series).label} ${b.count}`).join(", ");return(0,R.jsxs)("button",{className:"lmde-hbars__row","aria-label":`${i.label}: ${Ha(g)}${h?` (${h})`:""}`,...o.itemProps(s),...Xc(t,d,c),children:[(0,R.jsx)("span",{className:"lmde-hbars__label","aria-hidden":"true",children:i.label}),(0,R.jsx)("span",{className:"lmde-hbars__track",children:(0,R.jsx)("span",{className:"lmde-hbars__stack",style:{width:`${g/r*100}%`},children:(0,R.jsx)(Zh,{segments:u,total:g,vertical:!1})})}),(0,R.jsx)("span",{className:"lmde-hbars__count","aria-hidden":"true",children:g})]},i.key)})}),(0,R.jsx)(Qc,{series:Wh(a,Sn),hidden:t.hidden,onToggle:t.toggleSeries})]})}function E4({cards:e,host:t}){let{rows:a,unknownSources:n}=Gh(e),r=Ki(a.length*2),l=a.reduce((s,d)=>s+d.pips,0),o=a.reduce((s,d)=>s+d.sources,0),i=(s,d,c,u,g,h)=>(0,R.jsxs)("button",{className:`lmde-balance__bar lmde-balance__bar--${g}`,"aria-label":h,...r.itemProps(s),...Xc(t,d,()=>{}),children:[(0,R.jsx)("span",{className:"lmde-hbars__track",children:(0,R.jsx)("span",{className:"lmde-balance__fill",style:{width:`${c*100}%`,color:u}})}),(0,R.jsxs)("span",{className:"lmde-hbars__count","aria-hidden":"true",children:[Math.round(c*100),"%"]})]});return a.length===0?(0,R.jsx)("p",{className:"lmde-chart__empty",children:"Nenhum s\xEDmbolo de mana nem fonte de mana no Main Deck"}):(0,R.jsxs)("div",{className:"lmde-chart",children:[(0,R.jsxs)("p",{className:"lmde-chart__summary lmde-balance__key",title:"Cada cor: sua parte dos s\xEDmbolos de mana nos custos e sua parte das fontes de mana do deck",children:[(0,R.jsxs)("span",{children:[(0,R.jsx)("span",{className:"lmde-balance__swatch lmde-balance__swatch--pips","aria-hidden":"true"}),"Custos"]}),(0,R.jsxs)("span",{children:[(0,R.jsx)("span",{className:"lmde-balance__swatch lmde-balance__swatch--sources","aria-hidden":"true"}),"Fontes"]})]}),(0,R.jsx)("div",{className:"lmde-balance",role:"group","aria-label":"Custo e fontes de mana por cor",onKeyDown:r.onKeyDown,children:a.map((s,d)=>{let c=Ln(s.color).color,u={key:`pips:${s.color}`,title:`Custo ${s.label.toLowerCase()}`,summary:`${s.pips} ${s.pips===1?"s\xEDmbolo":"s\xEDmbolos"} \xB7 ${Wa(s.pips,l)} dos s\xEDmbolos \xB7 ${Ha(Fh(s.pipCards))}`,cards:s.pipCards},g={key:`sources:${s.color}`,title:`Fontes de ${s.label.toLowerCase()}`,summary:`${Ha(s.sources)} \xB7 ${Wa(s.sources,o)} das fontes`,cards:s.sourceCards};return(0,R.jsxs)("div",{className:"lmde-balance__row",children:[(0,R.jsxs)("span",{className:"lmde-balance__color",title:s.label,children:[(0,R.jsx)(pa,{symbols:[s.color]}),(0,R.jsx)("span",{className:"lmde-balance__name",children:s.label})]}),(0,R.jsxs)("span",{className:"lmde-balance__bars",children:[i(d*2,u,s.pipShare,c,"pips",`${s.label}: ${Wa(s.pips,l)} dos s\xEDmbolos de mana (${s.pips})`),i(d*2+1,g,s.sourceShare,c,"sources",`${s.label}: ${Wa(s.sources,o)} das fontes de mana (${s.sources})`)]})]},s.color)})}),n>0&&(0,R.jsxs)("p",{className:"lmde-chart__note",children:[n," ",n===1?"terreno ainda sem dados de mana":"terrenos ainda sem dados de mana"]})]})}var Ka=E(z(),1);function Yh({cards:e,zoneError:t,illegalCardIds:a,isDeckOverBudget:n,viewMode:r,groupingAxis:l,sortAxis:o,sortNameLanguage:i,nameLanguage:s,filter:d=Wt,onFilterChange:c,collapsedZones:u,onToggleCollapse:g,hasCommander:h=!1,onQuantityChange:b,onRemoveCard:v,onPriceChange:w,onCardContextMenu:f,onCardTap:m}){let[p,y]=(0,Bl.useState)(),[_,k]=(0,Bl.useState)();(0,Bl.useEffect)(()=>{if(_===void 0)return;let T=K=>{K.composedPath().some(gt=>gt instanceof Element&&(gt.classList.contains("lmde-tile--pinned")||gt.getAttribute("role")==="menu"))||k(void 0)},q=K=>{K.key==="Escape"&&k(void 0)};return document.addEventListener("pointerdown",T,!0),document.addEventListener("keydown",q),()=>{document.removeEventListener("pointerdown",T,!0),document.removeEventListener("keydown",q)}},[_]);let C=jc(e),S=jc(e.filter(T=>$i(T,d))),L=e.find(T=>T.id===p)??C.comandante[0]??C.comandanteParceiro[0]??C.mainDeck[0],D=T=>t?.zone===T?t.message:void 0;function N(T,q){return(0,Ka.jsx)(Rh,{zone:T,cards:S[T],error:D(T),illegalCardIds:a,isDeckOverBudget:n,viewMode:r,groupingAxis:l,sortAxis:o,sortNameLanguage:i,nameLanguage:s,onQuantityChange:b,onRemoveCard:v,onPriceChange:w,onCardContextMenu:f,onCardTap:m,onCardHover:K=>y(K.id),pinnedCardId:r==="stacks"?_:void 0,onCardPin:K=>{k(K.id),y(K.id)},collapsed:u.has(T),onToggleCollapse:()=>g(T),...q})}return(0,Ka.jsxs)("div",{className:"lmde-tab__main-row",children:[(0,Ka.jsxs)("aside",{className:"lmde-tab__side",children:[(0,Ka.jsx)(Th,{card:L,nameLanguage:s}),(0,Ka.jsx)(Vh,{cards:e,nameLanguage:s,filter:d,onFilterChange:c})]}),(0,Ka.jsxs)("div",{className:"lmde-tab__deck-list",children:[N("mainDeck",{leadGroups:[{zone:"comandante",cards:S.comandante,error:D("comandante"),showWhenEmpty:h&&!qi(d)},{zone:"comandanteParceiro",cards:S.comandanteParceiro,error:D("comandanteParceiro")}]}),N("sideboard",{}),N("maybeboard",{})]})]})}var ey=E(B(),1);var Qh=E(B(),1);var Zt=E(B(),1);function Za(e){let[t,a]=(0,Zt.useState)(!1),n=(0,Zt.useRef)(null),r=(0,Zt.useRef)(null),l=(0,Zt.useId)(),o=(0,Zt.useRef)(e);o.current=e,(0,Zt.useEffect)(()=>{if(!t)return;o.current?.();function s(d){let c=n.current;c&&d.composedPath().includes(c)||a(!1)}return window.addEventListener("pointerdown",s,!0),()=>window.removeEventListener("pointerdown",s,!0)},[t]);function i(s){s.key==="Escape"&&(s.preventDefault(),a(!1),r.current?.focus())}return{open:t,setOpen:a,rootRef:n,buttonRef:r,panelId:l,onKeyDown:i}}var A=E(z(),1),M4=[{color:"W",label:"Branco"},{color:"U",label:"Azul"},{color:"B",label:"Preto"},{color:"R",label:"Vermelho"},{color:"G",label:"Verde"},{color:"C",label:"Incolor"}],N4=Array.from({length:fa+1},(e,t)=>t);function P4(){return(0,A.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:(0,A.jsx)("path",{d:"M1 2h12L8.5 7.5V12l-3 1.2V7.5z",fill:"currentColor"})})}function eu(e,t){return e.includes(t)?e.filter(a=>a!==t):[...e,t]}function Xh({filter:e,onFilterChange:t}){let a=(0,Qh.useRef)(null),{open:n,setOpen:r,rootRef:l,buttonRef:o,panelId:i,onKeyDown:s}=Za(()=>a.current?.focus()),d=Yc(e),c=u=>t({...e,...u});return(0,A.jsxs)("div",{className:"lmde-filter",ref:l,onKeyDown:n?s:void 0,children:[(0,A.jsxs)("button",{ref:o,type:"button",className:`lmde-filter__button${d>0?" lmde-filter__button--active":""}`,"aria-expanded":n,"aria-controls":n?i:void 0,"aria-label":d>0?`Filtros (${d} em uso)`:"Filtros",onClick:()=>r(u=>!u),children:[(0,A.jsx)(P4,{}),"Filtros",d>0&&(0,A.jsx)("span",{className:"lmde-filter__count","aria-hidden":"true",children:d})]}),n&&(0,A.jsxs)("div",{className:"lmde-filter__panel",id:i,role:"dialog","aria-label":"Filtrar cartas do deck",children:[e.chart&&(0,A.jsxs)("div",{className:"lmde-filter__section",children:[(0,A.jsx)("span",{className:"lmde-filter__heading",children:"Gr\xE1fico"}),(0,A.jsxs)("div",{className:"lmde-filter__chart",children:[(0,A.jsxs)("span",{children:[e.chart.label," (",e.chart.cardIds.length," ",e.chart.cardIds.length===1?"carta":"cartas",")"]}),(0,A.jsx)("button",{type:"button",className:"lmde-filter__chart-clear","aria-label":`Remover o filtro do gr\xE1fico: ${e.chart.label}`,onClick:()=>c({chart:void 0}),children:"\u2715"})]})]}),(0,A.jsxs)("label",{className:"lmde-filter__section",children:[(0,A.jsx)("span",{className:"lmde-filter__heading",children:"Nome"}),(0,A.jsx)("input",{ref:a,type:"search",className:"lmde-filter__text",placeholder:"Parte do nome, em ingl\xEAs ou portugu\xEAs","aria-label":"Filtrar cartas do deck por nome",value:e.name,onChange:u=>c({name:u.target.value})})]}),(0,A.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,A.jsx)("legend",{className:"lmde-filter__heading",children:"Cor"}),(0,A.jsx)("div",{className:"lmde-filter__chips",children:M4.map(({color:u,label:g})=>(0,A.jsx)("button",{type:"button",className:"lmde-filter__chip lmde-filter__chip--mana","aria-pressed":e.colors.includes(u),"aria-label":g,title:g,onClick:()=>c({colors:eu(e.colors,u)}),children:(0,A.jsx)(pa,{symbols:[u]})},u))})]}),(0,A.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,A.jsx)("legend",{className:"lmde-filter__heading",children:"Custo de mana"}),(0,A.jsx)("div",{className:"lmde-filter__chips",children:N4.map(u=>(0,A.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.cmc.includes(u),"aria-label":u===fa?`Custo ${u} ou mais`:`Custo ${u}`,onClick:()=>c({cmc:eu(e.cmc,u)}),children:u===fa?`${u}+`:u},u))})]}),(0,A.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,A.jsx)("legend",{className:"lmde-filter__heading",children:"Tipo"}),(0,A.jsx)("div",{className:"lmde-filter__chips",children:vr.map(u=>(0,A.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.types.includes(u),onClick:()=>c({types:eu(e.types,u)}),children:Ei[u]},u))})]}),(0,A.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,A.jsx)("legend",{className:"lmde-filter__heading",children:"Valor (R$)"}),(0,A.jsxs)("div",{className:"lmde-filter__range",children:[(0,A.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xEDn.","aria-label":"Valor m\xEDnimo, em reais",value:e.priceMin,onChange:u=>c({priceMin:u.target.value})}),(0,A.jsx)("span",{"aria-hidden":"true",children:"at\xE9"}),(0,A.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xE1x.","aria-label":"Valor m\xE1ximo, em reais",value:e.priceMax,onChange:u=>c({priceMax:u.target.value})})]})]}),(0,A.jsx)("div",{className:"lmde-filter__footer",children:(0,A.jsx)("button",{type:"button",className:"lmde-filter__clear",disabled:d===0,onClick:()=>t(Wt),children:"Limpar filtros"})})]})]})}var Gl=E(B(),1);var me=E(z(),1);function Jh(e,t,a,{horizontal:n}){let r=n?["ArrowRight","ArrowDown"]:["ArrowDown"],l=n?["ArrowLeft","ArrowUp"]:["ArrowUp"];if(r.includes(e))return(t+1)%a;if(l.includes(e))return(t-1+a)%a;if(e==="Home")return 0;if(e==="End")return a-1}function tu(e){let t=(0,Gl.useRef)([]);function a(n,r){let l=Jh(n.key,r,e.choices.length,{horizontal:!0});l!==void 0&&(n.preventDefault(),e.onChange(e.choices[l].value),t.current[l]?.focus())}return(0,me.jsx)("div",{role:"radiogroup","aria-label":e.label,className:`lmde-segmented${e.className?` ${e.className}`:""}`,children:e.choices.map((n,r)=>{let l=n.value===e.value;return(0,me.jsxs)("button",{ref:o=>{t.current[r]=o,l&&e.checkedRef&&(e.checkedRef.current=o)},type:"button",role:"radio","aria-checked":l,"aria-label":e.showText?void 0:n.label,title:e.showText?void 0:n.label,tabIndex:e.ghost?-1:l?0:-1,disabled:e.ghost,className:"lmde-segmented__option",onClick:()=>e.onChange(n.value),onKeyDown:o=>a(o,r),children:[n.icon,e.showText&&(0,me.jsx)("span",{className:"lmde-segmented__text",children:n.label})]},n.value)})})}function Zi(e){let t=(0,Gl.useId)();function a(n){let r=[...n.currentTarget.querySelectorAll('[role="option"]')??[]],l=r.indexOf(n.target);if(l<0)return;let o=Jh(n.key,l,r.length,{horizontal:!1});o!==void 0&&(n.preventDefault(),r[o]?.focus())}return(0,me.jsxs)(me.Fragment,{children:[e.note&&(0,me.jsx)("p",{id:t,className:"lmde-choice__note",children:e.note}),(0,me.jsx)("div",{ref:e.listRef,role:"listbox","aria-label":e.label,"aria-describedby":e.note?t:void 0,className:"lmde-choice__list",onKeyDown:a,children:e.choices.map(n=>{let r=n.value===e.value;return(0,me.jsxs)("button",{type:"button",role:"option","aria-selected":r,tabIndex:r?0:-1,className:"lmde-choice__option",onClick:()=>e.onPick(n.value),children:[(0,me.jsx)("span",{className:"lmde-choice__check","aria-hidden":"true",children:r?"\u2713":""}),n.icon,n.label]},n.value)})})]})}function R4(e){e?.querySelector('[role="option"][aria-selected="true"]')?.focus()}function T4(){return(0,me.jsx)("svg",{className:"lmde-choice__chevron",width:"10",height:"10",viewBox:"0 0 10 10","aria-hidden":"true",children:(0,me.jsx)("path",{d:"M2 3.5l3 3 3-3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}function au(e){let t=(0,Gl.useRef)(null),{open:a,setOpen:n,rootRef:r,buttonRef:l,panelId:o,onKeyDown:i}=Za(()=>R4(t.current)),s=e.valueText??e.choices.find(d=>d.value===e.value)?.label??"";return(0,me.jsxs)("div",{className:`lmde-filter lmde-choice${e.className?` ${e.className}`:""}`,ref:r,onKeyDown:a?i:void 0,onBlur:d=>{a&&!d.currentTarget.contains(d.relatedTarget)&&n(!1)},children:[(0,me.jsxs)("button",{ref:l,type:"button",className:"lmde-filter__button lmde-choice__button","aria-haspopup":"listbox","aria-expanded":e.ghost?void 0:a,"aria-controls":a?o:void 0,tabIndex:e.ghost?-1:void 0,disabled:e.ghost,onClick:()=>n(d=>!d),onKeyDown:d=>{!a&&(d.key==="ArrowDown"||d.key==="ArrowUp")&&(d.preventDefault(),n(!0))},children:[e.icon,(0,me.jsx)("span",{className:"lmde-choice__name",children:e.label}),(0,me.jsx)("span",{className:"lmde-choice__value",children:s}),(0,me.jsx)(T4,{})]}),a&&(0,me.jsx)("div",{className:"lmde-filter__panel lmde-choice__panel",id:o,children:(0,me.jsx)(Zi,{label:e.label,choices:e.choices,value:e.value,note:e.note,listRef:t,onPick:d=>{n(!1),l.current?.focus(),e.onPick(d)}})})]})}var P=E(z(),1),z4={type:"Tipo",color:"Cor",cmc:"Custo de Mana"},U4={cmc:"Custo de Mana",name:"Nome",color:"Cor",price:"Valor (R$)"},ty=[{value:"list",label:"Texto",icon:(0,P.jsx)(Yi,{mode:"list"})},{value:"stacks",label:"Pilhas",icon:(0,P.jsx)(Yi,{mode:"stacks"})},{value:"visual",label:"Grade",icon:(0,P.jsx)(Yi,{mode:"visual"})},{value:"compact",label:"Grade Compacta",icon:(0,P.jsx)(Yi,{mode:"compact"})}],ay=e=>Object.entries(e).map(([t,a])=>({value:t,label:a})),ny=ay(z4),ry=ay(U4),A4="Ordem manual",ly="Voc\xEA reordenou cartas \xE0 m\xE3o. Escolha uma ordena\xE7\xE3o, a atual inclusive, para reordenar.";function Yi({mode:e}){let t={width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",stroke:"currentColor",strokeWidth:1.5};switch(e){case"list":return(0,P.jsx)("svg",{...t,strokeLinecap:"round",children:(0,P.jsx)("path",{d:"M2 3.5h12M2 8h12M2 12.5h12"})});case"stacks":return(0,P.jsxs)("svg",{...t,strokeLinejoin:"round",children:[(0,P.jsx)("rect",{x:"1.75",y:"1.75",width:"5.5",height:"12.5",rx:"1"}),(0,P.jsx)("rect",{x:"8.75",y:"1.75",width:"5.5",height:"12.5",rx:"1"}),(0,P.jsx)("path",{d:"M1.75 5h5.5M1.75 8.25h5.5M8.75 5h5.5"})]});case"visual":return(0,P.jsxs)("svg",{...t,strokeLinejoin:"round",children:[(0,P.jsx)("rect",{x:"1.75",y:"1.75",width:"5",height:"5",rx:"1"}),(0,P.jsx)("rect",{x:"9.25",y:"1.75",width:"5",height:"5",rx:"1"}),(0,P.jsx)("rect",{x:"1.75",y:"9.25",width:"5",height:"5",rx:"1"}),(0,P.jsx)("rect",{x:"9.25",y:"9.25",width:"5",height:"5",rx:"1"})]});case"compact":return(0,P.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",fill:"currentColor",children:[1.5,6.5,11.5].flatMap(a=>[1.5,6.5,11.5].map(n=>(0,P.jsx)("rect",{x:n,y:a,width:"3",height:"3",rx:"0.5"},`${n}-${a}`)))})}}function O4(){return(0,P.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round",children:[(0,P.jsx)("rect",{x:"1.75",y:"1.75",width:"10.5",height:"4",rx:"1"}),(0,P.jsx)("rect",{x:"1.75",y:"8.25",width:"10.5",height:"4",rx:"1"})]})}function j4(){return(0,P.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:(0,P.jsx)("path",{d:"M4 12V2M1.75 4.25L4 2l2.25 2.25M10 2v10M7.75 9.75L10 12l2.25-2.25"})})}function B4(e){let t=(i,s)=>e.ghost?(0,P.jsx)("span",{className:"lmde-skeleton lmde-skeleton__ghost",children:s},i):s,a=e.ghost?"lmde-toolbar__view":void 0,n=e.ghost?void 0:"lmde-toolbar__view",r=(0,P.jsxs)("div",{className:"lmde-toolbar__view lmde-view-field",children:[t("label",(0,P.jsx)("span",{className:"lmde-view-field__label","aria-hidden":"true",children:"Visualiza\xE7\xE3o"})),t("control",(0,P.jsx)(tu,{label:"Visualiza\xE7\xE3o",choices:ty,value:e.viewMode,onChange:e.onViewModeChange,ghost:e.ghost}))]}),l=(0,P.jsx)(au,{className:n,label:"Agrupar por",icon:(0,P.jsx)(O4,{}),choices:ny,value:e.groupingAxis,onPick:i=>{i!==e.groupingAxis&&e.onGroupingAxisChange(i)},ghost:e.ghost}),o=(0,P.jsx)(au,{className:n,label:"Ordenar por",icon:(0,P.jsx)(j4,{}),choices:ry,value:e.sortAxis,valueText:e.customOrder?A4:void 0,note:e.customOrder?ly:void 0,onPick:i=>{(i!==e.sortAxis||e.customOrder)&&e.onSortAxisChange(i)},ghost:e.ghost});return(0,P.jsxs)(P.Fragment,{children:[r,e.ghost?(0,P.jsx)("span",{className:a,children:t("grouping",l)}):l,e.ghost?(0,P.jsx)("span",{className:a,children:t("sort",o)}):o]})}function G4(){return(0,P.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:[(0,P.jsx)("path",{d:"M1 3h6M11 3h2M1 7h2M7 7h6M1 11h6M11 11h2",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",fill:"none"}),(0,P.jsx)("circle",{cx:"9",cy:"3",r:"1.75",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),(0,P.jsx)("circle",{cx:"5",cy:"7",r:"1.75",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),(0,P.jsx)("circle",{cx:"9",cy:"11",r:"1.75",fill:"none",stroke:"currentColor",strokeWidth:"1.5"})]})}function F4(e){let t=(0,ey.useRef)(null),{open:a,setOpen:n,rootRef:r,buttonRef:l,panelId:o,onKeyDown:i}=Za(()=>t.current?.focus());return(0,P.jsxs)("div",{className:"lmde-filter lmde-view-menu",ref:r,onKeyDown:a?i:void 0,children:[(0,P.jsxs)("button",{ref:l,type:"button",className:"lmde-filter__button","aria-expanded":a,"aria-controls":a?o:void 0,onClick:()=>n(s=>!s),children:[(0,P.jsx)(G4,{}),"Exibi\xE7\xE3o"]}),a&&(0,P.jsxs)("div",{className:"lmde-filter__panel lmde-view-menu__panel",id:o,role:"dialog","aria-label":"Visualiza\xE7\xE3o, agrupamento e ordena\xE7\xE3o",children:[(0,P.jsxs)("div",{className:"lmde-filter__section",children:[(0,P.jsx)("span",{className:"lmde-filter__heading","aria-hidden":"true",children:"Visualiza\xE7\xE3o"}),(0,P.jsx)(tu,{label:"Visualiza\xE7\xE3o",choices:ty,value:e.viewMode,onChange:e.onViewModeChange,showText:!0,checkedRef:t})]}),(0,P.jsxs)("div",{className:"lmde-filter__section",children:[(0,P.jsx)("span",{className:"lmde-filter__heading","aria-hidden":"true",children:"Agrupar por"}),(0,P.jsx)(Zi,{label:"Agrupar por",choices:ny,value:e.groupingAxis,onPick:s=>{s!==e.groupingAxis&&e.onGroupingAxisChange(s)}})]}),(0,P.jsxs)("div",{className:"lmde-filter__section",children:[(0,P.jsx)("span",{className:"lmde-filter__heading","aria-hidden":"true",children:"Ordenar por"}),(0,P.jsx)(Zi,{label:"Ordenar por",choices:ry,value:e.sortAxis,note:e.customOrder?ly:void 0,onPick:s=>{(s!==e.sortAxis||e.customOrder)&&e.onSortAxisChange(s)}})]})]})]})}function oy(e){return(0,P.jsxs)("div",{className:"lmde-toolbar",children:[(0,P.jsx)(Xh,{filter:e.filter,onFilterChange:e.onFilterChange}),(0,P.jsx)(F4,{...e}),(0,P.jsx)(B4,{...e}),e.search&&(0,P.jsx)("div",{className:"lmde-toolbar__end",children:e.search})]})}var dy=["cards","quantities","budget","zones"],iy=60,sy=15,q4=4,$4=new Set(["29"]),V4=new Set(["6","25","36"]),H4=new Map([["Relentless Rats","any"],["Shadowborn Apostle","any"],["Rat Colony","any"],["Persistent Petitioners","any"],["Dragon's Approach","any"],["Slime Against Humanity","any"],["Hare Apparent","any"],["Templar Knight","any"],["Tempest Hawk","any"],["Cid, Timeless Artificer","any"],["Seven Dwarves",7],["Nazg\xFBl",9]]),W4=["W","U","B","R","G"];function nu(e){return`R$${e.toFixed(2).replace(".",",")}`}function Fl(e){return`${e} ${e===1?"carta":"cartas"}`}function K4(e,t){switch(e){case"banned":return`banida em ${t.label}`;case"not-legal":return`n\xE3o \xE9 legal em ${t.label}`;case"banned-as-commander":return"banida como comandante";case"banned-as-companion":return"banida como companheira"}}function Z4(e,t){let a=e.enrichment?.deckCopies??H4.get(e.name.trim());return a==="any"?1/0:a!==void 0?a:t.legality.kind==="scryfall"&&e.enrichment?.legalities?.[t.legality.key]==="restricted"||t.singleton?1:q4}function Y4(e){return e.singleton||e.legality.kind==="scryfall"}function Q4(e,t){let a=e.enrichment;if(!a)return;let n=a.typeLine,r=t.ligamagicId??"";return $4.has(r)?e.zone==="comandante"?/\bPlaneswalker\b/.test(n):void 0:e.zone==="comandanteParceiro"&&/\bBackground\b/.test(n)||V4.has(r)&&/\bLegendary\b/.test(n)&&/\bPlaneswalker\b/.test(n)?!0:a.canBeCommander!==void 0?a.canBeCommander:/\bLegendary\b/.test(n)&&/\bCreature\b/.test(n)?!0:/\bLegendary\b/.test(n)?void 0:!1}function X4(e){let t=W4.filter(a=>e.has(a));return t.length?t.join(""):"incolor"}function cy(e,t,a){let n=[],r=[],{legality:l,budget:o,cardCount:i}=a,s=t.cardCountCap!==void 0;for(let u of e){if(!l.illegalCardIds.has(u.id))continue;let g=l.reasons?.get(u.id)??"not-legal";n.push({category:"cards",cardId:u.id,text:K4(g,t)})}if(Y4(t)){let u=s?h=>h.zone!=="sideboard"&&h.zone!=="maybeboard":h=>h.zone==="mainDeck"||h.zone==="sideboard",g=new Map;for(let h of e){if(!u(h)||Vt(h.name))continue;let b=h.name.trim().toLowerCase(),v=g.get(b);v?v.copies+=h.quantity:g.set(b,{first:h,copies:h.quantity})}for(let{first:h,copies:b}of g.values()){let v=Z4(h,t);b>v&&n.push({category:"quantities",cardId:h.id,text:`${b} c\xF3pias: o limite \xE9 ${v}`})}}if(i){let u=e.filter(b=>b.zone==="comandante").length,g=i.total+u,h=i.cap+1;if(g!==h){let b=Math.abs(h-g),v=g<h?`faltam ${Fl(b)}`:`${Fl(b)} a mais`;n.push({category:"quantities",text:`O deck tem ${g} de ${h} cartas, comandante inclu\xEDdo: ${v}`})}}else if(t.legality.kind==="scryfall"&&!t.singleton){let u=b=>e.filter(v=>v.zone===b).reduce((v,w)=>v+w.quantity,0),g=u("mainDeck"),h=u("sideboard");g<iy&&n.push({category:"quantities",text:`Main Deck tem ${Fl(g)}: o m\xEDnimo \xE9 ${iy}`}),h>sy&&n.push({category:"quantities",text:`Sideboard tem ${Fl(h)}: o m\xE1ximo \xE9 ${sy}`})}if(o?.isOverCap&&n.push({category:"budget",text:`Valor de ${nu(o.total)}, ${nu(o.overAmount)} acima do limite de ${nu(o.cap)}`}),s){let u=e.filter(g=>Va(g.zone));u.some(g=>g.zone==="comandante")||n.push({category:"zones",text:"Sem comandante: coloque um na zona Comandante"});for(let g of u)Q4(g,t)===!1&&n.push({category:"zones",cardId:g.id,text:"n\xE3o pode ser comandante"});if(u.length>0&&u.every(g=>g.enrichment)){let g=new Set(u.flatMap(h=>h.enrichment.colorIdentity));for(let h of e)h.zone!=="mainDeck"||!h.enrichment||h.enrichment.colorIdentity.some(b=>!g.has(b))&&n.push({category:"zones",cardId:h.id,text:`fora da identidade de cor do comandante (${X4(g)})`})}}l.status==="unchecked"?r.push(`A legalidade das cartas n\xE3o \xE9 verificada em ${t.label}: n\xE3o h\xE1 dados deste formato.`):l.status==="unknown"&&r.push("Algumas cartas n\xE3o puderam ser verificadas: o Scryfall n\xE3o respondeu por elas.");let d=o?.cardsMissingPrice.length??0;return d>0&&r.push(`${Fl(d)} sem pre\xE7o: o valor do deck pode estar abaixo do real.`),{state:n.length>0?"invalid":l.status==="ok"?"valid":"unverified",problems:n,notices:r}}var Yt=E(B(),1);var Qi=E(B(),1),J4=96,ew=.5,tw=80,ru=6,aw=180;function nw(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function uy({sheet:e,scroller:t,backdrop:a},n){let r=(0,Qi.useRef)(n);r.current=n,(0,Qi.useEffect)(()=>{let l=e.current;if(!l)return;let o=!1,i=!1,s=0,d=0,c=0,u=0,g=0,h;function b(m){l.style.transform=m>0?`translateY(${m}px)`:"";let p=m>0?Math.max(0,1-m/Math.max(l.offsetHeight,1)):1;a.current?.style.setProperty("--lmde-sheet-shade",String(p))}function v(m){let p=m.touches[0];if(m.touches.length!==1||!p){o=!1;return}let y=t.current;o=!(y!==null&&m.target instanceof Node&&y.contains(m.target))||y.scrollTop<=0,i=!1,s=p.clientX,d=c=p.clientY,u=m.timeStamp,g=0}function w(m){let p=m.touches[0];if(!o||!p)return;let y=p.clientY-d;if(!i){let k=p.clientX-s;if(Math.abs(k)>ru&&Math.abs(k)>Math.abs(y)){o=!1;return}if(y<-ru){o=!1;return}if(y<=ru)return;i=!0,l.classList.add("lmde-sheet--pulling")}m.cancelable&&m.preventDefault();let _=m.timeStamp-u;_>0&&(g=(p.clientY-c)/_),c=p.clientY,u=m.timeStamp,b(Math.max(0,y))}function f(m){let p=i;if(o=!1,i=!1,!p)return;l.classList.remove("lmde-sheet--pulling");let y=c-d,_=g>ew&&m.timeStamp-u<=tw;if(m.type==="touchend"&&(y>J4||_)){if(nw()){r.current();return}l.style.transform="translateY(100%)",a.current?.style.setProperty("--lmde-sheet-shade","0"),h=setTimeout(()=>r.current(),aw)}else b(0)}return l.addEventListener("touchstart",v,{passive:!0}),l.addEventListener("touchmove",w,{passive:!1}),l.addEventListener("touchend",f),l.addEventListener("touchcancel",f),()=>{clearTimeout(h),l.removeEventListener("touchstart",v),l.removeEventListener("touchmove",w),l.removeEventListener("touchend",f),l.removeEventListener("touchcancel",f)}},[e,t,a])}var Je=E(z(),1),rw="button:not(:disabled), [href], input, select, textarea, [tabindex]:not([tabindex='-1'])";function my({title:e,subtitle:t,className:a,onClose:n,children:r}){let l=(0,Yt.useRef)(null),o=(0,Yt.useRef)(null),i=(0,Yt.useRef)(null),s=(0,Yt.useRef)(null),d=(0,Yt.useRef)(null),c=(0,Yt.useId)();uy({sheet:o,scroller:i,backdrop:s},n),(0,Yt.useEffect)(()=>{let g=document.activeElement instanceof HTMLElement?document.activeElement:void 0,h=l.current;return h&&typeof h.showModal=="function"?h.open||h.showModal():h?.setAttribute("open",""),d.current?.focus(),()=>g?.focus()},[]);function u(g){if(g.key==="Escape"){g.preventDefault(),n();return}if(g.key!=="Tab")return;let h=Array.from(o.current?.querySelectorAll(rw)??[]),b=h[0],v=h[h.length-1],w=g.currentTarget.getRootNode().activeElement;g.shiftKey&&w===b?(g.preventDefault(),v?.focus()):!g.shiftKey&&w===v&&(g.preventDefault(),b?.focus())}return(0,Je.jsx)("dialog",{ref:l,className:"lmde-sheet-layer","aria-labelledby":c,onCancel:g=>{g.preventDefault(),n()},children:(0,Je.jsx)("div",{ref:s,className:"lmde-sheet-backdrop",onClick:g=>{g.target===g.currentTarget&&n()},onContextMenu:g=>g.preventDefault(),children:(0,Je.jsxs)("div",{ref:o,className:`lmde-sheet${a?` ${a}`:""}`,onKeyDown:u,children:[(0,Je.jsx)("div",{className:"lmde-sheet__handle","aria-hidden":"true"}),(0,Je.jsxs)("div",{className:"lmde-sheet__header",children:[(0,Je.jsxs)("div",{className:"lmde-sheet__heading",children:[(0,Je.jsx)("h2",{id:c,className:"lmde-sheet__title",children:e}),t&&(0,Je.jsx)("p",{className:"lmde-sheet__subtitle",children:t})]}),(0,Je.jsx)("button",{ref:d,type:"button",className:"lmde-sheet__close","aria-label":"Fechar",title:"Fechar",onClick:n,children:(0,Je.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",focusable:"false",children:(0,Je.jsx)("path",{d:"M3.5 3.5l9 9M12.5 3.5l-9 9",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",fill:"none"})})})]}),(0,Je.jsx)("div",{ref:i,className:"lmde-sheet__body",children:r})]})})})}var Xi=E(B(),1),lw="(max-width: 900px)",gy="(max-width: 640px)";function ow(e){return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia(e).matches}function Ji(e=lw){let[t,a]=(0,Xi.useState)(()=>ow(e));return(0,Xi.useEffect)(()=>{if(typeof window.matchMedia!="function")return;let n=window.matchMedia(e),r=()=>a(n.matches);return r(),n.addEventListener("change",r),()=>n.removeEventListener("change",r)},[e]),t}var U=E(z(),1),iw={cards:"Cartas inv\xE1lidas",quantities:"Quantidades",budget:"Or\xE7amento",zones:"Comandante e zonas"};function sw(e){return`${e} ${e===1?"problema":"problemas"}`}function dw(e,t){let a=e.problems.length;switch(e.state){case"valid":return{words:"V\xE1lido",full:`Deck v\xE1lido em ${t.label}`};case"invalid":return{count:String(a),words:a===1?"problema":"problemas",full:`${sw(a)} em ${t.label}`};case"unverified":return{words:"N\xE3o verificado",full:"Nenhum problema encontrado, mas a legalidade das cartas n\xE3o foi verificada"}}}function cw({state:e}){let t={className:"lmde-validation__icon",width:14,height:14,viewBox:"0 0 14 14","aria-hidden":!0,fill:"none"};return e==="valid"?(0,U.jsxs)("svg",{...t,children:[(0,U.jsx)("circle",{cx:"7",cy:"7",r:"6.25",fill:"currentColor"}),(0,U.jsx)("path",{d:"M4 7.2l2 2 4-4.4",stroke:"#ffffff",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}):e==="invalid"?(0,U.jsxs)("svg",{...t,children:[(0,U.jsx)("path",{d:"M7 1.2L13.2 12.3H0.8Z",fill:"currentColor",stroke:"currentColor",strokeWidth:"1",strokeLinejoin:"round"}),(0,U.jsx)("path",{d:"M7 5.2v3.3",stroke:"#ffffff",strokeWidth:"1.6",strokeLinecap:"round"}),(0,U.jsx)("circle",{cx:"7",cy:"10.4",r:"0.9",fill:"#ffffff"})]}):(0,U.jsxs)("svg",{...t,children:[(0,U.jsx)("circle",{cx:"7",cy:"7",r:"5.75",stroke:"currentColor",strokeWidth:"1.5"}),(0,U.jsx)("path",{d:"M4.5 7h5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}function uw({problem:e,card:t,nameLanguage:a,onShowCard:n}){if(!t)return(0,U.jsx)("li",{className:"lmde-validation__item",children:e.text});let r=fe(t,a);return(0,U.jsxs)("li",{className:"lmde-validation__item",children:[n?(0,U.jsx)("button",{type:"button",className:"lmde-validation__card",title:"Mostrar no deck",onClick:()=>n(t.id),children:r}):(0,U.jsx)("span",{className:"lmde-validation__card",children:r}),(0,U.jsxs)("span",{className:"lmde-validation__why",children:[": ",e.text]})]})}function mw({check:e,format:t,cards:a,nameLanguage:n,onShowCard:r,full:l}){let o=new Map(a.map(s=>[s.id,s])),i=dy.map(s=>{let d=e.problems.filter(c=>c.category===s);return d.length===0?null:(0,U.jsxs)("section",{className:"lmde-validation__section",children:[(0,U.jsxs)("h3",{className:"lmde-validation__heading",children:[iw[s]," ",(0,U.jsxs)("span",{className:"lmde-validation__count",children:["(",d.length,")"]})]}),(0,U.jsx)("ul",{className:"lmde-validation__list",children:d.map((c,u)=>(0,U.jsx)(uw,{problem:c,card:c.cardId?o.get(c.cardId):void 0,nameLanguage:n,onShowCard:r},`${c.cardId??"deck"}-${u}`))})]},s)});return(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)("p",{className:`lmde-validation__verdict lmde-validation__verdict--${e.state}`,children:l}),i,e.notices.length>0&&(0,U.jsxs)("section",{className:"lmde-validation__section",children:[(0,U.jsx)("h3",{className:"lmde-validation__heading",children:"Avisos"}),(0,U.jsx)("ul",{className:"lmde-validation__list lmde-validation__list--notices",children:e.notices.map(s=>(0,U.jsx)("li",{className:"lmde-validation__item",children:s},s))})]}),(0,U.jsxs)("p",{className:"lmde-validation__format",children:["Formato: ",t.label]}),t.legality.kind==="duel500-banlist"&&(0,U.jsxs)("p",{className:"lmde-validation__format",children:["Lista de banidos do Duel atualizada em ",fh]})]})}function py({check:e,legality:t,format:a,cards:n,nameLanguage:r,onShowCard:l}){let o=Za(()=>{let b=o.rootRef.current?.querySelector(".lmde-validation__panel");(b?.querySelector("button")??b)?.focus()}),i=Ji(),{count:s,words:d,full:c}=dw(e,a),u=()=>{o.setOpen(!1)},h=(0,U.jsx)(mw,{check:e,format:a,cards:n,nameLanguage:r,onShowCard:l?b=>{o.setOpen(!1),l(b)}:void 0,full:c});return(0,U.jsxs)("div",{className:"lmde-validation","data-legality":t.status,ref:o.rootRef,onKeyDown:o.open&&!i?o.onKeyDown:void 0,children:[(0,U.jsxs)("button",{ref:o.buttonRef,type:"button",className:`lmde-validation__button lmde-validation--${e.state}`,"aria-haspopup":"dialog","aria-expanded":o.open,"aria-controls":o.open&&!i?o.panelId:void 0,"aria-label":`Valida\xE7\xE3o: ${c}`,title:c,onClick:()=>o.setOpen(b=>!b),children:[(0,U.jsx)(cw,{state:e.state}),(0,U.jsxs)("span",{className:"lmde-validation__short",children:[s&&(0,U.jsx)("span",{className:"lmde-validation__number",children:s}),(0,U.jsx)("span",{className:"lmde-validation__words",children:s?` ${d}`:d})]})]}),o.open&&(i?(0,U.jsx)(my,{title:"Valida\xE7\xE3o do deck",className:"lmde-validation__sheet",onClose:u,children:h}):(0,U.jsx)("div",{className:"lmde-validation__panel",id:o.panelId,role:"dialog","aria-label":"Valida\xE7\xE3o do deck",tabIndex:-1,children:h}))]})}var Dn=E(B(),1);var gw=1600;function fy({rootRef:e,cards:t,filter:a,setFilter:n,expandZoneOf:r}){let[l,o]=(0,Dn.useState)(),i=(0,Dn.useRef)(new Map);return(0,Dn.useEffect)(()=>{if(!l)return;o(void 0);let s=[...e.current?.querySelectorAll("[data-card-id]")??[]].find(d=>d.dataset.cardId===l.cardId);s&&(s.scrollIntoView?.({block:"center",behavior:"smooth"}),s.focus({preventScroll:!0}),s.classList.remove("lmde-reveal"),s.offsetWidth,s.classList.add("lmde-reveal"),clearTimeout(i.current.get(s)),i.current.set(s,setTimeout(()=>{s.classList.remove("lmde-reveal"),i.current.delete(s)},gw)))},[l,e]),(0,Dn.useEffect)(()=>{let s=i.current;return()=>s.forEach(d=>clearTimeout(d))},[]),s=>{let d=t.find(c=>c.id===s);d&&(r(d.zone),qi(a)&&!$i(d,a)&&n(Wt),o({cardId:s}))}}var by=E(B(),1),ha=E(z(),1);function Ya(e){return`R$${e.toFixed(2).replace(".",",")}`}function pw(e,t){return`${Math.round(e/t*100)}%`}function hy(e){if(e!==0)return`${e} ${e===1?"carta sem pre\xE7o":"cartas sem pre\xE7o"}`}function yy({amount:e,state:t,details:a,label:n,className:r}){let l=(0,by.useId)(),o=a.filter(i=>!!i);return(0,ha.jsxs)("div",{className:`lmde-total lmde-total--${t} ${r}`,tabIndex:0,"aria-label":n,"aria-describedby":l,children:[(0,ha.jsx)("span",{className:"lmde-total__amount",children:e}),(0,ha.jsx)("span",{className:"lmde-total__tip",role:"tooltip",id:l,children:o.map(i=>(0,ha.jsx)("span",{className:"lmde-total__tip-line",children:i},i))})]})}function vy({budget:e,value:t}){return(0,ha.jsxs)("div",{className:"lmde-totals",children:[e&&(0,ha.jsx)(yy,{className:"lmde-total--value",amount:Ya(e.total),state:e.isOverCap?"over":"ok",label:`Valor total: ${Ya(e.total)} de ${Ya(e.cap)}`,details:[`${pw(e.total,e.cap)} do limite de ${Ya(e.cap)}`,e.isOverCap?`${Ya(e.overAmount)} acima do limite`:`${Ya(e.cap-e.total)} restantes`,hy(e.cardsMissingPrice.length)]}),t&&(0,ha.jsx)(yy,{className:"lmde-total--value",amount:Ya(t.total),state:"neutral",label:`Valor total: ${Ya(t.total)}`,details:["Valor total do deck","Este formato n\xE3o tem limite de valor",hy(t.cardsMissingPrice.length)]})]})}var es=E(B(),1),Ae=E(z(),1),fw=3e3;function hw(){return(0,Ae.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 18 18","aria-hidden":"true",focusable:"false",children:[(0,Ae.jsx)("path",{d:"M3 2h9.5L16 5.5V15a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"}),(0,Ae.jsx)("path",{d:"M5.5 2v4h6V2",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"}),(0,Ae.jsx)("rect",{x:"5",y:"10",width:"8",height:"6",rx:"0.5",fill:"currentColor"})]})}function yw(){return(0,Ae.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 18 18","aria-hidden":"true",focusable:"false",children:(0,Ae.jsx)("path",{d:"M3.5 9.5 7.5 13.5 14.5 5",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}function _y({saving:e,savedMessage:t,title:a,onSave:n}){let r=t!==void 0,[l,o]=(0,es.useState)(r);(0,es.useEffect)(()=>{if(!r){o(!1);return}o(!0);let d=setTimeout(()=>o(!1),fw);return()=>clearTimeout(d)},[r]);let i=e?"saving":l?"saved":"idle",s=i==="saving"?"Salvando\u2026":i==="saved"?"Salvo":"Salvar";return(0,Ae.jsxs)(Ae.Fragment,{children:[(0,Ae.jsx)("button",{type:"button",className:`lmde-tab__save lmde-tab__save--${i}`,disabled:e,"aria-label":s,title:i==="idle"?a:s,onClick:n,children:i==="saving"?(0,Ae.jsx)("span",{className:"lmde-tab__save-spinner","aria-hidden":"true"}):i==="saved"?(0,Ae.jsx)(yw,{}):(0,Ae.jsx)(hw,{})}),(0,Ae.jsx)("span",{className:"lmde-visually-hidden",role:"status",children:i==="saved"?t:""})]})}var Ct=E(B(),1);var ye=E(B(),1);function wy(){let e="open",t,a=new Set,n=()=>{for(let r of[...a])r(e,t)};return{state:()=>e,reason:()=>t,isBlocked:()=>e==="blocked",block(r){e==="blocked"&&(t?.kind==="challenge"||r.kind!=="challenge")||(e="blocked",t=r,n())},retry(){e==="blocked"&&(e="open",t=void 0,n())},subscribe(r){return a.add(r),()=>a.delete(r)}}}var xy=/captcha|cf-chl|challenge-platform|verify you are human|verifique que você é humano/i;function ky(e,t){if(e.headers?.get("cf-mitigated")?.toLowerCase()==="challenge")return{kind:"challenge",url:t};if(e.status===429)return{kind:"rate-limited"};if(e.status===403||e.status===503)return{kind:"challenge",url:t}}var ou="https://www.clubedaliga.com.br/api/cardsearch",bw=/^marketplace:cards:tcg1:(\d+)_\d+$/;function En(e){return e.trim().toLowerCase()}function vw(e){let t=new URLSearchParams({tcg:"1",maxQuantity:"8",maintype:"1",query:En(e)});return`${ou}?${t.toString()}`}async function Iy(e,{signal:t,fetchImpl:a=fetch}={}){let n=vw(e),r;try{r=await a(n,{method:"GET",credentials:"omit",signal:t})}catch(i){if(Sy(i))throw i;return lu}let l=ky(r,n);if(l)return{kind:"stopped",reason:l};if(!r.ok)return lu;if(r.redirected&&!r.url.startsWith(ou))return Ly(n);let o;try{o=await r.text()}catch(i){if(Sy(i))throw i;return lu}return _w(o,n)}var lu={kind:"stopped",reason:{kind:"error"}};function Ly(e){return{kind:"stopped",reason:{kind:"challenge",url:e}}}function _w(e,t=ou){let a;try{a=JSON.parse(e)}catch{return xy.test(e)?Ly(t):{kind:"unrecognized"}}if(!Dy(a)||!Array.isArray(a.data))return{kind:"unrecognized"};let n=[];for(let r of a.data){let l=kw(r);l&&n.push(l)}return{kind:"ok",results:n}}var ww={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:" "};function xw(e){return e.includes("&")?typeof DOMParser<"u"?new DOMParser().parseFromString(`<!doctype html><body>${e.replace(/</g,"&lt;")}`,"text/html").body.textContent??e:e.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(t,a)=>{if(a[0]==="#"){let n=a[1]==="x"||a[1]==="X"?Number.parseInt(a.slice(2),16):Number(a.slice(1));return Number.isFinite(n)?String.fromCodePoint(n):t}return ww[a.toLowerCase()]??t}):e}function Cy(e){return typeof e=="string"?xw(e).trim():""}function kw(e){if(!Dy(e)||e.optionFormat!==1||typeof e.__key!="string")return;let t=bw.exec(e.__key),a=Cy(e.sNomeIdiomaPrincipal);if(!t||!a)return;let n=Cy(e.sNomeIdiomaSecundario);if(!(/\(Art Card/i.test(n)||/\(Art Card/i.test(a)))return{cardId:Number(t[1]),namePrimary:a,...n&&n!==a?{nameSecondary:n}:{}}}function Dy(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Sy(e){return typeof e=="object"&&e!==null&&e.name==="AbortError"}var iu=3,Cw=250;function Ey(e=Iy,t){let[a,n]=(0,ye.useState)(""),[r,l]=(0,ye.useState)({status:"idle"}),o=(0,ye.useRef)(new Map),i=(0,ye.useRef)(void 0),s=(0,ye.useRef)(void 0),[d]=(0,ye.useState)(wy),c=t??d,u=(0,ye.useRef)(c);u.current=c;let g=(0,ye.useRef)(e);g.current=e;let h=(0,ye.useRef)(""),b=(0,ye.useCallback)(()=>{s.current!==void 0&&clearTimeout(s.current),s.current=void 0,i.current?.abort(),i.current=void 0},[]);(0,ye.useEffect)(()=>b,[b]);let v=(0,ye.useCallback)(async p=>{i.current?.abort();let y=new AbortController;i.current=y,l({status:"loading"});let _;try{_=await g.current(p,{signal:y.signal})}catch{if(y.signal.aborted)return;_={kind:"stopped",reason:{kind:"error"}}}if(i.current===y)switch(i.current=void 0,_.kind){case"ok":o.current.set(p,_.results),l({status:"results",results:_.results});break;case"stopped":l({status:"blocked",reason:_.reason}),u.current.block(_.reason);break;case"unrecognized":l({status:"unavailable"});break}},[]),w=(0,ye.useCallback)((p,{pause:y})=>{b();let _=En(p);if(_.length<iu){l({status:"idle"});return}let k=o.current.get(_);if(k){l({status:"results",results:k});return}if(!y){v(_);return}s.current=setTimeout(()=>{s.current=void 0,v(_)},Cw)},[b,v]);(0,ye.useEffect)(()=>{let p=c.reason();return p&&(b(),l({status:"blocked",reason:p})),c.subscribe((y,_)=>{y==="blocked"&&_?(b(),l({status:"blocked",reason:_})):y==="open"&&w(h.current,{pause:!1})})},[c,b,w]);let f=(0,ye.useCallback)(p=>{n(p),h.current=p,!u.current.isBlocked()&&w(p,{pause:!0})},[w]),m=(0,ye.useCallback)(()=>u.current.retry(),[]);return{query:a,state:r,setQuery:f,retry:m}}var j=E(z(),1);function My(e){return(e.nameSecondary??e.namePrimary).replace(/\s*\([^)]*\)\s*$/,"").trim()}function Sw(e){if(e?.status!=="ok")return;let t=e.card;return t.faceManaCosts??(t.manaCost?[t.manaCost]:void 0)}var su=(e,t)=>e!==void 0&&t!==void 0&&e.trim().toLowerCase()===t.trim().toLowerCase();function Iw(e,t){let a=e.nameSecondary??e.namePrimary,n=t.filter(r=>su(r.name,a)||su(r.name,e.namePrimary)||su(r.pageNamePt,e.namePrimary));return Cn.map(r=>({zone:r,quantity:n.filter(l=>l.zone===r).reduce((l,o)=>l+o.quantity,0)})).filter(r=>r.quantity>0)}function Lw(){return(0,j.jsxs)("svg",{className:"lmde-search__icon",width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",children:[(0,j.jsx)("circle",{cx:"6",cy:"6",r:"4.25"}),(0,j.jsx)("path",{d:"M9.25 9.25L12.5 12.5"})]})}var Dw={challenge:"O LigaMagic pediu uma verifica\xE7\xE3o antes de continuar. Abra a verifica\xE7\xE3o, resolva-a e volte aqui para tentar de novo.","rate-limited":"O LigaMagic pediu uma pausa: foram muitos pedidos seguidos. Espere um pouco e tente de novo.",error:"N\xE3o foi poss\xEDvel falar com o LigaMagic (sem conex\xE3o, fora do ar ou pedido recusado). Espere um pouco e tente de novo."};function Ew({reason:e,openPage:t,onRetry:a}){return(0,j.jsxs)("div",{className:"lmde-search__message lmde-search__message--warning","data-block":e.kind,children:[(0,j.jsx)("p",{children:Dw[e.kind]}),(0,j.jsx)("p",{className:"lmde-search__note",children:"At\xE9 l\xE1, a busca e os pre\xE7os das cartas adicionadas ficam pausados."}),(0,j.jsxs)("div",{className:"lmde-search__actions",children:[e.kind==="challenge"&&(0,j.jsx)("button",{type:"button",className:"lmde-search__action",onClick:()=>t(e.url),children:"Abrir verifica\xE7\xE3o"}),(0,j.jsx)("button",{type:"button",className:"lmde-search__action",onClick:a,children:e.kind==="challenge"?"J\xE1 resolvi, tentar de novo":"Tentar de novo"})]})]})}var Mw={added:(e,t)=>`${e} adicionada em ${Xe[t]}.`,duplicate:e=>`${e} j\xE1 est\xE1 no deck.`,rejected:(e,t)=>`${Xe[t]} j\xE1 est\xE1 ocupado.`};function Ny({openPage:e=Wc,onAdd:t,gate:a,search:n,deckCards:r=[],lookupCards:l}){let{query:o,state:i,setQuery:s,retry:d}=Ey(n,a),c=Ji(gy),u=(0,Ct.useId)(),[g,h]=(0,Ct.useState)({}),[b,v]=(0,Ct.useState)(),[w,f]=(0,Ct.useState)(!0),m=(0,Ct.useRef)(null),p=i.status==="blocked"||En(o).length>=iu,y=w&&p,[_,k]=(0,Ct.useState)({}),C=i.status==="results"?i.results:void 0;(0,Ct.useEffect)(()=>{if(!l||!C||C.length===0)return;let L=[...new Set(C.map(My))].filter(N=>!(N in _));if(L.length===0)return;let D=!0;return l(L).then(N=>{D&&k(T=>({...T,...N}))}).catch(()=>{}),()=>{D=!1}},[C,l]),(0,Ct.useEffect)(()=>{if(!y)return;function L(D){let N=m.current;N&&D.composedPath().includes(N)||f(!1)}return window.addEventListener("pointerdown",L,!0),()=>window.removeEventListener("pointerdown",L,!0)},[y]);function S(L){if(!t)return;let D=g[L.cardId]??"mainDeck",N=t(L,D);v({kind:N,text:Mw[N](L.nameSecondary??L.namePrimary,D)})}return(0,j.jsxs)("div",{className:"lmde-search",role:"search",ref:m,children:[(0,j.jsxs)("span",{className:"lmde-search__field",children:[(0,j.jsx)(Lw,{}),(0,j.jsx)("input",{type:"search",className:"lmde-search__input","aria-label":"Procure e adicione cartas ao deck",placeholder:c?"Adicionar":"Procure e adicione cartas ao deck",autoComplete:"off",spellCheck:!1,value:o,"aria-controls":y?u:void 0,"aria-expanded":p?y:void 0,onFocus:()=>f(!0),onPointerDown:()=>f(!0),onChange:L=>{f(!0),v(void 0),s(L.target.value)}})]}),y&&(0,j.jsxs)("div",{className:"lmde-search__panel",id:u,"aria-live":"polite",children:[i.status==="loading"&&(0,j.jsx)("p",{className:"lmde-search__message",children:"Buscando\u2026"}),i.status==="unavailable"&&(0,j.jsx)("p",{className:"lmde-search__message lmde-search__message--warning",children:"busca indispon\xEDvel: o LigaMagic respondeu de um jeito que a extens\xE3o n\xE3o reconhece."}),i.status==="blocked"&&(0,j.jsx)(Ew,{reason:i.reason,openPage:e,onRetry:d}),i.status==="results"&&i.results.length===0&&(0,j.jsx)("p",{className:"lmde-search__message",children:"nenhuma carta encontrada"}),i.status==="results"&&i.results.length>0&&(0,j.jsx)("ul",{className:"lmde-search__results","aria-label":"Resultados da busca",children:i.results.map(L=>{let D=L.nameSecondary??L.namePrimary,N=Iw(L,r),T=Sw(_[My(L)]);return(0,j.jsxs)("li",{className:"lmde-search__result",children:[(0,j.jsxs)("span",{className:"lmde-search__names",children:[(0,j.jsxs)("span",{className:"lmde-search__title",children:[(0,j.jsx)("span",{className:"lmde-search__name",children:L.namePrimary}),T&&(0,j.jsx)(pa,{symbolGroups:T})]}),L.nameSecondary&&(0,j.jsx)("span",{className:"lmde-search__name-secondary",children:L.nameSecondary}),N.length>0&&(0,j.jsx)("span",{className:"lmde-search__presence",children:N.map(q=>(0,j.jsxs)("span",{className:"lmde-search__in-deck",children:[q.quantity,"\xD7 no ",Xe[q.zone]]},q.zone))})]}),t&&(0,j.jsxs)("span",{className:"lmde-search__add",children:[(0,j.jsx)("select",{className:"lmde-search__zone","aria-label":`Zona para ${D}`,value:g[L.cardId]??"mainDeck",onChange:q=>h(K=>({...K,[L.cardId]:q.target.value})),children:Cn.map(q=>(0,j.jsx)("option",{value:q,children:Xe[q]},q))}),(0,j.jsx)("button",{type:"button",className:"lmde-search__add-button","aria-label":`Adicionar ${D}`,onClick:()=>S(L),children:"Adicionar"})]})]},L.cardId)})}),b&&(0,j.jsx)("p",{className:`lmde-search__feedback lmde-search__feedback--${b.kind}`,role:"status",children:b.text})]})]})}var Qt=E(B(),1);var du=new Set(["comandante","comandanteParceiro"]),Nw={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro"};function Ry(e){return`${Nw[e]} j\xE1 tem um comandante. Apenas um comandante parceiro pode ser adicionado, e somente no slot Comandante Parceiro.`}var Py=(e,t)=>e.trim().toLowerCase()===t.trim().toLowerCase();function Ty(e,t,a,n=!0){if(Vt(t.name)||!n&&!du.has(a)){let r=e.find(l=>l.zone===a&&Py(l.name,t.name));if(r)return{kind:"added",cards:e.map(l=>l.id===r.id?{...l,quantity:l.quantity+1}:l),cardId:r.id}}else if(n&&e.some(r=>Py(r.name,t.name)))return{kind:"duplicate",cards:e,message:`${t.name} j\xE1 est\xE1 no deck.`};return du.has(a)&&e.some(r=>r.zone===a)?{kind:"rejected",cards:e,message:Ry(a)}:{kind:"added",cards:[...e,{...t,zone:a,quantity:1}],cardId:t.id}}function zy(e,t,a){let n=e.find(r=>r.id===t);return n?n.zone===a?{cards:e}:du.has(a)&&e.find(l=>l.zone===a&&l.id!==t)?{cards:e,error:Ry(a)}:{cards:e.map(r=>r.id===t?{...r,zone:a}:r)}:{cards:e,error:"Carta n\xE3o encontrada."}}function Uy(e,t,a){let n=Math.max(0,Math.floor(a));return e.map(r=>r.id===t?{...r,quantity:n}:r)}function Ay(e,t,a){return a!==void 0&&(Number.isNaN(a)||a<0)?e:e.map(n=>{if(n.id!==t)return n;let{manualPrice:r,...l}=n;return a===void 0?{...l,pageLowestPrice:void 0}:{...l,pageLowestPrice:a,manualPrice:!0}})}function Oy(e,t){return e.filter(a=>a.id!==t)}function jy(e,t,a,n){let r=new Map(n.map((l,o)=>[l,o]));return e.map(l=>{let o=r.get(l.id);return o===void 0?l:{...l,customOrder:{axis:t,groupKey:a,rank:o}}})}function By(e){return e.map(t=>{if(t.customOrder===void 0)return t;let{customOrder:a,...n}=t;return n})}var be=e=>({kind:"scryfall",key:e}),ql={kind:"none"};function ut(e,t,a,n,r){return{ligamagicId:e,label:t,legality:a,singleton:!0,cardCountCap:n,...r?{budgetCap:r}:{}}}function le(e,t,a=ql,n=!1){return{ligamagicId:e,label:t,legality:a,singleton:n}}var Gy=[le("1","Standard",be("standard")),le("3","Modern",be("modern")),le("4","Legacy",be("legacy")),le("5","Vintage",be("vintage")),ut("6","Brawl",be("standardbrawl"),59),le("7","Block"),le("8","Canadian Highlander",ql,!0),ut("9","Commander",be("commander"),99),ut("10","Duel Commander",be("duel"),99),le("11","Extended"),le("12","Frontier"),le("13","Highlander",ql,!0),le("14","Limited"),le("15","Pauper",be("pauper")),le("16","Peasant"),le("17","Silverblack"),le("18","THG"),ut("19","Tiny Leaders",ql,49),le("20","Premodern",be("premodern")),le("21","Pioneer",be("pioneer")),le("22","Livre (Sem formato definido)"),le("23","Historic",be("historic")),le("24","Conquest"),ut("25","Brawl Historic",be("brawl"),99),ut("26","Leviathan Commander",be("commander"),99),le("27","Alchemy",be("alchemy")),le("28","Explorer"),ut("29","Oathbreaker",be("oathbreaker"),59),ut("30","Commander 250",be("commander"),99,250),ut("31","Duel Commander 500",{kind:"duel500-banlist"},99,500),le("32","Atemporal",be("timeless")),le("33","Sacola 50"),ut("34","Commander 300",be("commander"),99,300),ut("35","Commander 500",be("commander"),99,500),ut("36","Competitive Brawl",ql,99),ut("37","Commander 10",be("commander"),99,10)],cu=new Map(Gy.map(e=>[e.ligamagicId,e])),Pw=e=>e.trim().toLowerCase().replace(/\s+/g," "),Fy=new Map(Gy.map(e=>[Pw(e.label),e]));Fy.set("commander 500 duel",cu.get("31"));Fy.set("livre",cu.get("22"));var qy=cu.get("35");var $y=[{name:"Plains",typeLine:"Basic Land \u2014 Plains",colorIdentity:["W"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"09ac862f-0a51-44dd-b86f-9412b8218b13",imageUrl:"https://cards.scryfall.io/normal/front/0/9/09ac862f-0a51-44dd-b86f-9412b8218b13.jpg?1791578423"},{name:"Mountain",typeLine:"Basic Land \u2014 Mountain",colorIdentity:["R"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"85177bd7-6c50-48da-b692-ae5fe7bd357c",imageUrl:"https://cards.scryfall.io/normal/front/8/5/85177bd7-6c50-48da-b692-ae5fe7bd357c.jpg?1791578439"},{name:"Wastes",typeLine:"Basic Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"baf8f4f2-9f25-4cd2-8d78-1041e134aeac",imageUrl:"https://cards.scryfall.io/normal/front/b/a/baf8f4f2-9f25-4cd2-8d78-1041e134aeac.jpg?1783906001"},{name:"Exotic Orchard",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"0a4a51a3-fb8b-4611-8f94-fbcab547423c",imageUrl:"https://cards.scryfall.io/normal/front/0/a/0a4a51a3-fb8b-4611-8f94-fbcab547423c.jpg?1793021293"},{name:"Reliquary Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"13caa07e-3b72-4ee2-92c6-f119d02341f9",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13caa07e-3b72-4ee2-92c6-f119d02341f9.jpg?1793112056"},{name:"Terramorphic Expanse",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"58ebd718-982d-4370-b4af-ef49b978d97d",imageUrl:"https://cards.scryfall.io/normal/front/5/8/58ebd718-982d-4370-b4af-ef49b978d97d.jpg?1793021389"},{name:"Myriad Landscape",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"a0e2098f-1d94-491a-a7e9-a45a9f69e3a8",imageUrl:"https://cards.scryfall.io/normal/front/a/0/a0e2098f-1d94-491a-a7e9-a45a9f69e3a8.jpg?1783906009"},{name:"Ash Barrens",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"e8510205-4baa-4f1c-bf64-5d931e2ddf48",imageUrl:"https://cards.scryfall.io/normal/front/e/8/e8510205-4baa-4f1c-bf64-5d931e2ddf48.jpg?1783904155"},{name:"Bojuka Bog",typeLine:"Land",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"55b5b094-9d2d-4d96-b90c-78fecdae725a",imageUrl:"https://cards.scryfall.io/normal/front/5/5/55b5b094-9d2d-4d96-b90c-78fecdae725a.jpg?1783903734"},{name:"Thriving Grove",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"eef65ebc-12d6-4438-a908-2a0c28329124",imageUrl:"https://cards.scryfall.io/normal/front/e/e/eef65ebc-12d6-4438-a908-2a0c28329124.jpg?1783903090"},{name:"Opulent Palace",typeLine:"Land",colorIdentity:["B","G","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"f0001153-dbcb-44e5-99be-2c186c9b10b0",imageUrl:"https://cards.scryfall.io/normal/front/f/0/f0001153-dbcb-44e5-99be-2c186c9b10b0.jpg?1783904523"},{name:"Jungle Hollow",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"ea13440b-3f7b-4182-9541-27c1fa3121e5",imageUrl:"https://cards.scryfall.io/normal/front/e/a/ea13440b-3f7b-4182-9541-27c1fa3121e5.jpg?1783907280"},{name:"Dismal Backwater",typeLine:"Land",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"082b52c9-c46e-44d3-b723-546ba528e07b",imageUrl:"https://cards.scryfall.io/normal/front/0/8/082b52c9-c46e-44d3-b723-546ba528e07b.jpg?1783907280"},{name:"Simic Growth Chamber",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"212d97c5-c144-483b-b42e-00623477e928",imageUrl:"https://cards.scryfall.io/normal/front/2/1/212d97c5-c144-483b-b42e-00623477e928.jpg?1783909568"},{name:"Golgari Rot Farm",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"42486edd-24b7-4299-84fa-50559917b2a8",imageUrl:"https://cards.scryfall.io/normal/front/4/2/42486edd-24b7-4299-84fa-50559917b2a8.jpg?1783904527"},{name:"Dimir Aqueduct",typeLine:"Land",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"84bf9d60-64b8-4209-acfe-e07eefc6bf1f",imageUrl:"https://cards.scryfall.io/normal/front/8/4/84bf9d60-64b8-4209-acfe-e07eefc6bf1f.jpg?1783909578"},{name:"Temple of Malady",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"1ca36218-db87-4e44-8606-2a516504ed20",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1ca36218-db87-4e44-8606-2a516504ed20.jpg?1783903717"},{name:"Temple of Deceit",typeLine:"Land",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"e18748ce-e52e-4cd1-89d4-cd2578a0d574",imageUrl:"https://cards.scryfall.io/normal/front/e/1/e18748ce-e52e-4cd1-89d4-cd2578a0d574.jpg?1783908897"},{name:"Sunken Hollow",typeLine:"Land \u2014 Island Swamp",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"af0eb74d-c203-42ea-a24f-c70429b3e4c3",imageUrl:"https://cards.scryfall.io/normal/front/a/f/af0eb74d-c203-42ea-a24f-c70429b3e4c3.jpg?1793021388"},{name:"Command Beacon",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"e537cbf9-1e27-48bf-bb52-97daf3e5b41d",imageUrl:"https://cards.scryfall.io/normal/front/e/5/e537cbf9-1e27-48bf-bb52-97daf3e5b41d.jpg?1793111989"},{name:"Mind Stone",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"091600ae-6578-4353-8e0f-d170f555bcd0",imageUrl:"https://cards.scryfall.io/normal/front/0/9/091600ae-6578-4353-8e0f-d170f555bcd0.jpg?1793965409",manaCost:["2"]},{name:"Fellwar Stone",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"3ef87948-0ad9-4757-a692-2262c8e24367",imageUrl:"https://cards.scryfall.io/normal/front/3/e/3ef87948-0ad9-4757-a692-2262c8e24367.jpg?1785759354",manaCost:["2"]},{name:"Thought Vessel",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"df44b703-e025-480d-9c7b-55873407bdf4",imageUrl:"https://cards.scryfall.io/normal/front/d/f/df44b703-e025-480d-9c7b-55873407bdf4.jpg?1793111967",manaCost:["2"]},{name:"Wayfarer's Bauble",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"7ccf086d-6ea2-4222-a7c1-325c22587ed6",imageUrl:"https://cards.scryfall.io/normal/front/7/c/7ccf086d-6ea2-4222-a7c1-325c22587ed6.jpg?1793021232",manaCost:["1"]},{name:"Commander's Sphere",typeLine:"Artifact",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"a145fe99-1cca-45c6-aa7e-ec5d8a7bcd13",imageUrl:"https://cards.scryfall.io/normal/front/a/1/a145fe99-1cca-45c6-aa7e-ec5d8a7bcd13.jpg?1793021131",manaCost:["3"]},{name:"Simic Signet",typeLine:"Artifact",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"bf222c78-f12e-4857-93da-fade99c740b8",imageUrl:"https://cards.scryfall.io/normal/front/b/f/bf222c78-f12e-4857-93da-fade99c740b8.jpg?1783909583",manaCost:["2"]},{name:"Golgari Signet",typeLine:"Artifact",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"95103b4c-d0c0-40fa-9ddd-c7416455ca0c",imageUrl:"https://cards.scryfall.io/normal/front/9/5/95103b4c-d0c0-40fa-9ddd-c7416455ca0c.jpg?1783909585",manaCost:["2"]},{name:"Dimir Signet",typeLine:"Artifact",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"0862060d-3198-4eeb-af8c-efeb27f42a99",imageUrl:"https://cards.scryfall.io/normal/front/0/8/0862060d-3198-4eeb-af8c-efeb27f42a99.jpg?1789599833",manaCost:["2"]},{name:"Skullclamp",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"banned",legacy:"banned",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"banned"},scryfallId:"e1da8b79-249b-439a-a0ad-c8784bd716df",imageUrl:"https://cards.scryfall.io/normal/front/e/1/e1da8b79-249b-439a-a0ad-c8784bd716df.jpg?1793021175",manaCost:["1"]},{name:"Solemn Simulacrum",typeLine:"Artifact Creature \u2014 Golem",colorIdentity:[],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"daafd816-f7c1-4630-9e5c-a1e5db570a35",imageUrl:"https://cards.scryfall.io/normal/front/d/a/daafd816-f7c1-4630-9e5c-a1e5db570a35.jpg?1783903212",manaCost:["4"]},{name:"Burnished Hart",typeLine:"Artifact Creature \u2014 Elk",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"65ebbff0-fbe6-4310-a33f-e00bb2534979",imageUrl:"https://cards.scryfall.io/normal/front/6/5/65ebbff0-fbe6-4310-a33f-e00bb2534979.jpg?1783909049",manaCost:["3"]},{name:"Darksteel Ingot",typeLine:"Artifact",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"f279fcf1-e4f5-4873-9d73-8d62e0343b81",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f279fcf1-e4f5-4873-9d73-8d62e0343b81.jpg?1783911890",manaCost:["3"]},{name:"Whispersilk Cloak",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"a3f31ac4-09ca-4712-a311-50d28824bfad",imageUrl:"https://cards.scryfall.io/normal/front/a/3/a3f31ac4-09ca-4712-a311-50d28824bfad.jpg?1783903208",manaCost:["3"]},{name:"Mithril Coat",typeLine:"Legendary Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"0fd1fc09-a09d-45e6-8a07-3a8a83b4e6ec",imageUrl:"https://cards.scryfall.io/normal/front/0/f/0fd1fc09-a09d-45e6-8a07-3a8a83b4e6ec.jpg?1783916237",manaCost:["3"]},{name:"Birds of Paradise",typeLine:"Creature \u2014 Bird",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"492c2f9a-51e7-4e0f-9899-23bf43ea988b",imageUrl:"https://cards.scryfall.io/normal/front/4/9/492c2f9a-51e7-4e0f-9899-23bf43ea988b.jpg?1783903230",manaCost:["G"]},{name:"Craterhoof Behemoth",typeLine:"Creature \u2014 Beast",colorIdentity:["G"],cmc:8,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"276f5cee-a501-4658-bd4d-7a044bf1ccbc",imageUrl:"https://cards.scryfall.io/normal/front/2/7/276f5cee-a501-4658-bd4d-7a044bf1ccbc.jpg?1783907345",manaCost:["5","G","G","G"]},{name:"Cultivate",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"a78f5d3f-74d6-4ec1-89c4-e24639d3f4ba",imageUrl:"https://cards.scryfall.io/normal/front/a/7/a78f5d3f-74d6-4ec1-89c4-e24639d3f4ba.jpg?1793281380",manaCost:["2","G"]},{name:"Kodama's Reach",typeLine:"Sorcery \u2014 Arcane",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"90c423cc-1264-4067-9c50-e7c88c68ef2d",imageUrl:"https://cards.scryfall.io/normal/front/9/0/90c423cc-1264-4067-9c50-e7c88c68ef2d.jpg?1783904544",manaCost:["2","G"]},{name:"Rampant Growth",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"099c081d-06ae-4ca5-ab3b-f70d01509258",imageUrl:"https://cards.scryfall.io/normal/front/0/9/099c081d-06ae-4ca5-ab3b-f70d01509258.jpg?1793281421",manaCost:["1","G"]},{name:"Farseek",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"dde15e36-ad2d-4438-9b51-78a04bc80779",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dde15e36-ad2d-4438-9b51-78a04bc80779.jpg?1793281387",manaCost:["1","G"]},{name:"Nature's Lore",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"6a55cafa-cb5c-482c-b3c9-1b1f4f0c698d",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a55cafa-cb5c-482c-b3c9-1b1f4f0c698d.jpg?1793281413",manaCost:["1","G"]},{name:"Three Visits",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"99bf792f-963e-4509-8d3c-7db129c6a77f",imageUrl:"https://cards.scryfall.io/normal/front/9/9/99bf792f-963e-4509-8d3c-7db129c6a77f.jpg?1783903227",manaCost:["1","G"]},{name:"Harmonize",typeLine:"Sorcery",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"4e9c9e24-7f41-402c-b346-e553cee90c58",imageUrl:"https://cards.scryfall.io/normal/front/4/e/4e9c9e24-7f41-402c-b346-e553cee90c58.jpg?1793281397",manaCost:["2","G","G"]},{name:"Eternal Witness",typeLine:"Creature \u2014 Human Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"39704000-65d3-4d39-849e-a3b617376bbc",imageUrl:"https://cards.scryfall.io/normal/front/3/9/39704000-65d3-4d39-849e-a3b617376bbc.jpg?1783915632",manaCost:["1","G","G"]},{name:"Elvish Visionary",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"6d2f4a37-453f-4a2c-bfba-2d1227394c90",imageUrl:"https://cards.scryfall.io/normal/front/6/d/6d2f4a37-453f-4a2c-bfba-2d1227394c90.jpg?1785497604",manaCost:["1","G"]},{name:"Wood Elves",typeLine:"Creature \u2014 Elf Scout",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"2476e42b-b209-4207-8ed9-cb668f89b218",imageUrl:"https://cards.scryfall.io/normal/front/2/4/2476e42b-b209-4207-8ed9-cb668f89b218.jpg?1783902784",manaCost:["2","G"]},{name:"Sakura-Tribe Elder",typeLine:"Creature \u2014 Snake Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"7a8b1c49-8594-426d-b585-41140235bb0e",imageUrl:"https://cards.scryfall.io/normal/front/7/a/7a8b1c49-8594-426d-b585-41140235bb0e.jpg?1783903761",manaCost:["1","G"]},{name:"Beast Whisperer",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"daf4bcd2-3ae4-4803-9ea1-3bcc3de5ca59",imageUrl:"https://cards.scryfall.io/normal/front/d/a/daf4bcd2-3ae4-4803-9ea1-3bcc3de5ca59.jpg?1783912531",manaCost:["2","G","G"]},{name:"Guardian Project",typeLine:"Enchantment",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"5e45740f-a38a-4c73-9f81-0741aa98767b",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5e45740f-a38a-4c73-9f81-0741aa98767b.jpg?1793281390",manaCost:["3","G"]},{name:"Return of the Wildspeaker",typeLine:"Instant",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"2fa1dac5-51ba-403e-b48b-d2c0d23a8146",imageUrl:"https://cards.scryfall.io/normal/front/2/f/2fa1dac5-51ba-403e-b48b-d2c0d23a8146.jpg?1783904544",manaCost:["4","G"]},{name:"Heroic Intervention",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"2ed6abbe-3ec0-48a9-94ad-e62660a63de0",imageUrl:"https://cards.scryfall.io/normal/front/2/e/2ed6abbe-3ec0-48a9-94ad-e62660a63de0.jpg?1793281401",manaCost:["1","G"]},{name:"Krosan Grip",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"d3571dee-7b90-4c0c-abc7-59b515ffa129",imageUrl:"https://cards.scryfall.io/normal/front/d/3/d3571dee-7b90-4c0c-abc7-59b515ffa129.jpg?1783927533",manaCost:["2","G"]},{name:"Nature's Claim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"d24b6640-ef2f-4c92-beb3-afdf78f9c2d5",imageUrl:"https://cards.scryfall.io/normal/front/d/2/d24b6640-ef2f-4c92-beb3-afdf78f9c2d5.jpg?1783935517",manaCost:["G"]},{name:"Regrowth",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"d771fc5d-b9a1-4637-8241-3f54616b64af",imageUrl:"https://cards.scryfall.io/normal/front/d/7/d771fc5d-b9a1-4637-8241-3f54616b64af.jpg?1783933093",manaCost:["1","G"]},{name:"Sylvan Library",typeLine:"Enchantment",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"6ada256f-2e55-4c1f-b4d3-d7b10b498956",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ada256f-2e55-4c1f-b4d3-d7b10b498956.jpg?1783918436",manaCost:["1","G"]},{name:"Elvish Champion",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"ad42a3fd-21ae-49cf-b11d-3700835f2f96",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad42a3fd-21ae-49cf-b11d-3700835f2f96.jpg?1783943003",manaCost:["1","G","G"]},{name:"Elvish Warmaster",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"58da074a-a776-4e3f-be04-9e7f18320ae1",imageUrl:"https://cards.scryfall.io/normal/front/5/8/58da074a-a776-4e3f-be04-9e7f18320ae1.jpg?1783928215",manaCost:["1","G"]},{name:"Heritage Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"57948c65-4324-42bc-97ae-7cc700eb3817",imageUrl:"https://cards.scryfall.io/normal/front/5/7/57948c65-4324-42bc-97ae-7cc700eb3817.jpg?1783937566",manaCost:["G"]},{name:"Nettle Sentinel",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"3f290ed2-d1a8-4a90-a3a7-8240652dc109",imageUrl:"https://cards.scryfall.io/normal/front/3/f/3f290ed2-d1a8-4a90-a3a7-8240652dc109.jpg?1783935125",manaCost:["G"]},{name:"Wellwisher",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"19dbbecb-b4d0-49d2-b36e-58279e051c5c",imageUrl:"https://cards.scryfall.io/normal/front/1/9/19dbbecb-b4d0-49d2-b36e-58279e051c5c.jpg?1783936238",manaCost:["1","G"]},{name:"Elvish Piper",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"1a8e47b9-6735-4e46-b3fd-ac69edc39745",imageUrl:"https://cards.scryfall.io/normal/front/1/a/1a8e47b9-6735-4e46-b3fd-ac69edc39745.jpg?1783935132",manaCost:["3","G"]},{name:"Joraga Treespeaker",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"leveler",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"1132218d-56cd-441e-9006-df3c50344491",imageUrl:"https://cards.scryfall.io/normal/front/1/1/1132218d-56cd-441e-9006-df3c50344491.jpg?1783941963",manaCost:["G"]},{name:"Llanowar Tribe",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"407c1b95-dc0c-4154-a441-fe25537df45c",imageUrl:"https://cards.scryfall.io/normal/front/4/0/407c1b95-dc0c-4154-a441-fe25537df45c.jpg?1783928313",manaCost:["G","G","G"]},{name:"Ezuri's Predation",typeLine:"Sorcery",colorIdentity:["G"],cmc:8,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"9a6cd6f6-ae6e-4a77-95ca-64c6882357d5",imageUrl:"https://cards.scryfall.io/normal/front/9/a/9a6cd6f6-ae6e-4a77-95ca-64c6882357d5.jpg?1783909607",manaCost:["5","G","G","G"]},{name:"Pathbreaker Ibex",typeLine:"Creature \u2014 Goat",colorIdentity:["G"],cmc:6,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"4608ea44-e1b2-42de-a0a2-e6d6d24d89d0",imageUrl:"https://cards.scryfall.io/normal/front/4/6/4608ea44-e1b2-42de-a0a2-e6d6d24d89d0.jpg?1783936252",manaCost:["4","G","G"]},{name:"Overrun",typeLine:"Sorcery",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"1d8e9cbb-8bf4-4a48-a58e-79deb3abdf7f",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8e9cbb-8bf4-4a48-a58e-79deb3abdf7f.jpg?1783909056",manaCost:["2","G","G","G"]},{name:"Tamiyo's Safekeeping",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"fd4b7ee2-de65-4288-872d-486065a4f226",imageUrl:"https://cards.scryfall.io/normal/front/f/d/fd4b7ee2-de65-4288-872d-486065a4f226.jpg?1783923839",manaCost:["G"]},{name:"Brainstorm",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"restricted",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"banned",predh:"legal",tlr:"legal"},scryfallId:"1ede3080-8c47-48a0-b757-92c3fa91fac0",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ede3080-8c47-48a0-b757-92c3fa91fac0.jpg?1793281332",manaCost:["U"]},{name:"Ponder",typeLine:"Sorcery",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"banned",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"0cb673af-dae0-478c-a5d3-b697338f6c0e",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0cb673af-dae0-478c-a5d3-b697338f6c0e.jpg?1793281344",manaCost:["U"]},{name:"Preordain",typeLine:"Sorcery",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"dd29a0e5-c1de-4e8a-8866-715e9f9cde1f",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd29a0e5-c1de-4e8a-8866-715e9f9cde1f.jpg?1783907099",manaCost:["U"]},{name:"Opt",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"bbc99a51-1501-4525-a3cc-f48249b64bed",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bbc99a51-1501-4525-a3cc-f48249b64bed.jpg?1783907102",manaCost:["U"]},{name:"Rhystic Study",typeLine:"Enchantment",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"banned",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"9f37c5b6-a59c-45cd-9a99-e9357fe9ea1b",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9f37c5b6-a59c-45cd-9a99-e9357fe9ea1b.jpg?1783919146",manaCost:["2","U"]},{name:"Mystic Remora",typeLine:"Enchantment",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"banned",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"40140991-cffa-4b52-9a25-37e9a8aa9ddd",imageUrl:"https://cards.scryfall.io/normal/front/4/0/40140991-cffa-4b52-9a25-37e9a8aa9ddd.jpg?1783918491",manaCost:["U"]},{name:"Swan Song",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"83d0b761-d694-4232-9f40-5bd8c82a05f1",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83d0b761-d694-4232-9f40-5bd8c82a05f1.jpg?1783906053",manaCost:["U"]},{name:"Pongify",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"299aa687-97a4-4fdd-8e73-2069e20fae43",imageUrl:"https://cards.scryfall.io/normal/front/2/9/299aa687-97a4-4fdd-8e73-2069e20fae43.jpg?1793111884",manaCost:["U"]},{name:"Rapid Hybridization",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"ccda5bda-5afd-4548-bd48-12c780bfa68b",imageUrl:"https://cards.scryfall.io/normal/front/c/c/ccda5bda-5afd-4548-bd48-12c780bfa68b.jpg?1783903791",manaCost:["U"]},{name:"Cyclonic Rift",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"dfb7c4b9-f2f4-4d4e-baf2-86551c8150fe",imageUrl:"https://cards.scryfall.io/normal/front/d/f/dfb7c4b9-f2f4-4d4e-baf2-86551c8150fe.jpg?1783913339",manaCost:["1","U"]},{name:"Mulldrifter",typeLine:"Creature \u2014 Elemental",colorIdentity:["U"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"3de308cc-14ac-407e-99e7-568572ecd0e7",imageUrl:"https://cards.scryfall.io/normal/front/3/d/3de308cc-14ac-407e-99e7-568572ecd0e7.jpg?1783904564",manaCost:["4","U"]},{name:"Talrand, Sky Summoner",typeLine:"Legendary Creature \u2014 Merfolk Wizard",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"1be3ed47-072e-481a-b3d9-dc232ac4b24f",imageUrl:"https://cards.scryfall.io/normal/front/1/b/1be3ed47-072e-481a-b3d9-dc232ac4b24f.jpg?1783911937",manaCost:["2","U","U"]},{name:"Reconnaissance Mission",typeLine:"Enchantment",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"9fdd83d4-b473-498f-b45e-174f025e1259",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fdd83d4-b473-498f-b45e-174f025e1259.jpg?1783903238",manaCost:["2","U","U"]},{name:"Fierce Guardianship",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"banned",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"banned"},scryfallId:"f7f3dd95-bd14-4e0f-a388-444f9cf1b0dc",imageUrl:"https://cards.scryfall.io/normal/front/f/7/f7f3dd95-bd14-4e0f-a388-444f9cf1b0dc.jpg?1783915698",manaCost:["2","U"]},{name:"Memory Lapse",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"30202613-d05f-4f47-af97-d0b75ccac293",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30202613-d05f-4f47-af97-d0b75ccac293.jpg?1783937610",manaCost:["1","U"]},{name:"Impulse",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"3ec50625-5e14-4fd0-9a96-86f195342695",imageUrl:"https://cards.scryfall.io/normal/front/3/e/3ec50625-5e14-4fd0-9a96-86f195342695.jpg?1783918491",manaCost:["1","U"]},{name:"Demonic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"restricted",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"banned",pauper:"not_legal",vintage:"restricted",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"banned",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"banned"},scryfallId:"a24b4cb6-cebb-428b-8654-74347a6a8d63",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a24b4cb6-cebb-428b-8654-74347a6a8d63.jpg?1783915679",manaCost:["1","B"]},{name:"Vampiric Tutor",typeLine:"Instant",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"restricted",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"banned",pauper:"not_legal",vintage:"restricted",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"banned",predh:"legal",tlr:"banned"},scryfallId:"34a0203f-9cce-43a4-9cb7-8ce6647895cd",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34a0203f-9cce-43a4-9cb7-8ce6647895cd.jpg?1796038383",manaCost:["B"]},{name:"Phyrexian Arena",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"0784b6f0-9ebf-43d2-ba0f-a6bc93ba0c48",imageUrl:"https://cards.scryfall.io/normal/front/0/7/0784b6f0-9ebf-43d2-ba0f-a6bc93ba0c48.jpg?1783909072",manaCost:["1","B","B"]},{name:"Night's Whisper",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"8c8f954b-0da2-412c-ad7a-86225bb330ea",imageUrl:"https://cards.scryfall.io/normal/front/8/c/8c8f954b-0da2-412c-ad7a-86225bb330ea.jpg?1793197480",manaCost:["1","B"]},{name:"Sign in Blood",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"b89d9372-8682-4a61-a003-8bccfbb6cbb4",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b89d9372-8682-4a61-a003-8bccfbb6cbb4.jpg?1783909613",manaCost:["B","B"]},{name:"Read the Bones",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"f411a143-2580-4358-b46e-d390cdba965f",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f411a143-2580-4358-b46e-d390cdba965f.jpg?1783908713",manaCost:["2","B"]},{name:"Toxic Deluge",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"1df2c2a6-94a9-4365-9bd5-dd5f2854c562",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1df2c2a6-94a9-4365-9bd5-dd5f2854c562.jpg?1793023039",manaCost:["2","B"]},{name:"Feed the Swarm",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"2246c098-1071-4cc3-a60a-802406e2827b",imageUrl:"https://cards.scryfall.io/normal/front/2/2/2246c098-1071-4cc3-a60a-802406e2827b.jpg?1783904770",manaCost:["1","B"]},{name:"Deadly Rollick",typeLine:"Instant",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"banned",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"0e13f735-54fa-42b6-aea4-ced33811d7d4",imageUrl:"https://cards.scryfall.io/normal/front/0/e/0e13f735-54fa-42b6-aea4-ced33811d7d4.jpg?1783915679",manaCost:["3","B"]},{name:"Viscera Seer",typeLine:"Creature \u2014 Vampire Wizard",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"f511830b-1c1f-4d30-aa5d-4314726d142e",imageUrl:"https://cards.scryfall.io/normal/front/f/5/f511830b-1c1f-4d30-aa5d-4314726d142e.jpg?1783903780",manaCost:["B"]},{name:"Village Rites",typeLine:"Instant",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"42ed35e9-51cd-468a-86a9-9412553cf50d",imageUrl:"https://cards.scryfall.io/normal/front/4/2/42ed35e9-51cd-468a-86a9-9412553cf50d.jpg?1783908135",manaCost:["B"]},{name:"Grave Pact",typeLine:"Enchantment",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"f5a4970b-2ba6-4c91-a301-369369cdf360",imageUrl:"https://cards.scryfall.io/normal/front/f/5/f5a4970b-2ba6-4c91-a301-369369cdf360.jpg?1783915673",manaCost:["1","B","B","B"]},{name:"Animate Dead",typeLine:"Enchantment \u2014 Aura",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"cc0c2bab-4392-4e7b-9d14-2901f4ffbae8",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc0c2bab-4392-4e7b-9d14-2901f4ffbae8.jpg?1783903787",manaCost:["1","B"]},{name:"Reanimate",typeLine:"Sorcery",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"banned",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"368b6903-5fc4-43e7-bd44-46b8107c8bb4",imageUrl:"https://cards.scryfall.io/normal/front/3/6/368b6903-5fc4-43e7-bd44-46b8107c8bb4.jpg?1783909614",manaCost:["B"]},{name:"Gray Merchant of Asphodel",typeLine:"Creature \u2014 Zombie",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"00d001d0-fd29-4b7c-9d0e-9131b995f910",imageUrl:"https://cards.scryfall.io/normal/front/0/0/00d001d0-fd29-4b7c-9d0e-9131b995f910.jpg?1783909617",manaCost:["3","B","B"]},{name:"Bloodline Pretender",typeLine:"Artifact Creature \u2014 Shapeshifter",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"73f2d0bb-f6d6-4073-8959-31643f3b2bb6",imageUrl:"https://cards.scryfall.io/normal/front/7/3/73f2d0bb-f6d6-4073-8959-31643f3b2bb6.jpg?1783917119",manaCost:["3"]},{name:"Swords to Plowshares",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"4645eebf-c9fc-4ee7-b646-61dc1205b4b0",imageUrl:"https://cards.scryfall.io/normal/front/4/6/4645eebf-c9fc-4ee7-b646-61dc1205b4b0.jpg?1793111861",manaCost:["W"]},{name:"Path to Exile",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"cba7cf86-a9e7-4022-bb46-d9b0f136f3ca",imageUrl:"https://cards.scryfall.io/normal/front/c/b/cba7cf86-a9e7-4022-bb46-d9b0f136f3ca.jpg?1793197463",manaCost:["W"]},{name:"Wrath of God",typeLine:"Sorcery",colorIdentity:["W"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"1eac116d-bc78-4585-8b97-2775c3d0bdb4",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1eac116d-bc78-4585-8b97-2775c3d0bdb4.jpg?1793281330",manaCost:["2","W","W"]},{name:"Smothering Tithe",typeLine:"Enchantment",colorIdentity:["W"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"861b5889-0183-4bee-afeb-a4b2aa700a8e",imageUrl:"https://cards.scryfall.io/normal/front/8/6/861b5889-0183-4bee-afeb-a4b2aa700a8e.jpg?1783915712",manaCost:["3","W"]},{name:"Esper Sentinel",typeLine:"Artifact Creature \u2014 Human Soldier",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"f3537373-ef54-4578-9d05-6216420ee349",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3537373-ef54-4578-9d05-6216420ee349.jpg?1783926893",manaCost:["W"]},{name:"Generous Gift",typeLine:"Instant",colorIdentity:["W"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"c3f9b454-97e9-4c77-b37a-e974221ae385",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3f9b454-97e9-4c77-b37a-e974221ae385.jpg?1783903247",manaCost:["2","W"]},{name:"Enlightened Tutor",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"1c9675fb-1a89-420f-aea8-50e0642f549c",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1c9675fb-1a89-420f-aea8-50e0642f549c.jpg?1783918516",manaCost:["W"]},{name:"Teferi's Protection",typeLine:"Instant",colorIdentity:["W"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"483fa1cb-1e35-44f2-a143-98c0f107f5ca",imageUrl:"https://cards.scryfall.io/normal/front/4/8/483fa1cb-1e35-44f2-a143-98c0f107f5ca.jpg?1783921926",manaCost:["2","W"]},{name:"Lightning Bolt",typeLine:"Instant",colorIdentity:["R"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"7673784e-db4b-43a1-8d55-1bb9fc1e284f",imageUrl:"https://cards.scryfall.io/normal/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.jpg?1783903008",manaCost:["R"]},{name:"Chaos Warp",typeLine:"Instant",colorIdentity:["R"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"fb8d8106-b9bd-405c-886e-72fc301c65e1",imageUrl:"https://cards.scryfall.io/normal/front/f/b/fb8d8106-b9bd-405c-886e-72fc301c65e1.jpg?1787743253",manaCost:["2","R"]},{name:"Blasphemous Act",typeLine:"Sorcery",colorIdentity:["R"],cmc:9,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"7d4b1d44-126e-4987-9a9f-f0f9627a09cb",imageUrl:"https://cards.scryfall.io/normal/front/7/d/7d4b1d44-126e-4987-9a9f-f0f9627a09cb.jpg?1783903234",manaCost:["8","R"]},{name:"Jeska's Will",typeLine:"Sorcery",colorIdentity:["R"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"99e0c371-1024-4432-9fd9-3bc29c8d38e4",imageUrl:"https://cards.scryfall.io/normal/front/9/9/99e0c371-1024-4432-9fd9-3bc29c8d38e4.jpg?1783912996",manaCost:["2","R"]},{name:"Dockside Extortionist",typeLine:"Creature \u2014 Goblin Pirate",colorIdentity:["R"],cmc:2,layout:"normal",legalInCommander:!1,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"banned",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"9e2e3efb-75cb-430f-b9f4-cb58f3aeb91b",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e2e3efb-75cb-430f-b9f4-cb58f3aeb91b.jpg?1783921889",manaCost:["1","R"]},{name:"Faithless Looting",typeLine:"Sorcery",colorIdentity:["R"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"fc019ffa-4461-4f3d-ab8d-e4d20e77ca0c",imageUrl:"https://cards.scryfall.io/normal/front/f/c/fc019ffa-4461-4f3d-ab8d-e4d20e77ca0c.jpg?1783903774",manaCost:["R"]},{name:"Growth Spiral",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"4e518ba7-371d-4996-bebb-9f618e02db63",imageUrl:"https://cards.scryfall.io/normal/front/4/e/4e518ba7-371d-4996-bebb-9f618e02db63.jpg?1793281444",manaCost:["G","U"]},{name:"Mystic Snake",typeLine:"Creature \u2014 Snake",colorIdentity:["G","U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"2d4bacd1-b602-4bcc-9aea-1229949a7d20",imageUrl:"https://cards.scryfall.io/normal/front/2/d/2d4bacd1-b602-4bcc-9aea-1229949a7d20.jpg?1783935114",manaCost:["1","G","U","U"]},{name:"Kruphix, God of Horizons",typeLine:"Legendary Enchantment Creature \u2014 God",colorIdentity:["G","U"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"27427233-da58-45af-ade8-e0727929efaa",imageUrl:"https://cards.scryfall.io/normal/front/2/7/27427233-da58-45af-ade8-e0727929efaa.jpg?1783939404",manaCost:["3","G","U"]},{name:"Tatyova, Benthic Druid",typeLine:"Legendary Creature \u2014 Merfolk Druid",colorIdentity:["G","U"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"eabc978a-0666-472d-bdc6-d4b29d29eca4",imageUrl:"https://cards.scryfall.io/normal/front/e/a/eabc978a-0666-472d-bdc6-d4b29d29eca4.jpg?1783909051",manaCost:["3","G","U"]},{name:"Pest Infestation",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"c9b8626d-d3d8-4460-9adf-112f48f173f6",imageUrl:"https://cards.scryfall.io/normal/front/c/9/c9b8626d-d3d8-4460-9adf-112f48f173f6.jpg?1783903762",manaCost:["X","X","G"]},{name:"Deathrite Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"banned",legacy:"banned",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"cfdb1c47-14be-491f-88b3-bed03489dbc5",imageUrl:"https://cards.scryfall.io/normal/front/c/f/cfdb1c47-14be-491f-88b3-bed03489dbc5.jpg?1783913292",manaCost:["BG"]},{name:"Grim Flayer",typeLine:"Creature \u2014 Human Warrior",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"b29e5af4-feb6-485a-a631-bfc42fa1b13a",imageUrl:"https://cards.scryfall.io/normal/front/b/2/b29e5af4-feb6-485a-a631-bfc42fa1b13a.jpg?1783909593",manaCost:["B","G"]},{name:"Meren of Clan Nel Toth",typeLine:"Legendary Creature \u2014 Human Shaman",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"508b1442-bf2c-4ad6-9bcf-bd894e081ab6",imageUrl:"https://cards.scryfall.io/normal/front/5/0/508b1442-bf2c-4ad6-9bcf-bd894e081ab6.jpg?1783907026",manaCost:["2","B","G"]},{name:"Glissa, the Traitor",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"755e0fbf-4f00-4b05-a535-27e78e96d6b6",imageUrl:"https://cards.scryfall.io/normal/front/7/5/755e0fbf-4f00-4b05-a535-27e78e96d6b6.jpg?1783941371",manaCost:["B","G","G"]},{name:"Baleful Strix",typeLine:"Artifact Creature \u2014 Bird",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"be8439e6-f779-49f0-806a-b04995697a6a",imageUrl:"https://cards.scryfall.io/normal/front/b/e/be8439e6-f779-49f0-806a-b04995697a6a.jpg?1783911902",manaCost:["U","B"]},{name:"Notion Thief",typeLine:"Creature \u2014 Human Rogue",colorIdentity:["B","U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"f675f509-4343-4568-96dd-265626cb6c2b",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f675f509-4343-4568-96dd-265626cb6c2b.jpg?1783929456",manaCost:["2","U","B"]},{name:"Tasigur, the Golden Fang",typeLine:"Legendary Creature \u2014 Human Shaman",colorIdentity:["B","G","U"],cmc:6,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"175ad810-3cdd-43c7-99a9-8a2e8ad6dbae",imageUrl:"https://cards.scryfall.io/normal/front/1/7/175ad810-3cdd-43c7-99a9-8a2e8ad6dbae.jpg?1783907079",manaCost:["5","B"]},{name:"Muldrotha, the Gravetide",typeLine:"Legendary Creature \u2014 Elemental Avatar",colorIdentity:["B","G","U"],cmc:6,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"705b4d97-2f50-47f7-9053-d748f4337553",imageUrl:"https://cards.scryfall.io/normal/front/7/0/705b4d97-2f50-47f7-9053-d748f4337553.jpg?1783904538",manaCost:["3","B","G","U"]},{name:"Sultai Charm",typeLine:"Instant",colorIdentity:["B","G","U"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"72af6c1f-33a0-4e02-95b7-74ecaa6a6d87",imageUrl:"https://cards.scryfall.io/normal/front/7/2/72af6c1f-33a0-4e02-95b7-74ecaa6a6d87.jpg?1783921405",manaCost:["B","G","U"]},{name:"Kaya's Guile",typeLine:"Instant",colorIdentity:["B","W"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"179bd74b-c458-49d6-90ac-6075454e43dd",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179bd74b-c458-49d6-90ac-6075454e43dd.jpg?1783933081",manaCost:["1","W","B"]}];var Vy="symbols";function ts(e){return`cards/${e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}.jpg`}var Hy=$y.map(e=>({...e,imageUrl:ts(e.name)})),Tw=8,zw=150,Wy=async e=>{await new Promise(a=>setTimeout(a,zw));let t=En(e);return{kind:"ok",results:Hy.filter(a=>a.name.toLowerCase().includes(t)).slice(0,Tw).map((a,n)=>({cardId:n+1,namePrimary:a.name}))}};function uu(e){let t=Hy.find(a=>a.name===e);return t?{status:"ok",card:t}:{status:"not-found"}}async function Ky(e){return Object.fromEntries(e.map(t=>[t,uu(t)]))}var Zy=[{id:"demo-card-1",name:"Thranduil, the Elvenking",quantity:1,zone:"comandante",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a5e6ce576a18-nahbe-14lpz-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Thranduil, the Elvenking",enrichment:{name:"Thranduil, the Elvenking",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"fe2fe8fa-3b99-44c1-bab9-922e5c864952",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2fe8fa-3b99-44c1-bab9-922e5c864952.jpg?1784377043",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-2",name:"Dawnhand Dissident",quantity:1,zone:"mainDeck",pageLowestPrice:2.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c3178a824f-n5dg4-34lc6-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["B"],pageNamePt:"Dawnhand Dissident",enrichment:{name:"Dawnhand Dissident",typeLine:"Creature \u2014 Elf Warlock",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6ac1f765-f348-4813-88dc-26376e0f3f33",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ac1f765-f348-4813-88dc-26376e0f3f33.jpg?1783904467",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-3",name:"Fyndhorn Elves",quantity:1,zone:"mainDeck",pageLowestPrice:12.72,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db19d576c5-pa1v2-m1asz-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Fyndhorn",enrichment:{name:"Fyndhorn Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"450744cf-7eba-491b-97b0-ca80c6368bbb",imageUrl:"https://cards.scryfall.io/normal/front/4/5/450744cf-7eba-491b-97b0-ca80c6368bbb.jpg?1783928794",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-4",name:"Llanowar Elves",quantity:1,zone:"mainDeck",pageLowestPrice:.96,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176b3c7234-84n3j-mgl3x-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Llanowar",enrichment:{name:"Llanowar Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6a0b230b-d391-4998-a3f7-7b158a0ec2cd",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a0b230b-d391-4998-a3f7-7b158a0ec2cd.jpg?1783909057",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-5",name:"Elvish Mystic",quantity:1,zone:"mainDeck",pageLowestPrice:1.83,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd91dc56523-83j79-rz270-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["G"],pageNamePt:"M\xEDstico \xC9lfico",enrichment:{name:"Elvish Mystic",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"08b9a296-3b76-4f8f-9d71-7c9af92bb3b4",imageUrl:"https://cards.scryfall.io/normal/front/0/8/08b9a296-3b76-4f8f-9d71-7c9af92bb3b4.jpg?1785647413",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-6",name:"Quirion Ranger",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db2488f455-d0zf6-umfa2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Patrulheiro Quirion",enrichment:{name:"Quirion Ranger",typeLine:"Creature \u2014 Elf Ranger",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"320fdf89-e158-41c5-b0bf-fee9dec36a75",imageUrl:"https://cards.scryfall.io/normal/front/3/2/320fdf89-e158-41c5-b0bf-fee9dec36a75.jpg?1783926781",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-7",name:"Devoted Druid",quantity:1,zone:"mainDeck",pageLowestPrice:5.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68bbac398-9cnpj-a0etr-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida Devotado",enrichment:{name:"Devoted Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"22589a81-3ea8-4e78-98c9-c015e7539cf9",imageUrl:"https://cards.scryfall.io/normal/front/2/2/22589a81-3ea8-4e78-98c9-c015e7539cf9.jpg?1783904550",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-8",name:"Incubation Druid",quantity:1,zone:"mainDeck",pageLowestPrice:3.38,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d23566f82-63k1j-tmajh-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida da Incuba\xE7\xE3o",enrichment:{name:"Incubation Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d",imageUrl:"https://cards.scryfall.io/normal/front/b/3/b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d.jpg?1783917139",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-9",name:"Iron-Shield Elf",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c317e2fabd-d5821-xyzr0-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Iron-Shield Elf",enrichment:{name:"Iron-Shield Elf",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9e0140b2-0185-4adb-b365-2611ce89a0e2",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e0140b2-0185-4adb-b365-2611ce89a0e2.jpg?1783904461",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-10",name:"Muse Seeker",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d3f32a50749-v0ear-b7k3v-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Muse Seeker",enrichment:{name:"Muse Seeker",typeLine:"Creature \u2014 Elf Wizard",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"71cb4a6b-b500-4b28-bcdb-ec4188242f39",imageUrl:"https://cards.scryfall.io/normal/front/7/1/71cb4a6b-b500-4b28-bcdb-ec4188242f39.jpg?1783903688",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-11",name:"Priest of Titania",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66312e3d6622b-kmot7-16n0h-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Sacerdote de Tit\xE2nia",enrichment:{name:"Priest of Titania",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"eb11921b-1b28-483f-a707-4de21a6daa31",imageUrl:"https://cards.scryfall.io/normal/front/e/b/eb11921b-1b28-483f-a707-4de21a6daa31.jpg?1783911212",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-12",name:"Woodland Weavemaster",quantity:1,zone:"mainDeck",pageLowestPrice:.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6910417af8f-283uy-i6q58-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Woodland Weavemaster",enrichment:{name:"Woodland Weavemaster",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"fe2b4bcf-56de-44d3-83af-aeb27f82c25e",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2b4bcf-56de-44d3-83af-aeb27f82c25e.jpg?1785237990",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-13",name:"Elvish Harbinger",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db167564a9-tkw4f-5px6g-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Anunciadora \xC9lfica",enrichment:{name:"Elvish Harbinger",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"78db70ff-f68c-474a-9785-12a71be4f699",imageUrl:"https://cards.scryfall.io/normal/front/7/8/78db70ff-f68c-474a-9785-12a71be4f699.jpg?1783938774",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-14",name:"Elvish Archdruid",quantity:1,zone:"mainDeck",pageLowestPrice:3.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/6721757b8e260-zeb93-wyxj2-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Arqueodruida Elfo",enrichment:{name:"Elvish Archdruid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"006ff5a3-355b-4a7d-b402-bb3c8d32a585",imageUrl:"https://cards.scryfall.io/normal/front/0/0/006ff5a3-355b-4a7d-b402-bb3c8d32a585.jpg?1785497593",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-15",name:"Timberwatch Elf",quantity:1,zone:"mainDeck",pageLowestPrice:11.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479837/600ff139e7086-r75oz-qlb4o-2041509598600ff139e70e5.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Elfo Vigia dos Pinheiros",enrichment:{name:"Timberwatch Elf",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"38807f17-1cf2-4736-ad10-df6c8b1a9f55",imageUrl:"https://cards.scryfall.io/normal/front/3/8/38807f17-1cf2-4736-ad10-df6c8b1a9f55.jpg?1783928309",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-16",name:"Ezuri, Renegade Leader",quantity:1,zone:"mainDeck",pageLowestPrice:29.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/179141/5f42440dc788f-xocme8-50v8tr-a3c65c2974270fd093ee8a9bf8ae7d0b.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Ezuri, L\xEDder Renegado",enrichment:{name:"Ezuri, Renegade Leader",typeLine:"Legendary Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"8a448dbf-08a1-4145-a4b2-0265cc9f2e53",imageUrl:"https://cards.scryfall.io/normal/front/8/a/8a448dbf-08a1-4145-a4b2-0265cc9f2e53.jpg?1783935094",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-17",name:"Glissa Sunslayer",quantity:1,zone:"mainDeck",pageLowestPrice:5.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68dbcdef8-pwxiz-xae2c-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Glissa, Matadora do Sol",enrichment:{name:"Glissa Sunslayer",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"682b1b62-338a-49d1-9d4e-2d8ee2e6fc76",imageUrl:"https://cards.scryfall.io/normal/front/6/8/682b1b62-338a-49d1-9d4e-2d8ee2e6fc76.jpg?1783904544",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-18",name:"Marwyn, the Nurturer",quantity:1,zone:"mainDeck",pageLowestPrice:22.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176d57b0e4-w7jr0-6ylq1-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Marwyn, a Nutriz",enrichment:{name:"Marwyn, the Nurturer",typeLine:"Legendary Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"aad61d99-5c8e-47b7-ab1a-e70905f59205",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aad61d99-5c8e-47b7-ab1a-e70905f59205.jpg?1783928311",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-19",name:"Imperious Perfect",quantity:1,zone:"mainDeck",pageLowestPrice:1.02,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480138/637d14286ecf8-dj1ca-g2mfk-876114171637d14286ed45.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Perfeita Imperiosa",enrichment:{name:"Imperious Perfect",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"83b4a09f-ea53-42b4-a41a-4299192a6fd3",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83b4a09f-ea53-42b4-a41a-4299192a6fd3.jpg?1783908890",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-20",name:"Reclamation Sage",quantity:1,zone:"mainDeck",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545fc08375-5l0gb-sfnym-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"S\xE1bio da Reivindica\xE7\xE3o",enrichment:{name:"Reclamation Sage",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1918ea65-ab7f-4d40-97fd-a656c892a2a1",imageUrl:"https://cards.scryfall.io/normal/front/1/9/1918ea65-ab7f-4d40-97fd-a656c892a2a1.jpg?1783909055",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-21",name:"Greenhilt Trainee",quantity:1,zone:"mainDeck",pageLowestPrice:.08,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/176/626c500404cb0-wxy8r-xjk69-62069934626c500404cfa.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Aprendiz de Punho Verde",enrichment:{name:"Greenhilt Trainee",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"370f8ef5-c809-43cc-903a-077fad33cd30",imageUrl:"https://cards.scryfall.io/normal/front/3/7/370f8ef5-c809-43cc-903a-077fad33cd30.jpg?1783941301",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-22",name:"Jarad, Golgari Lich Lord",quantity:1,zone:"mainDeck",pageLowestPrice:2.51,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc3d4d988-vq1kh-dof0e-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","B","G","G"],pageNamePt:"Jarad, Senhor Lich dos Golgari",enrichment:{name:"Jarad, Golgari Lich Lord",typeLine:"Legendary Creature \u2014 Zombie Elf",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"6870b355-e53d-4fa2-887b-0f0445bcd9c5",imageUrl:"https://cards.scryfall.io/normal/front/6/8/6870b355-e53d-4fa2-887b-0f0445bcd9c5.jpg?1783907026",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-23",name:"Lathril, Blade of the Elves",quantity:1,zone:"mainDeck",pageLowestPrice:6,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545c2ef3bb-a8jns-iu4rq-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Lathril, Espada dos Elfos",enrichment:{name:"Lathril, Blade of the Elves",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"8d4e5480-a287-4a25-b855-a26dae555b1c",imageUrl:"https://cards.scryfall.io/normal/front/8/d/8d4e5480-a287-4a25-b855-a26dae555b1c.jpg?1783909053",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-24",name:"Immaculate Magistrate",quantity:1,zone:"mainDeck",pageLowestPrice:2.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479823/5f9aded88f53c-awem6-uf89w-5669286755f9aded88f583.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Magistrado Imaculado",enrichment:{name:"Immaculate Magistrate",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d9208db8-1ba5-4f9c-90a4-03e377ae6f86",imageUrl:"https://cards.scryfall.io/normal/front/d/9/d9208db8-1ba5-4f9c-90a4-03e377ae6f86.jpg?1783928793",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-25",name:"Shadowheart, Dark Justiciar",quantity:1,zone:"mainDeck",pageLowestPrice:1.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479911/6287b7f6f048f-qz01e-jz6pw-18795836056287b7f6f04e1.jpg",pageManaCostSymbols:["3","B"],pageNamePt:"Sombralma, Justiciar Sombria",enrichment:{name:"Shadowheart, Dark Justiciar",typeLine:"Legendary Creature \u2014 Human Elf Cleric",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"13a0913d-776b-4ef8-adef-8861349df2b5",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13a0913d-776b-4ef8-adef-8861349df2b5.jpg?1783922752",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-26",name:"Yeva, Nature's Herald",quantity:1,zone:"mainDeck",pageLowestPrice:3.8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480402/6578ede2d4034-5lgtr-5wd30-9acbf35a50f4c1ad14351c9f25b1e71c.jpg",pageManaCostSymbols:["2","G","G"],pageNamePt:"Yeva, Arauto da Natureza",enrichment:{name:"Yeva, Nature's Herald",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"67ff9ba3-cd2b-4970-b4da-22104b10a4a4",imageUrl:"https://cards.scryfall.io/normal/front/6/7/67ff9ba3-cd2b-4970-b4da-22104b10a4a4.jpg?1783913297",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-27",name:"Underrealm Lich",quantity:1,zone:"mainDeck",pageLowestPrice:12.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480400/65b043858c8e4-vj8a3-go1q7-bfea4236c6d6078eec442ec802605fc9.jpg",pageManaCostSymbols:["3","B","G"],pageNamePt:"Lich do Reino Subterr\xE2neo",enrichment:{name:"Underrealm Lich",typeLine:"Creature \u2014 Zombie Elf Shaman",colorIdentity:["B","G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"30c94b1b-35be-4c98-b279-80d95b28201e",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30c94b1b-35be-4c98-b279-80d95b28201e.jpg?1783912513",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-28",name:"Maralen, Fae Ascendant",quantity:1,zone:"mainDeck",pageLowestPrice:1.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696007ac0366e-69j2v-s063z-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Maralen, Fae Ascendant",enrichment:{name:"Maralen, Fae Ascendant",typeLine:"Legendary Creature \u2014 Elf Faerie Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"c50f5408-5b5c-41dc-807e-136233403a09",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c50f5408-5b5c-41dc-807e-136233403a09.jpg?1783904406",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-29",name:"Selfless Safewright",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d7295dcea9-rvxkh-yi75r-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["3","G","G"],pageNamePt:"Selfless Safewright",enrichment:{name:"Selfless Safewright",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"ac95b1c3-9eb2-4f80-bb32-72b36817d622",imageUrl:"https://cards.scryfall.io/normal/front/a/c/ac95b1c3-9eb2-4f80-bb32-72b36817d622.jpg?1783904421",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-30",name:"Disciple of Freyalise",quantity:1,zone:"mainDeck",pageLowestPrice:10.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664e55891239a-s6ueb-fpbyx-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["3","G","G","G"],pageNamePt:"Disc\xEDpula de Freyalise",enrichment:{name:"Disciple of Freyalise // Garden of Freyalise",typeLine:"Creature \u2014 Elf Druid // Land",colorIdentity:["G"],cmc:6,layout:"modal_dfc",legalInCommander:!0,scryfallId:"a8e9ea5a-5e10-4b77-baef-0352ff035483",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e9ea5a-5e10-4b77-baef-0352ff035483.jpg?1783911228",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-31",name:"Thranduil, Sindarin Liege // Silvan Rally",quantity:1,zone:"mainDeck",pageLowestPrice:.66,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6bc1b255414-57fxh-jhilr-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","GU","GU","1","GU","GU"],pageNamePt:"Thranduil, Sindarin Liege // Silvan Rally",enrichment:{name:"Thranduil, Sindarin Liege // Silvan Rally",typeLine:"Legendary Creature \u2014 Elf Noble // Sorcery \u2014 Adventure",colorIdentity:["G","U"],cmc:4,layout:"adventure",legalInCommander:!0,scryfallId:"481870ee-d1f7-421b-86e1-570ea933bbbc",imageUrl:"https://cards.scryfall.io/normal/front/4/8/481870ee-d1f7-421b-86e1-570ea933bbbc.jpg?1785412747",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-32",name:"Tyvar, Jubilant Brawler",quantity:1,zone:"mainDeck",pageLowestPrice:12.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480158/63d3ad9f1ff41-vsiet-datmu-95760902263d3ad9f1ff8c.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Tyvar, Lutador Jubiloso",enrichment:{name:"Tyvar, Jubilant Brawler",typeLine:"Legendary Planeswalker \u2014 Tyvar",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"66605fe1-9a20-4c95-b53e-1249cedb978b",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66605fe1-9a20-4c95-b53e-1249cedb978b.jpg?1783917995",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-33",name:"Louisoix's Sacrifice",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480676/683601d96fff3-7lkvi-3mvya-4367d22280db62c2ddd45a0a84121d3e.jpg",pageManaCostSymbols:["U"],pageNamePt:"Louisoix's Sacrifice",enrichment:{name:"Louisoix's Sacrifice",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"4a6976f2-0bd5-449a-8fcf-f5a732ce22c1",imageUrl:"https://cards.scryfall.io/normal/front/4/a/4a6976f2-0bd5-449a-8fcf-f5a732ce22c1.jpg?1783906634",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-34",name:"Revitalizing Repast",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664f9468cadea-r9h3z-t42cp-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["BG"],pageNamePt:"Refei\xE7\xE3o Revitalizante",enrichment:{name:"Revitalizing Repast // Old-Growth Grove",typeLine:"Instant // Land",colorIdentity:["B","G"],cmc:1,layout:"modal_dfc",legalInCommander:!0,scryfallId:"03522b6b-31ec-4126-8885-5dbb2248688b",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03522b6b-31ec-4126-8885-5dbb2248688b.jpg?1783911227",producedMana:["B","G"]},enrichmentStatus:"ok"},{id:"demo-card-35",name:"Reclaim",quantity:1,zone:"mainDeck",pageLowestPrice:.09,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/44411/6307ce500bd0b-o8c2g-i0x5w-9060405716307ce500bd52.jpg",pageManaCostSymbols:["G"],pageNamePt:"Restituir",enrichment:{name:"Reclaim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9",imageUrl:"https://cards.scryfall.io/normal/front/8/8/88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9.jpg?1783938318",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-36",name:"Golgari Charm",quantity:1,zone:"mainDeck",pageLowestPrice:.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db323c213d-kmw70-hpi54-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Amuleto Golgari",enrichment:{name:"Golgari Charm",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9d467e61-bbec-4cea-bd5d-f10555910c9d",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9d467e61-bbec-4cea-bd5d-f10555910c9d.jpg?1783933777",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-37",name:"Arcane Denial",quantity:1,zone:"mainDeck",pageLowestPrice:9.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b115af25b3-rl2h5-cqist-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Contradi\xE7\xE3o Arcana",enrichment:{name:"Arcane Denial",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"5eb843ef-b223-40d0-a461-54b16d188d0e",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5eb843ef-b223-40d0-a461-54b16d188d0e.jpg?1783903242",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-38",name:"Counterspell",quantity:1,zone:"mainDeck",pageLowestPrice:8.81,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66df474525acc-6ejt7-ag1t9-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["U","U"],pageNamePt:"Contram\xE1gica",enrichment:{name:"Counterspell",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4f616706-ec97-4923-bb1e-11a69fbaa1f8",imageUrl:"https://cards.scryfall.io/normal/front/4/f/4f616706-ec97-4923-bb1e-11a69fbaa1f8.jpg?1783909630",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-39",name:"Abrupt Decay",quantity:1,zone:"mainDeck",pageLowestPrice:6.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480450/660c491e03d24-q04s9-h7xc8-eb39f987dd81dad7a11eb7db0dd02d75.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Degenera\xE7\xE3o Abrupta",enrichment:{name:"Abrupt Decay",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a8e328c6-3a84-49cf-a1a3-1d1e5373d274",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e328c6-3a84-49cf-a1a3-1d1e5373d274.jpg?1783936626",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-40",name:"Exsanguinate",quantity:1,zone:"mainDeck",pageLowestPrice:3.44,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d1f67b855-974zb-2oxwc-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["X","B","B"],pageNamePt:"Dessangrar",enrichment:{name:"Exsanguinate",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"f11d7311-4066-4a5d-ba28-9857fa707a0b",imageUrl:"https://cards.scryfall.io/normal/front/f/1/f11d7311-4066-4a5d-ba28-9857fa707a0b.jpg?1783909073",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-41",name:"Mana Leak",quantity:1,zone:"mainDeck",pageLowestPrice:.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b5d71e7bc14-stxrd-r2w9s-198835229162b5d71e7bc5b.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Fuga de Mana",enrichment:{name:"Mana Leak",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"179236d9-6fe2-4db6-bdfb-f851e8d531a2",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179236d9-6fe2-4db6-bdfb-f851e8d531a2.jpg?1783921915",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-42",name:"Midnight Tilling",quantity:1,zone:"mainDeck",pageLowestPrice:.1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695eabd973a33-6rsg3-te8vf-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Midnight Tilling",enrichment:{name:"Midnight Tilling",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"c5112bbf-752c-41e7-9c61-4c81e6a77463",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c5112bbf-752c-41e7-9c61-4c81e6a77463.jpg?1783904434",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-43",name:"Negate",quantity:1,zone:"mainDeck",pageLowestPrice:.05,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480900/69962818158ac-trmja-qbvey-80df8cb6bc679d01878360ae57f00e66.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Negar",enrichment:{name:"Negate",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"52d58fe4-6070-4022-9cd7-c35a11b44525",imageUrl:"https://cards.scryfall.io/normal/front/5/2/52d58fe4-6070-4022-9cd7-c35a11b44525.jpg?1783904112",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-44",name:"Lose Focus",quantity:1,zone:"mainDeck",pageLowestPrice:1.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b68ab209ecd-lcr49-j0mzw-210258255160b68ab209f24.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Perder o Foco",enrichment:{name:"Lose Focus",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"985bdb0c-ce6c-4506-8163-76f3b2fdf5fb",imageUrl:"https://cards.scryfall.io/normal/front/9/8/985bdb0c-ce6c-4506-8163-76f3b2fdf5fb.jpg?1783926877",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-45",name:"Tear Asunder",quantity:1,zone:"mainDeck",pageLowestPrice:2.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480784/686ec36d82091-dhybx-va6le-785a38bd45ce1afce3437167387b001b.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Rasgar em Dois",enrichment:{name:"Tear Asunder",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"e408c673-4a1f-45db-827a-75c501e1b3d6",imageUrl:"https://cards.scryfall.io/normal/front/e/4/e408c673-4a1f-45db-827a-75c501e1b3d6.jpg?1783906030",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-46",name:"Grisly Salvage",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc26a8e66-fknqr-gwvd4-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Salvamento Macabro",enrichment:{name:"Grisly Salvage",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"12a90f7a-28df-4017-b221-0e9234ff74a7",imageUrl:"https://cards.scryfall.io/normal/front/1/2/12a90f7a-28df-4017-b221-0e9234ff74a7.jpg?1783907026",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-47",name:"Spider-Sense",quantity:1,zone:"mainDeck",pageLowestPrice:5.85,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480791/68b895ff98723-g7pvb-y8crs-3d26f9e7d29eaf5309e20e3f9fb4ce8d.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Spider-Sense",enrichment:{name:"Spider-Sense",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4499a25b-f4a5-4f2c-9ebd-bc68c7840b39",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4499a25b-f4a5-4f2c-9ebd-bc68c7840b39.jpg?1783905348",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-48",name:"Assassin's Trophy",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd9209b4d71-awurs-urlp8-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Trof\xE9u do Assassino",enrichment:{name:"Assassin's Trophy",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03.jpg?1783903757",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-49",name:"Dihada's Ploy",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b79e105afdd-tj2x0-98eo0-35850437960b79e105b036.jpg",pageManaCostSymbols:["1","U","B"],pageNamePt:"Ardil de Dihada",enrichment:{name:"Dihada's Ploy",typeLine:"Instant",colorIdentity:["B","U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9091e8dc-b546-4b74-9dc9-aef55f60d13a",imageUrl:"https://cards.scryfall.io/normal/front/9/0/9091e8dc-b546-4b74-9dc9-aef55f60d13a.jpg?1783926818",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-50",name:"Frantic Search",quantity:1,zone:"mainDeck",pageLowestPrice:8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480850/690bc549c5d2b-a6gsn-ajns2-fe263100baf80c78de94db91c0de5646.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Busca Fren\xE9tica",enrichment:{name:"Frantic Search",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"d8c5e52d-57ae-464b-8860-7dd39ebfef64",imageUrl:"https://cards.scryfall.io/normal/front/d/8/d8c5e52d-57ae-464b-8860-7dd39ebfef64.jpg?1783904806",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-51",name:"Confusticate and Bebother",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6ce655afc1b-ckrh0-y3841-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Confusticate and Bebother",enrichment:{name:"Confusticate and Bebother",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9de48690-e5ae-495a-addf-305f1db7ec21",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9de48690-e5ae-495a-addf-305f1db7ec21.jpg?1785496428",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-52",name:"Unwind",quantity:1,zone:"mainDeck",pageLowestPrice:3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/425127/5f42441739526-o9vz0f-qd1vfm-32bb90e8976aab5298d5da10fe66f21d.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Desenrolar",enrichment:{name:"Unwind",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"97da6607-9131-4f8b-8af3-63439a59b78b",imageUrl:"https://cards.scryfall.io/normal/front/9/7/97da6607-9131-4f8b-8af3-63439a59b78b.jpg?1783935018",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-53",name:"Dina's Guidance",quantity:1,zone:"mainDeck",pageLowestPrice:5.59,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d9428ee68d6-zdky5-thf8z-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Dina's Guidance",enrichment:{name:"Dina's Guidance",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"775c1e50-08a4-413f-ab0f-f1c2a79cfe94",imageUrl:"https://cards.scryfall.io/normal/front/7/7/775c1e50-08a4-413f-ab0f-f1c2a79cfe94.jpg?1783903646",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-54",name:"Buried Alive",quantity:1,zone:"mainDeck",pageLowestPrice:5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dacc66011e-e3y9j-mwlj2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Enterrado Vivo",enrichment:{name:"Buried Alive",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"76878b19-2916-4f3f-bee5-20846bc9e2db",imageUrl:"https://cards.scryfall.io/normal/front/7/6/76878b19-2916-4f3f-bee5-20846bc9e2db.jpg?1783911216",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-55",name:"Eldritch Evolution",quantity:1,zone:"mainDeck",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480623/67802efc09f3a-jg2x9-2w3xr-09935ff09e9040d2364f5de8eec7de52.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Evolu\xE7\xE3o Arcana",enrichment:{name:"Eldritch Evolution",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"606caf13-c0d3-4a61-9a1a-32f13b6448ab",imageUrl:"https://cards.scryfall.io/normal/front/6/0/606caf13-c0d3-4a61-9a1a-32f13b6448ab.jpg?1783908101",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-56",name:"Beast Within",quantity:1,zone:"mainDeck",pageLowestPrice:5.24,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b5128bc0b4-0c49l-8x2y7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Fera Interior",enrichment:{name:"Beast Within",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"400b43aa-c1d2-4435-b863-061f43889422",imageUrl:"https://cards.scryfall.io/normal/front/4/0/400b43aa-c1d2-4435-b863-061f43889422.jpg?1783903232",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-57",name:"Putrefy",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68eb51314-l06ko-rcapj-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Putrificar",enrichment:{name:"Putrefy",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc.jpg?1783904538",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-58",name:"Thirst for Discovery",quantity:1,zone:"mainDeck",pageLowestPrice:.39,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479876/6182cfc54c821-estij-s1h82-20362979276182cfc54c865.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Descoberta",enrichment:{name:"Thirst for Discovery",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1ea179e9-9c0d-46c1-9ee8-60be68e1f79c",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ea179e9-9c0d-46c1-9ee8-60be68e1f79c.jpg?1783924880",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-59",name:"Windfall",quantity:1,zone:"mainDeck",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dac7cc5a3a-rbmz6-zxb2r-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sorte Inesperada",enrichment:{name:"Windfall",typeLine:"Sorcery",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ce7113b-08f7-4584-b65f-a7b5caa90c2f",imageUrl:"https://cards.scryfall.io/normal/front/9/c/9ce7113b-08f7-4584-b65f-a7b5caa90c2f.jpg?1783911933",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-60",name:"Thirst for Identity",quantity:1,zone:"mainDeck",pageLowestPrice:.13,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696142e0663fe-4xvnb-crev4-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Thirst for Identity",enrichment:{name:"Thirst for Identity",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"c3949f8c-d1c5-45c2-80ed-a57f4f9af86e",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3949f8c-d1c5-45c2-80ed-a57f4f9af86e.jpg?1783904479",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-61",name:"Fact or Fiction",quantity:1,zone:"mainDeck",pageLowestPrice:.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480300/64e7a240d6b2b-jzy5w-e6z3g-185354827564e7a240d6b6a.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"Fato ou Fic\xE7\xE3o",enrichment:{name:"Fact or Fiction",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"04588d2f-9e90-4f83-b85e-67e4bc222a62",imageUrl:"https://cards.scryfall.io/normal/front/0/4/04588d2f-9e90-4f83-b85e-67e4bc222a62.jpg?1783915701",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-62",name:"Jarad's Orders",quantity:1,zone:"mainDeck",pageLowestPrice:1.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/326/62714f6edb704-50djm-yns81-145543165562714f6edb74b.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Ordens de Jarad",enrichment:{name:"Jarad's Orders",typeLine:"Sorcery",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"c59171ce-7dc6-4dd9-a124-3c2c3028d93d",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c59171ce-7dc6-4dd9-a124-3c2c3028d93d.jpg?1783940337",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-63",name:"Diabolic Tutor",quantity:1,zone:"mainDeck",pageLowestPrice:2.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dad026d2e6-nxh97-dplxg-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B","B"],pageNamePt:"Tutor Diab\xF3lico",enrichment:{name:"Diabolic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d650dd8c-edd8-44e4-ae95-aaaf84557a72",imageUrl:"https://cards.scryfall.io/normal/front/d/6/d650dd8c-edd8-44e4-ae95-aaaf84557a72.jpg?1783936288",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-64",name:"Harmonized Crescendo",quantity:1,zone:"mainDeck",pageLowestPrice:1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d729101702-1mxdo-4rlqb-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["4","U","U"],pageNamePt:"Harmonized Crescendo",enrichment:{name:"Harmonized Crescendo",typeLine:"Instant",colorIdentity:["U"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"2715e0c0-9913-4bea-9a42-ad1164f6130a",imageUrl:"https://cards.scryfall.io/normal/front/2/7/2715e0c0-9913-4bea-9a42-ad1164f6130a.jpg?1783904488",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-65",name:"Kindred Dominance",quantity:1,zone:"mainDeck",pageLowestPrice:19.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1168ee48e-295zn-wvrj7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["5","B","B"],pageNamePt:"Domin\xE2ncia da Estirpe",enrichment:{name:"Kindred Dominance",typeLine:"Sorcery",colorIdentity:["B"],cmc:7,layout:"normal",legalInCommander:!0,scryfallId:"f6cd7c08-f5d4-4bdc-a254-809d900b0fc3",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f6cd7c08-f5d4-4bdc-a254-809d900b0fc3.jpg?1783903243",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-66",name:"Dig Through Time",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd914f13066-l309u-s5bk7-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["6","U","U"],pageNamePt:"Revirar o Tempo",enrichment:{name:"Dig Through Time",typeLine:"Instant",colorIdentity:["U"],cmc:8,layout:"normal",legalInCommander:!0,scryfallId:"020939d6-72f0-4aa0-9ac2-d16cc896cd7f",imageUrl:"https://cards.scryfall.io/normal/front/0/2/020939d6-72f0-4aa0-9ac2-d16cc896cd7f.jpg?1783903792",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-67",name:"Sol Ring",quantity:1,zone:"mainDeck",pageLowestPrice:7.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e060f84-sencv-to1e9-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["1"],pageNamePt:"Anel Solar",enrichment:{name:"Sol Ring",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"91fdb56b-54d5-4272-8319-505ff987fe9b",imageUrl:"https://cards.scryfall.io/normal/front/9/1/91fdb56b-54d5-4272-8319-505ff987fe9b.jpg?1783903215",producedMana:["C"]},enrichmentStatus:"ok"},{id:"demo-card-68",name:"Swiftfoot Boots",quantity:1,zone:"mainDeck",pageLowestPrice:11.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b128467b04-qug4s-1u5do-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Botas P\xE9-ligeiro",enrichment:{name:"Swiftfoot Boots",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"03f7e9fc-8e59-45c1-90fc-1d04d929b292",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03f7e9fc-8e59-45c1-90fc-1d04d929b292.jpg?1785759388",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-69",name:"Lightning Greaves",quantity:1,zone:"mainDeck",pageLowestPrice:24.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1273828fb-g2zxj-6ln8s-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Grevas Faiscantes",enrichment:{name:"Lightning Greaves",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b61634ae-05be-4b56-8ebb-9d4ade902e42",imageUrl:"https://cards.scryfall.io/normal/front/b/6/b61634ae-05be-4b56-8ebb-9d4ade902e42.jpg?1783903217",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-70",name:"Arcane Signet",quantity:1,zone:"mainDeck",pageLowestPrice:4.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90dea71cc-zfsq6-2lsrw-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["2"],pageNamePt:"Sinete Arcano",enrichment:{name:"Arcane Signet",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd.jpg?1783903222",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-71",name:"Umbral Mantle",quantity:1,zone:"mainDeck",pageLowestPrice:36.79,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/186/5f424339d123d-3o9md4-r6cyk9-eda80a3d5b344bc40f3bc04f65b7a357.jpg",pageManaCostSymbols:["3"],pageNamePt:"Manto Umbral",enrichment:{name:"Umbral Mantle",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"10e35711-aec9-4024-a2a6-9efff8c71df2",imageUrl:"https://cards.scryfall.io/normal/front/1/0/10e35711-aec9-4024-a2a6-9efff8c71df2.jpg?1783942708",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-72",name:"Wirewood Lodge",quantity:1,zone:"mainDeck",pageLowestPrice:15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/205/5f424345c959f-c06b39-6bl8fz-6faa8040da20ef399b63a72d0e4ab575.jpg",pageNamePt:"Cabana de Wirewood",enrichment:{name:"Wirewood Lodge",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"15a92571-1409-40c3-84c3-da01d6f1b104",imageUrl:"https://cards.scryfall.io/normal/front/1/5/15a92571-1409-40c3-84c3-da01d6f1b104.jpg?1783938770",producedMana:["C"]},enrichmentStatus:"ok"},{id:"demo-card-73",name:"Path of Ancestry",quantity:1,zone:"mainDeck",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1362955f3-kbwmc-hl2wv-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Caminho da Ascend\xEAncia",enrichment:{name:"Path of Ancestry",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b1aaa7b0-1cac-4a92-b880-7ef1ac00618f",imageUrl:"https://cards.scryfall.io/normal/front/b/1/b1aaa7b0-1cac-4a92-b880-7ef1ac00618f.jpg?1785759407",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-74",name:"Woodland Cemetery",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92dece4c0-3wv0a-lfc7u-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Cemit\xE9rio da Floresta",enrichment:{name:"Woodland Cemetery",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8",imageUrl:"https://cards.scryfall.io/normal/front/4/d/4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8.jpg?1783903713",producedMana:["B","G"]},enrichmentStatus:"ok"},{id:"demo-card-75",name:"Yavimaya Coast",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92e070809-6jy71-rz7kp-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Costa de Yavimaya",enrichment:{name:"Yavimaya Coast",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f4c1500b-1f4c-4d33-810c-25e3bb0a4666",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f4c1500b-1f4c-4d33-810c-25e3bb0a4666.jpg?1783903712",producedMana:["C","G","U"]},enrichmentStatus:"ok"},{id:"demo-card-76",name:"Elven Passage",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db14f602-olw7t-sv758-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elven Passage",enrichment:{name:"Elven Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dd1fd2ab-2565-4798-a832-fc849df82f74",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd1fd2ab-2565-4798-a832-fc849df82f74.jpg?1785323319",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-77",name:"Elvenking's Halls",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db2ceca0-es14d-peqbd-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elvenking's Halls",enrichment:{name:"Elvenking's Halls",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"cd477096-41b1-4907-9cb3-852cb22c9ba2",imageUrl:"https://cards.scryfall.io/normal/front/c/d/cd477096-41b1-4907-9cb3-852cb22c9ba2.jpg?1785323590",producedMana:["G","U"]},enrichmentStatus:"ok"},{id:"demo-card-78",name:"Forest",quantity:6,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f4244313d7fe-tbduo7-zfwcpv-cee631121c2ec9232f3a2f028ad5c89b.jpg",pageNamePt:"Floresta",enrichment:{name:"Forest",typeLine:"Basic Land \u2014 Forest",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dce15387-4114-4b3e-91aa-5b42b45c44ac",imageUrl:"https://cards.scryfall.io/normal/front/d/c/dce15387-4114-4b3e-91aa-5b42b45c44ac.jpg?1785981675",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-79",name:"Island",quantity:5,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424431e5c5b-5xrhej-hu0a89-5b69b9cb83065d403869739ae7f0995e.jpg",pageNamePt:"Ilha",enrichment:{name:"Island",typeLine:"Basic Land \u2014 Island",colorIdentity:["U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f3cc07cd-cc79-4745-b0b7-eade60175cc3",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3cc07cd-cc79-4745-b0b7-eade60175cc3.jpg?1785981645",producedMana:["U"]},enrichmentStatus:"ok"},{id:"demo-card-80",name:"Tangled Islet",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92c999a0a-ur17g-01gcz-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Ilhota Emaranhada",enrichment:{name:"Tangled Islet",typeLine:"Land \u2014 Forest Island",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"bb1920f1-aab3-4066-8be9-029102886d03",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bb1920f1-aab3-4066-8be9-029102886d03.jpg?1783903717",producedMana:["G","U"]},enrichmentStatus:"ok"},{id:"demo-card-81",name:"Vineglimmer Snarl",quantity:1,zone:"mainDeck",pageLowestPrice:1.54,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92d82bc0a-g40zm-0ugkh-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Liame da Luminovinha",enrichment:{name:"Vineglimmer Snarl",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"445bd162-b523-45f4-83d0-ffc702fc1fac",imageUrl:"https://cards.scryfall.io/normal/front/4/4/445bd162-b523-45f4-83d0-ffc702fc1fac.jpg?1783903715",producedMana:["G","U"]},enrichmentStatus:"ok"},{id:"demo-card-82",name:"Swamp",quantity:4,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424436a658a-0okjn9-47a69p-b337e84de8752b27eda3a12363109e80.jpg",pageNamePt:"P\xE2ntano",enrichment:{name:"Swamp",typeLine:"Basic Land \u2014 Swamp",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b7387103-1df1-4fd0-9e91-1544509792c7",imageUrl:"https://cards.scryfall.io/normal/front/b/7/b7387103-1df1-4fd0-9e91-1544509792c7.jpg?1785981659",producedMana:["B"]},enrichmentStatus:"ok"},{id:"demo-card-83",name:"Rogue's Passage",quantity:1,zone:"mainDeck",pageLowestPrice:1.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92b762dc2-jq4au-7jl3p-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Passagem do Ladino",enrichment:{name:"Rogue's Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4493b62b-f354-47ff-9dcf-cc6e29de77c6",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4493b62b-f354-47ff-9dcf-cc6e29de77c6.jpg?1785497634",producedMana:["C"]},enrichmentStatus:"ok"},{id:"demo-card-84",name:"Hinterland Harbor",quantity:1,zone:"mainDeck",pageLowestPrice:3.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b135c63659-7h1ny-xhcqa-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Porto do Interior",enrichment:{name:"Hinterland Harbor",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"892451a1-5527-4857-84f8-62028d147489",imageUrl:"https://cards.scryfall.io/normal/front/8/9/892451a1-5527-4857-84f8-62028d147489.jpg?1783903199",producedMana:["G","U"]},enrichmentStatus:"ok"},{id:"demo-card-85",name:"Llanowar Wastes",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd929bbb94b-a4dil-ofsw3-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Regi\xF5es Agrestes de Llanowar",enrichment:{name:"Llanowar Wastes",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"266316d3-3bbc-4283-aab8-69629855909f",imageUrl:"https://cards.scryfall.io/normal/front/2/6/266316d3-3bbc-4283-aab8-69629855909f.jpg?1783903726",producedMana:["B","C","G"]},enrichmentStatus:"ok"},{id:"demo-card-86",name:"Temple of Mystery",quantity:1,zone:"mainDeck",pageLowestPrice:.47,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92ce8451f-x25ms-6qwf5-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Templo do Mist\xE9rio",enrichment:{name:"Temple of Mystery",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"258077cf-edef-40fe-ab46-03c965ebe990",imageUrl:"https://cards.scryfall.io/normal/front/2/5/258077cf-edef-40fe-ab46-03c965ebe990.jpg?1783903715",producedMana:["G","U"]},enrichmentStatus:"ok"},{id:"demo-card-87",name:"Evolving Wilds",quantity:1,zone:"mainDeck",pageLowestPrice:.06,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b134dd0286-9az3v-w5ybi-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Terras em Desenvolvimento",enrichment:{name:"Evolving Wilds",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"c0318a48-30e4-4ef7-be3d-5e561c5ce428",imageUrl:"https://cards.scryfall.io/normal/front/c/0/c0318a48-30e4-4ef7-be3d-5e561c5ce428.jpg?1783903203",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-88",name:"Command Tower",quantity:1,zone:"mainDeck",pageLowestPrice:1.57,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e1ecee6-mqrtn-i3tse-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Torre de Comando",enrichment:{name:"Command Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"0548fb60-c843-4f8f-a029-6f10efc63a41",imageUrl:"https://cards.scryfall.io/normal/front/0/5/0548fb60-c843-4f8f-a029-6f10efc63a41.jpg?1783903206",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-89",name:"Analyze the Pollen",quantity:1,zone:"maybeboard",pageLowestPrice:2.52,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480392/65a6ec043713c-l2pxs-gwyih-c30f2eb234aa0038a1a2f2d3f9ea5c9c.jpg",pageManaCostSymbols:["G"],pageNamePt:"Analisar o P\xF3len",enrichment:{name:"Analyze the Pollen",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"5563967f-09fd-4ccf-8892-4dd0c2544c98",imageUrl:"https://cards.scryfall.io/normal/front/5/5/5563967f-09fd-4ccf-8892-4dd0c2544c98.jpg?1783912872",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-90",name:"Elves of Deep Shadow",quantity:1,zone:"maybeboard",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/225/5f424367c7f30-lytngh-aeksl5-87f5dbd386107733b6e9c28afac2fd25.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos das Sombras Profundas",enrichment:{name:"Elves of Deep Shadow",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6040ba5e-7042-4095-9000-89bcb8ce1ea6",imageUrl:"https://cards.scryfall.io/normal/front/6/0/6040ba5e-7042-4095-9000-89bcb8ce1ea6.jpg?1783940403",producedMana:["B"]},enrichmentStatus:"ok"},{id:"demo-card-91",name:"Turn the Earth",quantity:1,zone:"maybeboard",pageLowestPrice:.3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479864/61378f0a0d10b-v8o5g-7rsa5-14673340061378f0a0d14a.jpg",pageManaCostSymbols:["G"],pageNamePt:"Revirar a Terra",enrichment:{name:"Turn the Earth",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"34076a93-9e8f-45d4-a1d7-31f40210a5b6",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34076a93-9e8f-45d4-a1d7-31f40210a5b6.jpg?1783925569",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-92",name:"Autumn's Veil",quantity:1,zone:"maybeboard",pageLowestPrice:2.7,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b49df5-o2ftwz-8vg0li-82aa4b0af34c2313a562076992e50aa3.jpg",pageManaCostSymbols:["G"],pageNamePt:"V\xE9u do Outono",enrichment:{name:"Autumn's Veil",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"b911fee0-c30b-4d68-a9e2-61c40ece68b0",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b911fee0-c30b-4d68-a9e2-61c40ece68b0.jpg?1783941063",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-93",name:"Auroral Procession",quantity:1,zone:"maybeboard",pageLowestPrice:.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480677/67dc631e7718c-e3mgl-vid1f-a9023aa77338fee36e1df9aa24ccc360.jpg",pageManaCostSymbols:["G","U"],pageNamePt:"Auroral Procession",enrichment:{name:"Auroral Procession",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"672f94ad-65d6-4c7d-925d-165ef264626f",imageUrl:"https://cards.scryfall.io/normal/front/6/7/672f94ad-65d6-4c7d-925d-165ef264626f.jpg?1783907327",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-94",name:"Urborg Elf",quantity:1,zone:"maybeboard",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/209/5f42435d76b8d-g7sy0w-gwry02-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Elfo de Urborg",enrichment:{name:"Urborg Elf",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1d8521bf-d026-4d26-831e-a2f253307c93",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8521bf-d026-4d26-831e-a2f253307c93.jpg?1783945338",producedMana:["B","G","U"]},enrichmentStatus:"ok"},{id:"demo-card-95",name:"Marvin, Murderous Mimic",quantity:1,zone:"maybeboard",pageLowestPrice:18.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480556/66e0798cc0f0c-by5mx-wh481-09903de95ca8edf872f080cad8185917.jpg",pageManaCostSymbols:["2"],pageNamePt:"Marvin, Murderous Mimic",enrichment:{name:"Marvin, Murderous Mimic",typeLine:"Legendary Artifact Creature \u2014 Toy",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"66898970-b99b-48f2-9240-68c301c95500",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66898970-b99b-48f2-9240-68c301c95500.jpg?1783909431",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-96",name:"Lively Dirge",quantity:1,zone:"maybeboard",pageLowestPrice:16.71,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480447/6605ba84c92b4-x2dsq-ikoyx-8b7348065e7b65eeacb807363ff9592c.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"N\xEAnia Animada",enrichment:{name:"Lively Dirge",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"0c35a0d3-12f7-46f3-a6b3-02a490d45ca0",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0c35a0d3-12f7-46f3-a6b3-02a490d45ca0.jpg?1783911831",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-97",name:"Ripples of Undeath",quantity:1,zone:"maybeboard",pageLowestPrice:34.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66563cc94ae74-pj6na-swgxa-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Ondula\xE7\xF5es de Morte-Vida",enrichment:{name:"Ripples of Undeath",typeLine:"Enchantment",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a201d1bc-e3fe-4f59-bd48-3683996ac308",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a201d1bc-e3fe-4f59-bd48-3683996ac308.jpg?1783911276",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-98",name:"Likeness Looter",quantity:1,zone:"maybeboard",pageLowestPrice:9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480293/64dfb3635755b-oi3ef-2x0i9-60163185064dfb363575a6.jpg",pageManaCostSymbols:["U","B"],pageNamePt:"Saqueador de Semblantes",enrichment:{name:"Likeness Looter",typeLine:"Creature \u2014 Faerie Shapeshifter",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"2957472a-825e-4904-b7e8-62bef1cb432d",imageUrl:"https://cards.scryfall.io/normal/front/2/9/2957472a-825e-4904-b7e8-62bef1cb432d.jpg?1783915070",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-99",name:"Fauna Shaman",quantity:1,zone:"maybeboard",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480040/63656666720b6-6nsm9-bv5at-105385685163656666720fa.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Xam\xE3 da Fauna",enrichment:{name:"Fauna Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b8b906eb-3223-474c-9b74-eda2c280f9c5",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b8b906eb-3223-474c-9b74-eda2c280f9c5.jpg?1783920047",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-100",name:"Bridgeworks Battle",quantity:1,zone:"maybeboard",pageLowestPrice:3.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/6650e0e290066-b7v4m-l21n5-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Batalha na Ponte Suspensa",enrichment:{name:"Bridgeworks Battle // Tanglespan Bridgeworks",typeLine:"Sorcery // Land",colorIdentity:["G"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"ebef3db0-2b58-4581-a79c-fbca9a059e63",imageUrl:"https://cards.scryfall.io/normal/front/e/b/ebef3db0-2b58-4581-a79c-fbca9a059e63.jpg?1783911228",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-101",name:"Confounding Riddle",quantity:1,zone:"maybeboard",pageLowestPrice:.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480326/653c004cb47c8-6mxya-91zwm-e3bebab5af4cf841773e957a08c286d6.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Charada Confusa",enrichment:{name:"Confounding Riddle",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"f2ae23db-c391-402c-9568-65447cada66e",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f2ae23db-c391-402c-9568-65447cada66e.jpg?1783913798",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-102",name:"Thirst for Meaning",quantity:1,zone:"maybeboard",pageLowestPrice:.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66e09c28c2f1b-6mvea-dojfr-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Significado",enrichment:{name:"Thirst for Meaning",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"b91bd773-b36b-4a7a-a9e4-3a07cff90646",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b91bd773-b36b-4a7a-a9e4-3a07cff90646.jpg?1783909622",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-103",name:"Dark Tutelage",quantity:1,zone:"maybeboard",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b35eee-ym4etd-5u6plq-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Tutela Sombria",enrichment:{name:"Dark Tutelage",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ec3dd9f-3969-4fd7-97f7-e9868eb19a64",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9ec3dd9f-3969-4fd7-97f7-e9868eb19a64.jpg?1783941817",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-104",name:"Silundi Vision",quantity:1,zone:"maybeboard",pageLowestPrice:4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479816/5f5657febce7f-l9whf-janc5-17443137605f5657febcec8.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Vis\xE3o de Silundi",enrichment:{name:"Silundi Vision // Silundi Isle",typeLine:"Instant // Land",colorIdentity:["U"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"11568cdf-6148-494c-8b98-f5ca5797d775",imageUrl:"https://cards.scryfall.io/normal/front/1/1/11568cdf-6148-494c-8b98-f5ca5797d775.jpg?1783929393",producedMana:["U"]},enrichmentStatus:"ok"},{id:"demo-card-105",name:"Oakhame Adversary",quantity:1,zone:"maybeboard",pageLowestPrice:.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db21d9eefa-fq71c-r8ct3-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Advers\xE1rio de Carvalh\xE2ndia",enrichment:{name:"Oakhame Adversary",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"9fb4e77f-e189-4ad3-9fca-8da04289e396",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fb4e77f-e189-4ad3-9fca-8da04289e396.jpg?1783932606",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-106",name:"Gifts Ungiven",quantity:1,zone:"maybeboard",pageLowestPrice:20,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b1dfdcd6b95-4y1vu-q24yo-213157069562b1dfdcd6bde.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"D\xE1diva Retirada",enrichment:{name:"Gifts Ungiven",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"cc950b6c-0346-4939-b36b-9f10a75f7a32",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc950b6c-0346-4939-b36b-9f10a75f7a32.jpg?1783921916",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-107",name:"Final Parting",quantity:1,zone:"maybeboard",pageLowestPrice:5.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480263/64bac362d6605-5ugzv-gurhi-134797155264bac362d664f.jpg",pageManaCostSymbols:["3","B","B"],pageNamePt:"Despedida Final",enrichment:{name:"Final Parting",typeLine:"Sorcery",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"94f24b7c-4952-4abc-aaba-22a529012468",imageUrl:"https://cards.scryfall.io/normal/front/9/4/94f24b7c-4952-4abc-aaba-22a529012468.jpg?1783915675",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-108",name:"Izoni, Thousand-Eyed",quantity:1,zone:"maybeboard",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480483/665a046b70729-iyz5a-ldofe-2d207dccf740160b346964cd929616a2.jpg",pageManaCostSymbols:["2","B","B","G","G"],pageNamePt:"Izoni dos Mil Olhos",enrichment:{name:"Izoni, Thousand-Eyed",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"75955b0e-12d6-40ba-aab5-b7b7e2bde121",imageUrl:"https://cards.scryfall.io/normal/front/7/5/75955b0e-12d6-40ba-aab5-b7b7e2bde121.jpg?1783934132",producedMana:[]},enrichmentStatus:"ok"}];function Yy(){return Zy.map(e=>{let t=ts(e.name);return{...e,pageImageUrl:t,enrichment:e.enrichment&&{...e.enrichment,imageUrl:t}}})}var Aw=600;function Qy(){let[e,t]=(0,Qt.useState)(()=>Yy()),a=qy,[n,r]=(0,Qt.useState)(),[l,o]=(0,Qt.useState)(!1),[i,s]=(0,Qt.useState)(),d=(0,Qt.useRef)(0),c=(0,Qt.useRef)();(0,Qt.useEffect)(()=>()=>clearTimeout(c.current),[]);function u(){s(void 0)}function g(y,_){let k=zy(e,y,_);if(k.error){r({zone:_,message:k.error});return}r(void 0),u(),t(k.cards)}function h(y,_){u(),t(k=>Uy(k,y,_))}function b(y,_){u(),t(k=>Ay(k,y,_))}function v(y){u(),t(_=>Oy(_,y))}function w(y,_,k){u(),t(C=>jy(C,y,_,k))}function f(){u(),t(y=>By(y))}function m(y,_){d.current+=1;let k={id:`added-${Date.now()}-${d.current}`,name:y.nameSecondary??y.namePrimary,quantity:1,zone:"mainDeck",pageLowestPrice:void 0,pageImageUrl:void 0,pageManaCostSymbols:void 0,pageNamePt:void 0,enrichment:void 0,enrichmentStatus:"not-found"},C=uu(k.name);C.status==="ok"&&(k.enrichment=C.card,k.enrichmentStatus="ok",k.pageManaCostSymbols=C.card.manaCost);let S=Ty(e,k,_,a.singleton);return S.kind!=="added"?(r({zone:_,message:S.message}),S.kind):(u(),r(void 0),t(S.cards),S.kind)}function p(){s(void 0),o(!0),c.current=setTimeout(()=>{o(!1),s("Deck salvo (simula\xE7\xE3o)")},Aw)}return{cards:e,pageStatus:"ok",format:a,zoneError:n,saving:l,saveNotice:i,moveCard:g,setQuantity:h,setPrice:b,removeCard:v,reorderWithinGroup:w,clearCustomOrder:f,addCard:m,save:p}}var Xy=E(B(),1);function Ow(e){return e==="comandante"||e==="comandanteParceiro"?"mainDeck":e}var jw=["sideboard","maybeboard"];function Jy(){let[e,t]=(0,Xy.useState)(()=>new Set(jw));function a(r){t(l=>{let o=new Set(l);return o.has(r)?o.delete(r):o.add(r),o})}function n(r){let l=Ow(r);t(o=>{if(!o.has(l))return o;let i=new Set(o);return i.delete(l),i})}return{collapsedZones:e,toggleZoneCollapsed:a,expandZoneOf:n}}var te=E(z(),1);function eb(){let{cards:e,format:t,zoneError:a,moveCard:n,setQuantity:r,setPrice:l,removeCard:o,reorderWithinGroup:i,clearCustomOrder:s,addCard:d,saving:c,saveNotice:u,save:g}=Qy(),h="en",[b,v]=(0,mt.useState)("list"),[w,f]=(0,mt.useState)("type"),[m,p]=(0,mt.useState)("cmc"),[y,_]=(0,mt.useState)(Wt),[k,C]=(0,mt.useState)(),{collapsedZones:S,toggleZoneCollapsed:L,expandZoneOf:D}=Jy(),[N,T]=(0,mt.useState)(),q=(0,mt.useCallback)(()=>T(void 0),[]),K=Kf(),$e=(0,mt.useRef)(!1),gt=(0,mt.useCallback)((ge,H,He)=>{$e.current||T({card:ge,x:H,y:He})},[]),ie=bh(e,t),Xt=cy(e,t,ie),Oe=(0,mt.useRef)(null),J=fy({rootRef:Oe,cards:e,filter:y,setFilter:_,expandZoneOf:D}),{budget:St,legality:ve}=ie,pt=e.some(ge=>ge.customOrder!==void 0);function Jt(ge){$e.current=!0,C(ge.active.data.current?.card)}function ya(ge,H){n(ge,H),D(H)}function Ve(ge){$e.current=!1,C(void 0);let H=ih(ge,e,w,m,h,Al(ge.active.rect?.current?.translated,ge.over?.rect,Kc(b)));H.kind==="move"?(ya(H.cardId,H.toZone),H.place&&i(H.place.groupingAxis,H.place.groupKey,H.place.orderedCardIds)):H.kind==="reorder"&&i(H.groupingAxis,H.groupKey,H.orderedCardIds)}return(0,te.jsxs)("div",{className:"lmde-tab",ref:Oe,children:[(0,te.jsxs)("header",{className:"lmde-tab__header",children:[(0,te.jsx)("h1",{className:"lmde-tab__wordmark",children:"Deckbuilder Enhancer"}),(0,te.jsx)("span",{className:"lmde-demo__badge",children:"Live Demo"})]}),(0,te.jsxs)("div",{className:"lmde-deckbar",children:[(0,te.jsxs)("div",{className:"lmde-deckbar__title",children:[(0,te.jsx)("span",{className:"lmde-deckbar__name",children:"Deck de demonstra\xE7\xE3o"}),(0,te.jsx)("span",{className:"lmde-deckbar__format",children:t.label})]}),(0,te.jsxs)("div",{className:"lmde-deckbar__checks",children:[(0,te.jsx)(vy,{budget:ie.budget,value:ie.value}),(0,te.jsx)(py,{check:Xt,legality:ve,format:t,cards:e,nameLanguage:h,onShowCard:J})]}),(0,te.jsx)(_y,{saving:c,savedMessage:u,title:"Simula salvar este deck (a demonstra\xE7\xE3o n\xE3o grava nada)",onSave:g})]}),(0,te.jsxs)("div",{className:"lmde-tab__body",children:[(0,te.jsx)(oy,{filter:y,onFilterChange:_,viewMode:b,onViewModeChange:v,groupingAxis:w,onGroupingAxisChange:f,sortAxis:m,onSortAxisChange:ge=>{pt&&s(),p(ge)},customOrder:pt,search:(0,te.jsx)(Ny,{onAdd:(ge,H)=>{let He=d(ge,H);return He==="added"&&D(H),He},search:Wy,deckCards:e,lookupCards:Ky})}),(0,te.jsxs)(Bf,{sensors:K,collisionDetection:qf,onDragStart:Jt,onDragEnd:Ve,onDragCancel:()=>{$e.current=!1,C(void 0)},children:[(0,te.jsx)(Yh,{cards:e,zoneError:a,illegalCardIds:ve.illegalCardIds,isDeckOverBudget:St?.isOverCap??!1,viewMode:b,groupingAxis:w,sortAxis:m,sortNameLanguage:h,nameLanguage:h,filter:y,onFilterChange:_,collapsedZones:S,hasCommander:t.cardCountCap!==void 0,onToggleCollapse:L,onQuantityChange:r,onRemoveCard:o,onPriceChange:l,onCardContextMenu:gt}),(0,te.jsx)(Vf,{}),(0,te.jsx)(Ff,{dropAnimation:null,children:k&&(b!=="list"?(0,te.jsx)(Gi,{card:k,nameLanguage:h,variant:Zc(b),dragOverlay:!0,className:"lmde-drag-overlay"}):(0,te.jsx)(Bi,{card:k,nameLanguage:h,dragOverlay:!0,className:"lmde-drag-overlay"}))})]})]}),N&&(0,te.jsx)(Sh,{card:N.card,x:N.x,y:N.y,nameLanguage:h,onMove:ya,onRemove:o,onQuantityChange:r,onClose:q})]})}var tb=`/*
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
  /* The mana curve split into permanents and spells (no color meaning). */
  --lmde-chart-permanent: #4a6178;
  --lmde-chart-spell: #c2571a;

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

/* One card under the preview: Curva, Cores and Tipos behind tabs, one at a
   time, so the side column still fits beside the deck list. The tooltip is
   positioned against this card. */
.lmde-charts {
  position: relative;
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius-card);
  background: var(--lmde-bg);
  padding: 4px 12px 10px;
}

.lmde-charts__tabs {
  display: flex;
  gap: 4px;
  border-bottom: 1px solid var(--lmde-line);
  margin-bottom: 8px;
}

.lmde-charts__tab {
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  color: var(--lmde-text-soft);
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
  padding: 6px 6px 5px;
  cursor: pointer;
}

.lmde-charts__tab:hover {
  color: var(--lmde-text);
}

.lmde-charts__tab[aria-selected="true"] {
  color: var(--lmde-text);
  border-bottom-color: var(--lmde-primary-strong);
}

.lmde-charts__filter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 8px;
  padding: 4px 4px 4px 8px;
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg-hover);
  font-size: 12px;
  color: var(--lmde-text);
}

.lmde-charts__filter-clear {
  font: inherit;
  font-weight: 600;
  color: var(--lmde-primary-strong);
  background: none;
  border: none;
  padding: 2px 4px;
  cursor: pointer;
}

.lmde-chart__empty {
  font-size: 13px;
  color: var(--lmde-text-soft);
  font-style: italic;
  margin: 4px 0;
}

.lmde-chart__summary,
.lmde-chart__note {
  margin: 0 0 6px;
  font-size: 12px;
  color: var(--lmde-text-soft);
}

.lmde-chart__summary strong {
  color: var(--lmde-text);
}

.lmde-chart__note {
  margin: 6px 0 0;
  font-style: italic;
}

/* Cor | Permanente/m\xE1gica: a small segmented switch. */
.lmde-chart__switch {
  display: inline-flex;
  margin-bottom: 6px;
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  overflow: hidden;
}

.lmde-chart__switch button {
  font: inherit;
  font-size: 11px;
  color: var(--lmde-text-soft);
  background: var(--lmde-bg);
  border: none;
  padding: 2px 8px;
  cursor: pointer;
}

.lmde-chart__switch button + button {
  border-left: 1px solid var(--lmde-line);
}

.lmde-chart__switch button[aria-checked="true"] {
  background: var(--lmde-bg-hover);
  color: var(--lmde-text);
  font-weight: 600;
}

/* A segment of a stacked bar. The stacks set their segments 1px apart, so
   they don't read by color alone. */
.lmde-chart-seg {
  display: block;
  flex: none;
}

/* The mana curve: a column per mana value, stacked bottom-up. */
.lmde-curve {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: 3px;
  border-bottom: 1px solid var(--lmde-line);
}

.lmde-curve__col,
.lmde-hbars__row,
.lmde-balance__bar {
  font: inherit;
  color: inherit;
  background: none;
  border: none;
  border-radius: var(--lmde-radius);
  padding: 0;
  cursor: pointer;
}

.lmde-curve__col {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-width: 0;
}

.lmde-curve__col:hover,
.lmde-hbars__row:hover,
.lmde-balance__bar:hover,
.lmde-curve__col[aria-pressed="true"],
.lmde-hbars__row[aria-pressed="true"],
.lmde-balance__bar[aria-pressed="true"] {
  background: var(--lmde-bg-hover);
}

.lmde-curve__col[aria-pressed="true"],
.lmde-hbars__row[aria-pressed="true"],
.lmde-balance__bar[aria-pressed="true"] {
  box-shadow: inset 0 0 0 1.5px var(--lmde-primary-strong);
}

.lmde-curve__col:focus-visible,
.lmde-hbars__row:focus-visible,
.lmde-balance__bar:focus-visible {
  outline: 2px solid var(--lmde-primary-strong);
  outline-offset: 1px;
}

.lmde-curve__plot {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  height: 92px;
  padding: 0 2px;
}

.lmde-curve__count {
  font-size: 11px;
  line-height: 14px;
  font-variant-numeric: tabular-nums;
  color: var(--lmde-text-soft);
}

.lmde-curve__stack {
  display: flex;
  flex-direction: column-reverse;
  gap: 1px;
  width: 100%;
  max-height: calc(100% - 14px);
  border-radius: 2px 2px 0 0;
  overflow: hidden;
}

.lmde-curve__label {
  font-size: 11px;
  line-height: 16px;
  text-align: center;
  color: var(--lmde-text-soft);
  font-variant-numeric: tabular-nums;
}

/* Horizontal bars: the types, and the color balance's bars. */
.lmde-hbars,
.lmde-balance {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.lmde-hbars__row,
.lmde-balance__bar {
  display: grid;
  width: 100%;
  grid-template-columns: 78px minmax(0, 1fr) 30px;
  align-items: center;
  gap: 6px;
  padding: 2px 2px;
  text-align: left;
}

.lmde-hbars__label {
  font-size: 11px;
  color: var(--lmde-text-soft);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.lmde-hbars__track {
  height: 10px;
  border-radius: 2px;
  background: var(--lmde-bg-hover);
  overflow: hidden;
}

.lmde-hbars__stack {
  display: flex;
  gap: 1px;
  height: 100%;
  min-width: 2px;
}

.lmde-hbars__count {
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: var(--lmde-text-soft);
  text-align: right;
}

/* The color balance: a line per color, its share of the cost symbols
   (solid) over its share of the mana sources (striped). */
.lmde-balance {
  gap: 3px;
}

.lmde-balance__row {
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr);
  align-items: center;
  gap: 4px;
}

.lmde-balance__color {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  font-size: 11px;
  font-weight: 600;
}

.lmde-balance__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.lmde-balance__color .lmde-mana-cost__icon {
  width: 14px;
  height: 14px;
}

.lmde-balance__bars {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.lmde-balance__bar {
  width: 100%;
  grid-template-columns: minmax(0, 1fr) 30px;
  padding: 1px 2px;
}

.lmde-balance__bar .lmde-hbars__track {
  height: 8px;
}

.lmde-balance__fill {
  display: block;
  height: 100%;
  min-width: 2px;
  background: currentColor;
}

.lmde-balance__bar--sources .lmde-balance__fill,
.lmde-balance__swatch.lmde-balance__swatch--sources {
  background: repeating-linear-gradient(-45deg, currentColor 0 2px, transparent 2px 4px);
  box-shadow: inset 0 0 0 1px currentColor;
}

.lmde-balance__key {
  display: flex;
  gap: 10px;
}

.lmde-balance__key > span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.lmde-balance__swatch {
  display: inline-block;
  width: 14px;
  height: 8px;
  color: var(--lmde-text-soft);
  background: currentColor;
}

/* The legend: a button per series, to hide or show it. */
.lmde-chart-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 4px;
  margin-top: 6px;
}

.lmde-chart-legend__item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font: inherit;
  font-size: 11px;
  color: var(--lmde-text);
  background: none;
  border: 1px solid transparent;
  border-radius: var(--lmde-radius);
  padding: 1px 4px;
  cursor: pointer;
}

.lmde-chart-legend__item:hover {
  border-color: var(--lmde-line);
}

.lmde-chart-legend__item[aria-pressed="false"] {
  color: var(--lmde-text-soft);
  text-decoration: line-through;
}

.lmde-chart-legend__swatch,
.lmde-chart-tip__swatch {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 2px;
  flex: none;
}

.lmde-chart-legend__item[aria-pressed="false"] .lmde-chart-legend__swatch {
  background: none !important;
  box-shadow: inset 0 0 0 1px var(--lmde-text-soft);
}

/* The tooltip: count, share and cards of the bar or segment shown. */
.lmde-chart-tip {
  position: absolute;
  z-index: 5;
  width: max-content;
  max-width: 220px;
  padding: 6px 8px;
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg);
  box-shadow: var(--lmde-shadow-menu);
  font-size: 12px;
  color: var(--lmde-text);
  pointer-events: none;
}

.lmde-chart-tip__title {
  font-weight: 700;
}

.lmde-chart-tip__summary,
.lmde-chart-tip__hint,
.lmde-chart-tip__more {
  color: var(--lmde-text-soft);
}

.lmde-chart-tip__lines,
.lmde-chart-tip__cards {
  list-style: none;
  margin: 4px 0 0;
  padding: 0;
}

.lmde-chart-tip__lines {
  display: flex;
  flex-wrap: wrap;
  gap: 0 8px;
}

.lmde-chart-tip__lines li {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.lmde-chart-tip__cards li {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.lmde-chart-tip__hint {
  margin-top: 4px;
  font-size: 11px;
  font-style: italic;
}

/* The deck filter's "Gr\xE1fico" category: the chart part clicked, removable. */
.lmde-filter__chart {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 13px;
}

.lmde-filter__chart-clear {
  font: inherit;
  color: var(--lmde-text-soft);
  background: none;
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  width: 26px;
  height: 26px;
  cursor: pointer;
}

.lmde-filter__chart-clear:hover {
  background: var(--lmde-bg-hover);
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

.lmde-skeleton__chart-tabs {
  display: flex;
  gap: 12px;
  padding: 8px 0 7px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--lmde-line);
}

.lmde-skeleton__chart-tabs .lmde-skeleton {
  width: 40px;
  height: 11px;
}

.lmde-skeleton__chart-title {
  display: block;
  width: 150px;
  height: 10px;
  margin-bottom: 12px;
}

.lmde-skeleton__curve {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  align-items: end;
  gap: 5px;
  height: 92px;
  padding: 0 2px;
  border-bottom: 1px solid var(--lmde-line);
}

.lmde-skeleton__curve .lmde-skeleton {
  border-radius: 2px 2px 0 0;
}

.lmde-skeleton__chart-legend {
  display: block;
  width: 180px;
  height: 9px;
  margin-top: 10px;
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
`;var mu=E(z(),1),rb=document.createElement("style");rb.textContent=tb;document.head.appendChild(rb);var ab=document.getElementById("root");ab&&(0,nb.createRoot)(ab).render((0,mu.jsx)(qc.Provider,{value:Vy,children:(0,mu.jsx)(eb,{})}));})();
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
