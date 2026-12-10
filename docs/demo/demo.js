"use strict";(()=>{var ay=Object.create;var jd=Object.defineProperty;var oy=Object.getOwnPropertyDescriptor;var iy=Object.getOwnPropertyNames;var ly=Object.getPrototypeOf,sy=Object.prototype.hasOwnProperty;var Zt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var cy=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of iy(t))!sy.call(e,a)&&a!==n&&jd(e,a,{get:()=>t[a],enumerable:!(r=oy(t,a))||r.enumerable});return e};var N=(e,t,n)=>(n=e!=null?ay(ly(e)):{},cy(t||!e||!e.__esModule?jd(n,"default",{value:e,enumerable:!0}):n,e));var Yd=Zt(R=>{"use strict";var va=Symbol.for("react.element"),dy=Symbol.for("react.portal"),uy=Symbol.for("react.fragment"),my=Symbol.for("react.strict_mode"),fy=Symbol.for("react.profiler"),py=Symbol.for("react.provider"),gy=Symbol.for("react.context"),hy=Symbol.for("react.forward_ref"),yy=Symbol.for("react.suspense"),vy=Symbol.for("react.memo"),by=Symbol.for("react.lazy"),Fd=Symbol.iterator;function xy(e){return e===null||typeof e!="object"?null:(e=Fd&&e[Fd]||e["@@iterator"],typeof e=="function"?e:null)}var Gd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Vd=Object.assign,$d={};function wr(e,t,n){this.props=e,this.context=t,this.refs=$d,this.updater=n||Gd}wr.prototype.isReactComponent={};wr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};wr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Wd(){}Wd.prototype=wr.prototype;function Tl(e,t,n){this.props=e,this.context=t,this.refs=$d,this.updater=n||Gd}var Al=Tl.prototype=new Wd;Al.constructor=Tl;Vd(Al,wr.prototype);Al.isPureReactComponent=!0;var Bd=Array.isArray,Hd=Object.prototype.hasOwnProperty,Ul={current:null},Zd={key:!0,ref:!0,__self:!0,__source:!0};function Qd(e,t,n){var r,a={},o=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(o=""+t.key),t)Hd.call(t,r)&&!Zd.hasOwnProperty(r)&&(a[r]=t[r]);var l=arguments.length-2;if(l===1)a.children=n;else if(1<l){for(var s=Array(l),c=0;c<l;c++)s[c]=arguments[c+2];a.children=s}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)a[r]===void 0&&(a[r]=l[r]);return{$$typeof:va,type:e,key:o,ref:i,props:a,_owner:Ul.current}}function wy(e,t){return{$$typeof:va,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Ol(e){return typeof e=="object"&&e!==null&&e.$$typeof===va}function ky(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var qd=/\/+/g;function Ml(e,t){return typeof e=="object"&&e!==null&&e.key!=null?ky(""+e.key):t.toString(36)}function zo(e,t,n,r,a){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case va:case dy:i=!0}}if(i)return i=e,a=a(i),e=r===""?"."+Ml(i,0):r,Bd(a)?(n="",e!=null&&(n=e.replace(qd,"$&/")+"/"),zo(a,t,n,"",function(c){return c})):a!=null&&(Ol(a)&&(a=wy(a,n+(!a.key||i&&i.key===a.key?"":(""+a.key).replace(qd,"$&/")+"/")+e)),t.push(a)),1;if(i=0,r=r===""?".":r+":",Bd(e))for(var l=0;l<e.length;l++){o=e[l];var s=r+Ml(o,l);i+=zo(o,t,n,s,a)}else if(s=xy(e),typeof s=="function")for(e=s.call(e),l=0;!(o=e.next()).done;)o=o.value,s=r+Ml(o,l++),i+=zo(o,t,n,s,a);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function No(e,t,n){if(e==null)return e;var r=[],a=0;return zo(e,r,"","",function(o){return t.call(n,o,a++)}),r}function Cy(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Re={current:null},Ro={transition:null},_y={ReactCurrentDispatcher:Re,ReactCurrentBatchConfig:Ro,ReactCurrentOwner:Ul};function Kd(){throw Error("act(...) is not supported in production builds of React.")}R.Children={map:No,forEach:function(e,t,n){No(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return No(e,function(){t++}),t},toArray:function(e){return No(e,function(t){return t})||[]},only:function(e){if(!Ol(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};R.Component=wr;R.Fragment=uy;R.Profiler=fy;R.PureComponent=Tl;R.StrictMode=my;R.Suspense=yy;R.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_y;R.act=Kd;R.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Vd({},e.props),a=e.key,o=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,i=Ul.current),t.key!==void 0&&(a=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(s in t)Hd.call(t,s)&&!Zd.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&l!==void 0?l[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){l=Array(s);for(var c=0;c<s;c++)l[c]=arguments[c+2];r.children=l}return{$$typeof:va,type:e.type,key:a,ref:o,props:r,_owner:i}};R.createContext=function(e){return e={$$typeof:gy,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:py,_context:e},e.Consumer=e};R.createElement=Qd;R.createFactory=function(e){var t=Qd.bind(null,e);return t.type=e,t};R.createRef=function(){return{current:null}};R.forwardRef=function(e){return{$$typeof:hy,render:e}};R.isValidElement=Ol;R.lazy=function(e){return{$$typeof:by,_payload:{_status:-1,_result:e},_init:Cy}};R.memo=function(e,t){return{$$typeof:vy,type:e,compare:t===void 0?null:t}};R.startTransition=function(e){var t=Ro.transition;Ro.transition={};try{e()}finally{Ro.transition=t}};R.unstable_act=Kd;R.useCallback=function(e,t){return Re.current.useCallback(e,t)};R.useContext=function(e){return Re.current.useContext(e)};R.useDebugValue=function(){};R.useDeferredValue=function(e){return Re.current.useDeferredValue(e)};R.useEffect=function(e,t){return Re.current.useEffect(e,t)};R.useId=function(){return Re.current.useId()};R.useImperativeHandle=function(e,t,n){return Re.current.useImperativeHandle(e,t,n)};R.useInsertionEffect=function(e,t){return Re.current.useInsertionEffect(e,t)};R.useLayoutEffect=function(e,t){return Re.current.useLayoutEffect(e,t)};R.useMemo=function(e,t){return Re.current.useMemo(e,t)};R.useReducer=function(e,t,n){return Re.current.useReducer(e,t,n)};R.useRef=function(e){return Re.current.useRef(e)};R.useState=function(e){return Re.current.useState(e)};R.useSyncExternalStore=function(e,t,n){return Re.current.useSyncExternalStore(e,t,n)};R.useTransition=function(){return Re.current.useTransition()};R.version="18.3.1"});var Y=Zt((Gx,Xd)=>{"use strict";Xd.exports=Yd()});var su=Zt(G=>{"use strict";function ql(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<Mo(a,t))e[r]=t,e[n]=a,n=r;else break e}}function xt(e){return e.length===0?null:e[0]}function Ao(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,a=e.length,o=a>>>1;r<o;){var i=2*(r+1)-1,l=e[i],s=i+1,c=e[s];if(0>Mo(l,n))s<a&&0>Mo(c,l)?(e[r]=c,e[s]=n,r=s):(e[r]=l,e[i]=n,r=i);else if(s<a&&0>Mo(c,n))e[r]=c,e[s]=n,r=s;else break e}}return t}function Mo(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Jd=performance,G.unstable_now=function(){return Jd.now()}):(jl=Date,eu=jl.now(),G.unstable_now=function(){return jl.now()-eu});var Jd,jl,eu,Tt=[],pn=[],Sy=1,st=null,De=3,Uo=!1,jn=!1,xa=!1,ru=typeof setTimeout=="function"?setTimeout:null,au=typeof clearTimeout=="function"?clearTimeout:null,tu=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Gl(e){for(var t=xt(pn);t!==null;){if(t.callback===null)Ao(pn);else if(t.startTime<=e)Ao(pn),t.sortIndex=t.expirationTime,ql(Tt,t);else break;t=xt(pn)}}function Vl(e){if(xa=!1,Gl(e),!jn)if(xt(Tt)!==null)jn=!0,Wl($l);else{var t=xt(pn);t!==null&&Hl(Vl,t.startTime-e)}}function $l(e,t){jn=!1,xa&&(xa=!1,au(wa),wa=-1),Uo=!0;var n=De;try{for(Gl(t),st=xt(Tt);st!==null&&(!(st.expirationTime>t)||e&&!lu());){var r=st.callback;if(typeof r=="function"){st.callback=null,De=st.priorityLevel;var a=r(st.expirationTime<=t);t=G.unstable_now(),typeof a=="function"?st.callback=a:st===xt(Tt)&&Ao(Tt),Gl(t)}else Ao(Tt);st=xt(Tt)}if(st!==null)var o=!0;else{var i=xt(pn);i!==null&&Hl(Vl,i.startTime-t),o=!1}return o}finally{st=null,De=n,Uo=!1}}var Oo=!1,To=null,wa=-1,ou=5,iu=-1;function lu(){return!(G.unstable_now()-iu<ou)}function Fl(){if(To!==null){var e=G.unstable_now();iu=e;var t=!0;try{t=To(!0,e)}finally{t?ba():(Oo=!1,To=null)}}else Oo=!1}var ba;typeof tu=="function"?ba=function(){tu(Fl)}:typeof MessageChannel<"u"?(Bl=new MessageChannel,nu=Bl.port2,Bl.port1.onmessage=Fl,ba=function(){nu.postMessage(null)}):ba=function(){ru(Fl,0)};var Bl,nu;function Wl(e){To=e,Oo||(Oo=!0,ba())}function Hl(e,t){wa=ru(function(){e(G.unstable_now())},t)}G.unstable_IdlePriority=5;G.unstable_ImmediatePriority=1;G.unstable_LowPriority=4;G.unstable_NormalPriority=3;G.unstable_Profiling=null;G.unstable_UserBlockingPriority=2;G.unstable_cancelCallback=function(e){e.callback=null};G.unstable_continueExecution=function(){jn||Uo||(jn=!0,Wl($l))};G.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ou=0<e?Math.floor(1e3/e):5};G.unstable_getCurrentPriorityLevel=function(){return De};G.unstable_getFirstCallbackNode=function(){return xt(Tt)};G.unstable_next=function(e){switch(De){case 1:case 2:case 3:var t=3;break;default:t=De}var n=De;De=t;try{return e()}finally{De=n}};G.unstable_pauseExecution=function(){};G.unstable_requestPaint=function(){};G.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=De;De=e;try{return t()}finally{De=n}};G.unstable_scheduleCallback=function(e,t,n){var r=G.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=n+a,e={id:Sy++,callback:t,priorityLevel:e,startTime:n,expirationTime:a,sortIndex:-1},n>r?(e.sortIndex=n,ql(pn,e),xt(Tt)===null&&e===xt(pn)&&(xa?(au(wa),wa=-1):xa=!0,Hl(Vl,n-r))):(e.sortIndex=a,ql(Tt,e),jn||Uo||(jn=!0,Wl($l))),e};G.unstable_shouldYield=lu;G.unstable_wrapCallback=function(e){var t=De;return function(){var n=De;De=t;try{return e.apply(this,arguments)}finally{De=n}}}});var du=Zt(($x,cu)=>{"use strict";cu.exports=su()});var gp=Zt(tt=>{"use strict";var Iy=Y(),Je=du();function I(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ym=new Set,Ga={};function Xn(e,t){qr(e,t),qr(e+"Capture",t)}function qr(e,t){for(Ga[e]=t,e=0;e<t.length;e++)ym.add(t[e])}var en=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),hs=Object.prototype.hasOwnProperty,Dy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,uu={},mu={};function Ly(e){return hs.call(mu,e)?!0:hs.call(uu,e)?!1:Dy.test(e)?mu[e]=!0:(uu[e]=!0,!1)}function Ey(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Py(e,t,n,r){if(t===null||typeof t>"u"||Ey(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Ae(e,t,n,r,a,o,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=a,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=i}var _e={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){_e[e]=new Ae(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];_e[t]=new Ae(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){_e[e]=new Ae(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){_e[e]=new Ae(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){_e[e]=new Ae(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){_e[e]=new Ae(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){_e[e]=new Ae(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){_e[e]=new Ae(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){_e[e]=new Ae(e,5,!1,e.toLowerCase(),null,!1,!1)});var sc=/[\-:]([a-z])/g;function cc(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(sc,cc);_e[t]=new Ae(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(sc,cc);_e[t]=new Ae(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(sc,cc);_e[t]=new Ae(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){_e[e]=new Ae(e,1,!1,e.toLowerCase(),null,!1,!1)});_e.xlinkHref=new Ae("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){_e[e]=new Ae(e,1,!1,e.toLowerCase(),null,!0,!0)});function dc(e,t,n,r){var a=_e.hasOwnProperty(t)?_e[t]:null;(a!==null?a.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Py(t,n,a,r)&&(n=null),r||a===null?Ly(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):a.mustUseProperty?e[a.propertyName]=n===null?a.type===3?!1:"":n:(t=a.attributeName,r=a.attributeNamespace,n===null?e.removeAttribute(t):(a=a.type,n=a===3||a===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var an=Iy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,jo=Symbol.for("react.element"),_r=Symbol.for("react.portal"),Sr=Symbol.for("react.fragment"),uc=Symbol.for("react.strict_mode"),ys=Symbol.for("react.profiler"),vm=Symbol.for("react.provider"),bm=Symbol.for("react.context"),mc=Symbol.for("react.forward_ref"),vs=Symbol.for("react.suspense"),bs=Symbol.for("react.suspense_list"),fc=Symbol.for("react.memo"),hn=Symbol.for("react.lazy"),xm=Symbol.for("react.offscreen"),fu=Symbol.iterator;function ka(e){return e===null||typeof e!="object"?null:(e=fu&&e[fu]||e["@@iterator"],typeof e=="function"?e:null)}var ee=Object.assign,Zl;function Pa(e){if(Zl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Zl=t&&t[1]||""}return`
`+Zl+e}var Ql=!1;function Kl(e,t){if(!e||Ql)return"";Ql=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var a=c.stack.split(`
`),o=r.stack.split(`
`),i=a.length-1,l=o.length-1;1<=i&&0<=l&&a[i]!==o[l];)l--;for(;1<=i&&0<=l;i--,l--)if(a[i]!==o[l]){if(i!==1||l!==1)do if(i--,l--,0>l||a[i]!==o[l]){var s=`
`+a[i].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=i&&0<=l);break}}}finally{Ql=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Pa(e):""}function Ny(e){switch(e.tag){case 5:return Pa(e.type);case 16:return Pa("Lazy");case 13:return Pa("Suspense");case 19:return Pa("SuspenseList");case 0:case 2:case 15:return e=Kl(e.type,!1),e;case 11:return e=Kl(e.type.render,!1),e;case 1:return e=Kl(e.type,!0),e;default:return""}}function xs(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Sr:return"Fragment";case _r:return"Portal";case ys:return"Profiler";case uc:return"StrictMode";case vs:return"Suspense";case bs:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case bm:return(e.displayName||"Context")+".Consumer";case vm:return(e._context.displayName||"Context")+".Provider";case mc:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case fc:return t=e.displayName||null,t!==null?t:xs(e.type)||"Memo";case hn:t=e._payload,e=e._init;try{return xs(e(t))}catch{}}return null}function zy(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xs(t);case 8:return t===uc?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Pn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function wm(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ry(e){var t=wm(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(i){r=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Fo(e){e._valueTracker||(e._valueTracker=Ry(e))}function km(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=wm(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function pi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ws(e,t){var n=t.checked;return ee({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function pu(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Pn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Cm(e,t){t=t.checked,t!=null&&dc(e,"checked",t,!1)}function ks(e,t){Cm(e,t);var n=Pn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Cs(e,t.type,n):t.hasOwnProperty("defaultValue")&&Cs(e,t.type,Pn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function gu(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Cs(e,t,n){(t!=="number"||pi(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Na=Array.isArray;function Ar(e,t,n,r){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Pn(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function _s(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(I(91));return ee({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function hu(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(I(92));if(Na(n)){if(1<n.length)throw Error(I(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Pn(n)}}function _m(e,t){var n=Pn(t.value),r=Pn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function yu(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Sm(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ss(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Sm(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Bo,Im=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,a){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,a)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Bo=Bo||document.createElement("div"),Bo.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Bo.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Va(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Ma={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},My=["Webkit","ms","Moz","O"];Object.keys(Ma).forEach(function(e){My.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Ma[t]=Ma[e]})});function Dm(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Ma.hasOwnProperty(e)&&Ma[e]?(""+t).trim():t+"px"}function Lm(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,a=Dm(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,a):e[n]=a}}var Ty=ee({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Is(e,t){if(t){if(Ty[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(I(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(I(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(I(61))}if(t.style!=null&&typeof t.style!="object")throw Error(I(62))}}function Ds(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ls=null;function pc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Es=null,Ur=null,Or=null;function vu(e){if(e=so(e)){if(typeof Es!="function")throw Error(I(280));var t=e.stateNode;t&&(t=qi(t),Es(e.stateNode,e.type,t))}}function Em(e){Ur?Or?Or.push(e):Or=[e]:Ur=e}function Pm(){if(Ur){var e=Ur,t=Or;if(Or=Ur=null,vu(e),t)for(e=0;e<t.length;e++)vu(t[e])}}function Nm(e,t){return e(t)}function zm(){}var Yl=!1;function Rm(e,t,n){if(Yl)return e(t,n);Yl=!0;try{return Nm(e,t,n)}finally{Yl=!1,(Ur!==null||Or!==null)&&(zm(),Pm())}}function $a(e,t){var n=e.stateNode;if(n===null)return null;var r=qi(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(I(231,t,typeof n));return n}var Ps=!1;if(en)try{kr={},Object.defineProperty(kr,"passive",{get:function(){Ps=!0}}),window.addEventListener("test",kr,kr),window.removeEventListener("test",kr,kr)}catch{Ps=!1}var kr;function Ay(e,t,n,r,a,o,i,l,s){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(m){this.onError(m)}}var Ta=!1,gi=null,hi=!1,Ns=null,Uy={onError:function(e){Ta=!0,gi=e}};function Oy(e,t,n,r,a,o,i,l,s){Ta=!1,gi=null,Ay.apply(Uy,arguments)}function jy(e,t,n,r,a,o,i,l,s){if(Oy.apply(this,arguments),Ta){if(Ta){var c=gi;Ta=!1,gi=null}else throw Error(I(198));hi||(hi=!0,Ns=c)}}function Jn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Mm(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function bu(e){if(Jn(e)!==e)throw Error(I(188))}function Fy(e){var t=e.alternate;if(!t){if(t=Jn(e),t===null)throw Error(I(188));return t!==e?null:e}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return bu(a),e;if(o===r)return bu(a),t;o=o.sibling}throw Error(I(188))}if(n.return!==r.return)n=a,r=o;else{for(var i=!1,l=a.child;l;){if(l===n){i=!0,n=a,r=o;break}if(l===r){i=!0,r=a,n=o;break}l=l.sibling}if(!i){for(l=o.child;l;){if(l===n){i=!0,n=o,r=a;break}if(l===r){i=!0,r=o,n=a;break}l=l.sibling}if(!i)throw Error(I(189))}}if(n.alternate!==r)throw Error(I(190))}if(n.tag!==3)throw Error(I(188));return n.stateNode.current===n?e:t}function Tm(e){return e=Fy(e),e!==null?Am(e):null}function Am(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Am(e);if(t!==null)return t;e=e.sibling}return null}var Um=Je.unstable_scheduleCallback,xu=Je.unstable_cancelCallback,By=Je.unstable_shouldYield,qy=Je.unstable_requestPaint,ae=Je.unstable_now,Gy=Je.unstable_getCurrentPriorityLevel,gc=Je.unstable_ImmediatePriority,Om=Je.unstable_UserBlockingPriority,yi=Je.unstable_NormalPriority,Vy=Je.unstable_LowPriority,jm=Je.unstable_IdlePriority,Oi=null,jt=null;function $y(e){if(jt&&typeof jt.onCommitFiberRoot=="function")try{jt.onCommitFiberRoot(Oi,e,void 0,(e.current.flags&128)===128)}catch{}}var St=Math.clz32?Math.clz32:Zy,Wy=Math.log,Hy=Math.LN2;function Zy(e){return e>>>=0,e===0?32:31-(Wy(e)/Hy|0)|0}var qo=64,Go=4194304;function za(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function vi(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,a=e.suspendedLanes,o=e.pingedLanes,i=n&268435455;if(i!==0){var l=i&~a;l!==0?r=za(l):(o&=i,o!==0&&(r=za(o)))}else i=n&~a,i!==0?r=za(i):o!==0&&(r=za(o));if(r===0)return 0;if(t!==0&&t!==r&&(t&a)===0&&(a=r&-r,o=t&-t,a>=o||a===16&&(o&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-St(t),a=1<<n,r|=e[n],t&=~a;return r}function Qy(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ky(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,o=e.pendingLanes;0<o;){var i=31-St(o),l=1<<i,s=a[i];s===-1?((l&n)===0||(l&r)!==0)&&(a[i]=Qy(l,t)):s<=t&&(e.expiredLanes|=l),o&=~l}}function zs(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Fm(){var e=qo;return qo<<=1,(qo&4194240)===0&&(qo=64),e}function Xl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function io(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-St(t),e[t]=n}function Yy(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var a=31-St(n),o=1<<a;t[a]=0,r[a]=-1,e[a]=-1,n&=~o}}function hc(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-St(n),a=1<<r;a&t|e[r]&t&&(e[r]|=t),n&=~a}}var B=0;function Bm(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var qm,yc,Gm,Vm,$m,Rs=!1,Vo=[],kn=null,Cn=null,_n=null,Wa=new Map,Ha=new Map,vn=[],Xy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function wu(e,t){switch(e){case"focusin":case"focusout":kn=null;break;case"dragenter":case"dragleave":Cn=null;break;case"mouseover":case"mouseout":_n=null;break;case"pointerover":case"pointerout":Wa.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ha.delete(t.pointerId)}}function Ca(e,t,n,r,a,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[a]},t!==null&&(t=so(t),t!==null&&yc(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function Jy(e,t,n,r,a){switch(t){case"focusin":return kn=Ca(kn,e,t,n,r,a),!0;case"dragenter":return Cn=Ca(Cn,e,t,n,r,a),!0;case"mouseover":return _n=Ca(_n,e,t,n,r,a),!0;case"pointerover":var o=a.pointerId;return Wa.set(o,Ca(Wa.get(o)||null,e,t,n,r,a)),!0;case"gotpointercapture":return o=a.pointerId,Ha.set(o,Ca(Ha.get(o)||null,e,t,n,r,a)),!0}return!1}function Wm(e){var t=qn(e.target);if(t!==null){var n=Jn(t);if(n!==null){if(t=n.tag,t===13){if(t=Mm(n),t!==null){e.blockedOn=t,$m(e.priority,function(){Gm(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ai(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ms(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Ls=r,n.target.dispatchEvent(r),Ls=null}else return t=so(n),t!==null&&yc(t),e.blockedOn=n,!1;t.shift()}return!0}function ku(e,t,n){ai(e)&&n.delete(t)}function e0(){Rs=!1,kn!==null&&ai(kn)&&(kn=null),Cn!==null&&ai(Cn)&&(Cn=null),_n!==null&&ai(_n)&&(_n=null),Wa.forEach(ku),Ha.forEach(ku)}function _a(e,t){e.blockedOn===t&&(e.blockedOn=null,Rs||(Rs=!0,Je.unstable_scheduleCallback(Je.unstable_NormalPriority,e0)))}function Za(e){function t(a){return _a(a,e)}if(0<Vo.length){_a(Vo[0],e);for(var n=1;n<Vo.length;n++){var r=Vo[n];r.blockedOn===e&&(r.blockedOn=null)}}for(kn!==null&&_a(kn,e),Cn!==null&&_a(Cn,e),_n!==null&&_a(_n,e),Wa.forEach(t),Ha.forEach(t),n=0;n<vn.length;n++)r=vn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<vn.length&&(n=vn[0],n.blockedOn===null);)Wm(n),n.blockedOn===null&&vn.shift()}var jr=an.ReactCurrentBatchConfig,bi=!0;function t0(e,t,n,r){var a=B,o=jr.transition;jr.transition=null;try{B=1,vc(e,t,n,r)}finally{B=a,jr.transition=o}}function n0(e,t,n,r){var a=B,o=jr.transition;jr.transition=null;try{B=4,vc(e,t,n,r)}finally{B=a,jr.transition=o}}function vc(e,t,n,r){if(bi){var a=Ms(e,t,n,r);if(a===null)os(e,t,r,xi,n),wu(e,r);else if(Jy(a,e,t,n,r))r.stopPropagation();else if(wu(e,r),t&4&&-1<Xy.indexOf(e)){for(;a!==null;){var o=so(a);if(o!==null&&qm(o),o=Ms(e,t,n,r),o===null&&os(e,t,r,xi,n),o===a)break;a=o}a!==null&&r.stopPropagation()}else os(e,t,r,null,n)}}var xi=null;function Ms(e,t,n,r){if(xi=null,e=pc(r),e=qn(e),e!==null)if(t=Jn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Mm(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return xi=e,null}function Hm(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Gy()){case gc:return 1;case Om:return 4;case yi:case Vy:return 16;case jm:return 536870912;default:return 16}default:return 16}}var xn=null,bc=null,oi=null;function Zm(){if(oi)return oi;var e,t=bc,n=t.length,r,a="value"in xn?xn.value:xn.textContent,o=a.length;for(e=0;e<n&&t[e]===a[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===a[o-r];r++);return oi=a.slice(e,1<r?1-r:void 0)}function ii(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function $o(){return!0}function Cu(){return!1}function et(e){function t(n,r,a,o,i){this._reactName=n,this._targetInst=a,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?$o:Cu,this.isPropagationStopped=Cu,this}return ee(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=$o)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=$o)},persist:function(){},isPersistent:$o}),t}var Qr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xc=et(Qr),lo=ee({},Qr,{view:0,detail:0}),r0=et(lo),Jl,es,Sa,ji=ee({},lo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Sa&&(Sa&&e.type==="mousemove"?(Jl=e.screenX-Sa.screenX,es=e.screenY-Sa.screenY):es=Jl=0,Sa=e),Jl)},movementY:function(e){return"movementY"in e?e.movementY:es}}),_u=et(ji),a0=ee({},ji,{dataTransfer:0}),o0=et(a0),i0=ee({},lo,{relatedTarget:0}),ts=et(i0),l0=ee({},Qr,{animationName:0,elapsedTime:0,pseudoElement:0}),s0=et(l0),c0=ee({},Qr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),d0=et(c0),u0=ee({},Qr,{data:0}),Su=et(u0),m0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},f0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},p0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function g0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=p0[e])?!!t[e]:!1}function wc(){return g0}var h0=ee({},lo,{key:function(e){if(e.key){var t=m0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ii(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?f0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wc,charCode:function(e){return e.type==="keypress"?ii(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ii(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),y0=et(h0),v0=ee({},ji,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Iu=et(v0),b0=ee({},lo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wc}),x0=et(b0),w0=ee({},Qr,{propertyName:0,elapsedTime:0,pseudoElement:0}),k0=et(w0),C0=ee({},ji,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),_0=et(C0),S0=[9,13,27,32],kc=en&&"CompositionEvent"in window,Aa=null;en&&"documentMode"in document&&(Aa=document.documentMode);var I0=en&&"TextEvent"in window&&!Aa,Qm=en&&(!kc||Aa&&8<Aa&&11>=Aa),Du=" ",Lu=!1;function Km(e,t){switch(e){case"keyup":return S0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ym(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ir=!1;function D0(e,t){switch(e){case"compositionend":return Ym(t);case"keypress":return t.which!==32?null:(Lu=!0,Du);case"textInput":return e=t.data,e===Du&&Lu?null:e;default:return null}}function L0(e,t){if(Ir)return e==="compositionend"||!kc&&Km(e,t)?(e=Zm(),oi=bc=xn=null,Ir=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Qm&&t.locale!=="ko"?null:t.data;default:return null}}var E0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Eu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!E0[e.type]:t==="textarea"}function Xm(e,t,n,r){Em(r),t=wi(t,"onChange"),0<t.length&&(n=new xc("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Ua=null,Qa=null;function P0(e){df(e,0)}function Fi(e){var t=Er(e);if(km(t))return e}function N0(e,t){if(e==="change")return t}var Jm=!1;en&&(en?(Ho="oninput"in document,Ho||(ns=document.createElement("div"),ns.setAttribute("oninput","return;"),Ho=typeof ns.oninput=="function"),Wo=Ho):Wo=!1,Jm=Wo&&(!document.documentMode||9<document.documentMode));var Wo,Ho,ns;function Pu(){Ua&&(Ua.detachEvent("onpropertychange",ef),Qa=Ua=null)}function ef(e){if(e.propertyName==="value"&&Fi(Qa)){var t=[];Xm(t,Qa,e,pc(e)),Rm(P0,t)}}function z0(e,t,n){e==="focusin"?(Pu(),Ua=t,Qa=n,Ua.attachEvent("onpropertychange",ef)):e==="focusout"&&Pu()}function R0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Fi(Qa)}function M0(e,t){if(e==="click")return Fi(t)}function T0(e,t){if(e==="input"||e==="change")return Fi(t)}function A0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Dt=typeof Object.is=="function"?Object.is:A0;function Ka(e,t){if(Dt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var a=n[r];if(!hs.call(t,a)||!Dt(e[a],t[a]))return!1}return!0}function Nu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function zu(e,t){var n=Nu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Nu(n)}}function tf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?tf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function nf(){for(var e=window,t=pi();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=pi(e.document)}return t}function Cc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function U0(e){var t=nf(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&tf(n.ownerDocument.documentElement,n)){if(r!==null&&Cc(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=n.textContent.length,o=Math.min(r.start,a);r=r.end===void 0?o:Math.min(r.end,a),!e.extend&&o>r&&(a=r,r=o,o=a),a=zu(n,o);var i=zu(n,r);a&&i&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var O0=en&&"documentMode"in document&&11>=document.documentMode,Dr=null,Ts=null,Oa=null,As=!1;function Ru(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;As||Dr==null||Dr!==pi(r)||(r=Dr,"selectionStart"in r&&Cc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Oa&&Ka(Oa,r)||(Oa=r,r=wi(Ts,"onSelect"),0<r.length&&(t=new xc("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Dr)))}function Zo(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Lr={animationend:Zo("Animation","AnimationEnd"),animationiteration:Zo("Animation","AnimationIteration"),animationstart:Zo("Animation","AnimationStart"),transitionend:Zo("Transition","TransitionEnd")},rs={},rf={};en&&(rf=document.createElement("div").style,"AnimationEvent"in window||(delete Lr.animationend.animation,delete Lr.animationiteration.animation,delete Lr.animationstart.animation),"TransitionEvent"in window||delete Lr.transitionend.transition);function Bi(e){if(rs[e])return rs[e];if(!Lr[e])return e;var t=Lr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in rf)return rs[e]=t[n];return e}var af=Bi("animationend"),of=Bi("animationiteration"),lf=Bi("animationstart"),sf=Bi("transitionend"),cf=new Map,Mu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function zn(e,t){cf.set(e,t),Xn(t,[e])}for(Qo=0;Qo<Mu.length;Qo++)Ko=Mu[Qo],Tu=Ko.toLowerCase(),Au=Ko[0].toUpperCase()+Ko.slice(1),zn(Tu,"on"+Au);var Ko,Tu,Au,Qo;zn(af,"onAnimationEnd");zn(of,"onAnimationIteration");zn(lf,"onAnimationStart");zn("dblclick","onDoubleClick");zn("focusin","onFocus");zn("focusout","onBlur");zn(sf,"onTransitionEnd");qr("onMouseEnter",["mouseout","mouseover"]);qr("onMouseLeave",["mouseout","mouseover"]);qr("onPointerEnter",["pointerout","pointerover"]);qr("onPointerLeave",["pointerout","pointerover"]);Xn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Xn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Xn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Xn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Xn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Xn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ra="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),j0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ra));function Uu(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,jy(r,t,void 0,e),e.currentTarget=null}function df(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],a=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var l=r[i],s=l.instance,c=l.currentTarget;if(l=l.listener,s!==o&&a.isPropagationStopped())break e;Uu(a,l,c),o=s}else for(i=0;i<r.length;i++){if(l=r[i],s=l.instance,c=l.currentTarget,l=l.listener,s!==o&&a.isPropagationStopped())break e;Uu(a,l,c),o=s}}}if(hi)throw e=Ns,hi=!1,Ns=null,e}function H(e,t){var n=t[Bs];n===void 0&&(n=t[Bs]=new Set);var r=e+"__bubble";n.has(r)||(uf(t,e,2,!1),n.add(r))}function as(e,t,n){var r=0;t&&(r|=4),uf(n,e,r,t)}var Yo="_reactListening"+Math.random().toString(36).slice(2);function Ya(e){if(!e[Yo]){e[Yo]=!0,ym.forEach(function(n){n!=="selectionchange"&&(j0.has(n)||as(n,!1,e),as(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Yo]||(t[Yo]=!0,as("selectionchange",!1,t))}}function uf(e,t,n,r){switch(Hm(t)){case 1:var a=t0;break;case 4:a=n0;break;default:a=vc}n=a.bind(null,t,n,e),a=void 0,!Ps||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function os(e,t,n,r,a){var o=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var l=r.stateNode.containerInfo;if(l===a||l.nodeType===8&&l.parentNode===a)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&(s=i.stateNode.containerInfo,s===a||s.nodeType===8&&s.parentNode===a))return;i=i.return}for(;l!==null;){if(i=qn(l),i===null)return;if(s=i.tag,s===5||s===6){r=o=i;continue e}l=l.parentNode}}r=r.return}Rm(function(){var c=o,m=pc(n),u=[];e:{var g=cf.get(e);if(g!==void 0){var h=xc,x=e;switch(e){case"keypress":if(ii(n)===0)break e;case"keydown":case"keyup":h=y0;break;case"focusin":x="focus",h=ts;break;case"focusout":x="blur",h=ts;break;case"beforeblur":case"afterblur":h=ts;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=_u;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=o0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=x0;break;case af:case of:case lf:h=s0;break;case sf:h=k0;break;case"scroll":h=r0;break;case"wheel":h=_0;break;case"copy":case"cut":case"paste":h=d0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Iu}var v=(t&4)!==0,S=!v&&e==="scroll",f=v?g!==null?g+"Capture":null:g;v=[];for(var d=c,p;d!==null;){p=d;var y=p.stateNode;if(p.tag===5&&y!==null&&(p=y,f!==null&&(y=$a(d,f),y!=null&&v.push(Xa(d,y,p)))),S)break;d=d.return}0<v.length&&(g=new h(g,x,null,n,m),u.push({event:g,listeners:v}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",g&&n!==Ls&&(x=n.relatedTarget||n.fromElement)&&(qn(x)||x[tn]))break e;if((h||g)&&(g=m.window===m?m:(g=m.ownerDocument)?g.defaultView||g.parentWindow:window,h?(x=n.relatedTarget||n.toElement,h=c,x=x?qn(x):null,x!==null&&(S=Jn(x),x!==S||x.tag!==5&&x.tag!==6)&&(x=null)):(h=null,x=c),h!==x)){if(v=_u,y="onMouseLeave",f="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(v=Iu,y="onPointerLeave",f="onPointerEnter",d="pointer"),S=h==null?g:Er(h),p=x==null?g:Er(x),g=new v(y,d+"leave",h,n,m),g.target=S,g.relatedTarget=p,y=null,qn(m)===c&&(v=new v(f,d+"enter",x,n,m),v.target=p,v.relatedTarget=S,y=v),S=y,h&&x)t:{for(v=h,f=x,d=0,p=v;p;p=Cr(p))d++;for(p=0,y=f;y;y=Cr(y))p++;for(;0<d-p;)v=Cr(v),d--;for(;0<p-d;)f=Cr(f),p--;for(;d--;){if(v===f||f!==null&&v===f.alternate)break t;v=Cr(v),f=Cr(f)}v=null}else v=null;h!==null&&Ou(u,g,h,v,!1),x!==null&&S!==null&&Ou(u,S,x,v,!0)}}e:{if(g=c?Er(c):window,h=g.nodeName&&g.nodeName.toLowerCase(),h==="select"||h==="input"&&g.type==="file")var C=N0;else if(Eu(g))if(Jm)C=T0;else{C=R0;var _=z0}else(h=g.nodeName)&&h.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(C=M0);if(C&&(C=C(e,c))){Xm(u,C,n,m);break e}_&&_(e,g,c),e==="focusout"&&(_=g._wrapperState)&&_.controlled&&g.type==="number"&&Cs(g,"number",g.value)}switch(_=c?Er(c):window,e){case"focusin":(Eu(_)||_.contentEditable==="true")&&(Dr=_,Ts=c,Oa=null);break;case"focusout":Oa=Ts=Dr=null;break;case"mousedown":As=!0;break;case"contextmenu":case"mouseup":case"dragend":As=!1,Ru(u,n,m);break;case"selectionchange":if(O0)break;case"keydown":case"keyup":Ru(u,n,m)}var k;if(kc)e:{switch(e){case"compositionstart":var b="onCompositionStart";break e;case"compositionend":b="onCompositionEnd";break e;case"compositionupdate":b="onCompositionUpdate";break e}b=void 0}else Ir?Km(e,n)&&(b="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(b="onCompositionStart");b&&(Qm&&n.locale!=="ko"&&(Ir||b!=="onCompositionStart"?b==="onCompositionEnd"&&Ir&&(k=Zm()):(xn=m,bc="value"in xn?xn.value:xn.textContent,Ir=!0)),_=wi(c,b),0<_.length&&(b=new Su(b,e,null,n,m),u.push({event:b,listeners:_}),k?b.data=k:(k=Ym(n),k!==null&&(b.data=k)))),(k=I0?D0(e,n):L0(e,n))&&(c=wi(c,"onBeforeInput"),0<c.length&&(m=new Su("onBeforeInput","beforeinput",null,n,m),u.push({event:m,listeners:c}),m.data=k))}df(u,t)})}function Xa(e,t,n){return{instance:e,listener:t,currentTarget:n}}function wi(e,t){for(var n=t+"Capture",r=[];e!==null;){var a=e,o=a.stateNode;a.tag===5&&o!==null&&(a=o,o=$a(e,n),o!=null&&r.unshift(Xa(e,o,a)),o=$a(e,t),o!=null&&r.push(Xa(e,o,a))),e=e.return}return r}function Cr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Ou(e,t,n,r,a){for(var o=t._reactName,i=[];n!==null&&n!==r;){var l=n,s=l.alternate,c=l.stateNode;if(s!==null&&s===r)break;l.tag===5&&c!==null&&(l=c,a?(s=$a(n,o),s!=null&&i.unshift(Xa(n,s,l))):a||(s=$a(n,o),s!=null&&i.push(Xa(n,s,l)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var F0=/\r\n?/g,B0=/\u0000|\uFFFD/g;function ju(e){return(typeof e=="string"?e:""+e).replace(F0,`
`).replace(B0,"")}function Xo(e,t,n){if(t=ju(t),ju(e)!==t&&n)throw Error(I(425))}function ki(){}var Us=null,Os=null;function js(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Fs=typeof setTimeout=="function"?setTimeout:void 0,q0=typeof clearTimeout=="function"?clearTimeout:void 0,Fu=typeof Promise=="function"?Promise:void 0,G0=typeof queueMicrotask=="function"?queueMicrotask:typeof Fu<"u"?function(e){return Fu.resolve(null).then(e).catch(V0)}:Fs;function V0(e){setTimeout(function(){throw e})}function is(e,t){var n=t,r=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(r===0){e.removeChild(a),Za(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=a}while(n);Za(t)}function Sn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Bu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Kr=Math.random().toString(36).slice(2),Ot="__reactFiber$"+Kr,Ja="__reactProps$"+Kr,tn="__reactContainer$"+Kr,Bs="__reactEvents$"+Kr,$0="__reactListeners$"+Kr,W0="__reactHandles$"+Kr;function qn(e){var t=e[Ot];if(t)return t;for(var n=e.parentNode;n;){if(t=n[tn]||n[Ot]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Bu(e);e!==null;){if(n=e[Ot])return n;e=Bu(e)}return t}e=n,n=e.parentNode}return null}function so(e){return e=e[Ot]||e[tn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Er(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(I(33))}function qi(e){return e[Ja]||null}var qs=[],Pr=-1;function Rn(e){return{current:e}}function Z(e){0>Pr||(e.current=qs[Pr],qs[Pr]=null,Pr--)}function V(e,t){Pr++,qs[Pr]=e.current,e.current=t}var Nn={},Ne=Rn(Nn),Be=Rn(!1),Hn=Nn;function Gr(e,t){var n=e.type.contextTypes;if(!n)return Nn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var a={},o;for(o in n)a[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function qe(e){return e=e.childContextTypes,e!=null}function Ci(){Z(Be),Z(Ne)}function qu(e,t,n){if(Ne.current!==Nn)throw Error(I(168));V(Ne,t),V(Be,n)}function mf(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var a in r)if(!(a in t))throw Error(I(108,zy(e)||"Unknown",a));return ee({},n,r)}function _i(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Nn,Hn=Ne.current,V(Ne,e),V(Be,Be.current),!0}function Gu(e,t,n){var r=e.stateNode;if(!r)throw Error(I(169));n?(e=mf(e,t,Hn),r.__reactInternalMemoizedMergedChildContext=e,Z(Be),Z(Ne),V(Ne,e)):Z(Be),V(Be,n)}var Kt=null,Gi=!1,ls=!1;function ff(e){Kt===null?Kt=[e]:Kt.push(e)}function H0(e){Gi=!0,ff(e)}function Mn(){if(!ls&&Kt!==null){ls=!0;var e=0,t=B;try{var n=Kt;for(B=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Kt=null,Gi=!1}catch(a){throw Kt!==null&&(Kt=Kt.slice(e+1)),Um(gc,Mn),a}finally{B=t,ls=!1}}return null}var Nr=[],zr=0,Si=null,Ii=0,ct=[],dt=0,Zn=null,Yt=1,Xt="";function Fn(e,t){Nr[zr++]=Ii,Nr[zr++]=Si,Si=e,Ii=t}function pf(e,t,n){ct[dt++]=Yt,ct[dt++]=Xt,ct[dt++]=Zn,Zn=e;var r=Yt;e=Xt;var a=32-St(r)-1;r&=~(1<<a),n+=1;var o=32-St(t)+a;if(30<o){var i=a-a%5;o=(r&(1<<i)-1).toString(32),r>>=i,a-=i,Yt=1<<32-St(t)+a|n<<a|r,Xt=o+e}else Yt=1<<o|n<<a|r,Xt=e}function _c(e){e.return!==null&&(Fn(e,1),pf(e,1,0))}function Sc(e){for(;e===Si;)Si=Nr[--zr],Nr[zr]=null,Ii=Nr[--zr],Nr[zr]=null;for(;e===Zn;)Zn=ct[--dt],ct[dt]=null,Xt=ct[--dt],ct[dt]=null,Yt=ct[--dt],ct[dt]=null}var Xe=null,Ye=null,K=!1,_t=null;function gf(e,t){var n=ut(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Vu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Xe=e,Ye=Sn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Xe=e,Ye=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Zn!==null?{id:Yt,overflow:Xt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=ut(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Xe=e,Ye=null,!0):!1;default:return!1}}function Gs(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Vs(e){if(K){var t=Ye;if(t){var n=t;if(!Vu(e,t)){if(Gs(e))throw Error(I(418));t=Sn(n.nextSibling);var r=Xe;t&&Vu(e,t)?gf(r,n):(e.flags=e.flags&-4097|2,K=!1,Xe=e)}}else{if(Gs(e))throw Error(I(418));e.flags=e.flags&-4097|2,K=!1,Xe=e}}}function $u(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Xe=e}function Jo(e){if(e!==Xe)return!1;if(!K)return $u(e),K=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!js(e.type,e.memoizedProps)),t&&(t=Ye)){if(Gs(e))throw hf(),Error(I(418));for(;t;)gf(e,t),t=Sn(t.nextSibling)}if($u(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Ye=Sn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Ye=null}}else Ye=Xe?Sn(e.stateNode.nextSibling):null;return!0}function hf(){for(var e=Ye;e;)e=Sn(e.nextSibling)}function Vr(){Ye=Xe=null,K=!1}function Ic(e){_t===null?_t=[e]:_t.push(e)}var Z0=an.ReactCurrentBatchConfig;function Ia(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(I(309));var r=n.stateNode}if(!r)throw Error(I(147,e));var a=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(i){var l=a.refs;i===null?delete l[o]:l[o]=i},t._stringRef=o,t)}if(typeof e!="string")throw Error(I(284));if(!n._owner)throw Error(I(290,e))}return e}function ei(e,t){throw e=Object.prototype.toString.call(t),Error(I(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Wu(e){var t=e._init;return t(e._payload)}function yf(e){function t(f,d){if(e){var p=f.deletions;p===null?(f.deletions=[d],f.flags|=16):p.push(d)}}function n(f,d){if(!e)return null;for(;d!==null;)t(f,d),d=d.sibling;return null}function r(f,d){for(f=new Map;d!==null;)d.key!==null?f.set(d.key,d):f.set(d.index,d),d=d.sibling;return f}function a(f,d){return f=En(f,d),f.index=0,f.sibling=null,f}function o(f,d,p){return f.index=p,e?(p=f.alternate,p!==null?(p=p.index,p<d?(f.flags|=2,d):p):(f.flags|=2,d)):(f.flags|=1048576,d)}function i(f){return e&&f.alternate===null&&(f.flags|=2),f}function l(f,d,p,y){return d===null||d.tag!==6?(d=ps(p,f.mode,y),d.return=f,d):(d=a(d,p),d.return=f,d)}function s(f,d,p,y){var C=p.type;return C===Sr?m(f,d,p.props.children,y,p.key):d!==null&&(d.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===hn&&Wu(C)===d.type)?(y=a(d,p.props),y.ref=Ia(f,d,p),y.return=f,y):(y=fi(p.type,p.key,p.props,null,f.mode,y),y.ref=Ia(f,d,p),y.return=f,y)}function c(f,d,p,y){return d===null||d.tag!==4||d.stateNode.containerInfo!==p.containerInfo||d.stateNode.implementation!==p.implementation?(d=gs(p,f.mode,y),d.return=f,d):(d=a(d,p.children||[]),d.return=f,d)}function m(f,d,p,y,C){return d===null||d.tag!==7?(d=Wn(p,f.mode,y,C),d.return=f,d):(d=a(d,p),d.return=f,d)}function u(f,d,p){if(typeof d=="string"&&d!==""||typeof d=="number")return d=ps(""+d,f.mode,p),d.return=f,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case jo:return p=fi(d.type,d.key,d.props,null,f.mode,p),p.ref=Ia(f,null,d),p.return=f,p;case _r:return d=gs(d,f.mode,p),d.return=f,d;case hn:var y=d._init;return u(f,y(d._payload),p)}if(Na(d)||ka(d))return d=Wn(d,f.mode,p,null),d.return=f,d;ei(f,d)}return null}function g(f,d,p,y){var C=d!==null?d.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return C!==null?null:l(f,d,""+p,y);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case jo:return p.key===C?s(f,d,p,y):null;case _r:return p.key===C?c(f,d,p,y):null;case hn:return C=p._init,g(f,d,C(p._payload),y)}if(Na(p)||ka(p))return C!==null?null:m(f,d,p,y,null);ei(f,p)}return null}function h(f,d,p,y,C){if(typeof y=="string"&&y!==""||typeof y=="number")return f=f.get(p)||null,l(d,f,""+y,C);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case jo:return f=f.get(y.key===null?p:y.key)||null,s(d,f,y,C);case _r:return f=f.get(y.key===null?p:y.key)||null,c(d,f,y,C);case hn:var _=y._init;return h(f,d,p,_(y._payload),C)}if(Na(y)||ka(y))return f=f.get(p)||null,m(d,f,y,C,null);ei(d,y)}return null}function x(f,d,p,y){for(var C=null,_=null,k=d,b=d=0,L=null;k!==null&&b<p.length;b++){k.index>b?(L=k,k=null):L=k.sibling;var D=g(f,k,p[b],y);if(D===null){k===null&&(k=L);break}e&&k&&D.alternate===null&&t(f,k),d=o(D,d,b),_===null?C=D:_.sibling=D,_=D,k=L}if(b===p.length)return n(f,k),K&&Fn(f,b),C;if(k===null){for(;b<p.length;b++)k=u(f,p[b],y),k!==null&&(d=o(k,d,b),_===null?C=k:_.sibling=k,_=k);return K&&Fn(f,b),C}for(k=r(f,k);b<p.length;b++)L=h(k,f,b,p[b],y),L!==null&&(e&&L.alternate!==null&&k.delete(L.key===null?b:L.key),d=o(L,d,b),_===null?C=L:_.sibling=L,_=L);return e&&k.forEach(function(P){return t(f,P)}),K&&Fn(f,b),C}function v(f,d,p,y){var C=ka(p);if(typeof C!="function")throw Error(I(150));if(p=C.call(p),p==null)throw Error(I(151));for(var _=C=null,k=d,b=d=0,L=null,D=p.next();k!==null&&!D.done;b++,D=p.next()){k.index>b?(L=k,k=null):L=k.sibling;var P=g(f,k,D.value,y);if(P===null){k===null&&(k=L);break}e&&k&&P.alternate===null&&t(f,k),d=o(P,d,b),_===null?C=P:_.sibling=P,_=P,k=L}if(D.done)return n(f,k),K&&Fn(f,b),C;if(k===null){for(;!D.done;b++,D=p.next())D=u(f,D.value,y),D!==null&&(d=o(D,d,b),_===null?C=D:_.sibling=D,_=D);return K&&Fn(f,b),C}for(k=r(f,k);!D.done;b++,D=p.next())D=h(k,f,b,D.value,y),D!==null&&(e&&D.alternate!==null&&k.delete(D.key===null?b:D.key),d=o(D,d,b),_===null?C=D:_.sibling=D,_=D);return e&&k.forEach(function(z){return t(f,z)}),K&&Fn(f,b),C}function S(f,d,p,y){if(typeof p=="object"&&p!==null&&p.type===Sr&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case jo:e:{for(var C=p.key,_=d;_!==null;){if(_.key===C){if(C=p.type,C===Sr){if(_.tag===7){n(f,_.sibling),d=a(_,p.props.children),d.return=f,f=d;break e}}else if(_.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===hn&&Wu(C)===_.type){n(f,_.sibling),d=a(_,p.props),d.ref=Ia(f,_,p),d.return=f,f=d;break e}n(f,_);break}else t(f,_);_=_.sibling}p.type===Sr?(d=Wn(p.props.children,f.mode,y,p.key),d.return=f,f=d):(y=fi(p.type,p.key,p.props,null,f.mode,y),y.ref=Ia(f,d,p),y.return=f,f=y)}return i(f);case _r:e:{for(_=p.key;d!==null;){if(d.key===_)if(d.tag===4&&d.stateNode.containerInfo===p.containerInfo&&d.stateNode.implementation===p.implementation){n(f,d.sibling),d=a(d,p.children||[]),d.return=f,f=d;break e}else{n(f,d);break}else t(f,d);d=d.sibling}d=gs(p,f.mode,y),d.return=f,f=d}return i(f);case hn:return _=p._init,S(f,d,_(p._payload),y)}if(Na(p))return x(f,d,p,y);if(ka(p))return v(f,d,p,y);ei(f,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,d!==null&&d.tag===6?(n(f,d.sibling),d=a(d,p),d.return=f,f=d):(n(f,d),d=ps(p,f.mode,y),d.return=f,f=d),i(f)):n(f,d)}return S}var $r=yf(!0),vf=yf(!1),Di=Rn(null),Li=null,Rr=null,Dc=null;function Lc(){Dc=Rr=Li=null}function Ec(e){var t=Di.current;Z(Di),e._currentValue=t}function $s(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Fr(e,t){Li=e,Dc=Rr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Fe=!0),e.firstContext=null)}function ft(e){var t=e._currentValue;if(Dc!==e)if(e={context:e,memoizedValue:t,next:null},Rr===null){if(Li===null)throw Error(I(308));Rr=e,Li.dependencies={lanes:0,firstContext:e}}else Rr=Rr.next=e;return t}var Gn=null;function Pc(e){Gn===null?Gn=[e]:Gn.push(e)}function bf(e,t,n,r){var a=t.interleaved;return a===null?(n.next=n,Pc(t)):(n.next=a.next,a.next=n),t.interleaved=n,nn(e,r)}function nn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var yn=!1;function Nc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function xf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Jt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function In(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(T&2)!==0){var a=r.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),r.pending=t,nn(e,n)}return a=r.interleaved,a===null?(t.next=t,Pc(r)):(t.next=a.next,a.next=t),r.interleaved=t,nn(e,n)}function li(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,hc(e,n)}}function Hu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var a=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?a=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?a=o=t:o=o.next=t}else a=o=t;n={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ei(e,t,n,r){var a=e.updateQueue;yn=!1;var o=a.firstBaseUpdate,i=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var s=l,c=s.next;s.next=null,i===null?o=c:i.next=c,i=s;var m=e.alternate;m!==null&&(m=m.updateQueue,l=m.lastBaseUpdate,l!==i&&(l===null?m.firstBaseUpdate=c:l.next=c,m.lastBaseUpdate=s))}if(o!==null){var u=a.baseState;i=0,m=c=s=null,l=o;do{var g=l.lane,h=l.eventTime;if((r&g)===g){m!==null&&(m=m.next={eventTime:h,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var x=e,v=l;switch(g=t,h=n,v.tag){case 1:if(x=v.payload,typeof x=="function"){u=x.call(h,u,g);break e}u=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=v.payload,g=typeof x=="function"?x.call(h,u,g):x,g==null)break e;u=ee({},u,g);break e;case 2:yn=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,g=a.effects,g===null?a.effects=[l]:g.push(l))}else h={eventTime:h,lane:g,tag:l.tag,payload:l.payload,callback:l.callback,next:null},m===null?(c=m=h,s=u):m=m.next=h,i|=g;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;g=l,l=g.next,g.next=null,a.lastBaseUpdate=g,a.shared.pending=null}}while(!0);if(m===null&&(s=u),a.baseState=s,a.firstBaseUpdate=c,a.lastBaseUpdate=m,t=a.shared.interleaved,t!==null){a=t;do i|=a.lane,a=a.next;while(a!==t)}else o===null&&(a.shared.lanes=0);Kn|=i,e.lanes=i,e.memoizedState=u}}function Zu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],a=r.callback;if(a!==null){if(r.callback=null,r=n,typeof a!="function")throw Error(I(191,a));a.call(r)}}}var co={},Ft=Rn(co),eo=Rn(co),to=Rn(co);function Vn(e){if(e===co)throw Error(I(174));return e}function zc(e,t){switch(V(to,t),V(eo,e),V(Ft,co),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Ss(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Ss(t,e)}Z(Ft),V(Ft,t)}function Wr(){Z(Ft),Z(eo),Z(to)}function wf(e){Vn(to.current);var t=Vn(Ft.current),n=Ss(t,e.type);t!==n&&(V(eo,e),V(Ft,n))}function Rc(e){eo.current===e&&(Z(Ft),Z(eo))}var X=Rn(0);function Pi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ss=[];function Mc(){for(var e=0;e<ss.length;e++)ss[e]._workInProgressVersionPrimary=null;ss.length=0}var si=an.ReactCurrentDispatcher,cs=an.ReactCurrentBatchConfig,Qn=0,J=null,ue=null,he=null,Ni=!1,ja=!1,no=0,Q0=0;function Le(){throw Error(I(321))}function Tc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Dt(e[n],t[n]))return!1;return!0}function Ac(e,t,n,r,a,o){if(Qn=o,J=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,si.current=e===null||e.memoizedState===null?J0:ev,e=n(r,a),ja){o=0;do{if(ja=!1,no=0,25<=o)throw Error(I(301));o+=1,he=ue=null,t.updateQueue=null,si.current=tv,e=n(r,a)}while(ja)}if(si.current=zi,t=ue!==null&&ue.next!==null,Qn=0,he=ue=J=null,Ni=!1,t)throw Error(I(300));return e}function Uc(){var e=no!==0;return no=0,e}function Ut(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return he===null?J.memoizedState=he=e:he=he.next=e,he}function pt(){if(ue===null){var e=J.alternate;e=e!==null?e.memoizedState:null}else e=ue.next;var t=he===null?J.memoizedState:he.next;if(t!==null)he=t,ue=e;else{if(e===null)throw Error(I(310));ue=e,e={memoizedState:ue.memoizedState,baseState:ue.baseState,baseQueue:ue.baseQueue,queue:ue.queue,next:null},he===null?J.memoizedState=he=e:he=he.next=e}return he}function ro(e,t){return typeof t=="function"?t(e):t}function ds(e){var t=pt(),n=t.queue;if(n===null)throw Error(I(311));n.lastRenderedReducer=e;var r=ue,a=r.baseQueue,o=n.pending;if(o!==null){if(a!==null){var i=a.next;a.next=o.next,o.next=i}r.baseQueue=a=o,n.pending=null}if(a!==null){o=a.next,r=r.baseState;var l=i=null,s=null,c=o;do{var m=c.lane;if((Qn&m)===m)s!==null&&(s=s.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var u={lane:m,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};s===null?(l=s=u,i=r):s=s.next=u,J.lanes|=m,Kn|=m}c=c.next}while(c!==null&&c!==o);s===null?i=r:s.next=l,Dt(r,t.memoizedState)||(Fe=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){a=e;do o=a.lane,J.lanes|=o,Kn|=o,a=a.next;while(a!==e)}else a===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function us(e){var t=pt(),n=t.queue;if(n===null)throw Error(I(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var i=a=a.next;do o=e(o,i.action),i=i.next;while(i!==a);Dt(o,t.memoizedState)||(Fe=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function kf(){}function Cf(e,t){var n=J,r=pt(),a=t(),o=!Dt(r.memoizedState,a);if(o&&(r.memoizedState=a,Fe=!0),r=r.queue,Oc(If.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||he!==null&&he.memoizedState.tag&1){if(n.flags|=2048,ao(9,Sf.bind(null,n,r,a,t),void 0,null),ye===null)throw Error(I(349));(Qn&30)!==0||_f(n,t,a)}return a}function _f(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=J.updateQueue,t===null?(t={lastEffect:null,stores:null},J.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Sf(e,t,n,r){t.value=n,t.getSnapshot=r,Df(t)&&Lf(e)}function If(e,t,n){return n(function(){Df(t)&&Lf(e)})}function Df(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Dt(e,n)}catch{return!0}}function Lf(e){var t=nn(e,1);t!==null&&It(t,e,1,-1)}function Qu(e){var t=Ut();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ro,lastRenderedState:e},t.queue=e,e=e.dispatch=X0.bind(null,J,e),[t.memoizedState,e]}function ao(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=J.updateQueue,t===null?(t={lastEffect:null,stores:null},J.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Ef(){return pt().memoizedState}function ci(e,t,n,r){var a=Ut();J.flags|=e,a.memoizedState=ao(1|t,n,void 0,r===void 0?null:r)}function Vi(e,t,n,r){var a=pt();r=r===void 0?null:r;var o=void 0;if(ue!==null){var i=ue.memoizedState;if(o=i.destroy,r!==null&&Tc(r,i.deps)){a.memoizedState=ao(t,n,o,r);return}}J.flags|=e,a.memoizedState=ao(1|t,n,o,r)}function Ku(e,t){return ci(8390656,8,e,t)}function Oc(e,t){return Vi(2048,8,e,t)}function Pf(e,t){return Vi(4,2,e,t)}function Nf(e,t){return Vi(4,4,e,t)}function zf(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Rf(e,t,n){return n=n!=null?n.concat([e]):null,Vi(4,4,zf.bind(null,t,e),n)}function jc(){}function Mf(e,t){var n=pt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Tc(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Tf(e,t){var n=pt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Tc(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Af(e,t,n){return(Qn&21)===0?(e.baseState&&(e.baseState=!1,Fe=!0),e.memoizedState=n):(Dt(n,t)||(n=Fm(),J.lanes|=n,Kn|=n,e.baseState=!0),t)}function K0(e,t){var n=B;B=n!==0&&4>n?n:4,e(!0);var r=cs.transition;cs.transition={};try{e(!1),t()}finally{B=n,cs.transition=r}}function Uf(){return pt().memoizedState}function Y0(e,t,n){var r=Ln(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Of(e))jf(t,n);else if(n=bf(e,t,n,r),n!==null){var a=Te();It(n,e,r,a),Ff(n,t,r)}}function X0(e,t,n){var r=Ln(e),a={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Of(e))jf(t,a);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,l=o(i,n);if(a.hasEagerState=!0,a.eagerState=l,Dt(l,i)){var s=t.interleaved;s===null?(a.next=a,Pc(t)):(a.next=s.next,s.next=a),t.interleaved=a;return}}catch{}n=bf(e,t,a,r),n!==null&&(a=Te(),It(n,e,r,a),Ff(n,t,r))}}function Of(e){var t=e.alternate;return e===J||t!==null&&t===J}function jf(e,t){ja=Ni=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ff(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,hc(e,n)}}var zi={readContext:ft,useCallback:Le,useContext:Le,useEffect:Le,useImperativeHandle:Le,useInsertionEffect:Le,useLayoutEffect:Le,useMemo:Le,useReducer:Le,useRef:Le,useState:Le,useDebugValue:Le,useDeferredValue:Le,useTransition:Le,useMutableSource:Le,useSyncExternalStore:Le,useId:Le,unstable_isNewReconciler:!1},J0={readContext:ft,useCallback:function(e,t){return Ut().memoizedState=[e,t===void 0?null:t],e},useContext:ft,useEffect:Ku,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,ci(4194308,4,zf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ci(4194308,4,e,t)},useInsertionEffect:function(e,t){return ci(4,2,e,t)},useMemo:function(e,t){var n=Ut();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ut();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Y0.bind(null,J,e),[r.memoizedState,e]},useRef:function(e){var t=Ut();return e={current:e},t.memoizedState=e},useState:Qu,useDebugValue:jc,useDeferredValue:function(e){return Ut().memoizedState=e},useTransition:function(){var e=Qu(!1),t=e[0];return e=K0.bind(null,e[1]),Ut().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=J,a=Ut();if(K){if(n===void 0)throw Error(I(407));n=n()}else{if(n=t(),ye===null)throw Error(I(349));(Qn&30)!==0||_f(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Ku(If.bind(null,r,o,e),[e]),r.flags|=2048,ao(9,Sf.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=Ut(),t=ye.identifierPrefix;if(K){var n=Xt,r=Yt;n=(r&~(1<<32-St(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=no++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Q0++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},ev={readContext:ft,useCallback:Mf,useContext:ft,useEffect:Oc,useImperativeHandle:Rf,useInsertionEffect:Pf,useLayoutEffect:Nf,useMemo:Tf,useReducer:ds,useRef:Ef,useState:function(){return ds(ro)},useDebugValue:jc,useDeferredValue:function(e){var t=pt();return Af(t,ue.memoizedState,e)},useTransition:function(){var e=ds(ro)[0],t=pt().memoizedState;return[e,t]},useMutableSource:kf,useSyncExternalStore:Cf,useId:Uf,unstable_isNewReconciler:!1},tv={readContext:ft,useCallback:Mf,useContext:ft,useEffect:Oc,useImperativeHandle:Rf,useInsertionEffect:Pf,useLayoutEffect:Nf,useMemo:Tf,useReducer:us,useRef:Ef,useState:function(){return us(ro)},useDebugValue:jc,useDeferredValue:function(e){var t=pt();return ue===null?t.memoizedState=e:Af(t,ue.memoizedState,e)},useTransition:function(){var e=us(ro)[0],t=pt().memoizedState;return[e,t]},useMutableSource:kf,useSyncExternalStore:Cf,useId:Uf,unstable_isNewReconciler:!1};function kt(e,t){if(e&&e.defaultProps){t=ee({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Ws(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:ee({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var $i={isMounted:function(e){return(e=e._reactInternals)?Jn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Te(),a=Ln(e),o=Jt(r,a);o.payload=t,n!=null&&(o.callback=n),t=In(e,o,a),t!==null&&(It(t,e,a,r),li(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Te(),a=Ln(e),o=Jt(r,a);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=In(e,o,a),t!==null&&(It(t,e,a,r),li(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Te(),r=Ln(e),a=Jt(n,r);a.tag=2,t!=null&&(a.callback=t),t=In(e,a,r),t!==null&&(It(t,e,r,n),li(t,e,r))}};function Yu(e,t,n,r,a,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!Ka(n,r)||!Ka(a,o):!0}function Bf(e,t,n){var r=!1,a=Nn,o=t.contextType;return typeof o=="object"&&o!==null?o=ft(o):(a=qe(t)?Hn:Ne.current,r=t.contextTypes,o=(r=r!=null)?Gr(e,a):Nn),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=$i,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=o),t}function Xu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&$i.enqueueReplaceState(t,t.state,null)}function Hs(e,t,n,r){var a=e.stateNode;a.props=n,a.state=e.memoizedState,a.refs={},Nc(e);var o=t.contextType;typeof o=="object"&&o!==null?a.context=ft(o):(o=qe(t)?Hn:Ne.current,a.context=Gr(e,o)),a.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Ws(e,t,o,n),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&$i.enqueueReplaceState(a,a.state,null),Ei(e,n,a,r),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function Hr(e,t){try{var n="",r=t;do n+=Ny(r),r=r.return;while(r);var a=n}catch(o){a=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:a,digest:null}}function ms(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Zs(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var nv=typeof WeakMap=="function"?WeakMap:Map;function qf(e,t,n){n=Jt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Mi||(Mi=!0,ac=r),Zs(e,t)},n}function Gf(e,t,n){n=Jt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var a=t.value;n.payload=function(){return r(a)},n.callback=function(){Zs(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Zs(e,t),typeof r!="function"&&(Dn===null?Dn=new Set([this]):Dn.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Ju(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new nv;var a=new Set;r.set(t,a)}else a=r.get(t),a===void 0&&(a=new Set,r.set(t,a));a.has(n)||(a.add(n),e=hv.bind(null,e,t,n),t.then(e,e))}function em(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function tm(e,t,n,r,a){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Jt(-1,1),t.tag=2,In(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=a,e)}var rv=an.ReactCurrentOwner,Fe=!1;function Me(e,t,n,r){t.child=e===null?vf(t,null,n,r):$r(t,e.child,n,r)}function nm(e,t,n,r,a){n=n.render;var o=t.ref;return Fr(t,a),r=Ac(e,t,n,r,o,a),n=Uc(),e!==null&&!Fe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,rn(e,t,a)):(K&&n&&_c(t),t.flags|=1,Me(e,t,r,a),t.child)}function rm(e,t,n,r,a){if(e===null){var o=n.type;return typeof o=="function"&&!Hc(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Vf(e,t,o,r,a)):(e=fi(n.type,null,r,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,(e.lanes&a)===0){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:Ka,n(i,r)&&e.ref===t.ref)return rn(e,t,a)}return t.flags|=1,e=En(o,r),e.ref=t.ref,e.return=t,t.child=e}function Vf(e,t,n,r,a){if(e!==null){var o=e.memoizedProps;if(Ka(o,r)&&e.ref===t.ref)if(Fe=!1,t.pendingProps=r=o,(e.lanes&a)!==0)(e.flags&131072)!==0&&(Fe=!0);else return t.lanes=e.lanes,rn(e,t,a)}return Qs(e,t,n,r,a)}function $f(e,t,n){var r=t.pendingProps,a=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},V(Tr,Ke),Ke|=n;else{if((n&1073741824)===0)return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,V(Tr,Ke),Ke|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,V(Tr,Ke),Ke|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,V(Tr,Ke),Ke|=r;return Me(e,t,a,n),t.child}function Wf(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Qs(e,t,n,r,a){var o=qe(n)?Hn:Ne.current;return o=Gr(t,o),Fr(t,a),n=Ac(e,t,n,r,o,a),r=Uc(),e!==null&&!Fe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,rn(e,t,a)):(K&&r&&_c(t),t.flags|=1,Me(e,t,n,a),t.child)}function am(e,t,n,r,a){if(qe(n)){var o=!0;_i(t)}else o=!1;if(Fr(t,a),t.stateNode===null)di(e,t),Bf(t,n,r),Hs(t,n,r,a),r=!0;else if(e===null){var i=t.stateNode,l=t.memoizedProps;i.props=l;var s=i.context,c=n.contextType;typeof c=="object"&&c!==null?c=ft(c):(c=qe(n)?Hn:Ne.current,c=Gr(t,c));var m=n.getDerivedStateFromProps,u=typeof m=="function"||typeof i.getSnapshotBeforeUpdate=="function";u||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==r||s!==c)&&Xu(t,i,r,c),yn=!1;var g=t.memoizedState;i.state=g,Ei(t,r,i,a),s=t.memoizedState,l!==r||g!==s||Be.current||yn?(typeof m=="function"&&(Ws(t,n,m,r),s=t.memoizedState),(l=yn||Yu(t,n,l,r,g,s,c))?(u||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),i.props=r,i.state=s,i.context=c,r=l):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,xf(e,t),l=t.memoizedProps,c=t.type===t.elementType?l:kt(t.type,l),i.props=c,u=t.pendingProps,g=i.context,s=n.contextType,typeof s=="object"&&s!==null?s=ft(s):(s=qe(n)?Hn:Ne.current,s=Gr(t,s));var h=n.getDerivedStateFromProps;(m=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==u||g!==s)&&Xu(t,i,r,s),yn=!1,g=t.memoizedState,i.state=g,Ei(t,r,i,a);var x=t.memoizedState;l!==u||g!==x||Be.current||yn?(typeof h=="function"&&(Ws(t,n,h,r),x=t.memoizedState),(c=yn||Yu(t,n,c,r,g,x,s)||!1)?(m||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,x,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,x,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=x),i.props=r,i.state=x,i.context=s,r=c):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return Ks(e,t,n,r,o,a)}function Ks(e,t,n,r,a,o){Wf(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return a&&Gu(t,n,!1),rn(e,t,o);r=t.stateNode,rv.current=t;var l=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=$r(t,e.child,null,o),t.child=$r(t,null,l,o)):Me(e,t,l,o),t.memoizedState=r.state,a&&Gu(t,n,!0),t.child}function Hf(e){var t=e.stateNode;t.pendingContext?qu(e,t.pendingContext,t.pendingContext!==t.context):t.context&&qu(e,t.context,!1),zc(e,t.containerInfo)}function om(e,t,n,r,a){return Vr(),Ic(a),t.flags|=256,Me(e,t,n,r),t.child}var Ys={dehydrated:null,treeContext:null,retryLane:0};function Xs(e){return{baseLanes:e,cachePool:null,transitions:null}}function Zf(e,t,n){var r=t.pendingProps,a=X.current,o=!1,i=(t.flags&128)!==0,l;if((l=i)||(l=e!==null&&e.memoizedState===null?!1:(a&2)!==0),l?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),V(X,a&1),e===null)return Vs(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=r.children,e=r.fallback,o?(r=t.mode,o=t.child,i={mode:"hidden",children:i},(r&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=i):o=Zi(i,r,0,null),e=Wn(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=Xs(n),t.memoizedState=Ys,e):Fc(t,i));if(a=e.memoizedState,a!==null&&(l=a.dehydrated,l!==null))return av(e,t,i,r,l,a,n);if(o){o=r.fallback,i=t.mode,a=e.child,l=a.sibling;var s={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==a?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=En(a,s),r.subtreeFlags=a.subtreeFlags&14680064),l!==null?o=En(l,o):(o=Wn(o,i,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,i=e.child.memoizedState,i=i===null?Xs(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},o.memoizedState=i,o.childLanes=e.childLanes&~n,t.memoizedState=Ys,r}return o=e.child,e=o.sibling,r=En(o,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Fc(e,t){return t=Zi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function ti(e,t,n,r){return r!==null&&Ic(r),$r(t,e.child,null,n),e=Fc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function av(e,t,n,r,a,o,i){if(n)return t.flags&256?(t.flags&=-257,r=ms(Error(I(422))),ti(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,a=t.mode,r=Zi({mode:"visible",children:r.children},a,0,null),o=Wn(o,a,i,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,(t.mode&1)!==0&&$r(t,e.child,null,i),t.child.memoizedState=Xs(i),t.memoizedState=Ys,o);if((t.mode&1)===0)return ti(e,t,i,null);if(a.data==="$!"){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,o=Error(I(419)),r=ms(o,r,void 0),ti(e,t,i,r)}if(l=(i&e.childLanes)!==0,Fe||l){if(r=ye,r!==null){switch(i&-i){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(r.suspendedLanes|i))!==0?0:a,a!==0&&a!==o.retryLane&&(o.retryLane=a,nn(e,a),It(r,e,a,-1))}return Wc(),r=ms(Error(I(421))),ti(e,t,i,r)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=yv.bind(null,e),a._reactRetry=t,null):(e=o.treeContext,Ye=Sn(a.nextSibling),Xe=t,K=!0,_t=null,e!==null&&(ct[dt++]=Yt,ct[dt++]=Xt,ct[dt++]=Zn,Yt=e.id,Xt=e.overflow,Zn=t),t=Fc(t,r.children),t.flags|=4096,t)}function im(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),$s(e.return,t,n)}function fs(e,t,n,r,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=a)}function Qf(e,t,n){var r=t.pendingProps,a=r.revealOrder,o=r.tail;if(Me(e,t,r.children,n),r=X.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&im(e,n,t);else if(e.tag===19)im(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(V(X,r),(t.mode&1)===0)t.memoizedState=null;else switch(a){case"forwards":for(n=t.child,a=null;n!==null;)e=n.alternate,e!==null&&Pi(e)===null&&(a=n),n=n.sibling;n=a,n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),fs(t,!1,a,n,o);break;case"backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Pi(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}fs(t,!0,n,null,o);break;case"together":fs(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function di(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function rn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Kn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(I(153));if(t.child!==null){for(e=t.child,n=En(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=En(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ov(e,t,n){switch(t.tag){case 3:Hf(t),Vr();break;case 5:wf(t);break;case 1:qe(t.type)&&_i(t);break;case 4:zc(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,a=t.memoizedProps.value;V(Di,r._currentValue),r._currentValue=a;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(V(X,X.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Zf(e,t,n):(V(X,X.current&1),e=rn(e,t,n),e!==null?e.sibling:null);V(X,X.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Qf(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),V(X,X.current),r)break;return null;case 22:case 23:return t.lanes=0,$f(e,t,n)}return rn(e,t,n)}var Kf,Js,Yf,Xf;Kf=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Js=function(){};Yf=function(e,t,n,r){var a=e.memoizedProps;if(a!==r){e=t.stateNode,Vn(Ft.current);var o=null;switch(n){case"input":a=ws(e,a),r=ws(e,r),o=[];break;case"select":a=ee({},a,{value:void 0}),r=ee({},r,{value:void 0}),o=[];break;case"textarea":a=_s(e,a),r=_s(e,r),o=[];break;default:typeof a.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ki)}Is(n,r);var i;n=null;for(c in a)if(!r.hasOwnProperty(c)&&a.hasOwnProperty(c)&&a[c]!=null)if(c==="style"){var l=a[c];for(i in l)l.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ga.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));for(c in r){var s=r[c];if(l=a?.[c],r.hasOwnProperty(c)&&s!==l&&(s!=null||l!=null))if(c==="style")if(l){for(i in l)!l.hasOwnProperty(i)||s&&s.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in s)s.hasOwnProperty(i)&&l[i]!==s[i]&&(n||(n={}),n[i]=s[i])}else n||(o||(o=[]),o.push(c,n)),n=s;else c==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,l=l?l.__html:void 0,s!=null&&l!==s&&(o=o||[]).push(c,s)):c==="children"?typeof s!="string"&&typeof s!="number"||(o=o||[]).push(c,""+s):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ga.hasOwnProperty(c)?(s!=null&&c==="onScroll"&&H("scroll",e),o||l===s||(o=[])):(o=o||[]).push(c,s))}n&&(o=o||[]).push("style",n);var c=o;(t.updateQueue=c)&&(t.flags|=4)}};Xf=function(e,t,n,r){n!==r&&(t.flags|=4)};function Da(e,t){if(!K)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ee(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags&14680064,r|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function iv(e,t,n){var r=t.pendingProps;switch(Sc(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ee(t),null;case 1:return qe(t.type)&&Ci(),Ee(t),null;case 3:return r=t.stateNode,Wr(),Z(Be),Z(Ne),Mc(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Jo(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,_t!==null&&(lc(_t),_t=null))),Js(e,t),Ee(t),null;case 5:Rc(t);var a=Vn(to.current);if(n=t.type,e!==null&&t.stateNode!=null)Yf(e,t,n,r,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(I(166));return Ee(t),null}if(e=Vn(Ft.current),Jo(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[Ot]=t,r[Ja]=o,e=(t.mode&1)!==0,n){case"dialog":H("cancel",r),H("close",r);break;case"iframe":case"object":case"embed":H("load",r);break;case"video":case"audio":for(a=0;a<Ra.length;a++)H(Ra[a],r);break;case"source":H("error",r);break;case"img":case"image":case"link":H("error",r),H("load",r);break;case"details":H("toggle",r);break;case"input":pu(r,o),H("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},H("invalid",r);break;case"textarea":hu(r,o),H("invalid",r)}Is(n,o),a=null;for(var i in o)if(o.hasOwnProperty(i)){var l=o[i];i==="children"?typeof l=="string"?r.textContent!==l&&(o.suppressHydrationWarning!==!0&&Xo(r.textContent,l,e),a=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(o.suppressHydrationWarning!==!0&&Xo(r.textContent,l,e),a=["children",""+l]):Ga.hasOwnProperty(i)&&l!=null&&i==="onScroll"&&H("scroll",r)}switch(n){case"input":Fo(r),gu(r,o,!0);break;case"textarea":Fo(r),yu(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=ki)}r=a,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Sm(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Ot]=t,e[Ja]=r,Kf(e,t,!1,!1),t.stateNode=e;e:{switch(i=Ds(n,r),n){case"dialog":H("cancel",e),H("close",e),a=r;break;case"iframe":case"object":case"embed":H("load",e),a=r;break;case"video":case"audio":for(a=0;a<Ra.length;a++)H(Ra[a],e);a=r;break;case"source":H("error",e),a=r;break;case"img":case"image":case"link":H("error",e),H("load",e),a=r;break;case"details":H("toggle",e),a=r;break;case"input":pu(e,r),a=ws(e,r),H("invalid",e);break;case"option":a=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},a=ee({},r,{value:void 0}),H("invalid",e);break;case"textarea":hu(e,r),a=_s(e,r),H("invalid",e);break;default:a=r}Is(n,a),l=a;for(o in l)if(l.hasOwnProperty(o)){var s=l[o];o==="style"?Lm(e,s):o==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&Im(e,s)):o==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&Va(e,s):typeof s=="number"&&Va(e,""+s):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Ga.hasOwnProperty(o)?s!=null&&o==="onScroll"&&H("scroll",e):s!=null&&dc(e,o,s,i))}switch(n){case"input":Fo(e),gu(e,r,!1);break;case"textarea":Fo(e),yu(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Pn(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?Ar(e,!!r.multiple,o,!1):r.defaultValue!=null&&Ar(e,!!r.multiple,r.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=ki)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ee(t),null;case 6:if(e&&t.stateNode!=null)Xf(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(I(166));if(n=Vn(to.current),Vn(Ft.current),Jo(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ot]=t,(o=r.nodeValue!==n)&&(e=Xe,e!==null))switch(e.tag){case 3:Xo(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Xo(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ot]=t,t.stateNode=r}return Ee(t),null;case 13:if(Z(X),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(K&&Ye!==null&&(t.mode&1)!==0&&(t.flags&128)===0)hf(),Vr(),t.flags|=98560,o=!1;else if(o=Jo(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(I(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(I(317));o[Ot]=t}else Vr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ee(t),o=!1}else _t!==null&&(lc(_t),_t=null),o=!0;if(!o)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(X.current&1)!==0?me===0&&(me=3):Wc())),t.updateQueue!==null&&(t.flags|=4),Ee(t),null);case 4:return Wr(),Js(e,t),e===null&&Ya(t.stateNode.containerInfo),Ee(t),null;case 10:return Ec(t.type._context),Ee(t),null;case 17:return qe(t.type)&&Ci(),Ee(t),null;case 19:if(Z(X),o=t.memoizedState,o===null)return Ee(t),null;if(r=(t.flags&128)!==0,i=o.rendering,i===null)if(r)Da(o,!1);else{if(me!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Pi(e),i!==null){for(t.flags|=128,Da(o,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,i=o.alternate,i===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,o.type=i.type,e=i.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return V(X,X.current&1|2),t.child}e=e.sibling}o.tail!==null&&ae()>Zr&&(t.flags|=128,r=!0,Da(o,!1),t.lanes=4194304)}else{if(!r)if(e=Pi(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Da(o,!0),o.tail===null&&o.tailMode==="hidden"&&!i.alternate&&!K)return Ee(t),null}else 2*ae()-o.renderingStartTime>Zr&&n!==1073741824&&(t.flags|=128,r=!0,Da(o,!1),t.lanes=4194304);o.isBackwards?(i.sibling=t.child,t.child=i):(n=o.last,n!==null?n.sibling=i:t.child=i,o.last=i)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=ae(),t.sibling=null,n=X.current,V(X,r?n&1|2:n&1),t):(Ee(t),null);case 22:case 23:return $c(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(Ke&1073741824)!==0&&(Ee(t),t.subtreeFlags&6&&(t.flags|=8192)):Ee(t),null;case 24:return null;case 25:return null}throw Error(I(156,t.tag))}function lv(e,t){switch(Sc(t),t.tag){case 1:return qe(t.type)&&Ci(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Wr(),Z(Be),Z(Ne),Mc(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Rc(t),null;case 13:if(Z(X),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(I(340));Vr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Z(X),null;case 4:return Wr(),null;case 10:return Ec(t.type._context),null;case 22:case 23:return $c(),null;case 24:return null;default:return null}}var ni=!1,Pe=!1,sv=typeof WeakSet=="function"?WeakSet:Set,E=null;function Mr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){re(e,t,r)}else n.current=null}function ec(e,t,n){try{n()}catch(r){re(e,t,r)}}var lm=!1;function cv(e,t){if(Us=bi,e=nf(),Cc(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var i=0,l=-1,s=-1,c=0,m=0,u=e,g=null;t:for(;;){for(var h;u!==n||a!==0&&u.nodeType!==3||(l=i+a),u!==o||r!==0&&u.nodeType!==3||(s=i+r),u.nodeType===3&&(i+=u.nodeValue.length),(h=u.firstChild)!==null;)g=u,u=h;for(;;){if(u===e)break t;if(g===n&&++c===a&&(l=i),g===o&&++m===r&&(s=i),(h=u.nextSibling)!==null)break;u=g,g=u.parentNode}u=h}n=l===-1||s===-1?null:{start:l,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(Os={focusedElem:e,selectionRange:n},bi=!1,E=t;E!==null;)if(t=E,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,E=e;else for(;E!==null;){t=E;try{var x=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var v=x.memoizedProps,S=x.memoizedState,f=t.stateNode,d=f.getSnapshotBeforeUpdate(t.elementType===t.type?v:kt(t.type,v),S);f.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(I(163))}}catch(y){re(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,E=e;break}E=t.return}return x=lm,lm=!1,x}function Fa(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&e)===e){var o=a.destroy;a.destroy=void 0,o!==void 0&&ec(t,n,o)}a=a.next}while(a!==r)}}function Wi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function tc(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t=="function"?t(e):t.current=e}}function Jf(e){var t=e.alternate;t!==null&&(e.alternate=null,Jf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ot],delete t[Ja],delete t[Bs],delete t[$0],delete t[W0])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ep(e){return e.tag===5||e.tag===3||e.tag===4}function sm(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ep(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function nc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ki));else if(r!==4&&(e=e.child,e!==null))for(nc(e,t,n),e=e.sibling;e!==null;)nc(e,t,n),e=e.sibling}function rc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(rc(e,t,n),e=e.sibling;e!==null;)rc(e,t,n),e=e.sibling}var ke=null,Ct=!1;function gn(e,t,n){for(n=n.child;n!==null;)tp(e,t,n),n=n.sibling}function tp(e,t,n){if(jt&&typeof jt.onCommitFiberUnmount=="function")try{jt.onCommitFiberUnmount(Oi,n)}catch{}switch(n.tag){case 5:Pe||Mr(n,t);case 6:var r=ke,a=Ct;ke=null,gn(e,t,n),ke=r,Ct=a,ke!==null&&(Ct?(e=ke,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ke.removeChild(n.stateNode));break;case 18:ke!==null&&(Ct?(e=ke,n=n.stateNode,e.nodeType===8?is(e.parentNode,n):e.nodeType===1&&is(e,n),Za(e)):is(ke,n.stateNode));break;case 4:r=ke,a=Ct,ke=n.stateNode.containerInfo,Ct=!0,gn(e,t,n),ke=r,Ct=a;break;case 0:case 11:case 14:case 15:if(!Pe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){a=r=r.next;do{var o=a,i=o.destroy;o=o.tag,i!==void 0&&((o&2)!==0||(o&4)!==0)&&ec(n,t,i),a=a.next}while(a!==r)}gn(e,t,n);break;case 1:if(!Pe&&(Mr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){re(n,t,l)}gn(e,t,n);break;case 21:gn(e,t,n);break;case 22:n.mode&1?(Pe=(r=Pe)||n.memoizedState!==null,gn(e,t,n),Pe=r):gn(e,t,n);break;default:gn(e,t,n)}}function cm(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new sv),t.forEach(function(r){var a=vv.bind(null,e,r);n.has(r)||(n.add(r),r.then(a,a))})}}function wt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];try{var o=e,i=t,l=i;e:for(;l!==null;){switch(l.tag){case 5:ke=l.stateNode,Ct=!1;break e;case 3:ke=l.stateNode.containerInfo,Ct=!0;break e;case 4:ke=l.stateNode.containerInfo,Ct=!0;break e}l=l.return}if(ke===null)throw Error(I(160));tp(o,i,a),ke=null,Ct=!1;var s=a.alternate;s!==null&&(s.return=null),a.return=null}catch(c){re(a,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)np(t,e),t=t.sibling}function np(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(wt(t,e),At(e),r&4){try{Fa(3,e,e.return),Wi(3,e)}catch(v){re(e,e.return,v)}try{Fa(5,e,e.return)}catch(v){re(e,e.return,v)}}break;case 1:wt(t,e),At(e),r&512&&n!==null&&Mr(n,n.return);break;case 5:if(wt(t,e),At(e),r&512&&n!==null&&Mr(n,n.return),e.flags&32){var a=e.stateNode;try{Va(a,"")}catch(v){re(e,e.return,v)}}if(r&4&&(a=e.stateNode,a!=null)){var o=e.memoizedProps,i=n!==null?n.memoizedProps:o,l=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{l==="input"&&o.type==="radio"&&o.name!=null&&Cm(a,o),Ds(l,i);var c=Ds(l,o);for(i=0;i<s.length;i+=2){var m=s[i],u=s[i+1];m==="style"?Lm(a,u):m==="dangerouslySetInnerHTML"?Im(a,u):m==="children"?Va(a,u):dc(a,m,u,c)}switch(l){case"input":ks(a,o);break;case"textarea":_m(a,o);break;case"select":var g=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!o.multiple;var h=o.value;h!=null?Ar(a,!!o.multiple,h,!1):g!==!!o.multiple&&(o.defaultValue!=null?Ar(a,!!o.multiple,o.defaultValue,!0):Ar(a,!!o.multiple,o.multiple?[]:"",!1))}a[Ja]=o}catch(v){re(e,e.return,v)}}break;case 6:if(wt(t,e),At(e),r&4){if(e.stateNode===null)throw Error(I(162));a=e.stateNode,o=e.memoizedProps;try{a.nodeValue=o}catch(v){re(e,e.return,v)}}break;case 3:if(wt(t,e),At(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Za(t.containerInfo)}catch(v){re(e,e.return,v)}break;case 4:wt(t,e),At(e);break;case 13:wt(t,e),At(e),a=e.child,a.flags&8192&&(o=a.memoizedState!==null,a.stateNode.isHidden=o,!o||a.alternate!==null&&a.alternate.memoizedState!==null||(Gc=ae())),r&4&&cm(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(Pe=(c=Pe)||m,wt(t,e),Pe=c):wt(t,e),At(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!m&&(e.mode&1)!==0)for(E=e,m=e.child;m!==null;){for(u=E=m;E!==null;){switch(g=E,h=g.child,g.tag){case 0:case 11:case 14:case 15:Fa(4,g,g.return);break;case 1:Mr(g,g.return);var x=g.stateNode;if(typeof x.componentWillUnmount=="function"){r=g,n=g.return;try{t=r,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(v){re(r,n,v)}}break;case 5:Mr(g,g.return);break;case 22:if(g.memoizedState!==null){um(u);continue}}h!==null?(h.return=g,E=h):um(u)}m=m.sibling}e:for(m=null,u=e;;){if(u.tag===5){if(m===null){m=u;try{a=u.stateNode,c?(o=a.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(l=u.stateNode,s=u.memoizedProps.style,i=s!=null&&s.hasOwnProperty("display")?s.display:null,l.style.display=Dm("display",i))}catch(v){re(e,e.return,v)}}}else if(u.tag===6){if(m===null)try{u.stateNode.nodeValue=c?"":u.memoizedProps}catch(v){re(e,e.return,v)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===e)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break e;for(;u.sibling===null;){if(u.return===null||u.return===e)break e;m===u&&(m=null),u=u.return}m===u&&(m=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:wt(t,e),At(e),r&4&&cm(e);break;case 21:break;default:wt(t,e),At(e)}}function At(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(ep(n)){var r=n;break e}n=n.return}throw Error(I(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(Va(a,""),r.flags&=-33);var o=sm(e);rc(e,o,a);break;case 3:case 4:var i=r.stateNode.containerInfo,l=sm(e);nc(e,l,i);break;default:throw Error(I(161))}}catch(s){re(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function dv(e,t,n){E=e,rp(e,t,n)}function rp(e,t,n){for(var r=(e.mode&1)!==0;E!==null;){var a=E,o=a.child;if(a.tag===22&&r){var i=a.memoizedState!==null||ni;if(!i){var l=a.alternate,s=l!==null&&l.memoizedState!==null||Pe;l=ni;var c=Pe;if(ni=i,(Pe=s)&&!c)for(E=a;E!==null;)i=E,s=i.child,i.tag===22&&i.memoizedState!==null?mm(a):s!==null?(s.return=i,E=s):mm(a);for(;o!==null;)E=o,rp(o,t,n),o=o.sibling;E=a,ni=l,Pe=c}dm(e,t,n)}else(a.subtreeFlags&8772)!==0&&o!==null?(o.return=a,E=o):dm(e,t,n)}}function dm(e){for(;E!==null;){var t=E;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Pe||Wi(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Pe)if(n===null)r.componentDidMount();else{var a=t.elementType===t.type?n.memoizedProps:kt(t.type,n.memoizedProps);r.componentDidUpdate(a,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&Zu(t,o,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Zu(t,i,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var m=c.memoizedState;if(m!==null){var u=m.dehydrated;u!==null&&Za(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(I(163))}Pe||t.flags&512&&tc(t)}catch(g){re(t,t.return,g)}}if(t===e){E=null;break}if(n=t.sibling,n!==null){n.return=t.return,E=n;break}E=t.return}}function um(e){for(;E!==null;){var t=E;if(t===e){E=null;break}var n=t.sibling;if(n!==null){n.return=t.return,E=n;break}E=t.return}}function mm(e){for(;E!==null;){var t=E;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Wi(4,t)}catch(s){re(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var a=t.return;try{r.componentDidMount()}catch(s){re(t,a,s)}}var o=t.return;try{tc(t)}catch(s){re(t,o,s)}break;case 5:var i=t.return;try{tc(t)}catch(s){re(t,i,s)}}}catch(s){re(t,t.return,s)}if(t===e){E=null;break}var l=t.sibling;if(l!==null){l.return=t.return,E=l;break}E=t.return}}var uv=Math.ceil,Ri=an.ReactCurrentDispatcher,Bc=an.ReactCurrentOwner,mt=an.ReactCurrentBatchConfig,T=0,ye=null,se=null,Ce=0,Ke=0,Tr=Rn(0),me=0,oo=null,Kn=0,Hi=0,qc=0,Ba=null,je=null,Gc=0,Zr=1/0,Qt=null,Mi=!1,ac=null,Dn=null,ri=!1,wn=null,Ti=0,qa=0,oc=null,ui=-1,mi=0;function Te(){return(T&6)!==0?ae():ui!==-1?ui:ui=ae()}function Ln(e){return(e.mode&1)===0?1:(T&2)!==0&&Ce!==0?Ce&-Ce:Z0.transition!==null?(mi===0&&(mi=Fm()),mi):(e=B,e!==0||(e=window.event,e=e===void 0?16:Hm(e.type)),e)}function It(e,t,n,r){if(50<qa)throw qa=0,oc=null,Error(I(185));io(e,n,r),((T&2)===0||e!==ye)&&(e===ye&&((T&2)===0&&(Hi|=n),me===4&&bn(e,Ce)),Ge(e,r),n===1&&T===0&&(t.mode&1)===0&&(Zr=ae()+500,Gi&&Mn()))}function Ge(e,t){var n=e.callbackNode;Ky(e,t);var r=vi(e,e===ye?Ce:0);if(r===0)n!==null&&xu(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&xu(n),t===1)e.tag===0?H0(fm.bind(null,e)):ff(fm.bind(null,e)),G0(function(){(T&6)===0&&Mn()}),n=null;else{switch(Bm(r)){case 1:n=gc;break;case 4:n=Om;break;case 16:n=yi;break;case 536870912:n=jm;break;default:n=yi}n=up(n,ap.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function ap(e,t){if(ui=-1,mi=0,(T&6)!==0)throw Error(I(327));var n=e.callbackNode;if(Br()&&e.callbackNode!==n)return null;var r=vi(e,e===ye?Ce:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Ai(e,r);else{t=r;var a=T;T|=2;var o=ip();(ye!==e||Ce!==t)&&(Qt=null,Zr=ae()+500,$n(e,t));do try{pv();break}catch(l){op(e,l)}while(!0);Lc(),Ri.current=o,T=a,se!==null?t=0:(ye=null,Ce=0,t=me)}if(t!==0){if(t===2&&(a=zs(e),a!==0&&(r=a,t=ic(e,a))),t===1)throw n=oo,$n(e,0),bn(e,r),Ge(e,ae()),n;if(t===6)bn(e,r);else{if(a=e.current.alternate,(r&30)===0&&!mv(a)&&(t=Ai(e,r),t===2&&(o=zs(e),o!==0&&(r=o,t=ic(e,o))),t===1))throw n=oo,$n(e,0),bn(e,r),Ge(e,ae()),n;switch(e.finishedWork=a,e.finishedLanes=r,t){case 0:case 1:throw Error(I(345));case 2:Bn(e,je,Qt);break;case 3:if(bn(e,r),(r&130023424)===r&&(t=Gc+500-ae(),10<t)){if(vi(e,0)!==0)break;if(a=e.suspendedLanes,(a&r)!==r){Te(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Fs(Bn.bind(null,e,je,Qt),t);break}Bn(e,je,Qt);break;case 4:if(bn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,a=-1;0<r;){var i=31-St(r);o=1<<i,i=t[i],i>a&&(a=i),r&=~o}if(r=a,r=ae()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*uv(r/1960))-r,10<r){e.timeoutHandle=Fs(Bn.bind(null,e,je,Qt),r);break}Bn(e,je,Qt);break;case 5:Bn(e,je,Qt);break;default:throw Error(I(329))}}}return Ge(e,ae()),e.callbackNode===n?ap.bind(null,e):null}function ic(e,t){var n=Ba;return e.current.memoizedState.isDehydrated&&($n(e,t).flags|=256),e=Ai(e,t),e!==2&&(t=je,je=n,t!==null&&lc(t)),e}function lc(e){je===null?je=e:je.push.apply(je,e)}function mv(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var a=n[r],o=a.getSnapshot;a=a.value;try{if(!Dt(o(),a))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function bn(e,t){for(t&=~qc,t&=~Hi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-St(t),r=1<<n;e[n]=-1,t&=~r}}function fm(e){if((T&6)!==0)throw Error(I(327));Br();var t=vi(e,0);if((t&1)===0)return Ge(e,ae()),null;var n=Ai(e,t);if(e.tag!==0&&n===2){var r=zs(e);r!==0&&(t=r,n=ic(e,r))}if(n===1)throw n=oo,$n(e,0),bn(e,t),Ge(e,ae()),n;if(n===6)throw Error(I(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Bn(e,je,Qt),Ge(e,ae()),null}function Vc(e,t){var n=T;T|=1;try{return e(t)}finally{T=n,T===0&&(Zr=ae()+500,Gi&&Mn())}}function Yn(e){wn!==null&&wn.tag===0&&(T&6)===0&&Br();var t=T;T|=1;var n=mt.transition,r=B;try{if(mt.transition=null,B=1,e)return e()}finally{B=r,mt.transition=n,T=t,(T&6)===0&&Mn()}}function $c(){Ke=Tr.current,Z(Tr)}function $n(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,q0(n)),se!==null)for(n=se.return;n!==null;){var r=n;switch(Sc(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Ci();break;case 3:Wr(),Z(Be),Z(Ne),Mc();break;case 5:Rc(r);break;case 4:Wr();break;case 13:Z(X);break;case 19:Z(X);break;case 10:Ec(r.type._context);break;case 22:case 23:$c()}n=n.return}if(ye=e,se=e=En(e.current,null),Ce=Ke=t,me=0,oo=null,qc=Hi=Kn=0,je=Ba=null,Gn!==null){for(t=0;t<Gn.length;t++)if(n=Gn[t],r=n.interleaved,r!==null){n.interleaved=null;var a=r.next,o=n.pending;if(o!==null){var i=o.next;o.next=a,r.next=i}n.pending=r}Gn=null}return e}function op(e,t){do{var n=se;try{if(Lc(),si.current=zi,Ni){for(var r=J.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}Ni=!1}if(Qn=0,he=ue=J=null,ja=!1,no=0,Bc.current=null,n===null||n.return===null){me=1,oo=t,se=null;break}e:{var o=e,i=n.return,l=n,s=t;if(t=Ce,l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=s,m=l,u=m.tag;if((m.mode&1)===0&&(u===0||u===11||u===15)){var g=m.alternate;g?(m.updateQueue=g.updateQueue,m.memoizedState=g.memoizedState,m.lanes=g.lanes):(m.updateQueue=null,m.memoizedState=null)}var h=em(i);if(h!==null){h.flags&=-257,tm(h,i,l,o,t),h.mode&1&&Ju(o,c,t),t=h,s=c;var x=t.updateQueue;if(x===null){var v=new Set;v.add(s),t.updateQueue=v}else x.add(s);break e}else{if((t&1)===0){Ju(o,c,t),Wc();break e}s=Error(I(426))}}else if(K&&l.mode&1){var S=em(i);if(S!==null){(S.flags&65536)===0&&(S.flags|=256),tm(S,i,l,o,t),Ic(Hr(s,l));break e}}o=s=Hr(s,l),me!==4&&(me=2),Ba===null?Ba=[o]:Ba.push(o),o=i;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var f=qf(o,s,t);Hu(o,f);break e;case 1:l=s;var d=o.type,p=o.stateNode;if((o.flags&128)===0&&(typeof d.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(Dn===null||!Dn.has(p)))){o.flags|=65536,t&=-t,o.lanes|=t;var y=Gf(o,l,t);Hu(o,y);break e}}o=o.return}while(o!==null)}sp(n)}catch(C){t=C,se===n&&n!==null&&(se=n=n.return);continue}break}while(!0)}function ip(){var e=Ri.current;return Ri.current=zi,e===null?zi:e}function Wc(){(me===0||me===3||me===2)&&(me=4),ye===null||(Kn&268435455)===0&&(Hi&268435455)===0||bn(ye,Ce)}function Ai(e,t){var n=T;T|=2;var r=ip();(ye!==e||Ce!==t)&&(Qt=null,$n(e,t));do try{fv();break}catch(a){op(e,a)}while(!0);if(Lc(),T=n,Ri.current=r,se!==null)throw Error(I(261));return ye=null,Ce=0,me}function fv(){for(;se!==null;)lp(se)}function pv(){for(;se!==null&&!By();)lp(se)}function lp(e){var t=dp(e.alternate,e,Ke);e.memoizedProps=e.pendingProps,t===null?sp(e):se=t,Bc.current=null}function sp(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=iv(n,t,Ke),n!==null){se=n;return}}else{if(n=lv(n,t),n!==null){n.flags&=32767,se=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{me=6,se=null;return}}if(t=t.sibling,t!==null){se=t;return}se=t=e}while(t!==null);me===0&&(me=5)}function Bn(e,t,n){var r=B,a=mt.transition;try{mt.transition=null,B=1,gv(e,t,n,r)}finally{mt.transition=a,B=r}return null}function gv(e,t,n,r){do Br();while(wn!==null);if((T&6)!==0)throw Error(I(327));n=e.finishedWork;var a=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(I(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(Yy(e,o),e===ye&&(se=ye=null,Ce=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||ri||(ri=!0,up(yi,function(){return Br(),null})),o=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||o){o=mt.transition,mt.transition=null;var i=B;B=1;var l=T;T|=4,Bc.current=null,cv(e,n),np(n,e),U0(Os),bi=!!Us,Os=Us=null,e.current=n,dv(n,e,a),qy(),T=l,B=i,mt.transition=o}else e.current=n;if(ri&&(ri=!1,wn=e,Ti=a),o=e.pendingLanes,o===0&&(Dn=null),$y(n.stateNode,r),Ge(e,ae()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)a=t[n],r(a.value,{componentStack:a.stack,digest:a.digest});if(Mi)throw Mi=!1,e=ac,ac=null,e;return(Ti&1)!==0&&e.tag!==0&&Br(),o=e.pendingLanes,(o&1)!==0?e===oc?qa++:(qa=0,oc=e):qa=0,Mn(),null}function Br(){if(wn!==null){var e=Bm(Ti),t=mt.transition,n=B;try{if(mt.transition=null,B=16>e?16:e,wn===null)var r=!1;else{if(e=wn,wn=null,Ti=0,(T&6)!==0)throw Error(I(331));var a=T;for(T|=4,E=e.current;E!==null;){var o=E,i=o.child;if((E.flags&16)!==0){var l=o.deletions;if(l!==null){for(var s=0;s<l.length;s++){var c=l[s];for(E=c;E!==null;){var m=E;switch(m.tag){case 0:case 11:case 15:Fa(8,m,o)}var u=m.child;if(u!==null)u.return=m,E=u;else for(;E!==null;){m=E;var g=m.sibling,h=m.return;if(Jf(m),m===c){E=null;break}if(g!==null){g.return=h,E=g;break}E=h}}}var x=o.alternate;if(x!==null){var v=x.child;if(v!==null){x.child=null;do{var S=v.sibling;v.sibling=null,v=S}while(v!==null)}}E=o}}if((o.subtreeFlags&2064)!==0&&i!==null)i.return=o,E=i;else e:for(;E!==null;){if(o=E,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:Fa(9,o,o.return)}var f=o.sibling;if(f!==null){f.return=o.return,E=f;break e}E=o.return}}var d=e.current;for(E=d;E!==null;){i=E;var p=i.child;if((i.subtreeFlags&2064)!==0&&p!==null)p.return=i,E=p;else e:for(i=d;E!==null;){if(l=E,(l.flags&2048)!==0)try{switch(l.tag){case 0:case 11:case 15:Wi(9,l)}}catch(C){re(l,l.return,C)}if(l===i){E=null;break e}var y=l.sibling;if(y!==null){y.return=l.return,E=y;break e}E=l.return}}if(T=a,Mn(),jt&&typeof jt.onPostCommitFiberRoot=="function")try{jt.onPostCommitFiberRoot(Oi,e)}catch{}r=!0}return r}finally{B=n,mt.transition=t}}return!1}function pm(e,t,n){t=Hr(n,t),t=qf(e,t,1),e=In(e,t,1),t=Te(),e!==null&&(io(e,1,t),Ge(e,t))}function re(e,t,n){if(e.tag===3)pm(e,e,n);else for(;t!==null;){if(t.tag===3){pm(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Dn===null||!Dn.has(r))){e=Hr(n,e),e=Gf(t,e,1),t=In(t,e,1),e=Te(),t!==null&&(io(t,1,e),Ge(t,e));break}}t=t.return}}function hv(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Te(),e.pingedLanes|=e.suspendedLanes&n,ye===e&&(Ce&n)===n&&(me===4||me===3&&(Ce&130023424)===Ce&&500>ae()-Gc?$n(e,0):qc|=n),Ge(e,t)}function cp(e,t){t===0&&((e.mode&1)===0?t=1:(t=Go,Go<<=1,(Go&130023424)===0&&(Go=4194304)));var n=Te();e=nn(e,t),e!==null&&(io(e,t,n),Ge(e,n))}function yv(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),cp(e,n)}function vv(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(I(314))}r!==null&&r.delete(t),cp(e,n)}var dp;dp=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Be.current)Fe=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Fe=!1,ov(e,t,n);Fe=(e.flags&131072)!==0}else Fe=!1,K&&(t.flags&1048576)!==0&&pf(t,Ii,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;di(e,t),e=t.pendingProps;var a=Gr(t,Ne.current);Fr(t,n),a=Ac(null,t,r,e,a,n);var o=Uc();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,qe(r)?(o=!0,_i(t)):o=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,Nc(t),a.updater=$i,t.stateNode=a,a._reactInternals=t,Hs(t,r,e,n),t=Ks(null,t,r,!0,o,n)):(t.tag=0,K&&o&&_c(t),Me(null,t,a,n),t=t.child),t;case 16:r=t.elementType;e:{switch(di(e,t),e=t.pendingProps,a=r._init,r=a(r._payload),t.type=r,a=t.tag=xv(r),e=kt(r,e),a){case 0:t=Qs(null,t,r,e,n);break e;case 1:t=am(null,t,r,e,n);break e;case 11:t=nm(null,t,r,e,n);break e;case 14:t=rm(null,t,r,kt(r.type,e),n);break e}throw Error(I(306,r,""))}return t;case 0:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:kt(r,a),Qs(e,t,r,a,n);case 1:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:kt(r,a),am(e,t,r,a,n);case 3:e:{if(Hf(t),e===null)throw Error(I(387));r=t.pendingProps,o=t.memoizedState,a=o.element,xf(e,t),Ei(t,r,null,n);var i=t.memoizedState;if(r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){a=Hr(Error(I(423)),t),t=om(e,t,r,n,a);break e}else if(r!==a){a=Hr(Error(I(424)),t),t=om(e,t,r,n,a);break e}else for(Ye=Sn(t.stateNode.containerInfo.firstChild),Xe=t,K=!0,_t=null,n=vf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Vr(),r===a){t=rn(e,t,n);break e}Me(e,t,r,n)}t=t.child}return t;case 5:return wf(t),e===null&&Vs(t),r=t.type,a=t.pendingProps,o=e!==null?e.memoizedProps:null,i=a.children,js(r,a)?i=null:o!==null&&js(r,o)&&(t.flags|=32),Wf(e,t),Me(e,t,i,n),t.child;case 6:return e===null&&Vs(t),null;case 13:return Zf(e,t,n);case 4:return zc(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=$r(t,null,r,n):Me(e,t,r,n),t.child;case 11:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:kt(r,a),nm(e,t,r,a,n);case 7:return Me(e,t,t.pendingProps,n),t.child;case 8:return Me(e,t,t.pendingProps.children,n),t.child;case 12:return Me(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,a=t.pendingProps,o=t.memoizedProps,i=a.value,V(Di,r._currentValue),r._currentValue=i,o!==null)if(Dt(o.value,i)){if(o.children===a.children&&!Be.current){t=rn(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var l=o.dependencies;if(l!==null){i=o.child;for(var s=l.firstContext;s!==null;){if(s.context===r){if(o.tag===1){s=Jt(-1,n&-n),s.tag=2;var c=o.updateQueue;if(c!==null){c=c.shared;var m=c.pending;m===null?s.next=s:(s.next=m.next,m.next=s),c.pending=s}}o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),$s(o.return,n,t),l.lanes|=n;break}s=s.next}}else if(o.tag===10)i=o.type===t.type?null:o.child;else if(o.tag===18){if(i=o.return,i===null)throw Error(I(341));i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),$s(i,n,t),i=o.sibling}else i=o.child;if(i!==null)i.return=o;else for(i=o;i!==null;){if(i===t){i=null;break}if(o=i.sibling,o!==null){o.return=i.return,i=o;break}i=i.return}o=i}Me(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,r=t.pendingProps.children,Fr(t,n),a=ft(a),r=r(a),t.flags|=1,Me(e,t,r,n),t.child;case 14:return r=t.type,a=kt(r,t.pendingProps),a=kt(r.type,a),rm(e,t,r,a,n);case 15:return Vf(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:kt(r,a),di(e,t),t.tag=1,qe(r)?(e=!0,_i(t)):e=!1,Fr(t,n),Bf(t,r,a),Hs(t,r,a,n),Ks(null,t,r,!0,e,n);case 19:return Qf(e,t,n);case 22:return $f(e,t,n)}throw Error(I(156,t.tag))};function up(e,t){return Um(e,t)}function bv(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ut(e,t,n,r){return new bv(e,t,n,r)}function Hc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function xv(e){if(typeof e=="function")return Hc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===mc)return 11;if(e===fc)return 14}return 2}function En(e,t){var n=e.alternate;return n===null?(n=ut(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function fi(e,t,n,r,a,o){var i=2;if(r=e,typeof e=="function")Hc(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case Sr:return Wn(n.children,a,o,t);case uc:i=8,a|=8;break;case ys:return e=ut(12,n,t,a|2),e.elementType=ys,e.lanes=o,e;case vs:return e=ut(13,n,t,a),e.elementType=vs,e.lanes=o,e;case bs:return e=ut(19,n,t,a),e.elementType=bs,e.lanes=o,e;case xm:return Zi(n,a,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case vm:i=10;break e;case bm:i=9;break e;case mc:i=11;break e;case fc:i=14;break e;case hn:i=16,r=null;break e}throw Error(I(130,e==null?e:typeof e,""))}return t=ut(i,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Wn(e,t,n,r){return e=ut(7,e,r,t),e.lanes=n,e}function Zi(e,t,n,r){return e=ut(22,e,r,t),e.elementType=xm,e.lanes=n,e.stateNode={isHidden:!1},e}function ps(e,t,n){return e=ut(6,e,null,t),e.lanes=n,e}function gs(e,t,n){return t=ut(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function wv(e,t,n,r,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Xl(0),this.expirationTimes=Xl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xl(0),this.identifierPrefix=r,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Zc(e,t,n,r,a,o,i,l,s){return e=new wv(e,t,n,l,s),t===1?(t=1,o===!0&&(t|=8)):t=0,o=ut(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Nc(o),e}function kv(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:_r,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function mp(e){if(!e)return Nn;e=e._reactInternals;e:{if(Jn(e)!==e||e.tag!==1)throw Error(I(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(qe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(I(171))}if(e.tag===1){var n=e.type;if(qe(n))return mf(e,n,t)}return t}function fp(e,t,n,r,a,o,i,l,s){return e=Zc(n,r,!0,e,a,o,i,l,s),e.context=mp(null),n=e.current,r=Te(),a=Ln(n),o=Jt(r,a),o.callback=t??null,In(n,o,a),e.current.lanes=a,io(e,a,r),Ge(e,r),e}function Qi(e,t,n,r){var a=t.current,o=Te(),i=Ln(a);return n=mp(n),t.context===null?t.context=n:t.pendingContext=n,t=Jt(o,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=In(a,t,i),e!==null&&(It(e,a,i,o),li(e,a,i)),i}function Ui(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function gm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Qc(e,t){gm(e,t),(e=e.alternate)&&gm(e,t)}function Cv(){return null}var pp=typeof reportError=="function"?reportError:function(e){console.error(e)};function Kc(e){this._internalRoot=e}Ki.prototype.render=Kc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(I(409));Qi(e,t,null,null)};Ki.prototype.unmount=Kc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Yn(function(){Qi(null,e,null,null)}),t[tn]=null}};function Ki(e){this._internalRoot=e}Ki.prototype.unstable_scheduleHydration=function(e){if(e){var t=Vm();e={blockedOn:null,target:e,priority:t};for(var n=0;n<vn.length&&t!==0&&t<vn[n].priority;n++);vn.splice(n,0,e),n===0&&Wm(e)}};function Yc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Yi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function hm(){}function _v(e,t,n,r,a){if(a){if(typeof r=="function"){var o=r;r=function(){var c=Ui(i);o.call(c)}}var i=fp(t,r,e,0,null,!1,!1,"",hm);return e._reactRootContainer=i,e[tn]=i.current,Ya(e.nodeType===8?e.parentNode:e),Yn(),i}for(;a=e.lastChild;)e.removeChild(a);if(typeof r=="function"){var l=r;r=function(){var c=Ui(s);l.call(c)}}var s=Zc(e,0,!1,null,null,!1,!1,"",hm);return e._reactRootContainer=s,e[tn]=s.current,Ya(e.nodeType===8?e.parentNode:e),Yn(function(){Qi(t,s,n,r)}),s}function Xi(e,t,n,r,a){var o=n._reactRootContainer;if(o){var i=o;if(typeof a=="function"){var l=a;a=function(){var s=Ui(i);l.call(s)}}Qi(t,i,e,a)}else i=_v(n,t,e,a,r);return Ui(i)}qm=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=za(t.pendingLanes);n!==0&&(hc(t,n|1),Ge(t,ae()),(T&6)===0&&(Zr=ae()+500,Mn()))}break;case 13:Yn(function(){var r=nn(e,1);if(r!==null){var a=Te();It(r,e,1,a)}}),Qc(e,1)}};yc=function(e){if(e.tag===13){var t=nn(e,134217728);if(t!==null){var n=Te();It(t,e,134217728,n)}Qc(e,134217728)}};Gm=function(e){if(e.tag===13){var t=Ln(e),n=nn(e,t);if(n!==null){var r=Te();It(n,e,t,r)}Qc(e,t)}};Vm=function(){return B};$m=function(e,t){var n=B;try{return B=e,t()}finally{B=n}};Es=function(e,t,n){switch(t){case"input":if(ks(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=qi(r);if(!a)throw Error(I(90));km(r),ks(r,a)}}}break;case"textarea":_m(e,n);break;case"select":t=n.value,t!=null&&Ar(e,!!n.multiple,t,!1)}};Nm=Vc;zm=Yn;var Sv={usingClientEntryPoint:!1,Events:[so,Er,qi,Em,Pm,Vc]},La={findFiberByHostInstance:qn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Iv={bundleType:La.bundleType,version:La.version,rendererPackageName:La.rendererPackageName,rendererConfig:La.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:an.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Tm(e),e===null?null:e.stateNode},findFiberByHostInstance:La.findFiberByHostInstance||Cv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ea=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ea.isDisabled&&Ea.supportsFiber))try{Oi=Ea.inject(Iv),jt=Ea}catch{}var Ea;tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Sv;tt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Yc(t))throw Error(I(200));return kv(e,t,null,n)};tt.createRoot=function(e,t){if(!Yc(e))throw Error(I(299));var n=!1,r="",a=pp;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=Zc(e,1,!1,null,null,n,!1,r,a),e[tn]=t.current,Ya(e.nodeType===8?e.parentNode:e),new Kc(t)};tt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(I(188)):(e=Object.keys(e).join(","),Error(I(268,e)));return e=Tm(t),e=e===null?null:e.stateNode,e};tt.flushSync=function(e){return Yn(e)};tt.hydrate=function(e,t,n){if(!Yi(t))throw Error(I(200));return Xi(null,e,t,!0,n)};tt.hydrateRoot=function(e,t,n){if(!Yc(e))throw Error(I(405));var r=n!=null&&n.hydratedSources||null,a=!1,o="",i=pp;if(n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=fp(t,null,e,1,n??null,a,!1,o,i),e[tn]=t.current,Ya(e),r)for(e=0;e<r.length;e++)n=r[e],a=n._getVersion,a=a(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,a]:t.mutableSourceEagerHydrationData.push(n,a);return new Ki(t)};tt.render=function(e,t,n){if(!Yi(t))throw Error(I(200));return Xi(null,e,t,!1,n)};tt.unmountComponentAtNode=function(e){if(!Yi(e))throw Error(I(40));return e._reactRootContainer?(Yn(function(){Xi(null,null,e,!1,function(){e._reactRootContainer=null,e[tn]=null})}),!0):!1};tt.unstable_batchedUpdates=Vc;tt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Yi(n))throw Error(I(200));if(e==null||e._reactInternals===void 0)throw Error(I(38));return Xi(e,t,n,!1,r)};tt.version="18.3.1-next-f1338f8080-20240426"});var Xc=Zt((Hx,yp)=>{"use strict";function hp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(hp)}catch(e){console.error(e)}}hp(),yp.exports=gp()});var bp=Zt(Jc=>{"use strict";var vp=Xc();Jc.createRoot=vp.createRoot,Jc.hydrateRoot=vp.hydrateRoot;var Zx});var Ag=Zt(yl=>{"use strict";var Ob=Y(),jb=Symbol.for("react.element"),Fb=Symbol.for("react.fragment"),Bb=Object.prototype.hasOwnProperty,qb=Ob.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Gb={key:!0,ref:!0,__self:!0,__source:!0};function Tg(e,t,n){var r,a={},o=null,i=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)Bb.call(t,r)&&!Gb.hasOwnProperty(r)&&(a[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)a[r]===void 0&&(a[r]=t[r]);return{$$typeof:jb,type:e,key:o,ref:i,props:a,_owner:qb.current}}yl.Fragment=Fb;yl.jsx=Tg;yl.jsxs=Tg});var M=Zt((jw,Ug)=>{"use strict";Ug.exports=Ag()});var Hh=N(bp(),1);var yt=N(Y(),1);var w=N(Y()),or=N(Xc());var oe=N(Y());function wp(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return(0,oe.useMemo)(()=>r=>{t.forEach(a=>a(r))},t)}var uo=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function er(e){let t=Object.prototype.toString.call(e);return t==="[object Window]"||t==="[object global]"}function Ji(e){return"nodeType"in e}function ze(e){var t,n;return e?er(e)?e:Ji(e)&&(t=(n=e.ownerDocument)==null?void 0:n.defaultView)!=null?t:window:window}function el(e){let{Document:t}=ze(e);return e instanceof t}function Yr(e){return er(e)?!1:e instanceof ze(e).HTMLElement}function td(e){return e instanceof ze(e).SVGElement}function tr(e){return e?er(e)?e.document:Ji(e)?el(e)?e:Yr(e)||td(e)?e.ownerDocument:document:document:document}var rt=uo?oe.useLayoutEffect:oe.useEffect;function mo(e){let t=(0,oe.useRef)(e);return rt(()=>{t.current=e}),(0,oe.useCallback)(function(){for(var n=arguments.length,r=new Array(n),a=0;a<n;a++)r[a]=arguments[a];return t.current==null?void 0:t.current(...r)},[])}function kp(){let e=(0,oe.useRef)(null),t=(0,oe.useCallback)((r,a)=>{e.current=setInterval(r,a)},[]),n=(0,oe.useCallback)(()=>{e.current!==null&&(clearInterval(e.current),e.current=null)},[]);return[t,n]}function Xr(e,t){t===void 0&&(t=[e]);let n=(0,oe.useRef)(e);return rt(()=>{n.current!==e&&(n.current=e)},t),n}function Jr(e,t){let n=(0,oe.useRef)();return(0,oe.useMemo)(()=>{let r=e(n.current);return n.current=r,r},[...t])}function fo(e){let t=mo(e),n=(0,oe.useRef)(null),r=(0,oe.useCallback)(a=>{a!==n.current&&t?.(a,n.current),n.current=a},[]);return[n,r]}function po(e){let t=(0,oe.useRef)();return(0,oe.useEffect)(()=>{t.current=e},[e]),t.current}var ed={};function nr(e,t){return(0,oe.useMemo)(()=>{if(t)return t;let n=ed[e]==null?0:ed[e]+1;return ed[e]=n,e+"-"+n},[e,t])}function Cp(e){return function(t){for(var n=arguments.length,r=new Array(n>1?n-1:0),a=1;a<n;a++)r[a-1]=arguments[a];return r.reduce((o,i)=>{let l=Object.entries(i);for(let[s,c]of l){let m=o[s];m!=null&&(o[s]=m+e*c)}return o},{...t})}}var rr=Cp(1),ea=Cp(-1);function Dv(e){return"clientX"in e&&"clientY"in e}function ta(e){if(!e)return!1;let{KeyboardEvent:t}=ze(e.target);return t&&e instanceof t}function Lv(e){if(!e)return!1;let{TouchEvent:t}=ze(e.target);return t&&e instanceof t}function go(e){if(Lv(e)){if(e.touches&&e.touches.length){let{clientX:t,clientY:n}=e.touches[0];return{x:t,y:n}}else if(e.changedTouches&&e.changedTouches.length){let{clientX:t,clientY:n}=e.changedTouches[0];return{x:t,y:n}}}return Dv(e)?{x:e.clientX,y:e.clientY}:null}var nt=Object.freeze({Translate:{toString(e){if(!e)return;let{x:t,y:n}=e;return"translate3d("+(t?Math.round(t):0)+"px, "+(n?Math.round(n):0)+"px, 0)"}},Scale:{toString(e){if(!e)return;let{scaleX:t,scaleY:n}=e;return"scaleX("+t+") scaleY("+n+")"}},Transform:{toString(e){if(e)return[nt.Translate.toString(e),nt.Scale.toString(e)].join(" ")}},Transition:{toString(e){let{property:t,duration:n,easing:r}=e;return t+" "+n+"ms "+r}}}),xp="a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";function _p(e){return e.matches(xp)?e:e.querySelector(xp)}var ar=N(Y()),Ev={display:"none"};function Sp(e){let{id:t,value:n}=e;return ar.default.createElement("div",{id:t,style:Ev},n)}function Ip(e){let{id:t,announcement:n,ariaLiveType:r="assertive"}=e,a={position:"fixed",top:0,left:0,width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0 0 0 0)",clipPath:"inset(100%)",whiteSpace:"nowrap"};return ar.default.createElement("div",{id:t,style:a,role:"status","aria-live":r,"aria-atomic":!0},n)}function Dp(){let[e,t]=(0,ar.useState)("");return{announce:(0,ar.useCallback)(r=>{r!=null&&t(r)},[]),announcement:e}}var jp=(0,w.createContext)(null);function cd(e){let t=(0,w.useContext)(jp);(0,w.useEffect)(()=>{if(!t)throw new Error("useDndMonitor must be used within a children of <DndContext>");return t(e)},[e,t])}function Pv(){let[e]=(0,w.useState)(()=>new Set),t=(0,w.useCallback)(r=>(e.add(r),()=>e.delete(r)),[e]);return[(0,w.useCallback)(r=>{let{type:a,event:o}=r;e.forEach(i=>{var l;return(l=i[a])==null?void 0:l.call(i,o)})},[e]),t]}var Nv={draggable:`
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `},zv={onDragStart(e){let{active:t}=e;return"Picked up draggable item "+t.id+"."},onDragOver(e){let{active:t,over:n}=e;return n?"Draggable item "+t.id+" was moved over droppable area "+n.id+".":"Draggable item "+t.id+" is no longer over a droppable area."},onDragEnd(e){let{active:t,over:n}=e;return n?"Draggable item "+t.id+" was dropped over droppable area "+n.id:"Draggable item "+t.id+" was dropped."},onDragCancel(e){let{active:t}=e;return"Dragging was cancelled. Draggable item "+t.id+" was dropped."}};function Rv(e){let{announcements:t=zv,container:n,hiddenTextDescribedById:r,screenReaderInstructions:a=Nv}=e,{announce:o,announcement:i}=Dp(),l=nr("DndLiveRegion"),[s,c]=(0,w.useState)(!1);if((0,w.useEffect)(()=>{c(!0)},[]),cd((0,w.useMemo)(()=>({onDragStart(u){let{active:g}=u;o(t.onDragStart({active:g}))},onDragMove(u){let{active:g,over:h}=u;t.onDragMove&&o(t.onDragMove({active:g,over:h}))},onDragOver(u){let{active:g,over:h}=u;o(t.onDragOver({active:g,over:h}))},onDragEnd(u){let{active:g,over:h}=u;o(t.onDragEnd({active:g,over:h}))},onDragCancel(u){let{active:g,over:h}=u;o(t.onDragCancel({active:g,over:h}))}}),[o,t])),!s)return null;let m=w.default.createElement(w.default.Fragment,null,w.default.createElement(Sp,{id:r,value:a.draggable}),w.default.createElement(Ip,{id:l,announcement:i}));return n?(0,or.createPortal)(m,n):m}var fe;(function(e){e.DragStart="dragStart",e.DragMove="dragMove",e.DragEnd="dragEnd",e.DragCancel="dragCancel",e.DragOver="dragOver",e.RegisterDroppable="registerDroppable",e.SetDroppableDisabled="setDroppableDisabled",e.UnregisterDroppable="unregisterDroppable"})(fe||(fe={}));function nl(){}function al(e,t){return(0,w.useMemo)(()=>({sensor:e,options:t??{}}),[e,t])}function Fp(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return(0,w.useMemo)(()=>[...t].filter(r=>r!=null),[...t])}var Lt=Object.freeze({x:0,y:0});function Mv(e,t){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function Tv(e,t){let n=go(e);if(!n)return"0 0";let r={x:(n.x-t.left)/t.width*100,y:(n.y-t.top)/t.height*100};return r.x+"% "+r.y+"%"}function Av(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return n-r}function Uv(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return r-n}function Ov(e){let{left:t,top:n,height:r,width:a}=e;return[{x:t,y:n},{x:t+a,y:n},{x:t,y:n+r},{x:t+a,y:n+r}]}function Bp(e,t){if(!e||e.length===0)return null;let[n]=e;return t?n[t]:n}function jv(e,t){let n=Math.max(t.top,e.top),r=Math.max(t.left,e.left),a=Math.min(t.left+t.width,e.left+e.width),o=Math.min(t.top+t.height,e.top+e.height),i=a-r,l=o-n;if(r<a&&n<o){let s=t.width*t.height,c=e.width*e.height,m=i*l,u=m/(s+c-m);return Number(u.toFixed(4))}return 0}var Fv=e=>{let{collisionRect:t,droppableRects:n,droppableContainers:r}=e,a=[];for(let o of r){let{id:i}=o,l=n.get(i);if(l){let s=jv(l,t);s>0&&a.push({id:i,data:{droppableContainer:o,value:s}})}}return a.sort(Uv)};function Bv(e,t){let{top:n,left:r,bottom:a,right:o}=t;return n<=e.y&&e.y<=a&&r<=e.x&&e.x<=o}var qp=e=>{let{droppableContainers:t,droppableRects:n,pointerCoordinates:r}=e;if(!r)return[];let a=[];for(let o of t){let{id:i}=o,l=n.get(i);if(l&&Bv(r,l)){let c=Ov(l).reduce((u,g)=>u+Mv(r,g),0),m=Number((c/4).toFixed(4));a.push({id:i,data:{droppableContainer:o,value:m}})}}return a.sort(Av)};function qv(e,t,n){return{...e,scaleX:t&&n?t.width/n.width:1,scaleY:t&&n?t.height/n.height:1}}function Gp(e,t){return e&&t?{x:e.left-t.left,y:e.top-t.top}:Lt}function Gv(e){return function(n){for(var r=arguments.length,a=new Array(r>1?r-1:0),o=1;o<r;o++)a[o-1]=arguments[o];return a.reduce((i,l)=>({...i,top:i.top+e*l.y,bottom:i.bottom+e*l.y,left:i.left+e*l.x,right:i.right+e*l.x}),{...n})}}var Vv=Gv(1);function Vp(e){if(e.startsWith("matrix3d(")){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}else if(e.startsWith("matrix(")){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}function $v(e,t,n){let r=Vp(t);if(!r)return e;let{scaleX:a,scaleY:o,x:i,y:l}=r,s=e.left-i-(1-a)*parseFloat(n),c=e.top-l-(1-o)*parseFloat(n.slice(n.indexOf(" ")+1)),m=a?e.width/a:e.width,u=o?e.height/o:e.height;return{width:m,height:u,top:c,right:s+m,bottom:c+u,left:s}}var Wv={ignoreTransform:!1};function cr(e,t){t===void 0&&(t=Wv);let n=e.getBoundingClientRect();if(t.ignoreTransform){let{transform:c,transformOrigin:m}=ze(e).getComputedStyle(e);c&&(n=$v(n,c,m))}let{top:r,left:a,width:o,height:i,bottom:l,right:s}=n;return{top:r,left:a,width:o,height:i,bottom:l,right:s}}function Lp(e){return cr(e,{ignoreTransform:!0})}function Hv(e){let t=e.innerWidth,n=e.innerHeight;return{top:0,left:0,right:t,bottom:n,width:t,height:n}}function Zv(e,t){return t===void 0&&(t=ze(e).getComputedStyle(e)),t.position==="fixed"}function Qv(e,t){t===void 0&&(t=ze(e).getComputedStyle(e));let n=/(auto|scroll|overlay)/;return["overflow","overflowX","overflowY"].some(a=>{let o=t[a];return typeof o=="string"?n.test(o):!1})}function ol(e,t){let n=[];function r(a){if(t!=null&&n.length>=t||!a)return n;if(el(a)&&a.scrollingElement!=null&&!n.includes(a.scrollingElement))return n.push(a.scrollingElement),n;if(!Yr(a)||td(a)||n.includes(a))return n;let o=ze(e).getComputedStyle(a);return a!==e&&Qv(a,o)&&n.push(a),Zv(a,o)?n:r(a.parentNode)}return e?r(e):n}function $p(e){let[t]=ol(e,1);return t??null}function nd(e){return!uo||!e?null:er(e)?e:Ji(e)?el(e)||e===tr(e).scrollingElement?window:Yr(e)?e:null:null}function Wp(e){return er(e)?e.scrollX:e.scrollLeft}function Hp(e){return er(e)?e.scrollY:e.scrollTop}function od(e){return{x:Wp(e),y:Hp(e)}}var ve;(function(e){e[e.Forward=1]="Forward",e[e.Backward=-1]="Backward"})(ve||(ve={}));function Zp(e){return!uo||!e?!1:e===document.scrollingElement}function Qp(e){let t={x:0,y:0},n=Zp(e)?{height:window.innerHeight,width:window.innerWidth}:{height:e.clientHeight,width:e.clientWidth},r={x:e.scrollWidth-n.width,y:e.scrollHeight-n.height},a=e.scrollTop<=t.y,o=e.scrollLeft<=t.x,i=e.scrollTop>=r.y,l=e.scrollLeft>=r.x;return{isTop:a,isLeft:o,isBottom:i,isRight:l,maxScroll:r,minScroll:t}}var Kv={x:.2,y:.2};function Yv(e,t,n,r,a){let{top:o,left:i,right:l,bottom:s}=n;r===void 0&&(r=10),a===void 0&&(a=Kv);let{isTop:c,isBottom:m,isLeft:u,isRight:g}=Qp(e),h={x:0,y:0},x={x:0,y:0},v={height:t.height*a.y,width:t.width*a.x};return!c&&o<=t.top+v.height?(h.y=ve.Backward,x.y=r*Math.abs((t.top+v.height-o)/v.height)):!m&&s>=t.bottom-v.height&&(h.y=ve.Forward,x.y=r*Math.abs((t.bottom-v.height-s)/v.height)),!g&&l>=t.right-v.width?(h.x=ve.Forward,x.x=r*Math.abs((t.right-v.width-l)/v.width)):!u&&i<=t.left+v.width&&(h.x=ve.Backward,x.x=r*Math.abs((t.left+v.width-i)/v.width)),{direction:h,speed:x}}function Xv(e){if(e===document.scrollingElement){let{innerWidth:o,innerHeight:i}=window;return{top:0,left:0,right:o,bottom:i,width:o,height:i}}let{top:t,left:n,right:r,bottom:a}=e.getBoundingClientRect();return{top:t,left:n,right:r,bottom:a,width:e.clientWidth,height:e.clientHeight}}function Kp(e){return e.reduce((t,n)=>rr(t,od(n)),Lt)}function Jv(e){return e.reduce((t,n)=>t+Wp(n),0)}function e1(e){return e.reduce((t,n)=>t+Hp(n),0)}function Yp(e,t){if(t===void 0&&(t=cr),!e)return;let{top:n,left:r,bottom:a,right:o}=t(e);$p(e)&&(a<=0||o<=0||n>=window.innerHeight||r>=window.innerWidth)&&e.scrollIntoView({block:"center",inline:"center"})}var t1=[["x",["left","right"],Jv],["y",["top","bottom"],e1]],yo=class{constructor(t,n){this.rect=void 0,this.width=void 0,this.height=void 0,this.top=void 0,this.bottom=void 0,this.right=void 0,this.left=void 0;let r=ol(n),a=Kp(r);this.rect={...t},this.width=t.width,this.height=t.height;for(let[o,i,l]of t1)for(let s of i)Object.defineProperty(this,s,{get:()=>{let c=l(r),m=a[o]-c;return this.rect[s]+m},enumerable:!0});Object.defineProperty(this,"rect",{enumerable:!1})}},ir=class{constructor(t){this.target=void 0,this.listeners=[],this.removeAll=()=>{this.listeners.forEach(n=>{var r;return(r=this.target)==null?void 0:r.removeEventListener(...n)})},this.target=t}add(t,n,r){var a;(a=this.target)==null||a.addEventListener(t,n,r),this.listeners.push([t,n,r])}};function n1(e){let{EventTarget:t}=ze(e);return e instanceof t?e:tr(e)}function rd(e,t){let n=Math.abs(e.x),r=Math.abs(e.y);return typeof t=="number"?Math.sqrt(n**2+r**2)>t:"x"in t&&"y"in t?n>t.x&&r>t.y:"x"in t?n>t.x:"y"in t?r>t.y:!1}var gt;(function(e){e.Click="click",e.DragStart="dragstart",e.Keydown="keydown",e.ContextMenu="contextmenu",e.Resize="resize",e.SelectionChange="selectionchange",e.VisibilityChange="visibilitychange"})(gt||(gt={}));function Ep(e){e.preventDefault()}function r1(e){e.stopPropagation()}var j;(function(e){e.Space="Space",e.Down="ArrowDown",e.Right="ArrowRight",e.Left="ArrowLeft",e.Up="ArrowUp",e.Esc="Escape",e.Enter="Enter",e.Tab="Tab"})(j||(j={}));var Xp={start:[j.Space,j.Enter],cancel:[j.Esc],end:[j.Space,j.Enter,j.Tab]},a1=(e,t)=>{let{currentCoordinates:n}=t;switch(e.code){case j.Right:return{...n,x:n.x+25};case j.Left:return{...n,x:n.x-25};case j.Down:return{...n,y:n.y+25};case j.Up:return{...n,y:n.y-25}}},na=class{constructor(t){this.props=void 0,this.autoScrollEnabled=!1,this.referenceCoordinates=void 0,this.listeners=void 0,this.windowListeners=void 0,this.props=t;let{event:{target:n}}=t;this.props=t,this.listeners=new ir(tr(n)),this.windowListeners=new ir(ze(n)),this.handleKeyDown=this.handleKeyDown.bind(this),this.handleCancel=this.handleCancel.bind(this),this.attach()}attach(){this.handleStart(),this.windowListeners.add(gt.Resize,this.handleCancel),this.windowListeners.add(gt.VisibilityChange,this.handleCancel),setTimeout(()=>this.listeners.add(gt.Keydown,this.handleKeyDown))}handleStart(){let{activeNode:t,onStart:n}=this.props,r=t.node.current;r&&Yp(r),n(Lt)}handleKeyDown(t){if(ta(t)){let{active:n,context:r,options:a}=this.props,{keyboardCodes:o=Xp,coordinateGetter:i=a1,scrollBehavior:l="smooth"}=a,{code:s}=t;if(o.end.includes(s)){this.handleEnd(t);return}if(o.cancel.includes(s)){this.handleCancel(t);return}let{collisionRect:c}=r.current,m=c?{x:c.left,y:c.top}:Lt;this.referenceCoordinates||(this.referenceCoordinates=m);let u=i(t,{active:n,context:r.current,currentCoordinates:m});if(u){let g=ea(u,m),h={x:0,y:0},{scrollableAncestors:x}=r.current;for(let v of x){let S=t.code,{isTop:f,isRight:d,isLeft:p,isBottom:y,maxScroll:C,minScroll:_}=Qp(v),k=Xv(v),b={x:Math.min(S===j.Right?k.right-k.width/2:k.right,Math.max(S===j.Right?k.left:k.left+k.width/2,u.x)),y:Math.min(S===j.Down?k.bottom-k.height/2:k.bottom,Math.max(S===j.Down?k.top:k.top+k.height/2,u.y))},L=S===j.Right&&!d||S===j.Left&&!p,D=S===j.Down&&!y||S===j.Up&&!f;if(L&&b.x!==u.x){let P=v.scrollLeft+g.x,z=S===j.Right&&P<=C.x||S===j.Left&&P>=_.x;if(z&&!g.y){v.scrollTo({left:P,behavior:l});return}z?h.x=v.scrollLeft-P:h.x=S===j.Right?v.scrollLeft-C.x:v.scrollLeft-_.x,h.x&&v.scrollBy({left:-h.x,behavior:l});break}else if(D&&b.y!==u.y){let P=v.scrollTop+g.y,z=S===j.Down&&P<=C.y||S===j.Up&&P>=_.y;if(z&&!g.x){v.scrollTo({top:P,behavior:l});return}z?h.y=v.scrollTop-P:h.y=S===j.Down?v.scrollTop-C.y:v.scrollTop-_.y,h.y&&v.scrollBy({top:-h.y,behavior:l});break}}this.handleMove(t,rr(ea(u,this.referenceCoordinates),h))}}}handleMove(t,n){let{onMove:r}=this.props;t.preventDefault(),r(n)}handleEnd(t){let{onEnd:n}=this.props;t.preventDefault(),this.detach(),n()}handleCancel(t){let{onCancel:n}=this.props;t.preventDefault(),this.detach(),n()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll()}};na.activators=[{eventName:"onKeyDown",handler:(e,t,n)=>{let{keyboardCodes:r=Xp,onActivation:a}=t,{active:o}=n,{code:i}=e.nativeEvent;if(r.start.includes(i)){let l=o.activatorNode.current;return l&&e.target!==l?!1:(e.preventDefault(),a?.({event:e.nativeEvent}),!0)}return!1}}];function Pp(e){return!!(e&&"distance"in e)}function Np(e){return!!(e&&"delay"in e)}var vo=class{constructor(t,n,r){var a;r===void 0&&(r=n1(t.event.target)),this.props=void 0,this.events=void 0,this.autoScrollEnabled=!0,this.document=void 0,this.activated=!1,this.initialCoordinates=void 0,this.timeoutId=null,this.listeners=void 0,this.documentListeners=void 0,this.windowListeners=void 0,this.props=t,this.events=n;let{event:o}=t,{target:i}=o;this.props=t,this.events=n,this.document=tr(i),this.documentListeners=new ir(this.document),this.listeners=new ir(r),this.windowListeners=new ir(ze(i)),this.initialCoordinates=(a=go(o))!=null?a:Lt,this.handleStart=this.handleStart.bind(this),this.handleMove=this.handleMove.bind(this),this.handleEnd=this.handleEnd.bind(this),this.handleCancel=this.handleCancel.bind(this),this.handleKeydown=this.handleKeydown.bind(this),this.removeTextSelection=this.removeTextSelection.bind(this),this.attach()}attach(){let{events:t,props:{options:{activationConstraint:n,bypassActivationConstraint:r}}}=this;if(this.listeners.add(t.move.name,this.handleMove,{passive:!1}),this.listeners.add(t.end.name,this.handleEnd),t.cancel&&this.listeners.add(t.cancel.name,this.handleCancel),this.windowListeners.add(gt.Resize,this.handleCancel),this.windowListeners.add(gt.DragStart,Ep),this.windowListeners.add(gt.VisibilityChange,this.handleCancel),this.windowListeners.add(gt.ContextMenu,Ep),this.documentListeners.add(gt.Keydown,this.handleKeydown),n){if(r!=null&&r({event:this.props.event,activeNode:this.props.activeNode,options:this.props.options}))return this.handleStart();if(Np(n)){this.timeoutId=setTimeout(this.handleStart,n.delay),this.handlePending(n);return}if(Pp(n)){this.handlePending(n);return}}this.handleStart()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll(),setTimeout(this.documentListeners.removeAll,50),this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null)}handlePending(t,n){let{active:r,onPending:a}=this.props;a(r,t,this.initialCoordinates,n)}handleStart(){let{initialCoordinates:t}=this,{onStart:n}=this.props;t&&(this.activated=!0,this.documentListeners.add(gt.Click,r1,{capture:!0}),this.removeTextSelection(),this.documentListeners.add(gt.SelectionChange,this.removeTextSelection),n(t))}handleMove(t){var n;let{activated:r,initialCoordinates:a,props:o}=this,{onMove:i,options:{activationConstraint:l}}=o;if(!a)return;let s=(n=go(t))!=null?n:Lt,c=ea(a,s);if(!r&&l){if(Pp(l)){if(l.tolerance!=null&&rd(c,l.tolerance))return this.handleCancel();if(rd(c,l.distance))return this.handleStart()}if(Np(l)&&rd(c,l.tolerance))return this.handleCancel();this.handlePending(l,c);return}t.cancelable&&t.preventDefault(),i(s)}handleEnd(){let{onAbort:t,onEnd:n}=this.props;this.detach(),this.activated||t(this.props.active),n()}handleCancel(){let{onAbort:t,onCancel:n}=this.props;this.detach(),this.activated||t(this.props.active),n()}handleKeydown(t){t.code===j.Esc&&this.handleCancel()}removeTextSelection(){var t;(t=this.document.getSelection())==null||t.removeAllRanges()}},o1={cancel:{name:"pointercancel"},move:{name:"pointermove"},end:{name:"pointerup"}},sr=class extends vo{constructor(t){let{event:n}=t,r=tr(n.target);super(t,o1,r)}};sr.activators=[{eventName:"onPointerDown",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return!n.isPrimary||n.button!==0?!1:(r?.({event:n}),!0)}}];var i1={move:{name:"mousemove"},end:{name:"mouseup"}},id;(function(e){e[e.RightClick=2]="RightClick"})(id||(id={}));var ld=class extends vo{constructor(t){super(t,i1,tr(t.event.target))}};ld.activators=[{eventName:"onMouseDown",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return n.button===id.RightClick?!1:(r?.({event:n}),!0)}}];var ad={cancel:{name:"touchcancel"},move:{name:"touchmove"},end:{name:"touchend"}},ra=class extends vo{constructor(t){super(t,ad)}static setup(){return window.addEventListener(ad.move.name,t,{capture:!1,passive:!1}),function(){window.removeEventListener(ad.move.name,t)};function t(){}}};ra.activators=[{eventName:"onTouchStart",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t,{touches:a}=n;return a.length>1?!1:(r?.({event:n}),!0)}}];var ho;(function(e){e[e.Pointer=0]="Pointer",e[e.DraggableRect=1]="DraggableRect"})(ho||(ho={}));var rl;(function(e){e[e.TreeOrder=0]="TreeOrder",e[e.ReversedTreeOrder=1]="ReversedTreeOrder"})(rl||(rl={}));function l1(e){let{acceleration:t,activator:n=ho.Pointer,canScroll:r,draggingRect:a,enabled:o,interval:i=5,order:l=rl.TreeOrder,pointerCoordinates:s,scrollableAncestors:c,scrollableAncestorRects:m,delta:u,threshold:g}=e,h=c1({delta:u,disabled:!o}),[x,v]=kp(),S=(0,w.useRef)({x:0,y:0}),f=(0,w.useRef)({x:0,y:0}),d=(0,w.useMemo)(()=>{switch(n){case ho.Pointer:return s?{top:s.y,bottom:s.y,left:s.x,right:s.x}:null;case ho.DraggableRect:return a}},[n,a,s]),p=(0,w.useRef)(null),y=(0,w.useCallback)(()=>{let _=p.current;if(!_)return;let k=S.current.x*f.current.x,b=S.current.y*f.current.y;_.scrollBy(k,b)},[]),C=(0,w.useMemo)(()=>l===rl.TreeOrder?[...c].reverse():c,[l,c]);(0,w.useEffect)(()=>{if(!o||!c.length||!d){v();return}for(let _ of C){if(r?.(_)===!1)continue;let k=c.indexOf(_),b=m[k];if(!b)continue;let{direction:L,speed:D}=Yv(_,b,d,t,g);for(let P of["x","y"])h[P][L[P]]||(D[P]=0,L[P]=0);if(D.x>0||D.y>0){v(),p.current=_,x(y,i),S.current=D,f.current=L;return}}S.current={x:0,y:0},f.current={x:0,y:0},v()},[t,y,r,v,o,i,JSON.stringify(d),JSON.stringify(h),x,c,C,m,JSON.stringify(g)])}var s1={x:{[ve.Backward]:!1,[ve.Forward]:!1},y:{[ve.Backward]:!1,[ve.Forward]:!1}};function c1(e){let{delta:t,disabled:n}=e,r=po(t);return Jr(a=>{if(n||!r||!a)return s1;let o={x:Math.sign(t.x-r.x),y:Math.sign(t.y-r.y)};return{x:{[ve.Backward]:a.x[ve.Backward]||o.x===-1,[ve.Forward]:a.x[ve.Forward]||o.x===1},y:{[ve.Backward]:a.y[ve.Backward]||o.y===-1,[ve.Forward]:a.y[ve.Forward]||o.y===1}}},[n,t,r])}function d1(e,t){let n=t!=null?e.get(t):void 0,r=n?n.node.current:null;return Jr(a=>{var o;return t==null?null:(o=r??a)!=null?o:null},[r,t])}function u1(e,t){return(0,w.useMemo)(()=>e.reduce((n,r)=>{let{sensor:a}=r,o=a.activators.map(i=>({eventName:i.eventName,handler:t(i.handler,r)}));return[...n,...o]},[]),[e,t])}var bo;(function(e){e[e.Always=0]="Always",e[e.BeforeDragging=1]="BeforeDragging",e[e.WhileDragging=2]="WhileDragging"})(bo||(bo={}));var sd;(function(e){e.Optimized="optimized"})(sd||(sd={}));var zp=new Map;function m1(e,t){let{dragging:n,dependencies:r,config:a}=t,[o,i]=(0,w.useState)(null),{frequency:l,measure:s,strategy:c}=a,m=(0,w.useRef)(e),u=S(),g=Xr(u),h=(0,w.useCallback)(function(f){f===void 0&&(f=[]),!g.current&&i(d=>d===null?f:d.concat(f.filter(p=>!d.includes(p))))},[g]),x=(0,w.useRef)(null),v=Jr(f=>{if(u&&!n)return zp;if(!f||f===zp||m.current!==e||o!=null){let d=new Map;for(let p of e){if(!p)continue;if(o&&o.length>0&&!o.includes(p.id)&&p.rect.current){d.set(p.id,p.rect.current);continue}let y=p.node.current,C=y?new yo(s(y),y):null;p.rect.current=C,C&&d.set(p.id,C)}return d}return f},[e,o,n,u,s]);return(0,w.useEffect)(()=>{m.current=e},[e]),(0,w.useEffect)(()=>{u||h()},[n,u]),(0,w.useEffect)(()=>{o&&o.length>0&&i(null)},[JSON.stringify(o)]),(0,w.useEffect)(()=>{u||typeof l!="number"||x.current!==null||(x.current=setTimeout(()=>{h(),x.current=null},l))},[l,u,h,...r]),{droppableRects:v,measureDroppableContainers:h,measuringScheduled:o!=null};function S(){switch(c){case bo.Always:return!1;case bo.BeforeDragging:return n;default:return!n}}}function dd(e,t){return Jr(n=>e?n||(typeof t=="function"?t(e):e):null,[t,e])}function f1(e,t){return dd(e,t)}function p1(e){let{callback:t,disabled:n}=e,r=mo(t),a=(0,w.useMemo)(()=>{if(n||typeof window>"u"||typeof window.MutationObserver>"u")return;let{MutationObserver:o}=window;return new o(r)},[r,n]);return(0,w.useEffect)(()=>()=>a?.disconnect(),[a]),a}function il(e){let{callback:t,disabled:n}=e,r=mo(t),a=(0,w.useMemo)(()=>{if(n||typeof window>"u"||typeof window.ResizeObserver>"u")return;let{ResizeObserver:o}=window;return new o(r)},[n]);return(0,w.useEffect)(()=>()=>a?.disconnect(),[a]),a}function g1(e){return new yo(cr(e),e)}function Rp(e,t,n){t===void 0&&(t=g1);let[r,a]=(0,w.useState)(null);function o(){a(s=>{if(!e)return null;if(e.isConnected===!1){var c;return(c=s??n)!=null?c:null}let m=t(e);return JSON.stringify(s)===JSON.stringify(m)?s:m})}let i=p1({callback(s){if(e)for(let c of s){let{type:m,target:u}=c;if(m==="childList"&&u instanceof HTMLElement&&u.contains(e)){o();break}}}}),l=il({callback:o});return rt(()=>{o(),e?(l?.observe(e),i?.observe(document.body,{childList:!0,subtree:!0})):(l?.disconnect(),i?.disconnect())},[e]),r}function h1(e){let t=dd(e);return Gp(e,t)}var Mp=[];function y1(e){let t=(0,w.useRef)(e),n=Jr(r=>e?r&&r!==Mp&&e&&t.current&&e.parentNode===t.current.parentNode?r:ol(e):Mp,[e]);return(0,w.useEffect)(()=>{t.current=e},[e]),n}function v1(e){let[t,n]=(0,w.useState)(null),r=(0,w.useRef)(e),a=(0,w.useCallback)(o=>{let i=nd(o.target);i&&n(l=>l?(l.set(i,od(i)),new Map(l)):null)},[]);return(0,w.useEffect)(()=>{let o=r.current;if(e!==o){i(o);let l=e.map(s=>{let c=nd(s);return c?(c.addEventListener("scroll",a,{passive:!0}),[c,od(c)]):null}).filter(s=>s!=null);n(l.length?new Map(l):null),r.current=e}return()=>{i(e),i(o)};function i(l){l.forEach(s=>{let c=nd(s);c?.removeEventListener("scroll",a)})}},[a,e]),(0,w.useMemo)(()=>e.length?t?Array.from(t.values()).reduce((o,i)=>rr(o,i),Lt):Kp(e):Lt,[e,t])}function Tp(e,t){t===void 0&&(t=[]);let n=(0,w.useRef)(null);return(0,w.useEffect)(()=>{n.current=null},t),(0,w.useEffect)(()=>{let r=e!==Lt;r&&!n.current&&(n.current=e),!r&&n.current&&(n.current=null)},[e]),n.current?ea(e,n.current):Lt}function b1(e){(0,w.useEffect)(()=>{if(!uo)return;let t=e.map(n=>{let{sensor:r}=n;return r.setup==null?void 0:r.setup()});return()=>{for(let n of t)n?.()}},e.map(t=>{let{sensor:n}=t;return n}))}function x1(e,t){return(0,w.useMemo)(()=>e.reduce((n,r)=>{let{eventName:a,handler:o}=r;return n[a]=i=>{o(i,t)},n},{}),[e,t])}function Jp(e){return(0,w.useMemo)(()=>e?Hv(e):null,[e])}var Ap=[];function w1(e,t){t===void 0&&(t=cr);let[n]=e,r=Jp(n?ze(n):null),[a,o]=(0,w.useState)(Ap);function i(){o(()=>e.length?e.map(s=>Zp(s)?r:new yo(t(s),s)):Ap)}let l=il({callback:i});return rt(()=>{l?.disconnect(),i(),e.forEach(s=>l?.observe(s))},[e]),a}function eg(e){if(!e)return null;if(e.children.length>1)return e;let t=e.children[0];return Yr(t)?t:e}function k1(e){let{measure:t}=e,[n,r]=(0,w.useState)(null),a=(0,w.useCallback)(c=>{for(let{target:m}of c)if(Yr(m)){r(u=>{let g=t(m);return u?{...u,width:g.width,height:g.height}:g});break}},[t]),o=il({callback:a}),i=(0,w.useCallback)(c=>{let m=eg(c);o?.disconnect(),m&&o?.observe(m),r(m?t(m):null)},[t,o]),[l,s]=fo(i);return(0,w.useMemo)(()=>({nodeRef:l,rect:n,setRef:s}),[n,l,s])}var C1=[{sensor:sr,options:{}},{sensor:na,options:{}}],_1={current:{}},tl={draggable:{measure:Lp},droppable:{measure:Lp,strategy:bo.WhileDragging,frequency:sd.Optimized},dragOverlay:{measure:cr}},lr=class extends Map{get(t){var n;return t!=null&&(n=super.get(t))!=null?n:void 0}toArray(){return Array.from(this.values())}getEnabled(){return this.toArray().filter(t=>{let{disabled:n}=t;return!n})}getNodeFor(t){var n,r;return(n=(r=this.get(t))==null?void 0:r.node.current)!=null?n:void 0}},S1={activatorEvent:null,active:null,activeNode:null,activeNodeRect:null,collisions:null,containerNodeRect:null,draggableNodes:new Map,droppableRects:new Map,droppableContainers:new lr,over:null,dragOverlay:{nodeRef:{current:null},rect:null,setRef:nl},scrollableAncestors:[],scrollableAncestorRects:[],measuringConfiguration:tl,measureDroppableContainers:nl,windowRect:null,measuringScheduled:!1},tg={activatorEvent:null,activators:[],active:null,activeNodeRect:null,ariaDescribedById:{draggable:""},dispatch:nl,draggableNodes:new Map,over:null,measureDroppableContainers:nl},xo=(0,w.createContext)(tg),ng=(0,w.createContext)(S1);function I1(){return{draggable:{active:null,initialCoordinates:{x:0,y:0},nodes:new Map,translate:{x:0,y:0}},droppable:{containers:new lr}}}function D1(e,t){switch(t.type){case fe.DragStart:return{...e,draggable:{...e.draggable,initialCoordinates:t.initialCoordinates,active:t.active}};case fe.DragMove:return e.draggable.active==null?e:{...e,draggable:{...e.draggable,translate:{x:t.coordinates.x-e.draggable.initialCoordinates.x,y:t.coordinates.y-e.draggable.initialCoordinates.y}}};case fe.DragEnd:case fe.DragCancel:return{...e,draggable:{...e.draggable,active:null,initialCoordinates:{x:0,y:0},translate:{x:0,y:0}}};case fe.RegisterDroppable:{let{element:n}=t,{id:r}=n,a=new lr(e.droppable.containers);return a.set(r,n),{...e,droppable:{...e.droppable,containers:a}}}case fe.SetDroppableDisabled:{let{id:n,key:r,disabled:a}=t,o=e.droppable.containers.get(n);if(!o||r!==o.key)return e;let i=new lr(e.droppable.containers);return i.set(n,{...o,disabled:a}),{...e,droppable:{...e.droppable,containers:i}}}case fe.UnregisterDroppable:{let{id:n,key:r}=t,a=e.droppable.containers.get(n);if(!a||r!==a.key)return e;let o=new lr(e.droppable.containers);return o.delete(n),{...e,droppable:{...e.droppable,containers:o}}}default:return e}}function L1(e){let{disabled:t}=e,{active:n,activatorEvent:r,draggableNodes:a}=(0,w.useContext)(xo),o=po(r),i=po(n?.id);return(0,w.useEffect)(()=>{if(!t&&!r&&o&&i!=null){if(!ta(o)||document.activeElement===o.target)return;let l=a.get(i);if(!l)return;let{activatorNode:s,node:c}=l;if(!s.current&&!c.current)return;requestAnimationFrame(()=>{for(let m of[s.current,c.current]){if(!m)continue;let u=_p(m);if(u){u.focus();break}}})}},[r,t,a,i,o]),null}function rg(e,t){let{transform:n,...r}=t;return e!=null&&e.length?e.reduce((a,o)=>o({transform:a,...r}),n):n}function E1(e){return(0,w.useMemo)(()=>({draggable:{...tl.draggable,...e?.draggable},droppable:{...tl.droppable,...e?.droppable},dragOverlay:{...tl.dragOverlay,...e?.dragOverlay}}),[e?.draggable,e?.droppable,e?.dragOverlay])}function P1(e){let{activeNode:t,measure:n,initialRect:r,config:a=!0}=e,o=(0,w.useRef)(!1),{x:i,y:l}=typeof a=="boolean"?{x:a,y:a}:a;rt(()=>{if(!i&&!l||!t){o.current=!1;return}if(o.current||!r)return;let c=t?.node.current;if(!c||c.isConnected===!1)return;let m=n(c),u=Gp(m,r);if(i||(u.x=0),l||(u.y=0),o.current=!0,Math.abs(u.x)>0||Math.abs(u.y)>0){let g=$p(c);g&&g.scrollBy({top:u.y,left:u.x})}},[t,i,l,r,n])}var ll=(0,w.createContext)({...Lt,scaleX:1,scaleY:1}),Tn;(function(e){e[e.Uninitialized=0]="Uninitialized",e[e.Initializing=1]="Initializing",e[e.Initialized=2]="Initialized"})(Tn||(Tn={}));var ag=(0,w.memo)(function(t){var n,r,a,o;let{id:i,accessibility:l,autoScroll:s=!0,children:c,sensors:m=C1,collisionDetection:u=Fv,measuring:g,modifiers:h,...x}=t,v=(0,w.useReducer)(D1,void 0,I1),[S,f]=v,[d,p]=Pv(),[y,C]=(0,w.useState)(Tn.Uninitialized),_=y===Tn.Initialized,{draggable:{active:k,nodes:b,translate:L},droppable:{containers:D}}=S,P=k!=null?b.get(k):null,z=(0,w.useRef)({initial:null,translated:null}),F=(0,w.useMemo)(()=>{var Ie;return k!=null?{id:k,data:(Ie=P?.data)!=null?Ie:_1,rect:z}:null},[k,P]),Se=(0,w.useRef)(null),[Ue,vt]=(0,w.useState)(null),[pe,bt]=(0,w.useState)(null),Oe=Xr(x,Object.values(x)),W=nr("DndDescribedBy",i),We=(0,w.useMemo)(()=>D.getEnabled(),[D]),ge=E1(g),{droppableRects:it,measureDroppableContainers:Gt,measuringScheduled:ne}=m1(We,{dragging:_,dependencies:[L.x,L.y],config:ge.droppable}),O=d1(b,k),Vt=(0,w.useMemo)(()=>pe?go(pe):null,[pe]),sn=ry(),$t=f1(O,ge.draggable.measure);P1({activeNode:k!=null?b.get(k):null,config:sn.layoutShiftCompensation,initialRect:$t,measure:ge.draggable.measure});let q=Rp(O,ge.draggable.measure,$t),fa=Rp(O?O.parentElement:null),zt=(0,w.useRef)({activatorEvent:null,active:null,activeNode:O,collisionRect:null,collisions:null,droppableRects:it,draggableNodes:b,draggingNode:null,draggingNodeRect:null,droppableContainers:D,over:null,scrollableAncestors:[],scrollAdjustedTranslate:null}),gr=D.getNodeFor((n=zt.current.over)==null?void 0:n.id),Wt=k1({measure:ge.dragOverlay.measure}),hr=(r=Wt.nodeRef.current)!=null?r:O,yr=_?(a=Wt.rect)!=null?a:q:null,Nd=!!(Wt.nodeRef.current&&Wt.rect),zd=h1(Nd?null:q),Nl=Jp(hr?ze(hr):null),cn=y1(_?gr??O:null),Eo=w1(cn),Po=rg(h,{transform:{x:L.x-zd.x,y:L.y-zd.y,scaleX:1,scaleY:1},activatorEvent:pe,active:F,activeNodeRect:q,containerNodeRect:fa,draggingNodeRect:yr,over:zt.current.over,overlayNodeRect:Wt.rect,scrollableAncestors:cn,scrollableAncestorRects:Eo,windowRect:Nl}),Rd=Vt?rr(Vt,L):null,Md=v1(cn),Kh=Tp(Md),Yh=Tp(Md,[q]),vr=rr(Po,Kh),br=yr?Vv(yr,Po):null,pa=F&&br?u({active:F,collisionRect:br,droppableRects:it,droppableContainers:We,pointerCoordinates:Rd}):null,Td=Bp(pa,"id"),[dn,Ad]=(0,w.useState)(null),Xh=Nd?Po:rr(Po,Yh),Jh=qv(Xh,(o=dn?.rect)!=null?o:null,q),zl=(0,w.useRef)(null),Ud=(0,w.useCallback)((Ie,He)=>{let{sensor:Ze,options:un}=He;if(Se.current==null)return;let lt=b.get(Se.current);if(!lt)return;let Qe=Ie.nativeEvent,Rt=new Ze({active:Se.current,activeNode:lt,event:Qe,options:un,context:zt,onAbort(we){if(!b.get(we))return;let{onDragAbort:Mt}=Oe.current,Ht={id:we};Mt?.(Ht),d({type:"onDragAbort",event:Ht})},onPending(we,mn,Mt,Ht){if(!b.get(we))return;let{onDragPending:ha}=Oe.current,fn={id:we,constraint:mn,initialCoordinates:Mt,offset:Ht};ha?.(fn),d({type:"onDragPending",event:fn})},onStart(we){let mn=Se.current;if(mn==null)return;let Mt=b.get(mn);if(!Mt)return;let{onDragStart:Ht}=Oe.current,ga={activatorEvent:Qe,active:{id:mn,data:Mt.data,rect:z}};(0,or.unstable_batchedUpdates)(()=>{Ht?.(ga),C(Tn.Initializing),f({type:fe.DragStart,initialCoordinates:we,active:mn}),d({type:"onDragStart",event:ga}),vt(zl.current),bt(Qe)})},onMove(we){f({type:fe.DragMove,coordinates:we})},onEnd:xr(fe.DragEnd),onCancel:xr(fe.DragCancel)});zl.current=Rt;function xr(we){return async function(){let{active:Mt,collisions:Ht,over:ga,scrollAdjustedTranslate:ha}=zt.current,fn=null;if(Mt&&ha){let{cancelDrop:ya}=Oe.current;fn={activatorEvent:Qe,active:Mt,collisions:Ht,delta:ha,over:ga},we===fe.DragEnd&&typeof ya=="function"&&await Promise.resolve(ya(fn))&&(we=fe.DragCancel)}Se.current=null,(0,or.unstable_batchedUpdates)(()=>{f({type:we}),C(Tn.Uninitialized),Ad(null),vt(null),bt(null),zl.current=null;let ya=we===fe.DragEnd?"onDragEnd":"onDragCancel";if(fn){let Rl=Oe.current[ya];Rl?.(fn),d({type:ya,event:fn})}})}}},[b]),ey=(0,w.useCallback)((Ie,He)=>(Ze,un)=>{let lt=Ze.nativeEvent,Qe=b.get(un);if(Se.current!==null||!Qe||lt.dndKit||lt.defaultPrevented)return;let Rt={active:Qe};Ie(Ze,He.options,Rt)===!0&&(lt.dndKit={capturedBy:He.sensor},Se.current=un,Ud(Ze,He))},[b,Ud]),Od=u1(m,ey);b1(m),rt(()=>{q&&y===Tn.Initializing&&C(Tn.Initialized)},[q,y]),(0,w.useEffect)(()=>{let{onDragMove:Ie}=Oe.current,{active:He,activatorEvent:Ze,collisions:un,over:lt}=zt.current;if(!He||!Ze)return;let Qe={active:He,activatorEvent:Ze,collisions:un,delta:{x:vr.x,y:vr.y},over:lt};(0,or.unstable_batchedUpdates)(()=>{Ie?.(Qe),d({type:"onDragMove",event:Qe})})},[vr.x,vr.y]),(0,w.useEffect)(()=>{let{active:Ie,activatorEvent:He,collisions:Ze,droppableContainers:un,scrollAdjustedTranslate:lt}=zt.current;if(!Ie||Se.current==null||!He||!lt)return;let{onDragOver:Qe}=Oe.current,Rt=un.get(Td),xr=Rt&&Rt.rect.current?{id:Rt.id,rect:Rt.rect.current,data:Rt.data,disabled:Rt.disabled}:null,we={active:Ie,activatorEvent:He,collisions:Ze,delta:{x:lt.x,y:lt.y},over:xr};(0,or.unstable_batchedUpdates)(()=>{Ad(xr),Qe?.(we),d({type:"onDragOver",event:we})})},[Td]),rt(()=>{zt.current={activatorEvent:pe,active:F,activeNode:O,collisionRect:br,collisions:pa,droppableRects:it,draggableNodes:b,draggingNode:hr,draggingNodeRect:yr,droppableContainers:D,over:dn,scrollableAncestors:cn,scrollAdjustedTranslate:vr},z.current={initial:yr,translated:br}},[F,O,pa,br,b,hr,yr,it,D,dn,cn,vr]),l1({...sn,delta:L,draggingRect:br,pointerCoordinates:Rd,scrollableAncestors:cn,scrollableAncestorRects:Eo});let ty=(0,w.useMemo)(()=>({active:F,activeNode:O,activeNodeRect:q,activatorEvent:pe,collisions:pa,containerNodeRect:fa,dragOverlay:Wt,draggableNodes:b,droppableContainers:D,droppableRects:it,over:dn,measureDroppableContainers:Gt,scrollableAncestors:cn,scrollableAncestorRects:Eo,measuringConfiguration:ge,measuringScheduled:ne,windowRect:Nl}),[F,O,q,pe,pa,fa,Wt,b,D,it,dn,Gt,cn,Eo,ge,ne,Nl]),ny=(0,w.useMemo)(()=>({activatorEvent:pe,activators:Od,active:F,activeNodeRect:q,ariaDescribedById:{draggable:W},dispatch:f,draggableNodes:b,over:dn,measureDroppableContainers:Gt}),[pe,Od,F,q,f,W,b,dn,Gt]);return w.default.createElement(jp.Provider,{value:p},w.default.createElement(xo.Provider,{value:ny},w.default.createElement(ng.Provider,{value:ty},w.default.createElement(ll.Provider,{value:Jh},c)),w.default.createElement(L1,{disabled:l?.restoreFocus===!1})),w.default.createElement(Rv,{...l,hiddenTextDescribedById:W}));function ry(){let Ie=Ue?.autoScrollEnabled===!1,He=typeof s=="object"?s.enabled===!1:s===!1,Ze=_&&!Ie&&!He;return typeof s=="object"?{...s,enabled:Ze}:{enabled:Ze}}}),N1=(0,w.createContext)(null),Up="button",z1="Draggable";function og(e){let{id:t,data:n,disabled:r=!1,attributes:a}=e,o=nr(z1),{activators:i,activatorEvent:l,active:s,activeNodeRect:c,ariaDescribedById:m,draggableNodes:u,over:g}=(0,w.useContext)(xo),{role:h=Up,roleDescription:x="draggable",tabIndex:v=0}=a??{},S=s?.id===t,f=(0,w.useContext)(S?ll:N1),[d,p]=fo(),[y,C]=fo(),_=x1(i,t),k=Xr(n);rt(()=>(u.set(t,{id:t,key:o,node:d,activatorNode:y,data:k}),()=>{let L=u.get(t);L&&L.key===o&&u.delete(t)}),[u,t]);let b=(0,w.useMemo)(()=>({role:h,tabIndex:v,"aria-disabled":r,"aria-pressed":S&&h===Up?!0:void 0,"aria-roledescription":x,"aria-describedby":m.draggable}),[r,h,v,S,x,m.draggable]);return{active:s,activatorEvent:l,activeNodeRect:c,attributes:b,isDragging:S,listeners:r?void 0:_,node:d,over:g,setNodeRef:p,setActivatorNodeRef:C,transform:f}}function dr(){return(0,w.useContext)(ng)}var R1="Droppable",M1={timeout:25};function wo(e){let{data:t,disabled:n=!1,id:r,resizeObserverConfig:a}=e,o=nr(R1),{active:i,dispatch:l,over:s,measureDroppableContainers:c}=(0,w.useContext)(xo),m=(0,w.useRef)({disabled:n}),u=(0,w.useRef)(!1),g=(0,w.useRef)(null),h=(0,w.useRef)(null),{disabled:x,updateMeasurementsFor:v,timeout:S}={...M1,...a},f=Xr(v??r),d=(0,w.useCallback)(()=>{if(!u.current){u.current=!0;return}h.current!=null&&clearTimeout(h.current),h.current=setTimeout(()=>{c(Array.isArray(f.current)?f.current:[f.current]),h.current=null},S)},[S]),p=il({callback:d,disabled:x||!i}),y=(0,w.useCallback)((b,L)=>{p&&(L&&(p.unobserve(L),u.current=!1),b&&p.observe(b))},[p]),[C,_]=fo(y),k=Xr(t);return(0,w.useEffect)(()=>{!p||!C.current||(p.disconnect(),u.current=!1,p.observe(C.current))},[C,p]),(0,w.useEffect)(()=>(l({type:fe.RegisterDroppable,element:{id:r,key:o,disabled:n,node:C,rect:g,data:k}}),()=>l({type:fe.UnregisterDroppable,key:o,id:r})),[r]),(0,w.useEffect)(()=>{n!==m.current.disabled&&(l({type:fe.SetDroppableDisabled,id:r,key:o,disabled:n}),m.current.disabled=n)},[r,o,n,l]),{active:i,rect:g,isOver:s?.id===r,node:C,over:s,setNodeRef:_}}function T1(e){let{animation:t,children:n}=e,[r,a]=(0,w.useState)(null),[o,i]=(0,w.useState)(null),l=po(n);return!n&&!r&&l&&a(l),rt(()=>{if(!o)return;let s=r?.key,c=r?.props.id;if(s==null||c==null){a(null);return}Promise.resolve(t(c,o)).then(()=>{a(null)})},[t,r,o]),w.default.createElement(w.default.Fragment,null,n,r?(0,w.cloneElement)(r,{ref:i}):null)}var A1={x:0,y:0,scaleX:1,scaleY:1};function U1(e){let{children:t}=e;return w.default.createElement(xo.Provider,{value:tg},w.default.createElement(ll.Provider,{value:A1},t))}var O1={position:"fixed",touchAction:"none"},j1=e=>ta(e)?"transform 250ms ease":void 0,F1=(0,w.forwardRef)((e,t)=>{let{as:n,activatorEvent:r,adjustScale:a,children:o,className:i,rect:l,style:s,transform:c,transition:m=j1}=e;if(!l)return null;let u=a?c:{...c,scaleX:1,scaleY:1},g={...O1,width:l.width,height:l.height,top:l.top,left:l.left,transform:nt.Transform.toString(u),transformOrigin:a&&r?Tv(r,l):void 0,transition:typeof m=="function"?m(r):m,...s};return w.default.createElement(n,{className:i,style:g,ref:t},o)}),B1=e=>t=>{let{active:n,dragOverlay:r}=t,a={},{styles:o,className:i}=e;if(o!=null&&o.active)for(let[l,s]of Object.entries(o.active))s!==void 0&&(a[l]=n.node.style.getPropertyValue(l),n.node.style.setProperty(l,s));if(o!=null&&o.dragOverlay)for(let[l,s]of Object.entries(o.dragOverlay))s!==void 0&&r.node.style.setProperty(l,s);return i!=null&&i.active&&n.node.classList.add(i.active),i!=null&&i.dragOverlay&&r.node.classList.add(i.dragOverlay),function(){for(let[s,c]of Object.entries(a))n.node.style.setProperty(s,c);i!=null&&i.active&&n.node.classList.remove(i.active)}},q1=e=>{let{transform:{initial:t,final:n}}=e;return[{transform:nt.Transform.toString(t)},{transform:nt.Transform.toString(n)}]},G1={duration:250,easing:"ease",keyframes:q1,sideEffects:B1({styles:{active:{opacity:"0"}}})};function V1(e){let{config:t,draggableNodes:n,droppableContainers:r,measuringConfiguration:a}=e;return mo((o,i)=>{if(t===null)return;let l=n.get(o);if(!l)return;let s=l.node.current;if(!s)return;let c=eg(i);if(!c)return;let{transform:m}=ze(i).getComputedStyle(i),u=Vp(m);if(!u)return;let g=typeof t=="function"?t:$1(t);return Yp(s,a.draggable.measure),g({active:{id:o,data:l.data,node:s,rect:a.draggable.measure(s)},draggableNodes:n,dragOverlay:{node:i,rect:a.dragOverlay.measure(c)},droppableContainers:r,measuringConfiguration:a,transform:u})})}function $1(e){let{duration:t,easing:n,sideEffects:r,keyframes:a}={...G1,...e};return o=>{let{active:i,dragOverlay:l,transform:s,...c}=o;if(!t)return;let m={x:l.rect.left-i.rect.left,y:l.rect.top-i.rect.top},u={scaleX:s.scaleX!==1?i.rect.width*s.scaleX/l.rect.width:1,scaleY:s.scaleY!==1?i.rect.height*s.scaleY/l.rect.height:1},g={x:s.x-m.x,y:s.y-m.y,...u},h=a({...c,active:i,dragOverlay:l,transform:{initial:s,final:g}}),[x]=h,v=h[h.length-1];if(JSON.stringify(x)===JSON.stringify(v))return;let S=r?.({active:i,dragOverlay:l,...c}),f=l.node.animate(h,{duration:t,easing:n,fill:"forwards"});return new Promise(d=>{f.onfinish=()=>{S?.(),d()}})}}var Op=0;function W1(e){return(0,w.useMemo)(()=>{if(e!=null)return Op++,Op},[e])}var ig=w.default.memo(e=>{let{adjustScale:t=!1,children:n,dropAnimation:r,style:a,transition:o,modifiers:i,wrapperElement:l="div",className:s,zIndex:c=999}=e,{activatorEvent:m,active:u,activeNodeRect:g,containerNodeRect:h,draggableNodes:x,droppableContainers:v,dragOverlay:S,over:f,measuringConfiguration:d,scrollableAncestors:p,scrollableAncestorRects:y,windowRect:C}=dr(),_=(0,w.useContext)(ll),k=W1(u?.id),b=rg(i,{activatorEvent:m,active:u,activeNodeRect:g,containerNodeRect:h,draggingNodeRect:S.rect,over:f,overlayNodeRect:S.rect,scrollableAncestors:p,scrollableAncestorRects:y,transform:_,windowRect:C}),L=dd(g),D=V1({config:r,draggableNodes:x,droppableContainers:v,measuringConfiguration:d}),P=L?S.setRef:void 0;return w.default.createElement(U1,null,w.default.createElement(T1,{animation:D},u&&k?w.default.createElement(F1,{key:k,id:u.id,ref:P,as:l,activatorEvent:m,adjustScale:t,className:s,transition:o,rect:L,style:{zIndex:c,...a},transform:b},n):null))});var lg=e=>{let t=qp(e);if(t.length<2)return t;let n=a=>{let o=e.droppableRects.get(a);return o?o.width*o.height:1/0},r=a=>e.droppableRects.get(a)?.top??-1/0;return[...t].sort((a,o)=>{let i=n(a.id),l=n(o.id);return Math.abs(i-l)>Math.max(i,l)*.01?i-l:r(o.id)-r(a.id)})};var sg=N(Y(),1);function cg(){let{active:e,measureDroppableContainers:t}=dr(),n=e!=null;return(0,sg.useEffect)(()=>{if(!n)return;let r=0,a=()=>{r||(r=requestAnimationFrame(()=>{r=0,t([])}))};return window.addEventListener("scroll",a,{capture:!0,passive:!0}),()=>{window.removeEventListener("scroll",a,{capture:!0}),r&&cancelAnimationFrame(r)}},[n,t]),null}var H1={delay:250,tolerance:8},Z1={distance:4},Q1="button, input, select, textarea, a",[dg]=sr.activators,[ug]=ra.activators,ud=class extends sr{static activators=[{eventName:dg.eventName,handler:(...t)=>{let[n]=t;return n.nativeEvent.pointerType==="touch"?!1:dg.handler(...t)}}]},md=class extends ra{static activators=[{eventName:ug.eventName,handler:(...t)=>{let n=t[0].nativeEvent.target;return n instanceof Element&&n.closest(Q1)?!1:ug.handler(...t)}}]};function mg(){return Fp(al(ud,{activationConstraint:Z1}),al(md,{activationConstraint:H1}),al(na))}var ie=N(Y());function dl(e,t,n){let r=e.slice();return r.splice(n<0?r.length+n:n,0,r.splice(t,1)[0]),r}function K1(e,t){return e.reduce((n,r,a)=>{let o=t.get(r);return o&&(n[a]=o),n},Array(e.length))}function sl(e){return e!==null&&e>=0}function Y1(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function X1(e){return typeof e=="boolean"?{draggable:e,droppable:e}:e}var ko=e=>{let{rects:t,activeIndex:n,overIndex:r,index:a}=e,o=dl(t,r,n),i=t[a],l=o[a];return!l||!i?null:{x:l.left-i.left,y:l.top-i.top,scaleX:l.width/i.width,scaleY:l.height/i.height}};var cl={scaleX:1,scaleY:1},fg=e=>{var t;let{activeIndex:n,activeNodeRect:r,index:a,rects:o,overIndex:i}=e,l=(t=o[n])!=null?t:r;if(!l)return null;if(a===n){let c=o[i];return c?{x:0,y:n<i?c.top+c.height-(l.top+l.height):c.top-l.top,...cl}:null}let s=J1(o,a,n);return a>n&&a<=i?{x:0,y:-l.height-s,...cl}:a<n&&a>=i?{x:0,y:l.height+s,...cl}:{x:0,y:0,...cl}};function J1(e,t,n){let r=e[t],a=e[t-1],o=e[t+1];return r?n<t?a?r.top-(a.top+a.height):o?o.top-(r.top+r.height):0:o?o.top-(r.top+r.height):a?r.top-(a.top+a.height):0:0}var pg="Sortable",gg=ie.default.createContext({activeIndex:-1,containerId:pg,disableTransforms:!1,items:[],overIndex:-1,useDragOverlay:!1,sortedRects:[],strategy:ko,disabled:{draggable:!1,droppable:!1}});function hg(e){let{children:t,id:n,items:r,strategy:a=ko,disabled:o=!1}=e,{active:i,dragOverlay:l,droppableRects:s,over:c,measureDroppableContainers:m}=dr(),u=nr(pg,n),g=l.rect!==null,h=(0,ie.useMemo)(()=>r.map(_=>typeof _=="object"&&"id"in _?_.id:_),[r]),x=i!=null,v=i?h.indexOf(i.id):-1,S=c?h.indexOf(c.id):-1,f=(0,ie.useRef)(h),d=!Y1(h,f.current),p=S!==-1&&v===-1||d,y=X1(o);rt(()=>{d&&x&&m(h)},[d,h,x,m]),(0,ie.useEffect)(()=>{f.current=h},[h]);let C=(0,ie.useMemo)(()=>({activeIndex:v,containerId:u,disabled:y,disableTransforms:p,items:h,overIndex:S,useDragOverlay:g,sortedRects:K1(h,s),strategy:a}),[v,u,y.draggable,y.droppable,p,h,S,s,g,a]);return ie.default.createElement(gg.Provider,{value:C},t)}var eb=e=>{let{id:t,items:n,activeIndex:r,overIndex:a}=e;return dl(n,r,a).indexOf(t)},tb=e=>{let{containerId:t,isSorting:n,wasDragging:r,index:a,items:o,newIndex:i,previousItems:l,previousContainerId:s,transition:c}=e;return!c||!r||l!==o&&a===i?!1:n?!0:i!==a&&t===s},nb={duration:200,easing:"ease"},yg="transform",rb=nt.Transition.toString({property:yg,duration:0,easing:"linear"}),ab={roleDescription:"sortable"};function ob(e){let{disabled:t,index:n,node:r,rect:a}=e,[o,i]=(0,ie.useState)(null),l=(0,ie.useRef)(n);return rt(()=>{if(!t&&n!==l.current&&r.current){let s=a.current;if(s){let c=cr(r.current,{ignoreTransform:!0}),m={x:s.left-c.left,y:s.top-c.top,scaleX:s.width/c.width,scaleY:s.height/c.height};(m.x||m.y)&&i(m)}}n!==l.current&&(l.current=n)},[t,n,r,a]),(0,ie.useEffect)(()=>{o&&i(null)},[o]),o}function ul(e){let{animateLayoutChanges:t=tb,attributes:n,disabled:r,data:a,getNewIndex:o=eb,id:i,strategy:l,resizeObserverConfig:s,transition:c=nb}=e,{items:m,containerId:u,activeIndex:g,disabled:h,disableTransforms:x,sortedRects:v,overIndex:S,useDragOverlay:f,strategy:d}=(0,ie.useContext)(gg),p=ib(r,h),y=m.indexOf(i),C=(0,ie.useMemo)(()=>({sortable:{containerId:u,index:y,items:m},...a}),[u,a,y,m]),_=(0,ie.useMemo)(()=>m.slice(m.indexOf(i)),[m,i]),{rect:k,node:b,isOver:L,setNodeRef:D}=wo({id:i,data:C,disabled:p.droppable,resizeObserverConfig:{updateMeasurementsFor:_,...s}}),{active:P,activatorEvent:z,activeNodeRect:F,attributes:Se,setNodeRef:Ue,listeners:vt,isDragging:pe,over:bt,setActivatorNodeRef:Oe,transform:W}=og({id:i,data:C,attributes:{...ab,...n},disabled:p.draggable}),We=wp(D,Ue),ge=!!P,it=ge&&!x&&sl(g)&&sl(S),Gt=!f&&pe,ne=Gt&&it?W:null,Vt=it?ne??(l??d)({rects:v,activeNodeRect:F,activeIndex:g,overIndex:S,index:y}):null,sn=sl(g)&&sl(S)?o({id:i,items:m,activeIndex:g,overIndex:S}):y,$t=P?.id,q=(0,ie.useRef)({activeId:$t,items:m,newIndex:sn,containerId:u}),fa=m!==q.current.items,zt=t({active:P,containerId:u,isDragging:pe,isSorting:ge,id:i,index:y,items:m,newIndex:q.current.newIndex,previousItems:q.current.items,previousContainerId:q.current.containerId,transition:c,wasDragging:q.current.activeId!=null}),gr=ob({disabled:!zt,index:y,node:b,rect:k});return(0,ie.useEffect)(()=>{ge&&q.current.newIndex!==sn&&(q.current.newIndex=sn),u!==q.current.containerId&&(q.current.containerId=u),m!==q.current.items&&(q.current.items=m)},[ge,sn,u,m]),(0,ie.useEffect)(()=>{if($t===q.current.activeId)return;if($t&&!q.current.activeId){q.current.activeId=$t;return}let hr=setTimeout(()=>{q.current.activeId=$t},50);return()=>clearTimeout(hr)},[$t]),{active:P,activeIndex:g,attributes:Se,data:C,rect:k,index:y,newIndex:sn,items:m,isOver:L,isSorting:ge,isDragging:pe,listeners:vt,node:b,overIndex:S,over:bt,setNodeRef:We,setActivatorNodeRef:Oe,setDroppableNodeRef:D,setDraggableNodeRef:Ue,transform:gr??Vt,transition:Wt()};function Wt(){if(gr||fa&&q.current.newIndex===y)return rb;if(!(Gt&&!ta(z)||!c)&&(ge||zt))return nt.Transition.toString({...c,property:yg})}}function ib(e,t){var n,r;return typeof e=="boolean"?{draggable:e,droppable:!1}:{draggable:(n=e?.draggable)!=null?n:t.draggable,droppable:(r=e?.droppable)!=null?r:t.droppable}}var dw=[j.Down,j.Right,j.Up,j.Left];var ur=["comandante","comandanteParceiro","mainDeck","sideboard","maybeboard"];function aa(e){return e==="comandante"||e==="comandanteParceiro"}function An(e){return new Set(["Plains","Island","Swamp","Mountain","Forest","Wastes"]).has(e.trim())}function Ve(e,t){return t==="pt"?e.pageNamePt??e.name:e.name}var oa=["Creature","Planeswalker","Instant","Sorcery","Artifact","Enchantment","Battle","Land","Other"],lb=["W","U","B","R","G"],sb={W:"White",U:"Blue",B:"Black",R:"Red",G:"Green"},xg={Creature:"Criatura",Planeswalker:"Planeswalker",Instant:"M\xE1gica Instant\xE2nea",Sorcery:"Feiti\xE7o",Artifact:"Artefato",Enchantment:"Encantamento",Battle:"Batalha",Land:"Terreno",Other:"Outro"},fl={Creature:"Criaturas",Planeswalker:"Planeswalkers",Instant:"M\xE1gicas Instant\xE2neas",Sorcery:"Feiti\xE7os",Artifact:"Artefatos",Enchantment:"Encantamentos",Battle:"Batalhas",Land:"Terrenos",Other:"Outros"},pl={Colorless:"Incolor",White:"Branco",Blue:"Azul",Black:"Preto",Red:"Vermelho",Green:"Verde",Multicolor:"Multicolor"};function mr(e){if(!e)return"Other";for(let t of oa)if(e.includes(t))return t;return"Other"}function vg(e){if(!e||e.length===0)return"0-colorless";if(e.length>1)return"9-multi";let t=lb.indexOf(e[0]);return`1-${t===-1?9:t}`}function gl(e){return!e||e.length===0?"Colorless":e.length>1?"Multicolor":sb[e[0]]??"Colorless"}function wg(e){return mr(e.enrichment?.typeLine)}function on(e,t){return t==="color"?gl(e.enrichment?.colorIdentity):t==="cmc"?e.enrichment?.cmc!==void 0?String(e.enrichment.cmc):"?":wg(e)}function bg(e){return e.enrichment?.cmc??0}function cb(e,t){return vg(e.enrichment?.colorIdentity).localeCompare(vg(t.enrichment?.colorIdentity))}function kg(e,t,n){let r=n==="pt"?"pt-BR":void 0;return Ve(e,n).localeCompare(Ve(t,n),r)}function db(e,t){return e.pageLowestPrice===void 0&&t.pageLowestPrice===void 0?0:e.pageLowestPrice===void 0?1:t.pageLowestPrice===void 0?-1:t.pageLowestPrice-e.pageLowestPrice}function ub(e,t){switch(e){case"name":return(n,r)=>kg(n,r,t);case"color":return cb;case"price":return db;case"cmc":return(n,r)=>bg(n)-bg(r)}}function fd(e,t,n,r,a){let o=c=>c.customOrder?.axis===t&&c.customOrder?.groupKey===n,i=e.filter(o).sort((c,m)=>c.customOrder.rank-m.customOrder.rank),l=ub(r,a),s=e.filter(c=>!o(c)).sort((c,m)=>l(c,m)||kg(c,m,"en"));return[...i,...s]}function mb(e,t,n){let r=new Map;for(let o of e){let i=wg(o),l=r.get(i)??[];l.push(o),r.set(i,l)}let a=[];for(let o of oa){let i=r.get(o);!i||i.length===0||a.push({type:o,cards:fd(i,"type",o,t,n)})}return a}var fb=["Colorless","White","Blue","Black","Red","Green","Multicolor"];function pb(e,t,n){let r=new Map;for(let o of e){let i=gl(o.enrichment?.colorIdentity),l=r.get(i)??[];l.push(o),r.set(i,l)}let a=[];for(let o of fb){let i=r.get(o);!i||i.length===0||a.push({type:o,cards:fd(i,"color",o,t,n)})}return a}var ml="unknown";function gb(e,t,n){let r=new Map;for(let l of e){let s=l.enrichment?.cmc??ml,c=r.get(s)??[];c.push(l),r.set(s,c)}let a=[...r.keys()].filter(l=>typeof l=="number").sort((l,s)=>l-s),o=r.has(ml)?[...a,ml]:a,i=[];for(let l of o){let s=r.get(l);if(!s||s.length===0)continue;let c=l===ml?"?":String(l);i.push({type:c,cards:fd(s,"cmc",c,t,n)})}return i}function Co(e,t="type",n="cmc",r="en"){return t==="color"?pb(e,n,r):t==="cmc"?gb(e,n,r):mb(e,n,r)}function pd(e){let t={comandante:[],comandanteParceiro:[],mainDeck:[],sideboard:[],maybeboard:[]};for(let n of e)t[n.zone].push(n);return t}var hb=new Set(ur);function yb(e){return typeof e=="string"&&hb.has(e)}function vb(e){let t=e.over?.id;return yb(t)?t:void 0}function Cg(e,t,n,r,a,o=!1){let i=e.active.id,l=vb(e);if(l)return{kind:"move",cardId:i,toZone:l};let s=e.over?.id;if(s===void 0)return{kind:"noop"};let c=t.find(d=>d.id===i),m=t.find(d=>d.id===s);if(!c||!m||c.id===m.id)return{kind:"noop"};if(c.zone!==m.zone){let d=bb(c,m,t,n,r,a,o);return{kind:"move",cardId:i,toZone:m.zone,...d&&{place:d}}}let u=on(c,n),g=on(m,n);if(u!==g)return{kind:"noop"};let h=t.filter(d=>d.zone===c.zone),x=Co(h,n,r,a).find(d=>d.type===u);if(!x)return{kind:"noop"};let v=x.cards.map(d=>d.id),S=v.indexOf(c.id),f=v.indexOf(m.id);return S===-1||f===-1?{kind:"noop"}:{kind:"reorder",groupingAxis:n,groupKey:u,orderedCardIds:dl(v,S,f)}}function _g(e,t,n,r=!1){if(!e||!t||e.id===t.id)return{kind:"none"};if(e.zone!==t.zone)return!Sg(t.zone)&&on(e,n)===on(t,n)?{kind:"move",toZone:t.zone,gap:{cardId:t.id,after:r}}:{kind:"move",toZone:t.zone};let a=on(t,n);return on(e,n)!==a?{kind:"blocked",zone:t.zone,groupKey:a}:{kind:"none"}}function Sg(e){return e==="comandante"||e==="comandanteParceiro"}function bb(e,t,n,r,a,o,i){if(Sg(t.zone))return;let l=on(t,r);if(on(e,r)!==l)return;let s=Co(n.filter(u=>u.zone===t.zone),r,a,o).find(u=>u.type===l);if(!s)return;let c=s.cards.map(u=>u.id),m=c.indexOf(t.id);if(m!==-1)return c.splice(m+(i?1:0),0,e.id),{groupingAxis:r,groupKey:l,orderedCardIds:c}}function _o(e,t,n){return!e||!t?!1:n?e.left+e.width/2>t.left+t.width/2:e.top+e.height/2>t.top+t.height/2}var xb=500,wb=new Set(["mainDeck","comandanteParceiro","sideboard"]);function gd(e){return wb.has(e.zone)&&!An(e.name)}function Ig(e,t=xb){let n=0,r=[];for(let o of e)if(gd(o)){if(o.pageLowestPrice===void 0){r.push(o);continue}n+=o.pageLowestPrice*o.quantity}let a=n>t;return{cap:t,total:n,isOverCap:a,overAmount:a?n-t:0,isComplete:r.length===0,cardsMissingPrice:r}}var kb=new Set(["comandante","comandanteParceiro","mainDeck","sideboard"]);function Dg(e){let t=0,n=[];for(let r of e)if(kb.has(r.zone)){if(r.pageLowestPrice===void 0){n.push(r);continue}t+=r.pageLowestPrice*r.quantity}return{total:t,isComplete:n.length===0,cardsMissingPrice:n}}var Cb=new Set(["mainDeck","comandanteParceiro"]);function _b(e){return Cb.has(e.zone)}function Lg(e,t=99){let n=0;for(let a of e)_b(a)&&(n+=a.quantity);let r=n>t;return{cap:t,total:n,isOverCap:r,overAmount:r?n-t:0}}var Sb=new Set(["comandante","comandanteParceiro","mainDeck"]);function Eg(e){let t=0;for(let n of e)Sb.has(n.zone)&&(t+=n.quantity);return t}var Pg={asOf:"2026-07-27",source:"https://www.duelcommander.org/banlist/",bannedAsCompanion:["Lutri, the Spellchaser"],bannedAsCommander:["Ajani, Nacatl Pariah // Ajani, Nacatl Avenger","Arahbo, Roar of the World","Derevi, Empyrial Tactician","Dihada, Binder of Wills","Edgar Markov","Edric, Spymaster of Trest","Eris, Roar of the Storm","Ezio Auditore da Firenze","Geist of Saint Traft","Hogaak, Arisen Necropolis","Inalla, Archmage Ritualist","Krark, the Thumbless","Lumra, Bellow of the Woods","Minsc & Boo, Timeless Heroes","Old Stickfingers","Oloro, Ageless Ascetic","Omnath, Locus of Creation","Prime Speaker Vannifar","Raffine, Scheming Seer","Rograkh, Son of Rohgahh","Shorikai, Genesis Engine","Spider-Man 2099","Tamiyo, Inquisitive Student","The Fantasticar","Urza, Lord High Artificer","Vial Smasher the Fierce","Yuriko, the Tiger's Shadow"],bannedInDeck:["Ancestral Recall","Ancient Tomb","Back to Basics","Balance","Bazaar of Baghdad","Black Lotus","Blood Moon","Capture of Jingzhou","Cavern of Souls","Channel","Chrome Mox","Comet, Stellar Pup","Dark Ritual","Deadly Rollick","Deflecting Swat","Dig Through Time","Emrakul, the Aeons Torn","Entomb","Fastbond","Field of the Dead","Fierce Guardianship","Flawless Maneuver","Food Chain","Force of Will","Gaea's Cradle","Genesis Storm","Gifts Ungiven","Grim Monolith","Hermit Druid","Humility","Imperial Seal","Invert Polarity","Jeweled Lotus","Karakas","Library of Alexandria","Lion's Eye Diamond","Lotus Petal","Maddening Hex","Mana Crypt","Mana Drain","Mana Vault","Mishra's Workshop","Mox Amber","Mox Diamond","Mox Emerald","Mox Jet","Mox Opal","Mox Pearl","Mox Ruby","Mox Sapphire","Mystical Tutor","Nadu, Winged Wisdom","Natural Order","Oath of Druids","Price of Progress","Protean Hulk","Ragavan, Nimble Pilferer","Rain of Filth","Reanimate","Scapeshift","Sensei's Divining Top","Serra's Sanctum","Sol Ring","Strip Mine","Temporal Manipulation","Thassa's Oracle","The One Ring","The Tabernacle at Pendrell Vale","Time Vault","Time Walk","Time Warp","Timetwister","Tinker","Tolarian Academy","Treasure Cruise","Underworld Breach","Uro, Titan of Nature's Wrath","Vampiric Tutor","Wasteland","White Plume Adventurer"],bannedForOffensiveContent:["Cleanse","Crusade","Imprison","Invoke Prejudice","Jihad","Pradesh Gypsies","Stone-Throwing Devils"]};var Db=new RegExp("[\u0300-\u036F]","g");function hd(e){let n=e.normalize("NFD").replace(Db,"").replace(/\s+/g," ").trim();return(n.split(/\s*\/\/\s*/)[0]??n).trim()}var ia=Pg;function yd(e){return new Set(e.map(t=>hd(t).toLowerCase()))}var Lb=yd(ia.bannedAsCompanion),Eb=yd(ia.bannedAsCommander),Pb=yd([...ia.bannedInDeck,...ia.bannedForOffensiveContent]),Ng=ia.asOf,Dw=ia.source;function zg(e){let t=hd(e).toLowerCase();return Lb.has(t)?"banned-as-companion":Pb.has(t)?"banned-in-deck":Eb.has(t)?"banned-as-commander":"unrestricted"}var Nb=new Set(["comandante","comandanteParceiro"]),zb=new Set(["legal","restricted"]);function Rb(e,t){let n=e.enrichment,r=n.legalities?.[t];return r===void 0?t==="commander"?!n.legalInCommander:!1:!zb.has(r)}function Mb(e,t){let n=new Set,r=!1;for(let a of e){if(a.enrichmentStatus==="pending"||a.enrichmentStatus==="unavailable"){r=!0;continue}a.enrichment&&Rb(a,t)&&n.add(a.id)}return{status:r?"unknown":"ok",illegalCardIds:n}}function Tb(e){let t=new Set;for(let n of e){let r=zg(n.name),a=Nb.has(n.zone);(r==="banned-in-deck"||r==="banned-as-companion"||r==="banned-as-commander"&&a)&&t.add(n.id)}return{status:"ok",illegalCardIds:t}}function Rg(e,t){switch(t.legality.kind){case"scryfall":return Mb(e,t.legality.key);case"duel500-banlist":return Tb(e);case"none":return{status:"unchecked",illegalCardIds:new Set}}}function Mg(e,t){return{...t.budgetCap!==void 0?{budget:Ig(e,t.budgetCap)}:{value:Dg(e)},...t.cardCountCap!==void 0?{cardCount:Lg(e,t.cardCountCap)}:{deckCards:Eg(e)},legality:Rg(e,t)}}var Zg=N(Y(),1);var $g=N(Y(),1);var So=N(Y(),1),Tw=(0,So.createContext)(!0);var Ab=new Set,Ub=(0,So.createContext)(Ab);function hl(e){return(0,So.useContext)(Ub).has(e)}function la(e){let t=e.pageImageUrl??e.enrichment?.imageUrl,n=!t&&(e.enrichmentStatus==="unavailable"||e.enrichmentStatus==="not-found");return{imageUrl:t,unresolved:n}}var Og=N(Y(),1),sa=N(M(),1),Vb="https://www.ligamagic.com.br/arquivos/img/mtg/symb";function fr({symbols:e,symbolGroups:t}){let n=t??(e?[e]:[]);return n.length===0?null:(0,sa.jsx)("span",{className:"lmde-mana-cost",children:n.map((r,a)=>(0,sa.jsxs)(Og.Fragment,{children:[a>0&&(0,sa.jsx)("span",{className:"lmde-mana-cost__divider",children:"//"}),r.map((o,i)=>(0,sa.jsx)("img",{className:"lmde-mana-cost__icon",src:`${Vb}/${encodeURIComponent(o)}.svg`,alt:o},`${o}-${i}`))]},a))})}var vd=N(Y(),1),bd=N(M(),1);function $b(e){return e===void 0?"\u2014":`R$${e.toFixed(2).replace(".",",")}`}function vl({card:e,name:t,overBudget:n,className:r,as:a="span",title:o,onPriceChange:i}){let[l,s]=(0,vd.useState)(!1),[c,m]=(0,vd.useState)(""),u=e.pageLowestPrice===void 0,g=`${r}${u?" lmde-card__price--unknown":""}${n?" lmde-card__price--over-budget":""}`;function h(){i&&(m(e.pageLowestPrice!==void 0?String(e.pageLowestPrice):""),s(!0))}function x(){let f=Number.parseFloat(c.replace(",","."));!Number.isNaN(f)&&f>=0&&i?.(e.id,f),s(!1)}function v(f){f.key==="Enter"?x():f.key==="Escape"&&s(!1)}return l?(0,bd.jsx)("input",{type:"number",min:0,step:"0.01",className:"lmde-price-input",value:c,autoFocus:!0,onClick:f=>f.stopPropagation(),onPointerDown:f=>f.stopPropagation(),onChange:f=>m(f.target.value),onBlur:x,onKeyDown:v,"aria-label":`editar pre\xE7o de ${t}`}):(0,bd.jsx)(a,{className:g,title:o,onClick:f=>{f.stopPropagation(),h()},onPointerDown:f=>f.stopPropagation(),children:$b(e.pageLowestPrice)})}var ca=N(Y(),1),xd=N(M(),1),bl=1,xl=99;function wl({card:e,name:t,onQuantityChange:n}){let[r,a]=(0,ca.useState)(String(e.quantity));(0,ca.useEffect)(()=>a(String(e.quantity)),[e.quantity]);let o=(0,ca.useRef)(!1);function i(){if(o.current){o.current=!1,a(String(e.quantity));return}let s=Number.parseInt(r,10);if(Number.isNaN(s)){a(String(e.quantity));return}let c=Math.min(xl,Math.max(bl,s));a(String(c)),c!==e.quantity&&n?.(e.id,c)}function l(s){s.stopPropagation()}return n?(0,xd.jsx)("input",{type:"text",inputMode:"numeric",className:"lmde-qty",value:r,size:2,maxLength:2,title:`Quantidade entre ${bl} e ${xl}`,"aria-label":`quantidade de ${t}`,onPointerDown:l,onClick:l,onChange:s=>a(s.target.value.replace(/\D/g,"")),onBlur:i,onKeyDown:s=>{s.stopPropagation(),s.key==="Enter"?s.currentTarget.blur():s.key==="Escape"&&(o.current=!0,s.currentTarget.blur())}}):(0,xd.jsx)("span",{className:"lmde-qty lmde-qty--static","aria-label":`quantidade de ${t}`,children:e.quantity})}var Et=N(Y(),1);function jg(e){return`https://www.ligamagic.com.br/?view=cards/card&card=${encodeURIComponent(e.name).replace(/%20/g,"+")}`}function Fg(e){return`https://scryfall.com/search?q=${encodeURIComponent(`!"${e.name}"`)}`}function Wb(e){navigator.clipboard?.writeText(e)}function Hb(e){window.open(e,"_blank","noopener,noreferrer")}function Bg(e,t){let{nameLanguage:n="en",onMove:r,onRemove:a,onQuantityChange:o,copyText:i=Wb,openPage:l=Hb}=t,s=Ve(e,n);return{quantity:o!==void 0&&!aa(e.zone)?[{label:"Aumentar quantidade",run:()=>o(e.id,e.quantity+1),disabled:e.quantity>=xl},{label:"Diminuir quantidade",run:()=>o(e.id,e.quantity-1),disabled:e.quantity<=bl}]:[],move:ur.filter(m=>m!==e.zone).map(m=>({label:`Mover para ${$e[m]}`,run:()=>r(e.id,m)})),links:[{label:"Copiar nome",run:()=>i(s)},{label:"Ver na LigaMagic",run:()=>l(jg(e))},{label:"Ver no Scryfall",run:()=>l(Fg(e))}],remove:[{label:"Excluir",run:()=>a(e.id),danger:!0}]}}var Bt=N(M(),1),kl=8;function Cl({name:e,className:t,onOpen:n}){return(0,Bt.jsx)("button",{type:"button",className:t,"aria-label":`A\xE7\xF5es para ${e}`,"aria-haspopup":"menu",title:"A\xE7\xF5es da carta",onPointerDown:r=>r.stopPropagation(),onClick:r=>{r.stopPropagation();let a=r.currentTarget.getBoundingClientRect();n(a.left,a.bottom+4)},children:"\u22EE"})}var Zb="button, input, select, textarea, a, label";function _l(e){let t=e.target;if(!(t instanceof Element))return!1;let n=t.closest(Zb);return n===null||!e.currentTarget.contains(n)}function Sl(e){if(e.clientX!==0||e.clientY!==0)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+16,y:t.top+t.height/2}}function qg({card:e,x:t,y:n,nameLanguage:r="en",onMove:a,onRemove:o,onQuantityChange:i,copyText:l,openPage:s,onClose:c}){let m=(0,Et.useRef)(null),[u,g]=(0,Et.useState)({left:t,top:n});(0,Et.useLayoutEffect)(()=>{let d=m.current;if(!d)return;let p=d.getBoundingClientRect(),y=window.innerWidth-p.width-kl,C=window.innerHeight-p.height-kl;g({left:Math.max(kl,Math.min(t,y)),top:Math.max(kl,Math.min(n,C))})},[t,n]),(0,Et.useEffect)(()=>{m.current?.querySelector("[role='menuitem']:not(:disabled)")?.focus()},[]),(0,Et.useEffect)(()=>{function d(p){let y=m.current;y&&p.composedPath().includes(y)||c()}return window.addEventListener("pointerdown",d,!0),window.addEventListener("scroll",c,!0),window.addEventListener("resize",c),window.addEventListener("blur",c),()=>{window.removeEventListener("pointerdown",d,!0),window.removeEventListener("scroll",c,!0),window.removeEventListener("resize",c),window.removeEventListener("blur",c)}},[c]);function h(d){let p=Array.from(m.current?.querySelectorAll("[role='menuitem']:not(:disabled)")??[]),y=p.indexOf(d.target);d.key==="Escape"||d.key==="Tab"?(d.preventDefault(),c()):d.key==="ArrowDown"?(d.preventDefault(),p[(y+1)%p.length]?.focus()):d.key==="ArrowUp"?(d.preventDefault(),p[(y-1+p.length)%p.length]?.focus()):d.key==="Home"?(d.preventDefault(),p[0]?.focus()):d.key==="End"&&(d.preventDefault(),p[p.length-1]?.focus())}let x=Ve(e,r),v=Bg(e,{nameLanguage:r,onMove:a,onRemove:o,onQuantityChange:i,copyText:l,openPage:s}),S=[v.quantity,v.move,v.links,v.remove].filter(d=>d.length>0);function f(d){d.run(),c()}return(0,Bt.jsxs)("div",{ref:m,className:"lmde-context-menu",role:"menu","aria-label":`A\xE7\xF5es para ${x}`,style:{left:u.left,top:u.top},onKeyDown:h,onContextMenu:d=>d.preventDefault(),children:[(0,Bt.jsx)("div",{className:"lmde-context-menu__title","aria-hidden":"true",children:x}),S.map((d,p)=>(0,Bt.jsxs)(Et.Fragment,{children:[p>0&&(0,Bt.jsx)(Kb,{}),d.map(y=>(0,Bt.jsx)(Qb,{danger:y.danger,disabled:y.disabled,onClick:()=>f(y),children:y.label},y.label))]},p))]})}function Qb({children:e,onClick:t,disabled:n,danger:r}){return(0,Bt.jsx)("button",{type:"button",role:"menuitem",className:`lmde-context-menu__item${r?" lmde-context-menu__item--danger":""}`,disabled:n,onClick:t,children:e})}function Kb(){return(0,Bt.jsx)("div",{className:"lmde-context-menu__separator",role:"separator"})}var le=N(M(),1),Gg="O LigaMagic n\xE3o reconheceu esta linha";function Vg({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:a,onRemove:o,onPriceChange:i,onOpenMenu:l}){let s=Ve(e,r),c=An(e.name),m=hl(e.id);return(0,le.jsxs)(le.Fragment,{children:[(0,le.jsx)(wl,{card:e,name:s,onQuantityChange:aa(e.zone)?void 0:a}),t&&(0,le.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),m&&(0,le.jsx)("span",{className:"lmde-card__flag",role:"img",title:Gg,"aria-label":Gg,children:"!"}),(0,le.jsx)("span",{className:"lmde-card__name",title:s,children:s}),e.enrichment?.faceManaCosts?(0,le.jsx)(fr,{symbolGroups:e.enrichment.faceManaCosts}):(0,le.jsx)(fr,{symbols:e.pageManaCostSymbols??e.enrichment?.manaCost}),!c&&(0,le.jsx)(vl,{card:e,name:s,overBudget:n,className:"lmde-card__price",title:n?"Conta para o deck estar acima do limite de or\xE7amento":void 0,onPriceChange:i}),l&&(0,le.jsx)(Cl,{name:s,className:"lmde-card__menu",onOpen:l})]})}function Yb({card:e,x:t,y:n,nameLanguage:r="en"}){let{imageUrl:a,unresolved:o}=la(e),i=Ve(e,r);return(0,le.jsx)("div",{className:"lmde-hover-preview",style:{left:t,top:n},children:a?(0,le.jsx)("img",{src:a,alt:i,className:"lmde-tile__img"}):(0,le.jsx)("div",{className:`lmde-tile__placeholder${o?" lmde-tile__placeholder--unresolved":""}`,children:i})})}function Il({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:a,onRemove:o,onPriceChange:i,className:l,onContextMenu:s,onTap:c,onHover:m,dragOverlay:u}){let[g,h]=(0,$g.useState)(null);if(u)return(0,le.jsx)("div",{className:`lmde-card${l?` ${l}`:""}`,children:(0,le.jsx)(Vg,{card:e,illegal:t,overBudget:n,nameLanguage:r})});let{attributes:x,listeners:v,setNodeRef:S,isDragging:f,transform:d,transition:p}=ul({id:e.id,data:{card:e}}),y={transform:nt.Transform.toString(d),transition:p};return(0,le.jsxs)("div",{ref:S,className:`lmde-card${f?" lmde-card--dragging":""}${l?` ${l}`:""}`,style:y,...v,...x,onClick:c?C=>_l(C)&&c(e):void 0,onContextMenu:s?C=>{C.preventDefault();let{x:_,y:k}=Sl(C);s(e,_,k)}:void 0,onPointerEnter:C=>m?m(e):h({x:C.clientX,y:C.clientY}),onPointerMove:m?void 0:C=>h({x:C.clientX,y:C.clientY}),onPointerLeave:m?void 0:()=>h(null),children:[(0,le.jsx)(Vg,{card:e,illegal:t,overBudget:n,nameLanguage:r,onQuantityChange:a,onRemove:o,onPriceChange:i,onOpenMenu:s?(C,_)=>s(e,C,_):void 0}),g&&!f&&(0,le.jsx)(Yb,{card:e,x:g.x,y:g.y,nameLanguage:r})]})}var ce=N(M(),1),Wg="O LigaMagic n\xE3o reconheceu esta linha";function Hg({card:e,variant:t,illegal:n,overBudget:r,nameLanguage:a="en",onQuantityChange:o,onRemove:i,onPriceChange:l,onOpenMenu:s}){let{imageUrl:c,unresolved:m}=la(e),u=Ve(e,a),g=An(e.name),h=hl(e.id);return(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsxs)("div",{className:"lmde-tile__art",children:[c?(0,ce.jsx)("img",{src:c,alt:u,className:"lmde-tile__img"}):(0,ce.jsx)("div",{className:`lmde-tile__placeholder${m?" lmde-tile__placeholder--unresolved":""}`,children:u}),t==="compact"&&e.quantity>1&&(0,ce.jsxs)("span",{className:"lmde-tile__qty-badge","aria-label":`${e.quantity} c\xF3pias`,children:[e.quantity,"x"]}),n&&(0,ce.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),h&&(0,ce.jsx)("span",{className:"lmde-card__flag",role:"img",title:Wg,"aria-label":Wg,children:"!"}),s&&(0,ce.jsx)(Cl,{name:u,className:"lmde-tile__menu",onOpen:s})]}),t==="stack"&&(0,ce.jsx)("span",{className:`lmde-tile__qty-badge lmde-tile__qty-badge--side${e.quantity===1?" lmde-tile__qty-badge--single":""}`,"aria-label":`${e.quantity} ${e.quantity===1?"c\xF3pia":"c\xF3pias"}`,children:e.quantity}),t==="full"&&(0,ce.jsxs)("div",{className:"lmde-tile__footer",children:[(0,ce.jsx)(wl,{card:e,name:u,onQuantityChange:aa(e.zone)?void 0:o}),!g&&(0,ce.jsx)(vl,{card:e,name:u,overBudget:r,className:"lmde-tile__price",as:"div",onPriceChange:l})]})]})}function Dl({card:e,variant:t="full",illegal:n,overBudget:r,nameLanguage:a="en",onQuantityChange:o,onRemove:i,onPriceChange:l,className:s,onContextMenu:c,onTap:m,dragOverlay:u,onHover:g,pinned:h,onPin:x}){let v=`${t!=="full"?` lmde-tile--${t}`:""}${n&&t!=="full"?" lmde-tile--illegal":""}`;if(u)return(0,ce.jsx)("div",{className:`lmde-tile${v}${s?` ${s}`:""}`,children:(0,ce.jsx)(Hg,{card:e,variant:t,illegal:n,overBudget:r,nameLanguage:a})});let{attributes:S,listeners:f,setNodeRef:d,isDragging:p,transform:y,transition:C}=ul({id:e.id,data:{card:e}}),_={transform:nt.Transform.toString(y),transition:C};return(0,ce.jsx)("div",{ref:d,className:`lmde-tile${v}${h?" lmde-tile--pinned":""}${p?" lmde-tile--dragging":""}${s?` ${s}`:""}`,style:_,onPointerEnter:g?()=>g(e):void 0,...f,...S,onClick:m||x?k=>{_l(k)&&(m?.(e),x?.(e))}:void 0,onContextMenu:c?k=>{k.preventDefault();let{x:b,y:L}=Sl(k);c(e,b,L)}:void 0,children:(0,ce.jsx)(Hg,{card:e,variant:t,illegal:n,overBudget:r,nameLanguage:a,onQuantityChange:o,onRemove:i,onPriceChange:l,onOpenMenu:c?(k,b)=>c(e,k,b):void 0})})}var A=N(M(),1);function Xb(e,t){return e==="type"?fl[t]??t:e==="color"?pl[t]??t:t}function Jb({collapsed:e}){return(0,A.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 10 10","aria-hidden":"true",className:`lmde-zone__chevron-icon${e?" lmde-zone__chevron-icon--collapsed":""}`,children:(0,A.jsx)("path",{d:"M1 3 L5 7 L9 3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}function wd(e){return e==="visual"||e==="compact"}function kd(e){return e==="stacks"?"stack":e==="compact"?"compact":"full"}var ex=()=>null,tx={list:fg,visual:ko,stacks:ex,compact:ko},nx={list:"lmde-group__cards",visual:"lmde-tile-grid",stacks:"lmde-stack",compact:"lmde-tile-grid lmde-tile-grid--compact"},rx={list:"lmde-zone__dropzone--columns",visual:"lmde-zone__dropzone--visual",stacks:"lmde-zone__dropzone--stacks",compact:"lmde-zone__dropzone--visual"},$e={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro",mainDeck:"Main Deck",sideboard:"Sideboard",maybeboard:"Maybeboard"};function Qg({label:e,cards:t,blocked:n,gap:r,...a}){let o=a.viewMode!=="list",i=a.viewMode==="stacks";return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)("div",{className:"lmde-group__label",children:[e,(0,A.jsxs)("span",{className:"lmde-group__count",children:["(",t.reduce((l,s)=>l+s.quantity,0),")"]}),n&&(0,A.jsx)("span",{className:"lmde-group__hint",role:"status",children:"n\xE3o muda de grupo"})]}),(0,A.jsx)(hg,{items:t.map(l=>l.id),strategy:tx[a.viewMode],children:(0,A.jsx)("div",{className:nx[a.viewMode],children:t.map(l=>{let s={card:l,illegal:a.illegalCardIds?.has(l.id),overBudget:!!a.isDeckOverBudget&&gd(l),nameLanguage:a.nameLanguage,onQuantityChange:a.onQuantityChange,onRemove:a.onRemoveCard,onPriceChange:a.onPriceChange,onContextMenu:a.onCardContextMenu,onTap:a.onCardTap,onHover:a.onCardHover},c=r?.cardId===l.id?`lmde-insert-mark lmde-insert-mark--${r.after?"after":"before"}`:void 0;return o?(0,A.jsx)(Dl,{...s,variant:kd(a.viewMode),pinned:i&&a.pinnedCardId===l.id,onPin:i?a.onCardPin:void 0,className:c},l.id):(0,A.jsx)(Il,{...s,className:c},l.id)})})})]})}function ax({group:e,feedback:t,...n}){let{setNodeRef:r,isOver:a}=wo({id:e.zone}),o=a||t.kind==="move"&&t.toZone===e.zone;return(0,A.jsxs)("div",{ref:r,className:`lmde-group lmde-group--lead${o?" lmde-group--active":""}`,"data-zone":e.zone,children:[(0,A.jsx)(Qg,{...n,label:$e[e.zone],cards:e.cards}),e.cards.length===0&&(0,A.jsxs)("p",{className:"lmde-group__empty",children:['Arraste uma carta para c\xE1 ou use "Mover para ',$e[e.zone],'".']}),e.error&&(0,A.jsx)("div",{className:"lmde-zone__error",children:e.error})]})}function Kg({zone:e,cards:t,error:n,illegalCardIds:r,isDeckOverBudget:a,viewMode:o="list",groupingAxis:i="type",sortAxis:l="cmc",nameLanguage:s="en",sortNameLanguage:c="en",onQuantityChange:m,onRemoveCard:u,onPriceChange:g,onCardContextMenu:h,onCardTap:x,onCardHover:v,pinnedCardId:S,onCardPin:f,leadGroups:d=[],collapsed:p=!1,onToggleCollapse:y}){let{setNodeRef:C,isOver:_}=wo({id:e}),{active:k,over:b}=dr(),L=wd(o),[,D]=(0,Zg.useState)(!1),P=W=>D(_o(W.active.rect.current.translated,W.over?.rect,L));cd({onDragMove:P,onDragOver:P});let z=_g(k?.data.current?.card,b?.data.current?.card,i,_o(k?.rect?.current?.translated,b?.rect,L)),F=z.kind==="move"&&z.toZone===e?z.gap:void 0,Se=_||z.kind==="move"&&z.toZone===e,Ue=Co(t,i,l,c),vt=t.reduce((W,We)=>W+We.quantity,0),pe={illegalCardIds:r,isDeckOverBudget:a,viewMode:o,nameLanguage:s,onQuantityChange:m,onRemoveCard:u,onPriceChange:g,onCardContextMenu:h,onCardTap:x,onCardHover:v,pinnedCardId:S,onCardPin:f},bt=d.filter(W=>W.cards.length>0||W.showWhenEmpty),Oe=(0,A.jsxs)("span",{className:"lmde-zone__title",children:[$e[e],(0,A.jsxs)("span",{className:"lmde-zone__count",children:["(",vt,")"]})]});return(0,A.jsxs)("section",{ref:p?C:void 0,className:`lmde-zone${p?" lmde-zone--collapsed":""}${p&&Se?" lmde-zone--drop-active":""}`,"data-zone":e,children:[y?(0,A.jsxs)("button",{type:"button",className:"lmde-zone__header lmde-zone__header--toggle","aria-expanded":!p,"aria-label":p?`expandir ${$e[e]}`:`recolher ${$e[e]}`,title:p?`Expandir ${$e[e]}`:`Recolher ${$e[e]}`,onClick:y,children:[Oe,(0,A.jsx)("span",{className:"lmde-zone__toggle","aria-hidden":"true",children:(0,A.jsx)("span",{className:"lmde-zone__chevron",children:(0,A.jsx)(Jb,{collapsed:p})})})]}):(0,A.jsx)("div",{className:"lmde-zone__header",children:Oe}),n&&(0,A.jsx)("div",{className:"lmde-zone__error",children:n}),!p&&(0,A.jsxs)("div",{ref:C,className:`lmde-zone__dropzone${Se?" lmde-zone__dropzone--active":""} ${rx[o]}`,children:[Ue.length===0&&bt.length===0&&(0,A.jsxs)("p",{className:"lmde-zone__empty",children:["Nenhuma carta nesta zona.",(0,A.jsx)("span",{className:"lmde-zone__empty-hint",children:"Arraste cartas para c\xE1 ou adicione pela busca."})]}),bt.map(W=>(0,A.jsx)(ax,{group:W,feedback:z,...pe},W.zone)),Ue.map(W=>{let We=z.kind==="blocked"&&z.zone===e&&z.groupKey===W.type;return(0,A.jsx)("div",{className:`lmde-group${We?" lmde-group--blocked":""}`,children:(0,A.jsx)(Qg,{...pe,label:Xb(i,W.type),cards:W.cards,blocked:We,gap:F&&W.cards.some(ge=>ge.id===F.cardId)?F:void 0})},W.type)})]})]})}var Do=N(Y(),1);var Io=7,da={name:"",colors:[],cmc:[],types:[],priceMin:"",priceMax:""};function Ll(e){let t=e.replace(/R\$/i,"").trim().replace(",",".");if(!t)return;let n=Number(t);return Number.isFinite(n)&&n>=0?n:void 0}function ox(e,t){let n=t.trim().toLowerCase();return n?e.name.toLowerCase().includes(n)||(e.pageNamePt?.toLowerCase().includes(n)??!1):!0}function Cd(e){return[e.name.trim()!=="",e.colors.length>0,e.cmc.length>0,e.types.length>0,Ll(e.priceMin)!==void 0||Ll(e.priceMax)!==void 0].filter(Boolean).length}function Yg(e){return Cd(e)>0}function ix(e,t){if(t.length===0)return!0;let n=e.enrichment?.colorIdentity;return n?n.length===0?t.includes("C"):n.some(r=>t.includes(r)):!1}function lx(e,t){if(t.length===0)return!0;let n=e.enrichment?.cmc;if(n===void 0)return!1;let r=Math.min(Math.floor(n),Io);return t.includes(r)}function sx(e,t){if(t.length===0)return!0;let n=e.enrichment?.typeLine;return n?t.some(r=>r==="Other"?mr(n)==="Other":n.includes(r)):!1}function cx(e,t,n){let r=Ll(t),a=Ll(n);if(r===void 0&&a===void 0)return!0;let o=e.pageLowestPrice;return o===void 0?!1:(r===void 0||o>=r)&&(a===void 0||o<=a)}function Xg(e,t){return ox(e,t.name)&&ix(e,t.colors)&&lx(e,t.cmc)&&sx(e,t.types)&&cx(e,t.priceMin,t.priceMax)}var ua=N(M(),1);function Jg({card:e,nameLanguage:t="en"}){if(!e)return(0,ua.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta",children:(0,ua.jsx)("div",{className:"lmde-preview__placeholder",children:"Passe o mouse sobre uma carta para v\xEA-la aqui."})});let{imageUrl:n,unresolved:r}=la(e),a=Ve(e,t);return(0,ua.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta","data-card-id":e.id,children:n?(0,ua.jsx)("img",{src:n,alt:a,className:"lmde-preview__img"}):(0,ua.jsx)("div",{className:`lmde-preview__placeholder${r?" lmde-preview__placeholder--unresolved":""}`,children:a})})}var dx={Colorless:"var(--lmde-mana-c)",White:"var(--lmde-mana-w)",Blue:"var(--lmde-mana-u)",Black:"var(--lmde-mana-b)",Red:"var(--lmde-mana-r)",Green:"var(--lmde-mana-g)",Multicolor:"var(--lmde-mana-gold)"},ux="var(--lmde-line)";function eh(e){return dx[e]??ux}function _d(e){return e.filter(t=>t.zone==="mainDeck")}function th(e){let t=new Map;for(let n of _d(e)){let r=n.enrichment?.cmc;r!==void 0&&mr(n.enrichment?.typeLine)!=="Land"&&t.set(r,(t.get(r)??0)+n.quantity)}return[...t.entries()].sort(([n],[r])=>n-r).map(([n,r])=>({label:String(n),count:r}))}var El="Land",mx="Terrenos";function nh(e){let t=new Map;for(let r of _d(e)){if(!r.enrichment)continue;let a=mr(r.enrichment.typeLine)==="Land"?El:gl(r.enrichment.colorIdentity);t.set(a,(t.get(a)??0)+r.quantity)}return["Colorless","White","Blue","Black","Red","Green","Multicolor",El].filter(r=>t.has(r)).map(r=>({label:r===El?mx:pl[r]??r,count:t.get(r),color:r===El?"var(--lmde-mana-land)":eh(r)}))}function rh(e){let t=new Map;for(let n of _d(e)){if(!n.enrichment)continue;let r=mr(n.enrichment.typeLine);t.set(r,(t.get(r)??0)+n.quantity)}return oa.filter(n=>t.has(n)).map(n=>({label:xg[n],count:t.get(n)}))}var Pt=N(M(),1);function Pl({title:e,buckets:t}){let n=Math.max(1,...t.map(r=>r.count));return(0,Pt.jsxs)("div",{className:"lmde-chart",children:[(0,Pt.jsx)("div",{className:"lmde-chart__title",children:e}),t.length===0?(0,Pt.jsx)("p",{className:"lmde-chart__empty",children:"Ainda sem cartas no Main Deck"}):(0,Pt.jsx)("div",{className:"lmde-chart__rows",role:"table","aria-label":e,children:t.map(r=>(0,Pt.jsxs)("div",{className:"lmde-chart__row",role:"row",children:[(0,Pt.jsx)("span",{className:"lmde-chart__label",role:"cell",children:r.label}),(0,Pt.jsx)("div",{className:"lmde-chart__track",role:"cell",children:(0,Pt.jsx)("div",{className:"lmde-chart__bar",style:{width:`${r.count/n*100}%`,backgroundColor:r.color}})}),(0,Pt.jsx)("span",{className:"lmde-chart__count",role:"cell",children:r.count})]},r.label))})]})}var ma=N(M(),1);function ah({cards:e}){return(0,ma.jsxs)("section",{className:"lmde-charts","aria-label":"Gr\xE1ficos do Main Deck",children:[(0,ma.jsx)(Pl,{title:"Curva de Mana",buckets:th(e)}),(0,ma.jsx)(Pl,{title:"Cor",buckets:nh(e)}),(0,ma.jsx)(Pl,{title:"Tipo",buckets:rh(e)})]})}var Un=N(M(),1);function oh({cards:e,zoneError:t,illegalCardIds:n,isDeckOverBudget:r,viewMode:a,groupingAxis:o,sortAxis:i,sortNameLanguage:l,nameLanguage:s,filter:c=da,collapsedZones:m,onToggleCollapse:u,hasCommander:g=!1,onQuantityChange:h,onRemoveCard:x,onPriceChange:v,onCardContextMenu:S,onCardTap:f}){let[d,p]=(0,Do.useState)(),[y,C]=(0,Do.useState)();(0,Do.useEffect)(()=>{if(y===void 0)return;let P=F=>{F.composedPath().some(Ue=>Ue instanceof Element&&(Ue.classList.contains("lmde-tile--pinned")||Ue.getAttribute("role")==="menu"))||C(void 0)},z=F=>{F.key==="Escape"&&C(void 0)};return document.addEventListener("pointerdown",P,!0),document.addEventListener("keydown",z),()=>{document.removeEventListener("pointerdown",P,!0),document.removeEventListener("keydown",z)}},[y]);let _=pd(e),k=pd(e.filter(P=>Xg(P,c))),b=e.find(P=>P.id===d)??_.comandante[0]??_.comandanteParceiro[0]??_.mainDeck[0],L=P=>t?.zone===P?t.message:void 0;function D(P,z){return(0,Un.jsx)(Kg,{zone:P,cards:k[P],error:L(P),illegalCardIds:n,isDeckOverBudget:r,viewMode:a,groupingAxis:o,sortAxis:i,sortNameLanguage:l,nameLanguage:s,onQuantityChange:h,onRemoveCard:x,onPriceChange:v,onCardContextMenu:S,onCardTap:f,onCardHover:F=>p(F.id),pinnedCardId:a==="stacks"?y:void 0,onCardPin:F=>{C(F.id),p(F.id)},collapsed:m.has(P),onToggleCollapse:()=>u(P),...z})}return(0,Un.jsxs)("div",{className:"lmde-tab__main-row",children:[(0,Un.jsxs)("aside",{className:"lmde-tab__side",children:[(0,Un.jsx)(Jg,{card:b,nameLanguage:s}),(0,Un.jsx)(ah,{cards:e})]}),(0,Un.jsxs)("div",{className:"lmde-tab__deck-list",children:[D("mainDeck",{leadGroups:[{zone:"comandante",cards:k.comandante,error:L("comandante"),showWhenEmpty:g&&!Yg(c)},{zone:"comandanteParceiro",cards:k.comandanteParceiro,error:L("comandanteParceiro")}]}),D("sideboard",{}),D("maybeboard",{})]})]})}var qt=N(Y(),1);var U=N(M(),1),fx=[{color:"W",label:"Branco"},{color:"U",label:"Azul"},{color:"B",label:"Preto"},{color:"R",label:"Vermelho"},{color:"G",label:"Verde"},{color:"C",label:"Incolor"}],px=Array.from({length:Io+1},(e,t)=>t);function gx(){return(0,U.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:(0,U.jsx)("path",{d:"M1 2h12L8.5 7.5V12l-3 1.2V7.5z",fill:"currentColor"})})}function Sd(e,t){return e.includes(t)?e.filter(n=>n!==t):[...e,t]}function ih({filter:e,onFilterChange:t}){let[n,r]=(0,qt.useState)(!1),a=(0,qt.useRef)(null),o=(0,qt.useRef)(null),i=(0,qt.useRef)(null),l=(0,qt.useId)(),s=Cd(e),c=u=>t({...e,...u});(0,qt.useEffect)(()=>{if(!n)return;i.current?.focus();function u(g){let h=a.current;h&&g.composedPath().includes(h)||r(!1)}return window.addEventListener("pointerdown",u,!0),()=>window.removeEventListener("pointerdown",u,!0)},[n]);function m(u){u.key==="Escape"&&(u.preventDefault(),r(!1),o.current?.focus())}return(0,U.jsxs)("div",{className:"lmde-filter",ref:a,onKeyDown:n?m:void 0,children:[(0,U.jsxs)("button",{ref:o,type:"button",className:`lmde-filter__button${s>0?" lmde-filter__button--active":""}`,"aria-expanded":n,"aria-controls":n?l:void 0,"aria-label":s>0?`Filtros (${s} em uso)`:"Filtros",onClick:()=>r(u=>!u),children:[(0,U.jsx)(gx,{}),"Filtros",s>0&&(0,U.jsx)("span",{className:"lmde-filter__count","aria-hidden":"true",children:s})]}),n&&(0,U.jsxs)("div",{className:"lmde-filter__panel",id:l,role:"dialog","aria-label":"Filtrar cartas do deck",children:[(0,U.jsxs)("label",{className:"lmde-filter__section",children:[(0,U.jsx)("span",{className:"lmde-filter__heading",children:"Nome"}),(0,U.jsx)("input",{ref:i,type:"search",className:"lmde-filter__text",placeholder:"Parte do nome, em ingl\xEAs ou portugu\xEAs","aria-label":"Filtrar cartas do deck por nome",value:e.name,onChange:u=>c({name:u.target.value})})]}),(0,U.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,U.jsx)("legend",{className:"lmde-filter__heading",children:"Cor"}),(0,U.jsx)("div",{className:"lmde-filter__chips",children:fx.map(({color:u,label:g})=>(0,U.jsx)("button",{type:"button",className:"lmde-filter__chip lmde-filter__chip--mana","aria-pressed":e.colors.includes(u),"aria-label":g,title:g,onClick:()=>c({colors:Sd(e.colors,u)}),children:(0,U.jsx)(fr,{symbols:[u]})},u))})]}),(0,U.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,U.jsx)("legend",{className:"lmde-filter__heading",children:"Custo de mana"}),(0,U.jsx)("div",{className:"lmde-filter__chips",children:px.map(u=>(0,U.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.cmc.includes(u),"aria-label":u===Io?`Custo ${u} ou mais`:`Custo ${u}`,onClick:()=>c({cmc:Sd(e.cmc,u)}),children:u===Io?`${u}+`:u},u))})]}),(0,U.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,U.jsx)("legend",{className:"lmde-filter__heading",children:"Tipo"}),(0,U.jsx)("div",{className:"lmde-filter__chips",children:oa.map(u=>(0,U.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.types.includes(u),onClick:()=>c({types:Sd(e.types,u)}),children:fl[u]},u))})]}),(0,U.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,U.jsx)("legend",{className:"lmde-filter__heading",children:"Valor (R$)"}),(0,U.jsxs)("div",{className:"lmde-filter__range",children:[(0,U.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xEDn.","aria-label":"Valor m\xEDnimo, em reais",value:e.priceMin,onChange:u=>c({priceMin:u.target.value})}),(0,U.jsx)("span",{"aria-hidden":"true",children:"at\xE9"}),(0,U.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xE1x.","aria-label":"Valor m\xE1ximo, em reais",value:e.priceMax,onChange:u=>c({priceMax:u.target.value})})]})]}),(0,U.jsx)("div",{className:"lmde-filter__footer",children:(0,U.jsx)("button",{type:"button",className:"lmde-filter__clear",disabled:s===0,onClick:()=>t(da),children:"Limpar filtros"})})]})]})}var be=N(M(),1),hx={type:"Tipo",color:"Cor",cmc:"Custo de Mana"},yx={cmc:"Custo de Mana",name:"Nome",color:"Cor",price:"Valor (R$)"},vx={list:"Texto",stacks:"Pilhas",visual:"Grade",compact:"Grade Compacta"};function lh(e){return(0,be.jsxs)("div",{className:"lmde-toolbar",children:[(0,be.jsx)(ih,{filter:e.filter,onFilterChange:e.onFilterChange}),(0,be.jsxs)("label",{className:"lmde-tab__grouping",children:[(0,be.jsx)("span",{className:"lmde-tab__grouping-text",children:"Visualiza\xE7\xE3o"}),(0,be.jsx)("select",{value:e.viewMode,onChange:t=>e.onViewModeChange(t.target.value),children:Object.entries(vx).map(([t,n])=>(0,be.jsx)("option",{value:t,children:n},t))})]}),(0,be.jsxs)("label",{className:"lmde-tab__grouping",children:[(0,be.jsx)("span",{className:"lmde-tab__grouping-text",children:"Agrupar por"}),(0,be.jsx)("select",{value:e.groupingAxis,onChange:t=>e.onGroupingAxisChange(t.target.value),children:Object.entries(hx).map(([t,n])=>(0,be.jsx)("option",{value:t,children:n},t))})]}),(0,be.jsxs)("label",{className:"lmde-tab__grouping",children:[(0,be.jsx)("span",{className:"lmde-tab__grouping-text",children:"Ordenar por"}),(0,be.jsx)("select",{value:e.sortAxis,onChange:t=>e.onSortAxisChange(t.target.value),children:Object.entries(yx).map(([t,n])=>(0,be.jsx)("option",{value:t,children:n},t))})]}),e.showResync&&(0,be.jsx)("button",{type:"button",className:"lmde-tab__resync-sort",title:"Redefine a ordena\xE7\xE3o para o eixo ativo, descartando a ordem manual","aria-label":"Redefinir ordena\xE7\xE3o para o eixo ativo",onClick:e.onResync,children:"\u21BB"}),e.search&&(0,be.jsx)("div",{className:"lmde-toolbar__end",children:e.search})]})}var at=N(M(),1);function sh(){return(0,at.jsxs)("span",{className:"lmde-legality__as-of",children:["Lista de banidos do Duel atualizada em ",Ng]})}function ch({legality:e,format:t}){let n=t.legality.kind==="duel500-banlist";if(e.status==="unchecked")return(0,at.jsxs)("div",{className:"lmde-legality lmde-legality--unchecked",children:[(0,at.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),"Legalidade n\xE3o verificada neste formato"]});if(e.status==="unknown")return(0,at.jsxs)("div",{className:"lmde-legality lmde-legality--unknown",children:[(0,at.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),"N\xE3o foi poss\xEDvel verificar a legalidade \u2014 o Scryfall est\xE1 inacess\xEDvel"]});let r=e.illegalCardIds.size;return r===0?(0,at.jsxs)("div",{className:"lmde-legality",children:[(0,at.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),"Nenhuma carta ilegal",n&&(0,at.jsx)(sh,{})]}):(0,at.jsxs)("div",{className:"lmde-legality lmde-legality--illegal",children:[(0,at.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),r," ",r===1?"carta ilegal":"cartas ilegais",n&&(0,at.jsx)(sh,{})]})}var mh=N(Y(),1),ln=N(M(),1);function On(e){return`R$${e.toFixed(2).replace(".",",")}`}function bx(e,t){return`${Math.round(e/t*100)}%`}function dh(e){if(e!==0)return`${e} ${e===1?"carta sem pre\xE7o":"cartas sem pre\xE7o"}`}function uh({amount:e,state:t,details:n,label:r,className:a}){let o=(0,mh.useId)(),i=n.filter(l=>!!l);return(0,ln.jsxs)("div",{className:`lmde-total lmde-total--${t} ${a}`,tabIndex:0,"aria-label":r,"aria-describedby":o,children:[(0,ln.jsx)("span",{className:"lmde-total__amount",children:e}),(0,ln.jsx)("span",{className:"lmde-total__tip",role:"tooltip",id:o,children:i.map(l=>(0,ln.jsx)("span",{className:"lmde-total__tip-line",children:l},l))})]})}function fh({budget:e,value:t}){return(0,ln.jsxs)("div",{className:"lmde-totals",children:[e&&(0,ln.jsx)(uh,{className:"lmde-total--value",amount:On(e.total),state:e.isOverCap?"over":"ok",label:`Valor total: ${On(e.total)} de ${On(e.cap)}`,details:[`${bx(e.total,e.cap)} do limite de ${On(e.cap)}`,e.isOverCap?`${On(e.overAmount)} acima do limite`:`${On(e.cap-e.total)} restantes`,dh(e.cardsMissingPrice.length)]}),t&&(0,ln.jsx)(uh,{className:"lmde-total--value",amount:On(t.total),state:"neutral",label:`Valor total: ${On(t.total)}`,details:["Valor total do deck","Este formato n\xE3o tem limite de valor",dh(t.cardsMissingPrice.length)]})]})}var ht=N(Y(),1);var xe=N(Y(),1);var hh="https://www.clubedaliga.com.br/api/cardsearch",xx=new Set([403,429,503]),wx=/captcha|cf-chl|challenge-platform|verify you are human|verifique que você é humano/i,kx=/^marketplace:cards:tcg1:(\d+)_\d+$/;function pr(e){return e.trim().toLowerCase()}function Cx(e){let t=new URLSearchParams({tcg:"1",maxQuantity:"8",maintype:"1",query:pr(e)});return`${hh}?${t.toString()}`}async function yh(e,{signal:t,fetchImpl:n=fetch}={}){let r;try{r=await n(Cx(e),{method:"GET",credentials:"omit",signal:t})}catch(o){if(gh(o))throw o;return{kind:"error"}}if(xx.has(r.status))return{kind:"challenge"};if(!r.ok)return{kind:"error"};if(r.redirected&&!r.url.startsWith(hh))return{kind:"challenge"};let a;try{a=await r.text()}catch(o){if(gh(o))throw o;return{kind:"error"}}return _x(a)}function _x(e){let t;try{t=JSON.parse(e)}catch{return wx.test(e)?{kind:"challenge"}:{kind:"unrecognized"}}if(!vh(t)||!Array.isArray(t.data))return{kind:"unrecognized"};let n=[];for(let r of t.data){let a=Dx(r);a&&n.push(a)}return{kind:"ok",results:n}}var Sx={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:" "};function Ix(e){return e.includes("&")?typeof DOMParser<"u"?new DOMParser().parseFromString(`<!doctype html><body>${e.replace(/</g,"&lt;")}`,"text/html").body.textContent??e:e.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(t,n)=>{if(n[0]==="#"){let r=n[1]==="x"||n[1]==="X"?Number.parseInt(n.slice(2),16):Number(n.slice(1));return Number.isFinite(r)?String.fromCodePoint(r):t}return Sx[n.toLowerCase()]??t}):e}function ph(e){return typeof e=="string"?Ix(e).trim():""}function Dx(e){if(!vh(e)||e.optionFormat!==1||typeof e.__key!="string")return;let t=kx.exec(e.__key),n=ph(e.sNomeIdiomaPrincipal);if(!t||!n)return;let r=ph(e.sNomeIdiomaSecundario);if(!(/\(Art Card/i.test(r)||/\(Art Card/i.test(n)))return{cardId:Number(t[1]),namePrimary:n,...r&&r!==n?{nameSecondary:r}:{}}}function vh(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function gh(e){return typeof e=="object"&&e!==null&&e.name==="AbortError"}function bh(){let e="open",t=new Set,n=r=>{if(r!==e){e=r;for(let a of t)a(e)}};return{state:()=>e,isBlocked:()=>e==="blocked",block:()=>n("blocked"),release:()=>{e==="blocked"&&n("released")},resume:()=>(e==="released"&&n("open"),e==="open"),subscribe(r){return t.add(r),()=>t.delete(r)}}}var Id=3,Lx=250;function xh(e=yh,t){let[n,r]=(0,xe.useState)(""),[a,o]=(0,xe.useState)({status:"idle"}),i=(0,xe.useRef)(new Map),l=(0,xe.useRef)(void 0),s=(0,xe.useRef)(void 0),[c]=(0,xe.useState)(bh),m=t??c,u=(0,xe.useRef)(m);u.current=m;let g=(0,xe.useRef)(e);g.current=e;let h=(0,xe.useCallback)(()=>{s.current!==void 0&&clearTimeout(s.current),s.current=void 0,l.current?.abort(),l.current=void 0},[]);(0,xe.useEffect)(()=>h,[h]),(0,xe.useEffect)(()=>m.subscribe(f=>{f==="blocked"&&(h(),o({status:"blocked"}))}),[m,h]);let x=(0,xe.useCallback)(async f=>{l.current?.abort();let d=new AbortController;l.current=d,o({status:"loading"});let p;try{p=await g.current(f,{signal:d.signal})}catch{if(d.signal.aborted)return;p={kind:"error"}}if(l.current===d)switch(l.current=void 0,p.kind){case"ok":i.current.set(f,p.results),o({status:"results",results:p.results});break;case"challenge":case"error":o({status:"blocked"}),u.current.block();break;case"unrecognized":o({status:"unavailable"});break}},[]),v=(0,xe.useCallback)(f=>{if(r(f),!u.current.resume())return;h();let d=pr(f);if(d.length<Id){o({status:"idle"});return}let p=i.current.get(d);if(p){o({status:"results",results:p});return}s.current=setTimeout(()=>{s.current=void 0,x(d)},Lx)},[h,x]),S=(0,xe.useCallback)(()=>u.current.release(),[]);return{query:n,state:a,setQuery:v,releaseBlock:S}}var Q=N(M(),1);function wh(e){return(e.nameSecondary??e.namePrimary).replace(/\s*\([^)]*\)\s*$/,"").trim()}function Ex(e){if(e?.status!=="ok")return;let t=e.card;return t.faceManaCosts??(t.manaCost?[t.manaCost]:void 0)}var Dd=(e,t)=>e!==void 0&&t!==void 0&&e.trim().toLowerCase()===t.trim().toLowerCase();function Px(e,t){let n=e.nameSecondary??e.namePrimary,r=t.filter(a=>Dd(a.name,n)||Dd(a.name,e.namePrimary)||Dd(a.pageNamePt,e.namePrimary));return ur.map(a=>({zone:a,quantity:r.filter(o=>o.zone===a).reduce((o,i)=>o+i.quantity,0)})).filter(a=>a.quantity>0)}var Nx={added:(e,t)=>`${e} adicionada em ${$e[t]}.`,duplicate:e=>`${e} j\xE1 est\xE1 no deck.`,rejected:(e,t)=>`${$e[t]} j\xE1 est\xE1 ocupado.`};function kh({onShowOriginal:e,onAdd:t,gate:n,search:r,deckCards:a=[],lookupCards:o}){let{query:i,state:l,setQuery:s,releaseBlock:c}=xh(r,n),m=(0,ht.useId)(),[u,g]=(0,ht.useState)({}),[h,x]=(0,ht.useState)(),[v,S]=(0,ht.useState)(!0),f=(0,ht.useRef)(null),d=l.status==="blocked"||pr(i).length>=Id,p=v&&d,[y,C]=(0,ht.useState)({}),_=l.status==="results"?l.results:void 0;(0,ht.useEffect)(()=>{if(!o||!_||_.length===0)return;let b=[...new Set(_.map(wh))].filter(D=>!(D in y));if(b.length===0)return;let L=!0;return o(b).then(D=>{L&&C(P=>({...P,...D}))}).catch(()=>{}),()=>{L=!1}},[_,o]),(0,ht.useEffect)(()=>{if(!p)return;function b(L){let D=f.current;D&&L.composedPath().includes(D)||S(!1)}return window.addEventListener("pointerdown",b,!0),()=>window.removeEventListener("pointerdown",b,!0)},[p]);function k(b){if(!t)return;let L=u[b.cardId]??"mainDeck",D=t(b,L);x({kind:D,text:Nx[D](b.nameSecondary??b.namePrimary,L)})}return(0,Q.jsxs)("div",{className:"lmde-search",role:"search",ref:f,children:[(0,Q.jsx)("input",{type:"search",className:"lmde-search__input","aria-label":"Procure e adicione cartas ao deck",placeholder:"Procure e adicione cartas ao deck",autoComplete:"off",spellCheck:!1,value:i,"aria-controls":p?m:void 0,"aria-expanded":d?p:void 0,onFocus:()=>S(!0),onPointerDown:()=>S(!0),onChange:b=>{S(!0),x(void 0),s(b.target.value)}}),p&&(0,Q.jsxs)("div",{className:"lmde-search__panel",id:m,"aria-live":"polite",children:[l.status==="loading"&&(0,Q.jsx)("p",{className:"lmde-search__message",children:"Buscando\u2026"}),l.status==="unavailable"&&(0,Q.jsx)("p",{className:"lmde-search__message lmde-search__message--warning",children:"busca indispon\xEDvel"}),l.status==="blocked"&&(0,Q.jsxs)("div",{className:"lmde-search__message lmde-search__message--warning",children:[(0,Q.jsx)("p",{children:"O LigaMagic interrompeu a busca ou pediu uma verifica\xE7\xE3o. Resolva na p\xE1gina original e digite de novo para voltar a buscar."}),(0,Q.jsx)("button",{type:"button",className:"lmde-search__show-original",onClick:()=>{c(),e()},children:"Ver p\xE1gina original"})]}),l.status==="results"&&l.results.length===0&&(0,Q.jsx)("p",{className:"lmde-search__message",children:"nenhuma carta encontrada"}),l.status==="results"&&l.results.length>0&&(0,Q.jsx)("ul",{className:"lmde-search__results","aria-label":"Resultados da busca",children:l.results.map(b=>{let L=b.nameSecondary??b.namePrimary,D=Px(b,a),P=Ex(y[wh(b)]);return(0,Q.jsxs)("li",{className:"lmde-search__result",children:[(0,Q.jsxs)("span",{className:"lmde-search__names",children:[(0,Q.jsxs)("span",{className:"lmde-search__title",children:[(0,Q.jsx)("span",{className:"lmde-search__name",children:b.namePrimary}),P&&(0,Q.jsx)(fr,{symbolGroups:P})]}),b.nameSecondary&&(0,Q.jsx)("span",{className:"lmde-search__name-secondary",children:b.nameSecondary}),D.length>0&&(0,Q.jsx)("span",{className:"lmde-search__presence",children:D.map(z=>(0,Q.jsxs)("span",{className:"lmde-search__in-deck",children:[z.quantity,"\xD7 no ",$e[z.zone]]},z.zone))})]}),t&&(0,Q.jsxs)("span",{className:"lmde-search__add",children:[(0,Q.jsx)("select",{className:"lmde-search__zone","aria-label":`Zona para ${L}`,value:u[b.cardId]??"mainDeck",onChange:z=>g(F=>({...F,[b.cardId]:z.target.value})),children:ur.map(z=>(0,Q.jsx)("option",{value:z,children:$e[z]},z))}),(0,Q.jsx)("button",{type:"button",className:"lmde-search__add-button","aria-label":`Adicionar ${L}`,onClick:()=>k(b),children:"Adicionar"})]})]},b.cardId)})}),h&&(0,Q.jsx)("p",{className:`lmde-search__feedback lmde-search__feedback--${h.kind}`,role:"status",children:h.text})]})]})}var Nt=N(Y(),1);var Ld=new Set(["comandante","comandanteParceiro"]),zx={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro"};function _h(e){return`${zx[e]} j\xE1 tem um comandante. Apenas um comandante parceiro pode ser adicionado, e somente no slot Comandante Parceiro.`}var Ch=(e,t)=>e.trim().toLowerCase()===t.trim().toLowerCase();function Sh(e,t,n,r=!0){if(An(t.name)||!r&&!Ld.has(n)){let a=e.find(o=>o.zone===n&&Ch(o.name,t.name));if(a)return{kind:"added",cards:e.map(o=>o.id===a.id?{...o,quantity:o.quantity+1}:o),cardId:a.id}}else if(r&&e.some(a=>Ch(a.name,t.name)))return{kind:"duplicate",cards:e,message:`${t.name} j\xE1 est\xE1 no deck.`};return Ld.has(n)&&e.some(a=>a.zone===n)?{kind:"rejected",cards:e,message:_h(n)}:{kind:"added",cards:[...e,{...t,zone:n,quantity:1}],cardId:t.id}}function Ih(e,t,n){let r=e.find(a=>a.id===t);return r?r.zone===n?{cards:e}:Ld.has(n)&&e.find(o=>o.zone===n&&o.id!==t)?{cards:e,error:_h(n)}:{cards:e.map(a=>a.id===t?{...a,zone:n}:a)}:{cards:e,error:"Carta n\xE3o encontrada."}}function Dh(e,t,n){let r=Math.max(0,Math.floor(n));return e.map(a=>a.id===t?{...a,quantity:r}:a)}function Lh(e,t,n){return n!==void 0&&(Number.isNaN(n)||n<0)?e:e.map(r=>{if(r.id!==t)return r;let{manualPrice:a,...o}=r;return n===void 0?{...o,pageLowestPrice:void 0}:{...o,pageLowestPrice:n,manualPrice:!0}})}function Eh(e,t){return e.filter(n=>n.id!==t)}function Ph(e,t,n,r){let a=new Map(r.map((o,i)=>[o,i]));return e.map(o=>{let i=a.get(o.id);return i===void 0?o:{...o,customOrder:{axis:t,groupKey:n,rank:i}}})}function Nh(e){return e.map(t=>{if(t.customOrder===void 0)return t;let{customOrder:n,...r}=t;return r})}var de=e=>({kind:"scryfall",key:e}),Lo={kind:"none"};function ot(e,t,n,r,a){return{ligamagicId:e,label:t,legality:n,singleton:!0,cardCountCap:r,...a?{budgetCap:a}:{}}}function te(e,t,n=Lo,r=!1){return{ligamagicId:e,label:t,legality:n,singleton:r}}var zh=[te("1","Standard",de("standard")),te("3","Modern",de("modern")),te("4","Legacy",de("legacy")),te("5","Vintage",de("vintage")),ot("6","Brawl",de("standardbrawl"),59),te("7","Block"),te("8","Canadian Highlander",Lo,!0),ot("9","Commander",de("commander"),99),ot("10","Duel Commander",de("duel"),99),te("11","Extended"),te("12","Frontier"),te("13","Highlander",Lo,!0),te("14","Limited"),te("15","Pauper",de("pauper")),te("16","Peasant"),te("17","Silverblack"),te("18","THG"),ot("19","Tiny Leaders",Lo,49),te("20","Premodern",de("premodern")),te("21","Pioneer",de("pioneer")),te("22","Livre (Sem formato definido)"),te("23","Historic",de("historic")),te("24","Conquest"),ot("25","Brawl Historic",de("brawl"),99),ot("26","Leviathan Commander",de("commander"),99),te("27","Alchemy",de("alchemy")),te("28","Explorer"),ot("29","Oathbreaker",de("oathbreaker"),59),ot("30","Commander 250",de("commander"),99,250),ot("31","Duel Commander 500",{kind:"duel500-banlist"},99,500),te("32","Atemporal",de("timeless")),te("33","Sacola 50"),ot("34","Commander 300",de("commander"),99,300),ot("35","Commander 500",de("commander"),99,500),ot("36","Competitive Brawl",Lo,99),ot("37","Commander 10",de("commander"),99,10)],Ed=new Map(zh.map(e=>[e.ligamagicId,e])),Rx=e=>e.trim().toLowerCase().replace(/\s+/g," "),Rh=new Map(zh.map(e=>[Rx(e.label),e]));Rh.set("commander 500 duel",Ed.get("31"));Rh.set("livre",Ed.get("22"));var Mh=Ed.get("35");var Th=[{name:"Birds of Paradise",typeLine:"Creature \u2014 Bird",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"492c2f9a-51e7-4e0f-9899-23bf43ea988b",imageUrl:"https://cards.scryfall.io/normal/front/4/9/492c2f9a-51e7-4e0f-9899-23bf43ea988b.jpg?1783903230",manaCost:["G"]},{name:"Craterhoof Behemoth",typeLine:"Creature \u2014 Beast",colorIdentity:["G"],cmc:8,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"276f5cee-a501-4658-bd4d-7a044bf1ccbc",imageUrl:"https://cards.scryfall.io/normal/front/2/7/276f5cee-a501-4658-bd4d-7a044bf1ccbc.jpg?1783907345",manaCost:["5","G","G","G"]},{name:"Cultivate",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"a78f5d3f-74d6-4ec1-89c4-e24639d3f4ba",imageUrl:"https://cards.scryfall.io/normal/front/a/7/a78f5d3f-74d6-4ec1-89c4-e24639d3f4ba.jpg?1793281380",manaCost:["2","G"]},{name:"Elvish Visionary",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"6d2f4a37-453f-4a2c-bfba-2d1227394c90",imageUrl:"https://cards.scryfall.io/normal/front/6/d/6d2f4a37-453f-4a2c-bfba-2d1227394c90.jpg?1785497604",manaCost:["1","G"]},{name:"Eternal Witness",typeLine:"Creature \u2014 Human Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"39704000-65d3-4d39-849e-a3b617376bbc",imageUrl:"https://cards.scryfall.io/normal/front/3/9/39704000-65d3-4d39-849e-a3b617376bbc.jpg?1783915632",manaCost:["1","G","G"]},{name:"Harmonize",typeLine:"Sorcery",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"4e9c9e24-7f41-402c-b346-e553cee90c58",imageUrl:"https://cards.scryfall.io/normal/front/4/e/4e9c9e24-7f41-402c-b346-e553cee90c58.jpg?1793281397",manaCost:["2","G","G"]},{name:"Kodama's Reach",typeLine:"Sorcery \u2014 Arcane",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"90c423cc-1264-4067-9c50-e7c88c68ef2d",imageUrl:"https://cards.scryfall.io/normal/front/9/0/90c423cc-1264-4067-9c50-e7c88c68ef2d.jpg?1783904544",manaCost:["2","G"]},{name:"Lightning Bolt",typeLine:"Instant",colorIdentity:["R"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"7673784e-db4b-43a1-8d55-1bb9fc1e284f",imageUrl:"https://cards.scryfall.io/normal/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.jpg?1783903008",manaCost:["R"]},{name:"Rampant Growth",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"099c081d-06ae-4ca5-ab3b-f70d01509258",imageUrl:"https://cards.scryfall.io/normal/front/0/9/099c081d-06ae-4ca5-ab3b-f70d01509258.jpg?1793281421",manaCost:["1","G"]},{name:"Swords to Plowshares",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"4645eebf-c9fc-4ee7-b646-61dc1205b4b0",imageUrl:"https://cards.scryfall.io/normal/front/4/6/4645eebf-c9fc-4ee7-b646-61dc1205b4b0.jpg?1793111861",manaCost:["W"]},{name:"Forest",typeLine:"Basic Land \u2014 Forest",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"2e781bfd-f8cb-4d20-b977-4359f3a21311",imageUrl:"https://cards.scryfall.io/normal/front/2/e/2e781bfd-f8cb-4d20-b977-4359f3a21311.jpg?1791578317"}];var Ah=Th,Tx=150,Uh=async e=>{await new Promise(n=>setTimeout(n,Tx));let t=pr(e);return{kind:"ok",results:Ah.filter(n=>n.name.toLowerCase().includes(t)).map((n,r)=>({cardId:r+1,namePrimary:n.name}))}};function Pd(e){let t=Ah.find(n=>n.name===e);return t?{status:"ok",card:t}:{status:"not-found"}}async function Oh(e){return Object.fromEntries(e.map(t=>[t,Pd(t)]))}var jh=[{id:"demo-card-1",name:"Thranduil, the Elvenking",quantity:1,zone:"comandante",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a5e6ce576a18-nahbe-14lpz-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Thranduil, the Elvenking",enrichment:{name:"Thranduil, the Elvenking",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"fe2fe8fa-3b99-44c1-bab9-922e5c864952",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2fe8fa-3b99-44c1-bab9-922e5c864952.jpg?1784377043"},enrichmentStatus:"ok"},{id:"demo-card-2",name:"Dawnhand Dissident",quantity:1,zone:"mainDeck",pageLowestPrice:2.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c3178a824f-n5dg4-34lc6-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["B"],pageNamePt:"Dawnhand Dissident",enrichment:{name:"Dawnhand Dissident",typeLine:"Creature \u2014 Elf Warlock",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6ac1f765-f348-4813-88dc-26376e0f3f33",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ac1f765-f348-4813-88dc-26376e0f3f33.jpg?1783904467"},enrichmentStatus:"ok"},{id:"demo-card-3",name:"Fyndhorn Elves",quantity:1,zone:"mainDeck",pageLowestPrice:12.72,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db19d576c5-pa1v2-m1asz-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Fyndhorn",enrichment:{name:"Fyndhorn Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"450744cf-7eba-491b-97b0-ca80c6368bbb",imageUrl:"https://cards.scryfall.io/normal/front/4/5/450744cf-7eba-491b-97b0-ca80c6368bbb.jpg?1783928794"},enrichmentStatus:"ok"},{id:"demo-card-4",name:"Llanowar Elves",quantity:1,zone:"mainDeck",pageLowestPrice:.96,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176b3c7234-84n3j-mgl3x-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Llanowar",enrichment:{name:"Llanowar Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6a0b230b-d391-4998-a3f7-7b158a0ec2cd",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a0b230b-d391-4998-a3f7-7b158a0ec2cd.jpg?1783909057"},enrichmentStatus:"ok"},{id:"demo-card-5",name:"Elvish Mystic",quantity:1,zone:"mainDeck",pageLowestPrice:1.83,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd91dc56523-83j79-rz270-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["G"],pageNamePt:"M\xEDstico \xC9lfico",enrichment:{name:"Elvish Mystic",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"08b9a296-3b76-4f8f-9d71-7c9af92bb3b4",imageUrl:"https://cards.scryfall.io/normal/front/0/8/08b9a296-3b76-4f8f-9d71-7c9af92bb3b4.jpg?1785647413"},enrichmentStatus:"ok"},{id:"demo-card-6",name:"Quirion Ranger",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db2488f455-d0zf6-umfa2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Patrulheiro Quirion",enrichment:{name:"Quirion Ranger",typeLine:"Creature \u2014 Elf Ranger",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"320fdf89-e158-41c5-b0bf-fee9dec36a75",imageUrl:"https://cards.scryfall.io/normal/front/3/2/320fdf89-e158-41c5-b0bf-fee9dec36a75.jpg?1783926781"},enrichmentStatus:"ok"},{id:"demo-card-7",name:"Devoted Druid",quantity:1,zone:"mainDeck",pageLowestPrice:5.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68bbac398-9cnpj-a0etr-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida Devotado",enrichment:{name:"Devoted Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"22589a81-3ea8-4e78-98c9-c015e7539cf9",imageUrl:"https://cards.scryfall.io/normal/front/2/2/22589a81-3ea8-4e78-98c9-c015e7539cf9.jpg?1783904550"},enrichmentStatus:"ok"},{id:"demo-card-8",name:"Incubation Druid",quantity:1,zone:"mainDeck",pageLowestPrice:3.38,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d23566f82-63k1j-tmajh-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida da Incuba\xE7\xE3o",enrichment:{name:"Incubation Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d",imageUrl:"https://cards.scryfall.io/normal/front/b/3/b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d.jpg?1783917139"},enrichmentStatus:"ok"},{id:"demo-card-9",name:"Iron-Shield Elf",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c317e2fabd-d5821-xyzr0-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Iron-Shield Elf",enrichment:{name:"Iron-Shield Elf",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9e0140b2-0185-4adb-b365-2611ce89a0e2",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e0140b2-0185-4adb-b365-2611ce89a0e2.jpg?1783904461"},enrichmentStatus:"ok"},{id:"demo-card-10",name:"Muse Seeker",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d3f32a50749-v0ear-b7k3v-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Muse Seeker",enrichment:{name:"Muse Seeker",typeLine:"Creature \u2014 Elf Wizard",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"71cb4a6b-b500-4b28-bcdb-ec4188242f39",imageUrl:"https://cards.scryfall.io/normal/front/7/1/71cb4a6b-b500-4b28-bcdb-ec4188242f39.jpg?1783903688"},enrichmentStatus:"ok"},{id:"demo-card-11",name:"Priest of Titania",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66312e3d6622b-kmot7-16n0h-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Sacerdote de Tit\xE2nia",enrichment:{name:"Priest of Titania",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"eb11921b-1b28-483f-a707-4de21a6daa31",imageUrl:"https://cards.scryfall.io/normal/front/e/b/eb11921b-1b28-483f-a707-4de21a6daa31.jpg?1783911212"},enrichmentStatus:"ok"},{id:"demo-card-12",name:"Woodland Weavemaster",quantity:1,zone:"mainDeck",pageLowestPrice:.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6910417af8f-283uy-i6q58-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Woodland Weavemaster",enrichment:{name:"Woodland Weavemaster",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"fe2b4bcf-56de-44d3-83af-aeb27f82c25e",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2b4bcf-56de-44d3-83af-aeb27f82c25e.jpg?1785237990"},enrichmentStatus:"ok"},{id:"demo-card-13",name:"Elvish Harbinger",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db167564a9-tkw4f-5px6g-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Anunciadora \xC9lfica",enrichment:{name:"Elvish Harbinger",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"78db70ff-f68c-474a-9785-12a71be4f699",imageUrl:"https://cards.scryfall.io/normal/front/7/8/78db70ff-f68c-474a-9785-12a71be4f699.jpg?1783938774"},enrichmentStatus:"ok"},{id:"demo-card-14",name:"Elvish Archdruid",quantity:1,zone:"mainDeck",pageLowestPrice:3.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/6721757b8e260-zeb93-wyxj2-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Arqueodruida Elfo",enrichment:{name:"Elvish Archdruid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"006ff5a3-355b-4a7d-b402-bb3c8d32a585",imageUrl:"https://cards.scryfall.io/normal/front/0/0/006ff5a3-355b-4a7d-b402-bb3c8d32a585.jpg?1785497593"},enrichmentStatus:"ok"},{id:"demo-card-15",name:"Timberwatch Elf",quantity:1,zone:"mainDeck",pageLowestPrice:11.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479837/600ff139e7086-r75oz-qlb4o-2041509598600ff139e70e5.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Elfo Vigia dos Pinheiros",enrichment:{name:"Timberwatch Elf",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"38807f17-1cf2-4736-ad10-df6c8b1a9f55",imageUrl:"https://cards.scryfall.io/normal/front/3/8/38807f17-1cf2-4736-ad10-df6c8b1a9f55.jpg?1783928309"},enrichmentStatus:"ok"},{id:"demo-card-16",name:"Ezuri, Renegade Leader",quantity:1,zone:"mainDeck",pageLowestPrice:29.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/179141/5f42440dc788f-xocme8-50v8tr-a3c65c2974270fd093ee8a9bf8ae7d0b.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Ezuri, L\xEDder Renegado",enrichment:{name:"Ezuri, Renegade Leader",typeLine:"Legendary Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"8a448dbf-08a1-4145-a4b2-0265cc9f2e53",imageUrl:"https://cards.scryfall.io/normal/front/8/a/8a448dbf-08a1-4145-a4b2-0265cc9f2e53.jpg?1783935094"},enrichmentStatus:"ok"},{id:"demo-card-17",name:"Glissa Sunslayer",quantity:1,zone:"mainDeck",pageLowestPrice:5.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68dbcdef8-pwxiz-xae2c-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Glissa, Matadora do Sol",enrichment:{name:"Glissa Sunslayer",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"682b1b62-338a-49d1-9d4e-2d8ee2e6fc76",imageUrl:"https://cards.scryfall.io/normal/front/6/8/682b1b62-338a-49d1-9d4e-2d8ee2e6fc76.jpg?1783904544"},enrichmentStatus:"ok"},{id:"demo-card-18",name:"Marwyn, the Nurturer",quantity:1,zone:"mainDeck",pageLowestPrice:22.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176d57b0e4-w7jr0-6ylq1-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Marwyn, a Nutriz",enrichment:{name:"Marwyn, the Nurturer",typeLine:"Legendary Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"aad61d99-5c8e-47b7-ab1a-e70905f59205",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aad61d99-5c8e-47b7-ab1a-e70905f59205.jpg?1783928311"},enrichmentStatus:"ok"},{id:"demo-card-19",name:"Imperious Perfect",quantity:1,zone:"mainDeck",pageLowestPrice:1.02,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480138/637d14286ecf8-dj1ca-g2mfk-876114171637d14286ed45.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Perfeita Imperiosa",enrichment:{name:"Imperious Perfect",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"83b4a09f-ea53-42b4-a41a-4299192a6fd3",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83b4a09f-ea53-42b4-a41a-4299192a6fd3.jpg?1783908890"},enrichmentStatus:"ok"},{id:"demo-card-20",name:"Reclamation Sage",quantity:1,zone:"mainDeck",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545fc08375-5l0gb-sfnym-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"S\xE1bio da Reivindica\xE7\xE3o",enrichment:{name:"Reclamation Sage",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1918ea65-ab7f-4d40-97fd-a656c892a2a1",imageUrl:"https://cards.scryfall.io/normal/front/1/9/1918ea65-ab7f-4d40-97fd-a656c892a2a1.jpg?1783909055"},enrichmentStatus:"ok"},{id:"demo-card-21",name:"Greenhilt Trainee",quantity:1,zone:"mainDeck",pageLowestPrice:.08,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/176/626c500404cb0-wxy8r-xjk69-62069934626c500404cfa.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Aprendiz de Punho Verde",enrichment:{name:"Greenhilt Trainee",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"370f8ef5-c809-43cc-903a-077fad33cd30",imageUrl:"https://cards.scryfall.io/normal/front/3/7/370f8ef5-c809-43cc-903a-077fad33cd30.jpg?1783941301"},enrichmentStatus:"ok"},{id:"demo-card-22",name:"Jarad, Golgari Lich Lord",quantity:1,zone:"mainDeck",pageLowestPrice:2.51,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc3d4d988-vq1kh-dof0e-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","B","G","G"],pageNamePt:"Jarad, Senhor Lich dos Golgari",enrichment:{name:"Jarad, Golgari Lich Lord",typeLine:"Legendary Creature \u2014 Zombie Elf",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"6870b355-e53d-4fa2-887b-0f0445bcd9c5",imageUrl:"https://cards.scryfall.io/normal/front/6/8/6870b355-e53d-4fa2-887b-0f0445bcd9c5.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-23",name:"Lathril, Blade of the Elves",quantity:1,zone:"mainDeck",pageLowestPrice:6,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545c2ef3bb-a8jns-iu4rq-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Lathril, Espada dos Elfos",enrichment:{name:"Lathril, Blade of the Elves",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"8d4e5480-a287-4a25-b855-a26dae555b1c",imageUrl:"https://cards.scryfall.io/normal/front/8/d/8d4e5480-a287-4a25-b855-a26dae555b1c.jpg?1783909053"},enrichmentStatus:"ok"},{id:"demo-card-24",name:"Immaculate Magistrate",quantity:1,zone:"mainDeck",pageLowestPrice:2.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479823/5f9aded88f53c-awem6-uf89w-5669286755f9aded88f583.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Magistrado Imaculado",enrichment:{name:"Immaculate Magistrate",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d9208db8-1ba5-4f9c-90a4-03e377ae6f86",imageUrl:"https://cards.scryfall.io/normal/front/d/9/d9208db8-1ba5-4f9c-90a4-03e377ae6f86.jpg?1783928793"},enrichmentStatus:"ok"},{id:"demo-card-25",name:"Shadowheart, Dark Justiciar",quantity:1,zone:"mainDeck",pageLowestPrice:1.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479911/6287b7f6f048f-qz01e-jz6pw-18795836056287b7f6f04e1.jpg",pageManaCostSymbols:["3","B"],pageNamePt:"Sombralma, Justiciar Sombria",enrichment:{name:"Shadowheart, Dark Justiciar",typeLine:"Legendary Creature \u2014 Human Elf Cleric",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"13a0913d-776b-4ef8-adef-8861349df2b5",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13a0913d-776b-4ef8-adef-8861349df2b5.jpg?1783922752"},enrichmentStatus:"ok"},{id:"demo-card-26",name:"Yeva, Nature's Herald",quantity:1,zone:"mainDeck",pageLowestPrice:3.8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480402/6578ede2d4034-5lgtr-5wd30-9acbf35a50f4c1ad14351c9f25b1e71c.jpg",pageManaCostSymbols:["2","G","G"],pageNamePt:"Yeva, Arauto da Natureza",enrichment:{name:"Yeva, Nature's Herald",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"67ff9ba3-cd2b-4970-b4da-22104b10a4a4",imageUrl:"https://cards.scryfall.io/normal/front/6/7/67ff9ba3-cd2b-4970-b4da-22104b10a4a4.jpg?1783913297"},enrichmentStatus:"ok"},{id:"demo-card-27",name:"Underrealm Lich",quantity:1,zone:"mainDeck",pageLowestPrice:12.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480400/65b043858c8e4-vj8a3-go1q7-bfea4236c6d6078eec442ec802605fc9.jpg",pageManaCostSymbols:["3","B","G"],pageNamePt:"Lich do Reino Subterr\xE2neo",enrichment:{name:"Underrealm Lich",typeLine:"Creature \u2014 Zombie Elf Shaman",colorIdentity:["B","G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"30c94b1b-35be-4c98-b279-80d95b28201e",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30c94b1b-35be-4c98-b279-80d95b28201e.jpg?1783912513"},enrichmentStatus:"ok"},{id:"demo-card-28",name:"Maralen, Fae Ascendant",quantity:1,zone:"mainDeck",pageLowestPrice:1.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696007ac0366e-69j2v-s063z-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Maralen, Fae Ascendant",enrichment:{name:"Maralen, Fae Ascendant",typeLine:"Legendary Creature \u2014 Elf Faerie Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"c50f5408-5b5c-41dc-807e-136233403a09",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c50f5408-5b5c-41dc-807e-136233403a09.jpg?1783904406"},enrichmentStatus:"ok"},{id:"demo-card-29",name:"Selfless Safewright",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d7295dcea9-rvxkh-yi75r-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["3","G","G"],pageNamePt:"Selfless Safewright",enrichment:{name:"Selfless Safewright",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"ac95b1c3-9eb2-4f80-bb32-72b36817d622",imageUrl:"https://cards.scryfall.io/normal/front/a/c/ac95b1c3-9eb2-4f80-bb32-72b36817d622.jpg?1783904421"},enrichmentStatus:"ok"},{id:"demo-card-30",name:"Disciple of Freyalise",quantity:1,zone:"mainDeck",pageLowestPrice:10.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664e55891239a-s6ueb-fpbyx-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["3","G","G","G"],pageNamePt:"Disc\xEDpula de Freyalise",enrichment:{name:"Disciple of Freyalise // Garden of Freyalise",typeLine:"Creature \u2014 Elf Druid // Land",colorIdentity:["G"],cmc:6,layout:"modal_dfc",legalInCommander:!0,scryfallId:"a8e9ea5a-5e10-4b77-baef-0352ff035483",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e9ea5a-5e10-4b77-baef-0352ff035483.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-31",name:"Thranduil, Sindarin Liege // Silvan Rally",quantity:1,zone:"mainDeck",pageLowestPrice:.66,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6bc1b255414-57fxh-jhilr-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","GU","GU","1","GU","GU"],pageNamePt:"Thranduil, Sindarin Liege // Silvan Rally",enrichment:{name:"Thranduil, Sindarin Liege // Silvan Rally",typeLine:"Legendary Creature \u2014 Elf Noble // Sorcery \u2014 Adventure",colorIdentity:["G","U"],cmc:4,layout:"adventure",legalInCommander:!0,scryfallId:"481870ee-d1f7-421b-86e1-570ea933bbbc",imageUrl:"https://cards.scryfall.io/normal/front/4/8/481870ee-d1f7-421b-86e1-570ea933bbbc.jpg?1785412747"},enrichmentStatus:"ok"},{id:"demo-card-32",name:"Tyvar, Jubilant Brawler",quantity:1,zone:"mainDeck",pageLowestPrice:12.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480158/63d3ad9f1ff41-vsiet-datmu-95760902263d3ad9f1ff8c.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Tyvar, Lutador Jubiloso",enrichment:{name:"Tyvar, Jubilant Brawler",typeLine:"Legendary Planeswalker \u2014 Tyvar",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"66605fe1-9a20-4c95-b53e-1249cedb978b",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66605fe1-9a20-4c95-b53e-1249cedb978b.jpg?1783917995"},enrichmentStatus:"ok"},{id:"demo-card-33",name:"Louisoix's Sacrifice",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480676/683601d96fff3-7lkvi-3mvya-4367d22280db62c2ddd45a0a84121d3e.jpg",pageManaCostSymbols:["U"],pageNamePt:"Louisoix's Sacrifice",enrichment:{name:"Louisoix's Sacrifice",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"4a6976f2-0bd5-449a-8fcf-f5a732ce22c1",imageUrl:"https://cards.scryfall.io/normal/front/4/a/4a6976f2-0bd5-449a-8fcf-f5a732ce22c1.jpg?1783906634"},enrichmentStatus:"ok"},{id:"demo-card-34",name:"Revitalizing Repast",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664f9468cadea-r9h3z-t42cp-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["BG"],pageNamePt:"Refei\xE7\xE3o Revitalizante",enrichment:{name:"Revitalizing Repast // Old-Growth Grove",typeLine:"Instant // Land",colorIdentity:["B","G"],cmc:1,layout:"modal_dfc",legalInCommander:!0,scryfallId:"03522b6b-31ec-4126-8885-5dbb2248688b",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03522b6b-31ec-4126-8885-5dbb2248688b.jpg?1783911227"},enrichmentStatus:"ok"},{id:"demo-card-35",name:"Reclaim",quantity:1,zone:"mainDeck",pageLowestPrice:.09,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/44411/6307ce500bd0b-o8c2g-i0x5w-9060405716307ce500bd52.jpg",pageManaCostSymbols:["G"],pageNamePt:"Restituir",enrichment:{name:"Reclaim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9",imageUrl:"https://cards.scryfall.io/normal/front/8/8/88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9.jpg?1783938318"},enrichmentStatus:"ok"},{id:"demo-card-36",name:"Golgari Charm",quantity:1,zone:"mainDeck",pageLowestPrice:.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db323c213d-kmw70-hpi54-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Amuleto Golgari",enrichment:{name:"Golgari Charm",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9d467e61-bbec-4cea-bd5d-f10555910c9d",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9d467e61-bbec-4cea-bd5d-f10555910c9d.jpg?1783933777"},enrichmentStatus:"ok"},{id:"demo-card-37",name:"Arcane Denial",quantity:1,zone:"mainDeck",pageLowestPrice:9.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b115af25b3-rl2h5-cqist-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Contradi\xE7\xE3o Arcana",enrichment:{name:"Arcane Denial",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"5eb843ef-b223-40d0-a461-54b16d188d0e",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5eb843ef-b223-40d0-a461-54b16d188d0e.jpg?1783903242"},enrichmentStatus:"ok"},{id:"demo-card-38",name:"Counterspell",quantity:1,zone:"mainDeck",pageLowestPrice:8.81,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66df474525acc-6ejt7-ag1t9-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["U","U"],pageNamePt:"Contram\xE1gica",enrichment:{name:"Counterspell",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4f616706-ec97-4923-bb1e-11a69fbaa1f8",imageUrl:"https://cards.scryfall.io/normal/front/4/f/4f616706-ec97-4923-bb1e-11a69fbaa1f8.jpg?1783909630"},enrichmentStatus:"ok"},{id:"demo-card-39",name:"Abrupt Decay",quantity:1,zone:"mainDeck",pageLowestPrice:6.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480450/660c491e03d24-q04s9-h7xc8-eb39f987dd81dad7a11eb7db0dd02d75.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Degenera\xE7\xE3o Abrupta",enrichment:{name:"Abrupt Decay",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a8e328c6-3a84-49cf-a1a3-1d1e5373d274",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e328c6-3a84-49cf-a1a3-1d1e5373d274.jpg?1783936626"},enrichmentStatus:"ok"},{id:"demo-card-40",name:"Exsanguinate",quantity:1,zone:"mainDeck",pageLowestPrice:3.44,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d1f67b855-974zb-2oxwc-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["X","B","B"],pageNamePt:"Dessangrar",enrichment:{name:"Exsanguinate",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"f11d7311-4066-4a5d-ba28-9857fa707a0b",imageUrl:"https://cards.scryfall.io/normal/front/f/1/f11d7311-4066-4a5d-ba28-9857fa707a0b.jpg?1783909073"},enrichmentStatus:"ok"},{id:"demo-card-41",name:"Mana Leak",quantity:1,zone:"mainDeck",pageLowestPrice:.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b5d71e7bc14-stxrd-r2w9s-198835229162b5d71e7bc5b.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Fuga de Mana",enrichment:{name:"Mana Leak",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"179236d9-6fe2-4db6-bdfb-f851e8d531a2",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179236d9-6fe2-4db6-bdfb-f851e8d531a2.jpg?1783921915"},enrichmentStatus:"ok"},{id:"demo-card-42",name:"Midnight Tilling",quantity:1,zone:"mainDeck",pageLowestPrice:.1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695eabd973a33-6rsg3-te8vf-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Midnight Tilling",enrichment:{name:"Midnight Tilling",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"c5112bbf-752c-41e7-9c61-4c81e6a77463",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c5112bbf-752c-41e7-9c61-4c81e6a77463.jpg?1783904434"},enrichmentStatus:"ok"},{id:"demo-card-43",name:"Negate",quantity:1,zone:"mainDeck",pageLowestPrice:.05,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480900/69962818158ac-trmja-qbvey-80df8cb6bc679d01878360ae57f00e66.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Negar",enrichment:{name:"Negate",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"52d58fe4-6070-4022-9cd7-c35a11b44525",imageUrl:"https://cards.scryfall.io/normal/front/5/2/52d58fe4-6070-4022-9cd7-c35a11b44525.jpg?1783904112"},enrichmentStatus:"ok"},{id:"demo-card-44",name:"Lose Focus",quantity:1,zone:"mainDeck",pageLowestPrice:1.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b68ab209ecd-lcr49-j0mzw-210258255160b68ab209f24.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Perder o Foco",enrichment:{name:"Lose Focus",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"985bdb0c-ce6c-4506-8163-76f3b2fdf5fb",imageUrl:"https://cards.scryfall.io/normal/front/9/8/985bdb0c-ce6c-4506-8163-76f3b2fdf5fb.jpg?1783926877"},enrichmentStatus:"ok"},{id:"demo-card-45",name:"Tear Asunder",quantity:1,zone:"mainDeck",pageLowestPrice:2.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480784/686ec36d82091-dhybx-va6le-785a38bd45ce1afce3437167387b001b.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Rasgar em Dois",enrichment:{name:"Tear Asunder",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"e408c673-4a1f-45db-827a-75c501e1b3d6",imageUrl:"https://cards.scryfall.io/normal/front/e/4/e408c673-4a1f-45db-827a-75c501e1b3d6.jpg?1783906030"},enrichmentStatus:"ok"},{id:"demo-card-46",name:"Grisly Salvage",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc26a8e66-fknqr-gwvd4-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Salvamento Macabro",enrichment:{name:"Grisly Salvage",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"12a90f7a-28df-4017-b221-0e9234ff74a7",imageUrl:"https://cards.scryfall.io/normal/front/1/2/12a90f7a-28df-4017-b221-0e9234ff74a7.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-47",name:"Spider-Sense",quantity:1,zone:"mainDeck",pageLowestPrice:5.85,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480791/68b895ff98723-g7pvb-y8crs-3d26f9e7d29eaf5309e20e3f9fb4ce8d.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Spider-Sense",enrichment:{name:"Spider-Sense",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4499a25b-f4a5-4f2c-9ebd-bc68c7840b39",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4499a25b-f4a5-4f2c-9ebd-bc68c7840b39.jpg?1783905348"},enrichmentStatus:"ok"},{id:"demo-card-48",name:"Assassin's Trophy",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd9209b4d71-awurs-urlp8-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Trof\xE9u do Assassino",enrichment:{name:"Assassin's Trophy",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03.jpg?1783903757"},enrichmentStatus:"ok"},{id:"demo-card-49",name:"Dihada's Ploy",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b79e105afdd-tj2x0-98eo0-35850437960b79e105b036.jpg",pageManaCostSymbols:["1","U","B"],pageNamePt:"Ardil de Dihada",enrichment:{name:"Dihada's Ploy",typeLine:"Instant",colorIdentity:["B","U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9091e8dc-b546-4b74-9dc9-aef55f60d13a",imageUrl:"https://cards.scryfall.io/normal/front/9/0/9091e8dc-b546-4b74-9dc9-aef55f60d13a.jpg?1783926818"},enrichmentStatus:"ok"},{id:"demo-card-50",name:"Frantic Search",quantity:1,zone:"mainDeck",pageLowestPrice:8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480850/690bc549c5d2b-a6gsn-ajns2-fe263100baf80c78de94db91c0de5646.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Busca Fren\xE9tica",enrichment:{name:"Frantic Search",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"d8c5e52d-57ae-464b-8860-7dd39ebfef64",imageUrl:"https://cards.scryfall.io/normal/front/d/8/d8c5e52d-57ae-464b-8860-7dd39ebfef64.jpg?1783904806"},enrichmentStatus:"ok"},{id:"demo-card-51",name:"Confusticate and Bebother",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6ce655afc1b-ckrh0-y3841-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Confusticate and Bebother",enrichment:{name:"Confusticate and Bebother",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9de48690-e5ae-495a-addf-305f1db7ec21",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9de48690-e5ae-495a-addf-305f1db7ec21.jpg?1785496428"},enrichmentStatus:"ok"},{id:"demo-card-52",name:"Unwind",quantity:1,zone:"mainDeck",pageLowestPrice:3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/425127/5f42441739526-o9vz0f-qd1vfm-32bb90e8976aab5298d5da10fe66f21d.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Desenrolar",enrichment:{name:"Unwind",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"97da6607-9131-4f8b-8af3-63439a59b78b",imageUrl:"https://cards.scryfall.io/normal/front/9/7/97da6607-9131-4f8b-8af3-63439a59b78b.jpg?1783935018"},enrichmentStatus:"ok"},{id:"demo-card-53",name:"Dina's Guidance",quantity:1,zone:"mainDeck",pageLowestPrice:5.59,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d9428ee68d6-zdky5-thf8z-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Dina's Guidance",enrichment:{name:"Dina's Guidance",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"775c1e50-08a4-413f-ab0f-f1c2a79cfe94",imageUrl:"https://cards.scryfall.io/normal/front/7/7/775c1e50-08a4-413f-ab0f-f1c2a79cfe94.jpg?1783903646"},enrichmentStatus:"ok"},{id:"demo-card-54",name:"Buried Alive",quantity:1,zone:"mainDeck",pageLowestPrice:5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dacc66011e-e3y9j-mwlj2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Enterrado Vivo",enrichment:{name:"Buried Alive",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"76878b19-2916-4f3f-bee5-20846bc9e2db",imageUrl:"https://cards.scryfall.io/normal/front/7/6/76878b19-2916-4f3f-bee5-20846bc9e2db.jpg?1783911216"},enrichmentStatus:"ok"},{id:"demo-card-55",name:"Eldritch Evolution",quantity:1,zone:"mainDeck",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480623/67802efc09f3a-jg2x9-2w3xr-09935ff09e9040d2364f5de8eec7de52.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Evolu\xE7\xE3o Arcana",enrichment:{name:"Eldritch Evolution",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"606caf13-c0d3-4a61-9a1a-32f13b6448ab",imageUrl:"https://cards.scryfall.io/normal/front/6/0/606caf13-c0d3-4a61-9a1a-32f13b6448ab.jpg?1783908101"},enrichmentStatus:"ok"},{id:"demo-card-56",name:"Beast Within",quantity:1,zone:"mainDeck",pageLowestPrice:5.24,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b5128bc0b4-0c49l-8x2y7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Fera Interior",enrichment:{name:"Beast Within",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"400b43aa-c1d2-4435-b863-061f43889422",imageUrl:"https://cards.scryfall.io/normal/front/4/0/400b43aa-c1d2-4435-b863-061f43889422.jpg?1783903232"},enrichmentStatus:"ok"},{id:"demo-card-57",name:"Putrefy",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68eb51314-l06ko-rcapj-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Putrificar",enrichment:{name:"Putrefy",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc.jpg?1783904538"},enrichmentStatus:"ok"},{id:"demo-card-58",name:"Thirst for Discovery",quantity:1,zone:"mainDeck",pageLowestPrice:.39,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479876/6182cfc54c821-estij-s1h82-20362979276182cfc54c865.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Descoberta",enrichment:{name:"Thirst for Discovery",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1ea179e9-9c0d-46c1-9ee8-60be68e1f79c",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ea179e9-9c0d-46c1-9ee8-60be68e1f79c.jpg?1783924880"},enrichmentStatus:"ok"},{id:"demo-card-59",name:"Windfall",quantity:1,zone:"mainDeck",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dac7cc5a3a-rbmz6-zxb2r-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sorte Inesperada",enrichment:{name:"Windfall",typeLine:"Sorcery",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ce7113b-08f7-4584-b65f-a7b5caa90c2f",imageUrl:"https://cards.scryfall.io/normal/front/9/c/9ce7113b-08f7-4584-b65f-a7b5caa90c2f.jpg?1783911933"},enrichmentStatus:"ok"},{id:"demo-card-60",name:"Thirst for Identity",quantity:1,zone:"mainDeck",pageLowestPrice:.13,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696142e0663fe-4xvnb-crev4-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Thirst for Identity",enrichment:{name:"Thirst for Identity",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"c3949f8c-d1c5-45c2-80ed-a57f4f9af86e",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3949f8c-d1c5-45c2-80ed-a57f4f9af86e.jpg?1783904479"},enrichmentStatus:"ok"},{id:"demo-card-61",name:"Fact or Fiction",quantity:1,zone:"mainDeck",pageLowestPrice:.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480300/64e7a240d6b2b-jzy5w-e6z3g-185354827564e7a240d6b6a.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"Fato ou Fic\xE7\xE3o",enrichment:{name:"Fact or Fiction",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"04588d2f-9e90-4f83-b85e-67e4bc222a62",imageUrl:"https://cards.scryfall.io/normal/front/0/4/04588d2f-9e90-4f83-b85e-67e4bc222a62.jpg?1783915701"},enrichmentStatus:"ok"},{id:"demo-card-62",name:"Jarad's Orders",quantity:1,zone:"mainDeck",pageLowestPrice:1.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/326/62714f6edb704-50djm-yns81-145543165562714f6edb74b.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Ordens de Jarad",enrichment:{name:"Jarad's Orders",typeLine:"Sorcery",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"c59171ce-7dc6-4dd9-a124-3c2c3028d93d",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c59171ce-7dc6-4dd9-a124-3c2c3028d93d.jpg?1783940337"},enrichmentStatus:"ok"},{id:"demo-card-63",name:"Diabolic Tutor",quantity:1,zone:"mainDeck",pageLowestPrice:2.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dad026d2e6-nxh97-dplxg-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B","B"],pageNamePt:"Tutor Diab\xF3lico",enrichment:{name:"Diabolic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d650dd8c-edd8-44e4-ae95-aaaf84557a72",imageUrl:"https://cards.scryfall.io/normal/front/d/6/d650dd8c-edd8-44e4-ae95-aaaf84557a72.jpg?1783936288"},enrichmentStatus:"ok"},{id:"demo-card-64",name:"Harmonized Crescendo",quantity:1,zone:"mainDeck",pageLowestPrice:1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d729101702-1mxdo-4rlqb-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["4","U","U"],pageNamePt:"Harmonized Crescendo",enrichment:{name:"Harmonized Crescendo",typeLine:"Instant",colorIdentity:["U"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"2715e0c0-9913-4bea-9a42-ad1164f6130a",imageUrl:"https://cards.scryfall.io/normal/front/2/7/2715e0c0-9913-4bea-9a42-ad1164f6130a.jpg?1783904488"},enrichmentStatus:"ok"},{id:"demo-card-65",name:"Kindred Dominance",quantity:1,zone:"mainDeck",pageLowestPrice:19.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1168ee48e-295zn-wvrj7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["5","B","B"],pageNamePt:"Domin\xE2ncia da Estirpe",enrichment:{name:"Kindred Dominance",typeLine:"Sorcery",colorIdentity:["B"],cmc:7,layout:"normal",legalInCommander:!0,scryfallId:"f6cd7c08-f5d4-4bdc-a254-809d900b0fc3",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f6cd7c08-f5d4-4bdc-a254-809d900b0fc3.jpg?1783903243"},enrichmentStatus:"ok"},{id:"demo-card-66",name:"Dig Through Time",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd914f13066-l309u-s5bk7-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["6","U","U"],pageNamePt:"Revirar o Tempo",enrichment:{name:"Dig Through Time",typeLine:"Instant",colorIdentity:["U"],cmc:8,layout:"normal",legalInCommander:!0,scryfallId:"020939d6-72f0-4aa0-9ac2-d16cc896cd7f",imageUrl:"https://cards.scryfall.io/normal/front/0/2/020939d6-72f0-4aa0-9ac2-d16cc896cd7f.jpg?1783903792"},enrichmentStatus:"ok"},{id:"demo-card-67",name:"Sol Ring",quantity:1,zone:"mainDeck",pageLowestPrice:7.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e060f84-sencv-to1e9-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["1"],pageNamePt:"Anel Solar",enrichment:{name:"Sol Ring",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"91fdb56b-54d5-4272-8319-505ff987fe9b",imageUrl:"https://cards.scryfall.io/normal/front/9/1/91fdb56b-54d5-4272-8319-505ff987fe9b.jpg?1783903215"},enrichmentStatus:"ok"},{id:"demo-card-68",name:"Swiftfoot Boots",quantity:1,zone:"mainDeck",pageLowestPrice:11.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b128467b04-qug4s-1u5do-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Botas P\xE9-ligeiro",enrichment:{name:"Swiftfoot Boots",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"03f7e9fc-8e59-45c1-90fc-1d04d929b292",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03f7e9fc-8e59-45c1-90fc-1d04d929b292.jpg?1785759388"},enrichmentStatus:"ok"},{id:"demo-card-69",name:"Lightning Greaves",quantity:1,zone:"mainDeck",pageLowestPrice:24.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1273828fb-g2zxj-6ln8s-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Grevas Faiscantes",enrichment:{name:"Lightning Greaves",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b61634ae-05be-4b56-8ebb-9d4ade902e42",imageUrl:"https://cards.scryfall.io/normal/front/b/6/b61634ae-05be-4b56-8ebb-9d4ade902e42.jpg?1783903217"},enrichmentStatus:"ok"},{id:"demo-card-70",name:"Arcane Signet",quantity:1,zone:"mainDeck",pageLowestPrice:4.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90dea71cc-zfsq6-2lsrw-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["2"],pageNamePt:"Sinete Arcano",enrichment:{name:"Arcane Signet",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd.jpg?1783903222"},enrichmentStatus:"ok"},{id:"demo-card-71",name:"Umbral Mantle",quantity:1,zone:"mainDeck",pageLowestPrice:36.79,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/186/5f424339d123d-3o9md4-r6cyk9-eda80a3d5b344bc40f3bc04f65b7a357.jpg",pageManaCostSymbols:["3"],pageNamePt:"Manto Umbral",enrichment:{name:"Umbral Mantle",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"10e35711-aec9-4024-a2a6-9efff8c71df2",imageUrl:"https://cards.scryfall.io/normal/front/1/0/10e35711-aec9-4024-a2a6-9efff8c71df2.jpg?1783942708"},enrichmentStatus:"ok"},{id:"demo-card-72",name:"Wirewood Lodge",quantity:1,zone:"mainDeck",pageLowestPrice:15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/205/5f424345c959f-c06b39-6bl8fz-6faa8040da20ef399b63a72d0e4ab575.jpg",pageNamePt:"Cabana de Wirewood",enrichment:{name:"Wirewood Lodge",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"15a92571-1409-40c3-84c3-da01d6f1b104",imageUrl:"https://cards.scryfall.io/normal/front/1/5/15a92571-1409-40c3-84c3-da01d6f1b104.jpg?1783938770"},enrichmentStatus:"ok"},{id:"demo-card-73",name:"Path of Ancestry",quantity:1,zone:"mainDeck",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1362955f3-kbwmc-hl2wv-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Caminho da Ascend\xEAncia",enrichment:{name:"Path of Ancestry",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b1aaa7b0-1cac-4a92-b880-7ef1ac00618f",imageUrl:"https://cards.scryfall.io/normal/front/b/1/b1aaa7b0-1cac-4a92-b880-7ef1ac00618f.jpg?1785759407"},enrichmentStatus:"ok"},{id:"demo-card-74",name:"Woodland Cemetery",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92dece4c0-3wv0a-lfc7u-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Cemit\xE9rio da Floresta",enrichment:{name:"Woodland Cemetery",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8",imageUrl:"https://cards.scryfall.io/normal/front/4/d/4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8.jpg?1783903713"},enrichmentStatus:"ok"},{id:"demo-card-75",name:"Yavimaya Coast",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92e070809-6jy71-rz7kp-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Costa de Yavimaya",enrichment:{name:"Yavimaya Coast",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f4c1500b-1f4c-4d33-810c-25e3bb0a4666",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f4c1500b-1f4c-4d33-810c-25e3bb0a4666.jpg?1783903712"},enrichmentStatus:"ok"},{id:"demo-card-76",name:"Elven Passage",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db14f602-olw7t-sv758-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elven Passage",enrichment:{name:"Elven Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dd1fd2ab-2565-4798-a832-fc849df82f74",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd1fd2ab-2565-4798-a832-fc849df82f74.jpg?1785323319"},enrichmentStatus:"ok"},{id:"demo-card-77",name:"Elvenking's Halls",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db2ceca0-es14d-peqbd-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elvenking's Halls",enrichment:{name:"Elvenking's Halls",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"cd477096-41b1-4907-9cb3-852cb22c9ba2",imageUrl:"https://cards.scryfall.io/normal/front/c/d/cd477096-41b1-4907-9cb3-852cb22c9ba2.jpg?1785323590"},enrichmentStatus:"ok"},{id:"demo-card-78",name:"Forest",quantity:6,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f4244313d7fe-tbduo7-zfwcpv-cee631121c2ec9232f3a2f028ad5c89b.jpg",pageNamePt:"Floresta",enrichment:{name:"Forest",typeLine:"Basic Land \u2014 Forest",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dce15387-4114-4b3e-91aa-5b42b45c44ac",imageUrl:"https://cards.scryfall.io/normal/front/d/c/dce15387-4114-4b3e-91aa-5b42b45c44ac.jpg?1785981675"},enrichmentStatus:"ok"},{id:"demo-card-79",name:"Island",quantity:5,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424431e5c5b-5xrhej-hu0a89-5b69b9cb83065d403869739ae7f0995e.jpg",pageNamePt:"Ilha",enrichment:{name:"Island",typeLine:"Basic Land \u2014 Island",colorIdentity:["U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f3cc07cd-cc79-4745-b0b7-eade60175cc3",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3cc07cd-cc79-4745-b0b7-eade60175cc3.jpg?1785981645"},enrichmentStatus:"ok"},{id:"demo-card-80",name:"Tangled Islet",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92c999a0a-ur17g-01gcz-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Ilhota Emaranhada",enrichment:{name:"Tangled Islet",typeLine:"Land \u2014 Forest Island",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"bb1920f1-aab3-4066-8be9-029102886d03",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bb1920f1-aab3-4066-8be9-029102886d03.jpg?1783903717"},enrichmentStatus:"ok"},{id:"demo-card-81",name:"Vineglimmer Snarl",quantity:1,zone:"mainDeck",pageLowestPrice:1.54,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92d82bc0a-g40zm-0ugkh-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Liame da Luminovinha",enrichment:{name:"Vineglimmer Snarl",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"445bd162-b523-45f4-83d0-ffc702fc1fac",imageUrl:"https://cards.scryfall.io/normal/front/4/4/445bd162-b523-45f4-83d0-ffc702fc1fac.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-82",name:"Swamp",quantity:4,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424436a658a-0okjn9-47a69p-b337e84de8752b27eda3a12363109e80.jpg",pageNamePt:"P\xE2ntano",enrichment:{name:"Swamp",typeLine:"Basic Land \u2014 Swamp",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b7387103-1df1-4fd0-9e91-1544509792c7",imageUrl:"https://cards.scryfall.io/normal/front/b/7/b7387103-1df1-4fd0-9e91-1544509792c7.jpg?1785981659"},enrichmentStatus:"ok"},{id:"demo-card-83",name:"Rogue's Passage",quantity:1,zone:"mainDeck",pageLowestPrice:1.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92b762dc2-jq4au-7jl3p-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Passagem do Ladino",enrichment:{name:"Rogue's Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4493b62b-f354-47ff-9dcf-cc6e29de77c6",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4493b62b-f354-47ff-9dcf-cc6e29de77c6.jpg?1785497634"},enrichmentStatus:"ok"},{id:"demo-card-84",name:"Hinterland Harbor",quantity:1,zone:"mainDeck",pageLowestPrice:3.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b135c63659-7h1ny-xhcqa-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Porto do Interior",enrichment:{name:"Hinterland Harbor",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"892451a1-5527-4857-84f8-62028d147489",imageUrl:"https://cards.scryfall.io/normal/front/8/9/892451a1-5527-4857-84f8-62028d147489.jpg?1783903199"},enrichmentStatus:"ok"},{id:"demo-card-85",name:"Llanowar Wastes",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd929bbb94b-a4dil-ofsw3-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Regi\xF5es Agrestes de Llanowar",enrichment:{name:"Llanowar Wastes",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"266316d3-3bbc-4283-aab8-69629855909f",imageUrl:"https://cards.scryfall.io/normal/front/2/6/266316d3-3bbc-4283-aab8-69629855909f.jpg?1783903726"},enrichmentStatus:"ok"},{id:"demo-card-86",name:"Temple of Mystery",quantity:1,zone:"mainDeck",pageLowestPrice:.47,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92ce8451f-x25ms-6qwf5-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Templo do Mist\xE9rio",enrichment:{name:"Temple of Mystery",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"258077cf-edef-40fe-ab46-03c965ebe990",imageUrl:"https://cards.scryfall.io/normal/front/2/5/258077cf-edef-40fe-ab46-03c965ebe990.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-87",name:"Evolving Wilds",quantity:1,zone:"mainDeck",pageLowestPrice:.06,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b134dd0286-9az3v-w5ybi-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Terras em Desenvolvimento",enrichment:{name:"Evolving Wilds",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"c0318a48-30e4-4ef7-be3d-5e561c5ce428",imageUrl:"https://cards.scryfall.io/normal/front/c/0/c0318a48-30e4-4ef7-be3d-5e561c5ce428.jpg?1783903203"},enrichmentStatus:"ok"},{id:"demo-card-88",name:"Command Tower",quantity:1,zone:"mainDeck",pageLowestPrice:1.57,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e1ecee6-mqrtn-i3tse-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Torre de Comando",enrichment:{name:"Command Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"0548fb60-c843-4f8f-a029-6f10efc63a41",imageUrl:"https://cards.scryfall.io/normal/front/0/5/0548fb60-c843-4f8f-a029-6f10efc63a41.jpg?1783903206"},enrichmentStatus:"ok"},{id:"demo-card-89",name:"Analyze the Pollen",quantity:1,zone:"maybeboard",pageLowestPrice:2.52,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480392/65a6ec043713c-l2pxs-gwyih-c30f2eb234aa0038a1a2f2d3f9ea5c9c.jpg",pageManaCostSymbols:["G"],pageNamePt:"Analisar o P\xF3len",enrichment:{name:"Analyze the Pollen",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"5563967f-09fd-4ccf-8892-4dd0c2544c98",imageUrl:"https://cards.scryfall.io/normal/front/5/5/5563967f-09fd-4ccf-8892-4dd0c2544c98.jpg?1783912872"},enrichmentStatus:"ok"},{id:"demo-card-90",name:"Elves of Deep Shadow",quantity:1,zone:"maybeboard",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/225/5f424367c7f30-lytngh-aeksl5-87f5dbd386107733b6e9c28afac2fd25.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos das Sombras Profundas",enrichment:{name:"Elves of Deep Shadow",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6040ba5e-7042-4095-9000-89bcb8ce1ea6",imageUrl:"https://cards.scryfall.io/normal/front/6/0/6040ba5e-7042-4095-9000-89bcb8ce1ea6.jpg?1783940403"},enrichmentStatus:"ok"},{id:"demo-card-91",name:"Turn the Earth",quantity:1,zone:"maybeboard",pageLowestPrice:.3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479864/61378f0a0d10b-v8o5g-7rsa5-14673340061378f0a0d14a.jpg",pageManaCostSymbols:["G"],pageNamePt:"Revirar a Terra",enrichment:{name:"Turn the Earth",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"34076a93-9e8f-45d4-a1d7-31f40210a5b6",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34076a93-9e8f-45d4-a1d7-31f40210a5b6.jpg?1783925569"},enrichmentStatus:"ok"},{id:"demo-card-92",name:"Autumn's Veil",quantity:1,zone:"maybeboard",pageLowestPrice:2.7,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b49df5-o2ftwz-8vg0li-82aa4b0af34c2313a562076992e50aa3.jpg",pageManaCostSymbols:["G"],pageNamePt:"V\xE9u do Outono",enrichment:{name:"Autumn's Veil",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"b911fee0-c30b-4d68-a9e2-61c40ece68b0",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b911fee0-c30b-4d68-a9e2-61c40ece68b0.jpg?1783941063"},enrichmentStatus:"ok"},{id:"demo-card-93",name:"Auroral Procession",quantity:1,zone:"maybeboard",pageLowestPrice:.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480677/67dc631e7718c-e3mgl-vid1f-a9023aa77338fee36e1df9aa24ccc360.jpg",pageManaCostSymbols:["G","U"],pageNamePt:"Auroral Procession",enrichment:{name:"Auroral Procession",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"672f94ad-65d6-4c7d-925d-165ef264626f",imageUrl:"https://cards.scryfall.io/normal/front/6/7/672f94ad-65d6-4c7d-925d-165ef264626f.jpg?1783907327"},enrichmentStatus:"ok"},{id:"demo-card-94",name:"Urborg Elf",quantity:1,zone:"maybeboard",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/209/5f42435d76b8d-g7sy0w-gwry02-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Elfo de Urborg",enrichment:{name:"Urborg Elf",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1d8521bf-d026-4d26-831e-a2f253307c93",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8521bf-d026-4d26-831e-a2f253307c93.jpg?1783945338"},enrichmentStatus:"ok"},{id:"demo-card-95",name:"Marvin, Murderous Mimic",quantity:1,zone:"maybeboard",pageLowestPrice:18.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480556/66e0798cc0f0c-by5mx-wh481-09903de95ca8edf872f080cad8185917.jpg",pageManaCostSymbols:["2"],pageNamePt:"Marvin, Murderous Mimic",enrichment:{name:"Marvin, Murderous Mimic",typeLine:"Legendary Artifact Creature \u2014 Toy",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"66898970-b99b-48f2-9240-68c301c95500",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66898970-b99b-48f2-9240-68c301c95500.jpg?1783909431"},enrichmentStatus:"ok"},{id:"demo-card-96",name:"Lively Dirge",quantity:1,zone:"maybeboard",pageLowestPrice:16.71,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480447/6605ba84c92b4-x2dsq-ikoyx-8b7348065e7b65eeacb807363ff9592c.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"N\xEAnia Animada",enrichment:{name:"Lively Dirge",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"0c35a0d3-12f7-46f3-a6b3-02a490d45ca0",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0c35a0d3-12f7-46f3-a6b3-02a490d45ca0.jpg?1783911831"},enrichmentStatus:"ok"},{id:"demo-card-97",name:"Ripples of Undeath",quantity:1,zone:"maybeboard",pageLowestPrice:34.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66563cc94ae74-pj6na-swgxa-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Ondula\xE7\xF5es de Morte-Vida",enrichment:{name:"Ripples of Undeath",typeLine:"Enchantment",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a201d1bc-e3fe-4f59-bd48-3683996ac308",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a201d1bc-e3fe-4f59-bd48-3683996ac308.jpg?1783911276"},enrichmentStatus:"ok"},{id:"demo-card-98",name:"Likeness Looter",quantity:1,zone:"maybeboard",pageLowestPrice:9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480293/64dfb3635755b-oi3ef-2x0i9-60163185064dfb363575a6.jpg",pageManaCostSymbols:["U","B"],pageNamePt:"Saqueador de Semblantes",enrichment:{name:"Likeness Looter",typeLine:"Creature \u2014 Faerie Shapeshifter",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"2957472a-825e-4904-b7e8-62bef1cb432d",imageUrl:"https://cards.scryfall.io/normal/front/2/9/2957472a-825e-4904-b7e8-62bef1cb432d.jpg?1783915070"},enrichmentStatus:"ok"},{id:"demo-card-99",name:"Fauna Shaman",quantity:1,zone:"maybeboard",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480040/63656666720b6-6nsm9-bv5at-105385685163656666720fa.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Xam\xE3 da Fauna",enrichment:{name:"Fauna Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b8b906eb-3223-474c-9b74-eda2c280f9c5",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b8b906eb-3223-474c-9b74-eda2c280f9c5.jpg?1783920047"},enrichmentStatus:"ok"},{id:"demo-card-100",name:"Bridgeworks Battle",quantity:1,zone:"maybeboard",pageLowestPrice:3.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/6650e0e290066-b7v4m-l21n5-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Batalha na Ponte Suspensa",enrichment:{name:"Bridgeworks Battle // Tanglespan Bridgeworks",typeLine:"Sorcery // Land",colorIdentity:["G"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"ebef3db0-2b58-4581-a79c-fbca9a059e63",imageUrl:"https://cards.scryfall.io/normal/front/e/b/ebef3db0-2b58-4581-a79c-fbca9a059e63.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-101",name:"Confounding Riddle",quantity:1,zone:"maybeboard",pageLowestPrice:.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480326/653c004cb47c8-6mxya-91zwm-e3bebab5af4cf841773e957a08c286d6.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Charada Confusa",enrichment:{name:"Confounding Riddle",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"f2ae23db-c391-402c-9568-65447cada66e",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f2ae23db-c391-402c-9568-65447cada66e.jpg?1783913798"},enrichmentStatus:"ok"},{id:"demo-card-102",name:"Thirst for Meaning",quantity:1,zone:"maybeboard",pageLowestPrice:.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66e09c28c2f1b-6mvea-dojfr-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Significado",enrichment:{name:"Thirst for Meaning",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"b91bd773-b36b-4a7a-a9e4-3a07cff90646",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b91bd773-b36b-4a7a-a9e4-3a07cff90646.jpg?1783909622"},enrichmentStatus:"ok"},{id:"demo-card-103",name:"Dark Tutelage",quantity:1,zone:"maybeboard",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b35eee-ym4etd-5u6plq-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Tutela Sombria",enrichment:{name:"Dark Tutelage",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ec3dd9f-3969-4fd7-97f7-e9868eb19a64",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9ec3dd9f-3969-4fd7-97f7-e9868eb19a64.jpg?1783941817"},enrichmentStatus:"ok"},{id:"demo-card-104",name:"Silundi Vision",quantity:1,zone:"maybeboard",pageLowestPrice:4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479816/5f5657febce7f-l9whf-janc5-17443137605f5657febcec8.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Vis\xE3o de Silundi",enrichment:{name:"Silundi Vision // Silundi Isle",typeLine:"Instant // Land",colorIdentity:["U"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"11568cdf-6148-494c-8b98-f5ca5797d775",imageUrl:"https://cards.scryfall.io/normal/front/1/1/11568cdf-6148-494c-8b98-f5ca5797d775.jpg?1783929393"},enrichmentStatus:"ok"},{id:"demo-card-105",name:"Oakhame Adversary",quantity:1,zone:"maybeboard",pageLowestPrice:.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db21d9eefa-fq71c-r8ct3-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Advers\xE1rio de Carvalh\xE2ndia",enrichment:{name:"Oakhame Adversary",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"9fb4e77f-e189-4ad3-9fca-8da04289e396",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fb4e77f-e189-4ad3-9fca-8da04289e396.jpg?1783932606"},enrichmentStatus:"ok"},{id:"demo-card-106",name:"Gifts Ungiven",quantity:1,zone:"maybeboard",pageLowestPrice:20,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b1dfdcd6b95-4y1vu-q24yo-213157069562b1dfdcd6bde.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"D\xE1diva Retirada",enrichment:{name:"Gifts Ungiven",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"cc950b6c-0346-4939-b36b-9f10a75f7a32",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc950b6c-0346-4939-b36b-9f10a75f7a32.jpg?1783921916"},enrichmentStatus:"ok"},{id:"demo-card-107",name:"Final Parting",quantity:1,zone:"maybeboard",pageLowestPrice:5.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480263/64bac362d6605-5ugzv-gurhi-134797155264bac362d664f.jpg",pageManaCostSymbols:["3","B","B"],pageNamePt:"Despedida Final",enrichment:{name:"Final Parting",typeLine:"Sorcery",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"94f24b7c-4952-4abc-aaba-22a529012468",imageUrl:"https://cards.scryfall.io/normal/front/9/4/94f24b7c-4952-4abc-aaba-22a529012468.jpg?1783915675"},enrichmentStatus:"ok"},{id:"demo-card-108",name:"Izoni, Thousand-Eyed",quantity:1,zone:"maybeboard",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480483/665a046b70729-iyz5a-ldofe-2d207dccf740160b346964cd929616a2.jpg",pageManaCostSymbols:["2","B","B","G","G"],pageNamePt:"Izoni dos Mil Olhos",enrichment:{name:"Izoni, Thousand-Eyed",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"75955b0e-12d6-40ba-aab5-b7b7e2bde121",imageUrl:"https://cards.scryfall.io/normal/front/7/5/75955b0e-12d6-40ba-aab5-b7b7e2bde121.jpg?1783934132"},enrichmentStatus:"ok"}];function Fh(){return jh.map(e=>({...e}))}var Ux=600;function Bh(){let[e,t]=(0,Nt.useState)(()=>Fh()),n=Mh,[r,a]=(0,Nt.useState)(),[o,i]=(0,Nt.useState)(!1),[l,s]=(0,Nt.useState)(!1),[c,m]=(0,Nt.useState)(),u=(0,Nt.useRef)(0),g=(0,Nt.useRef)();(0,Nt.useEffect)(()=>()=>clearTimeout(g.current),[]);function h(){i(!0),m(void 0)}function x(_,k){let b=Ih(e,_,k);if(b.error){a({zone:k,message:b.error});return}a(void 0),h(),t(b.cards)}function v(_,k){h(),t(b=>Dh(b,_,k))}function S(_,k){h(),t(b=>Lh(b,_,k))}function f(_){h(),t(k=>Eh(k,_))}function d(_,k,b){h(),t(L=>Ph(L,_,k,b))}function p(){h(),t(_=>Nh(_))}function y(_,k){u.current+=1;let b={id:`added-${Date.now()}-${u.current}`,name:_.nameSecondary??_.namePrimary,quantity:1,zone:"mainDeck",pageLowestPrice:void 0,pageImageUrl:void 0,pageManaCostSymbols:void 0,pageNamePt:void 0,enrichment:void 0,enrichmentStatus:"not-found"},L=Pd(b.name);L.status==="ok"&&(b.enrichment=L.card,b.enrichmentStatus="ok",b.pageManaCostSymbols=L.card.manaCost);let D=Sh(e,b,k,n.singleton);return D.kind!=="added"?(a({zone:k,message:D.message}),D.kind):(h(),a(void 0),t(D.cards),D.kind)}function C(){s(!0),g.current=setTimeout(()=>{s(!1),i(!1),m("Deck salvo (simula\xE7\xE3o)")},Ux)}return{cards:e,pageStatus:"ok",format:n,zoneError:r,isDirty:o,saving:l,saveNotice:c,moveCard:x,setQuantity:v,setPrice:S,removeCard:f,reorderWithinGroup:d,clearCustomOrder:p,addCard:y,save:C}}var qh=N(Y(),1);function Ox(e){return e==="comandante"||e==="comandanteParceiro"?"mainDeck":e}var jx=["sideboard","maybeboard"];function Gh(){let[e,t]=(0,qh.useState)(()=>new Set(jx));function n(a){t(o=>{let i=new Set(o);return i.has(a)?i.delete(a):i.add(a),i})}function r(a){let o=Ox(a);t(i=>{if(!i.has(o))return i;let l=new Set(i);return l.delete(o),l})}return{collapsedZones:e,toggleZoneCollapsed:n,expandZoneOf:r}}var $=N(M(),1);function Vh(){let{cards:e,format:t,zoneError:n,moveCard:r,setQuantity:a,setPrice:o,removeCard:i,reorderWithinGroup:l,clearCustomOrder:s,addCard:c,isDirty:m,saving:u,saveNotice:g,save:h}=Bh(),x="en",[v,S]=(0,yt.useState)("list"),[f,d]=(0,yt.useState)("type"),[p,y]=(0,yt.useState)("cmc"),[C,_]=(0,yt.useState)(da),[k,b]=(0,yt.useState)(),{collapsedZones:L,toggleZoneCollapsed:D,expandZoneOf:P}=Gh(),[z,F]=(0,yt.useState)(),Se=(0,yt.useCallback)(()=>F(void 0),[]),Ue=mg(),vt=(0,yt.useRef)(!1),pe=(0,yt.useCallback)((ne,O,Vt)=>{vt.current||F({card:ne,x:O,y:Vt})},[]),bt=Mg(e,t),{budget:Oe,legality:W}=bt,We=e.some(ne=>ne.customOrder!==void 0);function ge(ne){vt.current=!0,b(ne.active.data.current?.card)}function it(ne,O){r(ne,O),P(O)}function Gt(ne){vt.current=!1,b(void 0);let O=Cg(ne,e,f,p,x,_o(ne.active.rect?.current?.translated,ne.over?.rect,wd(v)));O.kind==="move"?(it(O.cardId,O.toZone),O.place&&l(O.place.groupingAxis,O.place.groupKey,O.place.orderedCardIds)):O.kind==="reorder"&&l(O.groupingAxis,O.groupKey,O.orderedCardIds)}return(0,$.jsxs)("div",{className:"lmde-tab",children:[(0,$.jsxs)("header",{className:"lmde-tab__header",children:[(0,$.jsx)("h1",{className:"lmde-tab__wordmark",children:"Deckbuilder Enhancer"}),(0,$.jsx)("span",{className:"lmde-demo__badge",children:"Live Demo"})]}),(0,$.jsxs)("div",{className:"lmde-deckbar",children:[(0,$.jsxs)("div",{className:"lmde-deckbar__title",children:[(0,$.jsx)("span",{className:"lmde-deckbar__name",children:"Deck de demonstra\xE7\xE3o"}),(0,$.jsx)("span",{className:"lmde-deckbar__format",children:t.label})]}),(0,$.jsxs)("div",{className:"lmde-deckbar__checks",children:[(0,$.jsx)(fh,{budget:bt.budget,value:bt.value}),(0,$.jsx)(ch,{legality:W,format:t})]}),m&&(0,$.jsx)("span",{className:"lmde-tab__unsaved",role:"status",children:u?"Salvando\u2026":"Altera\xE7\xF5es n\xE3o salvas"}),!m&&g&&(0,$.jsx)("span",{className:"lmde-tab__saved",role:"status",children:g}),(0,$.jsx)("button",{type:"button",className:"lmde-tab__save",disabled:!m||u,title:m?"Simula salvar este deck (a demonstra\xE7\xE3o n\xE3o grava nada)":"Nenhuma altera\xE7\xE3o para salvar",onClick:h,children:u?"Salvando\u2026":"Salvar"})]}),(0,$.jsxs)("div",{className:"lmde-tab__body",children:[(0,$.jsx)(lh,{filter:C,onFilterChange:_,viewMode:v,onViewModeChange:S,groupingAxis:f,onGroupingAxisChange:d,sortAxis:p,onSortAxisChange:ne=>{ne!==p&&We&&s(),y(ne)},showResync:We,onResync:()=>{We&&s()},search:(0,$.jsx)(kh,{onShowOriginal:()=>{},onAdd:(ne,O)=>{let Vt=c(ne,O);return Vt==="added"&&P(O),Vt},search:Uh,deckCards:e,lookupCards:Oh})}),(0,$.jsxs)(ag,{sensors:Ue,collisionDetection:lg,onDragStart:ge,onDragEnd:Gt,onDragCancel:()=>{vt.current=!1,b(void 0)},children:[(0,$.jsx)(oh,{cards:e,zoneError:n,illegalCardIds:W.illegalCardIds,isDeckOverBudget:Oe?.isOverCap??!1,viewMode:v,groupingAxis:f,sortAxis:p,sortNameLanguage:x,nameLanguage:x,filter:C,collapsedZones:L,hasCommander:t.cardCountCap!==void 0,onToggleCollapse:D,onQuantityChange:a,onRemoveCard:i,onPriceChange:o,onCardContextMenu:pe}),(0,$.jsx)(cg,{}),(0,$.jsx)(ig,{dropAnimation:null,children:k&&(v!=="list"?(0,$.jsx)(Dl,{card:k,nameLanguage:x,variant:kd(v),dragOverlay:!0,className:"lmde-drag-overlay"}):(0,$.jsx)(Il,{card:k,nameLanguage:x,dragOverlay:!0,className:"lmde-drag-overlay"}))})]})]}),z&&(0,$.jsx)(qg,{card:z.card,x:z.x,y:z.y,nameLanguage:x,onMove:it,onRemove:i,onQuantityChange:a,onClose:Se})]})}var $h=`/*\r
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
`;var Qh=N(M(),1),Zh=document.createElement("style");Zh.textContent=$h;document.head.appendChild(Zh);var Wh=document.getElementById("root");Wh&&(0,Hh.createRoot)(Wh).render((0,Qh.jsx)(Vh,{}));})();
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
