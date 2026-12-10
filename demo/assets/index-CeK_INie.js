var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},s=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=s((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},ee=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function te(e,t){return E(e.type,t,e.props)}function ne(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function D(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var re=/\/+/g;function ie(e,t){return typeof e==`object`&&e&&e.key!=null?D(``+e.key):t.toString(36)}function O(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function k(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,k(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ie(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(re,`$&/`)+`/`),k(o,r,i,``,function(e){return e})):o!=null&&(ne(o)&&(o=te(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(re,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ie(a,u),c+=k(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ie(a,u++),c+=k(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return k(O(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function A(e,t,n){if(e==null)return e;var r=[],i=0;return k(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ae(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var oe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function se(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,oe)}catch(e){oe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function ce(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else se(ce.bind(null,e))}var le={map:A,forEach:function(e,t,n){A(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return A(e,function(){t++}),t},toArray:function(e){return A(e,function(e){return e})||[]},only:function(e){if(!ne(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=le,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=ce,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ee.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ee.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ne,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ae}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=se,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.1`})),d=s(((e,t)=>{t.exports=u()})),f=s((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,te());else{var t=n(l);t!==null&&re(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function ee(){return g?!0:!(e.unstable_now()-T<w)}function E(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ee());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&re(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?te():S=!1}}}var te;if(typeof y==`function`)te=function(){y(E)};else if(typeof MessageChannel<`u`){var ne=new MessageChannel,D=ne.port2;ne.port1.onmessage=E,te=function(){D.postMessage(null)}}else te=function(){_(E,0)};function re(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,re(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,te()))),r},e.unstable_shouldYield=ee,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),p=s(((e,t)=>{t.exports=f()})),m=s((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),h=s(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=s((e=>{var t=p(),n=d(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function u(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f(e),t!==null)return t;e=e.sibling}return null}function m(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&m(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ee(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var E=Object.assign,te=Symbol.for(`react.element`),ne=Symbol.for(`react.transitional.element`),D=Symbol.for(`react.portal`),re=Symbol.for(`react.fragment`),ie=Symbol.for(`react.strict_mode`),O=Symbol.for(`react.profiler`),k=Symbol.for(`react.consumer`),A=Symbol.for(`react.context`),ae=Symbol.for(`react.forward_ref`),oe=Symbol.for(`react.suspense`),se=Symbol.for(`react.suspense_list`),ce=Symbol.for(`react.memo`),le=Symbol.for(`react.lazy`),ue=Symbol.for(`react.activity`),de=Symbol.for(`react.legacy_hidden`),fe=Symbol.for(`react.memo_cache_sentinel`),pe=Symbol.for(`react.view_transition`),me=Symbol.for(`react.recoverable`),he=Symbol.iterator;function ge(e){return typeof e!=`object`||!e?null:(e=he&&e[he]||e[`@@iterator`],typeof e==`function`?e:null)}var _e=Symbol.for(`react.client.reference`);function ve(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===_e?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case re:return`Fragment`;case O:return`Profiler`;case ie:return`StrictMode`;case oe:return`Suspense`;case se:return`SuspenseList`;case ue:return`Activity`;case pe:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case D:return`Portal`;case A:return e.displayName||`Context`;case k:return(e._context.displayName||`Context`)+`.Consumer`;case ae:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case ce:return t=e.displayName||null,t===null?ve(e.type)||`Memo`:t;case le:t=e._payload,e=e._init;try{return ve(e(t))}catch{}}return null}var ye=Array.isArray,j=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,M=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,be={pending:!1,data:null,method:null,action:null},xe=[],N=-1;function Se(e){return{current:e}}function Ce(e){0>N||(e.current=xe[N],xe[N]=null,N--)}function we(e,t){N++,xe[N]=e.current,e.current=t}var Te=Se(null),Ee=Se(null),De=Se(null),Oe=Se(null);function ke(e,t){switch(we(De,t),we(Ee,e),we(Te,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?dp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=dp(t),e=fp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Ce(Te),we(Te,e)}function Ae(){Ce(Te),Ce(Ee),Ce(De)}function je(e){var t=e.memoizedState;t!==null&&(ch._currentValue=t.memoizedState,we(Oe,e)),t=Te.current;var n=fp(t,e.type);t!==n&&(we(Ee,e),we(Te,n))}function Me(e){Ee.current===e&&(Ce(Te),Ce(Ee)),Oe.current===e&&(Ce(Oe),ch._currentValue=be)}var Ne,Pe;function Fe(e){if(Ne===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ne=t&&t[1]||``,Pe=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ne+e+Pe}var Ie=!1;function Le(e,t){if(!e||Ie)return``;Ie=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ie=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Fe(n):``}function Re(e,t){switch(e.tag){case 26:case 27:case 5:return Fe(e.type);case 16:return Fe(`Lazy`);case 13:return e.child!==t&&t!==null?Fe(`Suspense Fallback`):Fe(`Suspense`);case 19:return Fe(`SuspenseList`);case 0:case 15:return Le(e.type,!1);case 11:return Le(e.type.render,!1);case 1:return Le(e.type,!0);case 31:return Fe(`Activity`);case 30:return Fe(`ViewTransition`);default:return``}}function ze(e){try{var t=``,n=null;do t+=Re(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Be=Object.prototype.hasOwnProperty,Ve=t.unstable_scheduleCallback,He=t.unstable_cancelCallback,Ue=t.unstable_shouldYield,We=t.unstable_requestPaint,Ge=t.unstable_now,Ke=t.unstable_getCurrentPriorityLevel,qe=t.unstable_ImmediatePriority,Je=t.unstable_UserBlockingPriority,Ye=t.unstable_NormalPriority,Xe=t.unstable_LowPriority,Ze=t.unstable_IdlePriority,Qe=t.log,$e=t.unstable_setDisableYieldValue,et=null,tt=null;function nt(e){if(typeof Qe==`function`&&$e(e),tt&&typeof tt.setStrictMode==`function`)try{tt.setStrictMode(et,e)}catch{}}var rt=Math.clz32?Math.clz32:ot,it=Math.log,at=Math.LN2;function ot(e){return e>>>=0,e===0?32:31-(it(e)/at|0)|0}var st=256,ct=262144,lt=4194304;function ut(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function dt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=ut(n))):i=ut(o):i=ut(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=ut(n))):i=ut(o)):i=ut(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function ft(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function pt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-rt(n),i=1<<r;t|=e[r],n&=~i}return t}function mt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function ht(){var e=lt;return lt<<=1,!(lt&62914560)&&(lt=4194304),e}function gt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function _t(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function vt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-rt(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&yt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function yt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-rt(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function bt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-rt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function xt(e,t){var n=t&-t;return n=n&42?1:St(n),(n&(e.suspendedLanes|t))===0?n:0}function St(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Ct(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function wt(){var e=M.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function Tt(e,t){var n=M.p;try{return M.p=e,t()}finally{M.p=n}}var Et=Math.random().toString(36).slice(2),Dt=`__reactFiber$`+Et,Ot=`__reactProps$`+Et,kt=`__reactContainer$`+Et,At=`__reactEvents$`+Et,jt=`__reactListeners$`+Et,Mt=`__reactHandles$`+Et,Nt=`__reactResources$`+Et,Pt=`__reactMarker$`+Et,Ft=`__reactLoad$`+Et;function It(e){delete e[Dt],delete e[Ot],delete e[jt],delete e[Mt]}function Lt(e){var t;if(t=e[Dt])return t;for(var n=e.parentNode;n;){if(t=n[kt]||n[Dt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=pm(e);e!==null;){if(n=e[Dt])return n;e=pm(e)}return t}e=n,n=e.parentNode}return null}function Rt(e){if(e=e[Dt]||e[kt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function zt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Bt(e){var t=e[Nt];return t||=e[Nt]={hoistableStyles:new Map,hoistableScripts:new Map}}function P(e){e[Pt]=!0}function Vt(e){e[Ft]=void 0}var Ht=new Set,Ut={};function Wt(e,t){Gt(e,t),Gt(e+`Capture`,t)}function Gt(e,t){for(Ut[e]=t,e=0;e<t.length;e++)Ht.add(t[e])}var Kt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),qt={},Jt={};function Yt(e){return Be.call(Jt,e)?!0:Be.call(qt,e)?!1:Kt.test(e)?Jt[e]=!0:(qt[e]=!0,!1)}var F=!1;function Xt(){var e=F;return F=!1,e}function Zt(e,t,n){if(Yt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Qt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function $t(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function en(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function tn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function nn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function rn(e){if(!e._valueTracker){var t=tn(e)?`checked`:`value`;e._valueTracker=nn(e,t,``+e[t])}}function an(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=tn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var on=/[\n"\\]/g;function sn(e){return e.replace(on,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function cn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+en(t)):e.value!==``+en(t)&&(e.value=``+en(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):un(e,en(n)):o===`number`&&e.value==t?un(e,en(e.value)):un(e,en(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+en(s):e.removeAttribute(`name`)}function ln(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){rn(e);return}n=n==null?``:``+en(n),t=t==null?n:``+en(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),rn(e)}function un(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function dn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+en(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function fn(e,t,n){t!=null&&(t=``+en(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+en(n)}function pn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ye(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=en(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),rn(e)}function mn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var hn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function gn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||hn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function _n(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,F=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(gn(e,a,r),F=!0)}else for(var o in t)t.hasOwnProperty(o)&&gn(e,o,t[o])}function vn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var yn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),bn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function xn(e){return bn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Sn(){}var Cn=null;function wn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Tn=null,En=null;function Dn(e){var t=Rt(e);if(t&&(e=t.stateNode)){var n=e[Ot]||null;switch(e=t.stateNode,t.type){case`input`:if(cn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+sn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Ot]||null;if(!a)throw Error(i(90));cn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&an(r)}break;case`textarea`:fn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&dn(e,!!n.multiple,t,!1)}}}var On=!1;function kn(e,t,n){if(On)return e(t,n);On=!0;try{return e(t)}finally{if(On=!1,(Tn!==null||En!==null)&&(zd(),Tn&&(t=Tn,e=En,En=Tn=null,Dn(t),e)))for(t=0;t<e.length;t++)Dn(e[t])}}function An(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Ot]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var jn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Mn=!1;if(jn)try{var Nn={};Object.defineProperty(Nn,"passive",{get:function(){Mn=!0}}),window.addEventListener(`test`,Nn,Nn),window.removeEventListener(`test`,Nn,Nn)}catch{Mn=!1}var Pn=null,Fn=null,In=null;function Ln(){if(In)return In;var e,t=Fn,n=t.length,r,i=`value`in Pn?Pn.value:Pn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return In=i.slice(e,1<r?1-r:void 0)}function Rn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function zn(){return!0}function Bn(){return!1}function Vn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?zn:Bn,this.isPropagationStopped=Bn,this}return E(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=zn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=zn)},persist:function(){},isPersistent:zn}),t}var Hn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Un=Vn(Hn),Wn=E({},Hn,{view:0,detail:0}),Gn=Vn(Wn),Kn,qn,Jn,Yn=E({},Wn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ar,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Jn&&(Jn&&e.type===`mousemove`?(Kn=e.screenX-Jn.screenX,qn=e.screenY-Jn.screenY):qn=Kn=0,Jn=e),Kn)},movementY:function(e){return`movementY`in e?e.movementY:qn}}),Xn=Vn(Yn),Zn=Vn(E({},Yn,{dataTransfer:0})),Qn=Vn(E({},Wn,{relatedTarget:0})),$n=Vn(E({},Hn,{animationName:0,elapsedTime:0,pseudoElement:0})),er=Vn(E({},Hn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),tr=Vn(E({},Hn,{data:0})),I={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},nr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},rr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function ir(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=rr[e])?!!t[e]:!1}function ar(){return ir}var or=Vn(E({},Wn,{key:function(e){if(e.key){var t=I[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Rn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?nr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ar,charCode:function(e){return e.type===`keypress`?Rn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Rn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),sr=Vn(E({},Yn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),L=Vn(E({},Hn,{submitter:0})),cr=Vn(E({},Wn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ar})),R=Vn(E({},Hn,{propertyName:0,elapsedTime:0,pseudoElement:0})),lr=Vn(E({},Yn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),ur=Vn(E({},Hn,{newState:0,oldState:0,source:0})),dr=[9,13,27,32],fr=jn&&`CompositionEvent`in window,pr=null;jn&&`documentMode`in document&&(pr=document.documentMode);var mr=jn&&`TextEvent`in window&&!pr,hr=jn&&(!fr||pr&&8<pr&&11>=pr),gr=` `,_r=!1;function vr(e,t){switch(e){case`keyup`:return dr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function yr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var br=!1;function xr(e,t){switch(e){case`compositionend`:return yr(t);case`keypress`:return t.which===32?(_r=!0,gr):null;case`textInput`:return e=t.data,e===gr&&_r?null:e;default:return null}}function Sr(e,t){if(br)return e===`compositionend`||!fr&&vr(e,t)?(e=Ln(),In=Fn=Pn=null,br=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return hr&&t.locale!==`ko`?null:t.data;default:return null}}var Cr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Cr[e.type]:t===`textarea`}function Tr(e,t,n,r){Tn?En?En.push(r):En=[r]:Tn=r,t=Yf(t,`onChange`),0<t.length&&(n=new Un(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Er=null,Dr=null;function Or(e){Hf(e,0)}function kr(e){if(an(zt(e)))return e}function Ar(e,t){if(e===`change`)return t}var jr=!1;if(jn){var z;if(jn){var Mr=`oninput`in document;if(!Mr){var Nr=document.createElement(`div`);Nr.setAttribute(`oninput`,`return;`),Mr=typeof Nr.oninput==`function`}z=Mr}else z=!1;jr=z&&(!document.documentMode||9<document.documentMode)}function B(){Er&&(Er.detachEvent(`onpropertychange`,Pr),Dr=Er=null)}function Pr(e){if(e.propertyName===`value`&&kr(Dr)){var t=[];Tr(t,Dr,e,wn(e)),kn(Or,t)}}function Fr(e,t,n){e===`focusin`?(B(),Er=t,Dr=n,Er.attachEvent(`onpropertychange`,Pr)):e===`focusout`&&B()}function Ir(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return kr(Dr)}function V(e,t){if(e===`click`)return kr(t)}function Lr(e,t){if(e===`input`||e===`change`)return kr(t)}function H(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var U=typeof Object.is==`function`?Object.is:H;function Rr(e,t){if(U(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Be.call(t,i)||!U(e[i],t[i]))return!1}return!0}function zr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Br(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Vr(e,t){var n=Br(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Br(n)}}function Hr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Hr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ur(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=zr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=zr(e.document)}return t}function Wr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Gr=jn&&`documentMode`in document&&11>=document.documentMode,Kr=null,qr=null,Jr=null,Yr=!1;function Xr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Yr||Kr==null||Kr!==zr(r)||(r=Kr,`selectionStart`in r&&Wr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Jr&&Rr(Jr,r)||(Jr=r,r=Yf(qr,`onSelect`),0<r.length&&(t=new Un(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Kr)))}function Zr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Qr={animationend:Zr(`Animation`,`AnimationEnd`),animationiteration:Zr(`Animation`,`AnimationIteration`),animationstart:Zr(`Animation`,`AnimationStart`),transitionrun:Zr(`Transition`,`TransitionRun`),transitionstart:Zr(`Transition`,`TransitionStart`),transitioncancel:Zr(`Transition`,`TransitionCancel`),transitionend:Zr(`Transition`,`TransitionEnd`)},$r={},ei={};jn&&(ei=document.createElement(`div`).style,`AnimationEvent`in window||(delete Qr.animationend.animation,delete Qr.animationiteration.animation,delete Qr.animationstart.animation),`TransitionEvent`in window||delete Qr.transitionend.transition);function ti(e){if($r[e])return $r[e];if(!Qr[e])return e;var t=Qr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ei)return $r[e]=t[n];return e}var ni=ti(`animationend`),ri=ti(`animationiteration`),ii=ti(`animationstart`),ai=ti(`transitionrun`),oi=ti(`transitionstart`),si=ti(`transitioncancel`),ci=ti(`transitionend`),li=new Map,ui=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ui.push(`scrollEnd`);function di(e,t){li.set(e,t),Wt(t,[e])}var fi=0;function pi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=fi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function mi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function hi(e,t){return e=mi(e),t=mi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var gi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},_i=[],vi=0,yi=0;function bi(){for(var e=vi,t=yi=vi=0;t<e;){var n=_i[t];_i[t++]=null;var r=_i[t];_i[t++]=null;var i=_i[t];_i[t++]=null;var a=_i[t];if(_i[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&wi(n,i,a)}}function xi(e,t,n,r){_i[vi++]=e,_i[vi++]=t,_i[vi++]=n,_i[vi++]=r,yi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Si(e,t,n,r){return xi(e,t,n,r),Ti(e)}function Ci(e,t){return xi(e,null,null,t),Ti(e)}function wi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-rt(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Ti(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ei={};function Di(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Oi(e,t,n,r){return new Di(e,t,n,r)}function ki(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ai(e,t){var n=e.alternate;return n===null?(n=Oi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ji(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Mi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)ki(r)&&(s=1);else if(typeof r==`string`)s=Jm(e,n,Te.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ue:return e=Oi(31,n,t,a),e.elementType=ue,e.lanes=o,e;case re:return Ni(n.children,a,o,t);case ie:s=8,a|=24;break;case O:return e=Oi(12,n,t,a|2),e.elementType=O,e.lanes=o,e;case oe:return e=Oi(13,n,t,a),e.elementType=oe,e.lanes=o,e;case se:return e=Oi(19,n,t,a),e.elementType=se,e.lanes=o,e;case de:case pe:return e=a|32,e=Oi(30,n,t,e),e.elementType=pe,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case A:s=10;break e;case k:s=9;break e;case ae:s=11;break e;case ce:s=14;break e;case le:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Oi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Ni(e,t,n,r){return e=Oi(7,e,r,t),e.lanes=n,e}function Pi(e,t,n){return e=Oi(6,e,null,t),e.lanes=n,e}function Fi(e){var t=Oi(18,null,null,0);return t.stateNode=e,t}function Ii(e,t,n){return t=Oi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Li=new WeakMap;function Ri(e,t){if(typeof e==`object`&&e){var n=Li.get(e);return n===void 0?(t={value:e,source:t,stack:ze(t)},Li.set(e,t),t):n}return{value:e,source:t,stack:ze(t)}}var zi=[],Bi=0,Vi=null,Hi=0,Ui=[],Wi=0,Gi=null,Ki=1,qi=``;function W(e,t){zi[Bi++]=Hi,zi[Bi++]=Vi,Vi=e,Hi=t}function G(e,t,n){Ui[Wi++]=Ki,Ui[Wi++]=qi,Ui[Wi++]=Gi,Gi=e;var r=Ki;e=qi;var i=32-rt(r)-1;r&=~(1<<i),n+=1;var a=32-rt(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Ki=1<<32-rt(t)+i|n<<i|r,qi=a+e}else Ki=1<<a|n<<i|r,qi=e}function Ji(e){e.return!==null&&(W(e,1),G(e,1,0))}function Yi(e){for(;e===Vi;)Vi=zi[--Bi],zi[Bi]=null,Hi=zi[--Bi],zi[Bi]=null;for(;e===Gi;)Gi=Ui[--Wi],Ui[Wi]=null,qi=Ui[--Wi],Ui[Wi]=null,Ki=Ui[--Wi],Ui[Wi]=null}function Xi(e,t){Ui[Wi++]=Ki,Ui[Wi++]=qi,Ui[Wi++]=Gi,Ki=t.id,qi=t.overflow,Gi=e}var Zi=null,Qi=null,K=!1,$i=null,ea=!1,ta=Error(i(519));function na(e){throw ca(Ri(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ta}function ra(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Dt]=e,t[Ot]=r,n){case`dialog`:Z(`cancel`,t),Z(`close`,t);break;case`iframe`:case`object`:case`embed`:Z(`load`,t);break;case`video`:case`audio`:for(n=0;n<Bf.length;n++)Z(Bf[n],t);break;case`source`:Z(`error`,t);break;case`img`:case`image`:case`link`:Z(`error`,t),Z(`load`,t);break;case`details`:Z(`toggle`,t);break;case`input`:Z(`invalid`,t),ln(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Z(`invalid`,t);break;case`textarea`:Z(`invalid`,t),pn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||tp(t.textContent,n)?(r.popover!=null&&(Z(`beforetoggle`,t),Z(`toggle`,t)),r.onScroll!=null&&Z(`scroll`,t),r.onScrollEnd!=null&&Z(`scrollend`,t),r.onClick!=null&&(t.onclick=Sn),t=!0):t=!1,t||na(e,!0)}function ia(e){for(Zi=e.return;Zi;)switch(Zi.tag){case 5:case 31:case 13:ea=!1;return;case 27:case 3:ea=!0;return;default:Zi=Zi.return}}function aa(e){if(e!==Zi)return!1;if(!K)return ia(e),K=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||mp(e.type,e.memoizedProps)),n=!n),n&&Qi&&na(e),ia(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));Qi=fm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));Qi=fm(e)}else t===27?(t=Qi,Cp(e.type)?(e=dm,dm=null,Qi=e):Qi=t):Qi=Zi?um(e.stateNode.nextSibling):null;return!0}function oa(){Qi=Zi=null,K=!1}function sa(){var e=$i;return e!==null&&(fd===null?fd=e:fd.push.apply(fd,e),$i=null),e}function ca(e){$i===null?$i=[e]:$i.push(e)}var la=Se(null),ua=null,da=null;function fa(e,t,n){we(la,t._currentValue),t._currentValue=n}function pa(e){e._currentValue=la.current,Ce(la)}function ma(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ha(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),ma(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),ma(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),ma(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ga(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;U(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Oe.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[ch]:e.push(ch))}a=a.return}return e!==null&&ha(t,e,n,r),t.flags|=262144,e!==null}function _a(e){for(e=e.firstContext;e!==null;){if(!U(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function va(e){ua=e,da=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ya(e){return xa(ua,e)}function ba(e,t){return ua===null&&va(e),xa(e,t)}function xa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},da===null){if(e===null)throw Error(i(308));da=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else da=da.next=t;return n}var Sa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ca=t.unstable_scheduleCallback,wa=t.unstable_NormalPriority,Ta={$$typeof:A,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ea(){return{controller:new Sa,data:new Map,refCount:0}}function Da(e){e.refCount--,e.refCount===0&&Ca(wa,function(){e.controller.abort()})}function Oa(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var ka=null;function Aa(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ja=null,Ma=0,Na=0,Pa=null;function Fa(e,t){if(ja===null){var n=ja=[];Ma=0,Na=Ff(),Pa={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ma++,t.then(Ia,Ia),t}function Ia(){if(--Ma===0&&(ka=null,ja!==null)){Pa!==null&&(Pa.status=`fulfilled`);var e=ja;ja=null,Na=0,Pa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function La(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ra=j.S;j.S=function(e,t){if(hd=Ge(),typeof t==`object`&&t&&typeof t.then==`function`&&Fa(e,t),ka!==null)for(var n=xf;n!==null;)Oa(n,ka),n=n.next;if(n=e.types,n!==null){for(var r=xf;r!==null;)Oa(r,n),r=r.next;if(Na!==0){r=ka,r===null&&(r=ka=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ra!==null&&Ra(e,t)};var za=Se(null);function Ba(){var e=za.current;return e===null?Qu.pooledCache:e}function Va(e,t){t===null?we(za,za.current):we(za,t.pool)}function Ha(){var e=Ba();return e===null?null:{parent:Ta._currentValue,pool:e}}var Ua=Error(i(460)),Wa=Error(i(474)),Ga=Error(i(542)),Ka={then:function(){}};function qa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ja(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Sn,Sn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Qa(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(Sn,Sn);else{if(e=Qu,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Qa(e),e}throw Xa=t,Ua}}function Ya(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Xa=e,Ua):e}}var Xa=null;function Za(){if(Xa===null)throw Error(i(459));var e=Xa;return Xa=null,e}function Qa(e){if(e===Ua||e===Ga)throw Error(i(483))}var $a=null,eo=0;function to(e){var t=eo;return eo+=1,$a===null&&($a=[]),Ja($a,e,t)}function no(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function ro(e,t){throw t.$$typeof===te?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function io(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Ai(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Pi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===re?(e=d(e,t,n.props.children,r,n.key),no(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===le&&Ya(i)===t.type)?(t=a(t,n.props),no(t,n),t.return=e,t):(t=Mi(n.type,n.key,n.props,null,e.mode,r),no(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ii(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Ni(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Pi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ne:return n=Mi(t.type,t.key,t.props,null,e.mode,n),no(n,t),n.return=e,n;case D:return t=Ii(t,e.mode,n),t.return=e,t;case le:return t=Ya(t),f(e,t,n)}if(ye(t)||ge(t))return t=Ni(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,to(t),n);if(t.$$typeof===A)return f(e,ba(e,t),n);ro(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ne:return n.key===i?l(e,t,n,r):null;case D:return n.key===i?u(e,t,n,r):null;case le:return n=Ya(n),p(e,t,n,r)}if(ye(n)||ge(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,to(n),r);if(n.$$typeof===A)return p(e,t,ba(e,n),r);ro(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ne:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case D:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case le:return r=Ya(r),m(e,t,n,r,i)}if(ye(r)||ge(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,to(r),i);if(r.$$typeof===A)return m(e,t,n,ba(t,r),i);ro(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),K&&W(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return K&&W(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),K&&W(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),K&&W(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return K&&W(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),K&&W(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===re&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ne:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===re){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),no(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===le&&Ya(l)===r.type){n(e,r.sibling),c=a(r,o.props),no(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===re?(c=Ni(o.props.children,e.mode,c,o.key),no(c,o),c.return=e,e=c):(c=Mi(o.type,o.key,o.props,null,e.mode,c),no(c,o),c.return=e,e=c)}return s(e);case D:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Ii(o,e.mode,c),c.return=e,e=c}return s(e);case le:return o=Ya(o),_(e,r,o,c)}if(ye(o))return h(e,r,o,c);if(ge(o)){if(l=ge(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,to(o),c);if(o.$$typeof===A)return _(e,r,ba(e,o),c);ro(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Pi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{eo=0;var i=_(e,t,n,r);return $a=null,i}catch(t){if(t===Ua||t===Ga)throw t;var a=Oi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var ao=io(!0),oo=io(!1),so=!1;function co(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function lo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function uo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function fo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,Zu&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Ti(e),wi(e,null,n),t}return xi(e,r,t,n),Ti(e)}function po(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,bt(e,n)}}function mo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ho=!1;function go(){if(ho){var e=Pa;if(e!==null)throw e}}function _o(e,t,n,r){ho=!1;var i=e.updateQueue;so=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(X&f)===f:(r&f)===f){f!==0&&f===Na&&(ho=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=E({},d,f);break e;case 2:so=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),od|=o,e.lanes=o,e.memoizedState=d}}function vo(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function yo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)vo(n[e],t)}var bo=Se(null),xo=Se(0);function So(e,t){e=id,we(xo,e),we(bo,t),id=e|t.baseLanes}function Co(){we(xo,id),we(bo,bo.current)}function wo(){id=xo.current,Ce(bo),Ce(xo)}var To=Se(null),Eo=null;function Do(e){var t=e.alternate;we(Mo,Mo.current&1),we(To,e),Eo===null&&(t===null||bo.current!==null||t.memoizedState!==null)&&(Eo=e)}function Oo(e){we(Mo,Mo.current),we(To,e),Eo===null&&(Eo=e)}function ko(e){e.tag===22?(we(Mo,Mo.current),we(To,e),Eo===null&&(Eo=e)):Ao()}function Ao(){we(Mo,Mo.current),we(To,To.current)}function jo(e){Ce(To),Eo===e&&(Eo=null),Ce(Mo)}var Mo=Se(0);function No(e,t){we(To,To.current),we(Mo,t)}function Po(e){Ce(Mo),Ce(To),Eo===e&&(Eo=null)}function Fo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||sm(n)||cm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Io=0,q=null,Lo=null,Ro=null,zo=!1,Bo=!1,Vo=!1,Ho=0,Uo=0,Wo=null,Go=0;function Ko(){throw Error(i(321))}function qo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!U(e[n],t[n]))return!1;return!0}function Jo(e,t,n,r,i,a){return Io=a,q=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,j.H=e===null||e.memoizedState===null?dc:fc,Vo=!1,a=n(r,i),Vo=!1,Bo&&(a=Xo(t,n,r,i)),Yo(e),a}function Yo(e){j.H=uc;var t=Lo!==null&&Lo.next!==null;if(Io=0,Ro=Lo=q=null,zo=!1,Uo=0,Wo=null,t)throw Error(i(300));e===null||kc||(e=e.dependencies,e!==null&&_a(e)&&(kc=!0))}function Xo(e,t,n,r){q=e;var a=0;do{if(Bo&&(Wo=null),Uo=0,Bo=!1,25<=a)throw Error(i(301));if(a+=1,Ro=Lo=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}j.H=pc,o=t(n,r)}while(Bo);return o}function Zo(){var e=j.H,t=e.useState()[0];return t=typeof t.then==`function`?is(t):t,e=e.useState()[0],(Lo===null?null:Lo.memoizedState)!==e&&(q.flags|=1024),t}function Qo(){var e=Ho!==0;return Ho=0,e}function $o(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function es(e){if(zo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}zo=!1}Io=0,Ro=Lo=q=null,Bo=!1,Uo=Ho=0,Wo=null}function ts(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ro===null?q.memoizedState=Ro=e:Ro=Ro.next=e,Ro}function ns(){if(Lo===null){var e=q.alternate;e=e===null?null:e.memoizedState}else e=Lo.next;var t=Ro===null?q.memoizedState:Ro.next;if(t!==null)Ro=t,Lo=e;else{if(e===null)throw q.alternate===null?Error(i(467)):Error(i(310));Lo=e,e={memoizedState:Lo.memoizedState,baseState:Lo.baseState,baseQueue:Lo.baseQueue,queue:Lo.queue,next:null},Ro===null?q.memoizedState=Ro=e:Ro=Ro.next=e}return Ro}function rs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function is(e){var t=Uo;return Uo+=1,Wo===null&&(Wo=[]),e=Ja(Wo,e,t),t=q,(Ro===null?t.memoizedState:Ro.next)===null&&(t=t.alternate,j.H=t===null||t.memoizedState===null?dc:fc),e}function as(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return is(e);if(e.$$typeof===me)return;if(e.$$typeof===A)return ya(e)}throw Error(i(438,String(e)))}function os(e){var t=null,n=q.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=q.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=rs(),q.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=fe;return t.index++,n}function ss(e,t){return typeof t==`function`?t(e):t}function cs(e){return ls(ns(),Lo,e)}function ls(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Io&f)===f:(X&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Na&&(d=!0);else if((Io&p)===p){u=u.next,p===Na&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,q.lanes|=p,od|=p;f=u.action,Vo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,q.lanes|=f,od|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!U(o,e.memoizedState)&&(kc=!0,d&&(n=Pa,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function us(e){var t=ns(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);U(o,t.memoizedState)||(kc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function ds(e,t,n){var r=q,a=ns(),o=K;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!U((Lo||a).memoizedState,n);if(s&&(a.memoizedState=n,kc=!0),a=a.queue,Is(ms.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Ro!==null&&!!(Ro.memoizedState.tag&1),js(e?9:8,{destroy:void 0},ps.bind(null,r,a,n,t),null),e){if(r.flags|=2048,Qu===null)throw Error(i(349));o||Io&127||fs(r,t,n)}return n}function fs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=q.updateQueue,t===null?(t=rs(),q.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ps(e,t,n,r){t.value=n,t.getSnapshot=r,hs(t)&&gs(e)}function ms(e,t,n){return n(function(){hs(t)&&gs(e)})}function hs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!U(e,n)}catch{return!0}}function gs(e){var t=Ci(e,2);t!==null&&Pd(t,e,2)}function _s(e){var t=ts();if(typeof e==`function`){var n=e;if(e=n(),Vo){nt(!0);try{n()}finally{nt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:e},t}function vs(e,t,n,r){return e.baseState=n,ls(e,Lo,typeof r==`function`?r:ss)}function ys(e,t,n,r,a){if(sc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};j.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,bs(t,o)):(o.next=n.next,t.pending=n.next=o)}}function bs(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=j.T,o={};o.types=a===null?null:a.types,j.T=o;try{var s=n(i,r),c=j.S;c!==null&&c(o,s),xs(e,t,s)}catch(n){Cs(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),j.T=a}}else try{a=n(i,r),xs(e,t,a)}catch(n){Cs(e,t,n)}}function xs(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Ss(e,t,n)},function(n){return Cs(e,t,n)}):Ss(e,t,n)}function Ss(e,t,n){t.status=`fulfilled`,t.value=n,ws(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,bs(e,n)))}function Cs(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,ws(t),t=t.next;while(t!==r)}e.action=null}function ws(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ts(e,t){return t}function Es(e,t){if(K){var n=Qu.formState;if(n!==null){e:{var r=q;if(K){if(Qi){t:{for(var i=Qi,a=ea;i.nodeType!==8;)if(!a||(i=um(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){Qi=um(i.nextSibling),r=i.data===`F!`;break e}}na(r)}r=!1}r&&(t=n[0])}}return n=ts(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ts,lastRenderedState:t},n.queue=r,n=ic.bind(null,q,r),r.dispatch=n,r=_s(!1),a=oc.bind(null,q,!1,r.queue),r=ts(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=ys.bind(null,q,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ds(e){return Os(ns(),Lo,e)}function Os(e,t,n){if(t=ls(e,t,Ts)[0],e=cs(ss)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=is(t)}catch(e){throw e===Ua?Ga:e}else r=t;t=ns();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(q.flags|=2048,js(9,{destroy:void 0},ks.bind(null,i,n),null)),[r,a,e]}function ks(e,t){e.action=t}function As(e){var t=ns(),n=Lo;if(n!==null)return Os(t,n,e);ns(),t=t.memoizedState,n=ns();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function js(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=q.updateQueue,t===null&&(t=rs(),q.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Ms(){return ns().memoizedState}function Ns(e,t,n,r){var i=ts();q.flags|=e,i.memoizedState=js(1|t,{destroy:void 0},n,r===void 0?null:r)}function Ps(e,t,n,r){var i=ns();r=r===void 0?null:r;var a=i.memoizedState.inst;Lo!==null&&r!==null&&qo(r,Lo.memoizedState.deps)?i.memoizedState=js(t,a,n,r):(q.flags|=e,i.memoizedState=js(1|t,a,n,r))}function Fs(e,t){Ns(8390656,8,e,t)}function Is(e,t){Ps(2048,8,e,t)}function Ls(e){q.flags|=4;var t=q.updateQueue;if(t===null)t=rs(),q.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Rs(e){var t=ns().memoizedState;return Ls({ref:t,nextImpl:e}),function(){if(Zu&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function zs(e,t){return Ps(4,2,e,t)}function Bs(e,t){return Ps(4,4,e,t)}function Vs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Hs(e,t,n){n=n==null?null:n.concat([e]),Ps(4,4,Vs.bind(null,t,e),n)}function Us(){}function Ws(e,t){var n=ns();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&qo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Gs(e,t){var n=ns();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&qo(t,r[1]))return r[0];if(r=e(),Vo){nt(!0);try{e()}finally{nt(!1)}}return n.memoizedState=[r,t],r}function Ks(e,t,n){return n===void 0||Io&0x40000000&&!(X&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),q.lanes|=e,od|=e,n)}function qs(e,t,n,r){return U(n,t)?n:bo.current===null?!(Io&106)||Io&0x40000000&&!(X&261930)?(kc=!0,e.memoizedState=n):(e=Md(),q.lanes|=e,od|=e,t):(e=Ks(e,n,r),U(e,t)||(kc=!0),e)}function Js(e,t,n,r,i){var a=M.p;M.p=a!==0&&8>a?a:8;var o=j.T,s={};s.types=o===null?null:o.types,j.T=s,oc(e,!1,t,n);try{var c=i(),l=j.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?ac(e,t,La(c,r),jd(e)):ac(e,t,r,jd(e))}catch(n){ac(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{M.p=a,o!==null&&s.types!==null&&(o.types=s.types),j.T=o}}function Ys(){}function Xs(e,t,n,r){if(e.tag!==5)throw Error(i(476));Js(e,Zs(e).queue,t,be,n===null?Ys:function(){return Qs(e),n(r)})}function Zs(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:be,baseState:be,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:be},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Qs(e){var t=Zs(e);t.next===null&&(t=e.alternate.memoizedState),ac(e,t.next.queue,{},jd())}function $s(){return ya(ch)}function ec(){return ns().memoizedState}function tc(){return ns().memoizedState}function nc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=uo(n);var r=fo(t,e,n);r!==null&&(Pd(r,t,n),po(r,t,n)),t={cache:Ea()},e.payload=t;return}t=t.return}}function rc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},sc(e)?cc(t,n):(n=Si(e,t,n,r),n!==null&&(Pd(n,e,r),lc(n,t,r)))}function ic(e,t,n){ac(e,t,n,jd())}function ac(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(sc(e))cc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,U(s,o))return xi(e,t,i,0),Qu===null&&bi(),!1}catch{}if(n=Si(e,t,i,r),n!==null)return Pd(n,e,r),lc(n,t,r),!0}return!1}function oc(e,t,n,r){if(r={lane:2,revertLane:Ff(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},sc(e)){if(t)throw Error(i(479))}else t=Si(e,n,r,2),t!==null&&Pd(t,e,2)}function sc(e){var t=e.alternate;return e===q||t!==null&&t===q}function cc(e,t){Bo=zo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function lc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,bt(e,n)}}var uc={readContext:ya,use:as,useCallback:Ko,useContext:Ko,useEffect:Ko,useImperativeHandle:Ko,useLayoutEffect:Ko,useInsertionEffect:Ko,useMemo:Ko,useReducer:Ko,useRef:Ko,useState:Ko,useDebugValue:Ko,useDeferredValue:Ko,useTransition:Ko,useSyncExternalStore:Ko,useId:Ko,useHostTransitionStatus:Ko,useFormState:Ko,useActionState:Ko,useOptimistic:Ko,useMemoCache:Ko,useCacheRefresh:Ko,useEffectEvent:Ko},dc={readContext:ya,use:as,useCallback:function(e,t){return ts().memoizedState=[e,t===void 0?null:t],e},useContext:ya,useEffect:Fs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Ns(4194308,4,Vs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ns(4194308,4,e,t)},useInsertionEffect:function(e,t){Ns(4,2,e,t)},useMemo:function(e,t){var n=ts();t=t===void 0?null:t;var r=e();if(Vo){nt(!0);try{e()}finally{nt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ts();if(n!==void 0){var i=n(t);if(Vo){nt(!0);try{n(t)}finally{nt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=rc.bind(null,q,e),[r.memoizedState,e]},useRef:function(e){var t=ts();return e={current:e},t.memoizedState=e},useState:function(e){e=_s(e);var t=e.queue,n=ic.bind(null,q,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Us,useDeferredValue:function(e,t){return Ks(ts(),e,t)},useTransition:function(){var e=_s(!1);return e=Js.bind(null,q,e.queue,!0,!1),ts().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=q,a=ts();if(K){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),Qu===null)throw Error(i(349));X&127||fs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Fs(ms.bind(null,r,o,e),[e]),r.flags|=2048,js(9,{destroy:void 0},ps.bind(null,r,o,n,t),null),n},useId:function(){var e=ts(),t=Qu.identifierPrefix;if(K){var n=qi,r=Ki;n=(r&~(1<<32-rt(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Ho++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Go++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:$s,useFormState:Es,useActionState:Es,useOptimistic:function(e){var t=ts();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=oc.bind(null,q,!0,n),n.dispatch=t,[e,t]},useMemoCache:os,useCacheRefresh:function(){return ts().memoizedState=nc.bind(null,q)},useEffectEvent:function(e){var t=ts(),n={impl:e};return t.memoizedState=n,function(){if(Zu&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},fc={readContext:ya,use:as,useCallback:Ws,useContext:ya,useEffect:Is,useImperativeHandle:Hs,useInsertionEffect:zs,useLayoutEffect:Bs,useMemo:Gs,useReducer:cs,useRef:Ms,useState:function(){return cs(ss)},useDebugValue:Us,useDeferredValue:function(e,t){return qs(ns(),Lo.memoizedState,e,t)},useTransition:function(){var e=cs(ss)[0],t=ns().memoizedState;return[typeof e==`boolean`?e:is(e),t]},useSyncExternalStore:ds,useId:ec,useHostTransitionStatus:$s,useFormState:Ds,useActionState:Ds,useOptimistic:function(e,t){return vs(ns(),Lo,e,t)},useMemoCache:os,useCacheRefresh:tc,useEffectEvent:Rs},pc={readContext:ya,use:as,useCallback:Ws,useContext:ya,useEffect:Is,useImperativeHandle:Hs,useInsertionEffect:zs,useLayoutEffect:Bs,useMemo:Gs,useReducer:us,useRef:Ms,useState:function(){return us(ss)},useDebugValue:Us,useDeferredValue:function(e,t){var n=ns();return Lo===null?Ks(n,e,t):qs(n,Lo.memoizedState,e,t)},useTransition:function(){var e=us(ss)[0],t=ns().memoizedState;return[typeof e==`boolean`?e:is(e),t]},useSyncExternalStore:ds,useId:ec,useHostTransitionStatus:$s,useFormState:As,useActionState:As,useOptimistic:function(e,t){var n=ns();return Lo===null?(n.baseState=e,[e,n.queue.dispatch]):vs(n,Lo,e,t)},useMemoCache:os,useCacheRefresh:tc,useEffectEvent:Rs};function mc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:E({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var hc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=uo(r);i.payload=t,n!=null&&(i.callback=n),t=fo(e,i,r),t!==null&&(Pd(t,e,r),po(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=uo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=fo(e,i,r),t!==null&&(Pd(t,e,r),po(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=uo(n);r.tag=2,t!=null&&(r.callback=t),t=fo(e,r,n),t!==null&&(Pd(t,e,n),po(t,e,n))}};function gc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Rr(n,r)||!Rr(i,a):!0}function _c(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&hc.enqueueReplaceState(t,t.state,null)}function vc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=E({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function yc(e){gi(e)}function bc(e){console.error(e)}function xc(e){gi(e)}function Sc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Cc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function wc(e,t,n){return n=uo(n),n.tag=3,n.payload={element:null},n.callback=function(){Sc(e,t)},n}function Tc(e){return e=uo(e),e.tag=3,e}function Ec(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Cc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Cc(t,n,r),typeof i!=`function`&&(vd===null?vd=new Set([this]):vd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Dc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ga(t,n,a,!0),n=To.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Eo===null?Kd():n.alternate===null&&ad===0&&(ad=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Ka?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),hf(e,r,a)),!1;case 22:return n.flags|=65536,r===Ka?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),hf(e,r,a)),!1}throw Error(i(435,n.tag))}return hf(e,r,a),Kd(),!1}if(K)return t=To.current,t===null?(r!==ta&&(t=Error(i(423),{cause:r}),ca(Ri(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ri(r,n),a=wc(e.stateNode,r,a),mo(e,a),ad!==4&&(ad=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ta&&(e=Error(i(422),{cause:r}),ca(Ri(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ri(o,n),dd===null?dd=[o]:dd.push(o),ad!==4&&(ad=2),t===null)return!0;r=Ri(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=wc(n.stateNode,r,e),mo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(vd===null||!vd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Tc(a),Ec(a,e,n,r),mo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Oc=Error(i(461)),kc=!1;function Ac(e,t,n,r){t.child=e===null?oo(t,null,n,r):ao(t,e.child,n,r)}function jc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return va(t),r=Jo(e,t,n,o,a,i),s=Qo(),e!==null&&!kc?($o(e,t,i),al(e,t,i)):(K&&s&&Ji(t),t.flags|=1,Ac(e,t,r,i),t.child)}function Mc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!ki(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Nc(e,t,a,r,i)):(e=Mi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!ol(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Rr:n,n(o,r)&&e.ref===t.ref)return al(e,t,i)}return t.flags|=1,e=Ai(a,r),e.ref=t.ref,e.return=t,t.child=e}function Nc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Rr(a,r)&&e.ref===t.ref){if(kc=!1,t.pendingProps=r=a,ol(e,i))e.flags&131072&&(kc=!0);else return t.lanes=e.lanes,al(e,t,i)}}return Vc(e,t,n,r,i)}function Pc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Ic(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Va(t,a===null?null:a.cachePool),a===null?Co():So(t,a),ko(t);else return r=t.lanes=536870912,Ic(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Va(t,null),Co(),Ao()):(Va(t,a.cachePool),So(t,a),Ao(),t.memoizedState=null);return Ac(e,t,i,n),t.child}function Fc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Ic(e,t,n,r,i){var a=Ba();return a=a===null?null:{parent:Ta._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Va(t,null),Co(),ko(t),e!==null&&ga(e,t,r,!0),t.childLanes=i,null}function Lc(e,t){return t=Xc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Rc(e,t,n){return ao(t,e.child,null,n),e=Lc(t,t.pendingProps),e.flags|=2,jo(t),t.memoizedState=null,e}function zc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(K){if(r.mode===`hidden`)return e=Lc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Fc(null,e);if(Oo(t),(e=Qi)?(e=om(e,ea),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Gi===null?null:{id:Ki,overflow:qi},retryLane:536870912,hydrationErrors:null},n=Fi(e),n.return=t,t.child=n,Zi=t,Qi=null)):e=null,e===null)throw na(t);return t.lanes=536870912,null}return Lc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Oo(t),a){if(t.flags&256)t.flags&=-257,t=Rc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(kc||ga(e,t,n,!1),a=(n&e.childLanes)!==0,kc||a){if(bo.current===null){if(r=Qu,r!==null&&(s=xt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Ci(e,s),Pd(r,e,s),Oc;Kd()}t=Rc(e,t,n)}else e=o.treeContext,Qi=um(s.nextSibling),Zi=t,K=!0,$i=null,ea=!1,e!==null&&Xi(t,e),t=Lc(t,r),t.flags|=0x8001000;return t}return e=Ai(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Bc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Vc(e,t,n,r,i){return va(t),n=Jo(e,t,n,r,void 0,i),r=Qo(),e!==null&&!kc?($o(e,t,i),al(e,t,i)):(K&&r&&Ji(t),t.flags|=1,Ac(e,t,n,i),t.child)}function Hc(e,t,n,r,i,a){return va(t),t.updateQueue=null,n=Xo(t,r,n,i),Yo(e),r=Qo(),e!==null&&!kc?($o(e,t,a),al(e,t,a)):(K&&r&&Ji(t),t.flags|=1,Ac(e,t,n,a),t.child)}function Uc(e,t,n,r,i){if(va(t),t.stateNode===null){var a=Ei,o=n.contextType;typeof o==`object`&&o&&(a=ya(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=hc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},co(t),o=n.contextType,a.context=typeof o==`object`&&o?ya(o):Ei,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(mc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&hc.enqueueReplaceState(a,a.state,null),_o(t,r,a,i),go(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=vc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ei,typeof u==`object`&&u&&(o=ya(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&_c(t,a,r,o),so=!1;var f=t.memoizedState;a.state=f,_o(t,r,a,i),go(),l=t.memoizedState,s||f!==l||so?(typeof d==`function`&&(mc(t,n,d,r),l=t.memoizedState),(c=so||gc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,lo(e,t),o=t.memoizedProps,u=vc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ei,typeof l==`object`&&l&&(c=ya(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&_c(t,a,r,c),so=!1,f=t.memoizedState,a.state=f,_o(t,r,a,i),go();var p=t.memoizedState;o!==d||f!==p||so||e!==null&&e.dependencies!==null&&_a(e.dependencies)?(typeof s==`function`&&(mc(t,n,s,r),p=t.memoizedState),(u=so||gc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&_a(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Bc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=ao(t,e.child,null,i),t.child=ao(t,null,n,i)):Ac(e,t,n,i),t.memoizedState=a.state,e=t.child):e=al(e,t,i),e}function Wc(e,t,n,r){return oa(),t.flags|=256,Ac(e,t,n,r),t.child}var Gc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Kc(e){return{baseLanes:e,cachePool:Ha()}}function qc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ld),e}function Jc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Mo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(K){if(i?Do(t):Ao(),(e=Qi)?(e=om(e,ea),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Gi===null?null:{id:Ki,overflow:qi},retryLane:536870912,hydrationErrors:null},n=Fi(e),n.return=t,t.child=n,Zi=t,Qi=null)):e=null,e===null)throw na(t);return t.lanes=cm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Ao(),i=t.mode,a=Xc({mode:`hidden`,children:a},i),r=Ni(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Kc(n),r.childLanes=qc(e,o,n),t.memoizedState=Gc,Fc(null,r)):(Do(t),Yc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return Qc(e,t,a,o,r,c,s,n)}return i?(Ao(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ai(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Ni(i,a,n,null),i.flags|=2):i=Ai(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Fc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Kc(n):(a=i.cachePool,a===null?a=Ha():(s=Ta._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=qc(e,o,n),t.memoizedState=Gc,Fc(e.child,r)):(Do(t),n=e.child,e=n.sibling,n=Ai(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Yc(e,t){return t=Xc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Xc(e,t){return e=Oi(22,e,null,t),e.lanes=0,e}function Zc(e,t,n){return ao(t,e.child,null,n),e=Yc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Qc(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Do(t),t.flags&=-257,Zc(e,t,c)):t.memoizedState===null?(Ao(),o=a.fallback,s=t.mode,a=Xc({mode:`visible`,children:a.children},s),o=Ni(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,ao(t,e.child,null,c),a=t.child,a.memoizedState=Kc(c),a.childLanes=qc(e,r,c),t.memoizedState=Gc,Fc(null,a)):(Ao(),t.child=e.child,t.flags|=128,null);if(Do(t),cm(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,ca({value:a,source:null,stack:null})),Zc(e,t,c)}if(kc||ga(e,t,c,!1),r=(c&e.childLanes)!==0,kc||r){if(bo.current!==null)return Zc(e,t,c);if(r=Qu,r!==null&&(a=xt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Ci(e,a),Pd(r,e,a),Oc;return sm(o)||Kd(),Zc(e,t,c)}return sm(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Qi=um(o.nextSibling),Zi=t,K=!0,$i=null,ea=!1,e!==null&&Xi(t,e),t=Yc(t,a.children),t.flags|=0x8001000,t)}function $c(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ma(e.return,t,n)}function el(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Fo(n)===null&&(t=e),e=e.sibling}return t}function tl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function nl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function rl(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Mo.current;if(t.flags&128)return No(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,No(t,o),i===`backwards`&&e!==null?(nl(e),Ac(e,t,r,n),nl(e)):Ac(e,t,r,n),r=K?Hi:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&$c(e,n,t);else if(e.tag===19)$c(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=el(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,nl(t)),tl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Fo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}tl(t,!0,n,null,a,r);break;case`together`:tl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=el(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),tl(t,!1,i,n,a,r)}return t.child}function il(e,t,n){var r=t.pendingProps;return fa(t,t.type,r.value),Ac(e,t,r.children,n),t.child}function al(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),od|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ga(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Ai(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ai(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ol(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&_a(e)))}function sl(e,t,n){switch(t.tag){case 3:ke(t,t.stateNode.containerInfo),fa(t,Ta,e.memoizedState.cache),oa();break;case 27:case 5:je(t);break;case 4:ke(t,t.stateNode.containerInfo);break;case 10:fa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Oo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Do(t),t.flags|=128,null;r=ga(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Jc(e,t,n):(Do(t),e=al(e,t,n),e===null?null:e.sibling)}Do(t);break;case 19:if(t.flags&128)return rl(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ga(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return rl(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),No(t,Mo.current),r)break;return null;case 22:return t.lanes=0,Pc(e,t,n,t.pendingProps);case 24:fa(t,Ta,e.memoizedState.cache)}return al(e,t,n)}function cl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)kc=!0;else{if(!ol(e,n)&&!(t.flags&128))return kc=!1,sl(e,t,n);kc=!!(e.flags&131072)}}else kc=!1,K&&t.flags&1048576&&G(t,Hi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=Ya(t.elementType),t.type=e,typeof e==`function`)ki(e)?(r=vc(e,r),t.tag=1,t=Uc(null,t,e,r,n)):(t.tag=0,t=Vc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ae){t.tag=11,t=jc(null,t,e,r,n);break e}if(a===ce){t.tag=14,t=Mc(null,t,e,r,n);break e}if(a===A){t.tag=10,t.type=e,t=il(null,t,n);break e}}throw t=ve(e)||e,Error(i(306,t,``))}}return t;case 0:return Vc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=vc(r,t.pendingProps),Uc(e,t,r,a,n);case 3:e:{if(ke(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,lo(e,t),_o(t,r,null,n);var s=t.memoizedState;if(r=s.cache,fa(t,Ta,r),r!==o.cache&&ha(t,[Ta],n,!0),go(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Wc(e,t,r,n);break e}if(r!==a){a=Ri(Error(i(424)),t),ca(a),t=Wc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,Qi=um(e.firstChild),Zi=t,K=!0,$i=null,ea=!0,n=oo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(oa(),r===a){t=al(e,t,n);break e}Ac(e,t,r,n)}t=t.child}return t;case 26:return Bc(e,t),e===null?(n=Pm(t.type,null,t.pendingProps,null))?t.memoizedState=n:K||(t.stateNode=pp(t.type,t.pendingProps,De.current,t)):t.memoizedState=Pm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return je(t),e===null&&K&&(r=t.stateNode=gm(t.type,t.pendingProps,De.current),Zi=t,ea=!0,a=Qi,Cp(t.type)?(dm=a,Qi=um(r.firstChild)):Qi=a),Ac(e,t,t.pendingProps.children,n),Bc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&K&&((a=r=Qi)&&(r=im(r,t.type,t.pendingProps,ea),r===null?a=!1:(t.stateNode=r,Zi=t,Qi=um(r.firstChild),ea=!1,a=!0)),a||na(t)),je(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,mp(a,o)?r=null:s!==null&&mp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Jo(e,t,Zo,null,null,n),ch._currentValue=a),Bc(e,t),Ac(e,t,r,n),t.child;case 6:return e===null&&K&&((e=n=Qi)&&(n=am(n,t.pendingProps,ea),n===null?e=!1:(t.stateNode=n,Zi=t,Qi=null,e=!0)),e||na(t)),null;case 13:return Jc(e,t,n);case 4:return ke(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ao(t,null,r,n):Ac(e,t,r,n),t.child;case 11:return jc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Bc(e,t),Ac(e,t,r,n),t.child;case 8:case 12:return Ac(e,t,t.pendingProps.children,n),t.child;case 10:return il(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,va(t),a=ya(a),r=r(a),t.flags|=1,Ac(e,t,r,n),t.child;case 14:return Mc(e,t,t.type,t.pendingProps,n);case 15:return Nc(e,t,t.type,t.pendingProps,n);case 19:return rl(e,t,n);case 31:return zc(e,t,n);case 22:return Pc(e,t,n,t.pendingProps);case 24:return va(t),r=ya(Ta),e===null?(a=Ba(),a===null&&(a=Qu,o=Ea(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},co(t),fa(t,Ta,a)):((e.lanes&n)!==0&&(lo(e,t),_o(t,null,null,n),go()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,fa(t,Ta,r),r!==a.cache&&ha(t,[Ta],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),fa(t,Ta,r))),Ac(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:K&&Ji(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Bc(e,t),Ac(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function ll(e){e.flags|=4}function ul(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Ym(t,r):Ym(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw Xa=Ka,Wa}}else e.flags&=-16777217}function dl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Xm(t)){if(Ud())e.flags|=8192;else throw Xa=Ka,Wa}}function fl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:ht(),e.lanes|=t,ud|=t)}function pl(e,t){if(!K)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function ml(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function hl(e,t,n){var r=t.pendingProps;switch(Yi(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return ml(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),pa(Ta),Ae(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(aa(t)?ll(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,sa())),ml(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(ll(t),o===null?(ml(t),ul(t,a,null,r,n)):(ml(t),dl(t,o))):o?o===e.memoizedState?(ml(t),t.flags&=-16777217):(ll(t),ml(t),dl(t,o)):(e=e.memoizedProps,e!==r&&ll(t),ml(t),ul(t,a,e,r,n)),null;case 27:if(Me(t),n=De.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ll(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return ml(t),t.subtreeFlags&=-33554433,null}e=Te.current,aa(t)?ra(t,e):(e=gm(a,r,n),t.stateNode=e,ll(t))}return ml(t),t.subtreeFlags&=-33554433,null;case 5:if(Me(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ll(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return ml(t),t.subtreeFlags&=-33554433,null}if(o=Te.current,aa(t))ra(t,o);else{var s=up(De.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Dt]=t,o[Ot]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,Q(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&ll(t)}}return ml(t),t.subtreeFlags&=-33554433,ul(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&ll(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=De.current,aa(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Zi,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Dt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||tp(e.nodeValue,n)),e||na(t,!0)}else e=up(e).createTextNode(r),e[Dt]=t,t.stateNode=e}return ml(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=aa(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Dt]=t}else oa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ml(t),e=!1}else n=sa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(jo(t),t):(jo(t),null);if(t.flags&128)throw Error(i(558))}return ml(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=aa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Dt]=t}else oa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ml(t),a=!1}else a=sa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(jo(t),t):(jo(t),null)}return jo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),fl(t,t.updateQueue),ml(t),null);case 4:return Ae(),e===null&&Gf(t.stateNode.containerInfo),t.flags|=67108864,ml(t),null;case 10:return pa(t.type),ml(t),null;case 19:if(Po(t),r=t.memoizedState,r===null)return ml(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)pl(r,!1);else{if(ad!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Fo(e),o!==null){for(t.flags|=128,pl(r,!1),e=o.updateQueue,t.updateQueue=e,fl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ji(n,e),n=n.sibling;return No(t,Mo.current&1|2),K&&W(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ge()>gd&&(t.flags|=128,a=!0,pl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Fo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,fl(t,e),pl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!K)return ml(t),null}else 2*Ge()-r.renderingStartTime>gd&&n!==536870912&&(t.flags|=128,a=!0,pl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ge(),e.sibling=null,o=Mo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||K?No(t,o):(n=o,we(To,t),we(Mo,n),Eo===null&&(Eo=t)),K&&W(t,r.treeForkCount),e}return ml(t),null;case 22:case 23:return jo(t),wo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(ml(t),t.subtreeFlags&6&&(t.flags|=8192)):ml(t),n=t.updateQueue,n!==null&&fl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Ce(za),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),pa(Ta),ml(t),null;case 25:return null;case 30:return t.flags|=33554432,ml(t),null}throw Error(i(156,t.tag))}function gl(e,t){switch(Yi(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return pa(Ta),Ae(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Me(t),null;case 31:if(t.memoizedState!==null){if(jo(t),t.alternate===null)throw Error(i(340));oa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(jo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));oa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Po(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ae(),null;case 10:return pa(t.type),null;case 22:case 23:return jo(t),wo(),e!==null&&Ce(za),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return pa(Ta),null;default:return null}}function _l(e,t){switch(Yi(t),t.tag){case 3:pa(Ta),Ae();break;case 26:case 27:case 5:Me(t);break;case 4:Ae();break;case 31:t.memoizedState!==null&&jo(t);break;case 13:jo(t);break;case 19:Po(t);break;case 10:pa(t.type);break;case 22:case 23:jo(t),wo(),e!==null&&Ce(za);break;case 24:pa(Ta)}}function vl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){mf(t,t.return,e)}}function yl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){mf(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){mf(t,t.return,e)}}function bl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{yo(t,n)}catch(t){mf(e,e.return,t)}}}function xl(e,t,n){n.props=vc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){mf(e,t,n)}}function Sl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=pi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Fp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Ip(e);m(e.child,!1,$p,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){mf(e,t,n)}}function Cl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){mf(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){mf(e,t,n)}else n.current=null}}function wl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)tm(e.stateNode,t[n])}function Tl(e){for(var t=e.return;t!==null&&(Ol(t)&&tm(e.stateNode,t.stateNode),!Dl(t));)t=t.return}function El(e){for(var t=e.return;t!==null&&(Ol(t)&&nm(e.stateNode,t.stateNode),!Dl(t));)t=t.return}function Dl(e){return e.tag===5||e.tag===3||e.tag===27}function Ol(e){return e&&e.tag===7&&e.stateNode!==null}function kl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){mf(e,e.return,t)}}function Al(e,t,n){try{var r=e.stateNode;ap(r,e.type,n,t),r[Ot]=t}catch(t){mf(e,e.return,t)}}function jl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Cp(e.type)||e.tag===4}function Ml(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||jl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Cp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Nl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Sn)),wl(e,r),F=!0;else if(i!==4&&(i===27&&(wl(e,r),r=null,Cp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Nl(e,t,n,r),e=e.sibling;e!==null;)Nl(e,t,n,r),e=e.sibling}function Pl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),wl(e,r),F=!0;else if(i!==4&&(i===27&&(wl(e,r),r=null,Cp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Pl(e,t,n,r),e=e.sibling;e!==null;)Pl(e,t,n,r),e=e.sibling}function Fl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Q(t,r,n),t[Dt]=e,t[Ot]=n}catch(t){mf(e,e.return,t)}}var Il=!1,Ll=null;function Rl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Il=!0)}var zl=null;function Bl(){var e=zl;return zl=null,e}var J=0;function Vl(e,t,n,r,i){return J=0,Hl(e.child,t,n,r,i)}function Hl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=kp(o);r.push(s),s.view&&(a=!0)}else a||kp(o).view&&(a=!0);Il=!0,Ep(o,J===0?t:t+`_`+J,n),J++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Hl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Ul(e,t){for(;e!==null;)e.tag===5?Dp(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Ul(e.child,t),e=e.sibling}function Wl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Wl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=hi(t.default,t.share),t!==`none`&&(Vl(e,n,t,null,!1)||Ul(e.child,!1))}e=e.sibling}}function Gl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=pi(r,n),a=hi(r.default,n.paired?r.share:r.enter);a===`none`?Wl(e):Vl(e,i,a,null,!1)?(Wl(e),n.paired||t||Nd(e,r.onEnter)):Ul(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Gl(e,t),e=e.sibling;else Wl(e)}function Kl(e){if(Ll!==null&&Ll.size!==0){var t=Ll;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=hi(n.default,n.share);if(a!==`none`&&(Vl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Ul(e.child,!1)),t.delete(r),t.size===0)break}}}Kl(e)}e=e.sibling}}}function ql(e){if(e.tag===30){var t=e.memoizedProps,n=pi(t,e.stateNode),r=Ll===null?void 0:Ll.get(n),i=hi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Vl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ll.delete(n),Nd(e,t.onShare)):Ul(e.child,!1)),Ll!==null&&Kl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ql(e),e=e.sibling;else Ll!==null&&Kl(e)}function Jl(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=pi(t,e.stateNode);t=hi(t.default,t.update),e.flags&=-5,t!==`none`&&Vl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Jl(e);e=e.sibling}}function Yl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ul(e.child,!1))}Yl(e)}e=e.sibling}}function Xl(e){if(e.tag===30)e.stateNode.paired=null,Ul(e.child,!1),Yl(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Xl(e),e=e.sibling;else Yl(e)}function Zl(e){for(e=e.child;e!==null;)e.tag===30?Ul(e.child,!1):e.subtreeFlags&33554432&&Zl(e),e=e.sibling}function Ql(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&J<a.length){var l=a[J],u=kp(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Ep(c,J===0?n:n+`_`+J,i),s&&e.flags&4||(zl===null&&(zl=[]),zl.push(c,J===0?r:r+`_`+J,t.memoizedProps)),J++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:Ql(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function $l(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=pi(n,r),a=hi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Ap)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;J=0,i=Ql(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&$l(e,t);e=e.sibling}}var eu=!1,tu=!1,nu=!1,ru=!1,iu=typeof WeakSet==`function`?WeakSet:Set,au=null,ou=!1,su=!1,cu=!1,lu=!1;function uu(e,t,n){if(e=e.containerInfo,cp=_h,e=Ur(e),Wr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(lp={focusedElem:e,selectionRange:r},_h=!1,n=(n&335544064)===n,au=t,t=n?9270:1024;au!==null;){if(e=au,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&ql(r[a]);if(e.alternate===null&&e.flags&2)n&&Rl(e),du(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&ql(r),du(n);continue}if(r!==null&&r.memoizedState!==null){n&&Rl(e),du(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,au=r):(n&&Jl(e),du(n))}}Ll=null}function du(e){for(;au!==null;){var t=au,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=vc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){mf(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)rm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:rm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=pi(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=hi(a.default,a.update),a!==`none`&&Vl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,au=r;break}au=t.return}}function fu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Mu(e,n),r&4&&vl(5,n);break;case 1:if(Mu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){mf(n,n.return,e)}else{var i=vc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){mf(n,n.return,e)}}}r&64&&bl(n),r&512&&Sl(n,n.return);break;case 3:if(Mu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{yo(e,t)}catch(e){mf(n,n.return,e)}}break;case 27:t===null&&r&4&&Fl(n);case 26:case 5:Mu(e,n),t===null&&r&4&&kl(n),r&512&&Sl(n,n.return);break;case 12:Mu(e,n);break;case 31:Mu(e,n),r&4&&xu(e,n);break;case 13:Mu(e,n),r&4&&Su(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=vf.bind(null,n),lm(e,n))));break;case 22:if(r=n.memoizedState!==null||eu,!r){var a=t!==null&&t.memoizedState!==null||tu;t=eu,i=tu,eu=r,(tu=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Pu(e,n,r)):Mu(e,n),eu=t,tu=i}break;case 30:Mu(e,n),r&512&&Sl(n,n.return);break;case 7:r&512&&Sl(n,n.return);default:Mu(e,n)}}function pu(e,t){for(e=e.child;e!==null;)mu(e,t),e=e.sibling}function mu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){mf(e,e.return,t)}hu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,F=!0}catch(t){mf(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?Tp(s,!0):Tp(e.stateNode,!1)}catch(t){mf(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&pu(e,t);break;default:pu(e,t)}}function hu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:mu(n,r);break e;case 22:n.memoizedState===null&&hu(n,r);break e;default:hu(n,r)}}e=e.sibling}}function gu(e){var t=e.alternate;t!==null&&(e.alternate=null,gu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&It(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var _u=null,vu=!1;function yu(e,t,n){for(n=n.child;n!==null;)bu(e,t,n),n=n.sibling}function bu(e,t,n){if(tt&&typeof tt.onCommitFiberUnmount==`function`)try{tt.onCommitFiberUnmount(et,n)}catch{}switch(n.tag){case 26:tu||Cl(n,t),yu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!tu&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:tu||Cl(n,t),El(n);var r=_u,i=vu;Cp(n.type)&&(_u=n.stateNode,vu=!1),yu(e,t,n),_m(n.stateNode,n.type,n.memoizedProps),_u=r,vu=i;break;case 5:tu||Cl(n,t),El(n);case 6:if(n.tag===6&&El(n),r=_u,i=vu,_u=null,yu(e,t,n),_u=r,vu=i,_u!==null){if(vu)try{(_u.nodeType===9?_u.body:_u.nodeName===`HTML`?_u.ownerDocument.body:_u).removeChild(n.stateNode),F=!0}catch(e){mf(n,t,e)}else try{_u.removeChild(n.stateNode),F=!0}catch(e){mf(n,t,e)}}break;case 18:_u!==null&&(vu?(e=_u,wp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):wp(_u,n.stateNode));break;case 4:r=_u,i=vu,_u=n.stateNode.containerInfo,vu=!0,yu(e,t,n),_u=r,vu=i;break;case 0:case 11:case 14:case 15:yl(2,n,t),tu||yl(4,n,t),yu(e,t,n);break;case 1:tu||(Cl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&xl(n,t,r)),yu(e,t,n);break;case 21:yu(e,t,n);break;case 22:tu=(r=tu)||n.memoizedState!==null,yu(e,t,n),tu=r;break;case 30:Cl(n,t),yu(e,t,n);break;case 7:tu||Cl(n,t),yu(e,t,n);break;default:yu(e,t,n)}}function xu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){mf(t,t.return,e)}}}function Su(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){mf(t,t.return,e)}}function Cu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new iu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new iu),t;default:throw Error(i(435,e.tag))}}function wu(e,t){var n=Cu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=yf.bind(null,e,t);t.then(r,r)}})}function Tu(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Cp(l.type)){_u=l.stateNode,vu=!1;break e}break;case 5:_u=l.stateNode,vu=!1;break e;case 3:case 4:_u=l.stateNode.containerInfo,vu=!0;break e}l=l.return}if(_u===null)throw Error(i(160));bu(s,c,o),_u=null,vu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Du(t,e,n),t=t.sibling}var Eu=null;function Du(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Tu(t,e,n),Ou(e),a&4&&(yl(3,e,e.return),vl(3,e),yl(5,e,e.return));break;case 1:Tu(t,e,n),Ou(e),a&512&&(tu||r===null||Cl(r,r.return)),a&64&&eu&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Eu,Tu(t,e,n),Ou(e),a&512&&(tu||r===null||Cl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(eu)e.stateNode=pp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Pt]||r[Dt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),Q(r,t,n),r[Dt]=e,P(r),t=r;break e;case`link`:if(o=Km(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),Q(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Km(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),Q(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Dt]=e,P(r),t=r}e.stateNode=t}}else eu||qm(o,e.type,e.stateNode)}else e.stateNode=Vm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Al(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||tu||t.parentNode.removeChild(t)):a.count--,n===null?eu||qm(o,e.type,e.stateNode):Vm(o,n,e.memoizedProps))}break;case 27:Tu(t,e,n),Ou(e),a&512&&(tu||r===null||Cl(r,r.return)),r!==null&&a&4&&Al(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=nu,nu=!1,Tu(t,e,n),nu=o,Ou(e),a&512&&(tu||r===null||Cl(r,r.return)),e.flags&32){t=e.stateNode;try{mn(t,``),F=!0}catch(t){mf(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Al(e,t,r===null?t:r.memoizedProps)),a&1024&&(ru=!0);break;case 6:if(Tu(t,e,n),Ou(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,F=!0}catch(t){mf(e,e.return,t)}}break;case 3:if(F=!1,Gm=null,o=Eu,Eu=xm(t.containerInfo),Tu(t,e,n),Eu=o,Ou(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){mf(e,e.return,t)}ru&&(ru=!1,ku(e)),F=!1;break;case 4:a=nu,nu=eu,r=Xt(),o=Eu,Eu=xm(e.stateNode.containerInfo),Tu(t,e,n),Ou(e),Eu=o,F&&su&&(cu=!0),F=r,nu=a;break;case 12:Tu(t,e,n),Ou(e);break;case 31:Tu(t,e,n),Ou(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,wu(e,t)));break;case 13:Tu(t,e,n),Ou(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(md=Ge()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,wu(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=eu,l=tu,u=nu;eu=c||o,nu=u||o,tu=l||s,Tu(t,e,n),tu=l,nu=u,eu=c,Ou(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||eu||tu||(t=s||tu,n=eu,r=tu,eu=o||eu,tu=t,Nu(e,2),eu=n,tu=r),!o&&nu||pu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,wu(e,n))));break;case 19:Tu(t,e,n),Ou(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,wu(e,t)));break;case 30:a&512&&(tu||r===null||Cl(r,r.return)),a=Xt(),o=su,s=(n&335544064)===n,c=e.memoizedProps,su=s&&hi(c.default,c.update)!==`none`,Tu(t,e,n),Ou(e),s&&r!==null&&F&&(e.flags|=4),su=o,F=a;break;case 21:break;case 7:a&512&&(tu||r===null||Cl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Tu(t,e,n),Ou(e)}}function Ou(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(jl(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Ol(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Dl(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Pl(e,Ml(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(mn(l,``),n.flags&=-33),Pl(e,Ml(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Nl(e,Ml(e),u,s);break;default:throw Error(i(161))}}catch(t){mf(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ku(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;ku(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,_h=!0,t.reset(),_h=!1),e=e.sibling}}function Au(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)ju(t,e),t=t.sibling;else $l(t,!1)}function ju(e,t){var n=e.alternate;if(n===null)Gl(e,!1);else switch(e.tag){case 3:if(lu=ou=!1,Bl(),Au(t,e),!ou&&!cu){if(e=zl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Dp(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),lu=!0}zl=null;break;case 5:Au(t,e);break;case 4:r=ou,ou=!1,Au(t,e),ou&&(cu=!0),ou=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Au(t,e):Gl(e,!1));break;case 30:r=ou,i=Bl(),ou=!1,Au(t,e),ou&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=pi(a,o),o=pi(n.memoizedProps,o);var s=hi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,J=0,t=Ql(e,n,t,o,s,a,!0),J!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),zl=i):i!==null&&(i.push.apply(i,zl),zl=i),ou=e.flags&32?!0:r;break;default:Au(t,e)}}function Mu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)fu(e,t.alternate,t),t=t.sibling}function Nu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:yl(4,n,n.return),Nu(n,r);break;case 1:Cl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&xl(n,n.return,i),Nu(n,r);break;case 27:r&2&&_m(n.stateNode,n.type,n.memoizedProps);case 5:Cl(n,n.return),n.tag!==5&&n.tag!==27||El(n),Nu(n,r);break;case 6:El(n);break;case 26:Cl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||tu||i.parentNode.removeChild(i),Nu(n,r);break;case 22:n.memoizedState===null&&Nu(n,r);break;case 30:Cl(n,n.return),Nu(n,r);break;case 7:Cl(n,n.return);default:Nu(n,r)}e=e.sibling}}function Pu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Pu(i,a,n),vl(4,a);break;case 1:if(Pu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){mf(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)vo(l[i],c)}catch(e){mf(r,r.return,e)}}s&&o&64&&bl(a),Sl(a,a.return);break;case 27:n&2&&Fl(a);case 5:a.tag!==5&&a.tag!==27||Tl(a),Pu(i,a,n),s&&r===null&&o&4&&kl(a),Sl(a,a.return);break;case 6:Tl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||eu||qm(xm(c.ownerDocument),a.type,c),Pu(i,a,n),s&&r===null&&o&4&&kl(a),Sl(a,a.return);break;case 12:Pu(i,a,n);break;case 31:Pu(i,a,n),s&&o&4&&xu(i,a);break;case 13:Pu(i,a,n),s&&o&4&&Su(i,a);break;case 22:a.memoizedState===null&&Pu(i,a,n),Sl(a,a.return);break;case 30:Pu(i,a,n),Sl(a,a.return);break;case 7:Sl(a,a.return);default:Pu(i,a,n)}t=t.sibling}}function Fu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Da(n))}function Iu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Da(e))}function Lu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Ru(e,t,n,r),t=t.sibling;else i&&Zl(t)}function Ru(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Xl(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Lu(e,t,n,r),a&2048&&vl(9,t);break;case 1:Lu(e,t,n,r);break;case 3:Lu(e,t,n,r),i&&lu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Da(a)));break;case 12:if(a&2048){Lu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){mf(t,t.return,e)}}else Lu(e,t,n,r);break;case 31:case 13:Lu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&Xl(t),o._visibility&2?Lu(e,t,n,r):(o._visibility|=2,zu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&Xl(s),o._visibility&2?Lu(e,t,n,r):Bu(e,t)),a&2048&&Fu(s,t);break;case 24:Lu(e,t,n,r),a&2048&&Iu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Ul(a.child,!0),Ul(t.child,!0))),Lu(e,t,n,r);break;default:Lu(e,t,n,r)}}function zu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:zu(a,o,s,c,i),vl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,zu(a,o,s,c,i)):u._visibility&2?zu(a,o,s,c,i):Bu(a,o),i&&l&2048&&Fu(o.alternate,o);break;case 24:zu(a,o,s,c,i),i&&l&2048&&Iu(o.alternate,o);break;default:zu(a,o,s,c,i)}t=t.sibling}}function Bu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Bu(n,r),i&2048&&Fu(r.alternate,r);break;case 24:Bu(n,r),i&2048&&Iu(r.alternate,r);break;default:Bu(n,r)}t=t.sibling}}var Vu=8192;function Hu(e,t,n){if(e.subtreeFlags&Vu)for(e=e.child;e!==null;)Uu(e,t,n),e=e.sibling}function Uu(e,t,n){switch(e.tag){case 26:Hu(e,t,n),e.flags&Vu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Qm(n,e)):$m(n,Eu,e.memoizedState,e.memoizedProps));break;case 5:Hu(e,t,n),e.flags&Vu&&(e=e.stateNode,(t&335544128)===t&&Qm(n,e));break;case 3:case 4:var r=Eu;Eu=xm(e.stateNode.containerInfo),Hu(e,t,n),Eu=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Vu,Vu=16777216,Hu(e,t,n),Vu=r):Hu(e,t,n));break;case 30:if((e.flags&Vu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ll===null&&(Ll=new Map),Ll.set(r,i)}Hu(e,t,n);break;default:Hu(e,t,n)}}function Wu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Gu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];au=r,Ju(r,e)}Wu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ku(e),e=e.sibling}function Ku(e){switch(e.tag){case 0:case 11:case 15:Gu(e),e.flags&2048&&yl(9,e,e.return);break;case 3:case 12:Gu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,qu(e)):Gu(e);break;default:Gu(e)}}function qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];au=r,Ju(r,e)}Wu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:yl(8,t,t.return),qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,qu(t));break;default:qu(t)}e=e.sibling}}function Ju(e,t){for(;au!==null;){var n=au;switch(n.tag){case 0:case 11:case 15:yl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Da(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,au=r;else for(n=e;au!==null;){r=au;var i=r.sibling,a=r.return;if(gu(r),r===n){au=null;break}if(i!==null){i.return=a,au=i;break}au=a}}}var Yu={getCacheForType:function(e){var t=ya(Ta),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ya(Ta).controller.signal}},Xu=typeof WeakMap==`function`?WeakMap:Map,Zu=0,Qu=null,Y=null,X=0,$u=0,ed=null,td=!1,nd=!1,rd=!1,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=null,fd=null,pd=!1,md=0,hd=0,gd=1/0,_d=null,vd=null,yd=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return Zu&2&&X!==0?X&-X:j.T===null?wt():Ff()}function Md(){if(ld===0){if(!(X&536870912)||K){var e=ct;ct<<=1,!(ct&3932160)&&(ct=262144),ld=e}else ld=536870912}return e=To.current,e!==null&&(e.flags|=32),ld}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Fp(pi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===Qu&&($u===2||$u===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,X,ld,!1)),_t(e,n),Zu&2&&e===Qu||(e===Qu&&(!(Zu&2)&&(sd|=n),ad===4&&Rd(e,X,ld,!1)),Df(e))}function Fd(e,t,n){if(Zu&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||ft(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){nd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=dd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(rd&&!l){c.errorRecoveryDisabledLanes|=o,sd|=o,a=4;break e}o=fd,fd=a,o!==null&&(fd===null?fd=o:fd.push.apply(fd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ld,!td);break e;case 2:fd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=md+300-Ge(),10<a)){if(Rd(r,t,ld,!td),dt(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=_p(Id.bind(null,r,n,fd,_d,pd,t,ld,sd,ud,td,o,`Throttled`,-0,0),a);break e}Id(r,n,fd,_d,pd,t,ld,sd,ud,td,o,null,-0,0)}break}}while(1);Df(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Sn},Ll=null,Uu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=rh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?md-Ge():(a&4194048)===a?hd-Ge():0,m=th(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!U(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=pt(e,t),t&=~cd,t&=~sd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-rt(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&yt(e,n,t)}function zd(){return Zu&6?!0:(Of(0,!1),!1)}function Bd(){if(Y!==null){if($u===0)var e=Y.return;else e=Y,da=ua=null,es(e),$a=null,eo=0,e=Y;for(;e!==null;)_l(e.alternate,e),e=e.return;Y=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,vp(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),Qu=e,Y=n=Ai(e.current,null),X=t,$u=0,ed=null,td=!1,nd=ft(e,t),rd=!1,ud=ld=cd=sd=od=ad=0,fd=dd=null,pd=!1,id=pt(e,t),bi(),n}function Hd(e,t){q=null,j.H=uc,t===Ua||t===Ga?(t=Za(),$u=3):t===Wa?(t=Za(),$u=4):$u=t===Oc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,ed=t,Y===null&&(ad=1,Sc(e,Ri(t,e.current)))}function Ud(){var e=To.current;return e===null?!0:(X&4194048)===X?Eo===null:(X&62914560)===X||X&536870912?e===Eo:!1}function Wd(){var e=j.H;return j.H=uc,e===null?uc:e}function Gd(){var e=j.A;return j.A=Yu,e}function Kd(){ad=4,td||(X&4194048)!==X&&To.current!==null||(nd=!0),!(od&0x7ffffff)&&!(sd&0x7ffffff)||Qu===null||Rd(Qu,X,ld,!1)}function qd(e,t,n){var r=Zu;Zu|=2;var i=Wd(),a=Gd();(Qu!==e||X!==t)&&(_d=null,Vd(e,t)),t=!1;var o=ad;e:do try{if($u!==0&&Y!==null){var s=Y,c=ed;switch($u){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:To.current===null&&(t=!0);var l=$u;if($u=0,ed=null,$d(e,s,c,l),n&&nd){o=0;break e}break;default:l=$u,$u=0,ed=null,$d(e,s,c,l)}}Jd(),o=ad;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,da=ua=null,Zu=r,j.H=i,j.A=a,Y===null&&(Qu=null,X=0,bi()),o}function Jd(){for(;Y!==null;)Zd(Y)}function Yd(e,t){var n=Zu;Zu|=2;var r=Wd(),a=Gd();Qu!==e||X!==t?(_d=null,gd=Ge()+500,Vd(e,t)):nd=ft(e,t);e:do try{if($u!==0&&Y!==null){t=Y;var o=ed;t:switch($u){case 1:$u=0,ed=null,$d(e,t,o,1);break;case 2:case 9:if(qa(o)){$u=0,ed=null,Qd(t);break}t=function(){$u!==2&&$u!==9||Qu!==e||($u=7),Df(e)},o.then(t,t);break e;case 3:$u=7;break e;case 4:$u=5;break e;case 7:qa(o)?($u=0,ed=null,Qd(t)):($u=0,ed=null,$d(e,t,o,7));break;case 5:var s=null;switch(Y.tag){case 26:s=Y.memoizedState;case 5:case 27:var c=Y;if(s?Xm(s):c.stateNode.complete){$u=0,ed=null;var l=c.sibling;if(l!==null)Y=l;else{var u=c.return;u===null?Y=null:(Y=u,ef(u))}break t}}$u=0,ed=null,$d(e,t,o,5);break;case 6:$u=0,ed=null,$d(e,t,o,6);break;case 8:Bd(),ad=6;break e;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return da=ua=null,j.H=r,j.A=a,Zu=n,Y===null?(Qu=null,X=0,bi(),ad):0}function Xd(){for(;Y!==null&&!Ue();)Zd(Y)}function Zd(e){var t=cl(e.alternate,e,id);e.memoizedProps=e.pendingProps,t===null?ef(e):Y=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Hc(n,t,t.pendingProps,t.type,void 0,X);break;case 11:t=Hc(n,t,t.pendingProps,t.type.render,t.ref,X);break;case 5:es(t);var r=t;r===Zi&&(K?(ia(r),r.tag===5&&r.stateNode!=null&&(Qi=r.stateNode)):(ia(r),K=!0));default:_l(n,t),t=Y=ji(t,id),t=cl(n,t,id)}e.memoizedProps=e.pendingProps,t===null?ef(e):Y=t}function $d(e,t,n,r){da=ua=null,es(t),$a=null,eo=0;var i=t.return;try{if(Dc(e,i,t,n,X)){ad=1,Sc(e,Ri(n,e.current)),Y=null;return}}catch(t){if(i!==null)throw Y=i,t;ad=1,Sc(e,Ri(n,e.current)),Y=null;return}t.flags&32768?(K||r===1?e=!0:nd||X&536870912?e=!1:(td=e=!0,(r===2||r===9||r===3||r===6)&&(r=To.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,td);return}e=t.return;var n=hl(t.alternate,t,id);if(n!==null){Y=n;return}if(t=t.sibling,t!==null){Y=t;return}Y=t=e}while(t!==null);ad===0&&(ad=5)}function tf(e,t){do{var n=gl(e.alternate,e);if(n!==null){n.flags&=32767,Y=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Y=e;return}Y=e=n}while(e!==null);ad=6,Y=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(yd!==0);if(Zu&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===Qu&&(Y=Qu=null,X=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=yi,vt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Aa(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,bf(Ye,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Il=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=j.T,j.T=null,i=M.p,M.p=2,a=Zu,Zu|=4;try{uu(e,t,n)}finally{Zu=a,M.p=i,j.T=r}}yd=1,Il?Ed=Np(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){yd!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){yd===3&&(yd=0,ju(xd,bd),yd=4)}function sf(){if(yd===1){yd=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=j.T,j.T=null;var i=M.p;M.p=2;var a=Zu;Zu|=4;try{su=cu=!1,Du(t,e,n),n=lp;var o=Ur(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Hr(s.ownerDocument.documentElement,s)){if(c!==null&&Wr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Vr(s,h),v=Vr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}_h=!!cp,lp=cp=null}finally{Zu=a,M.p=i,j.T=r}}e.current=t,yd=2}}function cf(){if(yd===2){yd=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=j.T,j.T=null;var r=M.p;M.p=2;var i=Zu;Zu|=4;try{fu(e,t.alternate,t)}finally{Zu=i,M.p=r,j.T=n}}yd=3}}function lf(){if(yd===4||yd===3){yd=0;var e=Ed;Ed=null,We();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?yd=5:(yd=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(vd=null),Ct(r),n=n.stateNode,tt&&typeof tt.onCommitFiberRoot==`function`)try{tt.onCommitFiberRoot(et,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=j.T,a=M.p,M.p=2,j.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{j.T=n,M.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Df(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Of(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Da(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(yd!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Ct(Sd),r=j.T,a=M.p;try{M.p=32>n?32:n,j.T=null,n=wd,wd=null;var o=bd,s=Sd;if(yd=0,xd=bd=null,Sd=0,Zu&6)throw Error(i(331));var c=Zu;if(Zu|=4,Ku(o.current),Ru(o,o.current,s,n),Zu=c,Of(0,!1),tt&&typeof tt.onPostCommitFiberRoot==`function`)try{tt.onPostCommitFiberRoot(et,o)}catch{}return!0}finally{M.p=a,j.T=r,uf(e,t)}}function pf(e,t,n){t=Ri(n,t),t=wc(e.stateNode,t,2),e=fo(e,t,2),e!==null&&(_t(e,2),Df(e))}function mf(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(vd===null||!vd.has(r))){e=Ri(n,e),n=Tc(2),r=fo(t,n,2),r!==null&&(Ec(n,r,t,e),_t(r,2),Df(r));break}}t=t.return}}function hf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Xu;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(rd=!0,i.add(n),e=gf.bind(null,e,t,n),t.then(e,e))}function gf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Qu===e&&(X&n)===n&&(ad===4||ad===3&&(X&62914560)===X&&300>Ge()-md?Zu&2?cd|=n:Vd(e,0):cd|=n,ud===X&&(ud=0)),Df(e)}function _f(e,t){t===0&&(t=ht()),e=Ci(e,t),e!==null&&(_t(e,t),Df(e))}function vf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),_f(e,n)}function yf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),_f(e,n)}function bf(e,t){return Ve(e,t)}var xf=null,Sf=null,Cf=!1,wf=!1,Tf=!1,Ef=0;function Df(e){e!==Sf&&e.next===null&&(Sf===null?xf=Sf=e:Sf=Sf.next=e),wf=!0,Cf||(Cf=!0,Pf())}function Of(e,t){if(!Tf&&wf){Tf=!0;do for(var n=!1,r=xf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-rt(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Nf(r,a))}else a=X,a=dt(r,r===Qu?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||ft(r,a)||(n=!0,Nf(r,a))}r=r.next}while(n);Tf=!1}}function kf(){Af()}function Af(){wf=Cf=!1;var e=0;Ef!==0&&gp()&&(e=Ef);for(var t=Ge(),n=null,r=xf;r!==null;){var i=r.next,a=jf(r,t);a===0?(r.next=null,n===null?xf=i:n.next=i,i===null&&(Sf=n)):(n=r,(e!==0||a&3)&&(wf=!0)),r=i}yd!==0&&yd!==5||Of(e,!1),Ef!==0&&(Ef=0)}function jf(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-rt(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=mt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Qu,n=X,n=dt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&($u===2||$u===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&He(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||ft(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&He(r),Ct(n)){case 2:case 8:n=Je;break;case 32:n=Ye;break;case 268435456:n=Ze;break;default:n=Ye}return r=Mf.bind(null,e),n=Ve(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&He(r),e.callbackPriority=2,e.callbackNode=null,2}function Mf(e,t){if(yd!==0&&yd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=X;return r=dt(e,e===Qu?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),jf(e,Ge()),e.callbackNode!=null&&e.callbackNode===n?Mf.bind(null,e):null)}function Nf(e,t){if(df())return null;Fd(e,t,!0)}function Pf(){xp(function(){Zu&6?Ve(qe,kf):Af()})}function Ff(){if(Ef===0){var e=Na;e===0&&(e=st,st<<=1,!(st&261888)&&(st=256)),Ef=e}return Ef}function If(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:xn(e)}function Lf(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=If((i[Ot]||null).action),o=r.submitter;o&&(t=(t=o[Ot]||null)?If(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Un(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ef!==0){var e=new FormData(i,o);Xs(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),Xs(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Rf=0;Rf<ui.length;Rf++){var zf=ui[Rf];di(zf.toLowerCase(),`on`+(zf[0].toUpperCase()+zf.slice(1)))}di(ni,`onAnimationEnd`),di(ri,`onAnimationIteration`),di(ii,`onAnimationStart`),di(`dblclick`,`onDoubleClick`),di(`focusin`,`onFocus`),di(`focusout`,`onBlur`),di(ai,`onTransitionRun`),di(oi,`onTransitionStart`),di(si,`onTransitionCancel`),di(ci,`onTransitionEnd`),Gt(`onMouseEnter`,[`mouseout`,`mouseover`]),Gt(`onMouseLeave`,[`mouseout`,`mouseover`]),Gt(`onPointerEnter`,[`pointerout`,`pointerover`]),Gt(`onPointerLeave`,[`pointerout`,`pointerover`]),Wt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Wt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Wt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Wt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Wt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Wt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var Bf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Vf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(Bf));function Hf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){gi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){gi(e)}i.currentTarget=null,a=c}}}}function Z(e,t){var n=t[At];n===void 0&&(n=t[At]=new Set);var r=e+`__bubble`;n.has(r)||(Kf(t,e,2,!1),n.add(r))}function Uf(e,t,n){var r=0;t&&(r|=4),Kf(n,e,r,t)}var Wf=`_reactListening`+Math.random().toString(36).slice(2);function Gf(e){if(!e[Wf]){e[Wf]=!0,Ht.forEach(function(t){t!==`selectionchange`&&(Vf.has(t)||Uf(t,!1,e),Uf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Wf]||(t[Wf]=!0,Uf(`selectionchange`,!1,t))}}function Kf(e,t,n,r){switch(Ch(t)){case 2:var i=vh;break;case 8:i=yh;break;default:i=bh}n=i.bind(null,t,n,e),i=void 0,!Mn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function qf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Lt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}kn(function(){var r=a,i=wn(n),s=[];e:{var c=li.get(e);if(c!==void 0){var l=Un,u=e;switch(e){case`keypress`:if(Rn(n)===0)break e;case`keydown`:case`keyup`:l=or;break;case`focusin`:u=`focus`,l=Qn;break;case`focusout`:u=`blur`,l=Qn;break;case`beforeblur`:case`afterblur`:l=Qn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Xn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Zn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=cr;break;case ni:case ri:case ii:l=$n;break;case ci:l=R;break;case`scroll`:case`scrollend`:l=Gn;break;case`wheel`:l=lr;break;case`copy`:case`cut`:case`paste`:l=er;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=sr;break;case`submit`:l=L;break;case`toggle`:case`beforetoggle`:l=ur}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=An(m,p),g!=null&&d.push(Jf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==Cn&&(u=n.relatedTarget||n.fromElement)&&(Lt(u)||u[kt]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Lt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=Xn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=sr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:zt(c),h=l==null?u:zt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Lt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?ee(c,l,Xf):null,c!==null&&Zf(s,u,c,d,!1),l!==null&&f!==null&&Zf(s,f,l,d,!0)))}e:{if(c=r?zt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Ar;else if(wr(c)){if(jr)_=Lr;else{_=Ir;var v=Fr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&vn(r.elementType)&&(_=Ar):_=V;if(_&&=_(e,r)){Tr(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?zt(r):window,e){case`focusin`:(wr(v)||v.contentEditable===`true`)&&(Kr=v,qr=r,Jr=null);break;case`focusout`:Jr=qr=Kr=null;break;case`mousedown`:Yr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Yr=!1,Xr(s,n,i);break;case`selectionchange`:if(Gr)break;case`keydown`:case`keyup`:Xr(s,n,i)}var y;if(fr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else br?vr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(hr&&n.locale!==`ko`&&(br||b!==`onCompositionStart`?b===`onCompositionEnd`&&br&&(y=Ln()):(Pn=i,Fn=`value`in Pn?Pn.value:Pn.textContent,br=!0)),v=Yf(r,b),0<v.length&&(b=new tr(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=yr(n),y!==null&&(b.data=y)))),(y=mr?xr(e,n):Sr(e,n))&&(b=Yf(r,`onBeforeInput`),0<b.length&&(v=new tr(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),Lf(s,e,r,n,i)}Hf(s,t)})}function Jf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Yf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=An(e,n),i!=null&&r.unshift(Jf(e,i,a)),i=An(e,t),i!=null&&r.push(Jf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Xf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Zf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=An(n,a),l!=null&&o.unshift(Jf(n,l,c))):i||(l=An(n,a),l!=null&&o.push(Jf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Qf=/\r\n?/g,$f=/\u0000|\uFFFD/g;function ep(e){return(typeof e==`string`?e:``+e).replace(Qf,`
`).replace($f,``)}function tp(e,t){return t=ep(t),ep(e)===t}function np(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||mn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&mn(e,``+r);else return;break;case`className`:Qt(e,`class`,r);break;case`tabIndex`:Qt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Qt(e,n,r);break;case`style`:_n(e,r,o);return;case`data`:if(t!==`object`){Qt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=xn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&np(e,t,`name`,a.name,a,null),np(e,t,`formEncType`,a.formEncType,a,null),np(e,t,`formMethod`,a.formMethod,a,null),np(e,t,`formTarget`,a.formTarget,a,null)):(np(e,t,`encType`,a.encType,a,null),np(e,t,`method`,a.method,a,null),np(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=xn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Sn);return;case`onScroll`:r!=null&&Z(`scroll`,e);return;case`onScrollEnd`:r!=null&&Z(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=xn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Z(`beforetoggle`,e),Z(`toggle`,e),Zt(e,`popover`,r);break;case`xlinkActuate`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:$t(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:$t(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:$t(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Zt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=yn.get(n)||n,Zt(e,n,r);else return}F=!0}function rp(e,t,n,r,a,o){switch(n){case`style`:_n(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)mn(e,r);else if(typeof r==`number`||typeof r==`bigint`)mn(e,``+r);else return;break;case`onScroll`:r!=null&&Z(`scroll`,e);return;case`onScrollEnd`:r!=null&&Z(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Sn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Ut.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Ot]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}F=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Zt(e,n,r)}return}F=!0}function Q(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Z(`error`,e),Z(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:np(e,t,o,s,n,null)}}a&&np(e,t,`srcSet`,n.srcSet,n,null),r&&np(e,t,`src`,n.src,n,null);return;case`input`:Z(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:np(e,t,r,d,n,null)}}ln(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Z(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:np(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&dn(e,!!r,n,!0):dn(e,!!r,t,!1);return;case`textarea`:for(s in Z(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:np(e,t,s,c,n,null)}pn(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:np(e,t,l,r,n,null));return;case`dialog`:Z(`beforetoggle`,e),Z(`toggle`,e),Z(`cancel`,e),Z(`close`,e);break;case`iframe`:case`object`:Z(`load`,e);break;case`video`:case`audio`:for(r=0;r<Bf.length;r++)Z(Bf[r],e);break;case`image`:Z(`error`,e),Z(`load`,e);break;case`details`:Z(`toggle`,e);break;case`embed`:case`source`:case`link`:Z(`error`,e),Z(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:np(e,t,u,r,n,null)}return;default:if(vn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&rp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&np(e,t,c,r,n,null))}var ip={};function ap(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||np(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(F=!0),o=m;break;case`name`:m!==f&&(F=!0),a=m;break;case`checked`:m!==f&&(F=!0),u=m;break;case`defaultChecked`:m!==f&&(F=!0),d=m;break;case`value`:m!==f&&(F=!0),s=m;break;case`defaultValue`:m!==f&&(F=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&np(e,t,p,m,r,f)}}cn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||np(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(F=!0),p=o;break;case`defaultValue`:o!==l&&(F=!0),c=o;break;case`multiple`:o!==l&&(F=!0),s=o;default:o!==l&&np(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?dn(e,!!n,n?[]:``,!1):dn(e,!!n,t,!0)):dn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:np(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(F=!0),p=a;break;case`defaultValue`:a!==o&&(F=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&np(e,t,s,a,r,o)}fn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:np(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(F=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):np(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&np(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:np(e,t,u,p,r,m)}return;default:if(vn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&rp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||rp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&np(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||np(e,t,f,p,r,m)}function op(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function sp(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&op(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&op(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var cp=null,lp=null;function up(e){return e.nodeType===9?e:e.ownerDocument}function dp(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function fp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function pp(e,t,n,r){return n=up(n).createElement(e),n[Dt]=r,n[Ot]=t,Q(n,e,t),P(n),n}function mp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var hp=null;function gp(){var e=window.event;return e&&e.type===`popstate`?e!==hp&&(hp=e,!0):(hp=null,!1)}var _p=typeof setTimeout==`function`?setTimeout:void 0,vp=typeof clearTimeout==`function`?clearTimeout:void 0,yp=typeof Promise==`function`?Promise:void 0,bp=typeof requestAnimationFrame==`function`?requestAnimationFrame:_p,xp=typeof queueMicrotask==`function`?queueMicrotask:yp===void 0?_p:function(e){return yp.resolve(null).then(e).catch(Sp)};function Sp(e){setTimeout(function(){throw e})}function Cp(e){return e===`head`}function wp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)vm(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,vm(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Pt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&vm(e.ownerDocument.body)}n=i}while(n);Hh(t)}function Tp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Ep(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Dp(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Op(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function kp(e){return Op(e.getBoundingClientRect(),getComputedStyle(e),e)}function Ap(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Op(t,n,e)}function jp(e){return e.documentElement.clientHeight}function Mp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Np(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(jp(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Zm(f),u>eh){s.length=o;break}f=new Promise(Mp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Pp(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Pp.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:E({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Pp.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Pp.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Fp(e){return{name:e,group:new Pp(`group`,e),imagePair:new Pp(`image-pair`,e),old:new Pp(`old`,e),new:new Pp(`new`,e)}}function Ip(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ip.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Vp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=zp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),m(this._fragmentFiber.child,!1,Lp,e,s,r)}this._eventListeners=a}};function Lp(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Ip.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Vp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=zp(i.optionsOrUseCapture),m(this._fragmentFiber.child,!1,Rp,e,n,i),r.splice(t,1),a!==null&&a()}};function Rp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function zp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Bp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Vp(e,t,n,r){if(e.length===0)return-1;r=Bp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&Bp(a.optionsOrUseCapture)===r)return i}return-1}Ip.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,zp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,zp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Ip.prototype.focus=function(e){m(this._fragmentFiber.child,!0,Hp,e,void 0,void 0)};function Hp(e,t){return e.tag!==6&&(e=b(e),mm(e,t))}Ip.prototype.focusLast=function(e){var t=[];m(this._fragmentFiber.child,!0,Up,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Hp(t[n],e);n--);};function Up(e,t){return t.push(e),!1}Ip.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=up(e).activeElement,e!==null&&m(this._fragmentFiber.child,!1,Wp,e,void 0,void 0))};function Wp(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Ip.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,Gp,e,void 0,void 0)};function Gp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Ip.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),m(this._fragmentFiber.child,!1,Kp,e,void 0,void 0);for(var n=t=0;n<qp.length;n++){var r=qp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):qp[t++]=r}qp.length=t}};function Kp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var qp=[],Jp=!1;function Yp(e,t,n){qp.push({fragmentInstance:e,observer:t,instance:n}),Jp||(Jp=!0,hm(function(){Jp=!1;var e=qp;qp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Ip.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,Xp,e,void 0,void 0),e};function Xp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Ip.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Ip.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];m(this._fragmentFiber.child,!1,Up,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Zp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Zp(e,t,n,r,i){var a=Lt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=ee(n,a,T),t===null?t=!1:(m(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=ee(r,a,T),t===null?t=!1:(m(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Qp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ip.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];m(this._fragmentFiber.child,!1,Up,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Qp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Qp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function $p(e,t){return e=b(e),em(e,t),!1}function em(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,zp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<qp.length;i++){var a=qp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(qp[r++]=a)}qp.length=r,n.observe(e)}),em(e,t))}function nm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,zp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Yp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function rm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:rm(n),It(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function im(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Pt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=um(e.nextSibling),e===null)break}return null}function am(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=um(e.nextSibling),e===null))return null;return e}function om(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=um(e.nextSibling),e===null))return null;return e}function sm(e){return e.data===`$?`||e.data===`$~`}function cm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function lm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function um(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var dm=null;function fm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return um(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function pm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function mm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function hm(e){bp(function(){bp(function(t){return e(t)})})}function gm(e,t,n){switch(t=up(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function _m(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&np(e,t,r,null,ip,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Sn&&(e.onclick=null),It(e)}function vm(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);It(e)}var ym=new Map,bm=new Set;function xm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Sm=M.d;M.d={f:Cm,r:wm,D:Dm,C:Om,L:km,m:Am,X:Mm,S:jm,M:Nm};function Cm(){var e=Sm.f(),t=zd();return e||t}function wm(e){var t=Rt(e);t!==null&&t.tag===5&&t.type===`form`?Qs(t):Sm.r(e)}var Tm=typeof document>`u`?null:document;function Em(e,t,n){var r=Tm;if(r&&typeof t==`string`&&t){var i=sn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),bm.has(i)||(bm.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Q(t,`link`,e),P(t),r.head.appendChild(t)))}}function Dm(e){Sm.D(e),Em(`dns-prefetch`,e,null)}function Om(e,t){Sm.C(e,t),Em(`preconnect`,e,t)}function km(e,t,n){Sm.L(e,t,n);var r=Tm;if(r&&e&&t){var i=`link[rel="preload"][as="`+sn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+sn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+sn(n.imageSizes)+`"]`)):i+=`[href="`+sn(e)+`"]`;var a=i;switch(t){case`style`:a=Fm(e);break;case`script`:a=zm(e)}if(!(ym.has(a)||(e=E({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ym.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Im(a))||t===`script`&&r.querySelector(Bm(a))))){var o=r.createElement(`link`);Q(o,`link`,e),t===`style`&&(o[Ft]=!0,o.onload=o.onerror=function(){Vt(o)}),P(o),r.head.appendChild(o)}}}function Am(e,t){Sm.m(e,t);var n=Tm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+sn(r)+`"][href="`+sn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=zm(e)}if(!ym.has(a)&&(e=E({rel:`modulepreload`,href:e},t),ym.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Bm(a)))return}r=n.createElement(`link`),Q(r,`link`,e),P(r),n.head.appendChild(r)}}}function jm(e,t,n){Sm.S(e,t,n);var r=Tm;if(r&&e){var i=Bt(r).hoistableStyles,a=Fm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Im(a)))s.loading=5;else{e=E({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ym.get(a))&&Um(e,n);var c=o=r.createElement(`link`);P(c),Q(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Hm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Mm(e,t){Sm.X(e,t);var n=Tm;if(n&&e){var r=Bt(n).hoistableScripts,i=zm(e),a=r.get(i);a||(a=n.querySelector(Bm(i)),a||(e=E({src:e,async:!0},t),(t=ym.get(i))&&Wm(e,t),a=n.createElement(`script`),P(a),Q(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t){Sm.M(e,t);var n=Tm;if(n&&e){var r=Bt(n).hoistableScripts,i=zm(e),a=r.get(i);a||(a=n.querySelector(Bm(i)),a||(e=E({src:e,async:!0,type:`module`},t),(t=ym.get(i))&&Wm(e,t),a=n.createElement(`script`),P(a),Q(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Pm(e,t,n,r){var a=(a=De.current)?xm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Fm(n.href),t=Bt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Fm(n.href);var o=Bt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Im(e)))?o._p||(s.instance=o,s.state.loading=5):(o=ym.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ym.set(e,o)),Rm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=zm(n),t=Bt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Fm(e){return`href="`+sn(e)+`"`}function Im(e){return`link[rel="stylesheet"][`+e+`]`}function Lm(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function Rm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Ft]){r.loading=1;return}}else t=e.createElement(`link`),t[Ft]=!0,t.onload=t.onerror=Vt.bind(null,t),Q(t,`link`,n),P(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function zm(e){return`[src="`+sn(e)+`"]`}function Bm(e){return`script[async]`+e}function Vm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+sn(n.href)+`"]`);if(r)return t.instance=r,P(r),r;var a=E({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),P(r),Q(r,`style`,a),Hm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Fm(n.href);var o=e.querySelector(Im(a));if(o)return t.state.loading|=4,t.instance=o,P(o),o;r=Lm(n),(a=ym.get(a))&&Um(r,a),o=(e.ownerDocument||e).createElement(`link`),P(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Q(o,`link`,r),t.state.loading|=4,Hm(o,n.precedence,e),t.instance=o;case`script`:return o=zm(n.src),(a=e.querySelector(Bm(o)))?(t.instance=a,P(a),a):(r=n,(a=ym.get(o))&&(r=E({},n),Wm(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),P(a),Q(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Hm(r,n.precedence,e));return t.instance}function Hm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Wm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Gm=null;function Km(e,t,n){if(Gm===null){var r=new Map,i=Gm=new Map;i.set(n,r)}else i=Gm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Pt]||a[Dt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function qm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Jm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Ym(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Xm(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Zm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Qm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Zm(t),e.suspenseyImages.push(t)),e=ih.bind(e),t.decode().then(e,e))}function $m(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Fm(r.href),a=t.querySelector(Im(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=rh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,P(a);return}a=t.ownerDocument||t,r=Lm(r),(i=ym.get(i))&&Um(r,i),a=a.createElement(`link`),P(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Q(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=rh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var eh=0;function th(e,t){return e.stylesheets&&e.count===0&&oh(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&oh(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&eh===0&&(eh=62500*sp());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&oh(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>eh?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function nh(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)oh(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function rh(){this.count--,nh(this)}function ih(){this.imgCount--,nh(this)}var ah=null;function oh(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ah=new Map,t.forEach(sh,e),ah=null,rh.call(e))}function sh(e,t){if(!(t.state.loading&4)){var n=ah.get(e);if(n)var r=n.get(null);else{n=new Map,ah.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=rh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var ch={$$typeof:A,Provider:null,Consumer:null,_currentValue:be,_currentValue2:be,_threadCount:0};function lh(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=gt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gt(0),this.hiddenUpdates=gt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function uh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new lh(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Oi(3,null,null,t),e.current=a,a.stateNode=e,t=Ea(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},co(a),e}function dh(e){return e?e=Ei:Ei}function fh(e,t,n,r,i,a){i=dh(i),r.context===null?r.context=i:r.pendingContext=i,r=uo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=fo(e,r,t),n!==null&&(Pd(n,e,t),po(n,e,t))}function ph(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function mh(e,t){ph(e,t),(e=e.alternate)&&ph(e,t)}function hh(e){if(e.tag===13||e.tag===31){var t=Ci(e,67108864);t!==null&&Pd(t,e,67108864),mh(e,67108864)}}function gh(e){if(e.tag===13||e.tag===31){var t=jd();t=St(t);var n=Ci(e,t);n!==null&&Pd(n,e,t),mh(e,t)}}var _h=!0;function vh(e,t,n,r){var i=j.T;j.T=null;var a=M.p;try{M.p=2,bh(e,t,n,r)}finally{M.p=a,j.T=i}}function yh(e,t,n,r){var i=j.T;j.T=null;var a=M.p;try{M.p=8,bh(e,t,n,r)}finally{M.p=a,j.T=i}}function bh(e,t,n,r){if(_h){var i=xh(r);if(i===null)qf(e,t,r,$,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Rt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=ut(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-rt(o);s.entanglements[1]|=c,o&=~c}Df(a),!(Zu&6)&&(gd=Ge()+500,Of(0,!1))}}break;case 31:case 13:s=Ci(a,2),s!==null&&Pd(s,a,2),zd(),mh(a,2)}if(a=xh(r),a===null&&qf(e,t,r,$,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else qf(e,t,r,null,n)}}function xh(e){return e=wn(e),Sh(e)}var $=null;function Sh(e){if($=null,e=Lt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return $=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ke()){case qe:return 2;case Je:return 8;case Ye:case Xe:return 32;case Ze:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Rt(t),t!==null&&hh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Lt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,Tt(e.priority,function(){gh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,Tt(e.priority,function(){gh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=xh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Cn=r,n.target.dispatchEvent(r),Cn=null}else return t=Rt(n),t!==null&&hh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Rt(n);a!==null&&(e.splice(t,3),t-=3,Xs(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Ot]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Ot]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));fh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;fh(e.current,2,null,e,null,null),zd(),t[kt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=wt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));M.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=u(t),e=e===null?null:f(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:j,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{et=Jh.inject(qh),tt=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=yc,s=bc,c=xc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=uh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[kt]=t.current,Gf(e),new Wh(t)}})),_=s(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v,y,b,x,S,C=o((()=>{v=l(d()),y=`retro-react-demo:v1:`,b=e=>{try{let t=localStorage.getItem(y+e);return t===null?void 0:JSON.parse(t)}catch{return}},x=(e,t)=>{let[n,r]=(0,v.useState)(()=>b(e)??t());return(0,v.useEffect)(()=>{try{localStorage.setItem(y+e,JSON.stringify(n))}catch{}},[e,n]),[n,r]},S=()=>{Object.keys(localStorage).filter(e=>e.startsWith(y)).forEach(e=>localStorage.removeItem(e))}})),w,T,ee,E,te,ne,D,re,ie,O,k,A,ae,oe,se,ce,le,ue,de,fe,pe,me,he,ge,_e=o((()=>{w=`root`,T=`C:`,ee=`\\`,E=/[\\/:*?"<>|]/,te=e=>({nodes:{[w]:{id:w,kind:`folder`,name:T,parentId:null,modified:e}},nextId:1}),ne=(e,t)=>e.nodes[t],D=(e,t)=>{let n=t===void 0?void 0:e.nodes[t];return n?.kind===`file`?n:void 0},re=(e,t)=>{let n=t===void 0?void 0:e.nodes[t];return n?.kind===`folder`?n:void 0},ie=(e,t)=>e.kind===t.kind?e.name.localeCompare(t.name,void 0,{sensitivity:`base`}):e.kind===`folder`?-1:1,O=(e,t)=>Object.values(e.nodes).filter(e=>e.parentId===t).sort(ie),k=(e,t)=>O(e,t).flatMap(t=>[t,...k(e,t.id)]),A=(e,t)=>{let n=e.nodes[t];return n?n.kind===`file`?n.content.length:O(e,t).reduce((t,n)=>t+A(e,n.id),0):0},ae=(e,t)=>{let n=[];for(let r=ne(e,t);r;r=r.parentId===null?void 0:ne(e,r.parentId))n.unshift(r.name);return n.length===1?n[0]+ee:n.join(ee)},oe=(e,t)=>{let n=[];for(let r=e.nodes[t]?.parentId;r;r=e.nodes[r]?.parentId)n.unshift(r);return n},se=(e,t)=>e.localeCompare(t,void 0,{sensitivity:`base`})===0,ce=(e,t)=>{let[n,...r]=t.trim().split(/[\\/]/).filter(e=>e!==``);if(n===void 0||!se(n,T))return;let i=e.nodes[w];for(let t of r){let n=i?.id;if(i=Object.values(e.nodes).find(e=>e.parentId===n&&se(e.name,t)),!i)return}return i},le=(e,t,n,r)=>n===``?`You must type a name.`:E.test(n)?`A name cannot contain any of these characters: \\ / : * ? " < > |`:O(e,t).some(e=>e.id!==r&&se(e.name,n))?`This folder already contains an item named '${n}'.`:null,ue=(e,t,n)=>{let r=n.lastIndexOf(`.`),i=r>0?n.slice(0,r):n,a=r>0?n.slice(r):``,o=n;for(let n=2;le(e,t,o)!==null;n++)o=`${i} (${n})${a}`;return o},de=(e,t,n,r,i)=>{if(e.nodes[t]?.kind!==`folder`)return{ok:!1,error:`The folder no longer exists.`};let a=n.trim(),o=le(e,t,a);if(o)return{ok:!1,error:o};let s=`n${e.nextId}`;return{ok:!0,id:s,fs:{nodes:{...e.nodes,[s]:i({id:s,name:a,parentId:t,modified:r})},nextId:e.nextId+1}}},fe=(e,t,n,r)=>de(e,t,n,r,e=>({...e,kind:`folder`})),pe=(e,t,n,r,i)=>de(e,t,n,i,e=>({...e,kind:`file`,content:r})),me=(e,t,n,r)=>{let i=e.nodes[t];if(!i||i.parentId===null)return{ok:!1,error:`This item cannot be renamed.`};let a=n.trim(),o=le(e,i.parentId,a,t);return o?{ok:!1,error:o}:{ok:!0,id:t,fs:{...e,nodes:{...e.nodes,[t]:{...i,name:a,modified:r}}}}},he=(e,t,n,r)=>{let i=e.nodes[t];return i?.kind===`file`?{...e,nodes:{...e.nodes,[t]:{...i,content:n,modified:r}}}:e},ge=(e,t)=>{let n=e.nodes[t];if(!n||n.parentId===null)return e;let r=new Set([t,...k(e,t).map(e=>e.id)]);return{...e,nodes:Object.fromEntries(Object.entries(e.nodes).filter(([e])=>!r.has(e)))}}})),ve,ye,j,M,be=o((()=>{_e(),ve=`C:\\Documents\\Read me.txt`,ye=[{name:`Documents`,children:[{name:`Read me.txt`,content:`Welcome.

Everything on this screen is a component from retro-react: the windows,
the taskbar, the menus, the dialogs and this text box.

Things to try:

  - Drag a window by its title bar. Resize it from the corner.
  - Open Files and right-click something.
  - Change the desktop colour in Settings.
  - Do a sum in Calculator. Check it by hand if you like.
  - Press Tab. Everything works from the keyboard.

Your changes are kept when you reload the page. To start again,
choose Shut Down from the Start menu.

To use the components in your own project:

  npm install retro-react
`},{name:`Shopping list.txt`,content:`Floppy disks (box of 10)
Mouse mat
Coffee
More coffee
`},{name:`Letters`,children:[{name:`To the landlord.txt`,content:`Dear Sir,

The radiator in the hall is making the noise again.

Yours faithfully,
Flat 3
`}]}]},{name:`Projects`,children:[{name:`Home page`,children:[{name:`Ideas.txt`,content:`1. A visitor counter.
2. An "under construction" sign.
3. Finish it this time.
`},{name:`Guestbook.txt`,content:`Nobody has signed the guestbook yet.
`}]}]},{name:`System`,children:[{name:`Startup.log`,content:`Checking memory... OK
Loading desktop... OK
Looking busy... OK
`},{name:`Settings.ini`,content:`[desktop]
colour=teal
optimism=cautious
`}]},{name:`Unsorted`,children:[]}],j=(e,t,n,r)=>{let i=`content`in n?pe(e,t,n.name,n.content,r):fe(e,t,n.name,r);if(!i.ok)throw Error(i.error);return`content`in n?i.fs:n.children.reduce((e,t)=>j(e,i.id,t,r),i.fs)},M=e=>ye.reduce((t,n)=>j(t,w,n,e),te(e))})),xe=s((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),N=s(((e,t)=>{t.exports=xe()})),Se,Ce,we,Te,Ee,De=o((()=>{Se=l(d()),C(),_e(),be(),Ce=l(N()),we=(0,Se.createContext)(null),Te=({children:e})=>{let[t,n]=x(`files`,()=>M(Date.now())),r=(0,Se.useMemo)(()=>{let e=e=>(e.ok&&n(e.fs),e);return{fs:t,createFolder:(n,r)=>e(fe(t,n,r,Date.now())),createFile:(n,r,i)=>e(pe(t,n,r,i,Date.now())),rename:(n,r)=>e(me(t,n,r,Date.now())),write:(e,t)=>n(n=>he(n,e,t,Date.now())),remove:e=>n(t=>ge(t,e))}},[t,n]);return(0,Ce.jsx)(we.Provider,{value:r,children:e})},Ee=()=>{let e=(0,Se.useContext)(we);if(!e)throw Error(`useFileSystem needs a FileSystemProvider`);return e}})),Oe,ke,Ae,je,Me=o((()=>{Oe=[`Standard`],ke=Oe[0],Ae=()=>ke,je=e=>{ke=e}})),Ne,Pe,Fe,Ie,Le,Re=o((()=>{Me(),Ne={background:`#008080`,iconSpacing:16,colorScheme:Ae(),showClock:!0,clockFormat:`12`,showDate:!1,clockOffset:0},Pe=[{name:`Teal`,value:`#008080`},{name:`Navy`,value:`#000080`},{name:`Forest`,value:`#005c2e`},{name:`Plum`,value:`#5c2a55`},{name:`Slate`,value:`#3a4a5c`},{name:`Brick`,value:`#80302a`},{name:`Black`,value:`#000000`}],Fe=(e,t)=>{let n=e.toLocaleTimeString([],{hour:t.clockFormat===`24`?`2-digit`:`numeric`,minute:`2-digit`,hour12:t.clockFormat===`12`});return t.showDate?`${e.toLocaleDateString([],{day:`numeric`,month:`short`})}  ${n}`:n},Ie=(e,t,n)=>{let r=new Date(t+e);return r.setFullYear(n.getFullYear(),n.getMonth(),n.getDate()),r.getTime()-t},Le=(e,t,n,r)=>{let i=new Date(t+e);return i.setHours(n,r),i.getTime()-t}})),ze,Be,Ve,He,Ue,We=o((()=>{ze=l(d()),Me(),C(),Re(),Be=l(N()),Ve=(0,ze.createContext)(null),He=({children:e})=>{let[t,n]=x(`settings`,()=>Ne);(0,ze.useEffect)(()=>{je(t.colorScheme)},[t.colorScheme]);let r=(0,ze.useMemo)(()=>({settings:t,setSettings:n}),[t,n]);return(0,Be.jsx)(Ve.Provider,{value:r,children:e})},Ue=()=>{let e=(0,ze.useContext)(Ve);if(!e)throw Error(`useSettings needs a SettingsProvider`);return e}}));function Ge(e){if(e.sheet)return e.sheet;for(var t=0;t<document.styleSheets.length;t++)if(document.styleSheets[t].ownerNode===e)return document.styleSheets[t]}function Ke(e){var t=document.createElement(`style`);return t.setAttribute(`data-emotion`,e.key),e.nonce!==void 0&&t.setAttribute(`nonce`,e.nonce),t.appendChild(document.createTextNode(``)),t.setAttribute(`data-s`,``),t}var qe,Je=o((()=>{qe=function(){function e(e){var t=this;this._insertTag=function(e){var n=t.tags.length===0?t.insertionPoint?t.insertionPoint.nextSibling:t.prepend?t.container.firstChild:t.before:t.tags[t.tags.length-1].nextSibling;t.container.insertBefore(e,n),t.tags.push(e)},this.isSpeedy=e.speedy===void 0||e.speedy,this.tags=[],this.ctr=0,this.nonce=e.nonce,this.key=e.key,this.container=e.container,this.prepend=e.prepend,this.insertionPoint=e.insertionPoint,this.before=null}var t=e.prototype;return t.hydrate=function(e){e.forEach(this._insertTag)},t.insert=function(e){this.ctr%(this.isSpeedy?65e3:1)==0&&this._insertTag(Ke(this));var t=this.tags[this.tags.length-1];if(this.isSpeedy){var n=Ge(t);try{n.insertRule(e,n.cssRules.length)}catch{}}else t.appendChild(document.createTextNode(e));this.ctr++},t.flush=function(){this.tags.forEach(function(e){return e.parentNode?.removeChild(e)}),this.tags=[],this.ctr=0},e}()})),Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it=o((()=>{Ye=`-ms-`,Xe=`-moz-`,Ze=`-webkit-`,Qe=`comm`,$e=`rule`,et=`decl`,tt=`@import`,nt=`@keyframes`,rt=`@layer`}));function at(e,t){return ut(e,0)^45?(((t<<2^ut(e,0))<<2^ut(e,1))<<2^ut(e,2))<<2^ut(e,3):0}function ot(e){return e.trim()}function st(e,t){return(e=t.exec(e))?e[0]:e}function ct(e,t,n){return e.replace(t,n)}function lt(e,t){return e.indexOf(t)}function ut(e,t){return e.charCodeAt(t)|0}function dt(e,t,n){return e.slice(t,n)}function ft(e){return e.length}function pt(e){return e.length}function mt(e,t){return t.push(e),e}function ht(e,t){return e.map(t).join(``)}var gt,_t,vt,yt=o((()=>{gt=Math.abs,_t=String.fromCharCode,vt=Object.assign}));function bt(e,t,n,r,i,a,o){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:Lt,column:Rt,length:o,return:``}}function xt(e,t){return vt(bt(``,null,null,``,null,null,0),e,{length:-e.length},t)}function St(){return P}function Ct(){return P=Bt>0?ut(Vt,--Bt):0,Rt--,P===10&&(Rt=1,Lt--),P}function wt(){return P=Bt<zt?ut(Vt,Bt++):0,Rt++,P===10&&(Rt=1,Lt++),P}function Tt(){return ut(Vt,Bt)}function Et(){return Bt}function Dt(e,t){return dt(Vt,e,t)}function Ot(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function kt(e){return Lt=Rt=1,zt=ft(Vt=e),Bt=0,[]}function At(e){return Vt=``,e}function jt(e){return ot(Dt(Bt-1,Pt(e===91?e+2:e===40?e+1:e)))}function Mt(e){for(;(P=Tt())&&P<33;)wt();return Ot(e)>2||Ot(P)>3?``:` `}function Nt(e,t){for(;--t&&wt()&&!(P<48||P>102||P>57&&P<65||P>70&&P<97););return Dt(e,Et()+(t<6&&Tt()==32&&wt()==32))}function Pt(e){for(;wt();)switch(P){case e:return Bt;case 34:case 39:e!==34&&e!==39&&Pt(P);break;case 40:e===41&&Pt(e);break;case 92:wt()}return Bt}function Ft(e,t){for(;wt()&&e+P!==57&&(e+P!==84||Tt()!==47););return`/*`+Dt(t,Bt-1)+`*`+_t(e===47?e:wt())}function It(e){for(;!Ot(Tt());)wt();return Dt(e,Bt)}var Lt,Rt,zt,Bt,P,Vt,Ht=o((()=>{yt(),Lt=1,Rt=1,zt=0,Bt=0,P=0,Vt=``}));function Ut(e){return At(Wt(``,null,null,null,[``],e=kt(e),0,[0],e))}function Wt(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,b=i,x=a,S=r,C=y;g;)switch(m=v,v=wt()){case 40:if(m!=108&&ut(C,d-1)==58){lt(C+=ct(jt(v),`&`,`&\f`),`&\f`)!=-1&&(_=-1);break}case 34:case 39:case 91:C+=jt(v);break;case 9:case 10:case 13:case 32:C+=Mt(m);break;case 92:C+=Nt(Et()-1,7);continue;case 47:switch(Tt()){case 42:case 47:mt(Kt(Ft(wt(),Et()),t,n),c);break;default:C+=`/`}break;case 123*h:s[l++]=ft(C)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(C=ct(C,/\f/g,``)),p>0&&ft(C)-d&&mt(p>32?qt(C+`;`,r,n,d-1):qt(ct(C,` `,``)+`;`,r,n,d-2),c);break;case 59:C+=`;`;default:if(mt(S=Gt(C,t,n,l,u,i,s,y,b=[],x=[],d),a),v===123){if(u===0)Wt(C,t,S,S,b,a,d,s,x);else switch(f===99&&ut(C,3)===110?100:f){case 100:case 108:case 109:case 115:Wt(e,S,S,r&&mt(Gt(e,S,S,0,0,i,s,y,i,b=[],d),x),i,x,d,s,r?b:x);break;default:Wt(C,S,S,S,[``],x,0,s,x)}}}l=u=p=0,h=_=1,y=C=``,d=o;break;case 58:d=1+ft(C),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&Ct()==125)continue}switch(C+=_t(v),v*h){case 38:_=u>0?1:(C+=`\f`,-1);break;case 44:s[l++]=(ft(C)-1)*_,_=1;break;case 64:Tt()===45&&(C+=jt(wt())),f=Tt(),u=d=ft(y=C+=It(Et())),v++;break;case 45:m===45&&ft(C)==2&&(h=0)}}return a}function Gt(e,t,n,r,i,a,o,s,c,l,u){for(var d=i-1,f=i===0?a:[``],p=pt(f),m=0,h=0,g=0;m<r;++m)for(var _=0,v=dt(e,d+1,d=gt(h=o[m])),y=e;_<p;++_)(y=ot(h>0?f[_]+` `+v:ct(v,/&\f/g,f[_])))&&(c[g++]=y);return bt(e,t,n,i===0?$e:s,c,l,u)}function Kt(e,t,n){return bt(e,t,n,Qe,_t(St()),dt(e,2,-2),0)}function qt(e,t,n,r){return bt(e,t,n,et,dt(e,0,r),dt(e,r+1,-1),r)}var Jt=o((()=>{it(),yt(),Ht()})),Yt=o((()=>{}));function F(e,t){for(var n=``,r=pt(e),i=0;i<r;i++)n+=t(e[i],i,e,t)||``;return n}function Xt(e,t,n,r){switch(e.type){case rt:if(e.children.length)break;case tt:case et:return e.return=e.return||e.value;case Qe:return``;case nt:return e.return=e.value+`{`+F(e.children,r)+`}`;case $e:e.value=e.props.join(`,`)}return ft(n=F(e.children,r))?e.return=e.value+`{`+n+`}`:``}var Zt=o((()=>{it(),yt()}));function Qt(e){var t=pt(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function $t(e){return function(t){t.root||(t=t.return)&&e(t)}}var en=o((()=>{yt()})),tn=o((()=>{it(),yt(),Jt(),Yt(),Ht(),Zt(),en()}));function nn(e){var t=Object.create(null);return function(n){return t[n]===void 0&&(t[n]=e(n)),t[n]}}function rn(e,t){switch(at(e,t)){case 5103:return Ze+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return Ze+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Ze+e+Xe+e+Ye+e+e;case 6828:case 4268:return Ze+e+Ye+e+e;case 6165:return Ze+e+Ye+`flex-`+e+e;case 5187:return Ze+e+ct(e,/(\w+).+(:[^]+)/,Ze+`box-$1$2`+Ye+`flex-$1$2`)+e;case 5443:return Ze+e+Ye+`flex-item-`+ct(e,/flex-|-self/,``)+e;case 4675:return Ze+e+Ye+`flex-line-pack`+ct(e,/align-content|flex-|-self/,``)+e;case 5548:return Ze+e+Ye+ct(e,`shrink`,`negative`)+e;case 5292:return Ze+e+Ye+ct(e,`basis`,`preferred-size`)+e;case 6060:return Ze+`box-`+ct(e,`-grow`,``)+Ze+e+Ye+ct(e,`grow`,`positive`)+e;case 4554:return Ze+ct(e,/([^-])(transform)/g,`$1`+Ze+`$2`)+e;case 6187:return ct(ct(ct(e,/(zoom-|grab)/,Ze+`$1`),/(image-set)/,Ze+`$1`),e,``)+e;case 5495:case 3959:return ct(e,/(image-set\([^]*)/,Ze+"$1$`$1");case 4968:return ct(ct(e,/(.+:)(flex-)?(.*)/,Ze+`box-pack:$3`+Ye+`flex-pack:$3`),/s.+-b[^;]+/,`justify`)+Ze+e+e;case 4095:case 3583:case 4068:case 2532:return ct(e,/(.+)-inline(.+)/,Ze+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ft(e)-1-t>6)switch(ut(e,t+1)){case 109:if(ut(e,t+4)!==45)break;case 102:return ct(e,/(.+:)(.+)-([^]+)/,`$1`+Ze+`$2-$3$1`+Xe+(ut(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~lt(e,`stretch`)?rn(ct(e,`stretch`,`fill-available`),t)+e:e}break;case 4949:if(ut(e,t+1)!==115)break;case 6444:switch(ut(e,ft(e)-3-(~lt(e,`!important`)&&10))){case 107:return ct(e,`:`,`:`+Ze)+e;case 101:return ct(e,/(.+:)([^;!]+)(;|!.+)?/,`$1`+Ze+(ut(e,14)===45?`inline-`:``)+`box$3$1`+Ze+`$2$3$1`+Ye+`$2box$3`)+e}break;case 5936:switch(ut(e,t+11)){case 114:return Ze+e+Ye+ct(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return Ze+e+Ye+ct(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return Ze+e+Ye+ct(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}return Ze+e+Ye+e+e}return e}var an,on,sn,cn,ln,un,dn,fn,pn=o((()=>{Je(),tn(),an=function(e,t,n){for(var r=0,i=0;r=i,i=Tt(),r===38&&i===12&&(t[n]=1),!Ot(i);)wt();return Dt(e,Bt)},on=function(e,t){var n=-1,r=44;do switch(Ot(r)){case 0:r===38&&Tt()===12&&(t[n]=1),e[n]+=an(Bt-1,t,n);break;case 2:e[n]+=jt(r);break;case 4:if(r===44){e[++n]=Tt()===58?`&\f`:``,t[n]=e[n].length;break}default:e[n]+=_t(r)}while(r=wt());return e},sn=function(e,t){return At(on(kt(e),t))},cn=new WeakMap,ln=function(e){if(!(e.type!==`rule`||!e.parent||e.length<1)){for(var t=e.value,n=e.parent,r=e.column===n.column&&e.line===n.line;n.type!==`rule`;)if(n=n.parent,!n)return;if((e.props.length!==1||t.charCodeAt(0)===58||cn.get(n))&&!r){cn.set(e,!0);for(var i=[],a=sn(t,i),o=n.props,s=0,c=0;s<a.length;s++)for(var l=0;l<o.length;l++,c++)e.props[c]=i[s]?a[s].replace(/&\f/g,o[l]):o[l]+` `+a[s]}}},un=function(e){if(e.type===`decl`){var t=e.value;t.charCodeAt(0)===108&&t.charCodeAt(2)===98&&(e.return=``,e.value=``)}},dn=[function(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case et:e.return=rn(e.value,e.length);break;case nt:return F([xt(e,{value:ct(e.value,`@`,`@`+Ze)})],r);case $e:if(e.length)return ht(e.props,function(t){switch(st(t,/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:return F([xt(e,{props:[ct(t,/:(read-\w+)/,`:`+Xe+`$1`)]})],r);case`::placeholder`:return F([xt(e,{props:[ct(t,/:(plac\w+)/,`:`+Ze+`input-$1`)]}),xt(e,{props:[ct(t,/:(plac\w+)/,`:`+Xe+`$1`)]}),xt(e,{props:[ct(t,/:(plac\w+)/,Ye+`input-$1`)]})],r)}return``})}}],fn=function(e){var t=e.key;if(t===`css`){var n=document.querySelectorAll(`style[data-emotion]:not([data-s])`);Array.prototype.forEach.call(n,function(e){e.getAttribute(`data-emotion`).indexOf(` `)!==-1&&(document.head.appendChild(e),e.setAttribute(`data-s`,``))})}var r=e.stylisPlugins||dn,i={},a,o=[];a=e.container||document.head,Array.prototype.forEach.call(document.querySelectorAll(`style[data-emotion^="`+t+` "]`),function(e){for(var t=e.getAttribute(`data-emotion`).split(` `),n=1;n<t.length;n++)i[t[n]]=!0;o.push(e)});var s,c=[ln,un],l,u=[Xt,$t(function(e){l.insert(e)})],d=Qt(c.concat(r,u)),f=function(e){return F(Ut(e),d)};s=function(e,t,n,r){l=n,f(e?e+`{`+t.styles+`}`:t.styles),r&&(p.inserted[t.name]=!0)};var p={key:t,sheet:new qe({key:t,container:a,nonce:e.nonce,speedy:e.speedy,prepend:e.prepend,insertionPoint:e.insertionPoint}),nonce:e.nonce,inserted:i,registered:{},insert:s};return p.sheet.hydrate(o),p}}));function mn(){return mn=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},mn.apply(null,arguments)}var hn=s((e=>{var t=typeof Symbol==`function`&&Symbol.for,n=t?Symbol.for(`react.element`):60103,r=t?Symbol.for(`react.portal`):60106,i=t?Symbol.for(`react.fragment`):60107,a=t?Symbol.for(`react.strict_mode`):60108,o=t?Symbol.for(`react.profiler`):60114,s=t?Symbol.for(`react.provider`):60109,c=t?Symbol.for(`react.context`):60110,l=t?Symbol.for(`react.async_mode`):60111,u=t?Symbol.for(`react.concurrent_mode`):60111,d=t?Symbol.for(`react.forward_ref`):60112,f=t?Symbol.for(`react.suspense`):60113,p=t?Symbol.for(`react.suspense_list`):60120,m=t?Symbol.for(`react.memo`):60115,h=t?Symbol.for(`react.lazy`):60116,g=t?Symbol.for(`react.block`):60121,_=t?Symbol.for(`react.fundamental`):60117,v=t?Symbol.for(`react.responder`):60118,y=t?Symbol.for(`react.scope`):60119;function b(e){if(typeof e==`object`&&e){var t=e.$$typeof;switch(t){case n:switch(e=e.type,e){case l:case u:case i:case o:case a:case f:return e;default:switch(e&&=e.$$typeof,e){case c:case d:case h:case m:case s:return e;default:return t}}case r:return t}}}function x(e){return b(e)===u}e.AsyncMode=l,e.ConcurrentMode=u,e.ContextConsumer=c,e.ContextProvider=s,e.Element=n,e.ForwardRef=d,e.Fragment=i,e.Lazy=h,e.Memo=m,e.Portal=r,e.Profiler=o,e.StrictMode=a,e.Suspense=f,e.isAsyncMode=function(e){return x(e)||b(e)===l},e.isConcurrentMode=x,e.isContextConsumer=function(e){return b(e)===c},e.isContextProvider=function(e){return b(e)===s},e.isElement=function(e){return typeof e==`object`&&!!e&&e.$$typeof===n},e.isForwardRef=function(e){return b(e)===d},e.isFragment=function(e){return b(e)===i},e.isLazy=function(e){return b(e)===h},e.isMemo=function(e){return b(e)===m},e.isPortal=function(e){return b(e)===r},e.isProfiler=function(e){return b(e)===o},e.isStrictMode=function(e){return b(e)===a},e.isSuspense=function(e){return b(e)===f},e.isValidElementType=function(e){return typeof e==`string`||typeof e==`function`||e===i||e===u||e===o||e===a||e===f||e===p||typeof e==`object`&&!!e&&(e.$$typeof===h||e.$$typeof===m||e.$$typeof===s||e.$$typeof===c||e.$$typeof===d||e.$$typeof===_||e.$$typeof===v||e.$$typeof===y||e.$$typeof===g)},e.typeOf=b})),gn=s(((e,t)=>{t.exports=hn()})),_n=s(((e,t)=>{var n=gn(),r={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},i={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},a={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},o={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},s={};s[n.ForwardRef]=a,s[n.Memo]=o;function c(e){return n.isMemo(e)?o:s[e.$$typeof]||r}var l=Object.defineProperty,u=Object.getOwnPropertyNames,d=Object.getOwnPropertySymbols,f=Object.getOwnPropertyDescriptor,p=Object.getPrototypeOf,m=Object.prototype;function h(e,t,n){if(typeof t!=`string`){if(m){var r=p(t);r&&r!==m&&h(e,r,n)}var a=u(t);d&&(a=a.concat(d(t)));for(var o=c(e),s=c(t),g=0;g<a.length;++g){var _=a[g];if(!i[_]&&!(n&&n[_])&&!(s&&s[_])&&!(o&&o[_])){var v=f(t,_);try{l(e,_,v)}catch{}}}}return e}t.exports=h}));function vn(e,t,n){var r=``;return n.split(` `).forEach(function(n){e[n]===void 0?n&&(r+=n+` `):t.push(e[n]+`;`)}),r}var yn,bn,xn=o((()=>{yn=function(e,t,n){var r=e.key+`-`+t.name;n===!1&&e.registered[r]===void 0&&(e.registered[r]=t.styles)},bn=function(e,t,n){yn(e,t,n);var r=e.key+`-`+t.name;if(e.inserted[t.name]===void 0){var i=t;do e.insert(t===i?`.`+r:``,i,e.sheet,!0),i=i.next;while(i!==void 0)}}}));function Sn(e){for(var t=0,n,r=0,i=e.length;i>=4;++r,i-=4)n=e.charCodeAt(r)&255|(e.charCodeAt(++r)&255)<<8|(e.charCodeAt(++r)&255)<<16|(e.charCodeAt(++r)&255)<<24,n=(n&65535)*0x5bd1e995+((n>>>16)*59797<<16),n^=n>>>24,t=(n&65535)*0x5bd1e995+((n>>>16)*59797<<16)^(t&65535)*0x5bd1e995+((t>>>16)*59797<<16);switch(i){case 3:t^=(e.charCodeAt(r+2)&255)<<16;case 2:t^=(e.charCodeAt(r+1)&255)<<8;case 1:t^=e.charCodeAt(r)&255,t=(t&65535)*0x5bd1e995+((t>>>16)*59797<<16)}return t^=t>>>13,t=(t&65535)*0x5bd1e995+((t>>>16)*59797<<16),((t^t>>>15)>>>0).toString(36)}var Cn,wn=o((()=>{Cn={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1}}));function Tn(e,t,n){if(n==null)return``;var r=n;if(r.__emotion_styles!==void 0)return r;switch(typeof n){case`boolean`:return``;case`object`:var i=n;if(i.anim===1)return Ln={name:i.name,styles:i.styles,next:Ln},i.name;var a=n;if(a.styles!==void 0){var o=a.next;if(o!==void 0)for(;o!==void 0;)Ln={name:o.name,styles:o.styles,next:Ln},o=o.next;return a.styles+`;`}return En(e,t,n);case`function`:if(e!==void 0){var s=Ln,c=n(e);return Ln=s,Tn(e,t,c)}}var l=n;if(t==null)return l;var u=t[l];return u===void 0?l:u}function En(e,t,n){var r=``;if(Array.isArray(n))for(var i=0;i<n.length;i++)r+=Tn(e,t,n[i])+`;`;else for(var a in n){var o=n[a];if(typeof o!=`object`){var s=o;t!=null&&t[s]!==void 0?r+=a+`{`+t[s]+`}`:Mn(s)&&(r+=Nn(a)+`:`+Pn(a,s)+`;`)}else{if(a===`NO_COMPONENT_SELECTOR`&&On)throw Error(Fn);if(Array.isArray(o)&&typeof o[0]==`string`&&(t==null||t[o[0]]===void 0))for(var c=0;c<o.length;c++)Mn(o[c])&&(r+=Nn(a)+`:`+Pn(a,o[c])+`;`);else{var l=Tn(e,t,o);switch(a){case`animation`:case`animationName`:r+=Nn(a)+`:`+l+`;`;break;default:r+=a+`{`+l+`}`}}}}return r}function Dn(e,t,n){if(e.length===1&&typeof e[0]==`object`&&e[0]!==null&&e[0].styles!==void 0)return e[0];var r=!0,i=``;Ln=void 0;var a=e[0];a==null||a.raw===void 0?(r=!1,i+=Tn(n,t,a)):i+=a[0];for(var o=1;o<e.length;o++)i+=Tn(n,t,e[o]),r&&(i+=a[o]);In.lastIndex=0;for(var s=``,c;(c=In.exec(i))!==null;)s+=`-`+c[1];return{name:Sn(i)+s,styles:i,next:Ln}}var On,kn,An,jn,Mn,Nn,Pn,Fn,In,Ln,Rn=o((()=>{wn(),On=!1,kn=/[A-Z]|^ms/g,An=/_EMO_([^_]+?)_([^]*?)_EMO_/g,jn=function(e){return e.charCodeAt(1)===45},Mn=function(e){return e!=null&&typeof e!=`boolean`},Nn=nn(function(e){return jn(e)?e:e.replace(kn,`-$&`).toLowerCase()}),Pn=function(e,t){switch(e){case`animation`:case`animationName`:if(typeof t==`string`)return t.replace(An,function(e,t,n){return Ln={name:t,styles:n,next:Ln},t})}return Cn[e]!==1&&!jn(e)&&typeof t==`number`&&t!==0?t+`px`:t},Fn=`Component selectors can only be used in conjunction with @emotion/babel-plugin, the swc Emotion plugin, or another Emotion-aware compiler transform.`,In=/label:\s*([^\s;{]+)\s*(;|$)/g})),zn,Bn,Vn,Hn,Un=o((()=>{zn=l(d()),Bn=function(e){return e()},Vn=zn.useInsertionEffect?zn.useInsertionEffect:!1,Hn=Vn||Bn,Vn||zn.useLayoutEffect})),Wn,Gn,Kn,qn,Jn,Yn,Xn,Zn,Qn,$n,er,tr=o((()=>{Wn=l(d()),Gn=l(d()),pn(),xn(),Rn(),Un(),Kn=Wn.createContext(typeof HTMLElement<`u`?fn({key:`css`}):null),Kn.Provider,qn=function(e){return(0,Gn.forwardRef)(function(t,n){return e(t,(0,Gn.useContext)(Kn),n)})},Jn=Wn.createContext({}),Yn=function(){return Wn.useContext(Jn)},Xn={}.hasOwnProperty,Zn=`__EMOTION_TYPE_PLEASE_DO_NOT_USE__`,Qn=function(e,t){var n={};for(var r in t)Xn.call(t,r)&&(n[r]=t[r]);return n[Zn]=e,n},$n=function(e){var t=e.cache,n=e.serialized,r=e.isStringTag;return yn(t,n,r),Hn(function(){return bn(t,n,r)}),null},er=qn(function(e,t,n){var r=e.css;typeof r==`string`&&t.registered[r]!==void 0&&(r=t.registered[r]);var i=e[Zn],a=[r],o=``;typeof e.className==`string`?o=vn(t.registered,a,e.className):e.className!=null&&(o=e.className+` `);var s=Dn(a,void 0,Wn.useContext(Jn));o+=t.key+`-`+s.name;var c={};for(var l in e)Xn.call(e,l)&&l!==`css`&&l!==Zn&&(c[l]=e[l]);return c.className=o,n&&(c.ref=n),Wn.createElement(Wn.Fragment,null,Wn.createElement($n,{cache:t,serialized:s,isStringTag:typeof i==`string`}),Wn.createElement(i,c))})}));function I(){return Dn([...arguments])}function nr(){var e=I.apply(void 0,arguments),t=`animation-`+e.name;return{name:t,styles:`@keyframes `+t+`{`+e.styles+`}`,anim:1,toString:function(){return`_EMO_`+this.name+`_`+this.styles+`_EMO_`}}}var rr,ir,ar=o((()=>{tr(),rr=l(d()),Un(),Rn(),_n(),ir=function(e,t){var n=arguments;if(t==null||!Xn.call(t,`css`))return rr.createElement.apply(void 0,n);var r=n.length,i=Array(r);i[0]=er,i[1]=Qn(e,t);for(var a=2;a<r;a++)i[a]=n[a];return rr.createElement.apply(null,i)},(function(e){var t;t||=e.JSX||={}})(ir||={})})),or,sr,L,cr,R,lr,ur,dr,fr,pr,mr,hr,gr,_r,vr=o((()=>{or=`#000000`,sr=`#ffffff`,L=`#000000`,cr=`#FFFFFF`,R=`#C0C0C0`,lr=`#808080`,ur=`#FFFFFF`,dr=`#000080`,fr=dr,pr=`#800080`,mr=`#008000`,hr=`#800000`,gr=`#FFFF00`,_r=`#008080`})),yr,br,xr=o((()=>{yr=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,br=nn(function(e){return yr.test(e)||e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)<91})})),Sr,Cr,wr,Tr,Er,Dr,Or,kr,Ar=o((()=>{ar(),Rn(),Un(),xn(),Sr=l(d()),xr(),Cr=!1,wr=br,Tr=function(e){return e!==`theme`},Er=function(e){return typeof e==`string`&&e.charCodeAt(0)>96?wr:Tr},Dr=function(e,t,n){var r;if(t){var i=t.shouldForwardProp;r=e.__emotion_forwardProp&&i?function(t){return e.__emotion_forwardProp(t)&&i(t)}:i}return typeof r!=`function`&&n&&(r=e.__emotion_forwardProp),r},Or=function(e){var t=e.cache,n=e.serialized,r=e.isStringTag;return yn(t,n,r),Hn(function(){return bn(t,n,r)}),null},kr=function e(t,n){var r=t.__emotion_real===t,i=r&&t.__emotion_base||t,a,o;n!==void 0&&(a=n.label,o=n.target);var s=Dr(t,n,r),c=s||Er(i),l=!c(`as`);return function(){var u=arguments,d=r&&t.__emotion_styles!==void 0?t.__emotion_styles.slice(0):[];if(a!==void 0&&d.push(`label:`+a+`;`),u[0]==null||u[0].raw===void 0)d.push.apply(d,u);else{var f=u[0];d.push(f[0]);for(var p=u.length,m=1;m<p;m++)d.push(u[m],f[m])}var h=qn(function(e,t,n){var r=l&&e.as||i,a=``,u=[],f=e;if(e.theme==null){for(var p in f={},e)f[p]=e[p];f.theme=Sr.useContext(Jn)}typeof e.className==`string`?a=vn(t.registered,u,e.className):e.className!=null&&(a=e.className+` `);var m=Dn(d.concat(u),t.registered,f);a+=t.key+`-`+m.name,o!==void 0&&(a+=` `+o);var h=l&&s===void 0?Er(r):c,g={};for(var _ in e)l&&_===`as`||h(_)&&(g[_]=e[_]);return g.className=a,n&&(g.ref=n),Sr.createElement(Sr.Fragment,null,Sr.createElement(Or,{cache:t,serialized:m,isStringTag:typeof r==`string`}),Sr.createElement(r,g))});return h.displayName=a===void 0?`Styled(`+(typeof i==`string`?i:i.displayName||i.name||`Component`)+`)`:a,h.defaultProps=t.defaultProps,h.__emotion_real=h,h.__emotion_base=i,h.__emotion_styles=d,h.__emotion_forwardProp=s,Object.defineProperty(h,"toString",{value:function(){return o===void 0&&Cr?`NO_COMPONENT_SELECTOR`:`.`+o}}),h.withComponent=function(t,r){return e(t,mn({},n,r,{shouldForwardProp:Dr(h,r,!0)})).apply(void 0,d)},h}}})),jr,z,Mr=o((()=>{Ar(),Un(),d(),jr=`a.abbr.address.area.article.aside.audio.b.base.bdi.bdo.big.blockquote.body.br.button.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.keygen.label.legend.li.link.main.map.mark.marquee.menu.menuitem.meta.meter.nav.noscript.object.ol.optgroup.option.output.p.param.picture.pre.progress.q.rp.rt.ruby.s.samp.script.section.select.small.source.span.strong.style.sub.summary.sup.table.tbody.td.textarea.tfoot.th.thead.time.title.tr.track.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.foreignObject.g.image.line.linearGradient.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.text.tspan`.split(`.`),z=kr.bind(null),jr.forEach(function(e){z[e]=z(e)})})),Nr=o((()=>{})),B,Pr,Fr,Ir=o((()=>{B=`
  'Pixelated MS Sans Serif',
  'MS Sans Serif',
  'Microsoft Sans Serif',
  Tahoma,
  Arial,
  sans-serif
`,Pr=`
  'Consolas', 
  'Monaco', 
  'Lucida Console', 
  'Liberation Mono', 
  'DejaVu Sans Mono', 
  'Courier New', 
  monospace
`,Fr={TINY:`8px`,SMALL:`11px`,NORMAL:`11px`,MEDIUM:`14px`,LARGE:`16px`,XLARGE:`20px`,DISPLAY:`24px`,GIANT:`32px`}})),V,Lr=o((()=>{V=`retro-ui`})),H,U=o((()=>{H=(...e)=>e.filter(e=>!!e).join(` `)})),Rr,zr,Br,Vr,Hr,Ur,Wr,Gr,Kr,qr,Jr,Yr=o((()=>{ar(),Rr=`#000000`,zr=`#808080`,Br=`#dfdfdf`,Vr=`#ffffff`,Hr=I`
	border: 1px solid;
	border-color: ${Br} ${Rr} ${Rr} ${Br};
	border-radius: 0;
	box-shadow:
		inset 1px 1px 0 ${Vr},
		inset -1px -1px 0 ${zr};
`,Ur=I`
	border: 1px solid;
	border-color: ${Vr} ${Rr} ${Rr}
		${Vr};
	border-radius: 0;
	box-shadow:
		inset 1px 1px 0 ${Br},
		inset -1px -1px 0 ${zr};
`,Wr=I`
	border: 1px solid;
	border-color: ${zr} ${Vr} ${Vr}
		${zr};
	border-radius: 0;
	box-shadow:
		inset 1px 1px 0 ${Rr},
		inset -1px -1px 0 ${Br};
`,Gr=I`
	border: 1px solid;
	border-color: ${Rr} ${Vr} ${Vr}
		${Rr};
	border-radius: 0;
	box-shadow:
		inset 1px 1px 0 ${zr},
		inset -1px -1px 0 ${Br};
`,Kr=I`
	border: 1px solid;
	border-color: ${zr} ${Vr} ${Vr}
		${zr};
	border-radius: 0;
	box-shadow: none;
`,qr=Hr,Jr=I`
	border: 1px solid ${zr};
	border-radius: 0;
	box-shadow:
		inset 1px 1px 0 ${Vr},
		1px 1px 0 ${Vr};
`})),Xr,Zr,Qr,$r,ei,ti,ni=o((()=>{ar(),Yr(),vr(),Xr=e=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' shape-rendering='crispEdges' ${e}</svg>`)}")`,Zr=Xr(`width='2' height='2'><rect width='2' height='2' fill='${R}'/><rect width='1' height='1' fill='${cr}'/><rect x='1' y='1' width='1' height='1' fill='${cr}'/>`),Qr=e=>Xr(`width='16' height='16'><path transform='rotate(${e} 8 8)' d='M7 6h1v1h1v1h1v1h1v1H4V9h1V8h1V7h1z' fill='${L}'/>`),$r=Xr(`width='16' height='16'>${[3,7,11].map(e=>`<path d='M16 ${e}L${e} 16' stroke='${cr}'/><path d='M16 ${e+1}L${e+1} 16M16 ${e+2}L${e+2} 16' stroke='${lr}'/>`).join(``)}`),ei=(e,t=R)=>I`
	${e(`::-webkit-scrollbar`)} {
		width: 16px;
		height: 16px;
	}

	${e(`::-webkit-scrollbar-track`)} {
		background-color: ${R};
		background-image: ${Zr};
	}

	${e(`::-webkit-scrollbar-thumb`)} {
		${Hr}
		background-color: ${t};
	}

	${e(`::-webkit-scrollbar-button`)} {
		${Hr}
		display: none;
		width: 16px;
		height: 16px;
		background-color: ${R};
		background-repeat: no-repeat;
		background-position: center;
	}

	${e(`::-webkit-scrollbar-button:start:decrement`)},
	${e(`::-webkit-scrollbar-button:end:increment`)} {
		display: block;
	}

	${e(`::-webkit-scrollbar-button:active`)} {
		${Gr}
		background-position: calc(50% + 1px) calc(50% + 1px);
	}

	${e(`::-webkit-scrollbar-button:vertical:decrement`)} {
		background-image: ${Qr(0)};
	}

	${e(`::-webkit-scrollbar-button:vertical:increment`)} {
		background-image: ${Qr(180)};
	}

	${e(`::-webkit-scrollbar-button:horizontal:decrement`)} {
		background-image: ${Qr(270)};
	}

	${e(`::-webkit-scrollbar-button:horizontal:increment`)} {
		background-image: ${Qr(90)};
	}

	${e(`::-webkit-scrollbar-corner`)},
	${e(`::-webkit-resizer`)} {
		background-color: ${R};
	}

	${e(`::-webkit-resizer`)} {
		background-image: ${$r};
	}
`,ti=ei(e=>`&${e}`)})),ri,ii,ai,oi,si=o((()=>{ar(),vr(),ri=(e=-4)=>I`
	&:focus {
		outline: none;
	}

	&:focus-visible {
		outline: 1px dotted currentColor;
		outline-offset: ${e}px;
	}
`,ii=I`
	color: ${lr};
	text-shadow: 1px 1px 0 ${sr};
`,ai=I`
	background-color: ${dr};
	color: ${sr};

	@media (forced-colors: active) {
		forced-color-adjust: none;
		background-color: Highlight;
		color: HighlightText;
	}
`,oi=I`
	@media (prefers-reduced-motion: reduce) {
		animation: none;
		transition: none;
	}
`}));function ci(e,t){if(t&&t.colors&&t.colors[e])return t.colors[e];switch(e){case`error`:return hr;case`success`:return mr;case`warn`:return gr;case`secondary`:return pr;case`primary`:return fr;case`greyscale`:return R;case`greyscale-dark`:return lr;case`highlight`:return _r;default:return e}}var li=o((()=>{vr()})),ui,di,fi,pi,mi,hi,gi,_i,vi,yi,bi,xi,Si,Ci,wi,Ti,Ei=o((()=>{ar(),Yr(),vr(),Ir(),si(),ui={small:{height:21,fontSize:`11px`,padding:`2px 4px`},medium:{height:23,fontSize:`11px`,padding:`3px 4px`},large:{height:26,fontSize:`11px`,padding:`4px 4px`}},di=e=>e in ui,fi=(e,t,n)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${t}'>${n}</svg>`)}")`,pi=`h7v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h-1z`,mi=(e=L)=>fi(7,4,`<path d='M0 0${pi}' fill='${e}'/>`),hi=fi(8,7,`<path d='M0 0h2v1h1v1h2V1h1V0h2v1H7v1H6v1H5v1h1v1h1v1h1v1H6V6H5V5H3v1H2v1H0V6h1V5h1V4h1V3H2V2H1V1H0V0z' fill='${L}'/>`),gi=fi(11,10,`<path d='M5 0h1v1h1v2h1v2h1v2h1v2h1v1H0V9h1V7h1V5h1V3h1V1h1z' fill='#000'/><path d='M5 1h1v2h1v2h1v2h1v2H2V7h1V5h1V3h1z' fill='#ffff00'/><path d='M5 3h1v3H5zM5 7h1v1H5z' fill='#000'/>`),_i=(e,t=`rest`)=>{let n=Math.floor((e-4)/2);return t===`pressed`?fi(16,e,`<path d='M0 0h16v${e}H0z' fill='${lr}'/><path d='M1 1h14v${e-2}H1z' fill='${R}'/><path d='M5 ${n+1}${pi}' fill='#000'/>`):fi(16,e,`<path d='M0 0h15v1H1v${e-2}H0z' fill='#fff'/><path d='M1 1h13v1H2v${e-4}H1z' fill='#dfdfdf'/><path d='M15 0h1v${e}H0v-1h15z' fill='#000'/><path d='M14 1h1v${e-2}H1v-1h13z' fill='#808080'/><path d='M2 2h12v${e-4}H2z' fill='${R}'/>`+(t===`disabled`?`<path d='M5 ${n+1}${pi}' fill='#fff'/><path d='M4 ${n}${pi}' fill='${lr}'/>`:`<path d='M4 ${n}${pi}' fill='#000'/>`))},vi=I`
	box-sizing: border-box;
	margin: 0;
	border-radius: 0;
	font-family: ${B};
	font-size: 11px;
	line-height: normal;
	transition: none;
	-webkit-appearance: none;
	appearance: none;
`,yi=e=>I`
	height: ${ui[e].height}px;
	padding: ${ui[e].padding};
	font-size: ${ui[e].fontSize};
`,bi=I`
	&::placeholder {
		color: ${lr};
		font-style: normal;
		opacity: 1;
	}
`,xi=I`
	&:read-only:not(select) {
		background-color: ${R};
	}

	&:disabled {
		background-color: ${R};
		${ii}
		cursor: not-allowed;
	}
`,Si=e=>{switch(e){case`filled`:return I`
				${Hr}
				background-color: ${R};
				color: ${L};
				${bi}
				${ri(-3)}
				${xi}
			`;case`outlined`:return I`
				border: 1px solid ${lr};
				box-shadow: none;
				background-color: ${cr};
				color: ${L};
				${bi}
				outline: none;

				&:focus {
					outline: none;
					border-color: ${L};
				}

				${xi}
			`;case`terminal`:return I`
				${Wr}
				background-color: #1a1a1a;
				color: #90ee90;
				font-family: ${Pr};
				letter-spacing: 0.02em;

				&::placeholder {
					color: rgba(144, 238, 144, 0.4);
					font-style: normal;
					opacity: 1;
				}

				${ri(-3)}

				&:disabled {
					background-color: #0f0f0f;
					color: #444;
					cursor: not-allowed;
				}
			`;default:return I`
				${Wr}
				background-color: ${cr};
				color: ${L};
				${bi}
				outline: none;
				${xi}
			`}},Ci=I`
	display: block;
	margin-bottom: 3px;
	font-family: ${B};
	font-size: 11px;
	font-weight: normal;
	line-height: 13px;
	color: ${L};
`,wi=I`
	margin-top: 3px;
	font-family: ${B};
	font-size: 11px;
	line-height: 13px;
	color: ${L};
`,Ti=I`
	${wi}
	padding-left: 15px;
	background: ${gi} no-repeat 0 1px;
`})),Di,Oi,ki,Ai=o((()=>{Di=l(N()),tr(),d(),_n(),Un(),Oi=function(e,t,n){return Xn.call(t,`css`)?Di.jsx(er,Qn(e,t),n):Di.jsx(e,t,n)},ki=function(e,t,n){return Xn.call(t,`css`)?Di.jsxs(er,Qn(e,t),n):Di.jsxs(e,t,n)}}));function ji(e,t,n,r,i){let a=t&&typeof t==`string`?t.split(`.`):[t];for(r=0;r<a.length;r++)e=e?e[a[r]]:i;return e===i?n:Ni(e)?e[Mi]:e}var Mi,Ni,Pi,Fi,Ii,Li,Ri,zi,Bi,Vi,Hi,Ui,Wi=o((()=>{Mi=`__default`,Ni=e=>typeof e==`object`&&!!e&&`__default`in e,Pi=(e,t)=>{if(e&&e.variant){let n={};for(let r in e){let i=e[r];if(r===`variant`){let e=typeof i==`function`?i(t):i,r=Pi(ji(t,e),t);n={...n,...r}}else n[r]=i}return n}return e},Fi=[40,52,64].map(e=>e+`em`),Ii={space:[0,4,8,16,32,64,128,256,512],fontSizes:[12,14,16,20,24,32,48,64,72]},Li={bg:`backgroundColor`,m:`margin`,mt:`marginTop`,mr:`marginRight`,mb:`marginBottom`,ml:`marginLeft`,mx:`marginX`,my:`marginY`,p:`padding`,pt:`paddingTop`,pr:`paddingRight`,pb:`paddingBottom`,pl:`paddingLeft`,px:`paddingX`,py:`paddingY`},Ri={marginX:[`marginLeft`,`marginRight`],marginY:[`marginTop`,`marginBottom`],paddingX:[`paddingLeft`,`paddingRight`],paddingY:[`paddingTop`,`paddingBottom`],scrollMarginX:[`scrollMarginLeft`,`scrollMarginRight`],scrollMarginY:[`scrollMarginTop`,`scrollMarginBottom`],scrollPaddingX:[`scrollPaddingLeft`,`scrollPaddingRight`],scrollPaddingY:[`scrollPaddingTop`,`scrollPaddingBottom`],size:[`width`,`height`]},zi={color:`colors`,background:`colors`,accentColor:`colors`,backgroundColor:`colors`,borderColor:`colors`,caretColor:`colors`,columnRuleColor:`colors`,outlineColor:`colors`,textDecorationColor:`colors`,opacity:`opacities`,transition:`transitions`,margin:`space`,marginTop:`space`,marginRight:`space`,marginBottom:`space`,marginLeft:`space`,marginX:`space`,marginY:`space`,marginBlock:`space`,marginBlockEnd:`space`,marginBlockStart:`space`,marginInline:`space`,marginInlineEnd:`space`,marginInlineStart:`space`,padding:`space`,paddingTop:`space`,paddingRight:`space`,paddingBottom:`space`,paddingLeft:`space`,paddingX:`space`,paddingY:`space`,paddingBlock:`space`,paddingBlockEnd:`space`,paddingBlockStart:`space`,paddingInline:`space`,paddingInlineEnd:`space`,paddingInlineStart:`space`,scrollMargin:`space`,scrollMarginTop:`space`,scrollMarginRight:`space`,scrollMarginBottom:`space`,scrollMarginLeft:`space`,scrollMarginX:`space`,scrollMarginY:`space`,scrollPadding:`space`,scrollPaddingTop:`space`,scrollPaddingRight:`space`,scrollPaddingBottom:`space`,scrollPaddingLeft:`space`,scrollPaddingX:`space`,scrollPaddingY:`space`,inset:`space`,insetBlock:`space`,insetBlockEnd:`space`,insetBlockStart:`space`,insetInline:`space`,insetInlineEnd:`space`,insetInlineStart:`space`,top:`space`,right:`space`,bottom:`space`,left:`space`,gridGap:`space`,gridColumnGap:`space`,gridRowGap:`space`,gap:`space`,columnGap:`space`,rowGap:`space`,fontFamily:`fonts`,fontSize:`fontSizes`,fontWeight:`fontWeights`,lineHeight:`lineHeights`,letterSpacing:`letterSpacings`,border:`borders`,borderTop:`borders`,borderRight:`borders`,borderBottom:`borders`,borderLeft:`borders`,borderWidth:`borderWidths`,borderStyle:`borderStyles`,borderRadius:`radii`,borderTopRightRadius:`radii`,borderTopLeftRadius:`radii`,borderBottomRightRadius:`radii`,borderBottomLeftRadius:`radii`,borderTopWidth:`borderWidths`,borderTopColor:`colors`,borderTopStyle:`borderStyles`,borderBottomWidth:`borderWidths`,borderBottomColor:`colors`,borderBottomStyle:`borderStyles`,borderLeftWidth:`borderWidths`,borderLeftColor:`colors`,borderLeftStyle:`borderStyles`,borderRightWidth:`borderWidths`,borderRightColor:`colors`,borderRightStyle:`borderStyles`,borderBlock:`borders`,borderBlockColor:`colors`,borderBlockEnd:`borders`,borderBlockEndColor:`colors`,borderBlockEndStyle:`borderStyles`,borderBlockEndWidth:`borderWidths`,borderBlockStart:`borders`,borderBlockStartColor:`colors`,borderBlockStartStyle:`borderStyles`,borderBlockStartWidth:`borderWidths`,borderBlockStyle:`borderStyles`,borderBlockWidth:`borderWidths`,borderEndEndRadius:`radii`,borderEndStartRadius:`radii`,borderInline:`borders`,borderInlineColor:`colors`,borderInlineEnd:`borders`,borderInlineEndColor:`colors`,borderInlineEndStyle:`borderStyles`,borderInlineEndWidth:`borderWidths`,borderInlineStart:`borders`,borderInlineStartColor:`colors`,borderInlineStartStyle:`borderStyles`,borderInlineStartWidth:`borderWidths`,borderInlineStyle:`borderStyles`,borderInlineWidth:`borderWidths`,borderStartEndRadius:`radii`,borderStartStartRadius:`radii`,columnRuleWidth:`borderWidths`,boxShadow:`shadows`,textShadow:`shadows`,zIndex:`zIndices`,width:`sizes`,minWidth:`sizes`,maxWidth:`sizes`,height:`sizes`,minHeight:`sizes`,maxHeight:`sizes`,flexBasis:`sizes`,size:`sizes`,blockSize:`sizes`,inlineSize:`sizes`,maxBlockSize:`sizes`,maxInlineSize:`sizes`,minBlockSize:`sizes`,minInlineSize:`sizes`,columnWidth:`sizes`,fill:`colors`,stroke:`colors`},Bi=(e,t)=>{if(typeof t!=`number`||t>=0){if(typeof t==`string`&&t.startsWith(`-`)){let n=t.substring(1),r=ji(e,n,n);return typeof r==`number`?r*-1:`-${r}`}return ji(e,t,t)}let n=Math.abs(t),r=ji(e,n,n);return typeof r==`string`?`-`+r:Number(r)*-1},Vi=[`margin`,`marginTop`,`marginRight`,`marginBottom`,`marginLeft`,`marginX`,`marginY`,`marginBlock`,`marginBlockEnd`,`marginBlockStart`,`marginInline`,`marginInlineEnd`,`marginInlineStart`,`top`,`bottom`,`left`,`right`].reduce((e,t)=>({...e,[t]:Bi}),{}),Hi=e=>t=>{let n={},r=[null,...(t&&t.breakpoints||Fi).map(e=>e.includes(`@media`)?e:`@media screen and (min-width: ${e})`)];for(let i in e){let a=i,o=e[a];if(typeof o==`function`&&(o=o(t||{})),o!==!1&&o!=null){if(!Array.isArray(o))n[a]=o;else for(let e=0;e<o.slice(0,r.length).length;e++){let t=r[e];t?(n[t]=n[t]||{},o[e]!=null&&(n[t][a]=o[e])):n[a]=o[e]}}}return n},Ui=(e={})=>(t={})=>{let n={...Ii,...`theme`in t?t.theme:t},r=Pi(typeof e==`function`?e(n):e,n),i=Hi(r)(n),a={};for(let e in i){let t=i[e],r=typeof t==`function`?t(n):t;if(r&&typeof r==`object`){if(Ni(r)){a[e]=r[Mi];continue}a[e]=Ui(r)(n);continue}let o=e in Li?Li[e]:e,s=o in zi?zi[o]:void 0,c=s?n?.[s]:ji(n,o,{}),l=ji(Vi,o,ji)(c,r,r);if(o in Ri){let e=Ri[o];for(let t=0;t<e.length;t++)a[e[t]]=l}else a[o]=l}return a}}));function Gi(e){if(!e||!e.sx&&!e.css)return e;let t={};for(let n in e)n!==`sx`&&(t[n]=e[n]);return t.css=Ki(e),t}var Ki,qi=o((()=>{Wi(),Ki=e=>t=>[Ui(e.sx)(t),typeof e.css==`function`?e.css(t):e.css]})),W,G,Ji=o((()=>{Ai(),qi(),d(),W=(e,t,n)=>Oi(e,Gi(t),n),G=(e,t,n)=>ki(e,Gi(t),n)})),Yi,Xi=o((()=>{Yi=l(d()),Ji()})),Zi=o((()=>{d()})),Qi=o((()=>{Zi()})),K=o((()=>{d()})),$i=o((()=>{K()})),ea,ta,na,ra=o((()=>{ea=l(d()),ta=l(h()),na=({children:e,position:t})=>{let[n,r]=(0,ea.useState)(!1),[i]=(0,ea.useState)(()=>typeof document<`u`?document.createElement(`div`):null);(0,ea.useEffect)(()=>{if(i)return r(!0),document.body.appendChild(i),()=>{i.parentNode===document.body&&document.body.removeChild(i)}},[i]);let{top:a,bottom:o,left:s,right:c}=t??{},l=t!==void 0;return(0,ea.useEffect)(()=>{if(!i)return;let e=e=>e===void 0?``:`${e}px`;i.style.position=l?`fixed`:``,i.style.top=e(a),i.style.bottom=e(o),i.style.left=e(s),i.style.right=e(c)},[i,l,a,o,s,c]),n&&i?ta.createPortal(e,i):null}})),ia=o((()=>{d()})),aa=o((()=>{ia()})),oa=o((()=>{d()})),sa=o((()=>{oa()})),ca=o((()=>{d()})),la=o((()=>{ca()})),ua=o((()=>{d()})),da=o((()=>{ua()})),fa=o((()=>{d()})),pa=o((()=>{fa()})),ma,ha,ga,_a,va,ya,ba,xa=o((()=>{ar(),Mr(),Yr(),vr(),Ir(),si(),ma=nr`
	0%,
	33% {
		opacity: 0;
	}
	34%,
	66% {
		opacity: 0.5;
	}
	67%,
	100% {
		opacity: 1;
	}
`,ha={small:{height:21,minWidth:60,padY:2,padX:8,font:11},medium:{height:23,minWidth:75,padY:3,padX:12,font:11},large:{height:28,minWidth:100,padY:5,padX:16,font:12}},ga=e=>{let{padY:t,padX:n}=ha[e];return`${t+1}px ${n-1}px ${t-1}px ${n+1}px`},_a=(e,t)=>I`
	&:active:not(:disabled) {
		${t&&Gr}
		padding: ${ga(e)};
	}
`,va=(e,t)=>I`
	background: ${e};
	color: ${t};
	${Ur}
`,ya=e=>{switch(e){case`primary`:return va(dr,cr);case`secondary`:return va(R,L);case`success`:return va(mr,cr);case`warning`:return va(gr,L);case`error`:return va(hr,cr);case`outline`:return I`
				background: ${R};
				color: ${L};
				border: 1px solid ${L};
			`;default:return I`
				background: transparent;
				color: ${L};
				border: 1px solid transparent;

				/* Like a toolbar button, the edge shows under the pointer. */
				&:hover:not(:disabled),
				&:focus-visible:not(:disabled) {
					${Ur}
				}
			`}},ba=z.button`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	position: relative;
	box-sizing: border-box;
	margin: 0;

	min-width: ${e=>ha[e.$size].minWidth}px;
	height: ${e=>ha[e.$size].height}px;
	padding: ${e=>`${ha[e.$size].padY}px ${ha[e.$size].padX}px`};

	font-family: ${B};
	font-size: ${e=>ha[e.$size].font}px;
	font-weight: normal;
	text-align: center;
	line-height: 1;
	white-space: nowrap;

	border-radius: 0;
	cursor: pointer;

	box-shadow: none;
	transition: none;
	text-decoration: none;
	user-select: none;

	${ri(-4)}

	${e=>ya(e.variant)}

	${e=>!e.$disableClickEffect&&_a(e.$size,e.variant!==`outline`)}

	&:disabled {
		cursor: not-allowed;
		${ii}
		${e=>e.variant!==`flat`&&`background: #C0C0C0;`}
		filter: none;
		transform: none;
	}

	/* Flat black borders of neighbours in a ButtonGroup share one line. */
	${e=>e.$isButtonGroup&&e.variant===`outline`&&I`
			& + & {
				margin-left: -1px;
			}
		`}

	&[aria-busy='true'] {
		cursor: progress;
		position: relative;

		&::after {
			content: '...';
			position: absolute;
			right: 4px;
			animation: ${ma} 1s infinite;
			${oi}
		}
	}
`})),Sa,Ca,wa=o((()=>{Sa=l(d()),Lr(),U(),xa(),Xi(),Ca=(0,Sa.forwardRef)(({className:e,variant:t=`secondary`,size:n=`medium`,isButtonGroup:r=!1,disableClickEffect:i=!1,children:a,sx:o,...s},c)=>W(ba,{ref:c,variant:t,$size:n,$isButtonGroup:r,$disableClickEffect:i,className:H(`button-root`,e,V),sx:o,...s,children:a})),Ca.displayName=`Button`})),Ta=o((()=>{wa()})),Ea=o((()=>{d()})),Da=o((()=>{Ea()})),Oa=o((()=>{d()})),ka=o((()=>{Oa()})),Aa=o((()=>{d()})),ja=o((()=>{Aa()})),Ma,Na,Pa,Fa,Ia,La,Ra,za,Ba,Va=o((()=>{ar(),Ma=l(d()),Wi(),Ji(),Na=`margin.marginTop.marginRight.marginBottom.marginLeft.marginX.marginY.m.mt.mr.mb.ml.mx.my.padding.paddingTop.paddingRight.paddingBottom.paddingLeft.paddingX.paddingY.p.pt.pr.pb.pl.px.py.color.backgroundColor.bg.opacity`.split(`.`),Pa=e=>Na.includes(e),Fa=e=>{let t={};for(let n of Na)t[n]=e[n];return t},Ia=(0,Ma.forwardRef)(function(e,t){let n=Yn(),{__themeKey:r=`variants`,__css:i,variant:a,css:o,sx:s,as:c=`div`,...l}=e,u={boxSizing:`border-box`,margin:0,minWidth:0},d=Ui(i)(n),f=ji(n,`${r}.${a}`)||ji(n,a),p=[u,d,f&&Ui(f)(n),Ui(s)(n),Ui(Fa(l))(n),o];return Na.forEach(e=>{delete l[e]}),W(c,{ref:t,css:p,...l})}),La=Ma.forwardRef(function(e,t){let{sx:n}=e;return W(Ia,{ref:t,...e,sx:e=>({display:`flex`,...typeof n==`function`?n(e):n})})}),Ra=e=>t=>{let n={};for(let r in t)e(r||``)&&(n[r]=t[r]);return n},za=/^m[trblxy]?$/,Ra(e=>za.test(e)),Ra(e=>!za.test(e)),Ba=Ma.forwardRef(function({size:e=24,...t},n){let r={xmlns:`http://www.w3.org/2000/svg`,width:e,height:e,viewBox:`0 0 24 24`,fill:`currentcolor`,...t};return W(Ia,{ref:n,as:`svg`,...r})}),Ba.displayName=`SVG`,W(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`24`,height:`24`,fill:`currentColor`,viewBox:`0 0 24 24`,children:W(`path`,{d:`M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z`})}),Ra(Pa),Ra(e=>!Pa(e))})),Ha=o((()=>{ar(),qi(),Wi(),Ji(),Va()})),Ua,Wa=o((()=>{Ua=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='2' height='2'%3E%3Cpath d='M0 0h1v1H0zM1 1h1v1H1z' fill='%23fff'/%3E%3C/svg%3E")`})),Ga,Ka,qa,Ja,Ya=o((()=>{Mr(),Ha(),Yr(),vr(),Ir(),Wa(),si(),li(),Ga=e=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='7' height='7'%3E%3Cpath d='M7 0H6v1H5v1H4v1H3v1H2V3H1V2H0v3h1v1h1v1h1V6h1V5h1V4h1V3h1V0z' fill='${encodeURIComponent(e)}'/%3E%3C/svg%3E")`,Ka=z.input`
	-webkit-appearance: none;
	-moz-appearance: none;
	appearance: none;
	margin: 0;

	position: relative;
	flex-shrink: 0;
	box-sizing: border-box;
	height: 13px;
	width: 13px;
	cursor: pointer;
	background-color: ${sr};
	${Wr}

	&::before {
		content: '';
		position: absolute;
		top: 2px;
		left: 2px;
		width: 7px;
		height: 7px;
		opacity: 0;
		/* The tick is black unless a colour other than the default is asked for. */
		background-image: ${e=>Ga(e.$color===`primary`?L:ci(e.$color,e.theme))};
	}

	&:checked::before {
		opacity: 1;
	}

	/* Third state: a dithered box with a grey tick. */
	&:indeterminate {
		background-color: ${R};
		background-image: ${Ua};

		&::before {
			opacity: 1;
			background-image: ${Ga(lr)};
		}
	}

	&:active:not([disabled]) {
		background-color: ${R};
		background-image: none;
	}

	${ri(1)}

	&:disabled {
		cursor: not-allowed;
		background-color: ${R};
		background-image: none;

		&::before {
			background-image: ${Ga(lr)};
		}
	}
`,qa=z(La)`
	align-items: center;
`,Ja=z.label`
	display: inline-flex;
	align-items: center;
	cursor: pointer;
	gap: 6px;
	font-family: ${B};
	font-size: 11px;
	line-height: 13px;
	color: ${L};
	${e=>e.$disabled&&ii}
	${e=>e.$disabled&&`cursor: not-allowed;`}

	&:active input:not([disabled]) {
		background-color: ${R};
		background-image: none;
	}

	/* With a label, the focus rectangle goes around the text, as in Windows. */
	input:focus-visible {
		outline: none;
	}

	input:focus-visible + span {
		outline: 1px dotted currentColor;
		outline-offset: 1px;
	}
`})),Xa,Za,Qa=o((()=>{Xa=l(d()),Lr(),U(),Ya(),Xi(),Za=(0,Xa.forwardRef)(({id:e,className:t,color:n=`primary`,sx:r,label:i,indeterminate:a,...o},s)=>{let c=(0,Xa.useId)();e??=c;let l=(0,Xa.useRef)(null),u=(0,Xa.useCallback)(e=>{l.current=e,typeof s==`function`?s(e):s&&typeof s==`object`&&(s.current=e)},[s]);(0,Xa.useEffect)(()=>{l.current&&(l.current.indeterminate=a??!1)},[a]);let d=W(Ka,{id:e,type:`checkbox`,className:i?void 0:H(`checkbox-root`,t,V),$color:n,sx:r,ref:u,...o});return i?W(qa,{className:H(`checkbox-root`,t,V),children:G(Ja,{htmlFor:e,$disabled:o.disabled,className:V,children:[d,W(`span`,{children:i})]})}):d}),Za.displayName=`Checkbox`})),$a=o((()=>{Qa()})),eo=o((()=>{d()})),to=o((()=>{eo()})),no=o((()=>{d()})),ro=o((()=>{no()})),io=o((()=>{d()})),ao=o((()=>{io()})),oo=o((()=>{d()})),so=o((()=>{oo()})),co,lo,uo,fo,po,mo,ho=o((()=>{co=l(d()),lo=`a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])`,uo=[],fo=()=>uo.reduce((e,t)=>!e||t.layer>=e.layer?t:e,void 0),po=e=>{fo()?.handler.current?.(e)},mo=(e,t,n,r=0)=>{let i=(0,co.useRef)(()=>void 0),a=(0,co.useRef)(null);return i.current=e=>{if(e.key===`Escape`){n(e);return}let r=t.current;if(e.key!==`Tab`||!r)return;let i=Array.from(r.querySelectorAll(lo)),o=i[0]??r,s=i[i.length-1]??r,c=document.activeElement;if(r.contains(c))e.shiftKey?(c===o||c===r)&&(e.preventDefault(),s.focus()):c===s&&(e.preventDefault(),o.focus());else{if(a.current===e)return;e.preventDefault(),o.focus()}},(0,co.useEffect)(()=>{if(!e)return;let t={handler:i,layer:r};return uo.push(t),uo.length===1&&window.addEventListener(`keydown`,po),()=>{uo.splice(uo.indexOf(t),1),uo.length===0&&window.removeEventListener(`keydown`,po)}},[e,r]),{isTopOverlay:(0,co.useCallback)(()=>fo()?.handler===i,[]),markKeyFromInside:(0,co.useCallback)(e=>{a.current=e.nativeEvent},[])}}})),go=o((()=>{d()})),_o=o((()=>{go()})),vo=o((()=>{d()})),yo=o((()=>{vo()})),bo,xo,So,Co,wo=o((()=>{ar(),Mr(),vr(),Ir(),Ei(),bo=z.input`
	${vi}
	${e=>Si(e.$variant)}

	${e=>di(e.$size)?I`
					${yi(e.$size)}
					min-width: ${e.$size===`small`?`150px`:`200px`};
				`:I`
					font-size: ${e.$size};
					padding: 3px 4px;
				`}

	${e=>e.$multiline&&I`
			height: auto;
			resize: vertical;
			min-height: 60px;
			line-height: 1.3;
		`}
`,xo=z.div`
	display: flex;
	flex-direction: column;
	width: auto;
	position: relative;

	${e=>e.$variant===`terminal`&&I`
			background: ${`#000000`};
			padding: 4px;
			border: 4px solid #333;
		`}
`,So=z.label`
	${Ci}

	${e=>e.$variant===`terminal`&&I`
			color: ${`#00FF41`};
			font-family: ${`
  'Consolas', 
  'Monaco', 
  'Lucida Console', 
  'Liberation Mono', 
  'DejaVu Sans Mono', 
  'Courier New', 
  monospace
`};
			text-shadow: 0 0 8px ${`#00FF41`};
		`}

	${e=>e.$required&&I`
			&::after {
				content: ' *';
			}
		`}
`,Co=z.div`
	${e=>e.$error?Ti:wi}

	${e=>e.$variant===`terminal`&&I`
			color: ${`#00FF41`};
			font-family: ${`
  'Consolas', 
  'Monaco', 
  'Lucida Console', 
  'Liberation Mono', 
  'DejaVu Sans Mono', 
  'Courier New', 
  monospace
`};
			opacity: 0.7;
		`}
`})),To,Eo,Do=o((()=>{To=l(d()),Lr(),U(),wo(),Xi(),Eo=(0,To.forwardRef)(({id:e,className:t,variant:n=`classic`,size:r=`medium`,multiline:i=!1,label:a,helperText:o,error:s=!1,sx:c,"aria-describedby":l,...u},d)=>{let f=i?`textarea`:`input`,p=(0,To.useId)(),m=e??(a===void 0?void 0:p),h=o===void 0?void 0:`${p}-helper`,g=W(bo,{as:f,ref:d,id:m,$variant:n,$multiline:i,$size:r,$error:s,"aria-invalid":s||void 0,"aria-describedby":H(l,h)||void 0,className:H(`input-root`,`retro-input-root`,`retro-input--${n}`,t,V),sx:c,...u});return a===void 0&&o===void 0&&!s?g:G(xo,{$variant:n,children:[a!==void 0&&W(So,{htmlFor:m,$variant:n,$required:!!u.required,children:a}),g,(o!==void 0||s)&&W(Co,{id:h,"aria-hidden":o===void 0||void 0,$variant:n,$error:s,children:o??`\xA0`})]})}),Eo.displayName=`Input`})),Oo=o((()=>{Do()})),ko=o((()=>{d()})),Ao=o((()=>{ko()})),jo,Mo,No,Po,Fo,Io,q,Lo,Ro,zo,Bo,Vo,Ho,Uo,Wo,Go,Ko=o((()=>{ar(),Mr(),Yr(),vr(),Ir(),si(),li(),jo=(e,t,n)=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${t}' shape-rendering='crispEdges'%3E${n}%3C/svg%3E")`,Mo=`M0 0h2v1H0zM6 0h2v1H6zM1 1h2v1H1zM5 1h2v1H5zM2 2h4v1H2zM3 3h2v1H3zM2 4h4v1H2zM1 5h2v1H1zM5 5h2v1H5zM0 6h2v1H0zM6 6h2v1H6z`,No=jo(8,7,`%3Cpath d='${Mo}'/%3E`),Po=jo(9,8,`%3Cpath transform='translate(1 1)' fill='%23fff' d='${Mo}'/%3E%3Cpath fill='%23808080' d='${Mo}'/%3E`),Fo=jo(12,12,`%3Cpath fill='%23fff' d='M11 0h1v1h-1zM10 1h1v1h-1zM9 2h1v1H9zM8 3h1v1H8zM7 4h1v1H7zM11 4h1v1h-1zM6 5h1v1H6zM10 5h1v1h-1zM5 6h1v1H5zM9 6h1v1H9zM4 7h1v1H4zM8 7h1v1H8zM3 8h1v1H3zM7 8h1v1H7zM11 8h1v1h-1zM2 9h1v1H2zM6 9h1v1H6zM10 9h1v1h-1zM1 10h1v1H1zM5 10h1v1H5zM9 10h1v1H9zM0 11h1v1H0zM4 11h1v1H4zM8 11h1v1H8z'/%3E%3Cpath fill='%23808080' d='M11 1h1v1h-1zM10 2h2v1h-2zM9 3h2v1H9zM8 4h2v1H8zM7 5h2v1H7zM11 5h1v1h-1zM6 6h2v1H6zM10 6h2v1h-2zM5 7h2v1H5zM9 7h2v1H9zM4 8h2v1H4zM8 8h2v1H8zM3 9h2v1H3zM7 9h2v1H7zM11 9h1v1h-1zM2 10h2v1H2zM6 10h2v1H6zM10 10h2v1h-2zM1 11h2v1H1zM5 11h2v1H5zM9 11h2v1H9z'/%3E`),Io=I`
	display: flex;
	align-items: center;
	gap: 3px;
	box-sizing: border-box;
	height: 18px;
	padding: 0 2px;
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	font-weight: bold;
	line-height: 18px;
	color: ${cr};
	flex-shrink: 0;
`,q=I`
	flex: 1;
	min-width: 0;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
`,Lo=I`
	flex-shrink: 0;
	box-sizing: border-box;
	width: 16px;
	height: 14px;
	padding: 0;
	margin: 0;
	${Ur}
	background: ${R} ${No} no-repeat 3px 2px;
	color: ${L};
	/* The glyph is a background image, so any text content is hidden. */
	font-size: 0;
	line-height: 0;
	cursor: pointer;

	&:active:not(:disabled) {
		${Gr}
		background-position: 4px 3px;
	}

	${ri(-3)}

	&:disabled {
		background-image: ${Po};
		cursor: not-allowed;
	}
`,Ro=z.div`
	position: fixed;
	display: flex;
	flex-direction: column;
	box-sizing: border-box;
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	color: ${L};
	background: ${R};
	${Hr}
	/* One pixel of face between the edge and the content. */
	padding: 2px;
	user-select: none;
	z-index: ${e=>e.$active?200:100};
	outline: none;
`,zo=z.div`
	${Io}
	color: ${e=>e.$active?cr:R};
	background: ${e=>e.$active?ci(e.$color,e.theme):lr};
	cursor: ${e=>e.$draggable?`move`:`default`};
`,Bo=z.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 16px;
	height: 16px;
	flex-shrink: 0;
	overflow: hidden;
	font-size: 14px;
	line-height: 16px;
`,Vo=z.span`
	${q}
`,Ho=z.div`
	display: flex;
	gap: 2px;
	flex-shrink: 0;
`,Uo=z.button`
	${Lo}
`,Wo=z.div`
	flex: 1;
	min-height: 0;
	overflow: auto;
	padding: 8px;
	background: ${R};
	color: ${L};
	user-select: text;
`,Go=z.div`
	position: absolute;
	right: 2px;
	bottom: 2px;
	width: 12px;
	height: 12px;
	cursor: nwse-resize;
	background: ${Fo} no-repeat;
`})),qo,Jo,Yo,Xo,Zo,Qo,$o=o((()=>{Mr(),Yr(),vr(),Ir(),si(),li(),Ko(),qo=z.div`
	position: fixed;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	z-index: 1001;

	min-width: 300px;
	max-width: 90vw;
	max-height: 90vh;

	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	${qr}
	/* Same frame as Window. */
	padding: 2px;
	background: ${R};

	font-family: ${B};
	font-size: ${Fr.NORMAL};
	color: ${L};

	opacity: ${e=>+!!e.$open};
	visibility: ${e=>e.$open?`visible`:`hidden`};
	transition:
		opacity 0.1s linear,
		visibility 0.1s linear;
	${oi}

	@media (max-width: 480px) {
		top: 10px;
		left: 10px;
		right: 10px;
		width: calc(100vw - 20px);
		max-width: none;
		transform: none;
	}
`,Jo=z.div`
	${Io}
	background: ${e=>ci(e.$color,e.theme)};
`,Yo=z.span`
	${q}
`,Xo=z.div`
	padding: 12px;
	background: ${R};
	color: ${L};
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	line-height: 1.4;

	flex: 1;
	min-height: 0;
	overflow-y: auto;
`,Zo=z.button`
	${Lo}
`,Qo=z.div`
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	/* Windows 95 does not dim what is behind a dialog. The layer only
	   blocks clicks. */
	background-color: transparent;
	z-index: 1000;

	opacity: ${e=>+!!e.$open};
	visibility: ${e=>e.$open?`visible`:`hidden`};
	transition:
		opacity 0.1s linear,
		visibility 0.1s linear;
	${oi}
`})),es,ts,ns=o((()=>{es=l(d()),Lr(),U(),ho(),ra(),$o(),Xi(),ts=(0,es.forwardRef)(({id:e,className:t,children:n,open:r=!1,onClose:i,color:a=`primary`,backdrop:o=!0,title:s=`Dialog`,sx:c,onKeyDownCapture:l,...u},d)=>{let f=(0,es.useId)(),p=`${e??f}-title`,m=(0,es.useRef)(null),h=(0,es.useRef)(null),[g,_]=(0,es.useState)(null),v=e=>{m.current=e,_(e),typeof d==`function`?d(e):d&&(d.current=e)},{markKeyFromInside:y}=mo(r,m,e=>i?.(e),1);return(0,es.useEffect)(()=>{if(r&&g)return h.current=document.activeElement,(g.querySelectorAll(`a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])`)[0]??g).focus(),()=>{h.current?.focus?.()}},[r,g]),r?G(na,{children:[o&&W(Qo,{$open:r,onClick:e=>i?.(e)}),G(qo,{$color:a,$open:r,ref:v,id:e,tabIndex:-1,sx:c,role:`dialog`,"aria-modal":`true`,"aria-labelledby":p,"data-state":r?`open`:`closed`,className:H(`modal-root`,t,V),...u,onKeyDownCapture:e=>{l?.(e),y(e)},children:[G(Jo,{$color:a,children:[W(Yo,{id:p,children:s}),W(Zo,{type:`button`,className:`modal-close-button`,onClick:e=>i?.(e),"aria-label":`Close Modal`})]}),W(Xo,{className:`modal-content`,children:n})]})]}):null}),ts.displayName=`Modal`})),rs=o((()=>{ns()})),is=o((()=>{d()})),as=o((()=>{is()})),os=o((()=>{d()})),ss=o((()=>{os()})),cs=o((()=>{d()})),ls=o((()=>{cs()})),us=o((()=>{d()})),ds=o((()=>{us()})),fs,ps,ms,hs,gs,_s,vs=o((()=>{Mr(),vr(),Ir(),si(),fs=z.fieldset`
	border: none;
	padding: 0;
	margin: 0;

	display: flex;
	flex-direction: column;
	gap: 6px;

	font-family: ${B};
`,ps=e=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12'%3E%3Cpath d='M8 0H4v1H2v1H1v2H0v4h1v2h1V8H1V4h1V2h2V1h4v1h2V1H8V0z' fill='%23808080'/%3E%3Cpath d='M8 1H4v1H2v2H1v4h1v1h1V8H2V4h1V3h1V2h4v1h2V2H8V1z' fill='%23000'/%3E%3Cpath fill-rule='evenodd' d='M9 3h1v1H9V3zm1 5V4h1v4h-1zm-2 2V9h1V8h1v2H8zm-4 0v1h4v-1H4zm0 0V9H2v1h2z' fill='%23dfdfdf'/%3E%3Cpath d='M11 2h-1v2h1v4h-1v2H8v1H4v-1H2v1h2v1h4v-1h2v-1h1V8h1V4h-1V2z' fill='%23fff'/%3E%3Cpath d='M4 2h4v1h1v1h1v4H9v1H8v1H4V9H3V8H2V4h1V3h1V2z' fill='${encodeURIComponent(e)}'/%3E%3C/svg%3E")`,ms=e=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Cpath d='M3 0H1v1H0v2h1v1h2V3h1V1H3V0z' fill='${encodeURIComponent(e)}'/%3E%3C/svg%3E")`,hs=z.input`
	-webkit-appearance: none;
	-moz-appearance: none;
	appearance: none;
	border: none;
	border-radius: 0;
	margin: 0;
	padding: 0;

	display: inline-block;
	position: relative;
	flex-shrink: 0;
	height: 12px;
	width: 12px;

	cursor: pointer;

	background: ${ps(sr)} no-repeat;
	transition: none;

	&::after {
		content: '';
		position: absolute;
		top: 4px;
		left: 4px;
		width: 4px;
		height: 4px;
		background: ${ms(L)} no-repeat;
		opacity: 0;
	}

	&:checked::after {
		opacity: 1;
	}

	&:active:not([disabled]) {
		background-image: ${ps(R)};
	}

	&:disabled {
		cursor: not-allowed;
		background-image: ${ps(R)};

		&::after {
			background-image: ${ms(lr)};
		}
	}

	${ri(1)}

	/* With a label, the focus rectangle goes around the text, as in Windows. */
	&:focus-visible:has(+ label) {
		outline: none;
	}
`,gs=z.div`
	display: flex;
	align-items: center;
	gap: 6px;

	cursor: pointer;
	line-height: 1;
`,_s=z.label`
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	color: ${L};
	cursor: pointer;
	line-height: 13px;

	input:disabled + & {
		${ii}
		cursor: not-allowed;
	}

	input:focus-visible + & {
		outline: 1px dotted currentColor;
		outline-offset: 1px;
	}
`})),ys,bs,xs,Ss=o((()=>{ys=l(d()),Lr(),U(),vs(),Xi(),bs=(0,ys.forwardRef)(({id:e,className:t,children:n,defaultValue:r,value:i,name:a,disabled:o=!1,sx:s,onChange:c,...l},u)=>{let d=i!==void 0,[f,p]=(0,ys.useState)(r),m=d?i:f,h=e=>{d||p(e),c&&c(e)},g=ys.Children.map(n,e=>{if((0,ys.isValidElement)(e)&&e.type===xs){let t=e.props,n=t.onChange;return(0,ys.cloneElement)(e,{checked:t.value!==void 0&&m!==void 0&&String(t.value)===m,name:t.name??a,onChange:e=>{n?.(e),e.defaultPrevented||h(String(t.value))},disabled:o||t.disabled})}return e});return W(fs,{id:e,className:H(`radio-group-root`,t,V),role:`radiogroup`,disabled:o,...l,sx:s,ref:u,children:g})}),bs.displayName=`RadioGroup`,xs=(0,ys.forwardRef)(({label:e=``,checked:t,name:n,id:r,...i},a)=>{let o=(0,ys.useId)(),s=r??o;return G(gs,{className:H(`radio-root`,V),children:[W(hs,{id:s,name:n,type:`radio`,checked:t,ref:a,...i}),e&&W(_s,{htmlFor:s,children:e})]})}),xs.displayName=`Radio`})),Cs=o((()=>{Ss()})),ws=o((()=>{d()})),Ts=o((()=>{ws()})),Es,Ds,Os,ks,As,js,Ms,Ns,Ps=o((()=>{ar(),Mr(),Yr(),vr(),Ir(),si(),Ei(),Es=e=>{let t=ui[e].height-4,n=e=>`linear-gradient(${e}, ${e}) 2px 2px / calc(100% - 20px) calc(100% - 4px) no-repeat`;return I`
		background:
			${_i(t)} right 1px top 1px no-repeat,
			${n(`transparent`)},
			${cr};

		&:focus:not(:disabled) {
			outline: none;
			color: ${cr};
			background:
				${_i(t)} right 1px top 1px no-repeat,
				${n(dr)},
				${cr};
		}

		&:active:not(:disabled) {
			background:
				${_i(t,`pressed`)} right 1px top 1px no-repeat,
				${n(`transparent`)},
				${cr};
			color: ${L};
		}

		&:disabled {
			background:
				${_i(t,`disabled`)} right 1px top 1px no-repeat,
				${R};
			${ii}
			cursor: not-allowed;
		}

		@media (forced-colors: active) {
			&:focus:not(:disabled) {
				forced-color-adjust: none;
				background: Highlight;
				color: HighlightText;
			}
		}
	`},Ds=(e,t)=>{switch(e){case`filled`:return I`
				${Hr}
				background: ${mi()} right 6px center no-repeat
					${R};
				color: ${L};

				${ri(-3)}

				&:disabled {
					${ii}
					cursor: not-allowed;
				}
			`;case`outlined`:return I`
				border: 1px solid ${lr};
				box-shadow: none;
				color: ${L};
				${Es(t)}

				&:focus {
					border-color: ${L};
				}
			`;case`terminal`:return I`
				${Wr}
				background: ${mi(`#90ee90`)} right 6px center no-repeat #1a1a1a;
				color: #90ee90;
				font-family: ${Pr};
				letter-spacing: 0.02em;

				${ri(-3)}

				&:disabled {
					background-color: #0f0f0f;
					color: #444;
					cursor: not-allowed;
				}

				option {
					background: #1a1a1a;
					color: #90ee90;
				}
			`;default:return I`
				${Wr}
				color: ${L};
				${Es(t)}
			`}},Os=z.div`
	position: relative;
	display: inline-block;
	width: 100%;
	font-family: ${B};
`,ks=z.select`
	${vi}
	width: auto;
	min-width: ${e=>e.$size===`small`?`150px`:`200px`};
	height: ${e=>ui[e.$size].height}px;
	font-size: ${e=>ui[e.$size].fontSize};
	padding: 0 20px 0 4px;
	outline: none;
	cursor: default;

	option {
		font-family: ${B};
		background: ${cr};
		color: ${L};
		padding: 2px 6px;
	}

	${e=>Ds(e.$variant,e.$size)}
`,As=z.button`
	position: absolute;
	box-sizing: border-box;
	right: 18px;
	top: 2px;
	bottom: 2px;
	width: 16px;
	margin: 0;
	padding: 0;
	background: ${hi} center no-repeat ${R};
	${Ur}
	${ri(-3)}
	color: ${L};
	cursor: pointer;

	&:active:not(:disabled) {
		${Gr}
		background-position: calc(50% + 1px) calc(50% + 1px);
	}

	&:disabled {
		cursor: not-allowed;
	}
`,js=z.div`
	display: inline-flex;
	flex-direction: column;
	position: relative;
	font-family: ${B};
`,Ms=z.label`
	${Ci}

	${({$variant:e})=>e===`terminal`&&I`
			font-family: ${`
  'Consolas', 
  'Monaco', 
  'Lucida Console', 
  'Liberation Mono', 
  'DejaVu Sans Mono', 
  'Courier New', 
  monospace
`};
			color: #90ee90;
			text-shadow: 0 0 8px #90ee90;
		`}
`,Ns=z.span`
	${Ti}
`})),Fs,Is,Ls=o((()=>{Fs=l(d()),Lr(),U(),Ps(),Xi(),Is=(0,Fs.forwardRef)(({id:e,className:t,variant:n=`classic`,size:r=`medium`,sx:i,label:a,children:o,disabled:s=!1,errorMessage:c,required:l=!1,clearable:u=!0,onChange:d,value:f,defaultValue:p,"aria-describedby":m,...h},g)=>{let _=f!==void 0,v=(0,Fs.useRef)(null),[y,b]=(0,Fs.useState)(p===void 0?``:String(p)),x=_?f:y,S=(0,Fs.useId)(),C=e??S,w=`${C}-error`,T=e=>{_||b(e.target.value),d&&d(e)},ee=()=>{let e=v.current;e&&(e.value=``,e.dispatchEvent(new Event(`change`,{bubbles:!0})))},E={"aria-label":a?void 0:`Select an option`,"aria-disabled":s||void 0,"aria-invalid":c?!0:void 0,"aria-required":l||void 0,"aria-describedby":H(m,c?w:void 0)||void 0};return G(js,{sx:i,className:H(`select-root`,t,V),children:[a&&W(Ms,{htmlFor:C,$variant:n,className:`select-label`,title:a,children:a}),G(Os,{children:[W(ks,{id:C,ref:e=>{v.current=e,typeof g==`function`?g(e):g&&(g.current=e)},$variant:n,$size:r,className:`select-input`,disabled:s,required:l,value:x??``,onChange:T,...E,...h,children:o}),u&&x&&!l&&!s&&W(As,{type:`button`,className:`select-clear-button`,onClick:ee,"aria-label":`Remove button`})]}),c&&W(Ns,{id:w,className:`select-error`,children:c})]})}),Is.displayName=`Select`})),Rs=o((()=>{Ls()})),zs=o((()=>{d()})),Bs=o((()=>{zs()})),Vs=o((()=>{d()})),Hs=o((()=>{Vs()})),Us,Ws,Gs,Ks,qs,Js,Ys,Xs,Zs,Qs,$s,ec,tc,nc=o((()=>{ar(),Mr(),Yr(),vr(),Ir(),si(),Us=11,Ws=21,Gs=(e=!1)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='11' height='21'><defs><pattern id='d' width='2' height='2' patternUnits='userSpaceOnUse'><path d='M0 0h1v1H0zM1 1h1v1H1z' fill='#fff'/></pattern></defs><path d='M0 0v16h2v2h2v2h1v-1H3v-2H1V1h9V0z' fill='#fff'/><path d='M1 1v15h1v1h1v1h1v1h2v-1h1v-1h1v-1h1V1z' fill='${R}'/>`+(e?`<path d='M1 1v15h1v1h1v1h1v1h2v-1h1v-1h1v-1h1V1z' fill='url(#d)'/>`:``)+`<path d='M9 1h1v15H8v2H6v2H5v-1h2v-2h2z' fill='${lr}'/><path d='M10 0h1v16H9v2H7v2H5v1h1v-2h2v-2h2z' fill='#000'/></svg>`)}")`,Ks=e=>`calc(${e/100} * (100% - ${Us}px) + 5px)`,qs=z.div`
	position: relative;
	width: 100%;
	font-family: ${B};
	padding-bottom: ${e=>e.$hasMarks?`20px`:e.$hasTicks?`6px`:`0`};
`,Js=I`
	box-sizing: border-box;
	width: 100%;
	height: 4px;
	background: ${L};
	${Wr}
`,Ys=I`
	box-sizing: border-box;
	width: ${Us}px;
	height: ${Ws}px;
	border: 0;
	border-radius: 0;
	box-shadow: none;
	background: ${Gs()} no-repeat;
`,Xs=z.input`
	-webkit-appearance: none;
	appearance: none;
	display: block;
	width: 100%;
	height: 24px;
	margin: 0;
	padding: 0;
	${ri(1)}
	background: transparent;
	cursor: ${e=>e.disabled?`not-allowed`:`default`};
	position: relative;
	z-index: 1;

	&::-webkit-slider-runnable-track {
		${Js}
	}

	&::-moz-range-track {
		${Js}
	}

	&::-webkit-slider-thumb {
		-webkit-appearance: none;
		appearance: none;
		${Ys}
		/* The channel crosses the thumb 8px below its top edge. */
		margin-top: -9px;
	}

	&::-moz-range-thumb {
		${Ys}
		transform: translateY(0.5px);
	}

	&:disabled::-webkit-slider-thumb {
		background-image: ${Gs(!0)};
	}

	&:disabled::-moz-range-thumb {
		background-image: ${Gs(!0)};
	}
`,Zs=z.div`
	font-family: ${B};
	position: absolute;
	bottom: 100%;
	left: ${e=>e.$leftPosition}%;
	transform: translate(-50%, -4px);
	background: #ffffe1;
	border: 1px solid ${L};
	padding: 2px 3px;
	font-size: 11px;
	line-height: 13px;
	color: ${L};
	pointer-events: none;
	white-space: nowrap;
	z-index: 10;
	text-align: center;

	${e=>e.$leftPosition<10&&`
		left: 10%;
		transform: translate(-10%, -4px);
	`}

	${e=>e.$leftPosition>90&&`
		left: 90%;
		transform: translate(-90%, -4px);
	`}
`,Qs=z.div`
	position: absolute;
	top: 25px;
	left: 0;
	right: 0;
	height: 4px;
	pointer-events: none;
`,$s=z.div`
	position: absolute;
	left: ${e=>Ks(e.$position)};
	width: 1px;
	height: 4px;
	background: ${L};
`,ec=z.div`
	position: absolute;
	top: 31px;
	left: 0;
	right: 0;
	height: 13px;
	pointer-events: none;
	color: ${L};
	${e=>e.$disabled&&ii}
`,tc=z.div`
	position: absolute;
	left: ${e=>Ks(e.$position)};
	top: 0;
	transform: translateX(-50%);
	font-family: ${B};
	font-size: 11px;
	line-height: 13px;
	white-space: nowrap;
	text-align: center;
	z-index: 5;
`})),rc,ic,ac,oc=o((()=>{rc=l(d()),Lr(),U(),nc(),Xi(),ic=e=>{try{return e.matches(`:focus-visible`)}catch{return!0}},ac=(0,rc.forwardRef)(({id:e,sx:t,className:n,value:r,defaultValue:i=0,min:a=0,max:o=100,step:s=1,showTooltip:c=!0,showTicks:l=!1,marks:u,onChange:d,disabled:f=!1,onMouseDown:p,onMouseMove:m,onMouseEnter:h,onMouseLeave:g,onFocus:_,onBlur:v,...y},b)=>{let x=r!==void 0,[S,C]=(0,rc.useState)(i),[w,T]=(0,rc.useState)(!1),[ee,E]=(0,rc.useState)(!1),[te,ne]=(0,rc.useState)(!1),[D,re]=(0,rc.useState)(0),ie=(0,rc.useRef)(null),O=e=>{ie.current=e,typeof b==`function`?b(e):b&&(b.current=e)},k=r??S,A=e=>o===a?0:(e-a)/(o-a)*100,ae=e=>re(Math.max(5,Math.min(95,e))),oe=e=>{if(!ie.current)return;let t=ie.current.getBoundingClientRect();ae((e-t.left)/t.width*100)};(0,rc.useEffect)(()=>{let e=o===a?0:(k-a)/(o-a)*100;re(Math.max(5,Math.min(95,e)))},[k,a,o]);let se=e=>{let t=Number(e.target.value);x||C(t),ae(A(t)),d?.(t)},ce=e=>{p?.(e),!f&&!e.defaultPrevented&&(T(!0),oe(e.clientX))},le=e=>{m?.(e),w&&!e.defaultPrevented&&oe(e.clientX)},ue=e=>{h?.(e),!f&&!e.defaultPrevented&&E(!0)},de=e=>{g?.(e),E(!1)},fe=e=>{_?.(e),e.defaultPrevented||ne(ic(e.target))},pe=e=>{v?.(e),ne(!1)};(0,rc.useEffect)(()=>{if(w){let e=e=>{if(ie.current){let t=ie.current.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100;re(Math.max(5,Math.min(95,n)))}},t=()=>{T(!1)};return document.addEventListener(`mousemove`,e),document.addEventListener(`mouseup`,t),()=>{document.removeEventListener(`mousemove`,e),document.removeEventListener(`mouseup`,t)}}},[w]);let me=Math.floor((o-a)/s)+1,he=l&&me<=100?Array.from({length:me},(e,t)=>a+t*s):[],ge=c&&(w||ee||te);return G(qs,{className:H(`slider-root`,n,V),$hasTicks:l&&he.length>0,$hasMarks:!!u,children:[ge&&W(Zs,{$leftPosition:D,children:u?.[k]||k}),l&&he.length>0&&W(Qs,{children:he.map(e=>W($s,{$position:A(e)},e))}),u&&W(ec,{$disabled:f,children:Object.entries(u).map(([e,t])=>W(tc,{$position:A(Number(e)),children:t},e))}),W(Xs,{ref:O,id:e,className:`slider-input`,sx:t,"aria-valuetext":u?.[k],...y,type:`range`,min:a,max:o,step:s,value:k,onChange:se,onMouseDown:ce,onMouseMove:le,onMouseEnter:ue,onMouseLeave:de,onFocus:fe,onBlur:pe,disabled:f})]})}),ac.displayName=`Slider`})),sc=o((()=>{oc()})),cc=o((()=>{d()})),lc=o((()=>{cc()})),uc=o((()=>{d()})),dc=o((()=>{uc()})),fc=o((()=>{d()})),pc=o((()=>{fc()})),mc=o((()=>{d()})),hc=o((()=>{mc()})),gc=o((()=>{d()})),_c=o((()=>{gc()})),vc=o((()=>{d()})),yc=o((()=>{vc()})),bc,xc,Sc,Cc,wc=o((()=>{ar(),Mr(),Yr(),vr(),Ir(),si(),bc=z.div`
	display: flex;
	flex-direction: column;
	font-family: ${B};
	color: ${L};
`,xc=z.div`
	display: flex;
	align-items: flex-end;
	/* Room for the selected tab, which is 2px taller and wider. */
	padding: 2px 2px 0;
	position: relative;
	z-index: 1;
`,Sc=z.button`
	position: relative;
	box-sizing: border-box;
	height: 20px;
	margin: 0;
	padding: 3px 6px;

	/* Raised on the top, left and right. The panel below closes the tab. */
	border: 1px solid;
	border-color: #dfdfdf #000000 transparent #dfdfdf;
	border-bottom: 0;
	border-radius: 0;
	box-shadow:
		inset -1px 0 0 ${lr},
		inset 1px 1px 0 ${ur};
	/* Cuts one pixel off each top corner. */
	clip-path: polygon(
		1px 0,
		calc(100% - 1px) 0,
		calc(100% - 1px) 1px,
		100% 1px,
		100% calc(100% + 2px),
		0 calc(100% + 2px),
		0 1px,
		1px 1px
	);

	background: ${R};
	color: ${L};

	font-family: ${B};
	font-size: ${Fr.NORMAL};
	font-weight: normal;
	line-height: 13px;
	white-space: nowrap;
	cursor: pointer;
	transition: none;

	${e=>e.$isActive&&I`
			z-index: 1;
			height: 22px;
			margin: -2px -2px 0;
			padding: 3px 8px 5px;

			/* Covers the top edge of the panel under the selected tab. */
			&::after {
				content: '';
				position: absolute;
				left: 1px;
				right: 1px;
				bottom: -2px;
				height: 2px;
				background: ${`#C0C0C0`};
			}
		`}

	${ri(-3)}

	&:disabled {
		${ii}
		cursor: not-allowed;
	}
`,Cc=z.div`
	box-sizing: border-box;
	padding: 12px;
	${Hr}
	background: ${R};
	color: ${L};
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	line-height: 1.4;
	min-height: 100px;
`})),Tc,Ec,Dc,Oc,kc,Ac=o((()=>{Tc=l(d()),Lr(),U(),wc(),Xi(),Ec=e=>parseInt(Tc.version,10)>=19?e.props.ref:e.ref,Dc=(0,Tc.forwardRef)(({id:e,className:t,children:n,defaultActiveTabLabel:r,activeTabLabel:i,onTabChange:a,...o},s)=>{let c=Tc.Children.toArray(n),l=c.filter(e=>e&&e.type===Oc),u=c.filter(e=>e&&e.type===kc),d=l[0]?.props.label,f=i!==void 0,[p,m]=(0,Tc.useState)(r??d),h=f?i:p,g=e=>{f||m(e),a?.(e)},_=l.some(e=>e.props.label===h)?h:d,v=(0,Tc.useRef)([]),y=(0,Tc.useId)(),b=e=>{if(o.onKeyDown?.(e),e.defaultPrevented)return;let t=e.target;if(!t?.getAttribute(`data-tab-id`))return;let n=v.current.indexOf(t);if(!(n<0)){if(e.key===`Home`||e.key===`End`){let t=v.current[e.key===`Home`?0:v.current.length-1];t&&(e.preventDefault(),g(t.getAttribute(`data-tab-id`)||``),t.focus())}else if(e.key===`ArrowRight`){let t=(n+1)%v.current.length,r=v.current[t];r&&(e.preventDefault(),g(r.getAttribute(`data-tab-id`)||``),r.focus())}else if(e.key===`ArrowLeft`){let t=(n-1+v.current.length)%v.current.length,r=v.current[t];r&&(e.preventDefault(),g(r.getAttribute(`data-tab-id`)||``),r.focus())}}},x=e=>`${y}-tab-${encodeURIComponent(e)}`,S=e=>`${y}-panel-${encodeURIComponent(e)}`;v.current.length=l.length;let C=l.map((e,t)=>{let n=Ec(e);return(0,Tc.cloneElement)(e,{ref:e=>{v.current[t]=e,typeof n==`function`?n(e):n&&(n.current=e)},key:`${y}-tab-${t}`,id:x(e.props.label),$isActive:e.props.label===h,setActiveTabLabel:g,tabIndex:e.props.label===_?0:-1,"data-tab-id":e.props.label,"aria-controls":S(e.props.label),"aria-selected":e.props.label===h})}),w=u.find(e=>e.props.label===h);return G(bc,{ref:s,id:e,className:H(`tabs-root`,t,V),...o,onKeyDown:b,children:[W(xc,{className:`tabs-header`,role:`tablist`,"aria-orientation":`horizontal`,children:C}),w&&h&&(0,Tc.cloneElement)(w,{id:S(h),"aria-labelledby":x(h)})]})}),Oc=(0,Tc.forwardRef)(({sx:e,className:t,label:n,children:r,$isActive:i=!1,onClick:a,setActiveTabLabel:o,...s},c)=>W(Sc,{ref:c,sx:e,$isActive:i,"data-tab-id":n,"aria-label":typeof r==`string`?void 0:n,onClick:e=>{a?.(e),e.defaultPrevented||o?.(n)},className:H(`tab-root`,i?`tab-active`:``,t),role:`tab`,type:`button`,...s,children:r})),kc=({label:e,children:t,sx:n,className:r,...i})=>W(Cc,{sx:n,...i,className:H(`tab-content`,r),role:`tabpanel`,children:t}),Dc.displayName=`Tabs`,Oc.displayName=`Tab`,kc.displayName=`TabContent`})),jc=o((()=>{Ac()})),Mc=o((()=>{d()})),Nc=o((()=>{Mc()})),Pc=o((()=>{d()})),Fc=o((()=>{Pc()})),Ic,Lc,Rc,zc,Bc,Vc,Hc,Uc,Wc,Gc,Kc,qc,Jc,Yc,Xc,Zc,Qc,$c=o((()=>{ar(),Mr(),Yr(),vr(),Ir(),ni(),si(),Ic=19,Lc=16,Rc=9,zc=8,Bc=e=>`repeating-linear-gradient(to ${e}, ${lr} 0 1px, transparent 1px 2px)`,Vc=I`
	.tree-node::before,
	.tree-node::after {
		content: '';
		position: absolute;
		pointer-events: none;
	}

	.tree-node::before {
		top: 0;
		bottom: 0;
		left: ${Rc}px;
		width: 1px;
		background: ${Bc(`bottom`)};
	}

	.tree-node:last-of-type::before {
		bottom: auto;
		height: ${9}px;
	}

	.tree-node::after {
		top: ${zc}px;
		left: ${10}px;
		width: ${9}px;
		height: 1px;
		background: ${Bc(`right`)} 1px 0;
	}

	/* The line starts at the first root node instead of above it */
	> .tree-node:first-of-type::before {
		top: ${zc}px;
	}

	> .tree-node:first-of-type:last-of-type::before {
		display: none;
	}
`,Hc=z.span`
	display: inline-flex;
	flex-shrink: 0;
	width: 16px;
	height: 16px;
	margin-right: 2px;
`,Uc=z.section`
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	background: ${({$variant:e})=>e===`explorer`?R:cr};
	color: ${L};

	${Wr}

	box-sizing: border-box;
	padding: 2px;
	overflow: auto;
	min-height: 200px;
	cursor: default;

	${ti}

	${({$variant:e})=>e!==`file-manager`&&Vc}
`,Wc=z.section`
	position: relative;
	font-size: ${Fr.NORMAL};
	box-sizing: border-box;
	background: transparent;
	color: ${L};
	border: none;
	padding: 0;
	margin: 0;

	/* The focus rectangle goes around the node's own label, not its subtree */
	&:focus {
		outline: none;
	}

	&:focus-visible > .tree-node-label > .tree-node-text {
		outline: 1px dotted currentColor;
		outline-offset: -1px;
	}
`,Gc=z.div`
	user-select: none;
	font-weight: normal;
	position: relative;
	font-size: ${Fr.NORMAL};
	font-family: ${B};
	margin: 0;
	padding: 0;
	display: flex;
	align-items: center;
	min-height: ${Lc}px;
	white-space: nowrap;
`,Kc=z.span`
	padding: 1px 2px;
	line-height: 14px;

	${({$selected:e})=>e&&ai}
`,qc=z.div`
	margin-left: ${37}px;
	padding: 2px;
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	line-height: 1.2;
`,Jc=z.div`
	display: ${({$expanded:e})=>e?`block`:`none`};
	margin-left: ${Ic}px;
`,Yc=z.div``,Xc=z.div``,Zc=z.span`
	flex-shrink: 0;
	width: ${Ic}px;
`,Qc=z.span`
	position: relative;
	z-index: 1;
	flex-shrink: 0;
	box-sizing: border-box;
	width: 9px;
	height: 9px;
	margin: 0 ${5}px 0 ${5}px;
	border: 1px solid ${lr};
	background-color: ${cr};
	background-image: linear-gradient(${L}, ${L})
		${({$collapsed:e})=>e&&`, linear-gradient(#000000, #000000)`};
	background-size: 5px 1px ${({$collapsed:e})=>e&&`, 1px 5px`};
	background-position: center;
	background-repeat: no-repeat;
	font-size: 0;
	line-height: 0;
	color: transparent;
	overflow: hidden;
`})),el,tl,nl,rl,il,al,ol,sl,cl,ll,ul=o((()=>{el=l(d()),Lr(),U(),$c(),Xi(),tl={width:16,height:16,viewBox:`0 0 16 16`,shapeRendering:`crispEdges`},nl=G(`svg`,{...tl,children:[W(`path`,{d:`M1.5 3.5h4l1 1h7v8h-12z`,fill:`#ffff80`,stroke:`#000`}),W(`path`,{d:`M2.5 11.5v-6h10`,fill:`none`,stroke:`#fff`}),W(`path`,{d:`M3 11.5h9.5v-6`,fill:`none`,stroke:`#808000`})]}),rl=G(`svg`,{...tl,children:[W(`path`,{d:`M1.5 12.5v-9h4l1 1h6v2`,fill:`#ffff80`,stroke:`#000`}),W(`path`,{d:`M1.5 12.5l2-6h11l-2 6z`,fill:`#ffff80`,stroke:`#000`})]}),il=G(`svg`,{...tl,children:[W(`path`,{d:`M3.5 1.5h6l3 3v10h-9z`,fill:`#fff`,stroke:`#000`}),W(`path`,{d:`M9.5 1.5v3h3`,fill:`none`,stroke:`#000`}),W(`path`,{d:`M5 7.5h6M5 9.5h6M5 11.5h4`,stroke:`#808080`})]}),al=({node:e,$variant:t,$path:n,$selectedNode:r,$expanded:i,$focusedPath:a,$onNodeSelect:o,$onToggle:s,$onFocusNode:c,$registerNode:l,$isExpanded:u})=>{let d=!!e.children&&e.children.length>0,f=d?!i:!1,p=r===e.label;return G(Wc,{$collapsed:f,$variant:t,className:`tree-node`,role:`treeitem`,"aria-label":e.label,"aria-expanded":d?!f:void 0,"aria-selected":p,tabIndex:a===n?0:-1,"data-tree-path":n,ref:e=>l(n,e),children:[G(Gc,{className:`tree-node-label`,onClick:()=>{c(n),o?.(e.label)},$collapsible:d,$variant:t,$selected:p,children:[d?W(Qc,{$variant:t,$collapsed:f,onClick:t=>{t.stopPropagation(),d&&s(n,e.label)},"aria-hidden":`true`,children:f?`+`:`−`}):W(Zc,{"aria-hidden":`true`}),W(Hc,{"aria-hidden":`true`,children:d?f?nl:rl:il}),W(Kc,{className:`tree-node-text`,$selected:p,children:e.label})]}),!d&&e.content&&W(qc,{className:`tree-node-content`,children:e.content}),d&&W(Jc,{$expanded:!f,className:f?``:`tree-expanded`,children:G(Yc,{className:`tree-node-container`,children:[e.content&&W(qc,{className:`tree-node-content`,children:e.content}),W(Xc,{className:`tree-node-children`,role:`group`,children:e.children?.map((e,i)=>{let d=`${n}.${i}`;return W(al,{node:e,$path:d,$variant:t,$selectedNode:r,$expanded:u(d),$focusedPath:a,$onNodeSelect:o,$onToggle:s,$onFocusNode:c,$registerNode:l,$isExpanded:u},d)})})]})})]})},ol=(e,t,n,r)=>(e.forEach((e,i)=>{let a=`${n}.${i}`;e.children&&e.children.length>0&&((e.collapsed===void 0?!t:!e.collapsed)&&r.add(a),ol(e.children??[],t,a,r))}),r),sl=(e,t,n,r,i)=>(e.forEach((e,a)=>{let o=`${t}.${a}`,s=!!e.children&&e.children.length>0;r.push({path:o,hasChildren:s,parentPath:i}),s&&n(o)&&sl(e.children??[],o,n,r,o)}),r),cl=(e,t)=>{let n=t.split(`.`).slice(1).map(Number),r=e,i;for(let e of n)i=r?.[e],r=i?.children;return i},ll=(0,el.forwardRef)(({id:e,sx:t,className:n,data:r,variant:i=`default`,defaultCollapsed:a=!1,selectedNode:o,onNodeSelect:s,expandedNodes:c,onNodeToggle:l,...u},d)=>{let f=c!==void 0,[p,m]=(0,el.useState)(()=>ol(r,a,`root`,new Set)),[h,g]=(0,el.useState)(null),_=(0,el.useRef)(new Map),v=(0,el.useCallback)(e=>{if(f){let t=cl(r,e);return t?!!c?.includes(t.label):!1}return p.has(e)},[f,c,p,r]),y=(0,el.useCallback)((e,t)=>{let n=v(e);f||m(t=>{let r=new Set(t);return n?r.delete(e):r.add(e),r}),l?.(t,!n),n&&h?.startsWith(`${e}.`)&&(g(e),_.current.get(e)?.focus())},[v,f,l,h]),b=(0,el.useCallback)((e,t)=>{t?_.current.set(e,t):_.current.delete(e)},[]),x=(0,el.useCallback)(e=>{g(e),_.current.get(e)?.focus()},[]),S=sl(r,`root`,v,[],null),C=S[0]?.path??null;for(let e=h;e&&e!==`root`;e=e.slice(0,e.lastIndexOf(`.`)))if(S.some(t=>t.path===e)){C=e;break}let w=e=>{u.onFocus?.(e);let t=e.target.getAttribute(`data-tree-path`);t&&g(t)},T=e=>{if(u.onKeyDown?.(e),e.defaultPrevented||S.length===0)return;let t=S.findIndex(e=>e.path===C);if(e.key===`ArrowDown`){e.preventDefault();let n=t<0?0:Math.min(t+1,S.length-1);x(S[n].path)}else if(e.key===`ArrowUp`){e.preventDefault();let n=t<=0?0:t-1;x(S[n].path)}else if(e.key===`ArrowRight`){if(e.preventDefault(),t<0)return;let n=S[t];if(n.hasChildren&&!v(n.path)){let e=cl(r,n.path);e&&y(n.path,e.label)}else t<S.length-1&&x(S[t+1].path)}else if(e.key===`ArrowLeft`){if(e.preventDefault(),t<0)return;let n=S[t];if(n.hasChildren&&v(n.path)){let e=cl(r,n.path);e&&y(n.path,e.label)}else n.parentPath&&x(n.parentPath)}else if(e.key===`Home`)e.preventDefault(),x(S[0].path);else if(e.key===`End`)e.preventDefault(),x(S[S.length-1].path);else if(e.key===`Enter`||e.key===` `){if(e.preventDefault(),t<0)return;let n=cl(r,S[t].path);n&&s?.(n.label)}};return W(Uc,{sx:t,id:e,className:H(`tree-root`,n,V),$variant:i,ref:d,role:`tree`,...u,onKeyDown:T,onFocus:w,children:r.map((e,t)=>{let n=`root.${t}`;return W(al,{node:e,$path:n,$variant:i,$selectedNode:o,$expanded:v(n),$focusedPath:C,$onNodeSelect:s,$onToggle:(e,t)=>y(e,t),$onFocusNode:x,$registerNode:b,$isExpanded:v},n)})})}),ll.displayName=`Tree`})),dl=o((()=>{ul()})),fl=o((()=>{d()})),pl=o((()=>{fl()}));function ml(e,t,n,r){if(r===!1)return e;let i=t?.width??n?.offsetWidth??0,a=t?.height??n?.offsetHeight??0,o=0,s=0,c=window.innerWidth-i,l=window.innerHeight-a;if(r===`parent`&&n?.parentElement){let e=n.parentElement.getBoundingClientRect();o=e.left,s=e.top,c=e.right-i,l=e.bottom-a}return{x:Math.max(o,Math.min(e.x,c)),y:Math.max(s,Math.min(e.y,l))}}var hl,gl,_l,vl,yl=o((()=>{hl=l(d()),Lr(),U(),Ko(),Xi(),gl={x:40,y:40},_l={width:160,height:80},vl=(0,hl.forwardRef)(({id:e,className:t,children:n,title:r,icon:i,color:a=`primary`,defaultPosition:o=gl,position:s,onPositionChange:c,defaultSize:l,size:u,onSizeChange:d,minSize:f=_l,maxSize:p,bounds:m=`viewport`,draggable:h=!0,resizable:g=!1,closable:_=!0,onClose:v,active:y,defaultActive:b=!0,onActivate:x,onDragStart:S,onDragEnd:C,onResizeStart:w,onResizeEnd:T,sx:ee,style:E,onMouseDown:te,onKeyDown:ne,...D},re)=>{let ie=(0,hl.useId)().replace(/:/g,``),O=`window-${e??ie}-title`,k=s!==void 0,[A,ae]=(0,hl.useState)(o),oe=k?s:A,se=u!==void 0,[ce,le]=(0,hl.useState)(l),ue=se?u:ce,de=y!==void 0,[fe,pe]=(0,hl.useState)(b),me=de?y:fe,he=(0,hl.useRef)(null),ge=(0,hl.useRef)(null),_e=(0,hl.useRef)(null),ve=(0,hl.useRef)({onPositionChange:c,onSizeChange:d,onDragEnd:C,onResizeEnd:T});ve.current={onPositionChange:c,onSizeChange:d,onDragEnd:C,onResizeEnd:T},(0,hl.useEffect)(()=>{},[se&&!d]);let ye=(0,hl.useCallback)(e=>{let t=ml(e,ue,he.current,m);k||ae(t),ve.current.onPositionChange?.(t)},[k,m,ue]),j=(0,hl.useCallback)(e=>{se||le(e),ve.current.onSizeChange?.(e)},[se]),M=(0,hl.useCallback)(()=>{me||(de||pe(!0),x?.())},[me,de,x]),be=()=>{let e=he.current;e&&!e.contains(document.activeElement)&&e.focus({preventScroll:!0})},xe=e=>{h&&(e.target.closest(`button, a, [data-no-drag]`)||(e.preventDefault(),M(),be(),e.currentTarget.setPointerCapture(e.pointerId),ge.current={pointerId:e.pointerId,offsetX:e.clientX-oe.x,offsetY:e.clientY-oe.y,rafId:null,latest:oe},S?.(oe)))},N=e=>{let t=ge.current;t&&t.pointerId===e.pointerId&&(t.latest={x:e.clientX-t.offsetX,y:e.clientY-t.offsetY},t.rafId===null&&(t.rafId=requestAnimationFrame(()=>{ge.current&&(ye(ge.current.latest),ge.current.rafId=null)})))},Se=e=>{let t=ge.current;t&&t.pointerId===e.pointerId&&(t.rafId!==null&&(cancelAnimationFrame(t.rafId),ye(t.latest)),ge.current=null,ve.current.onDragEnd?.(ml(t.latest,ue,he.current,m)))},Ce=e=>{if(!g||!he.current)return;e.preventDefault(),e.stopPropagation(),M(),be(),e.currentTarget.setPointerCapture(e.pointerId);let t=he.current.getBoundingClientRect(),n={width:t.width,height:t.height};_e.current={pointerId:e.pointerId,startW:t.width,startH:t.height,startX:e.clientX,startY:e.clientY,rafId:null,latest:n},w?.(n)},we=e=>{let t=_e.current;if(!t||t.pointerId!==e.pointerId)return;let n=Math.max(f.width,t.startW+(e.clientX-t.startX)),r=Math.max(f.height,t.startH+(e.clientY-t.startY));p&&(n=Math.min(p.width,n),r=Math.min(p.height,r)),t.latest={width:n,height:r},t.rafId===null&&(t.rafId=requestAnimationFrame(()=>{_e.current&&(j(_e.current.latest),_e.current.rafId=null)}))},Te=e=>{let t=_e.current;t&&t.pointerId===e.pointerId&&(t.rafId!==null&&(cancelAnimationFrame(t.rafId),j(t.latest)),_e.current=null,ve.current.onResizeEnd?.(t.latest))};(0,hl.useEffect)(()=>()=>{ge.current?.rafId!==null&&ge.current&&cancelAnimationFrame(ge.current.rafId),_e.current?.rafId!==null&&_e.current&&cancelAnimationFrame(_e.current.rafId)},[]);let Ee=e=>{ne?.(e),e.defaultPrevented||e.key===`Escape`&&_&&v&&(e.stopPropagation(),v())};return G(Ro,{ref:e=>{he.current=e,typeof re==`function`?re(e):re&&(re.current=e)},id:e,sx:ee,role:`region`,"aria-labelledby":O,"data-state":me?`active`:`inactive`,tabIndex:-1,$active:me,className:H(`window-root`,t,V),...D,style:{left:oe.x,top:oe.y,...ue&&{width:ue.width,height:ue.height},...E},onMouseDown:e=>{te?.(e),M()},onKeyDown:Ee,children:[G(zo,{$color:a,$active:me,$draggable:h,className:`window-titlebar`,onPointerDown:xe,onPointerMove:N,onPointerUp:Se,onPointerCancel:Se,children:[i&&W(Bo,{className:`window-icon`,children:i}),W(Vo,{id:O,className:`window-title`,children:r}),W(Ho,{className:`window-controls`,children:_&&W(Uo,{type:`button`,onClick:e=>{e.stopPropagation(),v?.()},"aria-label":`Close window`,className:`window-close-button`})})]}),W(Wo,{className:`window-content`,children:n}),g&&W(Go,{className:`window-resize-handle`,onPointerDown:Ce,onPointerMove:we,onPointerUp:Te,onPointerCancel:Te,"aria-hidden":`true`})]})}),vl.displayName=`Window`})),bl=o((()=>{yl()})),xl=o((()=>{d()})),Sl=o((()=>{xl()})),Cl=o((()=>{d()})),wl=o((()=>{Cl()})),Tl=o((()=>{d()})),El=o((()=>{Tl()})),Dl=o((()=>{d()})),Ol=o((()=>{Dl()})),kl=o((()=>{d()})),Al=o((()=>{kl()})),jl=o((()=>{d()})),Ml=o((()=>{jl()})),Nl,Pl,Fl,Il,Ll=o((()=>{Mr(),Yr(),vr(),Ir(),si(),Nl=z.div`
	position: relative;
	display: inline-block;
	box-sizing: border-box;
	${Hr}
	/* One pixel of face between the edge and the rows, as in Windows 95. */
	padding: 2px;
	background-color: ${R};
	color: ${or};
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	min-width: 150px;
`,Pl=z.ul`
	list-style: none;
	margin: 0;
	padding: 0;
`,Fl=z.li`
	height: 0;
	margin: 3px 1px;
	padding: 0;
	border: none;
	border-top: 1px solid ${lr};
	border-bottom: 1px solid ${ur};
`,Il=z.li`
	box-sizing: border-box;
	min-height: 17px;
	padding: 2px 16px;
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	line-height: 13px;
	background-color: transparent;
	color: ${or};
	cursor: default;
	position: relative;

	/* The navy bar is the focus indicator of a menu row. */
	&:focus {
		outline: none;
	}

	&:hover,
	&:active,
	&:focus-visible {
		${ai}
	}

	&[aria-disabled='true'] {
		${ii}
		cursor: default;

		&:hover,
		&:active,
		&:focus-visible {
			background-color: transparent;
			color: ${lr};
		}
	}
`})),Rl,zl,Bl,J,Vl=o((()=>{Rl=l(d()),Lr(),U(),Ll(),Xi(),zl=(0,Rl.forwardRef)(({id:e,sx:t,className:n,children:r,separators:i=!1,onKeyDown:a,...o},s)=>{let c=(0,Rl.useRef)(null),l=()=>c.current?Array.from(c.current.querySelectorAll(`[role="menuitem"]:not([aria-disabled="true"])`)):[],u=e=>{if(a?.(e),e.defaultPrevented)return;let t=l();if(t.length===0)return;let n=t.findIndex(e=>e===document.activeElement);e.key===`ArrowDown`?(e.preventDefault(),t[n<0?0:(n+1)%t.length]?.focus()):e.key===`ArrowUp`?(e.preventDefault(),t[n<0?t.length-1:(n-1+t.length)%t.length]?.focus()):e.key===`Home`||e.key===`End`?(e.preventDefault(),t[e.key===`Home`?0:t.length-1]?.focus()):(e.key===`Enter`||e.key===` `)&&n>=0&&(e.preventDefault(),t[n].click())},d=Rl.Children.toArray(r),f=d.findIndex(e=>Rl.isValidElement(e)&&e.type!==Bl&&!e.props.disabled);return W(Nl,{id:e,sx:t,ref:s,role:`menu`,className:H(`menu-root`,`menu-container`,n,V),...o,onKeyDown:u,children:W(Pl,{ref:c,role:`none`,children:d.map((e,t)=>G(Rl.Fragment,{children:[Rl.isValidElement(e)&&e.type!==Bl?Rl.cloneElement(e,{tabIndex:t===f?0:-1}):e,i&&t!==d.length-1&&W(Fl,{role:`separator`,className:`menu-item-divider`})]},t))})})}),zl.displayName=`Menu`,Bl=(0,Rl.forwardRef)(({className:e,...t},n)=>W(Fl,{ref:n,role:`separator`,className:H(`menu-item-divider`,e),...t})),Bl.displayName=`MenuSeparator`,J=(0,Rl.forwardRef)(({children:e,sx:t,className:n,tabIndex:r=0,disabled:i=!1,onClick:a,onKeyDown:o,...s},c)=>W(Il,{ref:c,role:`menuitem`,tabIndex:i?-1:r,"aria-disabled":i||void 0,"data-disabled":i||void 0,className:H(`menu-item`,n,V),sx:t,onClick:i?e=>{e.preventDefault(),e.stopPropagation()}:a,onKeyDown:i?void 0:o,...s,children:e})),J.displayName=`MenuItem`})),Hl=o((()=>{Vl()})),Ul=o((()=>{d()})),Wl=o((()=>{Ul()})),Gl=o((()=>{d()})),Kl=o((()=>{Gl()})),ql=o((()=>{d()})),Jl=o((()=>{ql()})),Yl,Xl,Zl,Ql,$l,eu,tu,nu,ru,iu,au,ou,su,cu,lu,uu,du=o((()=>{ar(),Mr(),Yr(),vr(),Ir(),Wa(),si(),Yl=I`
	display: inline-flex;
	align-items: center;
	gap: 4px;
	box-sizing: border-box;
	height: 22px;
	margin: 0;
	padding: 0 4px;
	${Ur}
	background: ${R};
	color: ${or};
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	line-height: 1;
	cursor: pointer;
	user-select: none;

	${ri(-4)}

	&:disabled {
		${ii}
		cursor: not-allowed;
	}
`,Xl=I`
	${Gr}
	padding: 1px 3px 0 5px;
`,Zl=z.div`
	position: ${({$position:e})=>e};
	${({$position:e})=>e!==`static`&&I`
			left: 0;
			right: 0;
			bottom: 0;
			z-index: 300;
		`}
	display: flex;
	align-items: center;
	gap: 3px;
	box-sizing: border-box;
	min-height: 28px;
	padding: 2px;
	/* Only the top edge of the taskbar is on screen. */
	border: 0;
	border-top: 1px solid #dfdfdf;
	box-shadow: inset 0 1px 0 ${ur};
	background: ${R};
	color: ${or};
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	user-select: none;
`,Ql=z.button`
	${Yl}
	flex-shrink: 0;
	font-weight: bold;

	&:active:not(:disabled),
	&[aria-expanded='true'] {
		${Xl}
	}
`,$l=z.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 16px;
	height: 16px;
	flex-shrink: 0;
`,eu=z.div`
	position: relative;
	display: inline-flex;
	flex-shrink: 0;
`,tu=z.div`
	position: absolute;
	left: 0;
	bottom: 100%;
	/* Rests on the top edge of the taskbar. */
	margin-bottom: 3px;
	display: flex;
	box-sizing: border-box;
	min-width: 180px;
	padding: 2px;
	${Hr}
	background: ${R};
	color: ${or};
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	z-index: 1;
`,nu=z.div`
	display: flex;
	align-items: center;
	flex-shrink: 0;
	box-sizing: border-box;
	width: 21px;
	padding: 4px 0;
	background: ${dr};
	color: ${sr};
	font-size: ${Fr.LARGE};
	font-weight: bold;
	line-height: 21px;
	white-space: nowrap;
	/* Reads bottom to top, starting at the bottom edge. */
	writing-mode: vertical-rl;
	transform: rotate(180deg);
`,ru=z.ul`
	flex: 1;
	min-width: 0;
	margin: 0;
	padding: 0;
	list-style: none;

	&:focus {
		outline: none;
	}
`,iu=z.li`
	display: flex;
	align-items: center;
	gap: 8px;
	box-sizing: border-box;
	min-height: 36px;
	padding: 2px 24px 2px 6px;
	color: ${or};
	white-space: nowrap;
	cursor: default;

	/* The navy bar is the focus indicator of a menu row. */
	&:focus {
		outline: none;
	}

	&:hover,
	&:focus {
		${ai}
	}

	&[aria-disabled='true'] {
		${ii}
		background-color: transparent;
		cursor: default;
	}
`,au=z.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 32px;
	height: 32px;
	flex-shrink: 0;
`,ou=z.li`
	height: 0;
	margin: 3px 1px;
	border-top: 1px solid ${lr};
	border-bottom: 1px solid ${ur};
`,su=z.button`
	${Yl}
	flex: 0 1 160px;
	min-width: 0;
	text-align: left;

	&:active:not(:disabled) {
		${Xl}
	}

	&[aria-pressed='true'] {
		${Xl}
		background-image: ${Ua};
		font-weight: bold;
	}
`,cu=z.span`
	flex: 1;
	min-width: 0;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
	/* Keeps descenders inside the clipped box. */
	line-height: 1.3;
`,lu=z.div`
	display: flex;
	align-items: center;
	gap: 4px;
	flex-shrink: 0;
	box-sizing: border-box;
	height: 22px;
	margin-left: auto;
	padding: 0 8px;
	${Kr}
	background: ${R};
`,uu=z.time`
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	color: ${or};
	white-space: nowrap;
`})),fu,pu,mu,hu,gu,_u,vu,yu,bu,xu,Su,Cu=o((()=>{fu=l(d()),Lr(),U(),du(),Xi(),pu=(0,fu.forwardRef)(({className:e,children:t,position:n=`fixed`,sx:r,...i},a)=>W(Zl,{ref:a,sx:r,$position:n,className:H(`taskbar-root`,e,V),...i,children:t})),pu.displayName=`Taskbar`,mu=(0,fu.forwardRef)(({className:e,children:t=`Start`,icon:n,sx:r,...i},a)=>G(Ql,{ref:a,type:`button`,sx:r,className:H(`startbutton-root`,e,V),...i,children:[n&&W($l,{className:`startbutton-icon`,"aria-hidden":`true`,children:n}),t]})),mu.displayName=`StartButton`,hu=(0,fu.createContext)(null),gu=(0,fu.forwardRef)(({className:e,children:t,label:n=`Start`,icon:r,banner:i,open:a,defaultOpen:o=!1,onOpenChange:s,sx:c,onKeyDown:l,...u},d)=>{let f=(0,fu.useId)(),p=`${f}-button`,m=`${f}-menu`,[h,g]=(0,fu.useState)(o),_=a??h,v=(0,fu.useRef)(null),y=(0,fu.useRef)(null),b=(0,fu.useRef)(null),x=(0,fu.useRef)(null),S=e=>{a===void 0&&g(e),s?.(e)},C=(0,fu.useRef)(S);C.current=S;let w=()=>Array.from(b.current?.querySelectorAll(`[role="menuitem"]:not([aria-disabled="true"])`)??[]),T=()=>{S(!1),y.current?.focus()};(0,fu.useEffect)(()=>{if(!_)return;let e=x.current;if(x.current=null,e===`menu`)b.current?.focus();else if(e){let t=w();t[e===`first`?0:t.length-1]?.focus()}},[_]),(0,fu.useEffect)(()=>{if(!_)return;let e=e=>{v.current?.contains(e.target)||C.current(!1)};return document.addEventListener(`mousedown`,e),()=>document.removeEventListener(`mousedown`,e)},[_]);let ee=e=>{if(l?.(e),e.defaultPrevented)return;if(!_){e.target===y.current&&(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),x.current=e.key===`ArrowUp`?`last`:`first`,S(!0));return}let t=w(),n=t.indexOf(document.activeElement),r=t.length-1;switch(e.key){case`Escape`:e.preventDefault(),e.stopPropagation(),T();break;case`Tab`:T();break;case`ArrowDown`:e.preventDefault(),t[n>=r?0:n+1]?.focus();break;case`ArrowUp`:e.preventDefault(),t[n<=0?r:n-1]?.focus();break;case`Home`:e.preventDefault(),t[0]?.focus();break;case`End`:e.preventDefault(),t[r]?.focus();break;case`Enter`:case` `:n>=0&&(e.preventDefault(),t[n].click())}};return G(eu,{ref:e=>{v.current=e,typeof d==`function`?d(e):d&&(d.current=e)},sx:c,"data-state":_?`open`:`closed`,className:H(`startmenu-root`,e,V),...u,onKeyDown:ee,children:[W(mu,{ref:y,id:p,icon:r,"aria-haspopup":`menu`,"aria-expanded":_,"aria-controls":_?m:void 0,onClick:e=>{x.current=e.detail===0?`first`:`menu`,S(!_)},children:n}),_&&G(tu,{className:`startmenu-popup`,children:[i&&W(nu,{className:`startmenu-banner`,"aria-hidden":`true`,children:i}),W(ru,{ref:b,id:m,role:`menu`,"aria-labelledby":p,tabIndex:-1,className:`startmenu-list`,children:W(hu.Provider,{value:T,children:t})})]})]})}),gu.displayName=`StartMenu`,_u=(0,fu.forwardRef)(({className:e,children:t,icon:n,disabled:r=!1,sx:i,onClick:a,onMouseEnter:o,...s},c)=>{let l=(0,fu.useContext)(hu);return G(iu,{ref:c,sx:i,role:`menuitem`,tabIndex:-1,"aria-disabled":r||void 0,className:H(`startmenuitem-root`,e,V),...s,onClick:e=>{r||(a?.(e),e.defaultPrevented||l?.())},onMouseEnter:e=>{o?.(e),!e.defaultPrevented&&!r&&e.currentTarget.focus()},children:[W(au,{className:`startmenuitem-icon`,"aria-hidden":`true`,children:n}),t]})}),_u.displayName=`StartMenuItem`,vu=(0,fu.forwardRef)(({className:e,sx:t,...n},r)=>W(ou,{ref:r,sx:t,role:`separator`,className:H(`startmenuseparator-root`,e,V),...n})),vu.displayName=`StartMenuSeparator`,yu=(0,fu.forwardRef)(({className:e,children:t,active:n=!1,icon:r,sx:i,...a},o)=>G(su,{ref:o,type:`button`,sx:i,"aria-pressed":n,className:H(`taskbarbutton-root`,e,V),...a,children:[r&&W($l,{className:`taskbarbutton-icon`,"aria-hidden":`true`,children:r}),W(cu,{className:`taskbarbutton-label`,children:t})]})),yu.displayName=`TaskbarButton`,bu=(0,fu.forwardRef)(({className:e,children:t,sx:n,...r},i)=>W(lu,{ref:i,sx:n,className:H(`taskbartray-root`,e,V),...r,children:t})),bu.displayName=`TaskbarTray`,xu=e=>e.toLocaleTimeString([],{hour:`numeric`,minute:`2-digit`}),Su=(0,fu.forwardRef)(({className:e,date:t,format:n=xu,sx:r,...i},a)=>{let[o,s]=(0,fu.useState)(null),c=t===void 0;(0,fu.useEffect)(()=>{if(!c)return;let e,t=()=>{s(new Date),e=setTimeout(t,6e4-Date.now()%6e4)};return t(),()=>clearTimeout(e)},[c]);let l=t??o,u=l&&!Number.isNaN(l.getTime())?l:null;return W(uu,{ref:a,sx:r,dateTime:u?.toISOString(),className:H(`taskbarclock-root`,e,V),...i,children:u?n(u):`\xA0`})}),Su.displayName=`TaskbarClock`})),wu=o((()=>{Cu()})),Tu,Eu,Du,Ou=o((()=>{Mr(),vr(),Ir(),si(),Tu=z.button`
	display: inline-flex;
	flex-direction: column;
	align-items: center;
	gap: 4px;
	box-sizing: border-box;
	width: 76px;
	margin: 0;
	padding: 2px;
	border: 0;
	border-radius: 0;
	background: transparent;
	color: ${sr};
	font-family: ${B};
	font-size: ${Fr.SMALL};
	line-height: 1.2;
	text-align: center;
	cursor: pointer;
	user-select: none;

	&:focus {
		outline: none;
	}

	/* Windows draws the focus rectangle around the label, not the whole icon,
	   so the shared focusVisible() helper does not fit here. */
	&[aria-pressed='true'] .desktopicon-label,
	&:focus-visible .desktopicon-label {
		outline: 1px dotted currentColor;
		outline-offset: -1px;
	}

	&[aria-pressed='true'] .desktopicon-label {
		${ai}
	}

	&:disabled {
		cursor: not-allowed;
	}

	&:disabled .desktopicon-label {
		${ii}
	}
`,Eu=z.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 32px;
	height: 32px;
	flex-shrink: 0;
`,Du=z.span`
	max-width: 100%;
	padding: 1px 3px;
	overflow-wrap: break-word;
`})),ku,Au,ju=o((()=>{ku=l(d()),Lr(),U(),Ou(),Xi(),Au=(0,ku.forwardRef)(({className:e,children:t,icon:n,label:r,selected:i,defaultSelected:a=!1,onSelectionChange:o,onOpen:s,sx:c,onClick:l,onDoubleClick:u,onKeyDown:d,onBlur:f,...p},m)=>{let[h,g]=(0,ku.useState)(a),_=i??h,v=e=>{e!==_&&(i===void 0&&g(e),o?.(e))};return G(Tu,{ref:m,type:`button`,sx:c,"aria-pressed":_,className:H(`desktopicon-root`,e,V),...p,onClick:e=>{l?.(e),e.defaultPrevented||(e.currentTarget.focus(),v(!0))},onDoubleClick:e=>{u?.(e),e.defaultPrevented||s?.()},onKeyDown:e=>{d?.(e),e.defaultPrevented||e.key!==`Enter`||(e.preventDefault(),s?.())},onBlur:e=>{f?.(e),e.defaultPrevented||v(!1)},children:[W(Eu,{className:`desktopicon-image`,"aria-hidden":`true`,children:n}),W(Du,{className:`desktopicon-label`,children:r??t})]})}),Au.displayName=`DesktopIcon`})),Mu=o((()=>{ju()})),Nu,Pu,Fu,Iu,Lu=o((()=>{Mr(),vr(),Ir(),Wa(),si(),Nu={small:[`22px`,`20px`],medium:[`24px`,`22px`],large:[`40px`,`38px`]},Pu=z.div`
	--toolbar-button-size: ${({$size:e})=>Nu[e][0]};
	--toolbar-button-height: ${({$size:e})=>Nu[e][1]};
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 0;
	box-sizing: border-box;
	padding: 2px;
	background: ${R};
	color: ${or};
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	user-select: none;
`,Fu=z.button`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 4px;
	box-sizing: border-box;
	min-width: var(--toolbar-button-size, 24px);
	height: var(--toolbar-button-height, 22px);
	margin: 0;
	padding: 2px 3px;
	/* Flat until hovered: the edge only swaps in its colours. */
	border: 1px solid transparent;
	border-radius: 0;
	background: transparent;
	color: ${or};
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	line-height: 1;
	cursor: pointer;

	${ri(-3)}

	/* The thin one-line edge of a flat toolbar button. */
	&:hover:not(:disabled),
	&:focus-visible {
		border-color: ${ur} ${lr}
			${lr} ${ur};
	}

	&:active:not(:disabled),
	&[aria-pressed='true'] {
		border-color: ${lr} ${ur}
			${ur} ${lr};
		padding: 3px 2px 1px 4px;
	}

	/* A button that stays down is filled with the white and grey dither. */
	&[aria-pressed='true']:not(:hover):not(:active) {
		background-image: ${Ua};
	}

	&:disabled {
		${ii}
		cursor: not-allowed;
	}
`,Iu=z.div`
	align-self: stretch;
	width: 0;
	margin: 2px 3px;
	border-left: 1px solid ${lr};
	border-right: 1px solid ${ur};
`})),Ru,zu,Bu,Vu,Hu,Uu=o((()=>{Ru=l(d()),Lr(),U(),Lu(),Xi(),zu=`button:not(:disabled)`,Bu=(0,Ru.forwardRef)(({className:e,children:t,size:n=`medium`,sx:r,onKeyDown:i,onFocus:a,...o},s)=>{let c=(0,Ru.useRef)(null),l=()=>Array.from(c.current?.querySelectorAll(zu)??[]),u=e=>{l().forEach(t=>{t.tabIndex=t===e?0:-1})},d=()=>{let e=l();u(e.find(e=>e.tabIndex===0)??e[0])};(0,Ru.useEffect)(d),(0,Ru.useEffect)(()=>{let e=c.current;if(!e||typeof MutationObserver>`u`)return;let t=new MutationObserver(d);return t.observe(e,{subtree:!0,childList:!0,attributeFilter:[`disabled`]}),()=>t.disconnect()},[]);let f=e=>{if(i?.(e),e.defaultPrevented)return;let t=l(),n=t.indexOf(document.activeElement);if(n<0)return;let r=t.length-1,a;switch(e.key){case`ArrowRight`:a=n===r?0:n+1;break;case`ArrowLeft`:a=n===0?r:n-1;break;case`Home`:a=0;break;case`End`:a=r;break;default:return}e.preventDefault(),t[a].focus()};return W(Pu,{ref:e=>{c.current=e,typeof s==`function`?s(e):s&&(s.current=e)},sx:r,role:`toolbar`,$size:n,className:H(`toolbar-root`,e,V),...o,onKeyDown:f,onFocus:e=>{a?.(e),e.target.matches(zu)&&u(e.target)},children:t})}),Bu.displayName=`Toolbar`,Vu=(0,Ru.forwardRef)(({className:e,children:t,active:n,sx:r,...i},a)=>W(Fu,{ref:a,type:`button`,sx:r,"aria-pressed":n,className:H(`toolbarbutton-root`,e,V),...i,children:t})),Vu.displayName=`ToolbarButton`,Hu=(0,Ru.forwardRef)(({className:e,sx:t,...n},r)=>W(Iu,{ref:r,sx:t,role:`separator`,"aria-orientation":`vertical`,className:H(`toolbarseparator-root`,e,V),...n})),Hu.displayName=`ToolbarSeparator`})),Wu=o((()=>{Uu()})),Gu,Ku,qu=o((()=>{Mr(),Yr(),vr(),Ir(),Ko(),Gu=z.div`
	display: flex;
	align-items: stretch;
	gap: 2px;
	box-sizing: border-box;
	padding: 2px 0 0;
	background: ${R};
	color: ${or};
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	${({$sizeGrip:e})=>e&&`
		padding-right: 14px;
		background-image: ${Fo};
		background-repeat: no-repeat;
		background-position: right bottom;
	`}
`,Ku=z.div`
	flex: ${({$grow:e})=>e?`1 1 0`:`0 0 auto`};
	min-width: 0;
	box-sizing: border-box;
	min-height: 18px;
	padding: 1px 3px;
	${Kr}
	line-height: 14px;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
`})),Ju,Yu,Xu,Zu=o((()=>{Ju=l(d()),Lr(),U(),qu(),Xi(),Yu=(0,Ju.forwardRef)(({className:e,children:t,sizeGrip:n=!1,sx:r,"aria-label":i,"aria-labelledby":a,...o},s)=>W(Gu,{ref:s,sx:r,$sizeGrip:n,role:`region`,"aria-label":i??(a?void 0:`Status bar`),"aria-labelledby":a,className:H(`statusbar-root`,e,V),...o,children:t})),Yu.displayName=`StatusBar`,Xu=(0,Ju.forwardRef)(({className:e,children:t,grow:n=!1,sx:r,...i},a)=>W(Ku,{ref:a,sx:r,$grow:n,className:H(`statusbarfield-root`,e,V),...i,children:t})),Xu.displayName=`StatusBarField`})),Qu=o((()=>{Zu()})),Y,X,$u,ed,td,nd,rd,id,ad,od,sd,cd,ld=o((()=>{ar(),Mr(),Yr(),vr(),Ir(),ni(),si(),Y=z.div`
	display: flex;
	flex-direction: column;
	box-sizing: border-box;
	${Wr}
	/* Keeps the content off the inner line of the edge */
	padding: 1px;
	background: ${sr};
	color: ${or};
	font-family: ${B};
	font-size: ${Fr.NORMAL};
	line-height: 1.2;
	overflow: auto;
	${ti}
	cursor: default;
	user-select: none;

	&:focus {
		outline: none;
	}

	/* The focus rectangle belongs to the active item, as in Explorer, so the
	   shared focusVisible() helper is not used on the root. */
	&:focus-visible [data-active] .listview-label {
		outline: 1px dotted currentColor;
		outline-offset: -1px;
	}

	[aria-selected='true'] .listview-label {
		${ai}
	}
`,X=z.div`
	position: sticky;
	top: 0;
	z-index: 1;
	flex-shrink: 0;
`,$u=z.div`
	display: grid;
	align-items: center;
`,ed=I`
	display: flex;
	align-items: center;
	gap: 6px;
	box-sizing: border-box;
	width: 100%;
	height: 18px;
	margin: 0;
	padding: 0 5px;
	${Ur}
	background: ${R};
	color: ${or};
	font: inherit;
	text-align: left;
	white-space: nowrap;
	overflow: hidden;
`,td=z.div`
	${ed}
`,nd=z.button`
	${ed}
	cursor: pointer;

	${ri(-3)}

	&:active {
		${Gr}
		padding: 1px 4px 0 6px;
	}
`,rd=z.div`
	flex: 1;
	min-height: 0;
	box-sizing: border-box;
	padding: 2px;

	${({$view:e})=>e===`icons`&&I`
			display: flex;
			flex-wrap: wrap;
			align-content: flex-start;
			gap: 12px 4px;
			padding: 8px;
		`}

	${({$view:e})=>e===`list`&&I`
			display: flex;
			flex-direction: column;
			flex-wrap: wrap;
			align-content: flex-start;
			gap: 0 16px;
		`}
`,id=z.div`
	display: flex;
	align-items: center;
	gap: 4px;
	box-sizing: border-box;
	min-width: 0;
	padding: 1px;

	${({$view:e})=>e===`icons`&&I`
			flex-direction: column;
			width: 76px;
			text-align: center;
		`}
`,ad=z.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
	width: ${({$large:e})=>e?32:16}px;
	height: ${({$large:e})=>e?32:16}px;
`,od=z.span`
	min-width: 0;
	max-width: 100%;
	padding: 1px 3px;

	${({$wrap:e})=>e?I`
					overflow-wrap: break-word;
				`:I`
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				`}
`,sd=z.div`
	min-width: 0;
	padding: 1px 6px;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
`,cd=z.svg`
	flex-shrink: 0;
`})),ud,dd,fd,pd,md=o((()=>{ud=l(d()),Lr(),U(),ld(),Xi(),dd=[],fd=[],pd=(0,ud.forwardRef)(({className:e,items:t,view:n=`icons`,columns:r=dd,selectionMode:i=`single`,selectedIds:a,defaultSelectedIds:o=fd,onSelectionChange:s,onOpen:c,onSort:l,sortKey:u,sortDirection:d=`ascending`,sx:f,onKeyDown:p,...m},h)=>{let g=(0,ud.useId)(),_=(0,ud.useRef)(null),[v,y]=(0,ud.useState)(o),b=a??v,[x,S]=(0,ud.useState)(b[0]),C=(0,ud.useRef)(b[0]),w=i===`multiple`,T=n===`details`,ee=t.findIndex(e=>e.id===x),E=ee<0?0:ee,te=e=>`${g}-item-${e}`,ne=(0,ud.useRef)(!1);(0,ud.useEffect)(()=>{ne.current?_.current?.querySelector(`[data-active]`)?.scrollIntoView?.({block:`nearest`,inline:`nearest`}):ne.current=!0},[x]);let D=e=>{let n=t.filter(t=>e.includes(t.id)).map(e=>e.id);a===void 0&&y(n),s?.(n)},re=e=>{let n=Math.max(0,t.findIndex(e=>e.id===C.current));return t.slice(Math.min(n,e),Math.max(n,e)+1).map(e=>e.id)},ie=e=>D(b.includes(e)?b.filter(t=>t!==e):[...b,e]),O=(e,n)=>{let r=t[e];r&&(S(r.id),n===`range`?D(re(e)):(C.current=r.id,n===`replace`&&D([r.id])))},k=()=>{let e=Array.from(_.current?.querySelectorAll(`[role="option"]`)??[]),t=e[0]?.offsetTop,n=e.findIndex(e=>e.offsetTop!==t);return n<0?e.length:n},A=e=>{if(p?.(e),e.defaultPrevented||e.target!==e.currentTarget||t.length===0)return;let r=e.ctrlKey||e.metaKey,i=t.length-1,a=n===`icons`,o;switch(e.key){case`ArrowDown`:o=E+(a?k():1);break;case`ArrowUp`:o=E-(a?k():1);break;case`ArrowRight`:a&&(o=E+1);break;case`ArrowLeft`:a&&(o=E-1);break;case`Home`:o=0;break;case`End`:o=i;break;case` `:e.preventDefault(),w&&r?ie(t[E].id):O(E,`replace`);return;case`Enter`:e.preventDefault(),c?.(t[E]);return;case`a`:w&&r&&(e.preventDefault(),D(t.map(e=>e.id)));return}o!==void 0&&(e.preventDefault(),o<0||o>i||(w&&e.shiftKey?O(o,`range`):w&&r?O(o,`keep`):O(o,`replace`)))},ae=(e,n)=>{let r=t[n];w&&e.shiftKey?O(n,`range`):w&&(e.ctrlKey||e.metaKey)?(O(n,`keep`),ie(r.id)):O(n,`replace`)},oe=r.map(({width:e},t)=>typeof e==`number`?`${e}px`:e??(t===0?`minmax(120px, 2fr)`:`minmax(80px, 1fr)`)).join(` `),se=e=>G(Yi.Fragment,{children:[e.icon!==void 0&&W(ad,{$large:n===`icons`,className:`listview-icon`,"aria-hidden":`true`,children:e.icon}),W(od,{$wrap:n===`icons`,className:`listview-label`,children:e.label})]});return G(Y,{ref:h,sx:f,role:T?`grid`:`listbox`,tabIndex:0,"aria-multiselectable":w||void 0,"aria-activedescendant":t.length>0?te(E):void 0,"data-view":n,className:H(`listview-root`,e,V),...m,onKeyDown:A,children:[T&&W(X,{role:`rowgroup`,className:`listview-header`,children:W($u,{role:`row`,style:{gridTemplateColumns:oe},children:r.map(e=>{let t=e.key===u,n=G(Yi.Fragment,{children:[e.label,t&&W(cd,{width:`8`,height:`8`,viewBox:`0 0 8 8`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:W(`path`,{fill:`currentColor`,d:d===`ascending`?`M3 2h2v1H3zM2 3h4v1H2zM1 4h6v1H1zM0 5h8v1H0z`:`M0 2h8v1H0zM1 3h6v1H1zM2 4h4v1H2zM3 5h2v1H3z`})})]});return W(`div`,{role:`columnheader`,"aria-sort":t?d:void 0,children:l&&e.sortable!==!1?W(nd,{type:`button`,className:`listview-header-button`,onClick:()=>l(e.key),children:n}):W(td,{children:n})},e.key)})})}),W(rd,{ref:_,$view:n,role:T?`rowgroup`:`presentation`,className:`listview-body`,onClick:e=>{e.target===e.currentTarget&&b.length>0&&D([])},children:t.map((e,t)=>{let i={id:te(t),"aria-selected":b.includes(e.id),"data-active":t===E?``:void 0,className:`listview-item`,onClick:e=>ae(e,t),onDoubleClick:()=>c?.(e)};return T?W($u,{role:`row`,style:{gridTemplateColumns:oe},...i,children:r.map((t,r)=>r===0?W(id,{role:`gridcell`,$view:n,children:se(e)},t.key):W(sd,{role:`gridcell`,children:e.values?.[t.key]},t.key))},e.id):W(id,{role:`option`,$view:n,...i,children:se(e)},e.id)})})]})}),pd.displayName=`ListView`})),hd=o((()=>{md()})),gd,_d,vd,yd,bd=o((()=>{Mr(),gd=z.div`
	display: flex;
	align-items: flex-start;
	gap: 12px;
	max-width: 420px;
`,_d=z.div`
	flex: none;
	width: 32px;
	height: 32px;

	svg {
		display: block;
	}
`,vd=z.div`
	flex: 1;
	min-width: 0;
	min-height: 32px;
	display: flex;
	align-items: center;
	overflow-wrap: anywhere;
`,yd=z.div`
	display: flex;
	justify-content: center;
	gap: 6px;
	margin-top: 14px;
`})),xd,Sd,Cd,wd,Td,Ed,Dd,Od,kd,Ad,jd=o((()=>{xd=l(d()),vr(),U(),Ta(),rs(),bd(),Xi(),Sd={borderColor:or,boxShadow:`inset 1px 1px 0 #ffffff, inset -1px -1px 0 #000000, inset 2px 2px 0 #dfdfdf, inset -2px -2px 0 #808080`},Cd={ok:[`ok`],okCancel:[`ok`,`cancel`],yesNo:[`yes`,`no`],yesNoCancel:[`yes`,`no`,`cancel`],retryCancel:[`retry`,`cancel`]},wd={ok:`OK`,cancel:`Cancel`,yes:`Yes`,no:`No`,retry:`Retry`},Td=`#0000ff`,Ed=`#ff0000`,Dd=`#ffff00`,Od=(e,t,n)=>e.flatMap((e,r)=>Array.from(e,(e,i)=>e===`#`?`M${t+i*2} ${n+r*2}h2v2h-2z`:``)).join(``),kd={info:G(Yi.Fragment,{children:[W(`circle`,{cx:`16`,cy:`16`,r:`14`,fill:Td,stroke:or,strokeWidth:`2`}),W(`path`,{fill:sr,d:Od([`.##.`,`.##.`,`....`,`###.`,`.##.`,`.##.`,`.##.`,`####`],12,8)})]}),warning:G(Yi.Fragment,{children:[W(`path`,{d:`M16 3L30 29H2z`,fill:Dd,stroke:or,strokeWidth:`2`,strokeLinejoin:`miter`}),W(`path`,{fill:or,d:Od([`##`,`##`,`##`,`##`,`##`,`..`,`##`],14,11)})]}),error:G(Yi.Fragment,{children:[W(`circle`,{cx:`16`,cy:`16`,r:`14`,fill:Ed,stroke:or,strokeWidth:`2`}),W(`path`,{fill:sr,d:Od([`##....##`,`.##..##.`,`..####..`,`...##...`,`..####..`,`.##..##.`,`##....##`],8,9)})]}),question:G(Yi.Fragment,{children:[W(`path`,{d:`M9 22L7 31L17 24z`,fill:sr,stroke:or,strokeWidth:`2`}),W(`circle`,{cx:`16`,cy:`14`,r:`12`,fill:sr,stroke:or,strokeWidth:`2`}),W(`path`,{d:`M10 22L9 28L16 24z`,fill:sr}),W(`path`,{fill:Td,d:Od([`.###.`,`##.##`,`...##`,`..##.`,`.##..`,`.....`,`.##..`],11,7)})]})},Ad=(0,xd.forwardRef)(({className:e,children:t,icon:n,buttons:r=`ok`,onAction:i,onClose:a,defaultButton:o,labels:s,onKeyDown:c,...l},u)=>{let d=(0,xd.useId)(),f=Cd[r],p=o!==void 0&&f.includes(o)?o:f[0],m=f.includes(`cancel`)?`cancel`:void 0,[h,g]=(0,xd.useState)(null);(0,xd.useEffect)(()=>{h?.focus()},[h]);let _=(e,t)=>{e&&i?.(e),a?.(t)};return G(ts,{ref:u,role:`alertdialog`,"aria-describedby":d,className:H(`messagebox-root`,e),onClose:e=>_(m,e),onKeyDown:e=>{c?.(e),e.defaultPrevented||e.key!==`Enter`||e.nativeEvent.isComposing||e.target.closest(`button, a, textarea`)||(e.preventDefault(),_(p,e.nativeEvent))},...l,children:[G(gd,{children:[n!=null&&n!==!1&&W(_d,{className:`messagebox-icon`,"aria-hidden":`true`,children:typeof n==`string`&&Object.prototype.hasOwnProperty.call(kd,n)?W(`svg`,{width:`32`,height:`32`,viewBox:`0 0 32 32`,shapeRendering:`crispEdges`,focusable:`false`,children:kd[n]}):n}),W(vd,{className:`messagebox-message`,children:W(`div`,{id:d,children:t})})]}),W(yd,{className:`messagebox-buttons`,children:f.map(e=>W(Ca,{ref:e===p?g:void 0,type:`button`,variant:`secondary`,"data-default":e===p||void 0,sx:e===p?Sd:void 0,onClick:t=>_(e,t),children:s?.[e]??wd[e]},e))})]})}),Ad.displayName=`MessageBox`})),Md=o((()=>{jd()})),Nd,Pd,Fd,Id,Ld,Rd=o((()=>{Mr(),vr(),Ir(),si(),Nd=z.div`
	display: flex;
	flex-wrap: wrap;
	padding: 0;
	background: ${R};
	color: ${L};
	font-family: ${B};
	font-size: ${Fr.NORMAL};
`,Pd=z.div`
	position: relative;
`,Fd=z.button`
	display: block;
	margin: 0;
	box-sizing: border-box;
	height: 18px;
	padding: 2px 6px;
	border: 0;
	border-radius: 0;
	background: transparent;
	color: inherit;
	font: inherit;
	line-height: 14px;
	cursor: default;
	user-select: none;

	/* The navy bar is the focus indicator of a menu title. */
	&:focus {
		outline: none;
	}

	&[aria-expanded='true'],
	&:focus-visible {
		${ai}
	}

	&:disabled {
		${ii}
	}
`,Id=z.span`
	text-decoration: underline;
`,Ld=z.div`
	position: absolute;
	top: 100%;
	left: 0;
	z-index: 10;

	.menu-item {
		white-space: nowrap;
	}
`})),zd,Bd,Vd,Hd,Ud,Wd,Gd,Kd,qd,Jd=o((()=>{zd=l(d()),Lr(),U(),Hl(),Rd(),Xi(),Bd=(0,zd.createContext)(null),Vd=`[role="menu"] [role="menuitem"]:not([aria-disabled="true"])`,Hd=(e,t)=>{if(!e||!t)return;let n=e.querySelectorAll(Vd);n[t===`first`?0:n.length-1]?.focus()},Ud=e=>zd.Children.toArray(e).flatMap(e=>zd.isValidElement(e)&&e.type===zd.Fragment?Ud(e.props.children):[e]),Wd=e=>e instanceof HTMLElement&&(e.isContentEditable||e.matches(`input, textarea, select, [role="textbox"]`)),Gd=typeof window>`u`?zd.useEffect:zd.useLayoutEffect,Kd=(0,zd.forwardRef)(({children:e,className:t,sx:n,onKeyDown:r,...i},a)=>{let o=(0,zd.useRef)(null),s=Ud(e).filter(e=>zd.isValidElement(e)),[c,l]=(0,zd.useState)(()=>{let e=s.findIndex(e=>e.props.defaultOpen);return e<0?null:e}),[u,d]=(0,zd.useState)(null),f=(0,zd.useRef)(null),p=s.findIndex((e,t)=>e.props.open??c===t),m=s.findIndex(e=>!e.props.disabled),h=u!==null&&s[u]&&!s[u].props.disabled?u:m,g=()=>Array.from(o.current?.querySelectorAll(`[data-menubar-trigger]`)??[]),_=(e,t=null)=>{let n=p<0?null:p;e===n?Hd(o.current,t):(f.current=t,n!==null&&s[n].props.onOpenChange?.(!1),e!==null&&s[e].props.onOpenChange?.(!0),l(e))};(0,zd.useEffect)(()=>{p>=0&&Hd(o.current,f.current),f.current=null},[p]);let v=e=>{if(r?.(e),e.defaultPrevented)return;let t=e.target,n=g().filter(e=>!e.disabled),i=n.findIndex(e=>e.parentElement?.contains(t));if(i<0)return;let a=n[i],s=t===a,c=e=>Number(e.dataset.index),l=e=>{let t=n[(e+n.length)%n.length];t.focus(),p>=0&&_(c(t),s?null:`first`)};switch(e.key){case`ArrowRight`:e.preventDefault(),l(i+1);break;case`ArrowLeft`:e.preventDefault(),l(i-1);break;case`Home`:case`End`:e.preventDefault(),s?l(e.key===`Home`?0:n.length-1):Hd(o.current,e.key===`Home`?`first`:`last`);break;case`ArrowDown`:case`Enter`:case` `:s&&(e.preventDefault(),_(c(a),`first`));break;case`ArrowUp`:s&&(e.preventDefault(),_(c(a),`last`));break;case`Escape`:p>=0&&(e.preventDefault(),e.stopPropagation(),a.focus(),_(null));break;case`Tab`:p>=0&&a.focus(),_(null)}},y=(0,zd.useRef)({mouseDown:e=>{},keyDown:e=>{}});return y.current={mouseDown:e=>{p>=0&&!o.current?.contains(e.target)&&_(null)},keyDown:e=>{if(!e.altKey||e.ctrlKey||e.metaKey||e.getModifierState(`AltGraph`)||Wd(e.target))return;let t=s.findIndex(({props:t})=>{if(!t.mnemonic||t.disabled)return!1;let n=t.mnemonic.toLowerCase();return e.key.toLowerCase()===n||e.code===`Key${n.toUpperCase()}`});t<0||(e.preventDefault(),g().find(e=>Number(e.dataset.index)===t)?.focus(),_(t,`first`))}},(0,zd.useEffect)(()=>{let e=e=>y.current.mouseDown(e),t=e=>y.current.keyDown(e);return document.addEventListener(`mousedown`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`mousedown`,e),document.removeEventListener(`keydown`,t)}},[]),W(Nd,{ref:e=>{o.current=e,typeof a==`function`?a(e):a&&(a.current=e)},role:`menubar`,sx:n,className:H(`menubar-root`,t,V),...i,onKeyDown:v,children:s.map((e,t)=>W(Bd.Provider,{value:{index:t,open:t===p,tabbable:t===h,openIndex:p,setOpen:_,setActive:d},children:e},e.key??t))})}),Kd.displayName=`Menubar`,qd=(0,zd.forwardRef)(({label:e,mnemonic:t,disabled:n=!1,open:r,defaultOpen:i,onOpenChange:a,children:o,className:s,sx:c,...l},u)=>{let d=(0,zd.useContext)(Bd),f=(0,zd.useId)(),p=(0,zd.useRef)(null);if(!d)throw Error(`MenubarMenu must be rendered inside a Menubar`);let{index:m,open:h,tabbable:g,openIndex:_,setOpen:v,setActive:y}=d,b=(0,zd.useRef)(null);Gd(()=>{if(!h)return;let e=()=>{let e=p.current?.getBoundingClientRect(),t=b.current;if(!e||!t)return;t.style.position=`fixed`,t.style.top=`0px`,t.style.left=`0px`;let n=t.getBoundingClientRect();t.style.top=`${e.bottom-n.top}px`,t.style.left=`${e.left-n.left}px`};return e(),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[h]);let x=typeof e==`string`&&t?e.toLowerCase().indexOf(t.toLowerCase()):-1;return G(Pd,{ref:u,role:`none`,sx:c,className:H(`menubarmenu-root`,s,V),...l,children:[W(Fd,{ref:p,id:f,type:`button`,role:`menuitem`,"aria-haspopup":`menu`,"aria-expanded":h,"aria-keyshortcuts":t?`Alt+${t.toUpperCase()}`:void 0,"data-menubar-trigger":``,"data-index":m,disabled:n,tabIndex:g?0:-1,className:`menubarmenu-trigger`,onClick:()=>{p.current?.focus(),v(h?null:m)},onFocus:()=>y(m),onMouseEnter:()=>{_<0||h||(p.current?.focus(),v(m))},children:typeof e==`string`&&x>=0?G(Yi.Fragment,{children:[e.slice(0,x),W(Id,{children:e[x]}),e.slice(x+1)]}):e}),h&&W(Ld,{ref:b,className:`menubarmenu-dropdown`,children:W(zl,{separators:!1,"aria-labelledby":f,onClick:e=>{if(e.defaultPrevented)return;let t=e.target.closest(`[role="menuitem"]`);t&&e.currentTarget.contains(t)&&(p.current?.focus(),v(null))},children:o})})]})}),qd.displayName=`MenubarMenu`})),Yd=o((()=>{Jd()})),Xd,Zd=o((()=>{Mr(),Hl(),Xd=z(zl)`
	position: fixed;
	z-index: 1100;
	outline: none;

	.menu-item {
		white-space: nowrap;
	}
`})),Qd,$d,ef,tf=o((()=>{Qd=l(d()),Lr(),U(),ra(),Zd(),Xi(),$d=`[role="menuitem"]:not([aria-disabled="true"])`,ef=(0,Qd.forwardRef)(({menu:e,children:t,open:n,defaultOpen:r=!1,onOpenChange:i,disabled:a=!1,menuLabel:o=`Context menu`,className:s,sx:c,onContextMenu:l,onKeyDown:u,...d},f)=>{let p=(0,Qd.useRef)(null),m=n!==void 0,[h,g]=(0,Qd.useState)(r),_=m?n:h,[v,y]=(0,Qd.useState)(null),b=(0,Qd.useRef)(!1),[x,S]=(0,Qd.useState)(null),C=e=>{e!==_&&(e||y(null),m||g(e),i?.(e))},w=(e,t,n)=>{b.current=n,y({x:e,y:t}),C(!0)},T=(0,Qd.useCallback)(e=>{if(S(e),!e)return;let t=p.current?.getBoundingClientRect(),n=v?.x??t?.left??0,r=v?.y??t?.bottom??0,{width:i,height:a}=e.getBoundingClientRect();n+i>window.innerWidth&&(n-=i),r+a>window.innerHeight&&(r-=a),n=Math.max(0,Math.min(n,window.innerWidth-i)),r=Math.max(0,Math.min(r,window.innerHeight-a)),e.style.left=`${n}px`,e.style.top=`${r}px`},[v]);(0,Qd.useEffect)(()=>{if(!x)return;let e=document.activeElement;return((b.current?x.querySelector($d):null)??x).focus(),()=>e?.focus?.()},[x]);let ee=(0,Qd.useRef)(()=>C(!1));ee.current=()=>C(!1),(0,Qd.useEffect)(()=>{if(!_||!x)return;let e=()=>ee.current(),t=t=>{t.key===`Escape`?(t.stopPropagation(),e()):t.key===`Tab`&&e()},n=t=>{x.contains(t.target)||e()};return document.addEventListener(`keydown`,t,!0),document.addEventListener(`mousedown`,n,!0),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),window.addEventListener(`blur`,e),()=>{document.removeEventListener(`keydown`,t,!0),document.removeEventListener(`mousedown`,n,!0),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e),window.removeEventListener(`blur`,e)}},[_,x]);let E=e=>!!x?.contains(e),te=e=>{l?.(e),e.defaultPrevented||a||(e.preventDefault(),E(e.target)||_&&e.button!==2||w(e.clientX,e.clientY,!1))},ne=e=>{if(u?.(e),!(e.defaultPrevented||a||E(e.target))&&(e.key===`ContextMenu`||e.key===`F10`&&e.shiftKey)){e.preventDefault();let t=e.target.getBoundingClientRect();w(t.left,t.bottom,!0)}},D=Qd.isValidElement(e)&&e.type===Qd.Fragment?e.props.children:e;return G(`div`,{ref:e=>{p.current=e,typeof f==`function`?f(e):f&&(f.current=e)},sx:c,className:H(`contextmenu-root`,s,V),...d,onContextMenu:te,onKeyDown:ne,children:[t,_&&W(na,{children:W(Xd,{ref:T,tabIndex:-1,"aria-label":o,className:`contextmenu-menu`,onClick:e=>{if(e.defaultPrevented)return;let t=e.target.closest(`[role="menuitem"]`);t&&e.currentTarget.contains(t)&&C(!1)},children:D})})]})}),ef.displayName=`ContextMenu`})),nf=o((()=>{tf()})),rf,af,of,sf,cf,lf,uf,df=o((()=>{Mr(),Yr(),vr(),Ir(),si(),Ei(),rf=z.div`
	display: inline-flex;
	flex-direction: column;
	width: 120px;
	font-family: ${B};
`,af=z.label`
	${Ci}

	${e=>e.$disabled&&ii}
`,of=z.div`
	${Wr}
	display: flex;
	align-items: stretch;
	box-sizing: border-box;
	width: 100%;
	height: ${e=>ui[e.$size].height}px;
	padding: 1px;
	background: ${e=>e.$disabled||e.$readOnly?R:cr};
	font-size: ${e=>ui[e.$size].fontSize};
`,sf=z.input`
	flex: 1;
	min-width: 0;
	margin: 0;
	/* 3px here plus the 1px inside the edge matches the 4px of other fields. */
	padding: 0 3px;
	border: 0;
	border-radius: 0;
	background: transparent;
	color: ${L};
	font-family: ${B};
	font-size: inherit;
	/* A Windows text field shows focus with its caret alone. */
	outline: none;

	&:disabled {
		${ii}
		cursor: not-allowed;
	}
`,cf=z.div`
	display: flex;
	flex-direction: column;
	flex: none;
	width: 16px;

	& > :first-of-type {
		flex: none;
		height: ${e=>Math.ceil((ui[e.$size].height-4)/2)}px;
	}
`,lf=z.button`
	${Ur}
	box-sizing: border-box;
	flex: 1;
	min-height: 0;
	margin: 0;
	padding: 0;
	display: flex;
	align-items: center;
	justify-content: center;
	background: ${R};
	color: ${L};
	cursor: pointer;
	touch-action: none;

	svg {
		display: block;
		fill: currentColor;
	}

	&:active:not(:disabled) {
		${Gr}

		svg {
			transform: translate(1px, 1px);
		}
	}

	&:disabled {
		color: ${lr};
		cursor: not-allowed;

		svg {
			filter: drop-shadow(1px 1px 0 ${cr});
		}
	}
`,uf=z.div`
	${e=>e.$error?Ti:wi}
`})),ff,pf,mf,hf,gf,_f,vf,yf=o((()=>{ff=l(d()),Lr(),U(),df(),Xi(),pf=400,mf=60,hf=/^-?\d*\.?\d*$/,gf=e=>{let[t,n]=e.toExponential().split(`e`),r=t.indexOf(`.`),i=r<0?0:t.length-r-1;return Math.min(100,Math.max(0,i-Number(n)))},_f=({down:e,small:t})=>{let n=t?5:7,r=t?3:4;return W(`svg`,{width:n,height:r,viewBox:`0 0 ${n} ${r}`,shapeRendering:`crispEdges`,"aria-hidden":`true`,focusable:`false`,children:W(`path`,{d:t?`M2 0h1v1h1v1h1v1H0V2h1V1h1z`:`M3 0h1v1h1v1h1v1h1v1H0V3h1V2h1V1h1z`,transform:e?`rotate(180 ${n/2} ${r/2})`:void 0})})},vf=(0,ff.forwardRef)(({id:e,className:t,sx:n,value:r,defaultValue:i=null,onChange:a,min:o,max:s,step:c=1,label:l,size:u=`medium`,disabled:d=!1,readOnly:f=!1,helperText:p,error:m=!1,"aria-describedby":h,incrementLabel:g=`Increase`,decrementLabel:_=`Decrease`,onKeyDown:v,onBlur:y,...b},x)=>{let S=(0,ff.useId)(),C=e??S,w=p===void 0?void 0:`${C}-helper`,T=(0,ff.useRef)(null),ee=r!==void 0,[E,te]=(0,ff.useState)(i),ne=ee?r:E,[D,re]=(0,ff.useState)(null),ie=D&&(D.value===ne||D.before===ne)?D.text:null,O=()=>re(null),k=ie!==null&&ie.trim()!==``&&!(hf.test(ie.trim())&&Number.isFinite(Number(ie.trim()))),A=(0,ff.useRef)(ne);A.current=ne;let ae=(0,ff.useRef)(void 0),oe=()=>clearTimeout(ae.current);(0,ff.useEffect)(()=>oe,[]);let se=e=>Math.min(s??1/0,Math.max(o??-1/0,e)),ce=e=>{e!==A.current&&(ee||(te(e),A.current=e),a?.(e))},le=!d&&!f,ue=(0,ff.useRef)(le);ue.current=le,(0,ff.useEffect)(()=>{le||oe()},[le]);let de=e=>{let t=A.current??0,n=Math.max(gf(c),gf(t));O(),ce(se(Number((t+e).toFixed(n))))},fe=(0,ff.useRef)(de);fe.current=de;let pe=e=>{oe(),de(e);let t=()=>{ue.current&&(fe.current(e),ae.current=setTimeout(t,mf))};ae.current=setTimeout(t,pf)},me=e=>{let t=e.target.value,n=t.trim(),r=A.current;n===``?r=null:hf.test(n)&&Number.isFinite(Number(n))&&(r=Number(n)),re({text:t,before:A.current,value:r}),ce(r)},he=e=>{if(v?.(e),e.defaultPrevented||!le)return;let t={ArrowUp:c,ArrowDown:-c,PageUp:c*10,PageDown:-c*10};e.key in t?(e.preventDefault(),de(t[e.key])):e.key===`Enter`?(A.current!==null&&ce(se(A.current)),O()):e.key===`Home`&&o!==void 0?(e.preventDefault(),O(),ce(o)):e.key===`End`&&s!==void 0&&(e.preventDefault(),O(),ce(s))},ge=e=>{y?.(e),e.defaultPrevented||(A.current!==null&&ce(se(A.current)),O())},_e=(e,t)=>W(lf,{type:`button`,tabIndex:-1,"aria-label":t,disabled:d,className:`numberinput-spin-button`,onMouseDown:e=>e.preventDefault(),onPointerDown:t=>{t.button===0&&le&&(T.current?.focus(),pe(e))},onPointerUp:oe,onPointerLeave:oe,onPointerCancel:oe,onClick:t=>{t.detail===0&&le&&de(e)},children:W(_f,{down:e<0,small:u!==`large`})});return G(rf,{sx:n,className:H(`numberinput-root`,t,V),children:[l!==void 0&&W(af,{htmlFor:C,$disabled:d,className:`numberinput-label`,children:l}),G(of,{$size:u,$disabled:d,$readOnly:f,children:[W(sf,{ref:e=>{T.current=e,typeof x==`function`?x(e):x&&(x.current=e)},id:C,type:`text`,inputMode:`decimal`,autoComplete:`off`,role:`spinbutton`,"aria-valuenow":ne??void 0,"aria-invalid":m||k||void 0,"aria-describedby":H(h,w)||void 0,"aria-valuemin":o,"aria-valuemax":s,disabled:d,readOnly:f,className:`numberinput-input`,...b,value:ie??(ne===null?``:String(ne)),onChange:me,onKeyDown:he,onBlur:ge}),G(cf,{$size:u,children:[_e(c,g),_e(-c,_)]})]}),(p!==void 0||m)&&W(uf,{id:w,"aria-hidden":p===void 0||void 0,$error:m,className:`numberinput-helper`,children:p??`\xA0`})]})}),vf.displayName=`NumberInput`})),bf=o((()=>{yf()})),xf,Sf,Cf,wf,Tf,Ef=o((()=>{ar(),Mr(),Yr(),vr(),Ir(),ni(),si(),Ei(),xf={small:Fr.SMALL,medium:Fr.NORMAL,large:Fr.MEDIUM},Sf=z.div`
	display: inline-flex;
	flex-direction: column;
	font-family: ${B};
`,Cf=z.label`
	${Ci}

	${e=>e.$disabled&&ii}

	${e=>e.$required&&I`
			&::after {
				content: ' *';
			}
		`}
`,wf=z.textarea`
	${Wr}
	box-sizing: border-box;
	min-width: 200px;
	min-height: 40px;
	margin: 0;
	padding: 3px 4px;
	background: ${cr};
	color: ${L};
	font-family: ${B};
	font-size: ${e=>xf[e.$size]};
	line-height: 1.3;
	resize: ${e=>e.$resize};
	overflow: auto;
	/* A Windows text field shows focus with its caret alone. */
	outline: none;

	${ti}

	&::placeholder {
		color: ${lr};
		opacity: 1;
	}

	&:read-only {
		background-color: ${R};
	}

	&:disabled {
		background-color: ${R};
		${ii}
		cursor: not-allowed;
	}
`,Tf=z.div`
	${e=>e.$error?Ti:wi}
`})),Df,Of,kf=o((()=>{Df=l(d()),Lr(),U(),Ef(),Xi(),Of=(0,Df.forwardRef)(({id:e,className:t,label:n,helperText:r,error:i=!1,rows:a=4,resize:o=`vertical`,size:s=`medium`,sx:c,"aria-describedby":l,...u},d)=>{let f=(0,Df.useId)(),p=e??f,m=r===void 0?void 0:`${p}-helper`;return G(Sf,{sx:c,className:H(`textarea-root`,t,V),children:[n!==void 0&&W(Cf,{htmlFor:p,$required:!!u.required,$disabled:!!u.disabled,className:`textarea-label`,children:n}),W(wf,{ref:d,id:p,rows:a,$size:s,$resize:o,$error:i,"aria-invalid":i||void 0,"aria-describedby":H(l,m)||void 0,className:`textarea-input`,...u}),(r!==void 0||i)&&W(Tf,{id:m,"aria-hidden":r===void 0||void 0,$error:i,className:`textarea-helper`,children:r??`\xA0`})]})}),Of.displayName=`TextArea`})),Af=o((()=>{kf()})),jf,Mf,Nf=o((()=>{Mr(),Yr(),vr(),Ir(),si(),jf=z.fieldset`
	${Jr}
	margin: 0;
	padding: 8px 10px 10px;
	min-width: 0;
	font-family: ${B};
	font-size: ${Fr.SMALL};
	color: ${L};

	&:disabled > legend {
		${ii}
	}
`,Mf=z.legend`
	padding: 0 3px;
	font-family: ${B};
	font-size: ${Fr.SMALL};
	line-height: 1.2;
`})),Pf,Ff,If=o((()=>{Pf=l(d()),Lr(),U(),Nf(),Xi(),Ff=(0,Pf.forwardRef)(({label:e,disabled:t=!1,className:n,sx:r,children:i,...a},o)=>G(jf,{ref:o,disabled:t,sx:r,className:H(`groupbox-root`,n,V),...a,children:[e!==void 0&&W(Mf,{className:`groupbox-legend`,children:e}),i]})),Ff.displayName=`GroupBox`})),Lf=o((()=>{If()})),Rf,zf,Bf,Vf,Hf,Z,Uf,Wf=o((()=>{Mr(),Yr(),vr(),Ir(),si(),Rf=z.div`
	display: inline-block;
	padding: 8px;
	background: ${R};
	color: ${L};
	font-family: ${B};
	font-size: ${Fr.SMALL};
`,zf=z.div`
	display: flex;
	align-items: flex-start;
	gap: 6px;
	margin-bottom: 6px;

	.select-root {
		flex: 1;
		min-width: 0;
	}

	.select-input {
		box-sizing: border-box;
		width: 100%;
		min-width: 0;
	}

	.numberinput-root {
		flex: none;
		width: 64px;
	}
`,Bf=z.div`
	${Wr}
	padding: 1px;
	background: ${cr};
`,Vf=z.table`
	border-collapse: collapse;
	border-spacing: 0;
	width: 100%;
	font: inherit;
`,Hf=z.td`
	height: 20px;
	padding: 0;
`,Z=z.th`
	height: 18px;
	padding: 0;
	text-align: center;
	background: ${R};
	color: ${L};
	font-weight: normal;
`,Uf=z.button`
	display: block;
	width: 100%;
	min-width: 26px;
	height: 20px;
	margin: 0;
	padding: 0;
	border: 0;
	border-radius: 0;
	background: transparent;
	color: ${L};
	font: inherit;
	cursor: default;

	${ri(-1)}

	&:disabled {
		color: ${lr};
	}

	${e=>e.$selected&&ai}
`})),Gf,Kf,qf,Jf,Yf,Xf,Zf,Qf,$f,ep,tp=o((()=>{Gf=l(d()),Lr(),U(),bf(),Rs(),Wf(),Xi(),Kf=(e,t,n)=>{let r=new Date(0);return r.setFullYear(e,t,n),r.setHours(0,0,0,0),r},qf=e=>Kf(e.getFullYear(),e.getMonth(),e.getDate()),Jf=(e,t)=>Kf(e.getFullYear(),e.getMonth(),e.getDate()+t),Yf=(e,t)=>Kf(e,t+1,0).getDate(),Xf=(e,t,n)=>{let r=Kf(t,n,1),i=Yf(r.getFullYear(),r.getMonth());return Kf(r.getFullYear(),r.getMonth(),Math.min(e.getDate(),i))},Zf=Array.from({length:12},(e,t)=>t),Qf=Array.from({length:7},(e,t)=>t),$f=Array.from({length:6},(e,t)=>t),ep=(0,Gf.forwardRef)(({value:e,defaultValue:t=null,onChange:n,min:r,max:i,weekStartsOn:a=0,locale:o=`en-US`,disabled:s=!1,monthLabel:c=`Month`,yearLabel:l=`Year`,nextYearLabel:u=`Next year`,previousYearLabel:d=`Previous year`,today:f,className:p,sx:m,onKeyDown:h,...g},_)=>{let v=r?qf(r).getTime():-1/0,y=i?qf(i).getTime():1/0,b=e=>e.getTime()<v?new Date(v):e.getTime()>y?new Date(y):e,x=e!==void 0,[S,C]=(0,Gf.useState)(t),w=x?e:S,T=w?qf(w).getTime():null,[ee]=(0,Gf.useState)(()=>qf(new Date)),E=f?qf(f):ee,[te,ne]=(0,Gf.useState)(()=>T===null?E:new Date(T)),D=b(te),[re,ie]=(0,Gf.useState)(T);T!==re&&(ie(T),T!==null&&ne(new Date(T)));let O=D.getFullYear(),k=D.getMonth(),A=(0,Gf.useMemo)(()=>{let e=new Intl.DateTimeFormat(o,{month:`long`}),t=new Intl.DateTimeFormat(o,{weekday:`narrow`}),n=new Intl.DateTimeFormat(o,{weekday:`long`}),r=e=>Kf(2021,0,3+e);return{months:Zf.map(t=>e.format(Kf(2021,t,1))),weekdays:Qf.map(e=>({narrow:t.format(r(e)),long:n.format(r(e))})),day:new Intl.DateTimeFormat(o,{dateStyle:`full`}),title:new Intl.DateTimeFormat(o,{month:`long`,year:`numeric`})}},[o]),ae=(0,Gf.useRef)(null),oe=(0,Gf.useRef)(!1);(0,Gf.useEffect)(()=>{oe.current&&(oe.current=!1,ae.current?.querySelector(`button[tabindex="0"]`)?.focus())},[D]);let se=e=>{ne(e),e.getTime()!==T&&(x||C(e),n?.(new Date(e)))},ce=e=>{let t=b(e);t.getTime()!==D.getTime()&&(oe.current=!0,ne(t))},le=e=>{if(h?.(e),e.defaultPrevented||!ae.current?.contains(e.target))return;let t=(D.getDay()-a+7)%7,n=e.shiftKey?12:1,r={ArrowLeft:()=>Jf(D,-1),ArrowRight:()=>Jf(D,1),ArrowUp:()=>Jf(D,-7),ArrowDown:()=>Jf(D,7),Home:()=>Jf(D,-t),End:()=>Jf(D,6-t),PageUp:()=>Xf(D,O,k-n),PageDown:()=>Xf(D,O,k+n)};e.key in r&&(e.preventDefault(),ce(r[e.key]()))},ue=r?r.getFullYear():1,de=i?i.getFullYear():9999,fe=e=>Kf(O,e+1,0).getTime()>=v&&Kf(O,e,1).getTime()<=y,pe=(Kf(O,k,1).getDay()-a+7)%7,me=Yf(O,k);return G(Rf,{ref:_,role:`group`,sx:m,className:H(`datepicker-root`,p,V),...g,onKeyDown:le,children:[G(zf,{className:`datepicker-header`,children:[W(Is,{variant:`classic`,size:`small`,"aria-label":c,clearable:!1,disabled:s,value:String(k),onChange:e=>ne(b(Xf(D,O,Number(e.target.value)))),children:A.months.map((e,t)=>W(`option`,{value:t,disabled:!fe(t),children:e},t))}),W(vf,{size:`small`,"aria-label":l,incrementLabel:u,decrementLabel:d,disabled:s,min:ue,max:de,value:O,onChange:e=>{e!==null&&Number.isInteger(e)&&(e<ue||e>de||ne(b(Xf(D,e,k))))}})]}),W(Bf,{className:`datepicker-calendar`,children:G(Vf,{ref:ae,role:`grid`,"aria-label":A.title.format(D),"aria-disabled":s||void 0,children:[W(`thead`,{children:W(`tr`,{children:Qf.map(e=>{let t=A.weekdays[(e+a)%7];return W(Z,{scope:`col`,"aria-label":t.long,children:t.narrow},e)})})}),W(`tbody`,{children:$f.map(e=>W(`tr`,{children:Qf.map(t=>{let n=e*7+t-pe+1;if(n<1||n>me)return W(Hf,{},t);let r=Kf(O,k,n),i=r.getTime(),a=i===T;return W(Hf,{role:`gridcell`,"aria-selected":a,children:W(Uf,{type:`button`,$selected:a,tabIndex:i===D.getTime()?0:-1,"aria-label":A.day.format(r),"aria-current":i===E.getTime()?`date`:void 0,disabled:s||i<v||i>y,onClick:()=>se(r),children:n})},t)})},e))})]})})]})}),ep.displayName=`DatePicker`})),np=o((()=>{tp()})),rp=o((()=>{ar(),vr(),Mr(),Nr(),Ir(),Qi(),$i(),aa(),sa(),la(),da(),pa(),Ta(),Da(),ka(),ja(),$a(),to(),ro(),ao(),so(),_o(),yo(),Oo(),Ao(),rs(),as(),ss(),ls(),ds(),Cs(),Ts(),Rs(),Bs(),Hs(),sc(),lc(),dc(),pc(),hc(),_c(),yc(),jc(),Nc(),Fc(),dl(),pl(),bl(),Sl(),wl(),El(),Ol(),Al(),Ml(),Hl(),Wl(),Kl(),Jl(),wu(),Mu(),Wu(),Qu(),hd(),Md(),Yd(),nf(),bf(),Af(),Lf(),np()})),Q,ip,ap,op,sp,cp,lp,up,dp,fp,pp,mp,hp,gp,_p,vp,yp,bp,xp,Sp=o((()=>{Q=l(N()),ip=({size:e=32,children:t})=>(0,Q.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 16 16`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:t}),ap=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000`,d:`M1 1h14v10H1zM2 12h12v3H2z`}),(0,Q.jsx)(`path`,{fill:`#c0c0c0`,d:`M2 2h12v8H2zM3 13h10v1H3z`}),(0,Q.jsx)(`path`,{fill:`#fff`,d:`M2 2h12v1H2zM2 2h1v8H2z`}),(0,Q.jsx)(`path`,{fill:`#000`,d:`M3 3h10v6H3z`}),(0,Q.jsx)(`path`,{fill:`#00a8a8`,d:`M4 4h8v4H4z`}),(0,Q.jsx)(`path`,{fill:`#fff`,d:`M5 5h3v1H5z`}),(0,Q.jsx)(`path`,{fill:`#808080`,d:`M5 11h6v1H5z`}),(0,Q.jsx)(`path`,{fill:`#00aa00`,d:`M11 13h1v1h-1z`})]}),op=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000`,d:`M1 2h6v2H1zM1 3h14v11H1z`}),(0,Q.jsx)(`path`,{fill:`#ffe680`,d:`M2 3h4v1H2zM2 4h12v1H2z`}),(0,Q.jsx)(`path`,{fill:`#e8b800`,d:`M2 5h12v8H2z`}),(0,Q.jsx)(`path`,{fill:`#a07800`,d:`M2 12h12v1H2zM13 5h1v8h-1z`})]}),sp=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000`,d:`M3 1h10v14H3z`}),(0,Q.jsx)(`path`,{fill:`#fff`,d:`M4 2h8v12H4z`}),(0,Q.jsx)(`path`,{fill:`#000080`,d:`M5 4h6v1H5zM5 6h6v1H5zM5 8h6v1H5z`}),(0,Q.jsx)(`path`,{fill:`#808080`,d:`M5 10h4v1H5z`})]}),cp=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000`,d:`M3 1h10v14H3z`}),(0,Q.jsx)(`path`,{fill:`#fff`,d:`M4 2h8v12H4z`}),(0,Q.jsx)(`path`,{fill:`#00a8a8`,d:`M4 2h8v2H4z`}),(0,Q.jsx)(`path`,{fill:`#000`,d:`M5 1h1v2H5zM8 1h1v2H8zM11 1h1v2h-1z`}),(0,Q.jsx)(`path`,{fill:`#808080`,d:`M5 6h6v1H5zM5 8h6v1H5zM5 10h6v1H5zM5 12h3v1H5z`})]}),lp=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000`,d:`M2 1h12v14H2z`}),(0,Q.jsx)(`path`,{fill:`#c0c0c0`,d:`M3 2h10v12H3z`}),(0,Q.jsx)(`path`,{fill:`#fff`,d:`M3 2h10v1H3zM3 2h1v12H3z`}),(0,Q.jsx)(`path`,{fill:`#003c00`,d:`M4 3h8v3H4z`}),(0,Q.jsx)(`path`,{fill:`#55ff55`,d:`M9 4h2v1H9z`}),(0,Q.jsx)(`path`,{fill:`#000080`,d:`M4 7h2v2H4zM7 7h2v2H7zM4 10h2v1H4zM7 10h2v1H7zM4 12h2v1H4zM7 12h2v1H7z`}),(0,Q.jsx)(`path`,{fill:`#aa0000`,d:`M10 7h2v2h-2zM10 10h2v3h-2z`})]}),up=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000`,d:`M1 2h14v12H1z`}),(0,Q.jsx)(`path`,{fill:`#c0c0c0`,d:`M2 3h12v10H2z`}),(0,Q.jsx)(`path`,{fill:`#808080`,d:`M4 4h1v8H4zM8 4h1v8H8zM12 4h1v8h-1z`}),(0,Q.jsx)(`path`,{fill:`#000080`,d:`M3 6h3v2H3z`}),(0,Q.jsx)(`path`,{fill:`#aa0000`,d:`M7 9h3v2H7z`}),(0,Q.jsx)(`path`,{fill:`#00aa00`,d:`M11 5h3v2h-3z`})]}),dp=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000`,d:`M1 2h14v12H1z`}),(0,Q.jsx)(`path`,{fill:`#fff`,d:`M2 5h12v8H2z`}),(0,Q.jsx)(`path`,{fill:`#000080`,d:`M2 3h12v2H2z`}),(0,Q.jsx)(`path`,{fill:`#c0c0c0`,d:`M12 3h1v1h-1z`}),(0,Q.jsx)(`path`,{fill:`#000`,d:`M4 7h1v1H4zM5 8h1v1H5zM4 9h1v1H4zM7 10h4v1H7z`})]}),fp=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000`,d:`M2 1h12v14H2z`}),(0,Q.jsx)(`path`,{fill:`#800080`,d:`M3 2h10v11H3z`}),(0,Q.jsx)(`path`,{fill:`#fff`,d:`M4 13h9v1H4z`}),(0,Q.jsx)(`path`,{fill:`#ffff55`,d:`M6 4h4v1H6zM5 5h2v1H5zM9 5h2v2H9zM8 7h2v1H8zM7 8h2v1H7zM7 10h2v2H7z`})]}),pp=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000`,d:`M1 1h14v10H1zM2 12h12v3H2z`}),(0,Q.jsx)(`path`,{fill:`#c0c0c0`,d:`M2 2h12v8H2zM3 13h10v1H3z`}),(0,Q.jsx)(`path`,{fill:`#fff`,d:`M2 2h12v1H2zM2 2h1v8H2z`}),(0,Q.jsx)(`path`,{fill:`#000`,d:`M3 3h10v6H3z`}),(0,Q.jsx)(`path`,{fill:`#808080`,d:`M5 11h6v1H5z`}),(0,Q.jsx)(`path`,{fill:`#aa0000`,d:`M11 13h1v1h-1z`})]}),mp=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000`,d:`M1 3h6v2H1zM1 4h14v10H1z`}),(0,Q.jsx)(`path`,{fill:`#e8b800`,d:`M2 4h4v1H2zM2 5h12v8H2z`}),(0,Q.jsx)(`path`,{fill:`#000`,d:`M7 6h1v1H7zM6 7h3v1H6zM5 8h5v1H5zM7 9h1v2H7zM7 11h4v1H7z`})]}),hp=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000`,d:`M1 4h6v2H1zM1 5h13v10H1z`}),(0,Q.jsx)(`path`,{fill:`#ffe680`,d:`M2 5h4v1H2zM2 6h11v1H2z`}),(0,Q.jsx)(`path`,{fill:`#e8b800`,d:`M2 7h11v7H2z`}),(0,Q.jsx)(`path`,{fill:`#aa0000`,d:`M12 0h1v5h-1zM10 2h5v1h-5z`}),(0,Q.jsx)(`path`,{fill:`#fff`,d:`M11 1h1v1h-1zM13 1h1v1h-1zM11 3h1v1h-1zM13 3h1v1h-1z`})]}),gp=({size:e})=>(0,Q.jsx)(ip,{size:e,children:(0,Q.jsx)(`path`,{fill:`#aa0000`,d:`M3 3h2v1H3zM11 3h2v1h-2zM4 4h2v1H4zM10 4h2v1h-2zM5 5h2v1H5zM9 5h2v1H9zM6 6h4v1H6zM7 7h2v2H7zM6 9h4v1H6zM5 10h2v1H5zM9 10h2v1H9zM4 11h2v1H4zM10 11h2v1h-2zM3 12h2v1H3zM11 12h2v1h-2z`})}),_p=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000`,d:`M1 5h10v6H1z`}),(0,Q.jsx)(`path`,{fill:`#fff`,d:`M2 6h8v4H2z`}),(0,Q.jsx)(`path`,{fill:`#000080`,d:`M3 7h3v2H3z`}),(0,Q.jsx)(`path`,{fill:`#000`,d:`M11 3h4v1h-4zM13 4h1v8h-1zM11 12h4v1h-4z`})]}),vp=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000`,d:`M2 1h12v14H2z`}),(0,Q.jsx)(`path`,{fill:`#fff`,d:`M3 2h10v12H3z`}),(0,Q.jsx)(`path`,{fill:`#aa0000`,d:`M4 4h2v2H4zM4 7h2v2H4zM4 10h2v2H4z`}),(0,Q.jsx)(`path`,{fill:`#808080`,d:`M7 5h5v1H7zM7 8h5v1H7zM7 11h5v1H7z`})]}),yp=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000080`,d:`M2 2h5v4H2zM9 2h5v4H9zM2 9h5v4H2zM9 9h5v4H9z`}),(0,Q.jsx)(`path`,{fill:`#000`,d:`M2 7h5v1H2zM9 7h5v1H9zM2 14h5v1H2zM9 14h5v1H9z`})]}),bp=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000080`,d:`M2 2h2v2H2zM9 2h2v2H9zM2 6h2v2H2zM9 6h2v2H9zM2 10h2v2H2zM9 10h2v2H9z`}),(0,Q.jsx)(`path`,{fill:`#000`,d:`M5 3h3v1H5zM12 3h3v1h-3zM5 7h3v1H5zM12 7h3v1h-3zM5 11h3v1H5zM12 11h3v1h-3z`})]}),xp=({size:e})=>(0,Q.jsxs)(ip,{size:e,children:[(0,Q.jsx)(`path`,{fill:`#000080`,d:`M1 3h2v2H1zM1 7h2v2H1zM1 11h2v2H1z`}),(0,Q.jsx)(`path`,{fill:`#000`,d:`M4 4h4v1H4zM9 4h3v1H9zM13 4h2v1h-2zM4 8h4v1H4zM9 8h3v1H9zM13 8h2v1h-2zM4 12h4v1H4zM9 12h3v1H9zM13 12h2v1h-2z`})]})})),Cp,wp,Tp=o((()=>{Sp(),Cp={files:{name:`Files`,icon:op,chrome:`app`,width:620,height:400},notes:{name:`Notes`,icon:cp,chrome:`app`,width:440,height:340},calculator:{name:`Calculator`,icon:lp,chrome:`dialog`,width:232},settings:{name:`Settings`,icon:up,chrome:`dialog`,width:440},run:{name:`Run`,icon:dp,chrome:`dialog`,width:340}},wp=[`files`,`notes`,`calculator`]})),Ep,Dp,Op,kp=o((()=>{Ep=l(d()),Dp=()=>({width:window.innerWidth,height:window.innerHeight}),Op=()=>{let[e,t]=(0,Ep.useState)(Dp);return(0,Ep.useEffect)(()=>{let e=()=>t(Dp());return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),e}})),Ap,jp=o((()=>{Tp(),_e(),De(),Ap=e=>{let{fs:t}=Ee(),{name:n}=Cp[e.app];if(e.app===`files`){let r=re(t,e.target);return`${r?.parentId?r.name:ae(t,w)} - ${n}`}return e.app===`notes`?`${D(t,e.target)?.name??`Untitled`} - ${n}`:n}})),Mp,Np,Pp,Fp,Ip,Lp,Rp,zp,Bp,Vp,Hp=o((()=>{Mp={windows:[],stack:[],nextId:1},Np={x:96,y:24},Pp=26,Fp=6,Ip=(e,t,n)=>({...e,windows:e.windows.map(e=>e.id===t?{...e,...n}:e)}),Lp=(e,t)=>({...Ip(e,t,{minimized:!1}),stack:[...e.stack.filter(e=>e!==t),t]}),Rp=(e,t)=>{if(t.type===`open`){let n=e.windows.find(e=>e.app===t.app&&(t.singleInstance||t.target!==void 0&&e.target===t.target));if(n)return Lp(e,n.id);let r=`w${e.nextId}`,i=(e.nextId-1)%Fp*Pp;return{windows:[...e.windows,{id:r,app:t.app,target:t.target,position:{x:Np.x+i,y:Np.y+i},size:t.size,minimized:!1}],stack:[...e.stack,r],nextId:e.nextId+1}}if(!e.windows.some(e=>e.id===t.id))return e;switch(t.type){case`close`:return{...e,windows:e.windows.filter(e=>e.id!==t.id),stack:e.stack.filter(e=>e!==t.id)};case`focus`:return Lp(e,t.id);case`minimize`:return Ip(e,t.id,{minimized:!0});case`move`:return Ip(e,t.id,{position:t.position});case`resize`:return Ip(e,t.id,{size:t.size});case`retarget`:return Ip(e,t.id,{target:t.target})}},zp=e=>{let t=new Set(e.windows.filter(e=>e.minimized).map(e=>e.id));return[...e.stack].reverse().find(e=>!t.has(e))??null},Bp=100,Vp=(e,t)=>Bp+e.stack.indexOf(t)})),Up,Wp=o((()=>{Tp(),Up=(e,t)=>{let{chrome:n,width:r,height:i}=Cp[e];return{type:`open`,app:e,target:t,size:i===void 0?void 0:{width:r,height:i},singleInstance:n===`dialog`}}})),Gp,Kp,qp,Jp,Yp,Xp=o((()=>{Gp=l(d()),C(),Wp(),Hp(),Kp=l(N()),qp=(0,Gp.createContext)(null),Jp=({initial:e,children:t})=>{let[n,r]=x(`windows`,e),i=(0,Gp.useCallback)(e=>r(t=>Rp(t,e)),[r]),a=(0,Gp.useCallback)((e,t)=>i(Up(e,t)),[i]),o=(0,Gp.useMemo)(()=>({state:n,activeId:zp(n),dispatch:i,open:a}),[n,i,a]);return(0,Kp.jsx)(qp.Provider,{value:o,children:t})},Yp=()=>{let e=(0,Gp.useContext)(qp);if(!e)throw Error(`useWindowManager needs a WindowManagerProvider`);return e}})),Zp,Qp,$p,em,tm,nm,rm,im=o((()=>{Zp=l(d()),rp(),Tp(),kp(),jp(),Hp(),Xp(),Qp=l(N()),$p=40,em={width:240,height:160},tm={".window-content":{display:`flex`,flexDirection:`column`,padding:0,overflow:`hidden`}},nm=(e,t,n)=>Math.max(t,Math.min(e,n)),rm=({win:e,children:t,onClose:n,onKeyDown:r})=>{let{state:i,activeId:a,dispatch:o}=Yp(),s=Ap(e),c=Op(),l=(0,Zp.useRef)(null),{icon:u,chrome:d,width:f}=Cp[e.app],p=d===`app`,m=a===e.id;(0,Zp.useEffect)(()=>{let e=l.current;m&&e&&!e.contains(document.activeElement)&&(e.querySelector(`[data-autofocus]`)??e).focus()},[m]);let h=c.height-28,g=Math.min(e.size?.width??f,c.width),_=e.size&&Math.min(e.size.height,h),v={x:nm(e.position.x,0,c.width-g),y:nm(e.position.y,0,h-(_??$p))};return(0,Qp.jsx)(vl,{ref:l,title:s,icon:(0,Qp.jsx)(u,{size:16}),active:m,onActivate:()=>o({type:`focus`,id:e.id}),bounds:`parent`,position:v,onPositionChange:t=>o({type:`move`,id:e.id,position:t}),resizable:p,minSize:em,size:_===void 0?void 0:{width:g,height:_},onSizeChange:t=>o({type:`resize`,id:e.id,size:t}),onClose:n??(()=>o({type:`close`,id:e.id})),onKeyDown:e=>{r?.(e),p&&e.key===`Escape`&&e.preventDefault()},sx:p?tm:void 0,style:{width:g,zIndex:Vp(i,e.id),display:e.minimized?`none`:void 0},children:t})}})),am,om,sm,cm,lm,um,dm,fm,pm,mm,hm,gm,_m=o((()=>{am={display:`0`,stored:null,operator:null,fresh:!0,error:!1},om=14,sm=`Cannot divide by zero`,cm=`Invalid input`,lm=e=>String(Number(e.toPrecision(12))),um=e=>({...am,display:e,error:!0}),dm=(e,t,n)=>{switch(t){case`+`:return e+n;case`-`:return e-n;case`*`:return e*n;case`/`:return n===0?null:e/n}},fm=(e,t)=>({...e,display:lm(t),fresh:!0}),pm=e=>/^[0-9]$/.test(e),mm=(e,t)=>{if(t===`clear`)return am;if(e.error)return t===`clearEntry`?am:e;let n=Number(e.display);if(pm(t))return e.fresh||e.display===`0`?{...e,display:t,fresh:!1}:e.display.replace(/[^0-9]/g,``).length>=om?e:{...e,display:e.display+t};switch(t){case`.`:return e.fresh?{...e,display:`0.`,fresh:!1}:e.display.includes(`.`)?e:{...e,display:`${e.display}.`};case`backspace`:{if(e.fresh)return e;let t=e.display.slice(0,-1);return{...e,display:t===``||t===`-`?`0`:t}}case`clearEntry`:return{...e,display:`0`,fresh:!0};case`negate`:return n===0?e:{...e,display:lm(-n)};case`sqrt`:return n<0?um(cm):fm(e,Math.sqrt(n));case`reciprocal`:return n===0?um(sm):fm(e,1/n);case`percent`:return fm(e,(e.stored??0)*n/100);case`=`:{if(e.operator===null||e.stored===null)return{...e,fresh:!0};let t=dm(e.stored,e.operator,n);return t===null?um(sm):{...am,display:lm(t)}}default:{let r=t;if(e.operator===null||e.stored===null||e.fresh)return{...e,stored:n,operator:r,fresh:!0};let i=dm(e.stored,e.operator,n);return i===null?um(sm):{...e,display:lm(i),stored:i,operator:r,fresh:!0}}}},hm={Enter:`=`,Escape:`clear`,Delete:`clearEntry`,Backspace:`backspace`,",":`.`,"%":`percent`},gm=e=>/^[0-9.+\-*/=]$/.test(e)?e:hm[e]??null})),vm,ym,bm,xm,Sm,Cm,wm,Tm,Em=o((()=>{vm=l(d()),rp(),im(),_m(),ym=l(N()),bm=[{key:`backspace`,label:`Back`,name:`Backspace`},{key:`clearEntry`,label:`CE`,name:`Clear entry`},{key:`clear`,label:`C`,name:`Clear`}],xm=[{key:`7`,label:`7`},{key:`8`,label:`8`},{key:`9`,label:`9`},{key:`/`,label:`/`,name:`Divide`,kind:`operator`},{key:`sqrt`,label:`sqrt`,name:`Square root`},{key:`4`,label:`4`},{key:`5`,label:`5`},{key:`6`,label:`6`},{key:`*`,label:`*`,name:`Multiply`,kind:`operator`},{key:`percent`,label:`%`,name:`Percent`},{key:`1`,label:`1`},{key:`2`,label:`2`},{key:`3`,label:`3`},{key:`-`,label:`-`,name:`Subtract`,kind:`operator`},{key:`reciprocal`,label:`1/x`,name:`Reciprocal`},{key:`0`,label:`0`},{key:`negate`,label:`+/-`,name:`Change sign`},{key:`.`,label:`.`,name:`Decimal point`},{key:`+`,label:`+`,name:`Add`,kind:`operator`},{key:`=`,label:`=`,name:`Equals`,kind:`operator`}],Sm=z.div`
	display: grid;
	gap: 8px;
`,Cm=z.div`
	display: grid;
	grid-template-columns: repeat(${({$columns:e})=>e}, 1fr);
	gap: 4px;
`,wm={minWidth:0,width:`100%`,height:28,padding:0},Tm=({win:e})=>{let[t,n]=(0,vm.useState)(am),r=e=>{if(e.target.tagName===`BUTTON`&&(e.key===`Enter`||e.key===` `)||e.ctrlKey||e.metaKey||e.altKey)return;let t=gm(e.key);t&&(e.preventDefault(),n(e=>mm(e,t)))},i=({key:e,label:t,name:r,kind:i})=>(0,ym.jsx)(Ca,{"aria-label":r,sx:{...wm,color:i===`operator`?`#aa0000`:`#000080`},onClick:()=>n(t=>mm(t,e)),children:t},e);return(0,ym.jsx)(rm,{win:e,onKeyDown:r,children:(0,ym.jsxs)(Sm,{children:[(0,ym.jsx)(Eo,{readOnly:!0,"aria-label":`Display`,"aria-live":`polite`,value:t.display,style:{textAlign:`right`,background:`#fff`}}),(0,ym.jsx)(Cm,{$columns:3,children:bm.map(i)}),(0,ym.jsx)(Cm,{$columns:5,children:xm.map(i)})]})})}})),Dm,Om,km,Am=o((()=>{Dm=e=>e<1024?`${e} bytes`:`${(e/1024).toFixed(1)} KB`,Om=e=>new Date(e).toLocaleString([],{dateStyle:`short`,timeStyle:`short`}),km=e=>{if(e.kind===`folder`)return`Folder`;let t=e.name.lastIndexOf(`.`),n=t>0?e.name.slice(t+1).toUpperCase():``;return n===`TXT`?`Text Document`:n===``?`File`:`${n} File`}})),jm,Mm,Nm=o((()=>{jm=l(d()),Mm=(e=!0)=>{let t=(0,jm.useRef)(null);return(0,jm.useEffect)(()=>{if(!e)return;let n=setTimeout(()=>t.current?.focus(),0);return()=>clearTimeout(n)},[e]),t}})),Pm,Fm,Im,Lm,Rm=o((()=>{rp(),Nm(),Pm=l(N()),Fm=z.div`
	display: flex;
	gap: 16px;
	max-width: 320px;

	svg {
		flex-shrink: 0;
	}

	p {
		margin: 0 0 8px;
	}
`,Im=z.div`
	display: flex;
	justify-content: flex-end;
	margin-top: 8px;
`,Lm=({open:e,onClose:t,name:n,icon:r})=>{let i=Mm(e);return(0,Pm.jsxs)(ts,{open:e,onClose:t,title:`About ${n}`,children:[(0,Pm.jsxs)(Fm,{children:[(0,Pm.jsx)(r,{}),(0,Pm.jsxs)(`div`,{children:[(0,Pm.jsx)(`p`,{children:(0,Pm.jsx)(`strong`,{children:n})}),(0,Pm.jsx)(`p`,{children:`Part of the retro-react demo. Every control you see is a component from the library.`}),(0,Pm.jsx)(`p`,{children:(0,Pm.jsx)(`a`,{href:`https://github.com/retro-react/retro-react`,target:`_blank`,rel:`noreferrer`,children:`github.com/retro-react/retro-react`})}),(0,Pm.jsx)(`p`,{children:`Not affiliated with any operating system, living or discontinued.`})]})]}),(0,Pm.jsx)(Im,{children:(0,Pm.jsx)(Ca,{ref:i,onClick:t,children:`OK`})})]})}})),zm,Bm,Vm,Hm,Um=o((()=>{rp(),zm=l(N()),Bm=z.span`
	float: right;
	margin-left: 24px;
`,Vm=z.svg`
	position: absolute;
	left: 5px;
	top: 5px;
`,Hm=()=>(0,zm.jsx)(Vm,{width:`7`,height:`7`,viewBox:`0 0 7 7`,shapeRendering:`crispEdges`,"aria-label":`Selected`,role:`img`,children:(0,zm.jsx)(`path`,{fill:`currentColor`,d:`M6 0h1v3H6zM5 1h1v3H5zM4 2h1v3H4zM3 3h1v3H3zM2 4h1v3H2zM1 3h1v3H1zM0 2h1v3H0z`})})})),Wm,Gm=o((()=>{Wm=[{view:`icons`,name:`Large Icons`},{view:`list`,name:`List`},{view:`details`,name:`Details`}]})),Km,qm,Jm=o((()=>{rp(),Um(),Gm(),Km=l(N()),qm=({commands:e,view:t,active:n})=>{let r=e=>n?e:void 0;return(0,Km.jsxs)(Kd,{children:[(0,Km.jsxs)(qd,{label:`File`,mnemonic:r(`F`),children:[(0,Km.jsx)(J,{onClick:e.newFolder,children:`New Folder`}),(0,Km.jsx)(J,{onClick:e.newDocument,children:`New Text Document`}),(0,Km.jsx)(Bl,{}),(0,Km.jsxs)(J,{disabled:!e.open,onClick:e.open,children:[`Open`,(0,Km.jsx)(Bm,{children:`Enter`})]}),(0,Km.jsxs)(J,{disabled:!e.rename,onClick:e.rename,children:[`Rename`,(0,Km.jsx)(Bm,{children:`F2`})]}),(0,Km.jsxs)(J,{disabled:!e.remove,onClick:e.remove,children:[`Delete`,(0,Km.jsx)(Bm,{children:`Del`})]}),(0,Km.jsx)(J,{onClick:e.properties,children:`Properties`}),(0,Km.jsx)(Bl,{}),(0,Km.jsx)(J,{onClick:e.close,children:`Close`})]}),(0,Km.jsx)(qd,{label:`View`,mnemonic:r(`V`),children:Wm.map(({view:n,name:r})=>(0,Km.jsxs)(J,{onClick:()=>e.setView(n),children:[n===t&&(0,Km.jsx)(Hm,{}),r]},n))}),(0,Km.jsx)(qd,{label:`Go`,mnemonic:r(`G`),children:(0,Km.jsxs)(J,{disabled:!e.up,onClick:e.up,children:[`Up One Level`,(0,Km.jsx)(Bm,{children:`Backspace`})]})}),(0,Km.jsx)(qd,{label:`Help`,mnemonic:r(`H`),children:(0,Km.jsx)(J,{onClick:e.about,children:`About Files`})})]})}})),Ym,Xm,Zm,Qm=o((()=>{rp(),Sp(),Gm(),Ym=l(N()),Xm={icons:yp,list:bp,details:xp},Zm=({commands:e,view:t})=>{let n=(e,t,n)=>(0,Ym.jsx)(Vu,{"aria-label":e,title:e,disabled:!n,onClick:n,children:(0,Ym.jsx)(t,{size:16})});return(0,Ym.jsxs)(Bu,{"aria-label":`Files`,size:`small`,children:[n(`Up One Level`,mp,e.up),(0,Ym.jsx)(Hu,{}),n(`New Folder`,hp,e.newFolder),n(`Rename`,_p,e.rename),n(`Delete`,gp,e.remove),n(`Properties`,vp,e.properties),(0,Ym.jsx)(Hu,{}),Wm.map(({view:n,name:r})=>{let i=Xm[n];return(0,Ym.jsx)(Vu,{"aria-label":r,title:r,active:n===t,onClick:()=>e.setView(n),children:(0,Ym.jsx)(i,{size:16})},n)})]})}})),$m,eh,th,nh=o((()=>{rp(),_e(),De(),$m=l(N()),eh={flexShrink:0,width:170,overflow:`auto`,"@container (max-width: 480px)":{display:`none`},".tree-node:not([aria-expanded]) > .tree-node-label":{svg:{visibility:`hidden`},"> span:nth-of-type(2)":{background:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' shape-rendering='crispEdges'%3E%3Cpath d='M1.5 3.5h4l1 1h7v8h-12z' fill='%23ffff80' stroke='%23000'/%3E%3Cpath d='M2.5 11.5v-6h10' fill='none' stroke='%23fff'/%3E%3Cpath d='M3 11.5h9.5v-6' fill='none' stroke='%23808000'/%3E%3C/svg%3E") no-repeat center`}}},th=({currentId:e,expanded:t,onSelect:n,onToggle:r})=>{let{fs:i}=Ee(),a=re(i,w);if(!a)return null;let o=new Map,s=new Map,c=e=>{let t=e.parentId===null?ae(i,e.id):e.name;for(;o.has(t);)t+=`​`;return o.set(t,e.id),s.set(e.id,t),{label:t,children:O(i,e.id).filter(e=>e.kind===`folder`).map(c)}},l=[c(a)],u=(e,t)=>{let n=o.get(e);n&&t(n)};return(0,$m.jsx)(ll,{"aria-label":`Folders`,data:l,selectedNode:s.get(e),expandedNodes:[...t].flatMap(e=>s.get(e)??[]),onNodeSelect:e=>u(e,n),onNodeToggle:(e,t)=>u(e,e=>r(e,t)),sx:eh})}})),rh,ih,ah,oh,sh,ch,lh,uh,dh=o((()=>{rp(),_e(),De(),Am(),Sp(),Nm(),rh=l(N()),ih=z.div`
	display: flex;
	align-items: center;
	gap: 12px;
	padding-bottom: 10px;
	margin-bottom: 10px;
	border-bottom: 1px solid #808080;
	box-shadow: 0 1px 0 #fff;
`,ah=z.dl`
	display: grid;
	grid-template-columns: 76px 1fr;
	gap: 6px 8px;
	margin: 0;

	dd {
		margin: 0;
		overflow-wrap: anywhere;
	}
`,oh=z.div`
	display: flex;
	justify-content: flex-end;
	margin-top: 8px;
`,sh=({facts:e})=>(0,rh.jsx)(ah,{children:e.map(([e,t])=>(0,rh.jsxs)(`div`,{style:{display:`contents`},children:[(0,rh.jsxs)(`dt`,{children:[e,`:`]}),(0,rh.jsx)(`dd`,{children:t})]},e))}),ch=(e,t)=>`${e} ${t}${e===1?``:`s`}`,lh=e=>e.split(/\s+/).filter(Boolean).length,uh=({node:e,onClose:t})=>{let{fs:n}=Ee(),r=Mm(),i=e.kind===`folder`?op:sp,a=ae(n,e.id),o=e.parentId===null,s=[[`Type`,km(e)],[`Location`,e.parentId===null?a:ae(n,e.parentId)],[`Size`,Dm(A(n,e.id))],[`Modified`,Om(e.modified)]],c=e.kind===`folder`?k(n,e.id):[],l=e.kind===`folder`?[[`Files`,String(c.filter(e=>e.kind===`file`).length)],[`Folders`,String(c.filter(e=>e.kind===`folder`).length)]]:[[`Lines`,String(e.content.split(`
`).length)],[`Words`,String(lh(e.content))],[`Characters`,String(e.content.length)]];return(0,rh.jsxs)(ts,{open:!0,onClose:t,title:`${e.name} Properties`,children:[(0,rh.jsxs)(Dc,{sx:{width:300,maxWidth:`100%`},children:[(0,rh.jsx)(Oc,{label:`General`,children:`General`}),(0,rh.jsx)(Oc,{label:`Statistics`,children:`Statistics`}),(0,rh.jsxs)(kc,{label:`General`,sx:{minHeight:150},children:[(0,rh.jsxs)(ih,{children:[(0,rh.jsx)(i,{}),(0,rh.jsx)(`strong`,{children:o?a:e.name})]}),(0,rh.jsx)(sh,{facts:s})]}),(0,rh.jsxs)(kc,{label:`Statistics`,sx:{minHeight:150},children:[(0,rh.jsx)(`p`,{style:{marginTop:0},children:e.kind===`folder`?`This folder holds ${ch(c.length,`item`)} in all.`:`Counted from the text as it was last saved.`}),(0,rh.jsx)(sh,{facts:l})]})]}),(0,rh.jsx)(oh,{children:(0,rh.jsx)(Ca,{ref:r,onClick:t,children:`OK`})})]})}})),fh,ph,mh,hh,gh,_h=o((()=>{fh=l(d()),rp(),De(),Nm(),ph=l(N()),mh=z.form`
	display: grid;
	gap: 12px;
	width: 280px;
	max-width: 100%;
`,hh=z.div`
	display: flex;
	justify-content: flex-end;
	gap: 6px;
`,gh=({node:e,onClose:t})=>{let{rename:n}=Ee(),[r,i]=(0,fh.useState)(e.name),[a,o]=(0,fh.useState)(null),s=Mm();return(0,ph.jsx)(ts,{open:!0,onClose:t,title:`Rename`,children:(0,ph.jsxs)(mh,{onSubmit:i=>{i.preventDefault();let a=n(e.id,r);a.ok?t():o(a.error)},children:[(0,ph.jsx)(Eo,{ref:s,label:`New name for '${e.name}':`,value:r,error:a!==null,helperText:a??void 0,onFocus:e=>e.target.select(),onChange:e=>{i(e.target.value),o(null)}}),(0,ph.jsxs)(hh,{children:[(0,ph.jsx)(Ca,{type:`submit`,children:`OK`}),(0,ph.jsx)(Ca,{type:`button`,onClick:t,children:`Cancel`})]})]})})}})),vh,yh,bh=o((()=>{_e(),Am(),vh=(e,t)=>e.name.localeCompare(t.name,void 0,{sensitivity:`base`}),yh=(e,t,{key:n,direction:r})=>{let i=(t,r)=>{switch(n){case`name`:return vh(t,r);case`size`:return A(e,t.id)-A(e,r.id)||vh(t,r);case`type`:return km(t).localeCompare(km(r))||vh(t,r);case`modified`:return t.modified-r.modified||vh(t,r)}},a=r===`ascending`?1:-1;return[...t].sort((e,t)=>e.kind===t.kind?a*i(e,t):e.kind===`folder`?-1:1)}})),xh,$,Sh,Ch,wh,Th,Eh=o((()=>{xh=l(d()),rp(),_e(),De(),Am(),Sp(),Rm(),im(),Xp(),Tp(),Jm(),Qm(),nh(),dh(),_h(),bh(),$=l(N()),Sh=z.div`
	display: flex;
	flex: 1;
	min-height: 0;
	container-type: inline-size;
`,Ch=[{key:`name`,label:`Name`},{key:`size`,label:`Size`,width:70},{key:`type`,label:`Type`,width:100},{key:`modified`,label:`Modified`,width:120}],wh={display:`flex`,flex:1,minWidth:0},Th=({win:e})=>{let{fs:t,createFolder:n,createFile:r,remove:i}=Ee(),{activeId:a,open:o,dispatch:s}=Yp(),c=re(t,e.target)?.id??`root`,[l,u]=(0,xh.useState)(`details`),[d,f]=(0,xh.useState)({key:`name`,direction:`ascending`}),[p,m]=(0,xh.useState)(null),[h,g]=(0,xh.useState)(null),[_,v]=(0,xh.useState)(()=>new Set([w,...oe(t,c)])),y=yh(t,O(t,c),d),b=y.find(e=>e.id===p),x=ne(t,c)?.parentId,S=h&&`id`in h?ne(t,h.id):void 0,C=n=>{s({type:`retarget`,id:e.id,target:n}),m(null),v(e=>new Set([...e,...oe(t,n)]))},T=e=>e.kind===`folder`?C(e.id):o(`notes`,e.id),ee=e=>{e.ok?(m(e.id),g({type:`rename`,id:e.id})):g({type:`error`,text:e.error})},E={up:x?()=>C(x):void 0,newFolder:()=>ee(n(c,ue(t,c,`New Folder`))),newDocument:()=>ee(r(c,ue(t,c,`New Text Document.txt`),``)),open:b&&(()=>T(b)),rename:b&&(()=>g({type:`rename`,id:b.id})),remove:b&&(()=>g({type:`remove`,id:b.id})),properties:()=>g({type:`properties`,id:b?.id??c}),setView:u,close:()=>s({type:`close`,id:e.id}),about:()=>g({type:`about`})},te=e=>{let t={Delete:E.remove,F2:E.rename,Backspace:E.up}[e.key];t&&(e.preventDefault(),t())},D=e=>{let t=e.target.closest(`.listview-item`);if(!t){e.currentTarget.contains(e.target)&&m(null);return}let n=e.currentTarget.querySelectorAll(`.listview-item`);m(y[Array.from(n).indexOf(t)]?.id??null)},ie=e=>f(t=>({key:e,direction:t.key===e&&t.direction===`ascending`?`descending`:`ascending`})),k=()=>g(null),se=l===`icons`?32:16;return(0,$.jsxs)(rm,{win:e,children:[(0,$.jsx)(qm,{commands:E,view:l,active:a===e.id}),(0,$.jsx)(Zm,{commands:E,view:l}),(0,$.jsxs)(Sh,{children:[(0,$.jsx)(th,{currentId:c,expanded:_,onSelect:C,onToggle:(e,t)=>v(n=>{let r=new Set(n);return t?r.add(e):r.delete(e),r})}),(0,$.jsx)(ef,{menuLabel:b?b.name:`Folder`,onContextMenu:D,sx:wh,menu:b?(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(J,{onClick:E.open,children:`Open`}),(0,$.jsx)(Bl,{}),(0,$.jsx)(J,{onClick:E.rename,children:`Rename`}),(0,$.jsx)(J,{onClick:E.remove,children:`Delete`}),(0,$.jsx)(Bl,{}),(0,$.jsx)(J,{onClick:E.properties,children:`Properties`})]}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(J,{onClick:E.newFolder,children:`New Folder`}),(0,$.jsx)(J,{onClick:E.newDocument,children:`New Text Document`}),(0,$.jsx)(Bl,{}),(0,$.jsx)(J,{onClick:E.properties,children:`Properties`})]}),children:(0,$.jsx)(pd,{"data-autofocus":!0,"aria-label":`Contents of ${ae(t,c)}`,view:l,columns:Ch,sortKey:d.key,sortDirection:d.direction,onSort:ie,items:y.map(e=>({id:e.id,label:e.name,icon:e.kind===`folder`?(0,$.jsx)(op,{size:se}):(0,$.jsx)(sp,{size:se}),values:{size:e.kind===`file`?Dm(A(t,e.id)):``,type:km(e),modified:Om(e.modified)}})),selectedIds:b?[b.id]:[],onSelectionChange:e=>m(e[0]??null),onOpen:e=>{let n=ne(t,e.id);n&&T(n)},onKeyDown:te,sx:wh})})]}),(0,$.jsxs)(Yu,{sizeGrip:!0,children:[(0,$.jsx)(Xu,{grow:!0,children:b?b.name:`${y.length} object(s)`}),(0,$.jsx)(Xu,{sx:{width:90},children:Dm(A(t,b?.id??c))})]}),h?.type===`rename`&&S&&(0,$.jsx)(gh,{node:S,onClose:k}),h?.type===`properties`&&S&&(0,$.jsx)(uh,{node:S,onClose:k}),(0,$.jsxs)(Ad,{open:h?.type===`remove`&&S!==void 0,title:`Confirm Delete`,icon:`question`,buttons:`yesNo`,onAction:e=>{e===`yes`&&S&&i(S.id)},onClose:k,children:[S?.kind===`folder`?`Are you sure you want to delete the folder '${S.name}' and everything in it?`:`Are you sure you want to delete '${S?.name}'?`,` `,`There is no recycle bin.`]}),(0,$.jsx)(Ad,{open:h?.type===`error`,title:Cp.files.name,icon:`error`,onClose:k,children:h?.type===`error`&&h.text}),(0,$.jsx)(Lm,{open:h?.type===`about`,onClose:k,name:Cp.files.name,icon:Cp.files.icon})]})}})),Dh,Oh,kh,Ah,jh,Mh,Nh,Ph=o((()=>{Dh=l(d()),rp(),_e(),De(),Sp(),Nm(),Oh=l(N()),kh=z.form`
	display: grid;
	gap: 8px;
	width: 380px;
	max-width: 100%;
`,Ah=z.div`
	display: flex;
	align-items: center;
	gap: 6px;

	span {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
`,jh=z.div`
	display: flex;
	justify-content: flex-end;
	gap: 6px;
`,Mh=(e,t)=>e.toLowerCase()===t.toLowerCase(),Nh=({mode:e,folderId:t=w,name:n=``,onChoose:r,onClose:i})=>{let{fs:a}=Ee(),[o,s]=(0,Dh.useState)(t),[c,l]=(0,Dh.useState)(n),[u,d]=(0,Dh.useState)([]),[f,p]=(0,Dh.useState)(null),m=Mm(),h=re(a,o)??re(a,`root`);if(!h)return null;let g=O(a,h.id),_=e===`save`,v=_?`Save`:`Open`,y=e=>{s(e),d([])},b=e=>{let t=g.find(t=>Mh(t.name,e));if(t?.kind===`folder`){y(t.id);return}if(t){_?p({type:`replace`,file:t}):r({folderId:h.id,name:t.name,file:t});return}if(!_){p({type:`error`,text:`Cannot find '${e}'.`});return}let n=le(a,h.id,e);n?p({type:`error`,text:n}):r({folderId:h.id,name:e})};return(0,Oh.jsxs)(ts,{open:!0,onClose:i,title:_?`Save As`:`Open`,children:[(0,Oh.jsxs)(kh,{onSubmit:e=>{e.preventDefault();let t=c.trim();t!==``&&b(_&&!t.includes(`.`)?`${t}.txt`:t)},children:[(0,Oh.jsxs)(Ah,{children:[(0,Oh.jsxs)(`span`,{children:[_?`Save in`:`Look in`,`: `,ae(a,h.id)]}),(0,Oh.jsx)(Ca,{type:`button`,size:`small`,disabled:h.parentId===null,onClick:()=>h.parentId&&y(h.parentId),children:`Up`})]}),(0,Oh.jsx)(pd,{"aria-label":`Contents of ${h.name}`,view:`list`,sx:{height:150},items:g.map(e=>({id:e.id,label:e.name,icon:e.kind===`folder`?(0,Oh.jsx)(op,{size:16}):(0,Oh.jsx)(sp,{size:16})})),selectedIds:u,onSelectionChange:e=>{d(e);let t=g.find(t=>t.id===e[0]);t?.kind===`file`&&l(t.name)},onOpen:e=>{let t=g.find(({id:t})=>t===e.id);t&&b(t.name)}}),(0,Oh.jsx)(Eo,{ref:m,label:`File name:`,value:c,onChange:e=>l(e.target.value)}),(0,Oh.jsxs)(jh,{children:[(0,Oh.jsx)(Ca,{type:`submit`,children:v}),(0,Oh.jsx)(Ca,{type:`button`,onClick:i,children:`Cancel`})]})]}),(0,Oh.jsx)(Ad,{open:f?.type===`error`,title:v,icon:`error`,onClose:()=>p(null),children:f?.type===`error`&&f.text}),(0,Oh.jsx)(Ad,{open:f?.type===`replace`,title:`Save As`,icon:`warning`,buttons:`yesNo`,defaultButton:`no`,onAction:e=>{if(e===`yes`&&f?.type===`replace`){let{file:e}=f;r({folderId:h.id,name:e.name,file:e})}},onClose:()=>p(null),children:f?.type===`replace`&&`${f.file.name} already exists. Do you want to replace it?`})]})}})),Fh,Ih,Lh=o((()=>{rp(),Um(),Fh=l(N()),Ih=({commands:e,wrap:t,active:n})=>{let r=e=>n?e:void 0;return(0,Fh.jsxs)(Kd,{children:[(0,Fh.jsxs)(qd,{label:`File`,mnemonic:r(`F`),children:[(0,Fh.jsx)(J,{onClick:e.newDocument,children:`New`}),(0,Fh.jsx)(J,{onClick:e.open,children:`Open...`}),(0,Fh.jsxs)(J,{onClick:e.save,children:[`Save`,(0,Fh.jsx)(Bm,{children:`Ctrl+S`})]}),(0,Fh.jsx)(J,{onClick:e.saveAs,children:`Save As...`}),(0,Fh.jsx)(Bl,{}),(0,Fh.jsx)(J,{onClick:e.exit,children:`Exit`})]}),(0,Fh.jsxs)(qd,{label:`Edit`,mnemonic:r(`E`),children:[(0,Fh.jsx)(J,{onClick:e.cut,children:`Cut`}),(0,Fh.jsx)(J,{onClick:e.copy,children:`Copy`}),(0,Fh.jsx)(J,{onClick:e.deleteSelection,children:`Delete`}),(0,Fh.jsx)(Bl,{}),(0,Fh.jsx)(J,{onClick:e.selectAll,children:`Select All`}),(0,Fh.jsx)(J,{onClick:e.insertDateTime,children:`Time/Date`}),(0,Fh.jsx)(Bl,{}),(0,Fh.jsxs)(J,{onClick:e.toggleWrap,children:[t&&(0,Fh.jsx)(Hm,{}),`Word Wrap`]})]}),(0,Fh.jsx)(qd,{label:`Help`,mnemonic:r(`H`),children:(0,Fh.jsx)(J,{onClick:e.about,children:`About Notes`})})]})}})),Rh,zh,Bh,Vh,Hh=o((()=>{Rh=l(d()),rp(),_e(),De(),Rm(),im(),Xp(),Tp(),Ph(),Lh(),zh=l(N()),Bh={display:`flex`,flex:1,minHeight:0,".textarea-input":{flex:1,minWidth:0}},Vh=({win:e})=>{let{fs:t,write:n,createFile:r}=Ee(),{activeId:i,dispatch:a}=Yp(),o=D(t,e.target),[s,c]=(0,Rh.useState)(o?.content??``),[l,u]=(0,Rh.useState)(!0),[d,f]=(0,Rh.useState)(null),p=(0,Rh.useRef)(null),m=s!==(o?.content??``),h=o?.name??`Untitled`,g=t=>{f(t===`open`?{type:`open`}:null),t===`close`&&a({type:`close`,id:e.id}),t===`new`&&(a({type:`retarget`,id:e.id}),c(``))},_=e=>m?f({type:`confirm`,next:e}):g(e),v=e=>{o?(n(o.id,s),g(e)):f({type:`saveAs`,next:e})},y=({folderId:t,name:i,file:o},c)=>{if(o)n(o.id,s),a({type:`retarget`,id:e.id,target:o.id});else{let n=r(t,i,s);if(!n.ok){f({type:`error`,text:n.error});return}a({type:`retarget`,id:e.id,target:n.id})}g(c)},b=({file:t})=>{t&&(a({type:`retarget`,id:e.id,target:t.id}),c(t.content),f(null))},x=e=>{let t=p.current;t&&(t.setRangeText(e,t.selectionStart,t.selectionEnd,`end`),c(t.value))},S=()=>{let e=p.current;if(!e)return;let t=e.value.slice(e.selectionStart,e.selectionEnd);navigator.clipboard?.writeText(t).catch(()=>void 0)},C=e=>()=>{e(),setTimeout(()=>p.current?.focus(),0)},w={newDocument:()=>_(`new`),open:()=>_(`open`),save:()=>v(),saveAs:()=>f({type:`saveAs`}),exit:()=>_(`close`),cut:C(()=>{S(),x(``)}),copy:C(S),deleteSelection:C(()=>x(``)),selectAll:C(()=>p.current?.select()),insertDateTime:C(()=>x(new Date().toLocaleString([],{dateStyle:`short`,timeStyle:`short`}))),toggleWrap:()=>u(e=>!e),about:()=>f({type:`about`})},T=e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`s`&&(e.preventDefault(),v())},ee=()=>f(null);return(0,zh.jsxs)(rm,{win:e,onClose:()=>_(`close`),onKeyDown:T,children:[(0,zh.jsx)(Ih,{commands:w,wrap:l,active:i===e.id}),(0,zh.jsx)(Of,{ref:p,"data-autofocus":!0,"aria-label":`Document text`,resize:`none`,spellCheck:!1,wrap:l?`soft`:`off`,value:s,onChange:e=>c(e.target.value),sx:Bh}),(0,zh.jsxs)(Yu,{sizeGrip:!0,children:[(0,zh.jsx)(Xu,{grow:!0,children:o?ae(t,o.id):`Not saved yet`}),(0,zh.jsx)(Xu,{sx:{width:70},children:m?`Modified`:``}),(0,zh.jsxs)(Xu,{sx:{width:100},children:[s.length,` characters`]})]}),(0,zh.jsxs)(Ad,{open:d?.type===`confirm`,title:Cp.notes.name,icon:`warning`,buttons:`yesNoCancel`,onAction:e=>{d?.type===`confirm`&&(e===`yes`&&v(d.next),e===`no`&&g(d.next))},onClose:()=>f(e=>e?.type===`confirm`?null:e),children:[`The text in `,h,` has changed. Do you want to save the changes?`]}),(d?.type===`open`||d?.type===`saveAs`)&&(0,zh.jsx)(Nh,{mode:d.type===`open`?`open`:`save`,folderId:o?.parentId??void 0,name:d.type===`saveAs`?h:``,onChoose:e=>d.type===`open`?b(e):y(e,d.next),onClose:ee}),(0,zh.jsx)(Ad,{open:d?.type===`error`,title:Cp.notes.name,icon:`error`,onClose:ee,children:d?.type===`error`&&d.text}),(0,zh.jsx)(Lm,{open:d?.type===`about`,onClose:ee,name:Cp.notes.name,icon:Cp.notes.icon})]})}})),Uh,Wh,Gh,Kh,qh,Jh,Yh=o((()=>{Uh=l(d()),rp(),_e(),De(),Sp(),im(),Xp(),Tp(),Wh=l(N()),Gh=z.div`
	display: flex;
	align-items: flex-start;
	gap: 12px;
	margin-bottom: 12px;

	svg {
		flex-shrink: 0;
	}

	p {
		margin: 0;
	}
`,Kh=z.div`
	display: flex;
	justify-content: flex-end;
	gap: 6px;
	margin-top: 12px;
`,qh=e=>Object.keys(Cp).find(t=>t!==`run`&&Cp[t].name.toLowerCase()===e),Jh=({win:e})=>{let{fs:t}=Ee(),{open:n,dispatch:r}=Yp(),[i,a]=(0,Uh.useState)(``),[o,s]=(0,Uh.useState)(null),c=()=>r({type:`close`,id:e.id});return(0,Wh.jsxs)(rm,{win:e,children:[(0,Wh.jsxs)(`form`,{onSubmit:e=>{e.preventDefault();let r=i.trim();if(r===``)return;let a=qh(r.toLowerCase()),o=ce(t,r);if(a)n(a);else if(o)n(o.kind===`folder`?`files`:`notes`,o.id);else{s(r);return}c()},children:[(0,Wh.jsxs)(Gh,{children:[(0,Wh.jsx)(dp,{}),(0,Wh.jsx)(`p`,{children:`Type the name of a program, folder or document, and the desktop will open it for you.`})]}),(0,Wh.jsx)(Eo,{"data-autofocus":!0,label:`Open:`,helperText:`For example: calculator, or C:\\Documents`,value:i,onChange:e=>a(e.target.value)}),(0,Wh.jsxs)(Kh,{children:[(0,Wh.jsx)(Ca,{type:`submit`,children:`OK`}),(0,Wh.jsx)(Ca,{type:`button`,onClick:c,children:`Cancel`})]})]}),(0,Wh.jsxs)(Ad,{open:o!==null,title:`Run`,icon:`error`,onClose:()=>s(null),children:[`Cannot find ‘`,o,`’. Check the name and try again.`]})]})}})),Xh,Zh,Qh=o((()=>{rp(),Me(),Xh=l(N()),Zh=({draft:e,onChange:t})=>(0,Xh.jsxs)(Ff,{label:`Colour scheme`,children:[(0,Xh.jsx)(Is,{label:`Scheme:`,clearable:!1,value:e.colorScheme,onChange:e=>t({colorScheme:e.target.value}),children:Oe.map(e=>(0,Xh.jsx)(`option`,{value:e,children:e},e))}),(0,Xh.jsx)(`p`,{children:`The scheme sets the colours of windows, buttons and title bars. More schemes are listed here as they are installed.`})]})})),$h,eg,tg,ng,rg,ig,ag=o((()=>{$h=l(d()),rp(),Re(),eg=l(N()),tg=z.div`
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
`,ng=z.div`
	display: grid;
	gap: 8px;
`,rg=z.p`
	margin: 8px 0 0;
`,ig=({draft:e,onChange:t})=>{let[n]=(0,$h.useState)(()=>Date.now()),r=new Date(n+e.clockOffset),i=(r,i)=>t({clockOffset:Le(e.clockOffset,n,r,i)});return(0,eg.jsxs)(eg.Fragment,{children:[(0,eg.jsxs)(tg,{children:[(0,eg.jsx)(Ff,{label:`Date`,children:(0,eg.jsx)(ep,{value:r,onChange:r=>r&&t({clockOffset:Ie(e.clockOffset,n,r)})})}),(0,eg.jsx)(Ff,{label:`Time`,children:(0,eg.jsxs)(ng,{children:[(0,eg.jsx)(vf,{label:`Hour:`,min:0,max:23,value:r.getHours(),onChange:e=>i(e??0,r.getMinutes())}),(0,eg.jsx)(vf,{label:`Minute:`,min:0,max:59,value:r.getMinutes(),onChange:e=>i(r.getHours(),e??0)}),(0,eg.jsx)(Ca,{disabled:e.clockOffset===0,onClick:()=>t({clockOffset:0}),children:`Reset`})]})})]}),(0,eg.jsx)(rg,{children:`This sets the desktop's clock only. Your computer keeps its own time.`})]})}})),og,sg,cg,lg,ug,dg=o((()=>{rp(),Re(),og=l(N()),sg=z.div`
	display: grid;
	gap: 10px;
`,cg=z.div`
	box-sizing: border-box;
	width: 120px;
	height: 84px;
	margin: 0 auto 10px;
	border: 6px solid #c0c0c0;
	outline: 1px solid #000;
	box-shadow:
		inset 1px 1px 0 #000,
		0 0 0 2px #808080;
`,lg=z.label`
	display: block;
	margin-bottom: 4px;
`,ug=({draft:e,onChange:t})=>(0,og.jsxs)(sg,{children:[(0,og.jsxs)(Ff,{label:`Background`,children:[(0,og.jsx)(cg,{style:{background:e.background},"aria-hidden":`true`}),(0,og.jsx)(Is,{label:`Colour:`,clearable:!1,value:e.background,onChange:e=>t({background:e.target.value}),children:Pe.map(({name:e,value:t})=>(0,og.jsx)(`option`,{value:t,children:e},t))})]}),(0,og.jsxs)(Ff,{label:`Icons`,children:[(0,og.jsx)(lg,{htmlFor:`icon-spacing`,children:`Spacing:`}),(0,og.jsx)(ac,{id:`icon-spacing`,min:4,max:36,step:4,showTicks:!0,showTooltip:!1,marks:{4:`Tight`,36:`Loose`},value:e.iconSpacing,onChange:e=>t({iconSpacing:e})})]})]})})),fg,pg,mg,hg,gg,_g=o((()=>{fg=l(d()),rp(),Re(),pg=l(N()),mg=z.div`
	display: grid;
	gap: 8px;
`,hg=z.div`
	padding: 4px 8px;
	text-align: right;
`,gg=({draft:e,onChange:t})=>{let[n]=(0,fg.useState)(()=>Date.now());return(0,pg.jsxs)(mg,{children:[(0,pg.jsx)(Ff,{label:`Clock`,children:(0,pg.jsxs)(mg,{children:[(0,pg.jsx)(Za,{label:`Show the clock`,checked:e.showClock,onChange:e=>t({showClock:e.target.checked})}),(0,pg.jsx)(Za,{label:`Show the date next to the time`,disabled:!e.showClock,checked:e.showDate,onChange:e=>t({showDate:e.target.checked})})]})}),(0,pg.jsx)(Ff,{label:`Time format`,disabled:!e.showClock,children:(0,pg.jsxs)(bs,{name:`clock-format`,"aria-label":`Time format`,value:e.clockFormat,onChange:e=>t({clockFormat:e}),children:[(0,pg.jsx)(xs,{value:`12`,label:`12-hour, with AM and PM`}),(0,pg.jsx)(xs,{value:`24`,label:`24-hour`})]})}),e.showClock&&(0,pg.jsxs)(hg,{children:[`Preview: `,Fe(new Date(n+e.clockOffset),e)]})]})}})),vg,yg,bg,xg,Sg,Cg=o((()=>{vg=l(d()),rp(),We(),im(),Xp(),Qh(),ag(),dg(),_g(),yg=l(N()),bg=z.div`
	display: flex;
	justify-content: flex-end;
	gap: 6px;
	margin-top: 8px;
`,xg={minHeight:290},Sg=({win:e})=>{let{settings:t,setSettings:n}=Ue(),{dispatch:r}=Yp(),[i,a]=(0,vg.useState)(t),o=Object.keys(i).some(e=>i[e]!==t[e]),s=e=>a(t=>({...t,...e})),c=()=>r({type:`close`,id:e.id});return(0,yg.jsxs)(rm,{win:e,children:[(0,yg.jsxs)(Dc,{children:[(0,yg.jsx)(Oc,{label:`Desktop`,"data-autofocus":!0,children:`Desktop`}),(0,yg.jsx)(Oc,{label:`Appearance`,children:`Appearance`}),(0,yg.jsx)(Oc,{label:`Taskbar`,children:`Taskbar`}),(0,yg.jsx)(Oc,{label:`Date & Time`,children:`Date & Time`}),(0,yg.jsx)(kc,{label:`Desktop`,sx:xg,children:(0,yg.jsx)(ug,{draft:i,onChange:s})}),(0,yg.jsx)(kc,{label:`Appearance`,sx:xg,children:(0,yg.jsx)(Zh,{draft:i,onChange:s})}),(0,yg.jsx)(kc,{label:`Taskbar`,sx:xg,children:(0,yg.jsx)(gg,{draft:i,onChange:s})}),(0,yg.jsx)(kc,{label:`Date & Time`,sx:xg,children:(0,yg.jsx)(ig,{draft:i,onChange:s})})]}),(0,yg.jsxs)(bg,{children:[(0,yg.jsx)(Ca,{onClick:()=>{n(i),c()},children:`OK`}),(0,yg.jsx)(Ca,{onClick:c,children:`Cancel`}),(0,yg.jsx)(Ca,{disabled:!o,onClick:()=>n(i),children:`Apply`})]})]})}})),wg,Tg=o((()=>{Em(),Eh(),Hh(),Yh(),Cg(),wg={files:Th,notes:Vh,calculator:Tm,settings:Sg,run:Jh}})),Eg,Dg,Og,kg,Ag,jg=o((()=>{Eg=l(d()),rp(),Tp(),Sp(),Re(),We(),jp(),Xp(),Dg=l(N()),Og=`https://retro-react.github.io/retro-react/`,kg=({win:e})=>{let{activeId:t,dispatch:n}=Yp(),r=Ap(e),i=Cp[e.app].icon,a=t===e.id;return(0,Dg.jsx)(yu,{icon:(0,Dg.jsx)(i,{size:16}),active:a,onClick:()=>n({type:a?`minimize`:`focus`,id:e.id}),children:r})},Ag=({onShutDown:e})=>{let{state:t,open:n}=Yp(),{settings:r}=Ue(),i=(0,Eg.useRef)(null);(0,Eg.useEffect)(()=>{let e=e=>{e.ctrlKey&&e.key===`Escape`&&i.current?.querySelector(`button`)?.click()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]);let{settings:a,run:o}=Cp;return(0,Dg.jsxs)(pu,{position:`absolute`,"data-testid":`taskbar`,children:[(0,Dg.jsxs)(gu,{ref:i,banner:`retro-react`,children:[wp.map(e=>{let{name:t,icon:r}=Cp[e];return(0,Dg.jsx)(_u,{icon:(0,Dg.jsx)(r,{}),onClick:()=>n(e),children:t},e)}),(0,Dg.jsx)(vu,{}),(0,Dg.jsx)(_u,{icon:(0,Dg.jsx)(fp,{}),onClick:()=>window.open(Og,`_blank`,`noopener`),children:`Documentation`}),(0,Dg.jsx)(_u,{icon:(0,Dg.jsx)(a.icon,{}),onClick:()=>n(`settings`),children:`Settings`}),(0,Dg.jsx)(_u,{icon:(0,Dg.jsx)(o.icon,{}),onClick:()=>n(`run`),children:`Run...`}),(0,Dg.jsx)(vu,{}),(0,Dg.jsx)(_u,{icon:(0,Dg.jsx)(pp,{}),onClick:e,children:`Shut Down...`})]}),t.windows.map(e=>(0,Dg.jsx)(kg,{win:e},e.id)),r.showClock&&(0,Dg.jsx)(bu,{children:(0,Dg.jsx)(Su,{format:e=>Fe(new Date(e.getTime()+r.clockOffset),r)})})]})}})),Mg,Ng,Pg,Fg=o((()=>{rp(),Mg=l(N()),Ng=z.div`
	position: fixed;
	inset: 0;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 16px;
	background: #000;
	color: #c0c0c0;
	font:
		16px 'Courier New',
		monospace;
	text-align: center;
`,Pg=({onStart:e})=>(0,Mg.jsxs)(Ng,{children:[(0,Mg.jsx)(`p`,{children:`The desktop has shut down. Your files are where you left them.`}),(0,Mg.jsx)(Ca,{autoFocus:!0,onClick:e,children:`Switch on`})]})})),Ig,Lg,Rg,zg,Bg,Vg,Hg=o((()=>{Ig=l(d()),rp(),Sp(),C(),Nm(),Lg=l(N()),Rg=z.div`
	display: flex;
	gap: 16px;

	svg {
		flex-shrink: 0;
	}

	p {
		margin: 0 0 8px;
	}
`,zg=z.div`
	display: flex;
	justify-content: flex-end;
	gap: 6px;
	margin-top: 12px;
`,Bg=[{value:`shutDown`,label:`Shut down`},{value:`restart`,label:`Restart, keeping files and settings`},{value:`reset`,label:`Reset: erase files and settings, then restart`}],Vg=({open:e,onClose:t,onShutDown:n})=>{let[r,i]=(0,Ig.useState)(`shutDown`),a=Mm(e);return(0,Lg.jsx)(ts,{open:e,onClose:t,title:`Shut Down`,children:(0,Lg.jsxs)(`form`,{onSubmit:e=>{e.preventDefault(),t(),r===`shutDown`?n():(r===`reset`&&S(),window.location.reload())},children:[(0,Lg.jsxs)(Rg,{children:[(0,Lg.jsx)(pp,{}),(0,Lg.jsxs)(`div`,{children:[(0,Lg.jsx)(`p`,{id:`shut-down-question`,children:`What do you want the desktop to do?`}),(0,Lg.jsx)(bs,{name:`shut-down`,"aria-labelledby":`shut-down-question`,value:r,onChange:e=>i(e),children:Bg.map(({value:e,label:t})=>(0,Lg.jsx)(xs,{ref:e===r?a:void 0,value:e,label:t},e))})]})]}),(0,Lg.jsxs)(zg,{children:[(0,Lg.jsx)(Ca,{type:`submit`,children:`OK`}),(0,Lg.jsx)(Ca,{type:`button`,onClick:t,children:`Cancel`})]})]})})}})),Ug,Wg,Gg,Kg,qg,Jg,Yg,Xg=o((()=>{Ug=l(d()),rp(),Tp(),Tg(),_e(),De(),be(),Sp(),We(),im(),Xp(),Rm(),jg(),Fg(),Hg(),Wg=l(N()),Gg=z.div`
	position: fixed;
	inset: 0;
	overflow: hidden;
`,Kg=z.div`
	position: absolute;
	inset: 0 0 ${28}px 0;
`,qg=z.div`
	display: flex;
	flex-direction: column;
	flex-wrap: wrap;
	align-content: flex-start;
	box-sizing: border-box;
	height: 100%;
	padding: 12px 8px;
`,Jg=[...wp,`settings`],Yg=()=>{let{state:e,open:t}=Yp(),{settings:n}=Ue(),{fs:r}=Ee(),[i,a]=(0,Ug.useState)(null),[o,s]=(0,Ug.useState)(!1);if(o)return(0,Wg.jsx)(Pg,{onStart:()=>s(!1)});let c=ce(r,ve),l=()=>a(null);return(0,Wg.jsxs)(Gg,{style:{background:n.background},children:[(0,Wg.jsxs)(Kg,{children:[(0,Wg.jsx)(ef,{menuLabel:`Desktop`,sx:{position:`absolute`,inset:0},menu:(0,Wg.jsxs)(Wg.Fragment,{children:[(0,Wg.jsx)(J,{onClick:()=>t(`settings`),children:`Settings`}),(0,Wg.jsx)(J,{onClick:()=>t(`run`),children:`Run...`}),(0,Wg.jsx)(Bl,{}),(0,Wg.jsx)(J,{onClick:()=>a(`about`),children:`About this desktop`})]}),children:(0,Wg.jsxs)(qg,{style:{gap:n.iconSpacing},children:[Jg.map(e=>{let{name:n,icon:r}=Cp[e];return(0,Wg.jsx)(Au,{icon:(0,Wg.jsx)(r,{}),label:n,onOpen:()=>t(e)},e)}),c&&(0,Wg.jsx)(Au,{icon:(0,Wg.jsx)(sp,{}),label:c.name,onOpen:()=>t(`notes`,c.id)})]})}),e.windows.map(e=>{let t=wg[e.app];return(0,Wg.jsx)(t,{win:e},e.id)})]}),(0,Wg.jsx)(Ag,{onShutDown:()=>a(`shutDown`)}),(0,Wg.jsx)(Lm,{open:i===`about`,onClose:l,name:`The desktop`,icon:ap}),(0,Wg.jsx)(Vg,{open:i===`shutDown`,onClose:l,onShutDown:()=>s(!0)})]})}})),Zg,Qg=o((()=>{_e(),be(),Wp(),Hp(),Zg=()=>{let e=ce(M(0),ve),t=[Up(`files`),Up(`notes`,e?.id)].reduce(Rp,Mp);return Rp(t,{type:`move`,id:t.stack[t.stack.length-1],position:{x:470,y:150}})}})),$g,e_,t_=o((()=>{De(),We(),Xg(),Qg(),Xp(),$g=l(N()),e_=()=>(0,$g.jsx)(He,{children:(0,$g.jsx)(Te,{children:(0,$g.jsx)(Jp,{initial:Zg,children:(0,$g.jsx)(Yg,{})})})})}));s((()=>{var e=l(d()),t=_();t_();var n=l(N());(0,t.createRoot)(document.getElementById(`root`)).render((0,n.jsx)(e.StrictMode,{children:(0,n.jsx)(e_,{})}))}))();