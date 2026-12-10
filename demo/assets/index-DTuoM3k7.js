var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},s=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=s((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},ee=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function te(e,t){return E(e.type,t,e.props)}function D(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function O(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ne=/\/+/g;function re(e,t){return typeof e==`object`&&e&&e.key!=null?O(``+e.key):t.toString(36)}function ie(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ae(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ae(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+re(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(ne,`$&/`)+`/`),ae(o,r,i,``,function(e){return e})):o!=null&&(D(o)&&(o=te(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ne,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+re(a,u),c+=ae(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+re(a,u++),c+=ae(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ae(ie(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function k(e,t,n){if(e==null)return e;var r=[],i=0;return ae(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function oe(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var A=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function se(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,A)}catch(e){A(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function ce(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else se(ce.bind(null,e))}var le={map:k,forEach:function(e,t,n){k(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return k(e,function(){t++}),t},toArray:function(e){return k(e,function(e){return e})||[]},only:function(e){if(!D(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=le,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=ce,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ee.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ee.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=D,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:oe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=se,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.1`})),d=s(((e,t)=>{t.exports=u()})),f=s((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,te());else{var t=n(l);t!==null&&ne(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function ee(){return g?!0:!(e.unstable_now()-T<w)}function E(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ee());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ne(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?te():S=!1}}}var te;if(typeof y==`function`)te=function(){y(E)};else if(typeof MessageChannel<`u`){var D=new MessageChannel,O=D.port2;D.port1.onmessage=E,te=function(){O.postMessage(null)}}else te=function(){_(E,0)};function ne(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,ne(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,te()))),r},e.unstable_shouldYield=ee,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),p=s(((e,t)=>{t.exports=f()})),m=s((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),h=s(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=s((e=>{var t=p(),n=d(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function u(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f(e),t!==null)return t;e=e.sibling}return null}function m(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&m(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ee(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var E=Object.assign,te=Symbol.for(`react.element`),D=Symbol.for(`react.transitional.element`),O=Symbol.for(`react.portal`),ne=Symbol.for(`react.fragment`),re=Symbol.for(`react.strict_mode`),ie=Symbol.for(`react.profiler`),ae=Symbol.for(`react.consumer`),k=Symbol.for(`react.context`),oe=Symbol.for(`react.forward_ref`),A=Symbol.for(`react.suspense`),se=Symbol.for(`react.suspense_list`),ce=Symbol.for(`react.memo`),le=Symbol.for(`react.lazy`),ue=Symbol.for(`react.activity`),de=Symbol.for(`react.legacy_hidden`),fe=Symbol.for(`react.memo_cache_sentinel`),pe=Symbol.for(`react.view_transition`),me=Symbol.for(`react.recoverable`),he=Symbol.iterator;function ge(e){return typeof e!=`object`||!e?null:(e=he&&e[he]||e[`@@iterator`],typeof e==`function`?e:null)}var _e=Symbol.for(`react.client.reference`);function ve(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===_e?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ne:return`Fragment`;case ie:return`Profiler`;case re:return`StrictMode`;case A:return`Suspense`;case se:return`SuspenseList`;case ue:return`Activity`;case pe:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case O:return`Portal`;case k:return e.displayName||`Context`;case ae:return(e._context.displayName||`Context`)+`.Consumer`;case oe:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case ce:return t=e.displayName||null,t===null?ve(e.type)||`Memo`:t;case le:t=e._payload,e=e._init;try{return ve(e(t))}catch{}}return null}var ye=Array.isArray,j=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,M=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,be={pending:!1,data:null,method:null,action:null},xe=[],Se=-1;function Ce(e){return{current:e}}function we(e){0>Se||(e.current=xe[Se],xe[Se]=null,Se--)}function Te(e,t){Se++,xe[Se]=e.current,e.current=t}var Ee=Ce(null),De=Ce(null),Oe=Ce(null),ke=Ce(null);function Ae(e,t){switch(Te(Oe,t),Te(De,e),Te(Ee,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?dp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=dp(t),e=fp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}we(Ee),Te(Ee,e)}function je(){we(Ee),we(De),we(Oe)}function Me(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,Te(ke,e)),t=Ee.current;var n=fp(t,e.type);t!==n&&(Te(De,e),Te(Ee,n))}function Ne(e){De.current===e&&(we(Ee),we(De)),ke.current===e&&(we(ke),sh._currentValue=be)}var Pe,Fe;function Ie(e){if(Pe===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Pe=t&&t[1]||``,Fe=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Pe+e+Fe}var Le=!1;function Re(e,t){if(!e||Le)return``;Le=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Le=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ie(n):``}function ze(e,t){switch(e.tag){case 26:case 27:case 5:return Ie(e.type);case 16:return Ie(`Lazy`);case 13:return e.child!==t&&t!==null?Ie(`Suspense Fallback`):Ie(`Suspense`);case 19:return Ie(`SuspenseList`);case 0:case 15:return Re(e.type,!1);case 11:return Re(e.type.render,!1);case 1:return Re(e.type,!0);case 31:return Ie(`Activity`);case 30:return Ie(`ViewTransition`);default:return``}}function Be(e){try{var t=``,n=null;do t+=ze(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ve=Object.prototype.hasOwnProperty,He=t.unstable_scheduleCallback,Ue=t.unstable_cancelCallback,We=t.unstable_shouldYield,Ge=t.unstable_requestPaint,Ke=t.unstable_now,qe=t.unstable_getCurrentPriorityLevel,Je=t.unstable_ImmediatePriority,Ye=t.unstable_UserBlockingPriority,Xe=t.unstable_NormalPriority,Ze=t.unstable_LowPriority,Qe=t.unstable_IdlePriority,$e=t.log,et=t.unstable_setDisableYieldValue,tt=null,nt=null;function rt(e){if(typeof $e==`function`&&et(e),nt&&typeof nt.setStrictMode==`function`)try{nt.setStrictMode(tt,e)}catch{}}var it=Math.clz32?Math.clz32:st,at=Math.log,ot=Math.LN2;function st(e){return e>>>=0,e===0?32:31-(at(e)/ot|0)|0}var ct=256,lt=262144,ut=4194304;function dt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function ft(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=dt(n))):i=dt(o):i=dt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=dt(n))):i=dt(o)):i=dt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function pt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function mt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-it(n),i=1<<r;t|=e[r],n&=~i}return t}function ht(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function gt(){var e=ut;return ut<<=1,!(ut&62914560)&&(ut=4194304),e}function _t(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function vt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function yt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-it(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&bt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function bt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-it(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function xt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-it(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function St(e,t){var n=t&-t;return n=n&42?1:Ct(n),(n&(e.suspendedLanes|t))===0?n:0}function Ct(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function wt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Tt(){var e=M.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function Et(e,t){var n=M.p;try{return M.p=e,t()}finally{M.p=n}}var Dt=Math.random().toString(36).slice(2),Ot=`__reactFiber$`+Dt,kt=`__reactProps$`+Dt,At=`__reactContainer$`+Dt,jt=`__reactEvents$`+Dt,Mt=`__reactListeners$`+Dt,Nt=`__reactHandles$`+Dt,Pt=`__reactResources$`+Dt,Ft=`__reactMarker$`+Dt,It=`__reactLoad$`+Dt;function Lt(e){delete e[Ot],delete e[kt],delete e[Mt],delete e[Nt]}function Rt(e){var t;if(t=e[Ot])return t;for(var n=e.parentNode;n;){if(t=n[At]||n[Ot]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=pm(e);e!==null;){if(n=e[Ot])return n;e=pm(e)}return t}e=n,n=e.parentNode}return null}function zt(e){if(e=e[Ot]||e[At]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Bt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Vt(e){var t=e[Pt];return t||=e[Pt]={hoistableStyles:new Map,hoistableScripts:new Map}}function Ht(e){e[Ft]=!0}function Ut(e){e[It]=void 0}var Wt=new Set,Gt={};function Kt(e,t){qt(e,t),qt(e+`Capture`,t)}function qt(e,t){for(Gt[e]=t,e=0;e<t.length;e++)Wt.add(t[e])}var Jt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Yt={},Xt={};function N(e){return Ve.call(Xt,e)?!0:Ve.call(Yt,e)?!1:Jt.test(e)?Xt[e]=!0:(Yt[e]=!0,!1)}var P=!1;function Zt(){var e=P;return P=!1,e}function Qt(e,t,n){if(N(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function $t(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function en(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function tn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function nn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function rn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function an(e){if(!e._valueTracker){var t=nn(e)?`checked`:`value`;e._valueTracker=rn(e,t,``+e[t])}}function on(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=nn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var sn=/[\n"\\]/g;function cn(e){return e.replace(sn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function ln(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+tn(t)):e.value!==``+tn(t)&&(e.value=``+tn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):dn(e,tn(n)):o===`number`&&e.value==t?dn(e,tn(e.value)):dn(e,tn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+tn(s):e.removeAttribute(`name`)}function un(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){an(e);return}n=n==null?``:``+tn(n),t=t==null?n:``+tn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),an(e)}function dn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function fn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+tn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function pn(e,t,n){t!=null&&(t=``+tn(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+tn(n)}function mn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ye(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=tn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),an(e)}function hn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var gn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function F(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||gn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function _n(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,P=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(F(e,a,r),P=!0)}else for(var o in t)t.hasOwnProperty(o)&&F(e,o,t[o])}function vn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var yn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),bn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function xn(e){return bn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Sn(){}var Cn=null;function wn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Tn=null,En=null;function Dn(e){var t=zt(e);if(t&&(e=t.stateNode)){var n=e[kt]||null;switch(e=t.stateNode,t.type){case`input`:if(ln(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+cn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[kt]||null;if(!a)throw Error(i(90));ln(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&on(r)}break;case`textarea`:pn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&fn(e,!!n.multiple,t,!1)}}}var On=!1;function kn(e,t,n){if(On)return e(t,n);On=!0;try{return e(t)}finally{if(On=!1,(Tn!==null||En!==null)&&(Rd(),Tn&&(t=Tn,e=En,En=Tn=null,Dn(t),e)))for(t=0;t<e.length;t++)Dn(e[t])}}function An(e,t){var n=e.stateNode;if(n===null)return null;var r=n[kt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var jn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Mn=!1;if(jn)try{var Nn={};Object.defineProperty(Nn,"passive",{get:function(){Mn=!0}}),window.addEventListener(`test`,Nn,Nn),window.removeEventListener(`test`,Nn,Nn)}catch{Mn=!1}var Pn=null,Fn=null,In=null;function Ln(){if(In)return In;var e,t=Fn,n=t.length,r,i=`value`in Pn?Pn.value:Pn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return In=i.slice(e,1<r?1-r:void 0)}function Rn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function I(){return!0}function zn(){return!1}function L(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?I:zn,this.isPropagationStopped=zn,this}return E(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=I)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=I)},persist:function(){},isPersistent:I}),t}var Bn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vn=L(Bn),Hn=E({},Bn,{view:0,detail:0}),Un=L(Hn),Wn,R,Gn,Kn=E({},Hn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Gn&&(Gn&&e.type===`mousemove`?(Wn=e.screenX-Gn.screenX,R=e.screenY-Gn.screenY):R=Wn=0,Gn=e),Wn)},movementY:function(e){return`movementY`in e?e.movementY:R}}),qn=L(Kn),Jn=L(E({},Kn,{dataTransfer:0})),Yn=L(E({},Hn,{relatedTarget:0})),Xn=L(E({},Bn,{animationName:0,elapsedTime:0,pseudoElement:0})),Zn=L(E({},Bn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Qn=L(E({},Bn,{data:0})),$n={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},er={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},tr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function nr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=tr[e])?!!t[e]:!1}function rr(){return nr}var ir=L(E({},Hn,{key:function(e){if(e.key){var t=$n[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Rn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?er[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rr,charCode:function(e){return e.type===`keypress`?Rn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Rn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),ar=L(E({},Kn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),or=L(E({},Bn,{submitter:0})),sr=L(E({},Hn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rr})),cr=L(E({},Bn,{propertyName:0,elapsedTime:0,pseudoElement:0})),lr=L(E({},Kn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),ur=L(E({},Bn,{newState:0,oldState:0,source:0})),dr=[9,13,27,32],z=jn&&`CompositionEvent`in window,B=null;jn&&`documentMode`in document&&(B=document.documentMode);var fr=jn&&`TextEvent`in window&&!B,pr=jn&&(!z||B&&8<B&&11>=B),mr=` `,hr=!1;function gr(e,t){switch(e){case`keyup`:return dr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function _r(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var vr=!1;function yr(e,t){switch(e){case`compositionend`:return _r(t);case`keypress`:return t.which===32?(hr=!0,mr):null;case`textInput`:return e=t.data,e===mr&&hr?null:e;default:return null}}function br(e,t){if(vr)return e===`compositionend`||!z&&gr(e,t)?(e=Ln(),In=Fn=Pn=null,vr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return pr&&t.locale!==`ko`?null:t.data;default:return null}}var xr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!xr[e.type]:t===`textarea`}function Cr(e,t,n,r){Tn?En?En.push(r):En=[r]:Tn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Vn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var wr=null,Tr=null;function Er(e){Vf(e,0)}function Dr(e){if(on(Bt(e)))return e}function Or(e,t){if(e===`change`)return t}var kr=!1;if(jn){var V;if(jn){var Ar=`oninput`in document;if(!Ar){var jr=document.createElement(`div`);jr.setAttribute(`oninput`,`return;`),Ar=typeof jr.oninput==`function`}V=Ar}else V=!1;kr=V&&(!document.documentMode||9<document.documentMode)}function H(){wr&&(wr.detachEvent(`onpropertychange`,Mr),Tr=wr=null)}function Mr(e){if(e.propertyName===`value`&&Dr(Tr)){var t=[];Cr(t,Tr,e,wn(e)),kn(Er,t)}}function Nr(e,t,n){e===`focusin`?(H(),wr=t,Tr=n,wr.attachEvent(`onpropertychange`,Mr)):e===`focusout`&&H()}function Pr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Dr(Tr)}function Fr(e,t){if(e===`click`)return Dr(t)}function Ir(e,t){if(e===`input`||e===`change`)return Dr(t)}function U(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Lr=typeof Object.is==`function`?Object.is:U;function W(e,t){if(Lr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ve.call(t,i)||!Lr(e[i],t[i]))return!1}return!0}function Rr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function zr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Br(e,t){var n=zr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=zr(n)}}function Vr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Vr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Hr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Rr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Rr(e.document)}return t}function Ur(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Wr=jn&&`documentMode`in document&&11>=document.documentMode,Gr=null,Kr=null,qr=null,Jr=!1;function Yr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Jr||Gr==null||Gr!==Rr(r)||(r=Gr,`selectionStart`in r&&Ur(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),qr&&W(qr,r)||(qr=r,r=Jf(Kr,`onSelect`),0<r.length&&(t=new Vn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Gr)))}function Xr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Zr={animationend:Xr(`Animation`,`AnimationEnd`),animationiteration:Xr(`Animation`,`AnimationIteration`),animationstart:Xr(`Animation`,`AnimationStart`),transitionrun:Xr(`Transition`,`TransitionRun`),transitionstart:Xr(`Transition`,`TransitionStart`),transitioncancel:Xr(`Transition`,`TransitionCancel`),transitionend:Xr(`Transition`,`TransitionEnd`)},Qr={},$r={};jn&&($r=document.createElement(`div`).style,`AnimationEvent`in window||(delete Zr.animationend.animation,delete Zr.animationiteration.animation,delete Zr.animationstart.animation),`TransitionEvent`in window||delete Zr.transitionend.transition);function ei(e){if(Qr[e])return Qr[e];if(!Zr[e])return e;var t=Zr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in $r)return Qr[e]=t[n];return e}var ti=ei(`animationend`),ni=ei(`animationiteration`),ri=ei(`animationstart`),ii=ei(`transitionrun`),ai=ei(`transitionstart`),oi=ei(`transitioncancel`),si=ei(`transitionend`),ci=new Map,li=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);li.push(`scrollEnd`);function ui(e,t){ci.set(e,t),Kt(t,[e])}var di=0;function fi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=yd.identifierPrefix;var n=di++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function pi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Dd;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function mi(e,t){return e=pi(e),t=pi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var hi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},gi=[],_i=0,vi=0;function yi(){for(var e=_i,t=vi=_i=0;t<e;){var n=gi[t];gi[t++]=null;var r=gi[t];gi[t++]=null;var i=gi[t];gi[t++]=null;var a=gi[t];if(gi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ci(n,i,a)}}function bi(e,t,n,r){gi[_i++]=e,gi[_i++]=t,gi[_i++]=n,gi[_i++]=r,vi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function xi(e,t,n,r){return bi(e,t,n,r),wi(e)}function Si(e,t){return bi(e,null,null,t),wi(e)}function Ci(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-it(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function wi(e){if(50<Od)throw Od=0,kd=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ti={};function Ei(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Di(e,t,n,r){return new Ei(e,t,n,r)}function Oi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ki(e,t){var n=e.alternate;return n===null?(n=Di(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ai(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ji(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Oi(r)&&(s=1);else if(typeof r==`string`)s=Jm(e,n,Ee.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ue:return e=Di(31,n,t,a),e.elementType=ue,e.lanes=o,e;case ne:return Mi(n.children,a,o,t);case re:s=8,a|=24;break;case ie:return e=Di(12,n,t,a|2),e.elementType=ie,e.lanes=o,e;case A:return e=Di(13,n,t,a),e.elementType=A,e.lanes=o,e;case se:return e=Di(19,n,t,a),e.elementType=se,e.lanes=o,e;case de:case pe:return e=a|32,e=Di(30,n,t,e),e.elementType=pe,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case k:s=10;break e;case ae:s=9;break e;case oe:s=11;break e;case ce:s=14;break e;case le:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Di(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Mi(e,t,n,r){return e=Di(7,e,r,t),e.lanes=n,e}function Ni(e,t,n){return e=Di(6,e,null,t),e.lanes=n,e}function Pi(e){var t=Di(18,null,null,0);return t.stateNode=e,t}function Fi(e,t,n){return t=Di(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ii=new WeakMap;function Li(e,t){if(typeof e==`object`&&e){var n=Ii.get(e);return n===void 0?(t={value:e,source:t,stack:Be(t)},Ii.set(e,t),t):n}return{value:e,source:t,stack:Be(t)}}var Ri=[],zi=0,Bi=null,Vi=0,Hi=[],Ui=0,Wi=null,Gi=1,Ki=``;function qi(e,t){Ri[zi++]=Vi,Ri[zi++]=Bi,Bi=e,Vi=t}function Ji(e,t,n){Hi[Ui++]=Gi,Hi[Ui++]=Ki,Hi[Ui++]=Wi,Wi=e;var r=Gi;e=Ki;var i=32-it(r)-1;r&=~(1<<i),n+=1;var a=32-it(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Gi=1<<32-it(t)+i|n<<i|r,Ki=a+e}else Gi=1<<a|n<<i|r,Ki=e}function Yi(e){e.return!==null&&(qi(e,1),Ji(e,1,0))}function Xi(e){for(;e===Bi;)Bi=Ri[--zi],Ri[zi]=null,Vi=Ri[--zi],Ri[zi]=null;for(;e===Wi;)Wi=Hi[--Ui],Hi[Ui]=null,Ki=Hi[--Ui],Hi[Ui]=null,Gi=Hi[--Ui],Hi[Ui]=null}function Zi(e,t){Hi[Ui++]=Gi,Hi[Ui++]=Ki,Hi[Ui++]=Wi,Gi=t.id,Ki=t.overflow,Wi=e}var Qi=null,$i=null,G=!1,ea=null,ta=!1,na=Error(i(519));function ra(e){throw la(Li(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),na}function ia(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Ot]=e,t[kt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),un(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),mn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Sn),t=!0):t=!1,t||ra(e,!0)}function aa(e){for(Qi=e.return;Qi;)switch(Qi.tag){case 5:case 31:case 13:ta=!1;return;case 27:case 3:ta=!0;return;default:Qi=Qi.return}}function oa(e){if(e!==Qi)return!1;if(!G)return aa(e),G=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||mp(e.type,e.memoizedProps)),n=!n),n&&$i&&ra(e),aa(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));$i=fm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));$i=fm(e)}else t===27?(t=$i,Cp(e.type)?(e=dm,dm=null,$i=e):$i=t):$i=Qi?um(e.stateNode.nextSibling):null;return!0}function sa(){$i=Qi=null,G=!1}function ca(){var e=ea;return e!==null&&(dd===null?dd=e:dd.push.apply(dd,e),ea=null),e}function la(e){ea===null?ea=[e]:ea.push(e)}var ua=Ce(null),da=null,fa=null;function pa(e,t,n){Te(ua,t._currentValue),t._currentValue=n}function ma(e){e._currentValue=ua.current,we(ua)}function ha(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ga(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),ha(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),ha(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),ha(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function _a(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Lr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ke.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&ga(t,e,n,r),t.flags|=262144,e!==null}function va(e){for(e=e.firstContext;e!==null;){if(!Lr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ya(e){da=e,fa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ba(e){return Sa(da,e)}function xa(e,t){return da===null&&ya(e),Sa(e,t)}function Sa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},fa===null){if(e===null)throw Error(i(308));fa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else fa=fa.next=t;return n}var Ca=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},wa=t.unstable_scheduleCallback,Ta=t.unstable_NormalPriority,Ea={$$typeof:k,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Da(){return{controller:new Ca,data:new Map,refCount:0}}function Oa(e){e.refCount--,e.refCount===0&&wa(Ta,function(){e.controller.abort()})}function ka(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Aa=null;function ja(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ma=null,Na=0,Pa=0,Fa=null;function Ia(e,t){if(Ma===null){var n=Ma=[];Na=0,Pa=Pf(),Fa={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Na++,t.then(La,La),t}function La(){if(--Na===0&&(Aa=null,Ma!==null)){Fa!==null&&(Fa.status=`fulfilled`);var e=Ma;Ma=null,Pa=0,Fa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ra(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var za=j.S;j.S=function(e,t){if(md=Ke(),typeof t==`object`&&t&&typeof t.then==`function`&&Ia(e,t),Aa!==null)for(var n=bf;n!==null;)ka(n,Aa),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)ka(r,n),r=r.next;if(Pa!==0){r=Aa,r===null&&(r=Aa=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}za!==null&&za(e,t)};var Ba=Ce(null);function Va(){var e=Ba.current;return e===null?Y.pooledCache:e}function Ha(e,t){t===null?Te(Ba,Ba.current):Te(Ba,t.pool)}function Ua(){var e=Va();return e===null?null:{parent:Ea._currentValue,pool:e}}var Wa=Error(i(460)),Ga=Error(i(474)),Ka=Error(i(542)),qa={then:function(){}};function Ja(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ya(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Sn,Sn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,$a(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(Sn,Sn);else{if(e=Y,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,$a(e),e}throw Za=t,Wa}}function Xa(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Za=e,Wa):e}}var Za=null;function Qa(){if(Za===null)throw Error(i(459));var e=Za;return Za=null,e}function $a(e){if(e===Wa||e===Ka)throw Error(i(483))}var eo=null,to=0;function no(e){var t=to;return to+=1,eo===null&&(eo=[]),Ya(eo,e,t)}function ro(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function io(e,t){throw t.$$typeof===te?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function ao(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=ki(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ni(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ne?(e=d(e,t,n.props.children,r,n.key),ro(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===le&&Xa(i)===t.type)?(t=a(t,n.props),ro(t,n),t.return=e,t):(t=ji(n.type,n.key,n.props,null,e.mode,r),ro(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Fi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Mi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ni(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case D:return n=ji(t.type,t.key,t.props,null,e.mode,n),ro(n,t),n.return=e,n;case O:return t=Fi(t,e.mode,n),t.return=e,t;case le:return t=Xa(t),f(e,t,n)}if(ye(t)||ge(t))return t=Mi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,no(t),n);if(t.$$typeof===k)return f(e,xa(e,t),n);io(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case D:return n.key===i?l(e,t,n,r):null;case O:return n.key===i?u(e,t,n,r):null;case le:return n=Xa(n),p(e,t,n,r)}if(ye(n)||ge(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,no(n),r);if(n.$$typeof===k)return p(e,t,xa(e,n),r);io(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case D:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case O:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case le:return r=Xa(r),m(e,t,n,r,i)}if(ye(r)||ge(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,no(r),i);if(r.$$typeof===k)return m(e,t,n,xa(t,r),i);io(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),G&&qi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return G&&qi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),G&&qi(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),G&&qi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return G&&qi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),G&&qi(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===ne&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case D:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===ne){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),ro(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===le&&Xa(l)===r.type){n(e,r.sibling),c=a(r,o.props),ro(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===ne?(c=Mi(o.props.children,e.mode,c,o.key),ro(c,o),c.return=e,e=c):(c=ji(o.type,o.key,o.props,null,e.mode,c),ro(c,o),c.return=e,e=c)}return s(e);case O:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Fi(o,e.mode,c),c.return=e,e=c}return s(e);case le:return o=Xa(o),_(e,r,o,c)}if(ye(o))return h(e,r,o,c);if(ge(o)){if(l=ge(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,no(o),c);if(o.$$typeof===k)return _(e,r,xa(e,o),c);io(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Ni(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{to=0;var i=_(e,t,n,r);return eo=null,i}catch(t){if(t===Wa||t===Ka)throw t;var a=Di(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var oo=ao(!0),so=ao(!1),co=!1;function lo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function uo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function fo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function po(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,J&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=wi(e),Ci(e,null,n),t}return bi(e,r,t,n),wi(e)}function mo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xt(e,n)}}function ho(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var go=!1;function _o(){if(go){var e=Fa;if(e!==null)throw e}}function vo(e,t,n,r){go=!1;var i=e.updateQueue;co=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Z&f)===f:(r&f)===f){f!==0&&f===Pa&&(go=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=E({},d,f);break e;case 2:co=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),ad|=o,e.lanes=o,e.memoizedState=d}}function yo(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function bo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)yo(n[e],t)}var xo=Ce(null),So=Ce(0);function Co(e,t){e=rd,Te(So,e),Te(xo,t),rd=e|t.baseLanes}function wo(){Te(So,rd),Te(xo,xo.current)}function To(){rd=So.current,we(xo),we(So)}var Eo=Ce(null),Do=null;function Oo(e){var t=e.alternate;Te(No,No.current&1),Te(Eo,e),Do===null&&(t===null||xo.current!==null||t.memoizedState!==null)&&(Do=e)}function ko(e){Te(No,No.current),Te(Eo,e),Do===null&&(Do=e)}function Ao(e){e.tag===22?(Te(No,No.current),Te(Eo,e),Do===null&&(Do=e)):jo()}function jo(){Te(No,No.current),Te(Eo,Eo.current)}function Mo(e){we(Eo),Do===e&&(Do=null),we(No)}var No=Ce(0);function Po(e,t){Te(Eo,Eo.current),Te(No,t)}function Fo(e){we(No),we(Eo),Do===e&&(Do=null)}function Io(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||sm(n)||cm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Lo=0,K=null,Ro=null,zo=null,Bo=!1,Vo=!1,Ho=!1,Uo=0,Wo=0,Go=null,Ko=0;function qo(){throw Error(i(321))}function Jo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Lr(e[n],t[n]))return!1;return!0}function Yo(e,t,n,r,i,a){return Lo=a,K=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,j.H=e===null||e.memoizedState===null?fc:pc,Ho=!1,a=n(r,i),Ho=!1,Vo&&(a=Zo(t,n,r,i)),Xo(e),a}function Xo(e){j.H=dc;var t=Ro!==null&&Ro.next!==null;if(Lo=0,zo=Ro=K=null,Bo=!1,Wo=0,Go=null,t)throw Error(i(300));e===null||Ac||(e=e.dependencies,e!==null&&va(e)&&(Ac=!0))}function Zo(e,t,n,r){K=e;var a=0;do{if(Vo&&(Go=null),Wo=0,Vo=!1,25<=a)throw Error(i(301));if(a+=1,zo=Ro=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}j.H=mc,o=t(n,r)}while(Vo);return o}function Qo(){var e=j.H,t=e.useState()[0];return t=typeof t.then==`function`?as(t):t,e=e.useState()[0],(Ro===null?null:Ro.memoizedState)!==e&&(K.flags|=1024),t}function $o(){var e=Uo!==0;return Uo=0,e}function es(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ts(e){if(Bo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Bo=!1}Lo=0,zo=Ro=K=null,Vo=!1,Wo=Uo=0,Go=null}function ns(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return zo===null?K.memoizedState=zo=e:zo=zo.next=e,zo}function rs(){if(Ro===null){var e=K.alternate;e=e===null?null:e.memoizedState}else e=Ro.next;var t=zo===null?K.memoizedState:zo.next;if(t!==null)zo=t,Ro=e;else{if(e===null)throw K.alternate===null?Error(i(467)):Error(i(310));Ro=e,e={memoizedState:Ro.memoizedState,baseState:Ro.baseState,baseQueue:Ro.baseQueue,queue:Ro.queue,next:null},zo===null?K.memoizedState=zo=e:zo=zo.next=e}return zo}function is(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function as(e){var t=Wo;return Wo+=1,Go===null&&(Go=[]),e=Ya(Go,e,t),t=K,(zo===null?t.memoizedState:zo.next)===null&&(t=t.alternate,j.H=t===null||t.memoizedState===null?fc:pc),e}function os(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return as(e);if(e.$$typeof===me)return;if(e.$$typeof===k)return ba(e)}throw Error(i(438,String(e)))}function ss(e){var t=null,n=K.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=K.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=is(),K.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=fe;return t.index++,n}function cs(e,t){return typeof t==`function`?t(e):t}function ls(e){return us(rs(),Ro,e)}function us(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Lo&f)===f:(Z&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Pa&&(d=!0);else if((Lo&p)===p){u=u.next,p===Pa&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,K.lanes|=p,ad|=p;f=u.action,Ho&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,K.lanes|=f,ad|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Lr(o,e.memoizedState)&&(Ac=!0,d&&(n=Fa,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function ds(e){var t=rs(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Lr(o,t.memoizedState)||(Ac=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function fs(e,t,n){var r=K,a=rs(),o=G;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Lr((Ro||a).memoizedState,n);if(s&&(a.memoizedState=n,Ac=!0),a=a.queue,Ls(hs.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||zo!==null&&!!(zo.memoizedState.tag&1),Ms(e?9:8,{destroy:void 0},ms.bind(null,r,a,n,t),null),e){if(r.flags|=2048,Y===null)throw Error(i(349));o||Lo&127||ps(r,t,n)}return n}function ps(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=K.updateQueue,t===null?(t=is(),K.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ms(e,t,n,r){t.value=n,t.getSnapshot=r,gs(t)&&_s(e)}function hs(e,t,n){return n(function(){gs(t)&&_s(e)})}function gs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Lr(e,n)}catch{return!0}}function _s(e){var t=Si(e,2);t!==null&&Nd(t,e,2)}function vs(e){var t=ns();if(typeof e==`function`){var n=e;if(e=n(),Ho){rt(!0);try{n()}finally{rt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:cs,lastRenderedState:e},t}function ys(e,t,n,r){return e.baseState=n,us(e,Ro,typeof r==`function`?r:cs)}function bs(e,t,n,r,a){if(cc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};j.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,xs(t,o)):(o.next=n.next,t.pending=n.next=o)}}function xs(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=j.T,o={};o.types=a===null?null:a.types,j.T=o;try{var s=n(i,r),c=j.S;c!==null&&c(o,s),Ss(e,t,s)}catch(n){ws(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),j.T=a}}else try{a=n(i,r),Ss(e,t,a)}catch(n){ws(e,t,n)}}function Ss(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Cs(e,t,n)},function(n){return ws(e,t,n)}):Cs(e,t,n)}function Cs(e,t,n){t.status=`fulfilled`,t.value=n,Ts(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,xs(e,n)))}function ws(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ts(t),t=t.next;while(t!==r)}e.action=null}function Ts(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Es(e,t){return t}function Ds(e,t){if(G){var n=Y.formState;if(n!==null){e:{var r=K;if(G){if($i){t:{for(var i=$i,a=ta;i.nodeType!==8;)if(!a||(i=um(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){$i=um(i.nextSibling),r=i.data===`F!`;break e}}ra(r)}r=!1}r&&(t=n[0])}}return n=ns(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Es,lastRenderedState:t},n.queue=r,n=ac.bind(null,K,r),r.dispatch=n,r=vs(!1),a=sc.bind(null,K,!1,r.queue),r=ns(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=bs.bind(null,K,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Os(e){return ks(rs(),Ro,e)}function ks(e,t,n){if(t=us(e,t,Es)[0],e=ls(cs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=as(t)}catch(e){throw e===Wa?Ka:e}else r=t;t=rs();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(K.flags|=2048,Ms(9,{destroy:void 0},As.bind(null,i,n),null)),[r,a,e]}function As(e,t){e.action=t}function js(e){var t=rs(),n=Ro;if(n!==null)return ks(t,n,e);rs(),t=t.memoizedState,n=rs();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ms(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=K.updateQueue,t===null&&(t=is(),K.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Ns(){return rs().memoizedState}function Ps(e,t,n,r){var i=ns();K.flags|=e,i.memoizedState=Ms(1|t,{destroy:void 0},n,r===void 0?null:r)}function Fs(e,t,n,r){var i=rs();r=r===void 0?null:r;var a=i.memoizedState.inst;Ro!==null&&r!==null&&Jo(r,Ro.memoizedState.deps)?i.memoizedState=Ms(t,a,n,r):(K.flags|=e,i.memoizedState=Ms(1|t,a,n,r))}function Is(e,t){Ps(8390656,8,e,t)}function Ls(e,t){Fs(2048,8,e,t)}function Rs(e){K.flags|=4;var t=K.updateQueue;if(t===null)t=is(),K.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function zs(e){var t=rs().memoizedState;return Rs({ref:t,nextImpl:e}),function(){if(J&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Bs(e,t){return Fs(4,2,e,t)}function Vs(e,t){return Fs(4,4,e,t)}function Hs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Us(e,t,n){n=n==null?null:n.concat([e]),Fs(4,4,Hs.bind(null,t,e),n)}function Ws(){}function Gs(e,t){var n=rs();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Jo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ks(e,t){var n=rs();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Jo(t,r[1]))return r[0];if(r=e(),Ho){rt(!0);try{e()}finally{rt(!1)}}return n.memoizedState=[r,t],r}function qs(e,t,n){return n===void 0||Lo&0x40000000&&!(Z&261930)?e.memoizedState=t:(e.memoizedState=n,e=jd(),K.lanes|=e,ad|=e,n)}function Js(e,t,n,r){return Lr(n,t)?n:xo.current===null?!(Lo&106)||Lo&0x40000000&&!(Z&261930)?(Ac=!0,e.memoizedState=n):(e=jd(),K.lanes|=e,ad|=e,t):(e=qs(e,n,r),Lr(e,t)||(Ac=!0),e)}function Ys(e,t,n,r,i){var a=M.p;M.p=a!==0&&8>a?a:8;var o=j.T,s={};s.types=o===null?null:o.types,j.T=s,sc(e,!1,t,n);try{var c=i(),l=j.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?oc(e,t,Ra(c,r),Ad(e)):oc(e,t,r,Ad(e))}catch(n){oc(e,t,{then:function(){},status:`rejected`,reason:n},Ad())}finally{M.p=a,o!==null&&s.types!==null&&(o.types=s.types),j.T=o}}function Xs(){}function Zs(e,t,n,r){if(e.tag!==5)throw Error(i(476));Ys(e,Qs(e).queue,t,be,n===null?Xs:function(){return $s(e),n(r)})}function Qs(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:be,baseState:be,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:cs,lastRenderedState:be},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:cs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function $s(e){var t=Qs(e);t.next===null&&(t=e.alternate.memoizedState),oc(e,t.next.queue,{},Ad())}function ec(){return ba(sh)}function tc(){return rs().memoizedState}function nc(){return rs().memoizedState}function rc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Ad();e=fo(n);var r=po(t,e,n);r!==null&&(Nd(r,t,n),mo(r,t,n)),t={cache:Da()},e.payload=t;return}t=t.return}}function ic(e,t,n){var r=Ad();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},cc(e)?lc(t,n):(n=xi(e,t,n,r),n!==null&&(Nd(n,e,r),uc(n,t,r)))}function ac(e,t,n){oc(e,t,n,Ad())}function oc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(cc(e))lc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Lr(s,o))return bi(e,t,i,0),Y===null&&yi(),!1}catch{}if(n=xi(e,t,i,r),n!==null)return Nd(n,e,r),uc(n,t,r),!0}return!1}function sc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},cc(e)){if(t)throw Error(i(479))}else t=xi(e,n,r,2),t!==null&&Nd(t,e,2)}function cc(e){var t=e.alternate;return e===K||t!==null&&t===K}function lc(e,t){Vo=Bo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function uc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xt(e,n)}}var dc={readContext:ba,use:os,useCallback:qo,useContext:qo,useEffect:qo,useImperativeHandle:qo,useLayoutEffect:qo,useInsertionEffect:qo,useMemo:qo,useReducer:qo,useRef:qo,useState:qo,useDebugValue:qo,useDeferredValue:qo,useTransition:qo,useSyncExternalStore:qo,useId:qo,useHostTransitionStatus:qo,useFormState:qo,useActionState:qo,useOptimistic:qo,useMemoCache:qo,useCacheRefresh:qo,useEffectEvent:qo},fc={readContext:ba,use:os,useCallback:function(e,t){return ns().memoizedState=[e,t===void 0?null:t],e},useContext:ba,useEffect:Is,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Ps(4194308,4,Hs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ps(4194308,4,e,t)},useInsertionEffect:function(e,t){Ps(4,2,e,t)},useMemo:function(e,t){var n=ns();t=t===void 0?null:t;var r=e();if(Ho){rt(!0);try{e()}finally{rt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ns();if(n!==void 0){var i=n(t);if(Ho){rt(!0);try{n(t)}finally{rt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=ic.bind(null,K,e),[r.memoizedState,e]},useRef:function(e){var t=ns();return e={current:e},t.memoizedState=e},useState:function(e){e=vs(e);var t=e.queue,n=ac.bind(null,K,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ws,useDeferredValue:function(e,t){return qs(ns(),e,t)},useTransition:function(){var e=vs(!1);return e=Ys.bind(null,K,e.queue,!0,!1),ns().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=K,a=ns();if(G){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),Y===null)throw Error(i(349));Z&127||ps(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Is(hs.bind(null,r,o,e),[e]),r.flags|=2048,Ms(9,{destroy:void 0},ms.bind(null,r,o,n,t),null),n},useId:function(){var e=ns(),t=Y.identifierPrefix;if(G){var n=Ki,r=Gi;n=(r&~(1<<32-it(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Uo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Ko++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ec,useFormState:Ds,useActionState:Ds,useOptimistic:function(e){var t=ns();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=sc.bind(null,K,!0,n),n.dispatch=t,[e,t]},useMemoCache:ss,useCacheRefresh:function(){return ns().memoizedState=rc.bind(null,K)},useEffectEvent:function(e){var t=ns(),n={impl:e};return t.memoizedState=n,function(){if(J&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},pc={readContext:ba,use:os,useCallback:Gs,useContext:ba,useEffect:Ls,useImperativeHandle:Us,useInsertionEffect:Bs,useLayoutEffect:Vs,useMemo:Ks,useReducer:ls,useRef:Ns,useState:function(){return ls(cs)},useDebugValue:Ws,useDeferredValue:function(e,t){return Js(rs(),Ro.memoizedState,e,t)},useTransition:function(){var e=ls(cs)[0],t=rs().memoizedState;return[typeof e==`boolean`?e:as(e),t]},useSyncExternalStore:fs,useId:tc,useHostTransitionStatus:ec,useFormState:Os,useActionState:Os,useOptimistic:function(e,t){return ys(rs(),Ro,e,t)},useMemoCache:ss,useCacheRefresh:nc,useEffectEvent:zs},mc={readContext:ba,use:os,useCallback:Gs,useContext:ba,useEffect:Ls,useImperativeHandle:Us,useInsertionEffect:Bs,useLayoutEffect:Vs,useMemo:Ks,useReducer:ds,useRef:Ns,useState:function(){return ds(cs)},useDebugValue:Ws,useDeferredValue:function(e,t){var n=rs();return Ro===null?qs(n,e,t):Js(n,Ro.memoizedState,e,t)},useTransition:function(){var e=ds(cs)[0],t=rs().memoizedState;return[typeof e==`boolean`?e:as(e),t]},useSyncExternalStore:fs,useId:tc,useHostTransitionStatus:ec,useFormState:js,useActionState:js,useOptimistic:function(e,t){var n=rs();return Ro===null?(n.baseState=e,[e,n.queue.dispatch]):ys(n,Ro,e,t)},useMemoCache:ss,useCacheRefresh:nc,useEffectEvent:zs};function hc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:E({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var gc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ad(),i=fo(r);i.payload=t,n!=null&&(i.callback=n),t=po(e,i,r),t!==null&&(Nd(t,e,r),mo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ad(),i=fo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=po(e,i,r),t!==null&&(Nd(t,e,r),mo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ad(),r=fo(n);r.tag=2,t!=null&&(r.callback=t),t=po(e,r,n),t!==null&&(Nd(t,e,n),mo(t,e,n))}};function _c(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!W(n,r)||!W(i,a):!0}function vc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&gc.enqueueReplaceState(t,t.state,null)}function yc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=E({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function bc(e){hi(e)}function xc(e){console.error(e)}function Sc(e){hi(e)}function Cc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function wc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Tc(e,t,n){return n=fo(n),n.tag=3,n.payload={element:null},n.callback=function(){Cc(e,t)},n}function Ec(e){return e=fo(e),e.tag=3,e}function Dc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){wc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){wc(t,n,r),typeof i!=`function`&&(_d===null?_d=new Set([this]):_d.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Oc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&_a(t,n,a,!0),n=Eo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Do===null?Gd():n.alternate===null&&id===0&&(id=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===qa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===qa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Gd(),!1}if(G)return t=Eo.current,t===null?(r!==na&&(t=Error(i(423),{cause:r}),la(Li(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Li(r,n),a=Tc(e.stateNode,r,a),ho(e,a),id!==4&&(id=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==na&&(e=Error(i(422),{cause:r}),la(Li(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Li(o,n),ud===null?ud=[o]:ud.push(o),id!==4&&(id=2),t===null)return!0;r=Li(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Tc(n.stateNode,r,e),ho(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(_d===null||!_d.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Ec(a),Dc(a,e,n,r),ho(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var kc=Error(i(461)),Ac=!1;function jc(e,t,n,r){t.child=e===null?so(t,null,n,r):oo(t,e.child,n,r)}function Mc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ya(t),r=Yo(e,t,n,o,a,i),s=$o(),e!==null&&!Ac?(es(e,t,i),ol(e,t,i)):(G&&s&&Yi(t),t.flags|=1,jc(e,t,r,i),t.child)}function Nc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Oi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Pc(e,t,a,r,i)):(e=ji(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!sl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?W:n,n(o,r)&&e.ref===t.ref)return ol(e,t,i)}return t.flags|=1,e=ki(a,r),e.ref=t.ref,e.return=t,t.child=e}function Pc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(W(a,r)&&e.ref===t.ref){if(Ac=!1,t.pendingProps=r=a,sl(e,i))e.flags&131072&&(Ac=!0);else return t.lanes=e.lanes,ol(e,t,i)}}return Hc(e,t,n,r,i)}function Fc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Lc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ha(t,a===null?null:a.cachePool),a===null?wo():Co(t,a),Ao(t);else return r=t.lanes=536870912,Lc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ha(t,null),wo(),jo()):(Ha(t,a.cachePool),Co(t,a),jo(),t.memoizedState=null);return jc(e,t,i,n),t.child}function Ic(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Lc(e,t,n,r,i){var a=Va();return a=a===null?null:{parent:Ea._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ha(t,null),wo(),Ao(t),e!==null&&_a(e,t,r,!0),t.childLanes=i,null}function Rc(e,t){return t=Zc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function zc(e,t,n){return oo(t,e.child,null,n),e=Rc(t,t.pendingProps),e.flags|=2,Mo(t),t.memoizedState=null,e}function Bc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(G){if(r.mode===`hidden`)return e=Rc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ic(null,e);if(ko(t),(e=$i)?(e=om(e,ta),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Wi===null?null:{id:Gi,overflow:Ki},retryLane:536870912,hydrationErrors:null},n=Pi(e),n.return=t,t.child=n,Qi=t,$i=null)):e=null,e===null)throw ra(t);return t.lanes=536870912,null}return Rc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(ko(t),a){if(t.flags&256)t.flags&=-257,t=zc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Ac||_a(e,t,n,!1),a=(n&e.childLanes)!==0,Ac||a){if(xo.current===null){if(r=Y,r!==null&&(s=St(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Si(e,s),Nd(r,e,s),kc;Gd()}t=zc(e,t,n)}else e=o.treeContext,$i=um(s.nextSibling),Qi=t,G=!0,ea=null,ta=!1,e!==null&&Zi(t,e),t=Rc(t,r),t.flags|=0x8001000;return t}return e=ki(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Vc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Hc(e,t,n,r,i){return ya(t),n=Yo(e,t,n,r,void 0,i),r=$o(),e!==null&&!Ac?(es(e,t,i),ol(e,t,i)):(G&&r&&Yi(t),t.flags|=1,jc(e,t,n,i),t.child)}function Uc(e,t,n,r,i,a){return ya(t),t.updateQueue=null,n=Zo(t,r,n,i),Xo(e),r=$o(),e!==null&&!Ac?(es(e,t,a),ol(e,t,a)):(G&&r&&Yi(t),t.flags|=1,jc(e,t,n,a),t.child)}function Wc(e,t,n,r,i){if(ya(t),t.stateNode===null){var a=Ti,o=n.contextType;typeof o==`object`&&o&&(a=ba(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=gc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},lo(t),o=n.contextType,a.context=typeof o==`object`&&o?ba(o):Ti,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(hc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&gc.enqueueReplaceState(a,a.state,null),vo(t,r,a,i),_o(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=yc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ti,typeof u==`object`&&u&&(o=ba(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&vc(t,a,r,o),co=!1;var f=t.memoizedState;a.state=f,vo(t,r,a,i),_o(),l=t.memoizedState,s||f!==l||co?(typeof d==`function`&&(hc(t,n,d,r),l=t.memoizedState),(c=co||_c(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,uo(e,t),o=t.memoizedProps,u=yc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ti,typeof l==`object`&&l&&(c=ba(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&vc(t,a,r,c),co=!1,f=t.memoizedState,a.state=f,vo(t,r,a,i),_o();var p=t.memoizedState;o!==d||f!==p||co||e!==null&&e.dependencies!==null&&va(e.dependencies)?(typeof s==`function`&&(hc(t,n,s,r),p=t.memoizedState),(u=co||_c(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&va(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Vc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=oo(t,e.child,null,i),t.child=oo(t,null,n,i)):jc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=ol(e,t,i),e}function Gc(e,t,n,r){return sa(),t.flags|=256,jc(e,t,n,r),t.child}var Kc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function qc(e){return{baseLanes:e,cachePool:Ua()}}function Jc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=cd),e}function Yc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(No.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(G){if(i?Oo(t):jo(),(e=$i)?(e=om(e,ta),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Wi===null?null:{id:Gi,overflow:Ki},retryLane:536870912,hydrationErrors:null},n=Pi(e),n.return=t,t.child=n,Qi=t,$i=null)):e=null,e===null)throw ra(t);return t.lanes=cm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(jo(),i=t.mode,a=Zc({mode:`hidden`,children:a},i),r=Mi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=qc(n),r.childLanes=Jc(e,o,n),t.memoizedState=Kc,Ic(null,r)):(Oo(t),Xc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return $c(e,t,a,o,r,c,s,n)}return i?(jo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=ki(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Mi(i,a,n,null),i.flags|=2):i=ki(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Ic(null,r),r=t.child,i=e.child.memoizedState,i===null?i=qc(n):(a=i.cachePool,a===null?a=Ua():(s=Ea._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Jc(e,o,n),t.memoizedState=Kc,Ic(e.child,r)):(Oo(t),n=e.child,e=n.sibling,n=ki(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Xc(e,t){return t=Zc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Zc(e,t){return e=Di(22,e,null,t),e.lanes=0,e}function Qc(e,t,n){return oo(t,e.child,null,n),e=Xc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function $c(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Oo(t),t.flags&=-257,Qc(e,t,c)):t.memoizedState===null?(jo(),o=a.fallback,s=t.mode,a=Zc({mode:`visible`,children:a.children},s),o=Mi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,oo(t,e.child,null,c),a=t.child,a.memoizedState=qc(c),a.childLanes=Jc(e,r,c),t.memoizedState=Kc,Ic(null,a)):(jo(),t.child=e.child,t.flags|=128,null);if(Oo(t),cm(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,la({value:a,source:null,stack:null})),Qc(e,t,c)}if(Ac||_a(e,t,c,!1),r=(c&e.childLanes)!==0,Ac||r){if(xo.current!==null)return Qc(e,t,c);if(r=Y,r!==null&&(a=St(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Si(e,a),Nd(r,e,a),kc;return sm(o)||Gd(),Qc(e,t,c)}return sm(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,$i=um(o.nextSibling),Qi=t,G=!0,ea=null,ta=!1,e!==null&&Zi(t,e),t=Xc(t,a.children),t.flags|=0x8001000,t)}function el(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ha(e.return,t,n)}function tl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Io(n)===null&&(t=e),e=e.sibling}return t}function nl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function rl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function il(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=No.current;if(t.flags&128)return Po(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Po(t,o),i===`backwards`&&e!==null?(rl(e),jc(e,t,r,n),rl(e)):jc(e,t,r,n),r=G?Vi:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&el(e,n,t);else if(e.tag===19)el(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=tl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,rl(t)),nl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Io(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}nl(t,!0,n,null,a,r);break;case`together`:nl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=tl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),nl(t,!1,i,n,a,r)}return t.child}function al(e,t,n){var r=t.pendingProps;return pa(t,t.type,r.value),jc(e,t,r.children,n),t.child}function ol(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ad|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(_a(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=ki(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ki(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function sl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&va(e)))}function cl(e,t,n){switch(t.tag){case 3:Ae(t,t.stateNode.containerInfo),pa(t,Ea,e.memoizedState.cache),sa();break;case 27:case 5:Me(t);break;case 4:Ae(t,t.stateNode.containerInfo);break;case 10:pa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ko(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Oo(t),t.flags|=128,null;r=_a(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Yc(e,t,n):(Oo(t),e=ol(e,t,n),e===null?null:e.sibling)}Oo(t);break;case 19:if(t.flags&128)return il(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(_a(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return il(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Po(t,No.current),r)break;return null;case 22:return t.lanes=0,Fc(e,t,n,t.pendingProps);case 24:pa(t,Ea,e.memoizedState.cache)}return ol(e,t,n)}function ll(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Ac=!0;else{if(!sl(e,n)&&!(t.flags&128))return Ac=!1,cl(e,t,n);Ac=!!(e.flags&131072)}}else Ac=!1,G&&t.flags&1048576&&Ji(t,Vi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=Xa(t.elementType),t.type=e,typeof e==`function`)Oi(e)?(r=yc(e,r),t.tag=1,t=Wc(null,t,e,r,n)):(t.tag=0,t=Hc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===oe){t.tag=11,t=Mc(null,t,e,r,n);break e}if(a===ce){t.tag=14,t=Nc(null,t,e,r,n);break e}if(a===k){t.tag=10,t.type=e,t=al(null,t,n);break e}}throw t=ve(e)||e,Error(i(306,t,``))}}return t;case 0:return Hc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=yc(r,t.pendingProps),Wc(e,t,r,a,n);case 3:e:{if(Ae(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,uo(e,t),vo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,pa(t,Ea,r),r!==o.cache&&ga(t,[Ea],n,!0),_o(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Gc(e,t,r,n);break e}if(r!==a){a=Li(Error(i(424)),t),la(a),t=Gc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,$i=um(e.firstChild),Qi=t,G=!0,ea=null,ta=!0,n=so(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(sa(),r===a){t=ol(e,t,n);break e}jc(e,t,r,n)}t=t.child}return t;case 26:return Vc(e,t),e===null?(n=Pm(t.type,null,t.pendingProps,null))?t.memoizedState=n:G||(t.stateNode=pp(t.type,t.pendingProps,Oe.current,t)):t.memoizedState=Pm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Me(t),e===null&&G&&(r=t.stateNode=gm(t.type,t.pendingProps,Oe.current),Qi=t,ta=!0,a=$i,Cp(t.type)?(dm=a,$i=um(r.firstChild)):$i=a),jc(e,t,t.pendingProps.children,n),Vc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&G&&((a=r=$i)&&(r=im(r,t.type,t.pendingProps,ta),r===null?a=!1:(t.stateNode=r,Qi=t,$i=um(r.firstChild),ta=!1,a=!0)),a||ra(t)),Me(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,mp(a,o)?r=null:s!==null&&mp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Yo(e,t,Qo,null,null,n),sh._currentValue=a),Vc(e,t),jc(e,t,r,n),t.child;case 6:return e===null&&G&&((e=n=$i)&&(n=am(n,t.pendingProps,ta),n===null?e=!1:(t.stateNode=n,Qi=t,$i=null,e=!0)),e||ra(t)),null;case 13:return Yc(e,t,n);case 4:return Ae(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=oo(t,null,r,n):jc(e,t,r,n),t.child;case 11:return Mc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Vc(e,t),jc(e,t,r,n),t.child;case 8:case 12:return jc(e,t,t.pendingProps.children,n),t.child;case 10:return al(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,ya(t),a=ba(a),r=r(a),t.flags|=1,jc(e,t,r,n),t.child;case 14:return Nc(e,t,t.type,t.pendingProps,n);case 15:return Pc(e,t,t.type,t.pendingProps,n);case 19:return il(e,t,n);case 31:return Bc(e,t,n);case 22:return Fc(e,t,n,t.pendingProps);case 24:return ya(t),r=ba(Ea),e===null?(a=Va(),a===null&&(a=Y,o=Da(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},lo(t),pa(t,Ea,a)):((e.lanes&n)!==0&&(uo(e,t),vo(t,null,null,n),_o()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,pa(t,Ea,r),r!==a.cache&&ga(t,[Ea],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),pa(t,Ea,r))),jc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:G&&Yi(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Vc(e,t),jc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function ul(e){e.flags|=4}function dl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Ym(t,r):Ym(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Hd())e.flags|=8192;else throw Za=qa,Ga}}else e.flags&=-16777217}function fl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Xm(t)){if(Hd())e.flags|=8192;else throw Za=qa,Ga}}function pl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:gt(),e.lanes|=t,ld|=t)}function ml(e,t){if(!G)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function hl(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function gl(e,t,n){var r=t.pendingProps;switch(Xi(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return hl(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ma(Ea),je(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(oa(t)?ul(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ca())),hl(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(ul(t),o===null?(hl(t),dl(t,a,null,r,n)):(hl(t),fl(t,o))):o?o===e.memoizedState?(hl(t),t.flags&=-16777217):(ul(t),hl(t),fl(t,o)):(e=e.memoizedProps,e!==r&&ul(t),hl(t),dl(t,a,e,r,n)),null;case 27:if(Ne(t),n=Oe.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ul(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return hl(t),t.subtreeFlags&=-33554433,null}e=Ee.current,oa(t)?ia(t,e):(e=gm(a,r,n),t.stateNode=e,ul(t))}return hl(t),t.subtreeFlags&=-33554433,null;case 5:if(Ne(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ul(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return hl(t),t.subtreeFlags&=-33554433,null}if(o=Ee.current,oa(t))ia(t,o);else{var s=up(Oe.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Ot]=t,o[kt]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,rp(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&ul(t)}}return hl(t),t.subtreeFlags&=-33554433,dl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&ul(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Oe.current,oa(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Qi,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Ot]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ra(t,!0)}else e=up(e).createTextNode(r),e[Ot]=t,t.stateNode=e}return hl(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=oa(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Ot]=t}else sa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;hl(t),e=!1}else n=ca(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Mo(t),t):(Mo(t),null);if(t.flags&128)throw Error(i(558))}return hl(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=oa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Ot]=t}else sa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;hl(t),a=!1}else a=ca(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Mo(t),t):(Mo(t),null)}return Mo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),pl(t,t.updateQueue),hl(t),null);case 4:return je(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,hl(t),null;case 10:return ma(t.type),hl(t),null;case 19:if(Fo(t),r=t.memoizedState,r===null)return hl(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)ml(r,!1);else{if(id!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Io(e),o!==null){for(t.flags|=128,ml(r,!1),e=o.updateQueue,t.updateQueue=e,pl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ai(n,e),n=n.sibling;return Po(t,No.current&1|2),G&&qi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ke()>hd&&(t.flags|=128,a=!0,ml(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Io(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,pl(t,e),ml(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!G)return hl(t),null}else 2*Ke()-r.renderingStartTime>hd&&n!==536870912&&(t.flags|=128,a=!0,ml(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ke(),e.sibling=null,o=No.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||G?Po(t,o):(n=o,Te(Eo,t),Te(No,n),Do===null&&(Do=t)),G&&qi(t,r.treeForkCount),e}return hl(t),null;case 22:case 23:return Mo(t),To(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(hl(t),t.subtreeFlags&6&&(t.flags|=8192)):hl(t),n=t.updateQueue,n!==null&&pl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&we(Ba),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ma(Ea),hl(t),null;case 25:return null;case 30:return t.flags|=33554432,hl(t),null}throw Error(i(156,t.tag))}function _l(e,t){switch(Xi(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ma(Ea),je(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ne(t),null;case 31:if(t.memoizedState!==null){if(Mo(t),t.alternate===null)throw Error(i(340));sa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Mo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));sa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Fo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return je(),null;case 10:return ma(t.type),null;case 22:case 23:return Mo(t),To(),e!==null&&we(Ba),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ma(Ea),null;default:return null}}function vl(e,t){switch(Xi(t),t.tag){case 3:ma(Ea),je();break;case 26:case 27:case 5:Ne(t);break;case 4:je();break;case 31:t.memoizedState!==null&&Mo(t);break;case 13:Mo(t);break;case 19:Fo(t);break;case 10:ma(t.type);break;case 22:case 23:Mo(t),To(),e!==null&&we(Ba);break;case 24:ma(Ea)}}function yl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){pf(t,t.return,e)}}function bl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){pf(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){pf(t,t.return,e)}}function xl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{bo(t,n)}catch(t){pf(e,e.return,t)}}}function Sl(e,t,n){n.props=yc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){pf(e,t,n)}}function Cl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=fi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Fp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Ip(e);m(e.child,!1,$p,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){pf(e,t,n)}}function wl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){pf(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){pf(e,t,n)}else n.current=null}}function Tl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)tm(e.stateNode,t[n])}function El(e){for(var t=e.return;t!==null&&(kl(t)&&tm(e.stateNode,t.stateNode),!Ol(t));)t=t.return}function Dl(e){for(var t=e.return;t!==null&&(kl(t)&&nm(e.stateNode,t.stateNode),!Ol(t));)t=t.return}function Ol(e){return e.tag===5||e.tag===3||e.tag===27}function kl(e){return e&&e.tag===7&&e.stateNode!==null}function Al(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){pf(e,e.return,t)}}function jl(e,t,n){try{var r=e.stateNode;ap(r,e.type,n,t),r[kt]=t}catch(t){pf(e,e.return,t)}}function Ml(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Cp(e.type)||e.tag===4}function Nl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ml(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Cp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Pl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Sn)),Tl(e,r),P=!0;else if(i!==4&&(i===27&&(Tl(e,r),r=null,Cp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Pl(e,t,n,r),e=e.sibling;e!==null;)Pl(e,t,n,r),e=e.sibling}function Fl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Tl(e,r),P=!0;else if(i!==4&&(i===27&&(Tl(e,r),r=null,Cp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Fl(e,t,n,r),e=e.sibling;e!==null;)Fl(e,t,n,r),e=e.sibling}function Il(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);rp(t,r,n),t[Ot]=e,t[kt]=n}catch(t){pf(e,e.return,t)}}var Ll=!1,Rl=null;function zl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Ll=!0)}var Bl=null;function Vl(){var e=Bl;return Bl=null,e}var Hl=0;function Ul(e,t,n,r,i){return Hl=0,Wl(e.child,t,n,r,i)}function Wl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=kp(o);r.push(s),s.view&&(a=!0)}else a||kp(o).view&&(a=!0);Ll=!0,Ep(o,Hl===0?t:t+`_`+Hl,n),Hl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Wl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Gl(e,t){for(;e!==null;)e.tag===5?Dp(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Gl(e.child,t),e=e.sibling}function Kl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Kl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=mi(t.default,t.share),t!==`none`&&(Ul(e,n,t,null,!1)||Gl(e.child,!1))}e=e.sibling}}function ql(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=fi(r,n),a=mi(r.default,n.paired?r.share:r.enter);a===`none`?Kl(e):Ul(e,i,a,null,!1)?(Kl(e),n.paired||t||Md(e,r.onEnter)):Gl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ql(e,t),e=e.sibling;else Kl(e)}function Jl(e){if(Rl!==null&&Rl.size!==0){var t=Rl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=mi(n.default,n.share);if(a!==`none`&&(Ul(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Md(e,n.onShare)):Gl(e.child,!1)),t.delete(r),t.size===0)break}}}Jl(e)}e=e.sibling}}}function Yl(e){if(e.tag===30){var t=e.memoizedProps,n=fi(t,e.stateNode),r=Rl===null?void 0:Rl.get(n),i=mi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Ul(e,n,i,null,!1)?r===void 0?Md(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Rl.delete(n),Md(e,t.onShare)):Gl(e.child,!1)),Rl!==null&&Jl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Yl(e),e=e.sibling;else Rl!==null&&Jl(e)}function Xl(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=fi(t,e.stateNode);t=mi(t.default,t.update),e.flags&=-5,t!==`none`&&Ul(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Xl(e);e=e.sibling}}function Zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Gl(e.child,!1))}Zl(e)}e=e.sibling}}function Ql(e){if(e.tag===30)e.stateNode.paired=null,Gl(e.child,!1),Zl(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e),e=e.sibling;else Zl(e)}function $l(e){for(e=e.child;e!==null;)e.tag===30?Gl(e.child,!1):e.subtreeFlags&33554432&&$l(e),e=e.sibling}function eu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Hl<a.length){var l=a[Hl],u=kp(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Ep(c,Hl===0?n:n+`_`+Hl,i),s&&e.flags&4||(Bl===null&&(Bl=[]),Bl.push(c,Hl===0?r:r+`_`+Hl,t.memoizedProps)),Hl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:eu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function tu(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=fi(n,r),a=mi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Ap)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Hl=0,i=eu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Md(e,n.onUpdate))}else e.subtreeFlags&33554432&&tu(e,t);e=e.sibling}}var nu=!1,ru=!1,iu=!1,au=!1,ou=typeof WeakSet==`function`?WeakSet:Set,su=null,cu=!1,lu=!1,uu=!1,du=!1;function fu(e,t,n){if(e=e.containerInfo,cp=gh,e=Hr(e),Ur(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(lp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,su=t,t=n?9270:1024;su!==null;){if(e=su,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Yl(r[a]);if(e.alternate===null&&e.flags&2)n&&zl(e),pu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Yl(r),pu(n);continue}if(r!==null&&r.memoizedState!==null){n&&zl(e),pu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,su=r):(n&&Xl(e),pu(n))}}Rl=null}function pu(e){for(;su!==null;){var t=su,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=yc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){pf(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)rm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:rm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=fi(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=mi(a.default,a.update),a!==`none`&&Ul(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,su=r;break}su=t.return}}function mu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Nu(e,n),r&4&&yl(5,n);break;case 1:if(Nu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){pf(n,n.return,e)}else{var i=yc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){pf(n,n.return,e)}}}r&64&&xl(n),r&512&&Cl(n,n.return);break;case 3:if(Nu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{bo(e,t)}catch(e){pf(n,n.return,e)}}break;case 27:t===null&&r&4&&Il(n);case 26:case 5:Nu(e,n),t===null&&r&4&&Al(n),r&512&&Cl(n,n.return);break;case 12:Nu(e,n);break;case 31:Nu(e,n),r&4&&Su(e,n);break;case 13:Nu(e,n),r&4&&Cu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),lm(e,n))));break;case 22:if(r=n.memoizedState!==null||nu,!r){var a=t!==null&&t.memoizedState!==null||ru;t=nu,i=ru,nu=r,(ru=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Fu(e,n,r)):Nu(e,n),nu=t,ru=i}break;case 30:Nu(e,n),r&512&&Cl(n,n.return);break;case 7:r&512&&Cl(n,n.return);default:Nu(e,n)}}function hu(e,t){for(e=e.child;e!==null;)gu(e,t),e=e.sibling}function gu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){pf(e,e.return,t)}_u(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,P=!0}catch(t){pf(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?Tp(s,!0):Tp(e.stateNode,!1)}catch(t){pf(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&hu(e,t);break;default:hu(e,t)}}function _u(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:gu(n,r);break e;case 22:n.memoizedState===null&&_u(n,r);break e;default:_u(n,r)}}e=e.sibling}}function vu(e){var t=e.alternate;t!==null&&(e.alternate=null,vu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Lt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var yu=null,bu=!1;function xu(e,t,n){for(n=n.child;n!==null;)q(e,t,n),n=n.sibling}function q(e,t,n){if(nt&&typeof nt.onCommitFiberUnmount==`function`)try{nt.onCommitFiberUnmount(tt,n)}catch{}switch(n.tag){case 26:ru||wl(n,t),xu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!ru&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ru||wl(n,t),Dl(n);var r=yu,i=bu;Cp(n.type)&&(yu=n.stateNode,bu=!1),xu(e,t,n),_m(n.stateNode,n.type,n.memoizedProps),yu=r,bu=i;break;case 5:ru||wl(n,t),Dl(n);case 6:if(n.tag===6&&Dl(n),r=yu,i=bu,yu=null,xu(e,t,n),yu=r,bu=i,yu!==null){if(bu)try{(yu.nodeType===9?yu.body:yu.nodeName===`HTML`?yu.ownerDocument.body:yu).removeChild(n.stateNode),P=!0}catch(e){pf(n,t,e)}else try{yu.removeChild(n.stateNode),P=!0}catch(e){pf(n,t,e)}}break;case 18:yu!==null&&(bu?(e=yu,wp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):wp(yu,n.stateNode));break;case 4:r=yu,i=bu,yu=n.stateNode.containerInfo,bu=!0,xu(e,t,n),yu=r,bu=i;break;case 0:case 11:case 14:case 15:bl(2,n,t),ru||bl(4,n,t),xu(e,t,n);break;case 1:ru||(wl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Sl(n,t,r)),xu(e,t,n);break;case 21:xu(e,t,n);break;case 22:ru=(r=ru)||n.memoizedState!==null,xu(e,t,n),ru=r;break;case 30:wl(n,t),xu(e,t,n);break;case 7:ru||wl(n,t),xu(e,t,n);break;default:xu(e,t,n)}}function Su(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){pf(t,t.return,e)}}}function Cu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){pf(t,t.return,e)}}function wu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new ou),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new ou),t;default:throw Error(i(435,e.tag))}}function Tu(e,t){var n=wu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Eu(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Cp(l.type)){yu=l.stateNode,bu=!1;break e}break;case 5:yu=l.stateNode,bu=!1;break e;case 3:case 4:yu=l.stateNode.containerInfo,bu=!0;break e}l=l.return}if(yu===null)throw Error(i(160));q(s,c,o),yu=null,bu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Ou(t,e,n),t=t.sibling}var Du=null;function Ou(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Eu(t,e,n),ku(e),a&4&&(bl(3,e,e.return),yl(3,e),bl(5,e,e.return));break;case 1:Eu(t,e,n),ku(e),a&512&&(ru||r===null||wl(r,r.return)),a&64&&nu&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Du,Eu(t,e,n),ku(e),a&512&&(ru||r===null||wl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(nu)e.stateNode=pp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Ft]||r[Ot]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),rp(r,t,n),r[Ot]=e,Ht(r),t=r;break e;case`link`:if(o=Km(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),rp(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Km(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),rp(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Ot]=e,Ht(r),t=r}e.stateNode=t}}else nu||qm(o,e.type,e.stateNode)}else e.stateNode=Vm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&jl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||ru||t.parentNode.removeChild(t)):a.count--,n===null?nu||qm(o,e.type,e.stateNode):Vm(o,n,e.memoizedProps))}break;case 27:Eu(t,e,n),ku(e),a&512&&(ru||r===null||wl(r,r.return)),r!==null&&a&4&&jl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=iu,iu=!1,Eu(t,e,n),iu=o,ku(e),a&512&&(ru||r===null||wl(r,r.return)),e.flags&32){t=e.stateNode;try{hn(t,``),P=!0}catch(t){pf(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,jl(e,t,r===null?t:r.memoizedProps)),a&1024&&(au=!0);break;case 6:if(Eu(t,e,n),ku(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,P=!0}catch(t){pf(e,e.return,t)}}break;case 3:if(P=!1,Gm=null,o=Du,Du=xm(t.containerInfo),Eu(t,e,n),Du=o,ku(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){pf(e,e.return,t)}au&&(au=!1,Au(e)),P=!1;break;case 4:a=iu,iu=nu,r=Zt(),o=Du,Du=xm(e.stateNode.containerInfo),Eu(t,e,n),ku(e),Du=o,P&&lu&&(uu=!0),P=r,iu=a;break;case 12:Eu(t,e,n),ku(e);break;case 31:Eu(t,e,n),ku(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Tu(e,t)));break;case 13:Eu(t,e,n),ku(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(pd=Ke()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Tu(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=nu,l=ru,u=iu;nu=c||o,iu=u||o,ru=l||s,Eu(t,e,n),ru=l,iu=u,nu=c,ku(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||nu||ru||(t=s||ru,n=nu,r=ru,nu=o||nu,ru=t,Pu(e,2),nu=n,ru=r),!o&&iu||hu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Tu(e,n))));break;case 19:Eu(t,e,n),ku(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Tu(e,t)));break;case 30:a&512&&(ru||r===null||wl(r,r.return)),a=Zt(),o=lu,s=(n&335544064)===n,c=e.memoizedProps,lu=s&&mi(c.default,c.update)!==`none`,Eu(t,e,n),ku(e),s&&r!==null&&P&&(e.flags|=4),lu=o,P=a;break;case 21:break;case 7:a&512&&(ru||r===null||wl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Eu(t,e,n),ku(e)}}function ku(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ml(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(kl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Ol(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Fl(e,Nl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(hn(l,``),n.flags&=-33),Fl(e,Nl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Pl(e,Nl(e),u,s);break;default:throw Error(i(161))}}catch(t){pf(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Au(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Au(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function ju(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Mu(t,e),t=t.sibling;else tu(t,!1)}function Mu(e,t){var n=e.alternate;if(n===null)ql(e,!1);else switch(e.tag){case 3:if(du=cu=!1,Vl(),ju(t,e),!cu&&!uu){if(e=Bl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Dp(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),du=!0}Bl=null;break;case 5:ju(t,e);break;case 4:r=cu,cu=!1,ju(t,e),cu&&(uu=!0),cu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?ju(t,e):ql(e,!1));break;case 30:r=cu,i=Vl(),cu=!1,ju(t,e),cu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=fi(a,o),o=fi(n.memoizedProps,o);var s=mi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Hl=0,t=eu(e,n,t,o,s,a,!0),Hl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Md(e,e.memoizedProps.onUpdate),Bl=i):i!==null&&(i.push.apply(i,Bl),Bl=i),cu=e.flags&32?!0:r;break;default:ju(t,e)}}function Nu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)mu(e,t.alternate,t),t=t.sibling}function Pu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:bl(4,n,n.return),Pu(n,r);break;case 1:wl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Sl(n,n.return,i),Pu(n,r);break;case 27:r&2&&_m(n.stateNode,n.type,n.memoizedProps);case 5:wl(n,n.return),n.tag!==5&&n.tag!==27||Dl(n),Pu(n,r);break;case 6:Dl(n);break;case 26:wl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||ru||i.parentNode.removeChild(i),Pu(n,r);break;case 22:n.memoizedState===null&&Pu(n,r);break;case 30:wl(n,n.return),Pu(n,r);break;case 7:wl(n,n.return);default:Pu(n,r)}e=e.sibling}}function Fu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Fu(i,a,n),yl(4,a);break;case 1:if(Fu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){pf(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)yo(l[i],c)}catch(e){pf(r,r.return,e)}}s&&o&64&&xl(a),Cl(a,a.return);break;case 27:n&2&&Il(a);case 5:a.tag!==5&&a.tag!==27||El(a),Fu(i,a,n),s&&r===null&&o&4&&Al(a),Cl(a,a.return);break;case 6:El(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||nu||qm(xm(c.ownerDocument),a.type,c),Fu(i,a,n),s&&r===null&&o&4&&Al(a),Cl(a,a.return);break;case 12:Fu(i,a,n);break;case 31:Fu(i,a,n),s&&o&4&&Su(i,a);break;case 13:Fu(i,a,n),s&&o&4&&Cu(i,a);break;case 22:a.memoizedState===null&&Fu(i,a,n),Cl(a,a.return);break;case 30:Fu(i,a,n),Cl(a,a.return);break;case 7:Cl(a,a.return);default:Fu(i,a,n)}t=t.sibling}}function Iu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Oa(n))}function Lu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Oa(e))}function Ru(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)zu(e,t,n,r),t=t.sibling;else i&&$l(t)}function zu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Ql(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Ru(e,t,n,r),a&2048&&yl(9,t);break;case 1:Ru(e,t,n,r);break;case 3:Ru(e,t,n,r),i&&du&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Oa(a)));break;case 12:if(a&2048){Ru(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){pf(t,t.return,e)}}else Ru(e,t,n,r);break;case 31:case 13:Ru(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&Ql(t),o._visibility&2?Ru(e,t,n,r):(o._visibility|=2,Bu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&Ql(s),o._visibility&2?Ru(e,t,n,r):Vu(e,t)),a&2048&&Iu(s,t);break;case 24:Ru(e,t,n,r),a&2048&&Lu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Gl(a.child,!0),Gl(t.child,!0))),Ru(e,t,n,r);break;default:Ru(e,t,n,r)}}function Bu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Bu(a,o,s,c,i),yl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Bu(a,o,s,c,i)):u._visibility&2?Bu(a,o,s,c,i):Vu(a,o),i&&l&2048&&Iu(o.alternate,o);break;case 24:Bu(a,o,s,c,i),i&&l&2048&&Lu(o.alternate,o);break;default:Bu(a,o,s,c,i)}t=t.sibling}}function Vu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Vu(n,r),i&2048&&Iu(r.alternate,r);break;case 24:Vu(n,r),i&2048&&Lu(r.alternate,r);break;default:Vu(n,r)}t=t.sibling}}var Hu=8192;function Uu(e,t,n){if(e.subtreeFlags&Hu)for(e=e.child;e!==null;)Wu(e,t,n),e=e.sibling}function Wu(e,t,n){switch(e.tag){case 26:Uu(e,t,n),e.flags&Hu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Qm(n,e)):$m(n,Du,e.memoizedState,e.memoizedProps));break;case 5:Uu(e,t,n),e.flags&Hu&&(e=e.stateNode,(t&335544128)===t&&Qm(n,e));break;case 3:case 4:var r=Du;Du=xm(e.stateNode.containerInfo),Uu(e,t,n),Du=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Hu,Hu=16777216,Uu(e,t,n),Hu=r):Uu(e,t,n));break;case 30:if((e.flags&Hu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Rl===null&&(Rl=new Map),Rl.set(r,i)}Uu(e,t,n);break;default:Uu(e,t,n)}}function Gu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ku(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];su=r,Yu(r,e)}Gu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)qu(e),e=e.sibling}function qu(e){switch(e.tag){case 0:case 11:case 15:Ku(e),e.flags&2048&&bl(9,e,e.return);break;case 3:case 12:Ku(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ju(e)):Ku(e);break;default:Ku(e)}}function Ju(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];su=r,Yu(r,e)}Gu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:bl(8,t,t.return),Ju(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Ju(t));break;default:Ju(t)}e=e.sibling}}function Yu(e,t){for(;su!==null;){var n=su;switch(n.tag){case 0:case 11:case 15:bl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Oa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,su=r;else for(n=e;su!==null;){r=su;var i=r.sibling,a=r.return;if(vu(r),r===n){su=null;break}if(i!==null){i.return=a,su=i;break}su=a}}}var Xu={getCacheForType:function(e){var t=ba(Ea),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ba(Ea).controller.signal}},Zu=typeof WeakMap==`function`?WeakMap:Map,J=0,Y=null,X=null,Z=0,Qu=0,$u=null,ed=!1,td=!1,nd=!1,rd=0,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=null,dd=null,fd=!1,pd=0,md=0,hd=1/0,gd=null,_d=null,vd=0,yd=null,bd=null,xd=0,Sd=0,Cd=null,wd=null,Td=null,Ed=null,Dd=null,Od=0,kd=null;function Ad(){return J&2&&Z!==0?Z&-Z:j.T===null?Tt():Pf()}function jd(){if(cd===0){if(!(Z&536870912)||G){var e=lt;lt<<=1,!(lt&3932160)&&(lt=262144),cd=e}else cd=536870912}return e=Eo.current,e!==null&&(e.flags|=32),cd}function Md(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Fp(fi(e.memoizedProps,n))),Ed===null&&(Ed=[]),Ed.push(t.bind(null,r))}}function Nd(e,t,n){(e===Y&&(Qu===2||Qu===9)||e.cancelPendingCommit!==null)&&(Bd(e,0),Ld(e,Z,cd,!1)),vt(e,n),J&2&&e===Y||(e===Y&&(!(J&2)&&(od|=n),id===4&&Ld(e,Z,cd,!1)),Ef(e))}function Pd(e,t,n){if(J&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||pt(e,t),a=r?Jd(e,t):Kd(e,t,!0),o=r;do{if(a===0){td&&!r&&Ld(e,t,0,!1);break}if(n=e.current.alternate,o&&!Id(n))a=Kd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=ud;var l=c.current.memoizedState.isDehydrated;if(l&&(Bd(c,s).flags|=256),s=Kd(c,s,!1),s!==2&&s!==6){if(nd&&!l){c.errorRecoveryDisabledLanes|=o,od|=o,a=4;break e}o=dd,dd=a,o!==null&&(dd===null?dd=o:dd.push.apply(dd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Bd(e,0),Ld(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Ld(r,t,cd,!ed);break e;case 2:dd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=pd+300-Ke(),10<a)){if(Ld(r,t,cd,!ed),ft(r,0,!0)!==0)break e;xd=t,r.timeoutHandle=_p(Fd.bind(null,r,n,dd,gd,fd,t,cd,od,ld,ed,o,`Throttled`,-0,0),a);break e}Fd(r,n,dd,gd,fd,t,cd,od,ld,ed,o,null,-0,0)}break}}while(1);Ef(e)}function Fd(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Sn},Rl=null,Wu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=rh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?pd-Ke():(a&4194048)===a?md-Ke():0,m=th(d,m),m!==null)?(xd=a,e.cancelPendingCommit=m(tf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Ld(e,a,o,!l)):tf(e,t,a,n,r,i,o,s,c,l,u,d)}function Id(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Lr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ld(e,t,n,r){t=mt(e,t),t&=~sd,t&=~od,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-it(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&bt(e,n,t)}function Rd(){return J&6?!0:(Df(0,!1),!1)}function zd(){if(X!==null){if(Qu===0)var e=X.return;else e=X,fa=da=null,ts(e),eo=null,to=0,e=X;for(;e!==null;)vl(e.alternate,e),e=e.return;X=null}}function Bd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,vp(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),xd=0,zd(),Y=e,X=n=ki(e.current,null),Z=t,Qu=0,$u=null,ed=!1,td=pt(e,t),nd=!1,ld=cd=sd=od=ad=id=0,dd=ud=null,fd=!1,rd=mt(e,t),yi(),n}function Vd(e,t){K=null,j.H=dc,t===Wa||t===Ka?(t=Qa(),Qu=3):t===Ga?(t=Qa(),Qu=4):Qu=t===kc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,$u=t,X===null&&(id=1,Cc(e,Li(t,e.current)))}function Hd(){var e=Eo.current;return e===null?!0:(Z&4194048)===Z?Do===null:(Z&62914560)===Z||Z&536870912?e===Do:!1}function Ud(){var e=j.H;return j.H=dc,e===null?dc:e}function Wd(){var e=j.A;return j.A=Xu,e}function Gd(){id=4,ed||(Z&4194048)!==Z&&Eo.current!==null||(td=!0),!(ad&0x7ffffff)&&!(od&0x7ffffff)||Y===null||Ld(Y,Z,cd,!1)}function Kd(e,t,n){var r=J;J|=2;var i=Ud(),a=Wd();(Y!==e||Z!==t)&&(gd=null,Bd(e,t)),t=!1;var o=id;e:do try{if(Qu!==0&&X!==null){var s=X,c=$u;switch(Qu){case 8:zd(),o=6;break e;case 3:case 2:case 9:case 6:Eo.current===null&&(t=!0);var l=Qu;if(Qu=0,$u=null,Qd(e,s,c,l),n&&td){o=0;break e}break;default:l=Qu,Qu=0,$u=null,Qd(e,s,c,l)}}qd(),o=id;break}catch(t){Vd(e,t)}while(1);return t&&e.shellSuspendCounter++,fa=da=null,J=r,j.H=i,j.A=a,X===null&&(Y=null,Z=0,yi()),o}function qd(){for(;X!==null;)Xd(X)}function Jd(e,t){var n=J;J|=2;var r=Ud(),a=Wd();Y!==e||Z!==t?(gd=null,hd=Ke()+500,Bd(e,t)):td=pt(e,t);e:do try{if(Qu!==0&&X!==null){t=X;var o=$u;t:switch(Qu){case 1:Qu=0,$u=null,Qd(e,t,o,1);break;case 2:case 9:if(Ja(o)){Qu=0,$u=null,Zd(t);break}t=function(){Qu!==2&&Qu!==9||Y!==e||(Qu=7),Ef(e)},o.then(t,t);break e;case 3:Qu=7;break e;case 4:Qu=5;break e;case 7:Ja(o)?(Qu=0,$u=null,Zd(t)):(Qu=0,$u=null,Qd(e,t,o,7));break;case 5:var s=null;switch(X.tag){case 26:s=X.memoizedState;case 5:case 27:var c=X;if(s?Xm(s):c.stateNode.complete){Qu=0,$u=null;var l=c.sibling;if(l!==null)X=l;else{var u=c.return;u===null?X=null:(X=u,$d(u))}break t}}Qu=0,$u=null,Qd(e,t,o,5);break;case 6:Qu=0,$u=null,Qd(e,t,o,6);break;case 8:zd(),id=6;break e;default:throw Error(i(462))}}Yd();break}catch(t){Vd(e,t)}while(1);return fa=da=null,j.H=r,j.A=a,J=n,X===null?(Y=null,Z=0,yi(),id):0}function Yd(){for(;X!==null&&!We();)Xd(X)}function Xd(e){var t=ll(e.alternate,e,rd);e.memoizedProps=e.pendingProps,t===null?$d(e):X=t}function Zd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Uc(n,t,t.pendingProps,t.type,void 0,Z);break;case 11:t=Uc(n,t,t.pendingProps,t.type.render,t.ref,Z);break;case 5:ts(t);var r=t;r===Qi&&(G?(aa(r),r.tag===5&&r.stateNode!=null&&($i=r.stateNode)):(aa(r),G=!0));default:vl(n,t),t=X=Ai(t,rd),t=ll(n,t,rd)}e.memoizedProps=e.pendingProps,t===null?$d(e):X=t}function Qd(e,t,n,r){fa=da=null,ts(t),eo=null,to=0;var i=t.return;try{if(Oc(e,i,t,n,Z)){id=1,Cc(e,Li(n,e.current)),X=null;return}}catch(t){if(i!==null)throw X=i,t;id=1,Cc(e,Li(n,e.current)),X=null;return}t.flags&32768?(G||r===1?e=!0:td||Z&536870912?e=!1:(ed=e=!0,(r===2||r===9||r===3||r===6)&&(r=Eo.current,r!==null&&r.tag===13&&(r.flags|=16384))),ef(t,e)):$d(t)}function $d(e){var t=e;do{if(t.flags&32768){ef(t,ed);return}e=t.return;var n=gl(t.alternate,t,rd);if(n!==null){X=n;return}if(t=t.sibling,t!==null){X=t;return}X=t=e}while(t!==null);id===0&&(id=5)}function ef(e,t){do{var n=_l(e.alternate,e);if(n!==null){n.flags&=32767,X=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){X=e;return}X=e=n}while(e!==null);id=6,X=null}function tf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do uf();while(vd!==0);if(J&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===Y&&(X=Y=null,Z=0),bd=t,yd=e,xd=n,Cd=a,wd=r,nf(e,t,n,s,c,l,f)}}function nf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Sd=s,s|=vi,yt(e,n,s,r,i,a),Ed=null,(n&335544064)===n?(Dd=ja(e),r=10262):(Dd=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(Xe,function(){return df(),null})):(e.callbackNode=null,e.callbackPriority=0),Ll=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=j.T,j.T=null,i=M.p,M.p=2,a=J,J|=4;try{fu(e,t,n)}finally{J=a,M.p=i,j.T=r}}vd=1,Ll?Td=Np(o,e.containerInfo,Dd,of,sf,af,cf,df,rf,null,null):(of(),sf(),cf())}function rf(e){vd!==0&&(0,yd.onRecoverableError)(e,{componentStack:null})}function af(){vd===3&&(vd=0,Mu(bd,yd),vd=4)}function of(){if(vd===1){vd=0;var e=yd,t=bd,n=xd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=j.T,j.T=null;var i=M.p;M.p=2;var a=J;J|=4;try{lu=uu=!1,Ou(t,e,n),n=lp;var o=Hr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Vr(s.ownerDocument.documentElement,s)){if(c!==null&&Ur(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Br(s,h),v=Br(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!cp,lp=cp=null}finally{J=a,M.p=i,j.T=r}}e.current=t,vd=2}}function sf(){if(vd===2){vd=0;var e=yd,t=bd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=j.T,j.T=null;var r=M.p;M.p=2;var i=J;J|=4;try{mu(e,t.alternate,t)}finally{J=i,M.p=r,j.T=n}}vd=3}}function cf(){if(vd===4||vd===3){vd=0;var e=Td;Td=null,Ge();var t=yd,n=bd,r=xd,i=wd,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?vd=5:(vd=0,bd=yd=null,lf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(_d=null),wt(r),n=n.stateNode,nt&&typeof nt.onCommitFiberRoot==`function`)try{nt.onCommitFiberRoot(tt,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=j.T,a=M.p,M.p=2,j.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{j.T=n,M.p=a}}if(i=Ed,o=Dd,Dd=null,i!==null&&(Ed=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);xd&3&&uf(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===kd?Od++:(Od=0,kd=t):(Od=0,kd=null),Df(0,!1)}}function lf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Oa(t)))}function uf(){return Td!==null&&(Td.skipTransition(),Td=null),of(),sf(),cf(),df()}function df(){if(vd!==5)return!1;var e=yd,t=Sd;Sd=0;var n=wt(xd),r=j.T,a=M.p;try{M.p=32>n?32:n,j.T=null,n=Cd,Cd=null;var o=yd,s=xd;if(vd=0,bd=yd=null,xd=0,J&6)throw Error(i(331));var c=J;if(J|=4,qu(o.current),zu(o,o.current,s,n),J=c,Df(0,!1),nt&&typeof nt.onPostCommitFiberRoot==`function`)try{nt.onPostCommitFiberRoot(tt,o)}catch{}return!0}finally{M.p=a,j.T=r,lf(e,t)}}function ff(e,t,n){t=Li(n,t),t=Tc(e.stateNode,t,2),e=po(e,t,2),e!==null&&(vt(e,2),Ef(e))}function pf(e,t,n){if(e.tag===3)ff(e,e,n);else for(;t!==null;){if(t.tag===3){ff(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(_d===null||!_d.has(r))){e=Li(n,e),n=Ec(2),r=po(t,n,2),r!==null&&(Dc(n,r,t,e),vt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Zu;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(nd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Y===e&&(Z&n)===n&&(id===4||id===3&&(Z&62914560)===Z&&300>Ke()-pd?J&2?sd|=n:Bd(e,0):sd|=n,ld===Z&&(ld=0)),Ef(e)}function gf(e,t){t===0&&(t=gt()),e=Si(e,t),e!==null&&(vt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return He(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-it(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=Z,a=ft(r,r===Y?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||pt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&gp()&&(e=Tf);for(var t=Ke(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}vd!==0&&vd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-it(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=ht(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Y,n=Z,n=ft(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Qu===2||Qu===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ue(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||pt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ue(r),wt(n)){case 2:case 8:n=Ye;break;case 32:n=Xe;break;case 268435456:n=Qe;break;default:n=Xe}return r=jf.bind(null,e),n=He(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ue(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(vd!==0&&vd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(uf()&&e.callbackNode!==n)return null;var r=Z;return r=ft(e,e===Y?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Pd(e,r,t),Af(e,Ke()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(uf())return null;Pd(e,t,!0)}function Nf(){xp(function(){J&6?He(Je,Of):kf()})}function Pf(){if(Tf===0){var e=Pa;e===0&&(e=ct,ct<<=1,!(ct&261888)&&(ct=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:xn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[kt]||null).action),o=r.submitter;o&&(t=(t=o[kt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Vn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);Zs(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),Zs(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<li.length;Lf++){var Rf=li[Lf];ui(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}ui(ti,`onAnimationEnd`),ui(ni,`onAnimationIteration`),ui(ri,`onAnimationStart`),ui(`dblclick`,`onDoubleClick`),ui(`focusin`,`onFocus`),ui(`focusout`,`onBlur`),ui(ii,`onTransitionRun`),ui(ai,`onTransitionStart`),ui(oi,`onTransitionCancel`),ui(si,`onTransitionEnd`),qt(`onMouseEnter`,[`mouseout`,`mouseover`]),qt(`onMouseLeave`,[`mouseout`,`mouseover`]),qt(`onPointerEnter`,[`pointerout`,`pointerover`]),qt(`onPointerLeave`,[`pointerout`,`pointerover`]),Kt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Kt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Kt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Kt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Kt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Kt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){hi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){hi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[jt];n===void 0&&(n=t[jt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Wt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Mn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Rt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}kn(function(){var r=a,i=wn(n),s=[];e:{var c=ci.get(e);if(c!==void 0){var l=Vn,u=e;switch(e){case`keypress`:if(Rn(n)===0)break e;case`keydown`:case`keyup`:l=ir;break;case`focusin`:u=`focus`,l=Yn;break;case`focusout`:u=`blur`,l=Yn;break;case`beforeblur`:case`afterblur`:l=Yn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=qn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Jn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=sr;break;case ti:case ni:case ri:l=Xn;break;case si:l=cr;break;case`scroll`:case`scrollend`:l=Un;break;case`wheel`:l=lr;break;case`copy`:case`cut`:case`paste`:l=Zn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=ar;break;case`submit`:l=or;break;case`toggle`:case`beforetoggle`:l=ur}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=An(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==Cn&&(u=n.relatedTarget||n.fromElement)&&(Rt(u)||u[At]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Rt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=qn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=ar,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Bt(c),h=l==null?u:Bt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Rt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?ee(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?Bt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Or;else if(Sr(c)){if(kr)_=Ir;else{_=Pr;var v=Nr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&vn(r.elementType)&&(_=Or):_=Fr;if(_&&=_(e,r)){Cr(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?Bt(r):window,e){case`focusin`:(Sr(v)||v.contentEditable===`true`)&&(Gr=v,Kr=r,qr=null);break;case`focusout`:qr=Kr=Gr=null;break;case`mousedown`:Jr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Jr=!1,Yr(s,n,i);break;case`selectionchange`:if(Wr)break;case`keydown`:case`keyup`:Yr(s,n,i)}var y;if(z)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else vr?gr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(pr&&n.locale!==`ko`&&(vr||b!==`onCompositionStart`?b===`onCompositionEnd`&&vr&&(y=Ln()):(Pn=i,Fn=`value`in Pn?Pn.value:Pn.textContent,vr=!0)),v=Jf(r,b),0<v.length&&(b=new Qn(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=_r(n),y!==null&&(b.data=y)))),(y=fr?yr(e,n):br(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new Qn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=An(e,n),i!=null&&r.unshift(qf(e,i,a)),i=An(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=An(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=An(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function tp(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||hn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&hn(e,``+r);else return;break;case`className`:$t(e,`class`,r);break;case`tabIndex`:$t(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:$t(e,n,r);break;case`style`:_n(e,r,o);return;case`data`:if(t!==`object`){$t(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=xn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&tp(e,t,`name`,a.name,a,null),tp(e,t,`formEncType`,a.formEncType,a,null),tp(e,t,`formMethod`,a.formMethod,a,null),tp(e,t,`formTarget`,a.formTarget,a,null)):(tp(e,t,`encType`,a.encType,a,null),tp(e,t,`method`,a.method,a,null),tp(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=xn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Sn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=xn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Qt(e,`popover`,r);break;case`xlinkActuate`:en(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:en(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:en(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:en(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:en(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:en(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:en(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:en(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:en(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Qt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=yn.get(n)||n,Qt(e,n,r);else return}P=!0}function np(e,t,n,r,a,o){switch(n){case`style`:_n(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)hn(e,r);else if(typeof r==`number`||typeof r==`bigint`)hn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Sn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Gt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[kt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}P=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Qt(e,n,r)}return}P=!0}function rp(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:tp(e,t,o,s,n,null)}}a&&tp(e,t,`srcSet`,n.srcSet,n,null),r&&tp(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:tp(e,t,r,d,n,null)}}un(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:tp(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&fn(e,!!r,n,!0):fn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:tp(e,t,s,c,n,null)}mn(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:tp(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:tp(e,t,u,r,n,null)}return;default:if(vn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&np(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&tp(e,t,c,r,n,null))}var ip={};function ap(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||tp(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(P=!0),o=m;break;case`name`:m!==f&&(P=!0),a=m;break;case`checked`:m!==f&&(P=!0),u=m;break;case`defaultChecked`:m!==f&&(P=!0),d=m;break;case`value`:m!==f&&(P=!0),s=m;break;case`defaultValue`:m!==f&&(P=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&tp(e,t,p,m,r,f)}}ln(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||tp(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(P=!0),p=o;break;case`defaultValue`:o!==l&&(P=!0),c=o;break;case`multiple`:o!==l&&(P=!0),s=o;default:o!==l&&tp(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?fn(e,!!n,n?[]:``,!1):fn(e,!!n,t,!0)):fn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:tp(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(P=!0),p=a;break;case`defaultValue`:a!==o&&(P=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&tp(e,t,s,a,r,o)}pn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:tp(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(P=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):tp(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&tp(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:tp(e,t,u,p,r,m)}return;default:if(vn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&np(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||np(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&tp(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||tp(e,t,f,p,r,m)}function op(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function sp(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&op(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&op(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var cp=null,lp=null;function up(e){return e.nodeType===9?e:e.ownerDocument}function dp(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function fp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function pp(e,t,n,r){return n=up(n).createElement(e),n[Ot]=r,n[kt]=t,rp(n,e,t),Ht(n),n}function mp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var hp=null;function gp(){var e=window.event;return e&&e.type===`popstate`?e!==hp&&(hp=e,!0):(hp=null,!1)}var _p=typeof setTimeout==`function`?setTimeout:void 0,vp=typeof clearTimeout==`function`?clearTimeout:void 0,yp=typeof Promise==`function`?Promise:void 0,bp=typeof requestAnimationFrame==`function`?requestAnimationFrame:_p,xp=typeof queueMicrotask==`function`?queueMicrotask:yp===void 0?_p:function(e){return yp.resolve(null).then(e).catch(Sp)};function Sp(e){setTimeout(function(){throw e})}function Cp(e){return e===`head`}function wp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)vm(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,vm(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Ft]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&vm(e.ownerDocument.body)}n=i}while(n);Hh(t)}function Tp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Ep(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Dp(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Op(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function kp(e){return Op(e.getBoundingClientRect(),getComputedStyle(e),e)}function Ap(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Op(t,n,e)}function jp(e){return e.documentElement.clientHeight}function Mp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Np(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(jp(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Zm(f),u>eh){s.length=o;break}f=new Promise(Mp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Pp(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Pp.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:E({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Pp.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Pp.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Fp(e){return{name:e,group:new Pp(`group`,e),imagePair:new Pp(`image-pair`,e),old:new Pp(`old`,e),new:new Pp(`new`,e)}}function Ip(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ip.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Vp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=zp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),m(this._fragmentFiber.child,!1,Lp,e,s,r)}this._eventListeners=a}};function Lp(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Ip.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Vp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=zp(i.optionsOrUseCapture),m(this._fragmentFiber.child,!1,Rp,e,n,i),r.splice(t,1),a!==null&&a()}};function Rp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function zp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Bp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Vp(e,t,n,r){if(e.length===0)return-1;r=Bp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&Bp(a.optionsOrUseCapture)===r)return i}return-1}Ip.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,zp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,zp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Ip.prototype.focus=function(e){m(this._fragmentFiber.child,!0,Hp,e,void 0,void 0)};function Hp(e,t){return e.tag!==6&&(e=b(e),mm(e,t))}Ip.prototype.focusLast=function(e){var t=[];m(this._fragmentFiber.child,!0,Up,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Hp(t[n],e);n--);};function Up(e,t){return t.push(e),!1}Ip.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=up(e).activeElement,e!==null&&m(this._fragmentFiber.child,!1,Wp,e,void 0,void 0))};function Wp(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Ip.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,Gp,e,void 0,void 0)};function Gp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Ip.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),m(this._fragmentFiber.child,!1,Kp,e,void 0,void 0);for(var n=t=0;n<qp.length;n++){var r=qp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):qp[t++]=r}qp.length=t}};function Kp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var qp=[],Jp=!1;function Yp(e,t,n){qp.push({fragmentInstance:e,observer:t,instance:n}),Jp||(Jp=!0,hm(function(){Jp=!1;var e=qp;qp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Ip.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,Xp,e,void 0,void 0),e};function Xp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Ip.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Ip.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];m(this._fragmentFiber.child,!1,Up,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Zp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Zp(e,t,n,r,i){var a=Rt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=ee(n,a,T),t===null?t=!1:(m(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=ee(r,a,T),t===null?t=!1:(m(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Qp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ip.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];m(this._fragmentFiber.child,!1,Up,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Qp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Qp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function $p(e,t){return e=b(e),em(e,t),!1}function em(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,zp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<qp.length;i++){var a=qp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(qp[r++]=a)}qp.length=r,n.observe(e)}),em(e,t))}function nm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,zp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Yp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function rm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:rm(n),Lt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function im(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Ft])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=um(e.nextSibling),e===null)break}return null}function am(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=um(e.nextSibling),e===null))return null;return e}function om(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=um(e.nextSibling),e===null))return null;return e}function sm(e){return e.data===`$?`||e.data===`$~`}function cm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function lm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function um(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var dm=null;function fm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return um(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function pm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function mm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function hm(e){bp(function(){bp(function(t){return e(t)})})}function gm(e,t,n){switch(t=up(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function _m(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&tp(e,t,r,null,ip,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Sn&&(e.onclick=null),Lt(e)}function vm(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Lt(e)}var ym=new Map,bm=new Set;function xm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Sm=M.d;M.d={f:Cm,r:wm,D:Dm,C:Om,L:km,m:Am,X:Mm,S:jm,M:Nm};function Cm(){var e=Sm.f(),t=Rd();return e||t}function wm(e){var t=zt(e);t!==null&&t.tag===5&&t.type===`form`?$s(t):Sm.r(e)}var Tm=typeof document>`u`?null:document;function Em(e,t,n){var r=Tm;if(r&&typeof t==`string`&&t){var i=cn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),bm.has(i)||(bm.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),rp(t,`link`,e),Ht(t),r.head.appendChild(t)))}}function Dm(e){Sm.D(e),Em(`dns-prefetch`,e,null)}function Om(e,t){Sm.C(e,t),Em(`preconnect`,e,t)}function km(e,t,n){Sm.L(e,t,n);var r=Tm;if(r&&e&&t){var i=`link[rel="preload"][as="`+cn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+cn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+cn(n.imageSizes)+`"]`)):i+=`[href="`+cn(e)+`"]`;var a=i;switch(t){case`style`:a=Fm(e);break;case`script`:a=zm(e)}if(!(ym.has(a)||(e=E({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ym.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Im(a))||t===`script`&&r.querySelector(Bm(a))))){var o=r.createElement(`link`);rp(o,`link`,e),t===`style`&&(o[It]=!0,o.onload=o.onerror=function(){Ut(o)}),Ht(o),r.head.appendChild(o)}}}function Am(e,t){Sm.m(e,t);var n=Tm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+cn(r)+`"][href="`+cn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=zm(e)}if(!ym.has(a)&&(e=E({rel:`modulepreload`,href:e},t),ym.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Bm(a)))return}r=n.createElement(`link`),rp(r,`link`,e),Ht(r),n.head.appendChild(r)}}}function jm(e,t,n){Sm.S(e,t,n);var r=Tm;if(r&&e){var i=Vt(r).hoistableStyles,a=Fm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Im(a)))s.loading=5;else{e=E({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ym.get(a))&&Um(e,n);var c=o=r.createElement(`link`);Ht(c),rp(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Hm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Mm(e,t){Sm.X(e,t);var n=Tm;if(n&&e){var r=Vt(n).hoistableScripts,i=zm(e),a=r.get(i);a||(a=n.querySelector(Bm(i)),a||(e=E({src:e,async:!0},t),(t=ym.get(i))&&Wm(e,t),a=n.createElement(`script`),Ht(a),rp(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t){Sm.M(e,t);var n=Tm;if(n&&e){var r=Vt(n).hoistableScripts,i=zm(e),a=r.get(i);a||(a=n.querySelector(Bm(i)),a||(e=E({src:e,async:!0,type:`module`},t),(t=ym.get(i))&&Wm(e,t),a=n.createElement(`script`),Ht(a),rp(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Pm(e,t,n,r){var a=(a=Oe.current)?xm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Fm(n.href),t=Vt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Fm(n.href);var o=Vt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Im(e)))?o._p||(s.instance=o,s.state.loading=5):(o=ym.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ym.set(e,o)),Rm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=zm(n),t=Vt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Fm(e){return`href="`+cn(e)+`"`}function Im(e){return`link[rel="stylesheet"][`+e+`]`}function Lm(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function Rm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[It]){r.loading=1;return}}else t=e.createElement(`link`),t[It]=!0,t.onload=t.onerror=Ut.bind(null,t),rp(t,`link`,n),Ht(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function zm(e){return`[src="`+cn(e)+`"]`}function Bm(e){return`script[async]`+e}function Vm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+cn(n.href)+`"]`);if(r)return t.instance=r,Ht(r),r;var a=E({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Ht(r),rp(r,`style`,a),Hm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Fm(n.href);var o=e.querySelector(Im(a));if(o)return t.state.loading|=4,t.instance=o,Ht(o),o;r=Lm(n),(a=ym.get(a))&&Um(r,a),o=(e.ownerDocument||e).createElement(`link`),Ht(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),rp(o,`link`,r),t.state.loading|=4,Hm(o,n.precedence,e),t.instance=o;case`script`:return o=zm(n.src),(a=e.querySelector(Bm(o)))?(t.instance=a,Ht(a),a):(r=n,(a=ym.get(o))&&(r=E({},n),Wm(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Ht(a),rp(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Hm(r,n.precedence,e));return t.instance}function Hm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Wm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Gm=null;function Km(e,t,n){if(Gm===null){var r=new Map,i=Gm=new Map;i.set(n,r)}else i=Gm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Ft]||a[Ot]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function qm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Jm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Ym(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Xm(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Zm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Qm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Zm(t),e.suspenseyImages.push(t)),e=ih.bind(e),t.decode().then(e,e))}function $m(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Fm(r.href),a=t.querySelector(Im(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=rh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Ht(a);return}a=t.ownerDocument||t,r=Lm(r),(i=ym.get(i))&&Um(r,i),a=a.createElement(`link`),Ht(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),rp(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=rh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var eh=0;function th(e,t){return e.stylesheets&&e.count===0&&oh(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&oh(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&eh===0&&(eh=62500*sp());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&oh(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>eh?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function nh(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)oh(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function rh(){this.count--,nh(this)}function ih(){this.imgCount--,nh(this)}var ah=null;function oh(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ah=new Map,t.forEach($,e),ah=null,rh.call(e))}function $(e,t){if(!(t.state.loading&4)){var n=ah.get(e);if(n)var r=n.get(null);else{n=new Map,ah.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=rh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:k,Provider:null,Consumer:null,_currentValue:be,_currentValue2:be,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=_t(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_t(0),this.hiddenUpdates=_t(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Di(3,null,null,t),e.current=a,a.stateNode=e,t=Da(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},lo(a),e}function uh(e){return e?e=Ti:Ti}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=fo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=po(e,r,t),n!==null&&(Nd(n,e,t),mo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Si(e,67108864);t!==null&&Nd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=Ad();t=Ct(t);var n=Si(e,t);n!==null&&Nd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=j.T;j.T=null;var a=M.p;try{M.p=2,yh(e,t,n,r)}finally{M.p=a,j.T=i}}function vh(e,t,n,r){var i=j.T;j.T=null;var a=M.p;try{M.p=8,yh(e,t,n,r)}finally{M.p=a,j.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=zt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=dt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-it(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(J&6)&&(hd=Ke()+500,Df(0,!1))}}break;case 31:case 13:s=Si(a,2),s!==null&&Nd(s,a,2),Rd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=wn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Rt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(qe()){case Je:return 2;case Ye:return 8;case Xe:case Ze:return 32;case Qe:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=zt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Rt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,Et(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,Et(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Cn=r,n.target.dispatchEvent(r),Cn=null}else return t=zt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=zt(n);a!==null&&(e.splice(t,3),t-=3,Zs(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[kt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[kt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));dh(t.current,Ad(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),Rd(),t[At]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Tt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));M.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=u(t),e=e===null?null:f(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:j,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{tt=Jh.inject(qh),nt=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=bc,s=xc,c=Sc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[At]=t.current,Wf(e),new Wh(t)}})),_=s(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()}));function v(e){if(e.sheet)return e.sheet;for(var t=0;t<document.styleSheets.length;t++)if(document.styleSheets[t].ownerNode===e)return document.styleSheets[t]}function y(e){var t=document.createElement(`style`);return t.setAttribute(`data-emotion`,e.key),e.nonce!==void 0&&t.setAttribute(`nonce`,e.nonce),t.appendChild(document.createTextNode(``)),t.setAttribute(`data-s`,``),t}var b,x=o((()=>{b=function(){function e(e){var t=this;this._insertTag=function(e){var n=t.tags.length===0?t.insertionPoint?t.insertionPoint.nextSibling:t.prepend?t.container.firstChild:t.before:t.tags[t.tags.length-1].nextSibling;t.container.insertBefore(e,n),t.tags.push(e)},this.isSpeedy=e.speedy===void 0||e.speedy,this.tags=[],this.ctr=0,this.nonce=e.nonce,this.key=e.key,this.container=e.container,this.prepend=e.prepend,this.insertionPoint=e.insertionPoint,this.before=null}var t=e.prototype;return t.hydrate=function(e){e.forEach(this._insertTag)},t.insert=function(e){this.ctr%(this.isSpeedy?65e3:1)==0&&this._insertTag(y(this));var t=this.tags[this.tags.length-1];if(this.isSpeedy){var n=v(t);try{n.insertRule(e,n.cssRules.length)}catch{}}else t.appendChild(document.createTextNode(e));this.ctr++},t.flush=function(){this.tags.forEach(function(e){return e.parentNode?.removeChild(e)}),this.tags=[],this.ctr=0},e}()})),S,C,w,T,ee,E,te,D,O,ne=o((()=>{S=`-ms-`,C=`-moz-`,w=`-webkit-`,T=`comm`,ee=`rule`,E=`decl`,te=`@import`,D=`@keyframes`,O=`@layer`}));function re(e,t){return A(e,0)^45?(((t<<2^A(e,0))<<2^A(e,1))<<2^A(e,2))<<2^A(e,3):0}function ie(e){return e.trim()}function ae(e,t){return(e=t.exec(e))?e[0]:e}function k(e,t,n){return e.replace(t,n)}function oe(e,t){return e.indexOf(t)}function A(e,t){return e.charCodeAt(t)|0}function se(e,t,n){return e.slice(t,n)}function ce(e){return e.length}function le(e){return e.length}function ue(e,t){return t.push(e),e}function de(e,t){return e.map(t).join(``)}var fe,pe,me,he=o((()=>{fe=Math.abs,pe=String.fromCharCode,me=Object.assign}));function ge(e,t,n,r,i,a,o){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:je,column:Me,length:o,return:``}}function _e(e,t){return me(ge(``,null,null,``,null,null,0),e,{length:-e.length},t)}function ve(){return Fe}function ye(){return Fe=Pe>0?A(Ie,--Pe):0,Me--,Fe===10&&(Me=1,je--),Fe}function j(){return Fe=Pe<Ne?A(Ie,Pe++):0,Me++,Fe===10&&(Me=1,je++),Fe}function M(){return A(Ie,Pe)}function be(){return Pe}function xe(e,t){return se(Ie,e,t)}function Se(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Ce(e){return je=Me=1,Ne=ce(Ie=e),Pe=0,[]}function we(e){return Ie=``,e}function Te(e){return ie(xe(Pe-1,Oe(e===91?e+2:e===40?e+1:e)))}function Ee(e){for(;(Fe=M())&&Fe<33;)j();return Se(e)>2||Se(Fe)>3?``:` `}function De(e,t){for(;--t&&j()&&!(Fe<48||Fe>102||Fe>57&&Fe<65||Fe>70&&Fe<97););return xe(e,be()+(t<6&&M()==32&&j()==32))}function Oe(e){for(;j();)switch(Fe){case e:return Pe;case 34:case 39:e!==34&&e!==39&&Oe(Fe);break;case 40:e===41&&Oe(e);break;case 92:j()}return Pe}function ke(e,t){for(;j()&&e+Fe!==57&&(e+Fe!==84||M()!==47););return`/*`+xe(t,Pe-1)+`*`+pe(e===47?e:j())}function Ae(e){for(;!Se(M());)j();return xe(e,Pe)}var je,Me,Ne,Pe,Fe,Ie,Le=o((()=>{he(),je=1,Me=1,Ne=0,Pe=0,Fe=0,Ie=``}));function Re(e){return we(ze(``,null,null,null,[``],e=Ce(e),0,[0],e))}function ze(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,b=i,x=a,S=r,C=y;g;)switch(m=v,v=j()){case 40:if(m!=108&&A(C,d-1)==58){oe(C+=k(Te(v),`&`,`&\f`),`&\f`)!=-1&&(_=-1);break}case 34:case 39:case 91:C+=Te(v);break;case 9:case 10:case 13:case 32:C+=Ee(m);break;case 92:C+=De(be()-1,7);continue;case 47:switch(M()){case 42:case 47:ue(Ve(ke(j(),be()),t,n),c);break;default:C+=`/`}break;case 123*h:s[l++]=ce(C)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(C=k(C,/\f/g,``)),p>0&&ce(C)-d&&ue(p>32?He(C+`;`,r,n,d-1):He(k(C,` `,``)+`;`,r,n,d-2),c);break;case 59:C+=`;`;default:if(ue(S=Be(C,t,n,l,u,i,s,y,b=[],x=[],d),a),v===123){if(u===0)ze(C,t,S,S,b,a,d,s,x);else switch(f===99&&A(C,3)===110?100:f){case 100:case 108:case 109:case 115:ze(e,S,S,r&&ue(Be(e,S,S,0,0,i,s,y,i,b=[],d),x),i,x,d,s,r?b:x);break;default:ze(C,S,S,S,[``],x,0,s,x)}}}l=u=p=0,h=_=1,y=C=``,d=o;break;case 58:d=1+ce(C),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&ye()==125)continue}switch(C+=pe(v),v*h){case 38:_=u>0?1:(C+=`\f`,-1);break;case 44:s[l++]=(ce(C)-1)*_,_=1;break;case 64:M()===45&&(C+=Te(j())),f=M(),u=d=ce(y=C+=Ae(be())),v++;break;case 45:m===45&&ce(C)==2&&(h=0)}}return a}function Be(e,t,n,r,i,a,o,s,c,l,u){for(var d=i-1,f=i===0?a:[``],p=le(f),m=0,h=0,g=0;m<r;++m)for(var _=0,v=se(e,d+1,d=fe(h=o[m])),y=e;_<p;++_)(y=ie(h>0?f[_]+` `+v:k(v,/&\f/g,f[_])))&&(c[g++]=y);return ge(e,t,n,i===0?ee:s,c,l,u)}function Ve(e,t,n){return ge(e,t,n,T,pe(ve()),se(e,2,-2),0)}function He(e,t,n,r){return ge(e,t,n,E,se(e,0,r),se(e,r+1,-1),r)}var Ue=o((()=>{ne(),he(),Le()})),We=o((()=>{}));function Ge(e,t){for(var n=``,r=le(e),i=0;i<r;i++)n+=t(e[i],i,e,t)||``;return n}function Ke(e,t,n,r){switch(e.type){case O:if(e.children.length)break;case te:case E:return e.return=e.return||e.value;case T:return``;case D:return e.return=e.value+`{`+Ge(e.children,r)+`}`;case ee:e.value=e.props.join(`,`)}return ce(n=Ge(e.children,r))?e.return=e.value+`{`+n+`}`:``}var qe=o((()=>{ne(),he()}));function Je(e){var t=le(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function Ye(e){return function(t){t.root||(t=t.return)&&e(t)}}var Xe=o((()=>{he()})),Ze=o((()=>{ne(),he(),Ue(),We(),Le(),qe(),Xe()}));function Qe(e){var t=Object.create(null);return function(n){return t[n]===void 0&&(t[n]=e(n)),t[n]}}function $e(e,t){switch(re(e,t)){case 5103:return w+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return w+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return w+e+C+e+S+e+e;case 6828:case 4268:return w+e+S+e+e;case 6165:return w+e+S+`flex-`+e+e;case 5187:return w+e+k(e,/(\w+).+(:[^]+)/,w+`box-$1$2`+S+`flex-$1$2`)+e;case 5443:return w+e+S+`flex-item-`+k(e,/flex-|-self/,``)+e;case 4675:return w+e+S+`flex-line-pack`+k(e,/align-content|flex-|-self/,``)+e;case 5548:return w+e+S+k(e,`shrink`,`negative`)+e;case 5292:return w+e+S+k(e,`basis`,`preferred-size`)+e;case 6060:return w+`box-`+k(e,`-grow`,``)+w+e+S+k(e,`grow`,`positive`)+e;case 4554:return w+k(e,/([^-])(transform)/g,`$1`+w+`$2`)+e;case 6187:return k(k(k(e,/(zoom-|grab)/,w+`$1`),/(image-set)/,w+`$1`),e,``)+e;case 5495:case 3959:return k(e,/(image-set\([^]*)/,w+"$1$`$1");case 4968:return k(k(e,/(.+:)(flex-)?(.*)/,w+`box-pack:$3`+S+`flex-pack:$3`),/s.+-b[^;]+/,`justify`)+w+e+e;case 4095:case 3583:case 4068:case 2532:return k(e,/(.+)-inline(.+)/,w+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ce(e)-1-t>6)switch(A(e,t+1)){case 109:if(A(e,t+4)!==45)break;case 102:return k(e,/(.+:)(.+)-([^]+)/,`$1`+w+`$2-$3$1`+C+(A(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~oe(e,`stretch`)?$e(k(e,`stretch`,`fill-available`),t)+e:e}break;case 4949:if(A(e,t+1)!==115)break;case 6444:switch(A(e,ce(e)-3-(~oe(e,`!important`)&&10))){case 107:return k(e,`:`,`:`+w)+e;case 101:return k(e,/(.+:)([^;!]+)(;|!.+)?/,`$1`+w+(A(e,14)===45?`inline-`:``)+`box$3$1`+w+`$2$3$1`+S+`$2box$3`)+e}break;case 5936:switch(A(e,t+11)){case 114:return w+e+S+k(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return w+e+S+k(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return w+e+S+k(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}return w+e+S+e+e}return e}var et,tt,nt,rt,it,at,ot,st,ct=o((()=>{x(),Ze(),et=function(e,t,n){for(var r=0,i=0;r=i,i=M(),r===38&&i===12&&(t[n]=1),!Se(i);)j();return xe(e,Pe)},tt=function(e,t){var n=-1,r=44;do switch(Se(r)){case 0:r===38&&M()===12&&(t[n]=1),e[n]+=et(Pe-1,t,n);break;case 2:e[n]+=Te(r);break;case 4:if(r===44){e[++n]=M()===58?`&\f`:``,t[n]=e[n].length;break}default:e[n]+=pe(r)}while(r=j());return e},nt=function(e,t){return we(tt(Ce(e),t))},rt=new WeakMap,it=function(e){if(!(e.type!==`rule`||!e.parent||e.length<1)){for(var t=e.value,n=e.parent,r=e.column===n.column&&e.line===n.line;n.type!==`rule`;)if(n=n.parent,!n)return;if((e.props.length!==1||t.charCodeAt(0)===58||rt.get(n))&&!r){rt.set(e,!0);for(var i=[],a=nt(t,i),o=n.props,s=0,c=0;s<a.length;s++)for(var l=0;l<o.length;l++,c++)e.props[c]=i[s]?a[s].replace(/&\f/g,o[l]):o[l]+` `+a[s]}}},at=function(e){if(e.type===`decl`){var t=e.value;t.charCodeAt(0)===108&&t.charCodeAt(2)===98&&(e.return=``,e.value=``)}},ot=[function(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case E:e.return=$e(e.value,e.length);break;case D:return Ge([_e(e,{value:k(e.value,`@`,`@`+w)})],r);case ee:if(e.length)return de(e.props,function(t){switch(ae(t,/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:return Ge([_e(e,{props:[k(t,/:(read-\w+)/,`:`+C+`$1`)]})],r);case`::placeholder`:return Ge([_e(e,{props:[k(t,/:(plac\w+)/,`:`+w+`input-$1`)]}),_e(e,{props:[k(t,/:(plac\w+)/,`:`+C+`$1`)]}),_e(e,{props:[k(t,/:(plac\w+)/,S+`input-$1`)]})],r)}return``})}}],st=function(e){var t=e.key;if(t===`css`){var n=document.querySelectorAll(`style[data-emotion]:not([data-s])`);Array.prototype.forEach.call(n,function(e){e.getAttribute(`data-emotion`).indexOf(` `)!==-1&&(document.head.appendChild(e),e.setAttribute(`data-s`,``))})}var r=e.stylisPlugins||ot,i={},a,o=[];a=e.container||document.head,Array.prototype.forEach.call(document.querySelectorAll(`style[data-emotion^="`+t+` "]`),function(e){for(var t=e.getAttribute(`data-emotion`).split(` `),n=1;n<t.length;n++)i[t[n]]=!0;o.push(e)});var s,c=[it,at],l,u=[Ke,Ye(function(e){l.insert(e)})],d=Je(c.concat(r,u)),f=function(e){return Ge(Re(e),d)};s=function(e,t,n,r){l=n,f(e?e+`{`+t.styles+`}`:t.styles),r&&(p.inserted[t.name]=!0)};var p={key:t,sheet:new b({key:t,container:a,nonce:e.nonce,speedy:e.speedy,prepend:e.prepend,insertionPoint:e.insertionPoint}),nonce:e.nonce,inserted:i,registered:{},insert:s};return p.sheet.hydrate(o),p}}));function lt(){return lt=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},lt.apply(null,arguments)}var ut=s((e=>{var t=typeof Symbol==`function`&&Symbol.for,n=t?Symbol.for(`react.element`):60103,r=t?Symbol.for(`react.portal`):60106,i=t?Symbol.for(`react.fragment`):60107,a=t?Symbol.for(`react.strict_mode`):60108,o=t?Symbol.for(`react.profiler`):60114,s=t?Symbol.for(`react.provider`):60109,c=t?Symbol.for(`react.context`):60110,l=t?Symbol.for(`react.async_mode`):60111,u=t?Symbol.for(`react.concurrent_mode`):60111,d=t?Symbol.for(`react.forward_ref`):60112,f=t?Symbol.for(`react.suspense`):60113,p=t?Symbol.for(`react.suspense_list`):60120,m=t?Symbol.for(`react.memo`):60115,h=t?Symbol.for(`react.lazy`):60116,g=t?Symbol.for(`react.block`):60121,_=t?Symbol.for(`react.fundamental`):60117,v=t?Symbol.for(`react.responder`):60118,y=t?Symbol.for(`react.scope`):60119;function b(e){if(typeof e==`object`&&e){var t=e.$$typeof;switch(t){case n:switch(e=e.type,e){case l:case u:case i:case o:case a:case f:return e;default:switch(e&&=e.$$typeof,e){case c:case d:case h:case m:case s:return e;default:return t}}case r:return t}}}function x(e){return b(e)===u}e.AsyncMode=l,e.ConcurrentMode=u,e.ContextConsumer=c,e.ContextProvider=s,e.Element=n,e.ForwardRef=d,e.Fragment=i,e.Lazy=h,e.Memo=m,e.Portal=r,e.Profiler=o,e.StrictMode=a,e.Suspense=f,e.isAsyncMode=function(e){return x(e)||b(e)===l},e.isConcurrentMode=x,e.isContextConsumer=function(e){return b(e)===c},e.isContextProvider=function(e){return b(e)===s},e.isElement=function(e){return typeof e==`object`&&!!e&&e.$$typeof===n},e.isForwardRef=function(e){return b(e)===d},e.isFragment=function(e){return b(e)===i},e.isLazy=function(e){return b(e)===h},e.isMemo=function(e){return b(e)===m},e.isPortal=function(e){return b(e)===r},e.isProfiler=function(e){return b(e)===o},e.isStrictMode=function(e){return b(e)===a},e.isSuspense=function(e){return b(e)===f},e.isValidElementType=function(e){return typeof e==`string`||typeof e==`function`||e===i||e===u||e===o||e===a||e===f||e===p||typeof e==`object`&&!!e&&(e.$$typeof===h||e.$$typeof===m||e.$$typeof===s||e.$$typeof===c||e.$$typeof===d||e.$$typeof===_||e.$$typeof===v||e.$$typeof===y||e.$$typeof===g)},e.typeOf=b})),dt=s(((e,t)=>{t.exports=ut()})),ft=s(((e,t)=>{var n=dt(),r={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},i={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},a={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},o={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},s={};s[n.ForwardRef]=a,s[n.Memo]=o;function c(e){return n.isMemo(e)?o:s[e.$$typeof]||r}var l=Object.defineProperty,u=Object.getOwnPropertyNames,d=Object.getOwnPropertySymbols,f=Object.getOwnPropertyDescriptor,p=Object.getPrototypeOf,m=Object.prototype;function h(e,t,n){if(typeof t!=`string`){if(m){var r=p(t);r&&r!==m&&h(e,r,n)}var a=u(t);d&&(a=a.concat(d(t)));for(var o=c(e),s=c(t),g=0;g<a.length;++g){var _=a[g];if(!i[_]&&!(n&&n[_])&&!(s&&s[_])&&!(o&&o[_])){var v=f(t,_);try{l(e,_,v)}catch{}}}}return e}t.exports=h}));function pt(e,t,n){var r=``;return n.split(` `).forEach(function(n){e[n]===void 0?n&&(r+=n+` `):t.push(e[n]+`;`)}),r}var mt,ht,gt=o((()=>{mt=function(e,t,n){var r=e.key+`-`+t.name;n===!1&&e.registered[r]===void 0&&(e.registered[r]=t.styles)},ht=function(e,t,n){mt(e,t,n);var r=e.key+`-`+t.name;if(e.inserted[t.name]===void 0){var i=t;do e.insert(t===i?`.`+r:``,i,e.sheet,!0),i=i.next;while(i!==void 0)}}}));function _t(e){for(var t=0,n,r=0,i=e.length;i>=4;++r,i-=4)n=e.charCodeAt(r)&255|(e.charCodeAt(++r)&255)<<8|(e.charCodeAt(++r)&255)<<16|(e.charCodeAt(++r)&255)<<24,n=(n&65535)*0x5bd1e995+((n>>>16)*59797<<16),n^=n>>>24,t=(n&65535)*0x5bd1e995+((n>>>16)*59797<<16)^(t&65535)*0x5bd1e995+((t>>>16)*59797<<16);switch(i){case 3:t^=(e.charCodeAt(r+2)&255)<<16;case 2:t^=(e.charCodeAt(r+1)&255)<<8;case 1:t^=e.charCodeAt(r)&255,t=(t&65535)*0x5bd1e995+((t>>>16)*59797<<16)}return t^=t>>>13,t=(t&65535)*0x5bd1e995+((t>>>16)*59797<<16),((t^t>>>15)>>>0).toString(36)}var vt,yt=o((()=>{vt={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1}}));function bt(e,t,n){if(n==null)return``;var r=n;if(r.__emotion_styles!==void 0)return r;switch(typeof n){case`boolean`:return``;case`object`:var i=n;if(i.anim===1)return Mt={name:i.name,styles:i.styles,next:Mt},i.name;var a=n;if(a.styles!==void 0){var o=a.next;if(o!==void 0)for(;o!==void 0;)Mt={name:o.name,styles:o.styles,next:Mt},o=o.next;return a.styles+`;`}return xt(e,t,n);case`function`:if(e!==void 0){var s=Mt,c=n(e);return Mt=s,bt(e,t,c)}}var l=n;if(t==null)return l;var u=t[l];return u===void 0?l:u}function xt(e,t,n){var r=``;if(Array.isArray(n))for(var i=0;i<n.length;i++)r+=bt(e,t,n[i])+`;`;else for(var a in n){var o=n[a];if(typeof o!=`object`){var s=o;t!=null&&t[s]!==void 0?r+=a+`{`+t[s]+`}`:Dt(s)&&(r+=Ot(a)+`:`+kt(a,s)+`;`)}else{if(a===`NO_COMPONENT_SELECTOR`&&Ct)throw Error(At);if(Array.isArray(o)&&typeof o[0]==`string`&&(t==null||t[o[0]]===void 0))for(var c=0;c<o.length;c++)Dt(o[c])&&(r+=Ot(a)+`:`+kt(a,o[c])+`;`);else{var l=bt(e,t,o);switch(a){case`animation`:case`animationName`:r+=Ot(a)+`:`+l+`;`;break;default:r+=a+`{`+l+`}`}}}}return r}function St(e,t,n){if(e.length===1&&typeof e[0]==`object`&&e[0]!==null&&e[0].styles!==void 0)return e[0];var r=!0,i=``;Mt=void 0;var a=e[0];a==null||a.raw===void 0?(r=!1,i+=bt(n,t,a)):i+=a[0];for(var o=1;o<e.length;o++)i+=bt(n,t,e[o]),r&&(i+=a[o]);jt.lastIndex=0;for(var s=``,c;(c=jt.exec(i))!==null;)s+=`-`+c[1];return{name:_t(i)+s,styles:i,next:Mt}}var Ct,wt,Tt,Et,Dt,Ot,kt,At,jt,Mt,Nt=o((()=>{yt(),Ct=!1,wt=/[A-Z]|^ms/g,Tt=/_EMO_([^_]+?)_([^]*?)_EMO_/g,Et=function(e){return e.charCodeAt(1)===45},Dt=function(e){return e!=null&&typeof e!=`boolean`},Ot=Qe(function(e){return Et(e)?e:e.replace(wt,`-$&`).toLowerCase()}),kt=function(e,t){switch(e){case`animation`:case`animationName`:if(typeof t==`string`)return t.replace(Tt,function(e,t,n){return Mt={name:t,styles:n,next:Mt},t})}return vt[e]!==1&&!Et(e)&&typeof t==`number`&&t!==0?t+`px`:t},At=`Component selectors can only be used in conjunction with @emotion/babel-plugin, the swc Emotion plugin, or another Emotion-aware compiler transform.`,jt=/label:\s*([^\s;{]+)\s*(;|$)/g})),Pt,Ft,It,Lt,Rt=o((()=>{Pt=l(d()),Ft=function(e){return e()},It=Pt.useInsertionEffect?Pt.useInsertionEffect:!1,Lt=It||Ft,It||Pt.useLayoutEffect})),zt,Bt,Vt,Ht,Ut,Wt,Gt,Kt,qt,Jt,Yt,Xt=o((()=>{zt=l(d()),Bt=l(d()),ct(),gt(),Nt(),Rt(),Vt=zt.createContext(typeof HTMLElement<`u`?st({key:`css`}):null),Vt.Provider,Ht=function(e){return(0,Bt.forwardRef)(function(t,n){return e(t,(0,Bt.useContext)(Vt),n)})},Ut=zt.createContext({}),Wt=function(){return zt.useContext(Ut)},Gt={}.hasOwnProperty,Kt=`__EMOTION_TYPE_PLEASE_DO_NOT_USE__`,qt=function(e,t){var n={};for(var r in t)Gt.call(t,r)&&(n[r]=t[r]);return n[Kt]=e,n},Jt=function(e){var t=e.cache,n=e.serialized,r=e.isStringTag;return mt(t,n,r),Lt(function(){return ht(t,n,r)}),null},Yt=Ht(function(e,t,n){var r=e.css;typeof r==`string`&&t.registered[r]!==void 0&&(r=t.registered[r]);var i=e[Kt],a=[r],o=``;typeof e.className==`string`?o=pt(t.registered,a,e.className):e.className!=null&&(o=e.className+` `);var s=St(a,void 0,zt.useContext(Ut));o+=t.key+`-`+s.name;var c={};for(var l in e)Gt.call(e,l)&&l!==`css`&&l!==Kt&&(c[l]=e[l]);return c.className=o,n&&(c.ref=n),zt.createElement(zt.Fragment,null,zt.createElement(Jt,{cache:t,serialized:s,isStringTag:typeof i==`string`}),zt.createElement(i,c))})}));function N(){return St([...arguments])}function P(){var e=N.apply(void 0,arguments),t=`animation-`+e.name;return{name:t,styles:`@keyframes `+t+`{`+e.styles+`}`,anim:1,toString:function(){return`_EMO_`+this.name+`_`+this.styles+`_EMO_`}}}var Zt,Qt,$t=o((()=>{Xt(),Zt=l(d()),Rt(),Nt(),ft(),Qt=function(e,t){var n=arguments;if(t==null||!Gt.call(t,`css`))return Zt.createElement.apply(void 0,n);var r=n.length,i=Array(r);i[0]=Yt,i[1]=qt(e,t);for(var a=2;a<r;a++)i[a]=n[a];return Zt.createElement.apply(null,i)},(function(e){var t;t||=e.JSX||={}})(Qt||={})})),en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn=o((()=>{en=`#000000`,tn=`#ffffff`,nn=`#000000`,rn=`#FFFFFF`,an=`#C0C0C0`,on=`#808080`,sn=`#000080`,cn=sn,ln=`#800080`,un=`#008000`,dn=`#800000`,fn=`#FFFF00`,pn=`#008080`})),hn,gn,F,_n,vn,yn,bn,xn,Sn,Cn,wn,Tn,En,Dn,On,kn,An,jn,Mn=o((()=>{hn=e=>e.replace(/[%#<>"]/g,e=>encodeURIComponent(e)),gn=(e,t,n)=>`url("data:image/svg+xml,${hn(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${t}' shape-rendering='crispEdges'>${n}</svg>`)}")`,F=(e,t,n=``)=>`<path fill='${e}' d='${t}'${n}/>`,_n=(e,t)=>e.toLowerCase()===t.toLowerCase(),vn=`M0 0h2v1H0zM6 0h2v1H6zM1 1h2v1H1zM5 1h2v1H5zM2 2h4v1H2zM3 3h2v1H3zM2 4h4v1H2zM1 5h2v1H1zM5 5h2v1H5zM0 6h2v1H0zM6 6h2v1H6z`,yn=`M7 0H6v1H5v1H4v1H3v1H2V3H1V2H0v3h1v1h1v1h1V6h1V5h1V4h1V3h1V0z`,bn=`M3 0H1v1H0v2h1v1h2V3h1V1H3V0z`,xn=`h7v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h-1z`,Sn=`M7 6h1v1h1v1h1v1h1v1H4V9h1V8h1V7h1z`,Cn=`M11 0h1v1h-1zM10 1h1v1h-1zM9 2h1v1H9zM8 3h1v1H8zM7 4h1v1H7zM11 4h1v1h-1zM6 5h1v1H6zM10 5h1v1h-1zM5 6h1v1H5zM9 6h1v1H9zM4 7h1v1H4zM8 7h1v1H8zM3 8h1v1H3zM7 8h1v1H7zM11 8h1v1h-1zM2 9h1v1H2zM6 9h1v1H6zM10 9h1v1h-1zM1 10h1v1H1zM5 10h1v1H5zM9 10h1v1H9zM0 11h1v1H0zM4 11h1v1H4zM8 11h1v1H8z`,wn=`M11 1h1v1h-1zM10 2h2v1h-2zM9 3h2v1H9zM8 4h2v1H8zM7 5h2v1H7zM11 5h1v1h-1zM6 6h2v1H6zM10 6h2v1h-2zM5 7h2v1H5zM9 7h2v1H9zM4 8h2v1H4zM8 8h2v1H8zM3 9h2v1H3zM7 9h2v1H7zM11 9h1v1h-1zM2 10h2v1H2zM6 10h2v1H6zM10 10h2v1h-2zM1 11h2v1H1zM5 11h2v1H5zM9 11h2v1H9z`,Tn=`M1 1v15h1v1h1v1h1v1h2v-1h1v-1h1v-1h1V1z`,En=[17,19,22],Dn=(e,t)=>`var(--retro-glyph-${e}, ${t})`,On=(e,t)=>gn(12,12,F(e.buttonShadow,`M8 0H4v1H2v1H1v2H0v4h1v2h1V8H1V4h1V2h2V1h4v1h2V1H8V0z`)+F(e.buttonDkShadow,`M8 1H4v1H2v2H1v4h1v1h1V8H2V4h1V3h1V2h4v1h2V2H8V1z`)+F(e.buttonLight,`M9 3h1v1H9V3zm1 5V4h1v4h-1zm-2 2V9h1V8h1v2H8zm-4 0v1h4v-1H4zm0 0V9H2v1h2z`,` fill-rule='evenodd'`)+F(e.buttonHighlight,`M11 2h-1v2h1v4h-1v2H8v1H4v-1H2v1h2v1h4v-1h2v-1h1V8h1V4h-1V2z`)+F(t,`M4 2h4v1h1v1h1v4H9v1H8v1H4V9H3V8H2V4h1V3h1V2z`)),kn=(e,t,n,r)=>{let i=Math.floor((t-4)/2);return n===`pressed`?gn(16,t,F(e.buttonShadow,`M0 0h16v${t}H0z`)+F(e.buttonFace,`M1 1h14v${t-2}H1z`)+F(e.buttonText,`M5 ${i+1}${xn}`)):gn(16,t,F(e.buttonHighlight,`M0 0h15v1H1v${t-2}H0z`)+F(e.buttonLight,`M1 1h13v1H2v${t-4}H1z`)+F(e.buttonDkShadow,`M15 0h1v${t}H0v-1h15z`)+F(e.buttonShadow,`M14 1h1v${t-2}H1v-1h13z`)+F(e.buttonFace,`M2 2h12v${t-4}H2z`)+(n===`disabled`?(r?F(e.buttonHighlight,`M5 ${i+1}${xn}`):``)+F(e.grayText,`M4 ${i}${xn}`):F(e.buttonText,`M4 ${i}${xn}`)))},An=(e,t)=>gn(11,21,(t?`<defs><pattern id='d' width='2' height='2' patternUnits='userSpaceOnUse'>${F(e.buttonHighlight,`M0 0h1v1H0zM1 1h1v1H1z`)}</pattern></defs>`:``)+F(e.buttonHighlight,`M0 0v16h2v2h2v2h1v-1H3v-2H1V1h9V0z`)+F(e.buttonFace,Tn)+(t?F(`url(#d)`,Tn):``)+F(e.buttonShadow,`M9 1h1v15H8v2H6v2H5v-1h2v-2h2z`)+F(e.buttonDkShadow,`M10 0h1v16H9v2H7v2H5v1h1v-2h2v-2h2z`)),jn=e=>{let t=_n(e.grayText,e.buttonShadow),n=t=>gn(16,16,F(e.buttonText,Sn,` transform='rotate(${t} 8 8)'`)),r={dither:gn(2,2,F(e.buttonHighlight,`M0 0h1v1H0zM1 1h1v1H1z`)),"scrollbar-track":_n(e.buttonHighlight,e.window)?gn(2,2,F(e.buttonFace,`M0 0h2v2H0z`)+F(e.buttonHighlight,`M0 0h1v1H0zM1 1h1v1H1z`)):gn(2,2,F(e.scrollbar,`M0 0h2v2H0z`)),"scroll-up":n(0),"scroll-down":n(180),"scroll-left":n(270),"scroll-right":n(90),"scroll-grip":gn(16,16,[3,7,11].map(t=>`<path d='M16 ${t}L${t} 16' stroke='${e.buttonHighlight}'/><path d='M16 ${t+1}L${t+1} 16M16 ${t+2}L${t+2} 16' stroke='${e.buttonShadow}'/>`).join(``)),close:gn(8,7,F(e.buttonText,vn)),"close-disabled":gn(9,8,(t?F(e.buttonHighlight,vn,` transform='translate(1 1)'`):``)+F(e.grayText,vn)),"size-grip":gn(12,12,F(e.buttonHighlight,Cn)+F(e.buttonShadow,wn)),tick:gn(7,7,F(e.windowText,yn)),"tick-gray":gn(7,7,F(e.grayText,yn)),radio:On(e,e.window),"radio-face":On(e,e.buttonFace),"radio-dot":gn(4,4,F(e.windowText,bn)),"radio-dot-gray":gn(4,4,F(e.grayText,bn)),"arrow-down":gn(7,4,F(e.buttonText,`M0 0${xn}`)),thumb:An(e,!1),"thumb-disabled":An(e,!0),"step-tick":gn(7,7,F(e.highlightText,`M6 0h1v3H6zM5 1h1v3H5zM4 2h1v3H4zM3 3h1v3H3zM2 4h1v3H2zM1 3h1v3H1zM0 2h1v3H0z`)),"arrow-left":gn(4,7,F(e.buttonText,`M3 0h1v7H3zM2 1h1v5H2zM1 2h1v3H1zM0 3h1v1H0z`)),"arrow-right":gn(4,7,F(e.buttonText,`M0 0h1v7H0zM1 1h1v5H1zM2 2h1v3H2zM3 3h1v1H3z`)),"sort-ascending":gn(8,8,F(e.buttonText,`M3 2h2v1H3zM2 3h4v1H2zM1 4h6v1H1zM0 5h8v1H0z`)),"sort-descending":gn(8,8,F(e.buttonText,`M0 2h8v1H0zM1 3h6v1H1zM2 4h4v1H2zM3 5h2v1H3z`)),...Object.fromEntries(En.flatMap(n=>[`rest`,`pressed`,`disabled`].map(r=>[`drop-${n}-${r}`,kn(e,n,r,t)])))};return Object.fromEntries(Object.entries(r).map(([e,t])=>[`--retro-glyph-${e}`,t]))}})),Nn,Pn,Fn,In,Ln,Rn=o((()=>{Mn(),Nn={buttonFace:`--retro-button-face`,buttonText:`--retro-button-text`,buttonHighlight:`--retro-button-highlight`,buttonLight:`--retro-button-light`,buttonShadow:`--retro-button-shadow`,buttonDkShadow:`--retro-button-dk-shadow`,grayText:`--retro-gray-text`,window:`--retro-window`,windowText:`--retro-window-text`,windowFrame:`--retro-window-frame`,activeTitle:`--retro-active-title`,activeTitleText:`--retro-active-title-text`,inactiveTitle:`--retro-inactive-title`,inactiveTitleText:`--retro-inactive-title-text`,highlight:`--retro-highlight`,highlightText:`--retro-highlight-text`,menu:`--retro-menu`,menuText:`--retro-menu-text`,infoBk:`--retro-info-bk`,infoText:`--retro-info-text`,desktop:`--retro-desktop`,appWorkspace:`--retro-app-workspace`,scrollbar:`--retro-scrollbar`},Pn={windowsStandard:{buttonFace:`#c0c0c0`,buttonText:`#000000`,buttonHighlight:`#ffffff`,buttonLight:`#dfdfdf`,buttonShadow:`#808080`,buttonDkShadow:`#000000`,grayText:`#808080`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#000080`,activeTitleText:`#ffffff`,inactiveTitle:`#808080`,inactiveTitleText:`#c0c0c0`,highlight:`#000080`,highlightText:`#ffffff`,menu:`#c0c0c0`,menuText:`#000000`,infoBk:`#ffffe1`,infoText:`#000000`,desktop:`#008080`,appWorkspace:`#808080`,scrollbar:`#c0c0c0`},brick:{buttonFace:`#c2bfa5`,buttonText:`#000000`,buttonHighlight:`#e1e0d2`,buttonLight:`#c2bfa5`,buttonShadow:`#8d8961`,buttonDkShadow:`#000000`,grayText:`#8d8961`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#800000`,activeTitleText:`#e1e0d2`,inactiveTitle:`#8d8961`,inactiveTitleText:`#e1e0d2`,highlight:`#8d8961`,highlightText:`#ffffff`,menu:`#c2bfa5`,menuText:`#000000`,infoBk:`#e1e0d2`,infoText:`#800000`,desktop:`#420000`,appWorkspace:`#e1e0d2`,scrollbar:`#e1e0d2`},desert:{buttonFace:`#d5ccbb`,buttonText:`#000000`,buttonHighlight:`#eae6dd`,buttonLight:`#d5ccbb`,buttonShadow:`#a28d68`,buttonDkShadow:`#000000`,grayText:`#a28d68`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#008080`,activeTitleText:`#ffffff`,inactiveTitle:`#a28d68`,inactiveTitleText:`#ffffff`,highlight:`#008080`,highlightText:`#ffffff`,menu:`#d5ccbb`,menuText:`#000000`,infoBk:`#ffffff`,infoText:`#000000`,desktop:`#a28d68`,appWorkspace:`#a28d68`,scrollbar:`#eae6dd`},eggplant:{buttonFace:`#90b0a8`,buttonText:`#000000`,buttonHighlight:`#c8d8d8`,buttonLight:`#90b0a8`,buttonShadow:`#588078`,buttonDkShadow:`#000000`,grayText:`#588078`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#588078`,activeTitleText:`#ffffff`,inactiveTitle:`#90b0a8`,inactiveTitleText:`#588078`,highlight:`#588078`,highlightText:`#ffffff`,menu:`#90b0a8`,menuText:`#000000`,infoBk:`#ffffff`,infoText:`#800080`,desktop:`#400040`,appWorkspace:`#808080`,scrollbar:`#90b0a8`},highContrast1:{buttonFace:`#000000`,buttonText:`#ffffff`,buttonHighlight:`#c0c0c0`,buttonLight:`#ffffff`,buttonShadow:`#808080`,buttonDkShadow:`#ffffff`,grayText:`#00ff00`,window:`#000000`,windowText:`#ffff00`,windowFrame:`#ffffff`,activeTitle:`#0000ff`,activeTitleText:`#ffffff`,inactiveTitle:`#00ffff`,inactiveTitleText:`#000000`,highlight:`#008000`,highlightText:`#ffffff`,menu:`#000000`,menuText:`#ffffff`,infoBk:`#000000`,infoText:`#ffff00`,desktop:`#000000`,appWorkspace:`#000000`,scrollbar:`#000000`},highContrast2:{buttonFace:`#000000`,buttonText:`#00ff00`,buttonHighlight:`#c0c0c0`,buttonLight:`#ffffff`,buttonShadow:`#808080`,buttonDkShadow:`#ffffff`,grayText:`#00ff00`,window:`#000000`,windowText:`#00ff00`,windowFrame:`#ffffff`,activeTitle:`#00ffff`,activeTitleText:`#000000`,inactiveTitle:`#0000ff`,inactiveTitleText:`#ffffff`,highlight:`#0000ff`,highlightText:`#ffffff`,menu:`#000000`,menuText:`#00ff00`,infoBk:`#ffff00`,infoText:`#000000`,desktop:`#000000`,appWorkspace:`#ffffff`,scrollbar:`#000000`},highContrastBlack:{buttonFace:`#000000`,buttonText:`#ffffff`,buttonHighlight:`#c0c0c0`,buttonLight:`#ffffff`,buttonShadow:`#808080`,buttonDkShadow:`#ffffff`,grayText:`#00ff00`,window:`#000000`,windowText:`#ffffff`,windowFrame:`#ffffff`,activeTitle:`#800080`,activeTitleText:`#ffffff`,inactiveTitle:`#008000`,inactiveTitleText:`#ffffff`,highlight:`#800080`,highlightText:`#ffffff`,menu:`#000000`,menuText:`#ffffff`,infoBk:`#000000`,infoText:`#ffffff`,desktop:`#000000`,appWorkspace:`#000000`,scrollbar:`#000000`},highContrastWhite:{buttonFace:`#ffffff`,buttonText:`#000000`,buttonHighlight:`#c0c0c0`,buttonLight:`#c0c0c0`,buttonShadow:`#808080`,buttonDkShadow:`#000000`,grayText:`#00ff00`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#000000`,activeTitleText:`#ffffff`,inactiveTitle:`#ffffff`,inactiveTitleText:`#000000`,highlight:`#000000`,highlightText:`#ffffff`,menu:`#ffffff`,menuText:`#000000`,infoBk:`#ffffff`,infoText:`#000000`,desktop:`#ffffff`,appWorkspace:`#808080`,scrollbar:`#c0c0c0`},lilac:{buttonFace:`#aea8d9`,buttonText:`#000000`,buttonHighlight:`#d8d5ec`,buttonLight:`#aea8d9`,buttonShadow:`#5a4eb1`,buttonDkShadow:`#000000`,grayText:`#5a4eb1`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#5a4eb1`,activeTitleText:`#ffffff`,inactiveTitle:`#808080`,inactiveTitleText:`#ffffff`,highlight:`#5a4eb1`,highlightText:`#ffffff`,menu:`#aea8d9`,menuText:`#000000`,infoBk:`#ffffff`,infoText:`#000000`,desktop:`#000000`,appWorkspace:`#5a4eb1`,scrollbar:`#aea8d9`},maple:{buttonFace:`#e6d8ae`,buttonText:`#000000`,buttonHighlight:`#f2ecd7`,buttonLight:`#e6d8ae`,buttonShadow:`#c6a646`,buttonDkShadow:`#000000`,grayText:`#c6a646`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#800000`,activeTitleText:`#ffffff`,inactiveTitle:`#c6a646`,inactiveTitleText:`#f2ecd7`,highlight:`#c6a646`,highlightText:`#000000`,menu:`#e6d8ae`,menuText:`#000000`,infoBk:`#ffffff`,infoText:`#000000`,desktop:`#000000`,appWorkspace:`#c6a646`,scrollbar:`#f2ecd7`},marine:{buttonFace:`#88c0b8`,buttonText:`#000000`,buttonHighlight:`#c8e0d8`,buttonLight:`#88c0b8`,buttonShadow:`#489088`,buttonDkShadow:`#000000`,grayText:`#489088`,window:`#c8e0d8`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#000080`,activeTitleText:`#ffffff`,inactiveTitle:`#489088`,inactiveTitleText:`#c0c0c0`,highlight:`#000080`,highlightText:`#ffffff`,menu:`#88c0b8`,menuText:`#000000`,infoBk:`#c8e0d8`,infoText:`#000000`,desktop:`#2c4e47`,appWorkspace:`#4b8d84`,scrollbar:`#c8e0d8`},plum:{buttonFace:`#a89890`,buttonText:`#000000`,buttonHighlight:`#d8d0c8`,buttonLight:`#a89890`,buttonShadow:`#786058`,buttonDkShadow:`#000000`,grayText:`#786058`,window:`#d8d0c8`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#484060`,activeTitleText:`#ffffff`,inactiveTitle:`#786058`,inactiveTitleText:`#a89890`,highlight:`#008080`,highlightText:`#d8d0c8`,menu:`#a89890`,menuText:`#000000`,infoBk:`#d5ccc8`,infoText:`#300058`,desktop:`#402840`,appWorkspace:`#74635a`,scrollbar:`#d8d0c8`},pumpkin:{buttonFace:`#ecd59d`,buttonText:`#000000`,buttonHighlight:`#f5eacf`,buttonLight:`#ecd59d`,buttonShadow:`#d7a52f`,buttonDkShadow:`#000000`,grayText:`#d7a52f`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#d7a52f`,activeTitleText:`#ffffff`,inactiveTitle:`#a0a0a4`,inactiveTitleText:`#f5eacf`,highlight:`#800080`,highlightText:`#ffffff`,menu:`#ecd59d`,menuText:`#000000`,infoBk:`#ffffff`,infoText:`#800080`,desktop:`#420042`,appWorkspace:`#f5eacf`,scrollbar:`#f5eacf`},rainyDay:{buttonFace:`#8399b1`,buttonText:`#000000`,buttonHighlight:`#c1ccd9`,buttonLight:`#8399b1`,buttonShadow:`#4f657d`,buttonDkShadow:`#000000`,grayText:`#4f657d`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#4f657d`,activeTitleText:`#ffffff`,inactiveTitle:`#808080`,inactiveTitleText:`#c1ccd9`,highlight:`#4f657d`,highlightText:`#ffffff`,menu:`#8399b1`,menuText:`#000000`,infoBk:`#ffffff`,infoText:`#000000`,desktop:`#000000`,appWorkspace:`#808080`,scrollbar:`#c1ccd9`},redWhiteAndBlue:{buttonFace:`#c0c0c0`,buttonText:`#000000`,buttonHighlight:`#ffffff`,buttonLight:`#c0c0c0`,buttonShadow:`#808080`,buttonDkShadow:`#000000`,grayText:`#808080`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#800000`,activeTitleText:`#ffffff`,inactiveTitle:`#808080`,inactiveTitleText:`#c0c0c0`,highlight:`#800000`,highlightText:`#ffffff`,menu:`#c0c0c0`,menuText:`#000000`,infoBk:`#ffffff`,infoText:`#000080`,desktop:`#000042`,appWorkspace:`#ffffff`,scrollbar:`#c0c0c0`},rose:{buttonFace:`#cfafb7`,buttonText:`#000000`,buttonHighlight:`#e7d8dc`,buttonLight:`#cfafb7`,buttonShadow:`#9f6070`,buttonDkShadow:`#000000`,grayText:`#9f6070`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#9f6070`,activeTitleText:`#ffffff`,inactiveTitle:`#a0a0a4`,inactiveTitleText:`#7d7d7d`,highlight:`#9f6070`,highlightText:`#ffffff`,menu:`#cfafb7`,menuText:`#000000`,infoBk:`#ffffff`,infoText:`#000000`,desktop:`#808080`,appWorkspace:`#9f6070`,scrollbar:`#cfafb7`},slate:{buttonFace:`#9db9c8`,buttonText:`#000000`,buttonHighlight:`#cedce3`,buttonLight:`#9db9c8`,buttonShadow:`#558097`,buttonDkShadow:`#000000`,grayText:`#558097`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#558097`,activeTitleText:`#ffffff`,inactiveTitle:`#808080`,inactiveTitleText:`#c0c0c0`,highlight:`#558097`,highlightText:`#ffffff`,menu:`#9db9c8`,menuText:`#000000`,infoBk:`#ffffff`,infoText:`#000000`,desktop:`#414141`,appWorkspace:`#424242`,scrollbar:`#cedce3`},spruce:{buttonFace:`#a2c8a9`,buttonText:`#000000`,buttonHighlight:`#d0e3d3`,buttonLight:`#a2c8a9`,buttonShadow:`#599764`,buttonDkShadow:`#000000`,grayText:`#599764`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#599764`,activeTitleText:`#ffffff`,inactiveTitle:`#808080`,inactiveTitleText:`#d0e3d3`,highlight:`#599764`,highlightText:`#ffffff`,menu:`#a2c8a9`,menuText:`#000000`,infoBk:`#ffffff`,infoText:`#000000`,desktop:`#213f21`,appWorkspace:`#d0e3d3`,scrollbar:`#d0e3d3`},storm:{buttonFace:`#c0c0c0`,buttonText:`#000000`,buttonHighlight:`#ffffff`,buttonLight:`#c0c0c0`,buttonShadow:`#808080`,buttonDkShadow:`#000000`,grayText:`#808080`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#800080`,activeTitleText:`#ffffff`,inactiveTitle:`#808080`,inactiveTitleText:`#c0c0c0`,highlight:`#800080`,highlightText:`#ffffff`,menu:`#c0c0c0`,menuText:`#000000`,infoBk:`#ffffff`,infoText:`#800080`,desktop:`#000000`,appWorkspace:`#808080`,scrollbar:`#c0c0c0`},teal:{buttonFace:`#c0c0c0`,buttonText:`#000000`,buttonHighlight:`#ffffff`,buttonLight:`#c0c0c0`,buttonShadow:`#808080`,buttonDkShadow:`#000000`,grayText:`#808080`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#008080`,activeTitleText:`#ffffff`,inactiveTitle:`#808080`,inactiveTitleText:`#fffbf0`,highlight:`#008080`,highlightText:`#ffffff`,menu:`#c0c0c0`,menuText:`#000000`,infoBk:`#ffffff`,infoText:`#000000`,desktop:`#004040`,appWorkspace:`#808080`,scrollbar:`#c0c0c0`},wheat:{buttonFace:`#dedea0`,buttonText:`#000000`,buttonHighlight:`#eeeed0`,buttonLight:`#dedea0`,buttonShadow:`#bcbc41`,buttonDkShadow:`#000000`,grayText:`#bcbc41`,window:`#ffffff`,windowText:`#000000`,windowFrame:`#000000`,activeTitle:`#808000`,activeTitleText:`#ffffff`,inactiveTitle:`#bcbc41`,inactiveTitleText:`#ffffff`,highlight:`#808000`,highlightText:`#ffffff`,menu:`#dedea0`,menuText:`#000000`,infoBk:`#ffffff`,infoText:`#000000`,desktop:`#00401d`,appWorkspace:`#bcbc41`,scrollbar:`#eeeed0`}},Fn={windowsStandard:`Windows Standard`,brick:`Brick`,desert:`Desert`,eggplant:`Eggplant`,highContrast1:`High Contrast #1`,highContrast2:`High Contrast #2`,highContrastBlack:`High Contrast Black`,highContrastWhite:`High Contrast White`,lilac:`Lilac`,maple:`Maple`,marine:`Marine`,plum:`Plum`,pumpkin:`Pumpkin`,rainyDay:`Rainy Day`,redWhiteAndBlue:`Red, White, and Blue`,rose:`Rose`,slate:`Slate`,spruce:`Spruce`,storm:`Storm`,teal:`Teal`,wheat:`Wheat`},In=e=>Object.keys(Nn).every(t=>!!e[t]),Ln=e=>{let t={};for(let n of Object.keys(Nn)){let r=e[n];r&&(t[Nn[n]]=r)}if(!In(e))return t;t[`--retro-gray-text-shadow`]=e.grayText.toLowerCase()===e.buttonShadow.toLowerCase()?e.buttonHighlight:`transparent`;let n=/^#([0-9a-f]{6})$/i.exec(e.desktop)?.[1];if(n){let[e,r,i]=[0,2,4].map(e=>parseInt(n.slice(e,e+2),16));t[`--retro-desktop-text`]=e*.299+r*.587+i*.114>150?`#000000`:`#ffffff`}return{...t,...jn(e)}}})),I,zn=o((()=>{I=`retro-ui`})),L,Bn=o((()=>{L=(...e)=>e.filter(e=>!!e).join(` `)})),Vn,Hn,Un=o((()=>{Vn=l(d()),Hn=(0,Vn.createContext)(void 0)})),Wn=s((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),R=s(((e,t)=>{t.exports=Wn()})),Gn,Kn,qn,Jn=o((()=>{Gn=l(R()),Xt(),d(),ft(),Rt(),Kn=function(e,t,n){return Gt.call(t,`css`)?Gn.jsx(Yt,qt(e,t),n):Gn.jsx(e,t,n)},qn=function(e,t,n){return Gt.call(t,`css`)?Gn.jsxs(Yt,qt(e,t),n):Gn.jsxs(e,t,n)}}));function Yn(e,t,n,r,i){let a=t&&typeof t==`string`?t.split(`.`):[t];for(r=0;r<a.length;r++)e=e?e[a[r]]:i;return e===i?n:Zn(e)?e[Xn]:e}var Xn,Zn,Qn,$n,er,tr,nr,rr,ir,ar,or,sr,cr=o((()=>{Xn=`__default`,Zn=e=>typeof e==`object`&&!!e&&`__default`in e,Qn=(e,t)=>{if(e&&e.variant){let n={};for(let r in e){let i=e[r];if(r===`variant`){let e=typeof i==`function`?i(t):i,r=Qn(Yn(t,e),t);n={...n,...r}}else n[r]=i}return n}return e},$n=[40,52,64].map(e=>e+`em`),er={space:[0,4,8,16,32,64,128,256,512],fontSizes:[12,14,16,20,24,32,48,64,72]},tr={bg:`backgroundColor`,m:`margin`,mt:`marginTop`,mr:`marginRight`,mb:`marginBottom`,ml:`marginLeft`,mx:`marginX`,my:`marginY`,p:`padding`,pt:`paddingTop`,pr:`paddingRight`,pb:`paddingBottom`,pl:`paddingLeft`,px:`paddingX`,py:`paddingY`},nr={marginX:[`marginLeft`,`marginRight`],marginY:[`marginTop`,`marginBottom`],paddingX:[`paddingLeft`,`paddingRight`],paddingY:[`paddingTop`,`paddingBottom`],scrollMarginX:[`scrollMarginLeft`,`scrollMarginRight`],scrollMarginY:[`scrollMarginTop`,`scrollMarginBottom`],scrollPaddingX:[`scrollPaddingLeft`,`scrollPaddingRight`],scrollPaddingY:[`scrollPaddingTop`,`scrollPaddingBottom`],size:[`width`,`height`]},rr={color:`colors`,background:`colors`,accentColor:`colors`,backgroundColor:`colors`,borderColor:`colors`,caretColor:`colors`,columnRuleColor:`colors`,outlineColor:`colors`,textDecorationColor:`colors`,opacity:`opacities`,transition:`transitions`,margin:`space`,marginTop:`space`,marginRight:`space`,marginBottom:`space`,marginLeft:`space`,marginX:`space`,marginY:`space`,marginBlock:`space`,marginBlockEnd:`space`,marginBlockStart:`space`,marginInline:`space`,marginInlineEnd:`space`,marginInlineStart:`space`,padding:`space`,paddingTop:`space`,paddingRight:`space`,paddingBottom:`space`,paddingLeft:`space`,paddingX:`space`,paddingY:`space`,paddingBlock:`space`,paddingBlockEnd:`space`,paddingBlockStart:`space`,paddingInline:`space`,paddingInlineEnd:`space`,paddingInlineStart:`space`,scrollMargin:`space`,scrollMarginTop:`space`,scrollMarginRight:`space`,scrollMarginBottom:`space`,scrollMarginLeft:`space`,scrollMarginX:`space`,scrollMarginY:`space`,scrollPadding:`space`,scrollPaddingTop:`space`,scrollPaddingRight:`space`,scrollPaddingBottom:`space`,scrollPaddingLeft:`space`,scrollPaddingX:`space`,scrollPaddingY:`space`,inset:`space`,insetBlock:`space`,insetBlockEnd:`space`,insetBlockStart:`space`,insetInline:`space`,insetInlineEnd:`space`,insetInlineStart:`space`,top:`space`,right:`space`,bottom:`space`,left:`space`,gridGap:`space`,gridColumnGap:`space`,gridRowGap:`space`,gap:`space`,columnGap:`space`,rowGap:`space`,fontFamily:`fonts`,fontSize:`fontSizes`,fontWeight:`fontWeights`,lineHeight:`lineHeights`,letterSpacing:`letterSpacings`,border:`borders`,borderTop:`borders`,borderRight:`borders`,borderBottom:`borders`,borderLeft:`borders`,borderWidth:`borderWidths`,borderStyle:`borderStyles`,borderRadius:`radii`,borderTopRightRadius:`radii`,borderTopLeftRadius:`radii`,borderBottomRightRadius:`radii`,borderBottomLeftRadius:`radii`,borderTopWidth:`borderWidths`,borderTopColor:`colors`,borderTopStyle:`borderStyles`,borderBottomWidth:`borderWidths`,borderBottomColor:`colors`,borderBottomStyle:`borderStyles`,borderLeftWidth:`borderWidths`,borderLeftColor:`colors`,borderLeftStyle:`borderStyles`,borderRightWidth:`borderWidths`,borderRightColor:`colors`,borderRightStyle:`borderStyles`,borderBlock:`borders`,borderBlockColor:`colors`,borderBlockEnd:`borders`,borderBlockEndColor:`colors`,borderBlockEndStyle:`borderStyles`,borderBlockEndWidth:`borderWidths`,borderBlockStart:`borders`,borderBlockStartColor:`colors`,borderBlockStartStyle:`borderStyles`,borderBlockStartWidth:`borderWidths`,borderBlockStyle:`borderStyles`,borderBlockWidth:`borderWidths`,borderEndEndRadius:`radii`,borderEndStartRadius:`radii`,borderInline:`borders`,borderInlineColor:`colors`,borderInlineEnd:`borders`,borderInlineEndColor:`colors`,borderInlineEndStyle:`borderStyles`,borderInlineEndWidth:`borderWidths`,borderInlineStart:`borders`,borderInlineStartColor:`colors`,borderInlineStartStyle:`borderStyles`,borderInlineStartWidth:`borderWidths`,borderInlineStyle:`borderStyles`,borderInlineWidth:`borderWidths`,borderStartEndRadius:`radii`,borderStartStartRadius:`radii`,columnRuleWidth:`borderWidths`,boxShadow:`shadows`,textShadow:`shadows`,zIndex:`zIndices`,width:`sizes`,minWidth:`sizes`,maxWidth:`sizes`,height:`sizes`,minHeight:`sizes`,maxHeight:`sizes`,flexBasis:`sizes`,size:`sizes`,blockSize:`sizes`,inlineSize:`sizes`,maxBlockSize:`sizes`,maxInlineSize:`sizes`,minBlockSize:`sizes`,minInlineSize:`sizes`,columnWidth:`sizes`,fill:`colors`,stroke:`colors`},ir=(e,t)=>{if(typeof t!=`number`||t>=0){if(typeof t==`string`&&t.startsWith(`-`)){let n=t.substring(1),r=Yn(e,n,n);return typeof r==`number`?r*-1:`-${r}`}return Yn(e,t,t)}let n=Math.abs(t),r=Yn(e,n,n);return typeof r==`string`?`-`+r:Number(r)*-1},ar=[`margin`,`marginTop`,`marginRight`,`marginBottom`,`marginLeft`,`marginX`,`marginY`,`marginBlock`,`marginBlockEnd`,`marginBlockStart`,`marginInline`,`marginInlineEnd`,`marginInlineStart`,`top`,`bottom`,`left`,`right`].reduce((e,t)=>({...e,[t]:ir}),{}),or=e=>t=>{let n={},r=[null,...(t&&t.breakpoints||$n).map(e=>e.includes(`@media`)?e:`@media screen and (min-width: ${e})`)];for(let i in e){let a=i,o=e[a];if(typeof o==`function`&&(o=o(t||{})),o!==!1&&o!=null){if(!Array.isArray(o))n[a]=o;else for(let e=0;e<o.slice(0,r.length).length;e++){let t=r[e];t?(n[t]=n[t]||{},o[e]!=null&&(n[t][a]=o[e])):n[a]=o[e]}}}return n},sr=(e={})=>(t={})=>{let n={...er,...`theme`in t?t.theme:t},r=Qn(typeof e==`function`?e(n):e,n),i=or(r)(n),a={};for(let e in i){let t=i[e],r=typeof t==`function`?t(n):t;if(r&&typeof r==`object`){if(Zn(r)){a[e]=r[Xn];continue}a[e]=sr(r)(n);continue}let o=e in tr?tr[e]:e,s=o in rr?rr[o]:void 0,c=s?n?.[s]:Yn(n,o,{}),l=Yn(ar,o,Yn)(c,r,r);if(o in nr){let e=nr[o];for(let t=0;t<e.length;t++)a[e[t]]=l}else a[o]=l}return a}}));function lr(e){if(!e||!e.sx&&!e.css)return e;let t={};for(let n in e)n!==`sx`&&(t[n]=e[n]);return t.css=ur(e),t}var ur,dr=o((()=>{cr(),ur=e=>t=>[sr(e.sx)(t),typeof e.css==`function`?e.css(t):e.css]})),z,B,fr=o((()=>{Jn(),dr(),d(),z=(e,t,n)=>Kn(e,lr(t),n),B=(e,t,n)=>qn(e,lr(t),n)})),pr,mr=o((()=>{pr=l(d()),fr()})),hr=o((()=>{d()})),gr=o((()=>{hr(),Un()})),_r,vr,yr=o((()=>{_r=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,vr=Qe(function(e){return _r.test(e)||e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)<91})})),br,xr,Sr,Cr,wr,Tr,Er,Dr,Or=o((()=>{$t(),Nt(),Rt(),gt(),br=l(d()),yr(),xr=!1,Sr=vr,Cr=function(e){return e!==`theme`},wr=function(e){return typeof e==`string`&&e.charCodeAt(0)>96?Sr:Cr},Tr=function(e,t,n){var r;if(t){var i=t.shouldForwardProp;r=e.__emotion_forwardProp&&i?function(t){return e.__emotion_forwardProp(t)&&i(t)}:i}return typeof r!=`function`&&n&&(r=e.__emotion_forwardProp),r},Er=function(e){var t=e.cache,n=e.serialized,r=e.isStringTag;return mt(t,n,r),Lt(function(){return ht(t,n,r)}),null},Dr=function e(t,n){var r=t.__emotion_real===t,i=r&&t.__emotion_base||t,a,o;n!==void 0&&(a=n.label,o=n.target);var s=Tr(t,n,r),c=s||wr(i),l=!c(`as`);return function(){var u=arguments,d=r&&t.__emotion_styles!==void 0?t.__emotion_styles.slice(0):[];if(a!==void 0&&d.push(`label:`+a+`;`),u[0]==null||u[0].raw===void 0)d.push.apply(d,u);else{var f=u[0];d.push(f[0]);for(var p=u.length,m=1;m<p;m++)d.push(u[m],f[m])}var h=Ht(function(e,t,n){var r=l&&e.as||i,a=``,u=[],f=e;if(e.theme==null){for(var p in f={},e)f[p]=e[p];f.theme=br.useContext(Ut)}typeof e.className==`string`?a=pt(t.registered,u,e.className):e.className!=null&&(a=e.className+` `);var m=St(d.concat(u),t.registered,f);a+=t.key+`-`+m.name,o!==void 0&&(a+=` `+o);var h=l&&s===void 0?wr(r):c,g={};for(var _ in e)l&&_===`as`||h(_)&&(g[_]=e[_]);return g.className=a,n&&(g.ref=n),br.createElement(br.Fragment,null,br.createElement(Er,{cache:t,serialized:m,isStringTag:typeof r==`string`}),br.createElement(r,g))});return h.displayName=a===void 0?`Styled(`+(typeof i==`string`?i:i.displayName||i.name||`Component`)+`)`:a,h.defaultProps=t.defaultProps,h.__emotion_real=h,h.__emotion_base=i,h.__emotion_styles=d,h.__emotion_forwardProp=s,Object.defineProperty(h,"toString",{value:function(){return o===void 0&&xr?`NO_COMPONENT_SELECTOR`:`.`+o}}),h.withComponent=function(t,r){return e(t,lt({},n,r,{shouldForwardProp:Tr(h,r,!0)})).apply(void 0,d)},h}}})),kr,V,Ar=o((()=>{Or(),Rt(),d(),kr=`a.abbr.address.area.article.aside.audio.b.base.bdi.bdo.big.blockquote.body.br.button.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.keygen.label.legend.li.link.main.map.mark.marquee.menu.menuitem.meta.meter.nav.noscript.object.ol.optgroup.option.output.p.param.picture.pre.progress.q.rp.rt.ruby.s.samp.script.section.select.small.source.span.strong.style.sub.summary.sup.table.tbody.td.textarea.tfoot.th.thead.time.title.tr.track.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.foreignObject.g.image.line.linearGradient.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.text.tspan`.split(`.`),V=Dr.bind(null),kr.forEach(function(e){V[e]=V(e)})})),jr,H,Mr,Nr,Pr,Fr=o((()=>{Rn(),jr=Pn.windowsStandard,H=Object.fromEntries(Object.keys(Nn).map(e=>[e,`var(${Nn[e]}, ${jr[e]})`])),Mr=`var(--retro-gray-text-shadow, ${H.buttonHighlight})`,Nr=`var(--retro-desktop-text, #ffffff)`,Pr=jr})),Ir=o((()=>{})),U,Lr,W,Rr=o((()=>{U=`
  'Pixelated MS Sans Serif',
  'MS Sans Serif',
  'Microsoft Sans Serif',
  Tahoma,
  Arial,
  sans-serif
`,Lr=`
  'Consolas', 
  'Monaco', 
  'Lucida Console', 
  'Liberation Mono', 
  'DejaVu Sans Mono', 
  'Courier New', 
  monospace
`,W={TINY:`8px`,SMALL:`11px`,NORMAL:`11px`,MEDIUM:`14px`,LARGE:`16px`,XLARGE:`20px`,DISPLAY:`24px`,GIANT:`32px`}})),zr,Br,Vr,Hr,Ur,Wr,Gr,Kr,qr,Jr,Yr,Xr=o((()=>{$t(),Fr(),zr=H.buttonDkShadow,Br=H.buttonShadow,Vr=H.buttonLight,Hr=H.buttonHighlight,Ur=N`
	border: 1px solid;
	border-color: ${Vr} ${zr} ${zr} ${Vr};
	border-radius: 0;
	box-shadow:
		inset 1px 1px 0 ${Hr},
		inset -1px -1px 0 ${Br};
`,Wr=N`
	border: 1px solid;
	border-color: ${Hr} ${zr} ${zr}
		${Hr};
	border-radius: 0;
	box-shadow:
		inset 1px 1px 0 ${Vr},
		inset -1px -1px 0 ${Br};
`,Gr=N`
	border: 1px solid;
	border-color: ${Br} ${Hr} ${Hr}
		${Br};
	border-radius: 0;
	box-shadow:
		inset 1px 1px 0 ${zr},
		inset -1px -1px 0 ${Vr};
`,Kr=N`
	border: 1px solid;
	border-color: ${zr} ${Hr} ${Hr}
		${zr};
	border-radius: 0;
	box-shadow:
		inset 1px 1px 0 ${Br},
		inset -1px -1px 0 ${Vr};
`,qr=N`
	border: 1px solid;
	border-color: ${Br} ${Hr} ${Hr}
		${Br};
	border-radius: 0;
	box-shadow: none;
`,Jr=Ur,Yr=N`
	border: 1px solid ${Br};
	border-radius: 0;
	box-shadow:
		inset 1px 1px 0 ${Hr},
		1px 1px 0 ${Hr};
`})),Zr,Qr,$r,ei,ti,ni,ri=o((()=>{$t(),Mn(),Xr(),mn(),Fr(),Zr=e=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' shape-rendering='crispEdges' ${e}</svg>`)}")`,Qr=Zr(`width='2' height='2'><rect width='2' height='2' fill='${an}'/><rect width='1' height='1' fill='${rn}'/><rect x='1' y='1' width='1' height='1' fill='${rn}'/>`),$r=(e,t)=>Dn(e,Zr(`width='16' height='16'><path transform='rotate(${t} 8 8)' d='M7 6h1v1h1v1h1v1h1v1H4V9h1V8h1V7h1z' fill='${nn}'/>`)),ei=Zr(`width='16' height='16'>${[3,7,11].map(e=>`<path d='M16 ${e}L${e} 16' stroke='${rn}'/><path d='M16 ${e+1}L${e+1} 16M16 ${e+2}L${e+2} 16' stroke='${on}'/>`).join(``)}`),ti=(e,t=H.buttonFace)=>N`
	${e(`::-webkit-scrollbar`)} {
		width: 16px;
		height: 16px;
	}

	${e(`::-webkit-scrollbar-track`)} {
		background-color: ${H.buttonFace};
		background-image: ${Dn(`scrollbar-track`,Qr)};
	}

	${e(`::-webkit-scrollbar-thumb`)} {
		${Ur}
		background-color: ${t};
	}

	${e(`::-webkit-scrollbar-button`)} {
		${Ur}
		display: none;
		width: 16px;
		height: 16px;
		background-color: ${H.buttonFace};
		background-repeat: no-repeat;
		background-position: center;
	}

	${e(`::-webkit-scrollbar-button:start:decrement`)},
	${e(`::-webkit-scrollbar-button:end:increment`)} {
		display: block;
	}

	${e(`::-webkit-scrollbar-button:active`)} {
		${Kr}
		background-position: calc(50% + 1px) calc(50% + 1px);
	}

	${e(`::-webkit-scrollbar-button:vertical:decrement`)} {
		background-image: ${$r(`scroll-up`,0)};
	}

	${e(`::-webkit-scrollbar-button:vertical:increment`)} {
		background-image: ${$r(`scroll-down`,180)};
	}

	${e(`::-webkit-scrollbar-button:horizontal:decrement`)} {
		background-image: ${$r(`scroll-left`,270)};
	}

	${e(`::-webkit-scrollbar-button:horizontal:increment`)} {
		background-image: ${$r(`scroll-right`,90)};
	}

	${e(`::-webkit-scrollbar-corner`)},
	${e(`::-webkit-resizer`)} {
		background-color: ${H.buttonFace};
	}

	${e(`::-webkit-resizer`)} {
		background-image: ${Dn(`scroll-grip`,ei)};
	}
`,ni=ti(e=>`&${e}`)})),ii,ai,oi,si,ci=o((()=>{$t(),Fr(),ii=(e=-4)=>N`
	&:focus {
		outline: none;
	}

	&:focus-visible {
		outline: 1px dotted currentColor;
		outline-offset: ${e}px;
	}
`,ai=N`
	color: ${H.grayText};
	text-shadow: 1px 1px 0 ${Mr};
`,oi=N`
	background-color: ${H.highlight};
	color: ${H.highlightText};

	@media (forced-colors: active) {
		forced-color-adjust: none;
		background-color: Highlight;
		color: HighlightText;
	}
`,si=N`
	@media (prefers-reduced-motion: reduce) {
		animation: none;
		transition: none;
	}
`}));function li(e,t){let n=di(e,t);if(n)return n;if(e in ui)return ui[e][1];switch(e){case`error`:return dn;case`success`:return un;case`warn`:return fn;case`secondary`:return ln;case`highlight`:return pn;default:return e}}var ui,di,fi,pi,mi,hi=o((()=>{mn(),Fr(),ui={primary:[cn,H.highlight],greyscale:[an,H.buttonFace],"greyscale-dark":[on,H.buttonShadow]},di=(e,t)=>{let n=t?.colors?.[e];if(!n)return;let r=ui[e];return r&&n.toLowerCase()===r[0].toLowerCase()?void 0:n},fi=(e,t)=>e===`primary`&&!di(e,t),pi=(e,t)=>fi(e,t)?H.activeTitle:li(e,t),mi=(e,t)=>fi(e,t)?H.activeTitleText:tn})),gi,_i,vi,yi,bi,xi,Si,Ci,wi,Ti,Ei,Di,Oi,ki,Ai,ji,Mi,Ni,Pi,Fi,Ii,Li=o((()=>{$t(),Xr(),mn(),Rr(),ci(),Fr(),Mn(),gi={small:{height:21,fontSize:`11px`,padding:`2px 4px`},medium:{height:23,fontSize:`11px`,padding:`3px 4px`},large:{height:26,fontSize:`11px`,padding:`4px 4px`}},_i=e=>e in gi,vi=Pr.buttonFace,yi=Pr.buttonShadow,bi=(e,t,n)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${t}'>${n}</svg>`)}")`,xi=`h7v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h-1z`,Si=e=>e?bi(7,4,`<path d='M0 0${xi}' fill='${e}'/>`):Dn(`arrow-down`,bi(7,4,`<path d='M0 0${xi}' fill='${en}'/>`)),Ci=Dn(`close`,bi(8,7,`<path d='M0 0h2v1h1v1h2V1h1V0h2v1H7v1H6v1H5v1h1v1h1v1h1v1H6V6H5V5H3v1H2v1H0V6h1V5h1V4h1V3H2V2H1V1H0V0z' fill='${en}'/>`)),wi=bi(11,10,`<path d='M5 0h1v1h1v2h1v2h1v2h1v2h1v1H0V9h1V7h1V5h1V3h1V1h1z' fill='#000'/><path d='M5 1h1v2h1v2h1v2h1v2H2V7h1V5h1V3h1z' fill='#ffff00'/><path d='M5 3h1v3H5zM5 7h1v1H5z' fill='#000'/>`),Ti=(e,t=`rest`)=>Dn(`drop-${e}-${t}`,Ei(e,t)),Ei=(e,t)=>{let n=Math.floor((e-4)/2);return t===`pressed`?bi(16,e,`<path d='M0 0h16v${e}H0z' fill='${yi}'/><path d='M1 1h14v${e-2}H1z' fill='${vi}'/><path d='M5 ${n+1}${xi}' fill='#000'/>`):bi(16,e,`<path d='M0 0h15v1H1v${e-2}H0z' fill='#fff'/><path d='M1 1h13v1H2v${e-4}H1z' fill='#dfdfdf'/><path d='M15 0h1v${e}H0v-1h15z' fill='#000'/><path d='M14 1h1v${e-2}H1v-1h13z' fill='#808080'/><path d='M2 2h12v${e-4}H2z' fill='${vi}'/>`+(t===`disabled`?`<path d='M5 ${n+1}${xi}' fill='#fff'/><path d='M4 ${n}${xi}' fill='${yi}'/>`:`<path d='M4 ${n}${xi}' fill='#000'/>`))},Di=N`
	box-sizing: border-box;
	margin: 0;
	border-radius: 0;
	font-family: ${U};
	font-size: 11px;
	line-height: normal;
	transition: none;
	-webkit-appearance: none;
	appearance: none;
`,Oi=e=>N`
	height: ${gi[e].height}px;
	padding: ${gi[e].padding};
	font-size: ${gi[e].fontSize};
`,ki=N`
	&::placeholder {
		color: ${H.grayText};
		font-style: normal;
		opacity: 1;
	}
`,Ai=`--retro-field-read-only-face`,ji=e=>`var(${Ai}, ${e})`,Mi=N`
	&:read-only:not(select) {
		${Ai}: ${H.buttonFace};
	}

	&:disabled {
		background-color: ${H.buttonFace};
		${ai}
		cursor: not-allowed;
	}
`,Ni=e=>{switch(e){case`filled`:return N`
				${Ur}
				background-color: ${H.buttonFace};
				color: ${H.buttonText};
				${ki}
				${ii(-3)}
				${Mi}
			`;case`outlined`:return N`
				border: 1px solid ${H.buttonShadow};
				box-shadow: none;
				background-color: ${ji(H.window)};
				color: ${H.windowText};
				${ki}
				outline: none;

				&:focus {
					outline: none;
					border-color: ${H.windowFrame};
				}

				${Mi}
			`;case`terminal`:return N`
				${Gr}
				background-color: #1a1a1a;
				color: #90ee90;
				font-family: ${Lr};
				letter-spacing: 0.02em;

				&::placeholder {
					color: rgba(144, 238, 144, 0.4);
					font-style: normal;
					opacity: 1;
				}

				${ii(-3)}

				&:disabled {
					background-color: #0f0f0f;
					color: #444;
					cursor: not-allowed;
				}
			`;default:return N`
				${Gr}
				background-color: ${ji(H.window)};
				color: ${H.windowText};
				${ki}
				outline: none;
				${Mi}
			`}},Pi=N`
	display: block;
	margin-bottom: 3px;
	font-family: ${U};
	font-size: 11px;
	font-weight: normal;
	line-height: 13px;
	color: ${H.buttonText};
`,Fi=N`
	margin-top: 3px;
	font-family: ${U};
	font-size: 11px;
	line-height: 13px;
	color: ${H.buttonText};
`,Ii=N`
	${Fi}
	padding-left: 15px;
	background: ${wi} no-repeat 0 1px;
`})),Ri=o((()=>{d()})),zi=o((()=>{Ri()})),Bi=o((()=>{d()})),Vi=o((()=>{Bi()})),Hi,Ui,Wi,Gi=o((()=>{Hi=l(d()),Ui=l(h()),Rn(),Un(),Wi=({children:e,position:t})=>{let[n,r]=(0,Hi.useState)(!1),[i]=(0,Hi.useState)(()=>typeof document<`u`?document.createElement(`div`):null);(0,Hi.useEffect)(()=>{if(i)return r(!0),document.body.appendChild(i),()=>{i.parentNode===document.body&&document.body.removeChild(i)}},[i]);let{top:a,bottom:o,left:s,right:c}=t??{},l=t!==void 0;(0,Hi.useEffect)(()=>{if(!i)return;let e=e=>e===void 0?``:`${e}px`;i.style.position=l?`fixed`:``,i.style.top=e(a),i.style.bottom=e(o),i.style.left=e(s),i.style.right=e(c)},[i,l,a,o,s,c]);let u=(0,Hi.useContext)(Hn);return(0,Hi.useEffect)(()=>{if(!i||!u)return;let e=Object.entries(Ln(u));for(let[t,n]of e)i.style.setProperty(t,n);return()=>{for(let[t]of e)i.style.removeProperty(t)}},[i,u]),n&&i?Ui.createPortal(e,i):null}})),Ki=o((()=>{d()})),qi=o((()=>{Ki()})),Ji=o((()=>{d()})),Yi=o((()=>{Ji()})),Xi=o((()=>{d()})),Zi=o((()=>{Xi()})),Qi=o((()=>{d()})),$i=o((()=>{Qi()})),G=o((()=>{d()})),ea=o((()=>{G()})),ta,na,ra,ia,aa,oa,sa,ca=o((()=>{$t(),Ar(),Xr(),mn(),Rr(),ci(),Fr(),ta=P`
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
`,na={small:{height:21,minWidth:60,padY:2,padX:8,font:11},medium:{height:23,minWidth:75,padY:3,padX:12,font:11},large:{height:28,minWidth:100,padY:5,padX:16,font:12}},ra=e=>{let{padY:t,padX:n}=na[e];return`${t+1}px ${n-1}px ${t-1}px ${n+1}px`},ia=(e,t)=>N`
	&:active:not(:disabled) {
		${t&&Kr}
		padding: ${ra(e)};
	}
`,aa=(e,t)=>N`
	background: ${e};
	color: ${t};
	${Wr}
`,oa=e=>{switch(e){case`primary`:return aa(H.highlight,H.highlightText);case`secondary`:return aa(H.buttonFace,H.buttonText);case`success`:return aa(un,tn);case`warning`:return aa(fn,en);case`error`:return aa(dn,tn);case`outline`:return N`
				background: ${H.buttonFace};
				color: ${H.buttonText};
				border: 1px solid ${H.windowFrame};
			`;default:return N`
				background: transparent;
				color: ${H.buttonText};
				border: 1px solid transparent;

				/* Like a toolbar button, the edge shows under the pointer. */
				&:hover:not(:disabled),
				&:focus-visible:not(:disabled) {
					${Wr}
				}
			`}},sa=V.button`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	position: relative;
	box-sizing: border-box;
	margin: 0;

	min-width: ${e=>na[e.$size].minWidth}px;
	height: ${e=>na[e.$size].height}px;
	padding: ${e=>`${na[e.$size].padY}px ${na[e.$size].padX}px`};

	font-family: ${U};
	font-size: ${e=>na[e.$size].font}px;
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

	${ii(-4)}

	${e=>oa(e.variant)}

	${e=>!e.$disableClickEffect&&ia(e.$size,e.variant!==`outline`)}

	&:disabled {
		cursor: not-allowed;
		${ai}
		${e=>e.variant!==`flat`&&`background: ${H.buttonFace};`}
		filter: none;
		transform: none;
	}

	/* Flat black borders of neighbours in a ButtonGroup share one line. */
	${e=>e.$isButtonGroup&&e.variant===`outline`&&N`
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
			animation: ${ta} 1s infinite;
			${si}
		}
	}
`})),la,ua,da=o((()=>{la=l(d()),zn(),Bn(),ca(),mr(),ua=(0,la.forwardRef)(({className:e,variant:t=`secondary`,size:n=`medium`,isButtonGroup:r=!1,disableClickEffect:i=!1,children:a,sx:o,...s},c)=>z(sa,{ref:c,variant:t,$size:n,$isButtonGroup:r,$disableClickEffect:i,className:L(`button-root`,e,I),sx:o,...s,children:a})),ua.displayName=`Button`})),fa=o((()=>{da()})),pa=o((()=>{d()})),ma=o((()=>{pa()})),ha=o((()=>{d()})),ga=o((()=>{ha()})),_a=o((()=>{d()})),va=o((()=>{_a()})),ya,ba,xa,Sa,Ca,wa,Ta,Ea,Da,Oa=o((()=>{$t(),ya=l(d()),cr(),fr(),ba=`margin.marginTop.marginRight.marginBottom.marginLeft.marginX.marginY.m.mt.mr.mb.ml.mx.my.padding.paddingTop.paddingRight.paddingBottom.paddingLeft.paddingX.paddingY.p.pt.pr.pb.pl.px.py.color.backgroundColor.bg.opacity`.split(`.`),xa=e=>ba.includes(e),Sa=e=>{let t={};for(let n of ba)t[n]=e[n];return t},Ca=(0,ya.forwardRef)(function(e,t){let n=Wt(),{__themeKey:r=`variants`,__css:i,variant:a,css:o,sx:s,as:c=`div`,...l}=e,u={boxSizing:`border-box`,margin:0,minWidth:0},d=sr(i)(n),f=Yn(n,`${r}.${a}`)||Yn(n,a),p=[u,d,f&&sr(f)(n),sr(s)(n),sr(Sa(l))(n),o];return ba.forEach(e=>{delete l[e]}),z(c,{ref:t,css:p,...l})}),wa=ya.forwardRef(function(e,t){let{sx:n}=e;return z(Ca,{ref:t,...e,sx:e=>({display:`flex`,...typeof n==`function`?n(e):n})})}),Ta=e=>t=>{let n={};for(let r in t)e(r||``)&&(n[r]=t[r]);return n},Ea=/^m[trblxy]?$/,Ta(e=>Ea.test(e)),Ta(e=>!Ea.test(e)),Da=ya.forwardRef(function({size:e=24,...t},n){let r={xmlns:`http://www.w3.org/2000/svg`,width:e,height:e,viewBox:`0 0 24 24`,fill:`currentcolor`,...t};return z(Ca,{ref:n,as:`svg`,...r})}),Da.displayName=`SVG`,z(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`24`,height:`24`,fill:`currentColor`,viewBox:`0 0 24 24`,children:z(`path`,{d:`M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z`})}),Ta(xa),Ta(e=>!xa(e))})),ka=o((()=>{$t(),dr(),cr(),fr(),Oa()})),Aa,ja=o((()=>{Mn(),Aa=Dn(`dither`,`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='2' height='2'%3E%3Cpath d='M0 0h1v1H0zM1 1h1v1H1z' fill='%23fff'/%3E%3C/svg%3E")`)})),Ma,Na,Pa,Fa,Ia,La,Ra=o((()=>{Ar(),ka(),Xr(),mn(),Rr(),ja(),ci(),Fr(),Mn(),hi(),Ma=e=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='7' height='7'%3E%3Cpath d='M7 0H6v1H5v1H4v1H3v1H2V3H1V2H0v3h1v1h1v1h1V6h1V5h1V4h1V3h1V0z' fill='${encodeURIComponent(e)}'/%3E%3C/svg%3E")`,Na=Pr.buttonShadow,Pa=e=>/^var\(--[\w-]+, (.+)\)$/.exec(e)?.[1]??e,Fa=V.input`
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
	background-color: ${H.window};
	${Gr}

	&::before {
		content: '';
		position: absolute;
		top: 2px;
		left: 2px;
		width: 7px;
		height: 7px;
		opacity: 0;
		/* The tick is black, or the text colour of the colour scheme, unless a
		   colour other than the default is asked for. */
		background-image: ${e=>e.$color===`primary`?Dn(`tick`,Ma(en)):Ma(Pa(li(e.$color,e.theme)))};
	}

	&:checked::before {
		opacity: 1;
	}

	/* Third state: a dithered box with a grey tick. */
	&:indeterminate {
		background-color: ${H.buttonFace};
		background-image: ${Aa};

		&::before {
			opacity: 1;
			background-image: ${Dn(`tick-gray`,Ma(Na))};
		}
	}

	&:active:not([disabled]) {
		background-color: ${H.buttonFace};
		background-image: none;
	}

	${ii(1)}

	&:disabled {
		cursor: not-allowed;
		background-color: ${H.buttonFace};
		background-image: none;

		&::before {
			background-image: ${Dn(`tick-gray`,Ma(Na))};
		}
	}
`,Ia=V(wa)`
	align-items: center;
`,La=V.label`
	display: inline-flex;
	align-items: center;
	cursor: pointer;
	gap: 6px;
	font-family: ${U};
	font-size: 11px;
	line-height: 13px;
	color: ${H.buttonText};
	${e=>e.$disabled&&ai}
	${e=>e.$disabled&&`cursor: not-allowed;`}

	&:active input:not([disabled]) {
		background-color: ${H.buttonFace};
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
`})),za,Ba,Va=o((()=>{za=l(d()),zn(),Bn(),Ra(),mr(),Ba=(0,za.forwardRef)(({id:e,className:t,color:n=`primary`,sx:r,label:i,indeterminate:a,...o},s)=>{let c=(0,za.useId)();e??=c;let l=(0,za.useRef)(null),u=(0,za.useCallback)(e=>{l.current=e,typeof s==`function`?s(e):s&&typeof s==`object`&&(s.current=e)},[s]);(0,za.useEffect)(()=>{l.current&&(l.current.indeterminate=a??!1)},[a]);let d=z(Fa,{id:e,type:`checkbox`,className:i?void 0:L(`checkbox-root`,t,I),$color:n,sx:r,ref:u,...o});return i?z(Ia,{className:L(`checkbox-root`,t,I),children:B(La,{htmlFor:e,$disabled:o.disabled,className:I,children:[d,z(`span`,{children:i})]})}):d}),Ba.displayName=`Checkbox`})),Ha=o((()=>{Va()})),Ua=o((()=>{d()})),Wa=o((()=>{Ua()})),Ga=o((()=>{d()})),Ka=o((()=>{Ga()})),qa=o((()=>{d()})),Ja=o((()=>{qa()})),Ya=o((()=>{d()})),Xa=o((()=>{Ya()})),Za,Qa,$a,eo,to,no,ro=o((()=>{Za=l(d()),Qa=`a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])`,$a=[],eo=()=>$a.reduce((e,t)=>!e||t.layer>=e.layer?t:e,void 0),to=e=>{eo()?.handler.current?.(e)},no=(e,t,n,r=0)=>{let i=(0,Za.useRef)(()=>void 0),a=(0,Za.useRef)(null);return i.current=e=>{if(e.key===`Escape`){n(e);return}let r=t.current;if(e.key!==`Tab`||!r)return;let i=Array.from(r.querySelectorAll(Qa)),o=i[0]??r,s=i[i.length-1]??r,c=document.activeElement;if(r.contains(c))e.shiftKey?(c===o||c===r)&&(e.preventDefault(),s.focus()):c===s&&(e.preventDefault(),o.focus());else{if(a.current===e)return;e.preventDefault(),o.focus()}},(0,Za.useEffect)(()=>{if(!e)return;let t={handler:i,layer:r};return $a.push(t),$a.length===1&&window.addEventListener(`keydown`,to),()=>{$a.splice($a.indexOf(t),1),$a.length===0&&window.removeEventListener(`keydown`,to)}},[e,r]),{isTopOverlay:(0,Za.useCallback)(()=>eo()?.handler===i,[]),markKeyFromInside:(0,Za.useCallback)(e=>{a.current=e.nativeEvent},[])}}})),io=o((()=>{d()})),ao=o((()=>{io()})),oo=o((()=>{d()})),so=o((()=>{oo()})),co,lo,uo,fo,po=o((()=>{$t(),Ar(),mn(),Rr(),Fr(),Li(),co=V.input`
	${Di}
	${e=>Ni(e.$variant)}

	${e=>_i(e.$size)?N`
					${Oi(e.$size)}
					min-width: ${e.$size===`small`?`150px`:`200px`};
				`:N`
					font-size: ${e.$size};
					padding: 3px 4px;
				`}

	${e=>e.$multiline&&N`
			height: auto;
			resize: vertical;
			min-height: 60px;
			line-height: 1.3;
		`}
`,lo=V.div`
	display: flex;
	flex-direction: column;
	width: auto;
	position: relative;

	${e=>e.$variant===`terminal`&&N`
			background: ${H.buttonText};
			padding: 4px;
			border: 4px solid #333;
		`}
`,uo=V.label`
	${Pi}

	${e=>e.$variant===`terminal`&&N`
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

	${e=>e.$required&&N`
			&::after {
				content: ' *';
			}
		`}
`,fo=V.div`
	${e=>e.$error?Ii:Fi}

	${e=>e.$variant===`terminal`&&N`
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
`})),mo,ho,go=o((()=>{mo=l(d()),zn(),Bn(),po(),mr(),ho=(0,mo.forwardRef)(({id:e,className:t,variant:n=`classic`,size:r=`medium`,multiline:i=!1,label:a,helperText:o,error:s=!1,sx:c,"aria-describedby":l,...u},d)=>{let f=i?`textarea`:`input`,p=(0,mo.useId)(),m=e??(a===void 0?void 0:p),h=o===void 0?void 0:`${p}-helper`,g=z(co,{as:f,ref:d,id:m,$variant:n,$multiline:i,$size:r,$error:s,"aria-invalid":s||void 0,"aria-describedby":L(l,h)||void 0,className:L(`input-root`,`retro-input-root`,`retro-input--${n}`,t,I),sx:c,...u});return a===void 0&&o===void 0&&!s?g:B(lo,{$variant:n,children:[a!==void 0&&z(uo,{htmlFor:m,$variant:n,$required:!!u.required,children:a}),g,(o!==void 0||s)&&z(fo,{id:h,"aria-hidden":o===void 0||void 0,$variant:n,$error:s,children:o??`\xA0`})]})}),ho.displayName=`Input`})),_o=o((()=>{go()})),vo=o((()=>{d()})),yo=o((()=>{vo()})),bo,xo,So,Co,wo,To,Eo,Do,Oo,ko,Ao,jo,Mo,No,Po,Fo,Io,Lo,K,Ro=o((()=>{$t(),Ar(),Xr(),Rr(),ci(),Fr(),Mn(),hi(),bo=(e,t,n)=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${t}' shape-rendering='crispEdges'%3E${n}%3C/svg%3E")`,xo=`M0 0h2v1H0zM6 0h2v1H6zM1 1h2v1H1zM5 1h2v1H5zM2 2h4v1H2zM3 3h2v1H3zM2 4h4v1H2zM1 5h2v1H1zM5 5h2v1H5zM0 6h2v1H0zM6 6h2v1H6z`,So=Dn(`close`,bo(8,7,`%3Cpath d='${xo}'/%3E`)),Co=Dn(`close-disabled`,bo(9,8,`%3Cpath transform='translate(1 1)' fill='%23fff' d='${xo}'/%3E%3Cpath fill='%23808080' d='${xo}'/%3E`)),wo=Dn(`size-grip`,bo(12,12,`%3Cpath fill='%23fff' d='M11 0h1v1h-1zM10 1h1v1h-1zM9 2h1v1H9zM8 3h1v1H8zM7 4h1v1H7zM11 4h1v1h-1zM6 5h1v1H6zM10 5h1v1h-1zM5 6h1v1H5zM9 6h1v1H9zM4 7h1v1H4zM8 7h1v1H8zM3 8h1v1H3zM7 8h1v1H7zM11 8h1v1h-1zM2 9h1v1H2zM6 9h1v1H6zM10 9h1v1h-1zM1 10h1v1H1zM5 10h1v1H5zM9 10h1v1H9zM0 11h1v1H0zM4 11h1v1H4zM8 11h1v1H8z'/%3E%3Cpath fill='%23808080' d='M11 1h1v1h-1zM10 2h2v1h-2zM9 3h2v1H9zM8 4h2v1H8zM7 5h2v1H7zM11 5h1v1h-1zM6 6h2v1H6zM10 6h2v1h-2zM5 7h2v1H5zM9 7h2v1H9zM4 8h2v1H4zM8 8h2v1H8zM3 9h2v1H3zM7 9h2v1H7zM11 9h1v1h-1zM2 10h2v1H2zM6 10h2v1H6zM10 10h2v1h-2zM1 11h2v1H1zM5 11h2v1H5zM9 11h2v1H9z'/%3E`)),To=N`
	display: flex;
	align-items: center;
	gap: 3px;
	box-sizing: border-box;
	height: 18px;
	padding: 0 2px;
	font-family: ${U};
	font-size: ${W.NORMAL};
	font-weight: bold;
	line-height: 18px;
	color: ${H.activeTitleText};
	flex-shrink: 0;
`,Eo=N`
	flex: 1;
	min-width: 0;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
`,Do=N`
	flex-shrink: 0;
	box-sizing: border-box;
	width: 16px;
	height: 14px;
	padding: 0;
	margin: 0;
	${Wr}
	background: ${H.buttonFace} ${So} no-repeat 3px 2px;
	color: ${H.buttonText};
	/* The glyph is a background image, so any text content is hidden. */
	font-size: 0;
	line-height: 0;
	cursor: pointer;

	&:active:not(:disabled) {
		${Kr}
		background-position: 4px 3px;
	}

	${ii(-3)}

	&:disabled {
		background-image: ${Co};
		cursor: not-allowed;
	}
`,Oo=V.div`
	position: fixed;
	display: flex;
	flex-direction: column;
	box-sizing: border-box;
	font-family: ${U};
	font-size: ${W.NORMAL};
	color: ${H.buttonText};
	background: ${H.buttonFace};
	${Ur}
	/* One pixel of face between the edge and the content. */
	padding: 2px;
	user-select: none;
	z-index: ${e=>e.$active?200:100};
	outline: none;
`,ko=V.div`
	${To}
	color: ${e=>e.$active?mi(e.$color,e.theme):H.inactiveTitleText};
	background: ${e=>e.$active?pi(e.$color,e.theme):H.inactiveTitle};
	cursor: ${e=>e.$draggable?`move`:`default`};
`,Ao={minimize:{width:6,height:2,left:3,top:8,d:`M0 0h6v2H0z`},maximize:{width:9,height:9,left:2,top:1,d:`M0 0h9v9H0zM1 2v6h7V2z`},restore:{width:8,height:9,left:2,top:1,d:`M2 0h6v6H6V5h1V2H3v1H2zM0 3h6v6H0zM1 5v3h4V5z`}},jo=V.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 16px;
	height: 16px;
	flex-shrink: 0;
	overflow: hidden;
	font-size: 14px;
	line-height: 16px;
`,Mo=V.span`
	${Eo}
`,No=V.div`
	display: flex;
	gap: 2px;
	flex-shrink: 0;
`,Po=V.button`
	${Do}
`,Fo=V.div`
	display: flex;
	flex-shrink: 0;
`,Io=V.button`
	${Do}
	position: relative;
	background-image: none;

	&:active:not(:disabled) {
		background-image: none;
	}

	& > svg {
		position: absolute;
		fill: currentColor;
	}

	&:active:not(:disabled) > svg {
		transform: translate(1px, 1px);
	}
`,Lo=V.div`
	flex: 1;
	min-height: 0;
	overflow: auto;
	padding: 8px;
	background: ${H.buttonFace};
	color: ${H.buttonText};
	user-select: text;
`,K=V.div`
	position: absolute;
	right: 2px;
	bottom: 2px;
	width: 12px;
	height: 12px;
	cursor: nwse-resize;
	background: ${wo} no-repeat;
`})),zo,Bo,Vo,Ho,Uo,Wo,Go=o((()=>{Ar(),Xr(),Rr(),ci(),Fr(),hi(),Ro(),zo=V.div`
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
	${Jr}
	/* Same frame as Window. */
	padding: 2px;
	background: ${H.buttonFace};

	font-family: ${U};
	font-size: ${W.NORMAL};
	color: ${H.buttonText};

	opacity: ${e=>+!!e.$open};
	visibility: ${e=>e.$open?`visible`:`hidden`};
	transition:
		opacity 0.1s linear,
		visibility 0.1s linear;
	${si}

	@media (max-width: 480px) {
		top: 10px;
		left: 10px;
		right: 10px;
		width: calc(100vw - 20px);
		max-width: none;
		transform: none;
	}
`,Bo=V.div`
	${To}
	color: ${e=>mi(e.$color,e.theme)};
	background: ${e=>pi(e.$color,e.theme)};
`,Vo=V.span`
	${Eo}
`,Ho=V.div`
	padding: 12px;
	background: ${H.buttonFace};
	color: ${H.buttonText};
	font-family: ${U};
	font-size: ${W.NORMAL};
	line-height: 1.4;

	flex: 1;
	min-height: 0;
	overflow-y: auto;
`,Uo=V.button`
	${Do}
`,Wo=V.div`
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
	${si}
`})),Ko,qo,Jo=o((()=>{Ko=l(d()),zn(),Bn(),ro(),Gi(),Go(),mr(),qo=(0,Ko.forwardRef)(({id:e,className:t,children:n,open:r=!1,onClose:i,initialFocus:a,color:o=`primary`,backdrop:s=!0,title:c=`Dialog`,sx:l,onKeyDownCapture:u,...d},f)=>{let p=(0,Ko.useId)(),m=`${e??p}-title`,h=(0,Ko.useRef)(null),g=(0,Ko.useRef)(null),_=(0,Ko.useRef)(a);_.current=a;let[v,y]=(0,Ko.useState)(null),b=e=>{h.current=e,y(e),typeof f==`function`?f(e):f&&(f.current=e)},{markKeyFromInside:x}=no(r,h,e=>i?.(e),1);return(0,Ko.useEffect)(()=>{if(!r||!v)return;g.current=document.activeElement;let e=_.current,t=typeof e==`string`?v.querySelector(e):e?.current,n=v.querySelectorAll(Qa);return(t??n[0]??v).focus(),()=>{g.current?.focus?.()}},[r,v]),r?B(Wi,{children:[s&&z(Wo,{$open:r,onClick:e=>i?.(e)}),B(zo,{$color:o,$open:r,ref:b,id:e,tabIndex:-1,sx:l,role:`dialog`,"aria-modal":`true`,"aria-labelledby":m,"data-state":r?`open`:`closed`,className:L(`modal-root`,t,I),...d,onKeyDownCapture:e=>{u?.(e),x(e)},children:[B(Bo,{$color:o,children:[z(Vo,{id:m,children:c}),z(Uo,{type:`button`,className:`modal-close-button`,onClick:e=>i?.(e),"aria-label":`Close Modal`})]}),z(Ho,{className:`modal-content`,children:n})]})]}):null}),qo.displayName=`Modal`})),Yo=o((()=>{Jo()})),Xo=o((()=>{d()})),Zo=o((()=>{Xo()})),Qo=o((()=>{d()})),$o=o((()=>{Qo()})),es=o((()=>{d()})),ts=o((()=>{es()})),ns=o((()=>{d()})),rs=o((()=>{ns()})),is,as,os,ss,cs,ls,us,ds,fs=o((()=>{Ar(),mn(),Rr(),ci(),Fr(),Mn(),is=Pr.buttonFace,as=Pr.buttonShadow,os=V.fieldset`
	border: none;
	padding: 0;
	margin: 0;

	display: flex;
	flex-direction: column;
	gap: 6px;

	font-family: ${U};
`,ss=e=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12'%3E%3Cpath d='M8 0H4v1H2v1H1v2H0v4h1v2h1V8H1V4h1V2h2V1h4v1h2V1H8V0z' fill='%23808080'/%3E%3Cpath d='M8 1H4v1H2v2H1v4h1v1h1V8H2V4h1V3h1V2h4v1h2V2H8V1z' fill='%23000'/%3E%3Cpath fill-rule='evenodd' d='M9 3h1v1H9V3zm1 5V4h1v4h-1zm-2 2V9h1V8h1v2H8zm-4 0v1h4v-1H4zm0 0V9H2v1h2z' fill='%23dfdfdf'/%3E%3Cpath d='M11 2h-1v2h1v4h-1v2H8v1H4v-1H2v1h2v1h4v-1h2v-1h1V8h1V4h-1V2z' fill='%23fff'/%3E%3Cpath d='M4 2h4v1h1v1h1v4H9v1H8v1H4V9H3V8H2V4h1V3h1V2z' fill='${encodeURIComponent(e)}'/%3E%3C/svg%3E")`,cs=e=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Cpath d='M3 0H1v1H0v2h1v1h2V3h1V1H3V0z' fill='${encodeURIComponent(e)}'/%3E%3C/svg%3E")`,ls=V.input`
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

	background: ${Dn(`radio`,ss(tn))} no-repeat;
	transition: none;

	&::after {
		content: '';
		position: absolute;
		top: 4px;
		left: 4px;
		width: 4px;
		height: 4px;
		background: ${Dn(`radio-dot`,cs(en))} no-repeat;
		opacity: 0;
	}

	&:checked::after {
		opacity: 1;
	}

	&:active:not([disabled]) {
		background-image: ${Dn(`radio-face`,ss(is))};
	}

	&:disabled {
		cursor: not-allowed;
		background-image: ${Dn(`radio-face`,ss(is))};

		&::after {
			background-image: ${Dn(`radio-dot-gray`,cs(as))};
		}
	}

	${ii(1)}

	/* With a label, the focus rectangle goes around the text, as in Windows. */
	&:focus-visible:has(+ label) {
		outline: none;
	}
`,us=V.div`
	display: flex;
	align-items: center;
	gap: 6px;

	cursor: pointer;
	line-height: 1;
`,ds=V.label`
	font-family: ${U};
	font-size: ${W.NORMAL};
	color: ${H.buttonText};
	cursor: pointer;
	line-height: 13px;

	input:disabled + & {
		${ai}
		cursor: not-allowed;
	}

	input:focus-visible + & {
		outline: 1px dotted currentColor;
		outline-offset: 1px;
	}
`})),ps,ms,hs,gs=o((()=>{ps=l(d()),zn(),Bn(),fs(),mr(),ms=(0,ps.forwardRef)(({id:e,className:t,children:n,defaultValue:r,value:i,name:a,disabled:o=!1,sx:s,onChange:c,...l},u)=>{let d=i!==void 0,[f,p]=(0,ps.useState)(r),m=d?i:f,h=e=>{d||p(e),c&&c(e)},g=ps.Children.map(n,e=>{if((0,ps.isValidElement)(e)&&e.type===hs){let t=e.props,n=t.onChange;return(0,ps.cloneElement)(e,{checked:t.value!==void 0&&m!==void 0&&String(t.value)===m,name:t.name??a,onChange:e=>{n?.(e),e.defaultPrevented||h(String(t.value))},disabled:o||t.disabled})}return e});return z(os,{id:e,className:L(`radio-group-root`,t,I),role:`radiogroup`,disabled:o,...l,sx:s,ref:u,children:g})}),ms.displayName=`RadioGroup`,hs=(0,ps.forwardRef)(({label:e=``,checked:t,name:n,id:r,...i},a)=>{let o=(0,ps.useId)(),s=r??o;return B(us,{className:L(`radio-root`,I),children:[z(ls,{id:s,name:n,type:`radio`,checked:t,ref:a,...i}),e&&z(ds,{htmlFor:s,children:e})]})}),hs.displayName=`Radio`})),_s=o((()=>{gs()})),vs=o((()=>{d()})),ys=o((()=>{vs()})),bs,xs,Ss,Cs,ws,Ts,Es,Ds,Os=o((()=>{$t(),Ar(),Xr(),Rr(),ci(),Fr(),Li(),bs=e=>{let t=gi[e].height-4,n=e=>`linear-gradient(${e}, ${e}) 2px 2px / calc(100% - 20px) calc(100% - 4px) no-repeat`;return N`
		background:
			${Ti(t)} right 1px top 1px no-repeat,
			${n(`transparent`)},
			${H.window};

		&:focus:not(:disabled) {
			outline: none;
			color: ${H.highlightText};
			background:
				${Ti(t)} right 1px top 1px no-repeat,
				${n(H.highlight)},
				${H.window};
		}

		&:active:not(:disabled) {
			background:
				${Ti(t,`pressed`)} right 1px top 1px no-repeat,
				${n(`transparent`)},
				${H.window};
			color: ${H.windowText};
		}

		&:disabled {
			background:
				${Ti(t,`disabled`)} right 1px top 1px no-repeat,
				${H.buttonFace};
			${ai}
			cursor: not-allowed;
		}

		@media (forced-colors: active) {
			&:focus:not(:disabled) {
				forced-color-adjust: none;
				background: Highlight;
				color: HighlightText;
			}
		}
	`},xs=(e,t)=>{switch(e){case`filled`:return N`
				${Ur}
				background: ${Si()} right 6px center no-repeat
					${H.buttonFace};
				color: ${H.buttonText};

				${ii(-3)}

				&:disabled {
					${ai}
					cursor: not-allowed;
				}
			`;case`outlined`:return N`
				border: 1px solid ${H.buttonShadow};
				box-shadow: none;
				color: ${H.windowText};
				${bs(t)}

				&:focus {
					border-color: ${H.windowFrame};
				}
			`;case`terminal`:return N`
				${Gr}
				background: ${Si(`#90ee90`)} right 6px center no-repeat #1a1a1a;
				color: #90ee90;
				font-family: ${Lr};
				letter-spacing: 0.02em;

				${ii(-3)}

				&:disabled {
					background-color: #0f0f0f;
					color: #444;
					cursor: not-allowed;
				}

				option {
					background: #1a1a1a;
					color: #90ee90;
				}
			`;default:return N`
				${Gr}
				color: ${H.windowText};
				${bs(t)}
			`}},Ss=V.div`
	position: relative;
	display: inline-block;
	width: 100%;
	font-family: ${U};
`,Cs=V.select`
	${Di}
	width: auto;
	min-width: ${e=>e.$size===`small`?`150px`:`200px`};
	height: ${e=>gi[e.$size].height}px;
	font-size: ${e=>gi[e.$size].fontSize};
	padding: 0 20px 0 4px;
	outline: none;
	cursor: default;

	option {
		font-family: ${U};
		background: ${H.window};
		color: ${H.windowText};
		padding: 2px 6px;
	}

	${e=>xs(e.$variant,e.$size)}
`,ws=V.button`
	position: absolute;
	box-sizing: border-box;
	right: 18px;
	top: 2px;
	bottom: 2px;
	width: 16px;
	margin: 0;
	padding: 0;
	background: ${Ci} center no-repeat ${H.buttonFace};
	${Wr}
	${ii(-3)}
	color: ${H.buttonText};
	cursor: pointer;

	&:active:not(:disabled) {
		${Kr}
		background-position: calc(50% + 1px) calc(50% + 1px);
	}

	&:disabled {
		cursor: not-allowed;
	}
`,Ts=V.div`
	display: inline-flex;
	flex-direction: column;
	position: relative;
	font-family: ${U};
`,Es=V.label`
	${Pi}

	${({$variant:e})=>e===`terminal`&&N`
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
`,Ds=V.span`
	${Ii}
`})),ks,As,js=o((()=>{ks=l(d()),zn(),Bn(),Os(),mr(),As=(0,ks.forwardRef)(({id:e,className:t,variant:n=`classic`,size:r=`medium`,sx:i,label:a,children:o,disabled:s=!1,errorMessage:c,required:l=!1,clearable:u=!0,onChange:d,value:f,defaultValue:p,"aria-describedby":m,...h},g)=>{let _=f!==void 0,v=(0,ks.useRef)(null),[y,b]=(0,ks.useState)(p===void 0?``:String(p)),x=_?f:y,S=(0,ks.useId)(),C=e??S,w=`${C}-error`,T=e=>{_||b(e.target.value),d&&d(e)},ee=()=>{let e=v.current;e&&(e.value=``,e.dispatchEvent(new Event(`change`,{bubbles:!0})))},E={"aria-label":a?void 0:`Select an option`,"aria-disabled":s||void 0,"aria-invalid":c?!0:void 0,"aria-required":l||void 0,"aria-describedby":L(m,c?w:void 0)||void 0};return B(Ts,{sx:i,className:L(`select-root`,t,I),children:[a&&z(Es,{htmlFor:C,$variant:n,className:`select-label`,title:a,children:a}),B(Ss,{children:[z(Cs,{id:C,ref:e=>{v.current=e,typeof g==`function`?g(e):g&&(g.current=e)},$variant:n,$size:r,className:`select-input`,disabled:s,required:l,value:x??``,onChange:T,...E,...h,children:o}),u&&x&&!l&&!s&&z(ws,{type:`button`,className:`select-clear-button`,onClick:ee,"aria-label":`Remove button`})]}),c&&z(Ds,{id:w,className:`select-error`,children:c})]})}),As.displayName=`Select`})),Ms=o((()=>{js()})),Ns=o((()=>{d()})),Ps=o((()=>{Ns()})),Fs=o((()=>{d()})),Is=o((()=>{Fs()})),Ls,Rs,zs,Bs,Vs,Hs,Us,Ws,Gs,Ks,qs,Js,Ys,Xs,Zs=o((()=>{$t(),Ar(),Xr(),Rr(),ci(),Fr(),Mn(),Li(),Ls=11,Rs=21,zs=(e=!1)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='11' height='21'><defs><pattern id='d' width='2' height='2' patternUnits='userSpaceOnUse'><path d='M0 0h1v1H0zM1 1h1v1H1z' fill='#fff'/></pattern></defs><path d='M0 0v16h2v2h2v2h1v-1H3v-2H1V1h9V0z' fill='#fff'/><path d='M1 1v15h1v1h1v1h1v1h2v-1h1v-1h1v-1h1V1z' fill='${Pr.buttonFace}'/>`+(e?`<path d='M1 1v15h1v1h1v1h1v1h2v-1h1v-1h1v-1h1V1z' fill='url(#d)'/>`:``)+`<path d='M9 1h1v15H8v2H6v2H5v-1h2v-2h2z' fill='${Pr.buttonShadow}'/><path d='M10 0h1v16H9v2H7v2H5v1h1v-2h2v-2h2z' fill='#000'/></svg>`)}")`,Bs=e=>`calc(${e/100} * (100% - ${Ls}px) + 5px)`,Vs=V.div`
	position: relative;
	width: 100%;
	font-family: ${U};
	padding-bottom: ${e=>e.$hasMarks?`20px`:e.$hasTicks?`6px`:`0`};
`,Hs=V.label`
	${Pi}
	${e=>e.$disabled&&ai}
`,Us=N`
	box-sizing: border-box;
	width: 100%;
	height: 4px;
	background: ${H.buttonDkShadow};
	${Gr}
`,Ws=N`
	box-sizing: border-box;
	width: ${Ls}px;
	height: ${Rs}px;
	border: 0;
	border-radius: 0;
	box-shadow: none;
	background: ${Dn(`thumb`,zs())} no-repeat;
`,Gs=V.input`
	-webkit-appearance: none;
	appearance: none;
	display: block;
	width: 100%;
	height: 24px;
	margin: 0;
	padding: 0;
	${ii(1)}
	background: transparent;
	cursor: ${e=>e.disabled?`not-allowed`:`default`};
	position: relative;
	z-index: 1;

	&::-webkit-slider-runnable-track {
		${Us}
	}

	&::-moz-range-track {
		${Us}
	}

	&::-webkit-slider-thumb {
		-webkit-appearance: none;
		appearance: none;
		${Ws}
		/* The channel crosses the thumb 8px below its top edge. */
		margin-top: -9px;
	}

	&::-moz-range-thumb {
		${Ws}
		transform: translateY(0.5px);
	}

	&:disabled::-webkit-slider-thumb {
		background-image: ${Dn(`thumb-disabled`,zs(!0))};
	}

	&:disabled::-moz-range-thumb {
		background-image: ${Dn(`thumb-disabled`,zs(!0))};
	}
`,Ks=V.div`
	font-family: ${U};
	position: absolute;
	bottom: 100%;
	left: ${e=>e.$leftPosition}%;
	transform: translate(-50%, -4px);
	background: ${H.infoBk};
	border: 1px solid ${H.windowFrame};
	padding: 2px 3px;
	font-size: 11px;
	line-height: 13px;
	color: ${H.infoText};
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
`,qs=V.div`
	position: absolute;
	top: 25px;
	left: 0;
	right: 0;
	height: 4px;
	pointer-events: none;
`,Js=V.div`
	position: absolute;
	left: ${e=>Bs(e.$position)};
	width: 1px;
	height: 4px;
	background: ${H.buttonText};
`,Ys=V.div`
	position: absolute;
	top: 31px;
	left: 0;
	right: 0;
	height: 13px;
	pointer-events: none;
	color: ${H.buttonText};
	${e=>e.$disabled&&ai}
`,Xs=V.div`
	position: absolute;
	left: ${e=>Bs(e.$position)};
	top: 0;
	transform: translateX(-50%);
	font-family: ${U};
	font-size: 11px;
	line-height: 13px;
	white-space: nowrap;
	text-align: center;
	z-index: 5;
`})),Qs,$s,ec,tc=o((()=>{Qs=l(d()),zn(),Bn(),Zs(),mr(),$s=e=>{try{return e.matches(`:focus-visible`)}catch{return!0}},ec=(0,Qs.forwardRef)(({id:e,sx:t,className:n,value:r,defaultValue:i=0,min:a=0,max:o=100,step:s=1,showTooltip:c=!0,showTicks:l=!1,marks:u,label:d,onChange:f,disabled:p=!1,onMouseDown:m,onMouseMove:h,onMouseEnter:g,onMouseLeave:_,onFocus:v,onBlur:y,...b},x)=>{let S=(0,Qs.useId)(),C=e??(d===void 0?void 0:S),w=r!==void 0,[T,ee]=(0,Qs.useState)(i),[E,te]=(0,Qs.useState)(!1),[D,O]=(0,Qs.useState)(!1),[ne,re]=(0,Qs.useState)(!1),[ie,ae]=(0,Qs.useState)(0),k=(0,Qs.useRef)(null),oe=e=>{k.current=e,typeof x==`function`?x(e):x&&(x.current=e)},A=r??T,se=e=>o===a?0:(e-a)/(o-a)*100,ce=e=>ae(Math.max(5,Math.min(95,e))),le=e=>{if(!k.current)return;let t=k.current.getBoundingClientRect();ce((e-t.left)/t.width*100)};(0,Qs.useEffect)(()=>{let e=o===a?0:(A-a)/(o-a)*100;ae(Math.max(5,Math.min(95,e)))},[A,a,o]);let ue=e=>{let t=Number(e.target.value);w||ee(t),ce(se(t)),f?.(t)},de=e=>{m?.(e),!p&&!e.defaultPrevented&&(te(!0),le(e.clientX))},fe=e=>{h?.(e),E&&!e.defaultPrevented&&le(e.clientX)},pe=e=>{g?.(e),!p&&!e.defaultPrevented&&O(!0)},me=e=>{_?.(e),O(!1)},he=e=>{v?.(e),e.defaultPrevented||re($s(e.target))},ge=e=>{y?.(e),re(!1)};(0,Qs.useEffect)(()=>{if(E){let e=e=>{if(k.current){let t=k.current.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100;ae(Math.max(5,Math.min(95,n)))}},t=()=>{te(!1)};return document.addEventListener(`mousemove`,e),document.addEventListener(`mouseup`,t),()=>{document.removeEventListener(`mousemove`,e),document.removeEventListener(`mouseup`,t)}}},[E]);let _e=Math.floor((o-a)/s)+1,ve=l&&_e<=100?Array.from({length:_e},(e,t)=>a+t*s):[],ye=B(pr.Fragment,{children:[c&&(E||D||ne)&&z(Ks,{$leftPosition:ie,children:u?.[A]||A}),l&&ve.length>0&&z(qs,{children:ve.map(e=>z(Js,{$position:se(e)},e))}),u&&z(Ys,{$disabled:p,children:Object.entries(u).map(([e,t])=>z(Xs,{$position:se(Number(e)),children:t},e))}),z(Gs,{ref:oe,id:C,className:`slider-input`,sx:t,"aria-valuetext":u?.[A],...b,type:`range`,min:a,max:o,step:s,value:A,onChange:ue,onMouseDown:de,onMouseMove:fe,onMouseEnter:pe,onMouseLeave:me,onFocus:he,onBlur:ge,disabled:p})]}),j=l&&ve.length>0;return d===void 0?z(Vs,{className:L(`slider-root`,n,I),$hasTicks:j,$hasMarks:!!u,children:ye}):B(Vs,{className:L(`slider-root`,n,I),children:[z(Hs,{htmlFor:C,className:`slider-label`,$disabled:p,children:d}),z(Vs,{$hasTicks:j,$hasMarks:!!u,children:ye})]})}),ec.displayName=`Slider`})),nc=o((()=>{tc()})),rc=o((()=>{d()})),ic=o((()=>{rc()})),ac=o((()=>{d()})),oc=o((()=>{ac()})),sc=o((()=>{d()})),cc=o((()=>{sc()})),lc=o((()=>{d()})),uc=o((()=>{lc()})),dc=o((()=>{d()})),fc=o((()=>{dc()})),pc=o((()=>{d()})),mc=o((()=>{pc()})),hc,gc,_c,vc,yc=o((()=>{$t(),Ar(),Xr(),Rr(),ci(),Fr(),hc=V.div`
	display: flex;
	flex-direction: column;
	font-family: ${U};
	color: ${H.buttonText};
`,gc=V.div`
	display: flex;
	align-items: flex-end;
	/* Room for the selected tab, which is 2px taller and wider. */
	padding: 2px 2px 0;
	position: relative;
	z-index: 1;
`,_c=V.button`
	position: relative;
	box-sizing: border-box;
	height: 20px;
	margin: 0;
	padding: 3px 6px;

	/* Raised on the top, left and right. The panel below closes the tab. */
	border: 1px solid;
	border-color: ${H.buttonLight} ${H.buttonDkShadow} transparent
		${H.buttonLight};
	border-bottom: 0;
	border-radius: 0;
	box-shadow:
		inset -1px 0 0 ${H.buttonShadow},
		inset 1px 1px 0 ${H.buttonHighlight};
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

	background: ${H.buttonFace};
	color: ${H.buttonText};

	font-family: ${U};
	font-size: ${W.NORMAL};
	font-weight: normal;
	line-height: 13px;
	white-space: nowrap;
	cursor: pointer;
	transition: none;

	${e=>e.$isActive&&N`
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
				background: ${H.buttonFace};
			}
		`}

	${ii(-3)}

	&:disabled {
		${ai}
		cursor: not-allowed;
	}
`,vc=V.div`
	box-sizing: border-box;
	padding: 12px;
	${Ur}
	background: ${H.buttonFace};
	color: ${H.buttonText};
	font-family: ${U};
	font-size: ${W.NORMAL};
	line-height: 1.4;
	min-height: 100px;
`})),bc,xc,Sc,Cc,wc,Tc,Ec=o((()=>{bc=l(d()),zn(),Bn(),yc(),mr(),xc=e=>parseInt(bc.version,10)>=19?e.props.ref:e.ref,Sc=e=>bc.Children.toArray(e).flatMap(e=>(0,bc.isValidElement)(e)&&e.type===bc.Fragment?Sc(e.props.children):(0,bc.isValidElement)(e)?[e]:[]),Cc=(0,bc.forwardRef)(({id:e,className:t,children:n,defaultActiveTabLabel:r,activeTabLabel:i,onTabChange:a,...o},s)=>{let c=Sc(n),l=c.filter(e=>e&&e.type===wc),u=c.filter(e=>e&&e.type===Tc),d=l[0]?.props.label,f=i!==void 0,[p,m]=(0,bc.useState)(r??d),h=f?i:p,g=e=>{f||m(e),a?.(e)},_=l.some(e=>e.props.label===h)?h:d,v=(0,bc.useRef)([]),y=(0,bc.useId)(),b=e=>{if(o.onKeyDown?.(e),e.defaultPrevented)return;let t=e.target;if(!t?.getAttribute(`data-tab-id`))return;let n=v.current.indexOf(t);if(!(n<0)){if(e.key===`Home`||e.key===`End`){let t=v.current[e.key===`Home`?0:v.current.length-1];t&&(e.preventDefault(),g(t.getAttribute(`data-tab-id`)||``),t.focus())}else if(e.key===`ArrowRight`){let t=(n+1)%v.current.length,r=v.current[t];r&&(e.preventDefault(),g(r.getAttribute(`data-tab-id`)||``),r.focus())}else if(e.key===`ArrowLeft`){let t=(n-1+v.current.length)%v.current.length,r=v.current[t];r&&(e.preventDefault(),g(r.getAttribute(`data-tab-id`)||``),r.focus())}}},x=e=>`${y}-tab-${encodeURIComponent(e)}`,S=e=>`${y}-panel-${encodeURIComponent(e)}`;v.current.length=l.length;let C=l.map((e,t)=>{let n=xc(e);return(0,bc.cloneElement)(e,{ref:e=>{v.current[t]=e,typeof n==`function`?n(e):n&&(n.current=e)},key:`${y}-tab-${t}`,id:x(e.props.label),$isActive:e.props.label===h,setActiveTabLabel:g,tabIndex:e.props.label===_?0:-1,"data-tab-id":e.props.label,"aria-controls":S(e.props.label),"aria-selected":e.props.label===h})}),w=u.find(e=>e.props.label===h);return B(hc,{ref:s,id:e,className:L(`tabs-root`,t,I),...o,onKeyDown:b,children:[z(gc,{className:`tabs-header`,role:`tablist`,"aria-orientation":`horizontal`,children:C}),w&&h&&(0,bc.cloneElement)(w,{id:S(h),"aria-labelledby":x(h)})]})}),wc=(0,bc.forwardRef)(({sx:e,className:t,label:n,children:r,$isActive:i=!1,onClick:a,setActiveTabLabel:o,...s},c)=>z(_c,{ref:c,sx:e,$isActive:i,"data-tab-id":n,"aria-label":typeof r==`string`?void 0:n,onClick:e=>{a?.(e),e.defaultPrevented||o?.(n)},className:L(`tab-root`,i?`tab-active`:``,t),role:`tab`,type:`button`,...s,children:r})),Tc=({label:e,children:t,sx:n,className:r,...i})=>z(vc,{sx:n,...i,className:L(`tab-content`,r),role:`tabpanel`,children:t}),Cc.displayName=`Tabs`,wc.displayName=`Tab`,Tc.displayName=`TabContent`})),Dc=o((()=>{Ec()})),Oc=o((()=>{d()})),kc=o((()=>{Oc()})),Ac=o((()=>{d()})),jc=o((()=>{Ac()})),Mc,Nc,Pc,Fc,Ic,Lc,Rc,zc,Bc,Vc,Hc,Uc,Wc,Gc,Kc,qc,Jc,Yc=o((()=>{$t(),Ar(),Xr(),Rr(),ri(),ci(),Fr(),Mc=19,Nc=16,Pc=9,Fc=8,Ic=e=>`repeating-linear-gradient(to ${e}, ${H.buttonShadow} 0 1px, transparent 1px 2px)`,Lc=N`
	.tree-node::before,
	.tree-node::after {
		content: '';
		position: absolute;
		pointer-events: none;
	}

	.tree-node::before {
		top: 0;
		bottom: 0;
		left: ${Pc}px;
		width: 1px;
		background: ${Ic(`bottom`)};
	}

	.tree-node:last-of-type::before {
		bottom: auto;
		height: ${9}px;
	}

	.tree-node::after {
		top: ${Fc}px;
		left: ${10}px;
		width: ${9}px;
		height: 1px;
		background: ${Ic(`right`)} 1px 0;
	}

	/* The line starts at the first root node instead of above it */
	> .tree-node:first-of-type::before {
		top: ${Fc}px;
	}

	> .tree-node:first-of-type:last-of-type::before {
		display: none;
	}
`,Rc=V.span`
	display: inline-flex;
	flex-shrink: 0;
	width: 16px;
	height: 16px;
	margin-right: 2px;
`,zc=V.div`
	font-family: ${U};
	font-size: ${W.NORMAL};
	background: ${({$variant:e})=>e===`explorer`?H.buttonFace:H.window};
	color: ${({$variant:e})=>e===`explorer`?H.buttonText:H.windowText};

	${Gr}

	box-sizing: border-box;
	padding: 2px;
	overflow: auto;
	min-height: 200px;
	cursor: default;

	${ni}

	${({$variant:e})=>e!==`file-manager`&&Lc}
`,Bc=V.div`
	position: relative;
	font-size: ${W.NORMAL};
	box-sizing: border-box;
	background: transparent;
	color: inherit;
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
`,Vc=V.div`
	user-select: none;
	font-weight: normal;
	position: relative;
	font-size: ${W.NORMAL};
	font-family: ${U};
	margin: 0;
	padding: 0;
	display: flex;
	align-items: center;
	min-height: ${Nc}px;
	white-space: nowrap;
`,Hc=V.span`
	padding: 1px 2px;
	line-height: 14px;

	${({$selected:e})=>e&&oi}
`,Uc=V.div`
	margin-left: ${37}px;
	padding: 2px;
	font-family: ${U};
	font-size: ${W.NORMAL};
	line-height: 1.2;
`,Wc=V.div`
	display: ${({$expanded:e})=>e?`block`:`none`};
	margin-left: ${Mc}px;
`,Gc=V.div``,Kc=V.div``,qc=V.span`
	flex-shrink: 0;
	width: ${Mc}px;
`,Jc=V.span`
	position: relative;
	z-index: 1;
	flex-shrink: 0;
	box-sizing: border-box;
	width: 9px;
	height: 9px;
	margin: 0 ${5}px 0 ${5}px;
	border: 1px solid ${H.buttonShadow};
	background-color: ${H.window};
	background-image: linear-gradient(${H.windowText}, ${H.windowText})
		${({$collapsed:e})=>e&&`, linear-gradient(${H.windowText}, ${H.windowText})`};
	background-size: 5px 1px ${({$collapsed:e})=>e&&`, 1px 5px`};
	background-position: center;
	background-repeat: no-repeat;
	font-size: 0;
	line-height: 0;
	color: transparent;
	overflow: hidden;
`})),Xc,Zc,Qc,$c,el,tl,nl,rl,il,al,ol,sl,cl,ll=o((()=>{Xc=l(d()),zn(),Bn(),Yc(),mr(),Zc={width:16,height:16,viewBox:`0 0 16 16`,shapeRendering:`crispEdges`},Qc=B(`svg`,{...Zc,children:[z(`path`,{d:`M1.5 3.5h4l1 1h7v8h-12z`,fill:`#ffff80`,stroke:`#000`}),z(`path`,{d:`M2.5 11.5v-6h10`,fill:`none`,stroke:`#fff`}),z(`path`,{d:`M3 11.5h9.5v-6`,fill:`none`,stroke:`#808000`})]}),$c=B(`svg`,{...Zc,children:[z(`path`,{d:`M1.5 12.5v-9h4l1 1h6v2`,fill:`#ffff80`,stroke:`#000`}),z(`path`,{d:`M1.5 12.5l2-6h11l-2 6z`,fill:`#ffff80`,stroke:`#000`})]}),el=B(`svg`,{...Zc,children:[z(`path`,{d:`M3.5 1.5h6l3 3v10h-9z`,fill:`#fff`,stroke:`#000`}),z(`path`,{d:`M9.5 1.5v3h3`,fill:`none`,stroke:`#000`}),z(`path`,{d:`M5 7.5h6M5 9.5h6M5 11.5h4`,stroke:`#808080`})]}),tl=e=>e.id??e.label,nl=(e,t)=>e?.id===void 0?`path:${t}`:`id:${e.id}`,rl=({node:e,$variant:t,$path:n,$idPrefix:r,$selectedNode:i,$expanded:a,$focusedPath:o,$onNodeSelect:s,$onToggle:c,$onFocusNode:l,$registerNode:u,$isExpanded:d})=>{let f=!!e.children&&e.children.length>0,p=f?!a:!1,m=i===tl(e),h=`${r}-${n}`;return B(Bc,{$collapsed:p,$variant:t,className:`tree-node`,role:`treeitem`,"aria-labelledby":h,"aria-expanded":f?!p:void 0,"aria-selected":m,tabIndex:o===n?0:-1,"data-tree-path":n,ref:e=>u(n,e),children:[B(Vc,{className:`tree-node-label`,onClick:()=>{l(n),s?.(tl(e))},$collapsible:f,$variant:t,$selected:m,children:[f?z(Jc,{$variant:t,$collapsed:p,onClick:t=>{t.stopPropagation(),f&&c(n,tl(e))},"aria-hidden":`true`,children:p?`+`:`−`}):z(qc,{"aria-hidden":`true`}),z(Rc,{"aria-hidden":`true`,children:f?p?e.icon??Qc:e.expandedIcon??e.icon??$c:e.icon??el}),z(Hc,{id:h,className:`tree-node-text`,$selected:m,children:e.label})]}),!f&&e.content&&z(Uc,{className:`tree-node-content`,children:e.content}),f&&z(Wc,{$expanded:!p,className:p?``:`tree-expanded`,children:B(Gc,{className:`tree-node-container`,children:[e.content&&z(Uc,{className:`tree-node-content`,children:e.content}),z(Kc,{className:`tree-node-children`,role:`group`,children:e.children?.map((e,a)=>{let f=`${n}.${a}`;return z(rl,{node:e,$path:f,$idPrefix:r,$variant:t,$selectedNode:i,$expanded:d(f),$focusedPath:o,$onNodeSelect:s,$onToggle:c,$onFocusNode:l,$registerNode:u,$isExpanded:d},nl(e,f))})})]})})]})},il=(e,t,n,r)=>(e.forEach((e,i)=>{let a=`${n}.${i}`;e.children&&e.children.length>0&&((e.collapsed===void 0?!t:!e.collapsed)&&r.add(nl(e,a)),il(e.children??[],t,a,r))}),r),al=(e,t,n,r,i)=>(e.forEach((e,a)=>{let o=`${t}.${a}`,s=!!e.children&&e.children.length>0;r.push({path:o,hasChildren:s,parentPath:i}),s&&n(o)&&al(e.children??[],o,n,r,o)}),r),ol=(e,t)=>{let n=t.split(`.`).slice(1).map(Number),r=e,i;for(let e of n)i=r?.[e],r=i?.children;return i},sl=(e,t,n=`root`)=>{if(t.startsWith(`path:`)){let n=t.slice(5),r=ol(e,n);return r&&r.id===void 0?n:null}for(let r=0;r<e.length;r++){let i=`${n}.${r}`;if(nl(e[r],i)===t)return i;let a=sl(e[r].children??[],t,i);if(a)return a}return null},cl=(0,Xc.forwardRef)(({id:e,sx:t,className:n,data:r,variant:i=`default`,defaultCollapsed:a=!1,selectedNode:o,onNodeSelect:s,expandedNodes:c,onNodeToggle:l,...u},d)=>{let f=c!==void 0,[p,m]=(0,Xc.useState)(()=>il(r,a,`root`,new Set)),[h,g]=(0,Xc.useState)(null),_=h?sl(r,h):null,v=(0,Xc.useCallback)(e=>g(nl(ol(r,e),e)),[r]),y=(0,Xc.useRef)(new Map),b=(0,Xc.useId)(),x=(0,Xc.useCallback)(e=>{if(f){let t=ol(r,e);return t?!!c?.includes(tl(t)):!1}return p.has(nl(ol(r,e),e))},[f,c,p,r]),S=(0,Xc.useCallback)((e,t)=>{let n=x(e);if(!f){let t=nl(ol(r,e),e);m(e=>{let r=new Set(e);return n?r.delete(t):r.add(t),r})}l?.(t,!n),n&&_?.startsWith(`${e}.`)&&(v(e),y.current.get(e)?.focus())},[x,f,l,_,v,r]),C=(0,Xc.useCallback)((e,t)=>{t?y.current.set(e,t):y.current.delete(e)},[]),w=(0,Xc.useCallback)(e=>{v(e),y.current.get(e)?.focus()},[v]),T=al(r,`root`,x,[],null),ee=T[0]?.path??null;for(let e=_;e&&e!==`root`;e=e.slice(0,e.lastIndexOf(`.`)))if(T.some(t=>t.path===e)){ee=e;break}let E=e=>{u.onFocus?.(e);let t=e.target.getAttribute(`data-tree-path`);t&&v(t)},te=e=>{if(u.onKeyDown?.(e),e.defaultPrevented||T.length===0)return;let t=T.findIndex(e=>e.path===ee);if(e.key===`ArrowDown`){e.preventDefault();let n=t<0?0:Math.min(t+1,T.length-1);w(T[n].path)}else if(e.key===`ArrowUp`){e.preventDefault();let n=t<=0?0:t-1;w(T[n].path)}else if(e.key===`ArrowRight`){if(e.preventDefault(),t<0)return;let n=T[t];if(n.hasChildren&&!x(n.path)){let e=ol(r,n.path);e&&S(n.path,tl(e))}else t<T.length-1&&w(T[t+1].path)}else if(e.key===`ArrowLeft`){if(e.preventDefault(),t<0)return;let n=T[t];if(n.hasChildren&&x(n.path)){let e=ol(r,n.path);e&&S(n.path,tl(e))}else n.parentPath&&w(n.parentPath)}else if(e.key===`Home`)e.preventDefault(),w(T[0].path);else if(e.key===`End`)e.preventDefault(),w(T[T.length-1].path);else if(e.key===`Enter`||e.key===` `){if(e.preventDefault(),t<0)return;let n=ol(r,T[t].path);n&&s?.(tl(n))}};return z(zc,{sx:t,id:e,className:L(`tree-root`,n,I),$variant:i,ref:d,role:`tree`,...u,onKeyDown:te,onFocus:E,children:r.map((e,t)=>{let n=`root.${t}`;return z(rl,{node:e,$path:n,$idPrefix:b,$variant:i,$selectedNode:o,$expanded:x(n),$focusedPath:ee,$onNodeSelect:s,$onToggle:(e,t)=>S(e,t),$onFocusNode:w,$registerNode:C,$isExpanded:x},nl(e,n))})})}),cl.displayName=`Tree`})),ul=o((()=>{ll()})),dl=o((()=>{d()})),fl=o((()=>{dl()}));function pl(e,t,n,r){if(r===!1)return e;let i=t?.width??n?.offsetWidth??0,a=t?.height??n?.offsetHeight??0,o=0,s=0,c=window.innerWidth-i,l=window.innerHeight-a;if(r===`parent`&&n?.parentElement){let e=n.parentElement.getBoundingClientRect();o=e.left,s=e.top,c=e.right-i,l=e.bottom-a}return{x:Math.max(o,Math.min(e.x,c)),y:Math.max(s,Math.min(e.y,l))}}var ml,hl,gl,_l,vl,yl,bl=o((()=>{ml=l(d()),zn(),Bn(),Ro(),mr(),hl={minimize:`Minimize window`,maximize:`Maximize window`,restore:`Restore window`,close:`Close window`},gl=({name:e})=>{let{width:t,height:n,left:r,top:i,d:a}=Ao[e];return z(`svg`,{width:t,height:n,viewBox:`0 0 ${t} ${n}`,shapeRendering:`crispEdges`,"aria-hidden":`true`,focusable:`false`,style:{left:r,top:i},children:z(`path`,{fillRule:`evenodd`,d:a})})},_l={x:40,y:40},vl={width:160,height:80},yl=(0,ml.forwardRef)(({id:e,className:t,children:n,title:r,icon:i,color:a=`primary`,defaultPosition:o=_l,position:s,onPositionChange:c,defaultSize:l,size:u,onSizeChange:d,minSize:f=vl,maxSize:p,bounds:m=`viewport`,draggable:h=!0,resizable:g=!1,closable:_=!0,onClose:v,closeOnEscape:y=!0,minimizable:b,onMinimize:x,maximizable:S,maximized:C,defaultMaximized:w=!1,onMaximizedChange:T,captionLabels:ee,active:E,defaultActive:te=!0,onActivate:D,onDragStart:O,onDragEnd:ne,onResizeStart:re,onResizeEnd:ie,sx:ae,style:k,onMouseDown:oe,onKeyDown:A,onDoubleClick:se,...ce},le)=>{let ue={...hl,...ee},de=b??x!==void 0,fe=S??(C!==void 0||T!==void 0),pe=C!==void 0,[me,he]=(0,ml.useState)(w),ge=pe?C:me,_e=h&&!ge,ve=()=>{let e=!ge;pe||he(e),T?.(e)},ye=(0,ml.useId)().replace(/:/g,``),j=`window-${e??ye}-title`,M=s!==void 0,[be,xe]=(0,ml.useState)(o),Se=M?s:be,Ce=u!==void 0,[we,Te]=(0,ml.useState)(l),Ee=Ce?u:we,De=E!==void 0,[Oe,ke]=(0,ml.useState)(te),Ae=De?E:Oe,je=(0,ml.useRef)(null),Me=(0,ml.useRef)(null),Ne=(0,ml.useRef)(null),Pe=(0,ml.useRef)({onPositionChange:c,onSizeChange:d,onDragEnd:ne,onResizeEnd:ie});Pe.current={onPositionChange:c,onSizeChange:d,onDragEnd:ne,onResizeEnd:ie},(0,ml.useEffect)(()=>{},[Ce&&!d]);let Fe=(0,ml.useCallback)(e=>{let t=pl(e,Ee,je.current,m);M||xe(t),Pe.current.onPositionChange?.(t)},[M,m,Ee]),Ie=(0,ml.useCallback)(e=>{Ce||Te(e),Pe.current.onSizeChange?.(e)},[Ce]),Le=(0,ml.useCallback)(()=>{Ae||(De||ke(!0),D?.())},[Ae,De,D]),Re=()=>{let e=je.current;e&&!e.contains(document.activeElement)&&e.focus({preventScroll:!0})},ze=e=>{_e&&(e.target.closest(`button, a, [data-no-drag]`)||(e.preventDefault(),Le(),Re(),e.currentTarget.setPointerCapture(e.pointerId),Me.current={pointerId:e.pointerId,offsetX:e.clientX-Se.x,offsetY:e.clientY-Se.y,rafId:null,latest:Se},O?.(Se)))},Be=e=>{let t=Me.current;t&&t.pointerId===e.pointerId&&(t.latest={x:e.clientX-t.offsetX,y:e.clientY-t.offsetY},t.rafId===null&&(t.rafId=requestAnimationFrame(()=>{Me.current&&(Fe(Me.current.latest),Me.current.rafId=null)})))},Ve=e=>{let t=Me.current;t&&t.pointerId===e.pointerId&&(t.rafId!==null&&(cancelAnimationFrame(t.rafId),Fe(t.latest)),Me.current=null,Pe.current.onDragEnd?.(pl(t.latest,Ee,je.current,m)))},He=e=>{if(!g||!je.current)return;e.preventDefault(),e.stopPropagation(),Le(),Re(),e.currentTarget.setPointerCapture(e.pointerId);let t=je.current.getBoundingClientRect(),n={width:t.width,height:t.height};Ne.current={pointerId:e.pointerId,startW:t.width,startH:t.height,startX:e.clientX,startY:e.clientY,rafId:null,latest:n},re?.(n)},Ue=e=>{let t=Ne.current;if(!t||t.pointerId!==e.pointerId)return;let n=Math.max(f.width,t.startW+(e.clientX-t.startX)),r=Math.max(f.height,t.startH+(e.clientY-t.startY));p&&(n=Math.min(p.width,n),r=Math.min(p.height,r)),t.latest={width:n,height:r},t.rafId===null&&(t.rafId=requestAnimationFrame(()=>{Ne.current&&(Ie(Ne.current.latest),Ne.current.rafId=null)}))},We=e=>{let t=Ne.current;t&&t.pointerId===e.pointerId&&(t.rafId!==null&&(cancelAnimationFrame(t.rafId),Ie(t.latest)),Ne.current=null,Pe.current.onResizeEnd?.(t.latest))};(0,ml.useEffect)(()=>()=>{Me.current?.rafId!==null&&Me.current&&cancelAnimationFrame(Me.current.rafId),Ne.current?.rafId!==null&&Ne.current&&cancelAnimationFrame(Ne.current.rafId)},[]);let Ge=e=>{A?.(e),e.defaultPrevented||e.key===`Escape`&&y&&_&&v&&(e.stopPropagation(),v())};return B(Oo,{ref:e=>{je.current=e,typeof le==`function`?le(e):le&&(le.current=e)},id:e,sx:ae,role:`region`,"aria-labelledby":j,"data-state":Ae?`active`:`inactive`,"data-maximized":ge?``:void 0,tabIndex:-1,$active:Ae,className:L(`window-root`,t,I),...ce,style:{...ge?{position:m===`parent`?`absolute`:`fixed`,left:0,top:0,width:`100%`,height:`100%`}:{left:Se.x,top:Se.y,...Ee&&{width:Ee.width,height:Ee.height}},...k},onMouseDown:e=>{oe?.(e),Le()},onKeyDown:Ge,onDoubleClick:e=>{if(se?.(e),e.defaultPrevented||!fe)return;let t=e.target;t.closest(`.window-titlebar`)&&t.closest(`.window-root`)===e.currentTarget&&!t.closest(`button, a, [data-no-drag]`)&&ve()},children:[B(ko,{$color:a,$active:Ae,$draggable:_e,className:`window-titlebar`,onPointerDown:ze,onPointerMove:Be,onPointerUp:Ve,onPointerCancel:Ve,children:[i&&z(jo,{className:`window-icon`,children:i}),z(Mo,{id:j,className:`window-title`,children:r}),B(No,{className:`window-controls`,children:[(de||fe)&&B(Fo,{className:`window-size-controls`,children:[de&&z(Io,{type:`button`,onClick:e=>{e.stopPropagation(),x?.()},"aria-label":ue.minimize,className:`window-minimize-button`,children:z(gl,{name:`minimize`})}),fe&&z(Io,{type:`button`,onClick:e=>{e.stopPropagation(),ve()},"aria-label":ge?ue.restore:ue.maximize,className:ge?`window-restore-button`:`window-maximize-button`,children:z(gl,{name:ge?`restore`:`maximize`})})]}),_&&z(Po,{type:`button`,onClick:e=>{e.stopPropagation(),v?.()},"aria-label":ue.close,className:`window-close-button`})]})]}),z(Lo,{className:`window-content`,children:n}),g&&!ge&&z(K,{className:`window-resize-handle`,onPointerDown:He,onPointerMove:Ue,onPointerUp:We,onPointerCancel:We,"aria-hidden":`true`})]})}),yl.displayName=`Window`})),xl=o((()=>{bl()})),Sl=o((()=>{d()})),Cl=o((()=>{Sl()})),wl=o((()=>{d()})),Tl=o((()=>{wl()})),El=o((()=>{d()})),Dl=o((()=>{El()})),Ol=o((()=>{d()})),kl=o((()=>{Ol()})),Al=o((()=>{d()})),jl=o((()=>{Al()})),Ml=o((()=>{d()})),Nl=o((()=>{Ml()})),Pl,Fl,Il,Ll,Rl,zl,Bl,Vl,Hl,Ul,Wl,Gl,Kl,ql,Jl,Yl,Xl,Zl,Ql,$l,eu,tu,nu=o((()=>{Ar(),Pl=l(d()),Fr(),Fl=l(R()),Il=typeof window>`u`?Pl.useEffect:Pl.useLayoutEffect,Ll=`[role="menu"]`,Rl=`[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]`,zl=e=>e?Array.from(e.querySelectorAll(Rl)).filter(t=>t.getAttribute(`aria-disabled`)!==`true`&&t.closest(`[role="menu"]`)===e):[],Bl=e=>{let t=e.target.closest(Rl);return!t||!e.currentTarget.contains(t)||t.getAttribute(`aria-disabled`)===`true`||t.hasAttribute(`aria-haspopup`)?null:t},Vl=(...e)=>t=>{for(let n of e)typeof n==`function`?n(t):n&&(n.current=t)},Hl=(0,Pl.createContext)(null),Ul=(0,Pl.createContext)(null),Wl=(e=!1)=>{let[t,n]=(0,Pl.useState)(null),r=(0,Pl.useRef)(0),i=(0,Pl.useRef)(null);i.current=t?.id??null;let a=(0,Pl.useRef)(void 0);return(0,Pl.useEffect)(()=>()=>clearTimeout(a.current),[]),(0,Pl.useMemo)(()=>{let o=()=>clearTimeout(a.current),s=(e,t=!1)=>{o(),n(e===null?null:{id:e,focus:t,request:++r.current})};return{openId:t?.id??null,focusFirst:t?.focus??!1,focusRequest:t?.request??0,gutter:e,open:s,cancelHover:o,hover:e=>{o(),e!==i.current&&(a.current=setTimeout(()=>s(e),300))}}},[t,e])},Gl=({container:e,to:t})=>(Il(()=>{let n=e.current;return()=>{n?.contains(document.activeElement)&&t.current?.focus()}},[]),null),Kl=e=>e instanceof HTMLElement&&(e.isContentEditable||e.matches(`input, textarea, select, [role="textbox"]`)),ql=e=>e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.metaKey&&!e.altKey,Jl=(e,t,n,r)=>{if(!t)return;let i=e.target.closest(Ll);if(i&&i!==t)return;let a=zl(t),o=a.indexOf(document.activeElement),s=t=>{e.preventDefault(),a[t]?.focus(),r?.openId&&r.open(null)},c=a.length-1;switch(e.key){case`ArrowDown`:a.length&&s(o<0||o>=c?0:o+1);return;case`ArrowUp`:a.length&&s(o<=0?c:o-1);return;case`Home`:case`End`:a.length&&s(e.key===`Home`?0:c);return;case`Enter`:case` `:o>=0&&(e.preventDefault(),a[o].click());return;case`ArrowRight`:o>=0&&a[o].hasAttribute(`aria-haspopup`)&&(e.preventDefault(),a[o].click());return;case`ArrowLeft`:case`Escape`:n&&(e.preventDefault(),e.stopPropagation(),n());return}if(!ql(e)||Kl(e.target))return;let l=e.key.toLowerCase(),u=a.filter(e=>e.dataset.mnemonic===l);if(u.length===1){e.preventDefault(),u[0].focus(),u[0].click();return}let d=u.length?u:a.filter(e=>(e.textContent??``).trim().toLowerCase().startsWith(l));d.length&&s(a.indexOf(d.find(e=>a.indexOf(e)>o)??d[0]))},Yl=(e,t)=>{if(typeof e!=`string`||!t)return e;let n=e.indexOf(t),r=n>=0?n:e.toLowerCase().indexOf(t.toLowerCase());return r<0?e:(0,Fl.jsxs)(Fl.Fragment,{children:[e.slice(0,r),(0,Fl.jsx)(Xl,{className:`menu-mnemonic`,children:e[r]}),e.slice(r+1)]})},Xl=V.span`
	text-decoration: underline;
`,Zl=(e,t,n)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${t}' shape-rendering='crispEdges'><path d='${n}'/></svg>`)}")`,Ql={check:[7,7,`M7 0H6v1H5v1H4v1H3v1H2V3H1V2H0v3h1v1h1v1h1V6h1V5h1V4h1V3h1V0z`],bullet:[6,7,`M1 0h4v1h1v4H5v1H1V5H0V1h1z`],arrow:[4,7,`M0 0h1v7H0zM1 1h1v5H1zM2 2h1v3H2zM3 3h1v1H3z`]},$l=V.span`
	position: absolute;
	top: 0;
	bottom: 0;
	display: flex;
	align-items: center;
	pointer-events: none;
	/* Embossed like disabled text. A filter on the masked element itself
	   would be masked away, so it sits on this wrapper. */
	filter: ${({$disabled:e})=>e?`drop-shadow(1px 1px 0 ${Mr})`:`none`};
`,eu=V.span`
	display: block;
	width: ${({$shape:e})=>Ql[e][0]}px;
	height: ${({$shape:e})=>Ql[e][1]}px;
	background-color: currentColor;
	mask: ${({$shape:e})=>{let[t,n,r]=Ql[e];return Zl(t,n,r)}}
		no-repeat;
	forced-color-adjust: none;
`,tu=({shape:e,disabled:t=!1,className:n,style:r})=>(0,Fl.jsx)($l,{"aria-hidden":`true`,className:n,style:r,$disabled:t,children:(0,Fl.jsx)(eu,{$shape:e})})})),ru,iu,au,ou,su,cu,lu,uu,du,fu,pu=o((()=>{Ar(),Xr(),Rr(),ci(),Fr(),nu(),ru=V.div`
	position: relative;
	display: inline-block;
	box-sizing: border-box;
	${Ur}
	/* One pixel of face between the edge and the rows, as in Windows 95. */
	padding: 2px;
	background-color: ${H.menu};
	color: ${H.menuText};
	font-family: ${U};
	font-size: ${W.NORMAL};
	min-width: 150px;
`,iu=V.ul`
	list-style: none;
	margin: 0;
	padding: 0;
`,au=V.li`
	height: 0;
	margin: 3px 1px;
	padding: 0;
	border: none;
	border-top: 1px solid ${H.buttonShadow};
	border-bottom: 1px solid ${H.buttonHighlight};
`,ou=V.li`
	box-sizing: border-box;
	min-height: 17px;
	padding: 2px 16px;
	${({$extended:e})=>e&&`
		display: flex;
		align-items: center;
	`}
	/* A menu with icons leaves a 16px column for them. */
	${({$gutter:e})=>e&&`
		min-height: 20px;
		padding-left: 24px;
	`}
	font-family: ${U};
	font-size: ${W.NORMAL};
	line-height: 13px;
	background-color: transparent;
	color: ${H.menuText};
	cursor: default;
	position: relative;

	/* The navy bar is the focus indicator of a menu row. */
	&:focus {
		outline: none;
	}

	&:hover,
	&:active,
	&:focus-visible,
	&[aria-expanded='true'] {
		${oi}
	}

	&[aria-disabled='true'] {
		${ai}
		cursor: default;

		&:hover,
		&:active,
		&:focus-visible,
		&[aria-expanded='true'] {
			background-color: transparent;
			color: ${H.grayText};
		}
	}
`,su=V.span`
	flex: 1 0 auto;
`,cu=V.span`
	flex-shrink: 0;
	padding-left: 24px;
`,lu=V(tu)`
	left: ${({$left:e})=>e}px;
`,uu=V(tu)`
	right: 6px;
`,du=V.span`
	position: absolute;
	top: 0;
	bottom: 0;
	left: 3px;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 16px;

	& > svg,
	& > img {
		display: block;
		max-width: 16px;
		max-height: 16px;
	}
`,fu=V.li`
	display: contents;
`})),mu,hu,gu,_u,vu,yu,bu,xu,q,Su=o((()=>{Ar(),mu=l(d()),zn(),Bn(),pu(),nu(),mr(),hu=e=>mu.Children.toArray(e).flatMap(e=>mu.isValidElement(e)&&e.type===mu.Fragment?hu(e.props.children):[e]),gu=(0,mu.forwardRef)(({id:e,sx:t,className:n,children:r,separators:i=!1,onKeyDown:a,...o},s)=>{let c=(0,mu.useRef)(null),l=(0,mu.useContext)(Ul),u=hu(r),d=Wl(u.some(e=>mu.isValidElement(e)&&e.props.icon!=null)),f=e=>{a?.(e),e.defaultPrevented||Jl(e,c.current,l,d)},p=u.findIndex(e=>mu.isValidElement(e)&&e.type!==_u&&!e.props.disabled);return z(ru,{id:e,sx:t,ref:Vl(c,s),role:`menu`,className:L(`menu-root`,`menu-container`,n,I),...o,onKeyDown:f,children:z(iu,{role:`none`,children:z(Hl.Provider,{value:d,children:z(Ul.Provider,{value:null,children:u.map((e,t)=>B(mu.Fragment,{children:[mu.isValidElement(e)&&e.type!==_u?mu.cloneElement(e,{tabIndex:t===p?0:-1}):e,i&&t!==u.length-1&&z(au,{role:`separator`,className:`menu-item-divider`})]},t))})})})})}),gu.displayName=`Menu`,_u=(0,mu.forwardRef)(({className:e,...t},n)=>z(au,{ref:n,role:`separator`,className:L(`menu-item-divider`,e),...t})),_u.displayName=`MenuSeparator`,vu=V(gu)`
	position: fixed;
	/* Above the rows that follow its item. */
	z-index: 1;
	white-space: nowrap;
`,yu=3,bu=({id:e,labelledBy:t,anchor:n,focusFirst:r,focusRequest:i,onClose:a,children:o})=>{let s=(0,mu.useRef)(null);return Il(()=>{let e=s.current;if(!e)return;let t=()=>{let t=n.current?.getBoundingClientRect();if(!t)return;e.style.left=`0px`,e.style.top=`0px`;let r=e.getBoundingClientRect(),{width:i,height:a}=r,o=t.right-yu,s=`right`;o+i>window.innerWidth&&t.left-i>0&&(o=t.left-i+yu,s=`left`);let c=t.top-yu;c+a>window.innerHeight&&(c=Math.max(0,window.innerHeight-a)),e.dataset.side=s,e.style.left=`${o-r.left}px`,e.style.top=`${c-r.top}px`};return t(),window.addEventListener(`scroll`,t,!0),window.addEventListener(`resize`,t),()=>{window.removeEventListener(`scroll`,t,!0),window.removeEventListener(`resize`,t)}},[]),Il(()=>{r&&zl(s.current)[0]?.focus()},[i]),z(fu,{role:`none`,className:`menu-submenu`,children:B(Ul.Provider,{value:a,children:[z(vu,{ref:s,id:e,"aria-labelledby":t,className:`menu-submenu-menu`,children:o}),z(Gl,{container:s,to:n})]})})},xu=({id:e,submenu:t,disabled:n})=>{let r=(0,mu.useId)(),i=(0,mu.useContext)(Hl),a=Wl(),o=i??a,s=(0,mu.useRef)(null),c=t!=null&&t!==!1,l=e??(c?r:void 0),u=c&&!n&&o.openId===l,d=`${l}-submenu`;return{itemId:l,anchorRef:s,hasSubmenu:c,gutter:o.gutter,ariaProps:c?{"aria-haspopup":`menu`,"aria-expanded":u,"aria-controls":u?d:void 0}:{},onMouseEnter:()=>{o.hover(c&&!n?l:null)},onMouseLeave:()=>o.cancelHover(),openSubmenu:e=>{c&&!n&&o.open(l,e.detail===0)},submenuElement:u?z(bu,{id:d,labelledBy:l,anchor:s,focusFirst:o.focusFirst,focusRequest:o.focusRequest,onClose:()=>{s.current?.focus(),o.open(null)},children:t}):null}},q=(0,mu.forwardRef)(({children:e,sx:t,className:n,id:r,tabIndex:i=0,disabled:a=!1,shortcut:o,checked:s,radio:c=!1,icon:l,mnemonic:u,submenu:d,onClick:f,onKeyDown:p,onMouseEnter:m,onMouseLeave:h,...g},_)=>{let v=xu({id:r,submenu:d,disabled:a}),y=v.gutter||l!=null,b=y||o!=null,x=c?`menuitemradio`:s===void 0?`menuitem`:`menuitemcheckbox`,S=Yl(e,u);return B(pr.Fragment,{children:[B(ou,{ref:Vl(v.anchorRef,_),id:v.itemId,role:x,"aria-checked":x===`menuitem`?void 0:!!s,...v.ariaProps,"data-mnemonic":u?u[0].toLowerCase():void 0,tabIndex:a?-1:i,"aria-disabled":a||void 0,"data-disabled":a||void 0,className:L(`menu-item`,n,I),sx:t,$gutter:y,$extended:b,onClick:a?e=>{e.preventDefault(),e.stopPropagation()}:e=>{f?.(e),e.defaultPrevented||v.openSubmenu(e)},onKeyDown:a?void 0:p,onMouseEnter:e=>{m?.(e),e.defaultPrevented||v.onMouseEnter()},onMouseLeave:e=>{h?.(e),v.onMouseLeave()},...g,children:[s&&z(lu,{shape:c?`bullet`:`check`,disabled:a,$left:y?8:c?5:4}),l!=null&&!s&&z(du,{"aria-hidden":`true`,className:`menu-item-icon`,children:l}),b?z(su,{className:`menu-item-label`,children:S}):S,o!=null&&z(cu,{"aria-hidden":`true`,className:`menu-item-shortcut`,children:o}),v.hasSubmenu&&z(uu,{shape:`arrow`,disabled:a})]}),v.submenuElement]})}),q.displayName=`MenuItem`})),Cu=o((()=>{Su()})),wu=o((()=>{d()})),Tu=o((()=>{wu()})),Eu=o((()=>{d()})),Du=o((()=>{Eu()})),Ou=o((()=>{d()})),ku=o((()=>{Ou()})),Au,ju,Mu,Nu,Pu,Fu,Iu,Lu,Ru,zu,Bu,Vu,Hu,Uu,Wu,Gu,Ku,qu=o((()=>{$t(),Ar(),Xr(),Rr(),ja(),ci(),Fr(),nu(),Au=N`
	display: inline-flex;
	align-items: center;
	gap: 4px;
	box-sizing: border-box;
	height: 22px;
	margin: 0;
	padding: 0 4px;
	${Wr}
	background: ${H.buttonFace};
	color: ${H.buttonText};
	font-family: ${U};
	font-size: ${W.NORMAL};
	line-height: 1;
	cursor: pointer;
	user-select: none;

	${ii(-4)}

	&:disabled {
		${ai}
		cursor: not-allowed;
	}
`,ju=N`
	${Kr}
	padding: 1px 3px 0 5px;
`,Mu=V.div`
	position: ${({$position:e})=>e};
	${({$position:e})=>e!==`static`&&N`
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
	border-top: 1px solid ${H.buttonLight};
	box-shadow: inset 0 1px 0 ${H.buttonHighlight};
	background: ${H.buttonFace};
	color: ${H.buttonText};
	font-family: ${U};
	font-size: ${W.NORMAL};
	user-select: none;
`,Nu=V.button`
	${Au}
	flex-shrink: 0;
	font-weight: bold;

	&:active:not(:disabled),
	&[aria-expanded='true'] {
		${ju}
	}
`,Pu=V.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 16px;
	height: 16px;
	flex-shrink: 0;
`,Fu=V.div`
	position: relative;
	display: inline-flex;
	flex-shrink: 0;
`,Iu=V.div`
	position: absolute;
	left: 0;
	bottom: 100%;
	/* Rests on the top edge of the taskbar. */
	margin-bottom: 3px;
	display: flex;
	box-sizing: border-box;
	min-width: 180px;
	padding: 2px;
	${Ur}
	background: ${H.menu};
	color: ${H.menuText};
	font-family: ${U};
	font-size: ${W.NORMAL};
	z-index: 1;
`,Lu=V.div`
	display: flex;
	align-items: center;
	flex-shrink: 0;
	box-sizing: border-box;
	width: 21px;
	padding: 4px 0;
	background: ${H.activeTitle};
	color: ${H.activeTitleText};
	font-size: ${W.LARGE};
	font-weight: bold;
	line-height: 21px;
	white-space: nowrap;
	/* Reads bottom to top, starting at the bottom edge. */
	writing-mode: vertical-rl;
	transform: rotate(180deg);
`,Ru=V.ul`
	flex: 1;
	min-width: 0;
	margin: 0;
	padding: 0;
	list-style: none;

	&:focus {
		outline: none;
	}
`,zu=V.li`
	position: relative;
	display: flex;
	align-items: center;
	gap: 8px;
	box-sizing: border-box;
	min-height: 36px;
	padding: 2px 24px 2px 6px;
	color: ${H.menuText};
	white-space: nowrap;
	cursor: default;

	/* The navy bar is the focus indicator of a menu row. */
	&:focus {
		outline: none;
	}

	&:hover,
	&:focus,
	&[aria-expanded='true'] {
		${oi}
	}

	&[aria-disabled='true'] {
		${ai}
		background-color: transparent;
		cursor: default;
	}
`,Bu=V(tu)`
	right: 8px;
`,Vu=V.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 32px;
	height: 32px;
	flex-shrink: 0;
`,Hu=V.li`
	height: 0;
	margin: 3px 1px;
	border-top: 1px solid ${H.buttonShadow};
	border-bottom: 1px solid ${H.buttonHighlight};
`,Uu=V.button`
	${Au}
	flex: 0 1 160px;
	min-width: 0;
	text-align: left;

	&:active:not(:disabled) {
		${ju}
	}

	&[aria-pressed='true'] {
		${ju}
		background-image: ${Aa};
		font-weight: bold;
	}
`,Wu=V.span`
	flex: 1;
	min-width: 0;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
	/* Keeps descenders inside the clipped box. */
	line-height: 1.3;
`,Gu=V.div`
	display: flex;
	align-items: center;
	gap: 4px;
	flex-shrink: 0;
	box-sizing: border-box;
	height: 22px;
	margin-left: auto;
	padding: 0 8px;
	${qr}
	background: ${H.buttonFace};
`,Ku=V.time`
	font-family: ${U};
	font-size: ${W.NORMAL};
	color: ${H.buttonText};
	white-space: nowrap;
`})),Ju,Yu,Xu,Zu,J,Y,X,Z,Qu,$u,ed,td=o((()=>{Ju=l(d()),zn(),Bn(),Su(),nu(),qu(),mr(),Yu=(0,Ju.forwardRef)(({className:e,children:t,position:n=`fixed`,sx:r,...i},a)=>z(Mu,{ref:a,sx:r,$position:n,className:L(`taskbar-root`,e,I),...i,children:t})),Yu.displayName=`Taskbar`,Xu=(0,Ju.forwardRef)(({className:e,children:t=`Start`,icon:n,sx:r,...i},a)=>B(Nu,{ref:a,type:`button`,sx:r,className:L(`startbutton-root`,e,I),...i,children:[n&&z(Pu,{className:`startbutton-icon`,"aria-hidden":`true`,children:n}),t]})),Xu.displayName=`StartButton`,Zu=(0,Ju.createContext)(null),J=(0,Ju.forwardRef)(({className:e,children:t,label:n=`Start`,icon:r,banner:i,open:a,defaultOpen:o=!1,onOpenChange:s,sx:c,onKeyDown:l,...u},d)=>{let f=(0,Ju.useId)(),p=`${f}-button`,m=`${f}-menu`,[h,g]=(0,Ju.useState)(o),_=a??h,v=(0,Ju.useRef)(null),y=(0,Ju.useRef)(null),b=(0,Ju.useRef)(null),x=Wl(),S=(0,Ju.useRef)(null),C=(0,Ju.useRef)(_),w=e=>{a===void 0&&g(e),s?.(e)},T=(0,Ju.useRef)(w);T.current=w;let ee=()=>zl(b.current),E=()=>{w(!1),y.current?.focus()};(0,Ju.useEffect)(()=>{let e=_&&!C.current;if(C.current=_,!_)return;let t=S.current??(e?`first`:null);if(S.current=null,t===`menu`)b.current?.focus();else if(t){let e=ee();e[t===`first`?0:e.length-1]?.focus()}},[_]),(0,Ju.useEffect)(()=>{if(!_)return;let e=e=>{v.current?.contains(e.target)||T.current(!1)};return document.addEventListener(`mousedown`,e),()=>document.removeEventListener(`mousedown`,e)},[_]);let te=e=>{if(l?.(e),!e.defaultPrevented){if(!_)e.target===y.current&&(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),S.current=e.key===`ArrowUp`?`last`:`first`,w(!0));else switch(e.key){case`Escape`:e.preventDefault(),e.stopPropagation(),E();break;case`Tab`:E();break;default:Jl(e,b.current,null,x)}}};return B(Fu,{ref:Vl(v,d),sx:c,"data-state":_?`open`:`closed`,className:L(`startmenu-root`,e,I),...u,onKeyDown:te,children:[z(Xu,{ref:y,id:p,icon:r,"aria-haspopup":`menu`,"aria-expanded":_,"aria-controls":_?m:void 0,onClick:e=>{S.current=e.detail===0?`first`:`menu`,w(!_)},children:n}),_&&B(Iu,{className:`startmenu-popup`,children:[i&&z(Lu,{className:`startmenu-banner`,"aria-hidden":`true`,children:i}),z(Ru,{ref:b,id:m,role:`menu`,"aria-labelledby":p,tabIndex:-1,className:`startmenu-list`,onClick:e=>{let t=Bl(e);t&&!e.defaultPrevented&&!t.classList.contains(`startmenuitem-root`)&&E()},children:z(Hl.Provider,{value:x,children:z(Zu.Provider,{value:E,children:t})})}),z(Gl,{container:b,to:y})]})]})}),J.displayName=`StartMenu`,Y=(0,Ju.forwardRef)(({className:e,children:t,id:n,icon:r,disabled:i=!1,submenu:a,sx:o,onClick:s,onMouseEnter:c,onMouseLeave:l,...u},d)=>{let f=(0,Ju.useContext)(Zu),p=xu({id:n,submenu:a,disabled:i});return B(pr.Fragment,{children:[B(zu,{ref:Vl(p.anchorRef,d),id:p.itemId,sx:o,role:`menuitem`,tabIndex:-1,...p.ariaProps,"aria-disabled":i||void 0,className:L(`startmenuitem-root`,e,I),...u,onClick:e=>{i||(s?.(e),e.defaultPrevented||(p.hasSubmenu?p.openSubmenu(e):f?.()))},onMouseEnter:e=>{c?.(e),e.defaultPrevented||(p.onMouseEnter(),i||e.currentTarget.focus())},onMouseLeave:e=>{l?.(e),p.onMouseLeave()},children:[z(Vu,{className:`startmenuitem-icon`,"aria-hidden":`true`,children:r}),t,p.hasSubmenu&&z(Bu,{shape:`arrow`,disabled:i})]}),p.submenuElement]})}),Y.displayName=`StartMenuItem`,X=(0,Ju.forwardRef)(({className:e,sx:t,...n},r)=>z(Hu,{ref:r,sx:t,role:`separator`,className:L(`startmenuseparator-root`,e,I),...n})),X.displayName=`StartMenuSeparator`,Z=(0,Ju.forwardRef)(({className:e,children:t,active:n=!1,icon:r,sx:i,...a},o)=>B(Uu,{ref:o,type:`button`,sx:i,"aria-pressed":n,className:L(`taskbarbutton-root`,e,I),...a,children:[r&&z(Pu,{className:`taskbarbutton-icon`,"aria-hidden":`true`,children:r}),z(Wu,{className:`taskbarbutton-label`,children:t})]})),Z.displayName=`TaskbarButton`,Qu=(0,Ju.forwardRef)(({className:e,children:t,sx:n,...r},i)=>z(Gu,{ref:i,sx:n,className:L(`taskbartray-root`,e,I),...r,children:t})),Qu.displayName=`TaskbarTray`,$u=e=>e.toLocaleTimeString([],{hour:`numeric`,minute:`2-digit`}),ed=(0,Ju.forwardRef)(({className:e,date:t,format:n=$u,sx:r,...i},a)=>{let[o,s]=(0,Ju.useState)(null),c=t===void 0;(0,Ju.useEffect)(()=>{if(!c)return;let e,t=()=>{s(new Date),e=setTimeout(t,6e4-Date.now()%6e4)};return t(),()=>clearTimeout(e)},[c]);let l=t??o,u=l&&!Number.isNaN(l.getTime())?l:null;return z(Ku,{ref:a,sx:r,dateTime:u?.toISOString(),className:L(`taskbarclock-root`,e,I),...i,children:u?n(u):`\xA0`})}),ed.displayName=`TaskbarClock`})),nd=o((()=>{td()})),rd,id,ad,od=o((()=>{Ar(),Rr(),ci(),Fr(),rd=V.button`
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
	/* White on a dark desktop and black on a light one, as in Windows. */
	color: ${Nr};
	font-family: ${U};
	font-size: ${W.SMALL};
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
		${oi}
	}

	&:disabled {
		cursor: not-allowed;
	}

	&:disabled .desktopicon-label {
		${ai}
	}
`,id=V.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 32px;
	height: 32px;
	flex-shrink: 0;
`,ad=V.span`
	max-width: 100%;
	padding: 1px 3px;
	overflow-wrap: break-word;
`})),sd,cd,ld=o((()=>{sd=l(d()),zn(),Bn(),od(),mr(),cd=(0,sd.forwardRef)(({className:e,children:t,icon:n,label:r,selected:i,defaultSelected:a=!1,onSelectionChange:o,onOpen:s,sx:c,onClick:l,onDoubleClick:u,onKeyDown:d,onBlur:f,...p},m)=>{let[h,g]=(0,sd.useState)(a),_=i??h,v=e=>{e!==_&&(i===void 0&&g(e),o?.(e))};return B(rd,{ref:m,type:`button`,sx:c,"aria-pressed":_,className:L(`desktopicon-root`,e,I),...p,onClick:e=>{l?.(e),e.defaultPrevented||(e.currentTarget.focus(),v(!0))},onDoubleClick:e=>{u?.(e),e.defaultPrevented||s?.()},onKeyDown:e=>{d?.(e),e.defaultPrevented||e.key!==`Enter`||(e.preventDefault(),s?.())},onBlur:e=>{f?.(e),e.defaultPrevented||v(!1)},children:[z(id,{className:`desktopicon-image`,"aria-hidden":`true`,children:n}),z(ad,{className:`desktopicon-label`,children:r??t})]})}),cd.displayName=`DesktopIcon`})),ud=o((()=>{ld()})),dd,fd,pd,md,hd=o((()=>{Ar(),Rr(),ja(),ci(),Fr(),dd={small:[`22px`,`20px`],medium:[`24px`,`22px`],large:[`40px`,`38px`]},fd=V.div`
	--toolbar-button-size: ${({$size:e})=>dd[e][0]};
	--toolbar-button-height: ${({$size:e})=>dd[e][1]};
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 0;
	box-sizing: border-box;
	padding: 2px;
	background: ${H.buttonFace};
	color: ${H.buttonText};
	font-family: ${U};
	font-size: ${W.NORMAL};
	user-select: none;
`,pd=V.button`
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
	color: ${H.buttonText};
	font-family: ${U};
	font-size: ${W.NORMAL};
	line-height: 1;
	cursor: pointer;

	${ii(-3)}

	/* The thin one-line edge of a flat toolbar button. */
	&:hover:not(:disabled),
	&:focus-visible {
		border-color: ${H.buttonHighlight} ${H.buttonShadow} ${H.buttonShadow}
			${H.buttonHighlight};
	}

	&:active:not(:disabled),
	&[aria-pressed='true'] {
		border-color: ${H.buttonShadow} ${H.buttonHighlight}
			${H.buttonHighlight} ${H.buttonShadow};
		padding: 3px 2px 1px 4px;
	}

	/* A button that stays down is filled with the white and grey dither. */
	&[aria-pressed='true']:not(:hover):not(:active) {
		background-image: ${Aa};
	}

	&:disabled {
		${ai}
		cursor: not-allowed;
	}
`,md=V.div`
	align-self: stretch;
	width: 0;
	margin: 2px 3px;
	border-left: 1px solid ${H.buttonShadow};
	border-right: 1px solid ${H.buttonHighlight};
`})),gd,_d,vd,yd,bd,xd=o((()=>{gd=l(d()),zn(),Bn(),hd(),mr(),_d=`button:not(:disabled)`,vd=(0,gd.forwardRef)(({className:e,children:t,size:n=`medium`,sx:r,onKeyDown:i,onFocus:a,...o},s)=>{let c=(0,gd.useRef)(null),l=()=>Array.from(c.current?.querySelectorAll(_d)??[]),u=e=>{l().forEach(t=>{t.tabIndex=t===e?0:-1})},d=()=>{let e=l();u(e.find(e=>e.tabIndex===0)??e[0])};(0,gd.useEffect)(d),(0,gd.useEffect)(()=>{let e=c.current;if(!e||typeof MutationObserver>`u`)return;let t=new MutationObserver(d);return t.observe(e,{subtree:!0,childList:!0,attributeFilter:[`disabled`]}),()=>t.disconnect()},[]);let f=e=>{if(i?.(e),e.defaultPrevented)return;let t=l(),n=t.indexOf(document.activeElement);if(n<0)return;let r=t.length-1,a;switch(e.key){case`ArrowRight`:a=n===r?0:n+1;break;case`ArrowLeft`:a=n===0?r:n-1;break;case`Home`:a=0;break;case`End`:a=r;break;default:return}e.preventDefault(),t[a].focus()};return z(fd,{ref:e=>{c.current=e,typeof s==`function`?s(e):s&&(s.current=e)},sx:r,role:`toolbar`,$size:n,className:L(`toolbar-root`,e,I),...o,onKeyDown:f,onFocus:e=>{a?.(e),e.target.matches(_d)&&u(e.target)},children:t})}),vd.displayName=`Toolbar`,yd=(0,gd.forwardRef)(({className:e,children:t,active:n,sx:r,...i},a)=>z(pd,{ref:a,type:`button`,sx:r,"aria-pressed":n,className:L(`toolbarbutton-root`,e,I),...i,children:t})),yd.displayName=`ToolbarButton`,bd=(0,gd.forwardRef)(({className:e,sx:t,...n},r)=>z(md,{ref:r,sx:t,role:`separator`,"aria-orientation":`vertical`,className:L(`toolbarseparator-root`,e,I),...n})),bd.displayName=`ToolbarSeparator`})),Sd=o((()=>{xd()})),Cd,wd,Td=o((()=>{Ar(),Xr(),Rr(),Fr(),Ro(),Cd=V.div`
	display: flex;
	align-items: stretch;
	gap: 2px;
	box-sizing: border-box;
	padding: 2px 0 0;
	background: ${H.buttonFace};
	color: ${H.buttonText};
	font-family: ${U};
	font-size: ${W.NORMAL};
	${({$sizeGrip:e})=>e&&`
		padding-right: 14px;
		background-image: ${wo};
		background-repeat: no-repeat;
		background-position: right bottom;
	`}
`,wd=V.div`
	flex: ${({$grow:e})=>e?`1 1 0`:`0 0 auto`};
	min-width: 0;
	box-sizing: border-box;
	min-height: 18px;
	padding: 1px 3px;
	${qr}
	line-height: 14px;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
`})),Ed,Dd,Od,kd=o((()=>{Ed=l(d()),zn(),Bn(),Td(),mr(),Dd=(0,Ed.forwardRef)(({className:e,children:t,sizeGrip:n=!1,sx:r,"aria-label":i,"aria-labelledby":a,...o},s)=>z(Cd,{ref:s,sx:r,$sizeGrip:n,role:`region`,"aria-label":i??(a?void 0:`Status bar`),"aria-labelledby":a,className:L(`statusbar-root`,e,I),...o,children:t})),Dd.displayName=`StatusBar`,Od=(0,Ed.forwardRef)(({className:e,children:t,grow:n=!1,sx:r,...i},a)=>z(wd,{ref:a,sx:r,$grow:n,className:L(`statusbarfield-root`,e,I),...i,children:t})),Od.displayName=`StatusBarField`})),Ad=o((()=>{kd()})),jd,Md,Nd,Pd,Fd,Id,Ld,Rd,zd,Bd,Vd,Hd,Ud=o((()=>{$t(),Ar(),Xr(),Rr(),ri(),ci(),Fr(),jd=V.div`
	display: flex;
	flex-direction: column;
	box-sizing: border-box;
	${Gr}
	/* Keeps the content off the inner line of the edge */
	padding: 1px;
	background: ${H.window};
	color: ${H.windowText};
	font-family: ${U};
	font-size: ${W.NORMAL};
	line-height: 1.2;
	overflow: auto;
	${ni}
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
		${oi}
	}
`,Md=V.div`
	position: sticky;
	top: 0;
	z-index: 1;
	flex-shrink: 0;
`,Nd=V.div`
	display: grid;
	align-items: center;
`,Pd=N`
	display: flex;
	align-items: center;
	gap: 6px;
	box-sizing: border-box;
	width: 100%;
	height: 18px;
	margin: 0;
	padding: 0 5px;
	${Wr}
	background: ${H.buttonFace};
	color: ${H.buttonText};
	font: inherit;
	text-align: left;
	white-space: nowrap;
	overflow: hidden;
`,Fd=V.div`
	${Pd}
`,Id=V.button`
	${Pd}
	cursor: pointer;

	${ii(-3)}

	&:active {
		${Kr}
		padding: 1px 4px 0 6px;
	}
`,Ld=V.div`
	flex: 1;
	min-height: 0;
	box-sizing: border-box;
	padding: 2px;

	${({$view:e})=>e===`icons`&&N`
			display: flex;
			flex-wrap: wrap;
			align-content: flex-start;
			gap: 12px 4px;
			padding: 8px;
		`}

	${({$view:e})=>e===`list`&&N`
			display: flex;
			flex-direction: column;
			flex-wrap: wrap;
			align-content: flex-start;
			gap: 0 16px;
		`}
`,Rd=V.div`
	display: flex;
	align-items: center;
	gap: 4px;
	box-sizing: border-box;
	min-width: 0;
	padding: 1px;

	${({$view:e})=>e===`icons`&&N`
			flex-direction: column;
			width: 76px;
			text-align: center;
		`}
`,zd=V.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
	width: ${({$large:e})=>e?32:16}px;
	height: ${({$large:e})=>e?32:16}px;
`,Bd=V.span`
	min-width: 0;
	max-width: 100%;
	padding: 1px 3px;

	${({$wrap:e})=>e?N`
					overflow-wrap: break-word;
				`:N`
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				`}
`,Vd=V.div`
	min-width: 0;
	padding: 1px 6px;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
`,Hd=V.svg`
	flex-shrink: 0;
`})),Wd,Gd,Kd,qd,Jd=o((()=>{Wd=l(d()),zn(),Bn(),Ud(),mr(),Gd=[],Kd=[],qd=(0,Wd.forwardRef)(({className:e,items:t,view:n=`icons`,columns:r=Gd,selectionMode:i=`single`,selectedIds:a,defaultSelectedIds:o=Kd,onSelectionChange:s,onOpen:c,onSort:l,sortKey:u,sortDirection:d=`ascending`,onItemContextMenu:f,sx:p,onKeyDown:m,onContextMenu:h,...g},_)=>{let v=(0,Wd.useId)(),y=(0,Wd.useRef)(null),[b,x]=(0,Wd.useState)(o),S=a??b,[C,w]=(0,Wd.useState)(S[0]),T=(0,Wd.useRef)(S[0]),ee=i===`multiple`,E=n===`details`,te=t.findIndex(e=>e.id===C),D=te<0?0:te,O=e=>`${v}-item-${e}`,ne=(0,Wd.useRef)(!1);(0,Wd.useEffect)(()=>{ne.current?y.current?.querySelector(`[data-active]`)?.scrollIntoView?.({block:`nearest`,inline:`nearest`}):ne.current=!0},[C]);let re=e=>{let n=t.filter(t=>e.includes(t.id)).map(e=>e.id);a===void 0&&x(n),s?.(n)},ie=e=>{let n=Math.max(0,t.findIndex(e=>e.id===T.current));return t.slice(Math.min(n,e),Math.max(n,e)+1).map(e=>e.id)},ae=e=>re(S.includes(e)?S.filter(t=>t!==e):[...S,e]),k=(e,n)=>{let r=t[e];r&&(w(r.id),n===`range`?re(ie(e)):(T.current=r.id,n===`replace`&&re([r.id])))},oe=()=>{let e=Array.from(y.current?.querySelectorAll(`[role="option"]`)??[]),t=e[0]?.offsetTop,n=e.findIndex(e=>e.offsetTop!==t);return n<0?e.length:n},A=e=>{let n=t[e];return S.includes(n.id)?w(n.id):k(e,`replace`),n},se=e=>{if(h?.(e),e.defaultPrevented||!f)return;let t=e.target.closest(`.listview-item`);if(!t||!y.current?.contains(t)){e.target===y.current&&S.length>0&&re([]);return}let n=Array.from(y.current.querySelectorAll(`.listview-item`)).indexOf(t);n<0||f(A(n),e)},ce=e=>{if(m?.(e),e.defaultPrevented||e.target!==e.currentTarget||t.length===0)return;if(f&&(e.key===`ContextMenu`||e.key===`F10`&&e.shiftKey)){f(A(D),e);return}let r=e.ctrlKey||e.metaKey,i=t.length-1,a=n===`icons`,o;switch(e.key){case`ArrowDown`:o=D+(a?oe():1);break;case`ArrowUp`:o=D-(a?oe():1);break;case`ArrowRight`:a&&(o=D+1);break;case`ArrowLeft`:a&&(o=D-1);break;case`Home`:o=0;break;case`End`:o=i;break;case` `:e.preventDefault(),ee&&r?ae(t[D].id):k(D,`replace`);return;case`Enter`:e.preventDefault(),c?.(t[D]);return;case`a`:ee&&r&&(e.preventDefault(),re(t.map(e=>e.id)));return}o!==void 0&&(e.preventDefault(),o<0||o>i||(ee&&e.shiftKey?k(o,`range`):ee&&r?k(o,`keep`):k(o,`replace`)))},le=(e,n)=>{let r=t[n];ee&&e.shiftKey?k(n,`range`):ee&&(e.ctrlKey||e.metaKey)?(k(n,`keep`),ae(r.id)):k(n,`replace`)},ue=r.map(({width:e},t)=>typeof e==`number`?`${e}px`:e??(t===0?`minmax(120px, 2fr)`:`minmax(80px, 1fr)`)).join(` `),de=e=>B(pr.Fragment,{children:[e.icon!==void 0&&z(zd,{$large:n===`icons`,className:`listview-icon`,"aria-hidden":`true`,children:e.icon}),z(Bd,{$wrap:n===`icons`,className:`listview-label`,children:e.label})]});return B(jd,{ref:_,sx:p,role:E?`grid`:`listbox`,tabIndex:0,"aria-multiselectable":ee||void 0,"aria-activedescendant":t.length>0?O(D):void 0,"data-view":n,className:L(`listview-root`,e,I),...g,onKeyDown:ce,onContextMenu:se,children:[E&&z(Md,{role:`rowgroup`,className:`listview-header`,children:z(Nd,{role:`row`,style:{gridTemplateColumns:ue},children:r.map(e=>{let t=e.key===u,n=B(pr.Fragment,{children:[e.label,t&&z(Hd,{width:`8`,height:`8`,viewBox:`0 0 8 8`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:z(`path`,{fill:`currentColor`,d:d===`ascending`?`M3 2h2v1H3zM2 3h4v1H2zM1 4h6v1H1zM0 5h8v1H0z`:`M0 2h8v1H0zM1 3h6v1H1zM2 4h4v1H2zM3 5h2v1H3z`})})]});return z(`div`,{role:`columnheader`,"aria-sort":t?d:void 0,children:l&&e.sortable!==!1?z(Id,{type:`button`,className:`listview-header-button`,onClick:()=>l(e.key),children:n}):z(Fd,{children:n})},e.key)})})}),z(Ld,{ref:y,$view:n,role:E?`rowgroup`:`presentation`,className:`listview-body`,onClick:e=>{e.target===e.currentTarget&&S.length>0&&re([])},children:t.map((e,t)=>{let i={id:O(t),"aria-selected":S.includes(e.id),"data-active":t===D?``:void 0,className:`listview-item`,onClick:e=>le(e,t),onDoubleClick:()=>c?.(e)};return E?z(Nd,{role:`row`,style:{gridTemplateColumns:ue},...i,children:r.map((t,r)=>r===0?z(Rd,{role:`gridcell`,$view:n,children:de(e)},t.key):z(Vd,{role:`gridcell`,children:e.values?.[t.key]},t.key))},e.id):z(Rd,{role:`option`,$view:n,...i,children:de(e)},e.id)})})]})}),qd.displayName=`ListView`})),Yd=o((()=>{Jd()})),Xd,Zd,Qd,$d,ef=o((()=>{Ar(),Xd=V.div`
	display: flex;
	align-items: flex-start;
	gap: 12px;
	max-width: 420px;
`,Zd=V.div`
	flex: none;
	width: 32px;
	height: 32px;

	svg {
		display: block;
	}
`,Qd=V.div`
	flex: 1;
	min-width: 0;
	min-height: 32px;
	display: flex;
	align-items: center;
	overflow-wrap: anywhere;
`,$d=V.div`
	display: flex;
	justify-content: center;
	gap: 6px;
	margin-top: 14px;
`})),tf,nf,rf,af,of,sf,cf,lf,uf,df,ff=o((()=>{tf=l(d()),mn(),Fr(),Bn(),fa(),Yo(),ef(),mr(),nf={borderColor:H.windowFrame,boxShadow:`inset 1px 1px 0 ${H.buttonHighlight}, inset -1px -1px 0 ${H.buttonDkShadow}, inset 2px 2px 0 ${H.buttonLight}, inset -2px -2px 0 ${H.buttonShadow}`},rf={ok:[`ok`],okCancel:[`ok`,`cancel`],yesNo:[`yes`,`no`],yesNoCancel:[`yes`,`no`,`cancel`],retryCancel:[`retry`,`cancel`]},af={ok:`OK`,cancel:`Cancel`,yes:`Yes`,no:`No`,retry:`Retry`},of=`#0000ff`,sf=`#ff0000`,cf=`#ffff00`,lf=(e,t,n)=>e.flatMap((e,r)=>Array.from(e,(e,i)=>e===`#`?`M${t+i*2} ${n+r*2}h2v2h-2z`:``)).join(``),uf={info:B(pr.Fragment,{children:[z(`circle`,{cx:`16`,cy:`16`,r:`14`,fill:of,stroke:en,strokeWidth:`2`}),z(`path`,{fill:tn,d:lf([`.##.`,`.##.`,`....`,`###.`,`.##.`,`.##.`,`.##.`,`####`],12,8)})]}),warning:B(pr.Fragment,{children:[z(`path`,{d:`M16 3L30 29H2z`,fill:cf,stroke:en,strokeWidth:`2`,strokeLinejoin:`miter`}),z(`path`,{fill:en,d:lf([`##`,`##`,`##`,`##`,`##`,`..`,`##`],14,11)})]}),error:B(pr.Fragment,{children:[z(`circle`,{cx:`16`,cy:`16`,r:`14`,fill:sf,stroke:en,strokeWidth:`2`}),z(`path`,{fill:tn,d:lf([`##....##`,`.##..##.`,`..####..`,`...##...`,`..####..`,`.##..##.`,`##....##`],8,9)})]}),question:B(pr.Fragment,{children:[z(`path`,{d:`M9 22L7 31L17 24z`,fill:tn,stroke:en,strokeWidth:`2`}),z(`circle`,{cx:`16`,cy:`14`,r:`12`,fill:tn,stroke:en,strokeWidth:`2`}),z(`path`,{d:`M10 22L9 28L16 24z`,fill:tn}),z(`path`,{fill:of,d:lf([`.###.`,`##.##`,`...##`,`..##.`,`.##..`,`.....`,`.##..`],11,7)})]})},df=(0,tf.forwardRef)(({className:e,children:t,icon:n,buttons:r=`ok`,onAction:i,onClose:a,defaultButton:o,labels:s,onKeyDown:c,...l},u)=>{let d=(0,tf.useId)(),f=rf[r],p=o!==void 0&&f.includes(o)?o:f[0],m=f.includes(`cancel`)?`cancel`:void 0,[h,g]=(0,tf.useState)(null);(0,tf.useEffect)(()=>{h?.focus()},[h]);let _=(e,t)=>{e&&i?.(e),a?.(t)};return B(qo,{ref:u,role:`alertdialog`,"aria-describedby":d,className:L(`messagebox-root`,e),onClose:e=>_(m,e),onKeyDown:e=>{c?.(e),e.defaultPrevented||e.key!==`Enter`||e.nativeEvent.isComposing||e.target.closest(`button, a, textarea`)||(e.preventDefault(),_(p,e.nativeEvent))},...l,children:[B(Xd,{children:[n!=null&&n!==!1&&z(Zd,{className:`messagebox-icon`,"aria-hidden":`true`,children:typeof n==`string`&&Object.prototype.hasOwnProperty.call(uf,n)?z(`svg`,{width:`32`,height:`32`,viewBox:`0 0 32 32`,shapeRendering:`crispEdges`,focusable:`false`,children:uf[n]}):n}),z(Qd,{className:`messagebox-message`,children:z(`div`,{id:d,children:t})})]}),z($d,{className:`messagebox-buttons`,children:f.map(e=>z(ua,{ref:e===p?g:void 0,type:`button`,variant:`secondary`,"data-default":e===p||void 0,sx:e===p?nf:void 0,onClick:t=>_(e,t),children:s?.[e]??af[e]},e))})]})}),df.displayName=`MessageBox`})),pf=o((()=>{ff()})),mf,hf,gf,_f,vf=o((()=>{Ar(),Rr(),ci(),Fr(),mf=V.div`
	display: flex;
	flex-wrap: wrap;
	padding: 0;
	background: ${H.menu};
	color: ${H.menuText};
	font-family: ${U};
	font-size: ${W.NORMAL};
`,hf=V.div`
	position: relative;
`,gf=V.button`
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
		${oi}
	}

	&:disabled {
		${ai}
	}
`,_f=V.div`
	position: absolute;
	top: 100%;
	left: 0;
	z-index: 10;

	.menu-item {
		white-space: nowrap;
	}
`})),yf,bf,xf,Sf,Cf,wf,Tf=o((()=>{yf=l(d()),zn(),Bn(),Cu(),nu(),vf(),mr(),bf=(0,yf.createContext)(null),xf=(e,t)=>{if(!e||!t)return;let n=zl(e.querySelector(`.menubarmenu-dropdown [role="menu"]`));n[t===`first`?0:n.length-1]?.focus()},Sf=e=>yf.Children.toArray(e).flatMap(e=>yf.isValidElement(e)&&e.type===yf.Fragment?Sf(e.props.children):[e]),Cf=(0,yf.forwardRef)(({children:e,className:t,sx:n,mnemonicScope:r,returnFocus:i=`trigger`,onKeyDown:a,onFocus:o,...s},c)=>{let l=(0,yf.useRef)(null),u=(0,yf.useRef)(null),d=e=>{o?.(e);let t=e.relatedTarget;t instanceof HTMLElement&&!l.current?.contains(t)&&(u.current=t)},f=e=>{let t=i===`trigger`?e:i===`previous`?u.current:i.current;(t?.isConnected?t:e)?.focus()},p=Sf(e).filter(e=>yf.isValidElement(e)),[m,h]=(0,yf.useState)(()=>{let e=p.findIndex(e=>e.props.defaultOpen);return e<0?null:e}),[g,_]=(0,yf.useState)(null),v=(0,yf.useRef)(null),y=p.findIndex((e,t)=>e.props.open??m===t),b=p.findIndex(e=>!e.props.disabled),x=g!==null&&p[g]&&!p[g].props.disabled?g:b,S=()=>Array.from(l.current?.querySelectorAll(`[data-menubar-trigger]`)??[]),C=(e,t=null)=>{let n=y<0?null:y;e===n?xf(l.current,t):(v.current=t,n!==null&&p[n].props.onOpenChange?.(!1),e!==null&&p[e].props.onOpenChange?.(!0),h(e))};(0,yf.useEffect)(()=>{y>=0&&xf(l.current,v.current),v.current=null},[y]);let w=e=>{if(a?.(e),e.defaultPrevented)return;let t=e.target,n=S().filter(e=>!e.disabled),r=n.findIndex(e=>e.parentElement?.contains(t));if(r<0)return;let i=n[r],o=t===i,s=e=>Number(e.dataset.index),c=e=>{let t=n[(e+n.length)%n.length];t.focus(),y>=0&&C(s(t),o?null:`first`)};switch(e.key){case`ArrowRight`:e.preventDefault(),c(r+1);break;case`ArrowLeft`:e.preventDefault(),c(r-1);break;case`Home`:case`End`:e.preventDefault(),o?c(e.key===`Home`?0:n.length-1):xf(l.current,e.key===`Home`?`first`:`last`);break;case`ArrowDown`:case`Enter`:case` `:o&&(e.preventDefault(),C(s(i),`first`));break;case`ArrowUp`:o&&(e.preventDefault(),C(s(i),`last`));break;case`Escape`:y>=0&&(e.preventDefault(),e.stopPropagation(),i.focus(),C(null));break;case`Tab`:y>=0&&i.focus(),C(null)}},T=(0,yf.useRef)({mouseDown:e=>{},keyDown:e=>{}});return T.current={mouseDown:e=>{y>=0&&!l.current?.contains(e.target)&&C(null)},keyDown:e=>{if(!e.altKey||e.ctrlKey||e.metaKey||e.getModifierState(`AltGraph`)||Kl(e.target))return;let t=e.target;if(r){if(!t||t===document.body||t===document){if(document.querySelectorAll(`.menubar-root`).length>1)return}else{let e=l.current;if(!(r===`window`?e?.closest(`.window-root`)??e?.parentElement:r.current)?.contains(t))return}}let n=p.findIndex(({props:t})=>{if(!t.mnemonic||t.disabled)return!1;let n=t.mnemonic.toLowerCase();return e.key.toLowerCase()===n||e.code===`Key${n.toUpperCase()}`});n<0||(e.preventDefault(),S().find(e=>Number(e.dataset.index)===n)?.focus(),C(n,`first`))}},(0,yf.useEffect)(()=>{let e=e=>T.current.mouseDown(e),t=e=>T.current.keyDown(e);return document.addEventListener(`mousedown`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`mousedown`,e),document.removeEventListener(`keydown`,t)}},[]),z(mf,{ref:Vl(l,c),role:`menubar`,sx:n,className:L(`menubar-root`,t,I),...s,onKeyDown:w,onFocus:d,children:p.map((e,t)=>z(bf.Provider,{value:{index:t,open:t===y,tabbable:t===x,openIndex:y,setOpen:C,setActive:_,focusAfterChoice:f},children:e},e.key??t))})}),Cf.displayName=`Menubar`,wf=(0,yf.forwardRef)(({label:e,mnemonic:t,disabled:n=!1,open:r,defaultOpen:i,onOpenChange:a,children:o,className:s,sx:c,...l},u)=>{let d=(0,yf.useContext)(bf),f=(0,yf.useId)(),p=(0,yf.useRef)(null);if(!d)throw Error(`MenubarMenu must be rendered inside a Menubar`);let{index:m,open:h,tabbable:g,openIndex:_,setOpen:v,setActive:y,focusAfterChoice:b}=d,x=(0,yf.useRef)(null);return Il(()=>{if(!h)return;let e=()=>{let e=p.current?.getBoundingClientRect(),t=x.current;if(!e||!t)return;t.style.position=`fixed`,t.style.top=`0px`,t.style.left=`0px`;let n=t.getBoundingClientRect();t.style.top=`${e.bottom-n.top}px`,t.style.left=`${e.left-n.left}px`};return e(),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[h]),B(hf,{ref:u,role:`none`,sx:c,className:L(`menubarmenu-root`,s,I),...l,children:[z(gf,{ref:p,id:f,type:`button`,role:`menuitem`,"aria-haspopup":`menu`,"aria-expanded":h,"aria-keyshortcuts":t?`Alt+${t.toUpperCase()}`:void 0,"data-menubar-trigger":``,"data-index":m,disabled:n,tabIndex:g?0:-1,className:`menubarmenu-trigger`,onClick:()=>{p.current?.focus(),v(h?null:m)},onFocus:()=>y(m),onMouseEnter:()=>{_<0||h||(p.current?.focus(),v(m))},children:Yl(e,t)}),h&&z(_f,{ref:x,className:`menubarmenu-dropdown`,children:z(gu,{separators:!1,"aria-labelledby":f,onClick:e=>{!e.defaultPrevented&&Bl(e)&&(b(p.current),v(null))},children:o})})]})}),wf.displayName=`MenubarMenu`})),Ef=o((()=>{Tf()})),Df,Of=o((()=>{Ar(),Cu(),Df=V(gu)`
	position: fixed;
	z-index: 1100;
	outline: none;

	.menu-item {
		white-space: nowrap;
	}
`})),kf,Af,jf=o((()=>{kf=l(d()),zn(),Bn(),nu(),Gi(),Of(),mr(),Af=(0,kf.forwardRef)(({menu:e,children:t,open:n,defaultOpen:r=!1,onOpenChange:i,disabled:a=!1,menuLabel:o=`Context menu`,className:s,sx:c,onContextMenu:l,onKeyDown:u,...d},f)=>{let p=(0,kf.useRef)(null),m=n!==void 0,[h,g]=(0,kf.useState)(r),_=m?n:h,[v,y]=(0,kf.useState)(null),b=(0,kf.useRef)(!1),[x,S]=(0,kf.useState)(null),C=e=>{e!==_&&(e||y(null),m||g(e),i?.(e))},w=(e,t,n)=>{b.current=n,y({x:e,y:t}),C(!0)},T=(0,kf.useCallback)(e=>{if(S(e),!e)return;let t=p.current?.getBoundingClientRect(),n=v?.x??t?.left??0,r=v?.y??t?.bottom??0,{width:i,height:a}=e.getBoundingClientRect();n+i>window.innerWidth&&(n-=i),r+a>window.innerHeight&&(r-=a),n=Math.max(0,Math.min(n,window.innerWidth-i)),r=Math.max(0,Math.min(r,window.innerHeight-a)),e.style.left=`${n}px`,e.style.top=`${r}px`},[v]);(0,kf.useEffect)(()=>{if(!x)return;let e=document.activeElement;return((b.current?zl(x)[0]:null)??x).focus(),()=>e?.focus?.()},[x]);let ee=(0,kf.useRef)(()=>C(!1));ee.current=()=>C(!1),(0,kf.useEffect)(()=>{if(!_||!x)return;let e=()=>ee.current(),t=t=>{if(t.key===`Escape`){let n=t.target;if(x.contains(n)&&n?.closest(`[role="menu"]`)!==x)return;t.stopPropagation(),e()}else t.key===`Tab`&&e()},n=t=>{x.contains(t.target)||e()};return document.addEventListener(`keydown`,t,!0),document.addEventListener(`mousedown`,n,!0),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),window.addEventListener(`blur`,e),()=>{document.removeEventListener(`keydown`,t,!0),document.removeEventListener(`mousedown`,n,!0),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e),window.removeEventListener(`blur`,e)}},[_,x]);let E=e=>!!x?.contains(e),te=e=>{l?.(e),e.defaultPrevented||a||(e.preventDefault(),E(e.target)||_&&e.button!==2||w(e.clientX,e.clientY,!1))},D=e=>{if(u?.(e),!(e.defaultPrevented||a||E(e.target))&&(e.key===`ContextMenu`||e.key===`F10`&&e.shiftKey)){e.preventDefault();let t=e.target.getBoundingClientRect();w(t.left,t.bottom,!0)}},O=kf.isValidElement(e)&&e.type===kf.Fragment?e.props.children:e;return B(`div`,{ref:e=>{p.current=e,typeof f==`function`?f(e):f&&(f.current=e)},sx:c,className:L(`contextmenu-root`,s,I),...d,onContextMenu:te,onKeyDown:D,children:[t,_&&z(Wi,{children:z(Df,{ref:T,tabIndex:-1,"aria-label":o,className:`contextmenu-menu`,onClick:e=>{!e.defaultPrevented&&Bl(e)&&C(!1)},children:O})})]})}),Af.displayName=`ContextMenu`})),Mf=o((()=>{jf()})),Nf,Pf,Ff,If,Lf,Rf,zf,Bf=o((()=>{Ar(),Xr(),Rr(),ci(),Fr(),Li(),Nf=V.div`
	display: inline-flex;
	flex-direction: column;
	width: 120px;
	font-family: ${U};
`,Pf=V.label`
	${Pi}

	${e=>e.$disabled&&ai}
`,Ff=V.div`
	${Gr}
	display: flex;
	align-items: stretch;
	box-sizing: border-box;
	width: 100%;
	height: ${e=>gi[e.$size].height}px;
	padding: 1px;
	background: ${e=>e.$disabled||e.$readOnly?H.buttonFace:H.window};
	font-size: ${e=>gi[e.$size].fontSize};
`,If=V.input`
	flex: 1;
	min-width: 0;
	margin: 0;
	/* 3px here plus the 1px inside the edge matches the 4px of other fields. */
	padding: 0 3px;
	border: 0;
	border-radius: 0;
	background: transparent;
	color: ${H.windowText};
	font-family: ${U};
	font-size: inherit;
	/* A Windows text field shows focus with its caret alone. */
	outline: none;

	&:disabled {
		${ai}
		cursor: not-allowed;
	}
`,Lf=V.div`
	display: flex;
	flex-direction: column;
	flex: none;
	width: 16px;

	& > :first-of-type {
		flex: none;
		height: ${e=>Math.ceil((gi[e.$size].height-4)/2)}px;
	}
`,Rf=V.button`
	${Wr}
	box-sizing: border-box;
	flex: 1;
	min-height: 0;
	margin: 0;
	padding: 0;
	display: flex;
	align-items: center;
	justify-content: center;
	background: ${H.buttonFace};
	color: ${H.buttonText};
	cursor: pointer;
	touch-action: none;

	svg {
		display: block;
		fill: currentColor;
	}

	&:active:not(:disabled) {
		${Kr}

		svg {
			transform: translate(1px, 1px);
		}
	}

	&:disabled {
		color: ${H.grayText};
		cursor: not-allowed;

		svg {
			filter: drop-shadow(1px 1px 0 ${Mr});
		}
	}
`,zf=V.div`
	${e=>e.$error?Ii:Fi}
`})),Vf,Q,Hf,Uf,Wf,Gf,Kf,qf=o((()=>{Vf=l(d()),zn(),Bn(),Bf(),mr(),Q=400,Hf=60,Uf=/^-?\d*\.?\d*$/,Wf=e=>{let[t,n]=e.toExponential().split(`e`),r=t.indexOf(`.`),i=r<0?0:t.length-r-1;return Math.min(100,Math.max(0,i-Number(n)))},Gf=({down:e,small:t})=>{let n=t?5:7,r=t?3:4;return z(`svg`,{width:n,height:r,viewBox:`0 0 ${n} ${r}`,shapeRendering:`crispEdges`,"aria-hidden":`true`,focusable:`false`,children:z(`path`,{d:t?`M2 0h1v1h1v1h1v1H0V2h1V1h1z`:`M3 0h1v1h1v1h1v1h1v1H0V3h1V2h1V1h1z`,transform:e?`rotate(180 ${n/2} ${r/2})`:void 0})})},Kf=(0,Vf.forwardRef)(({id:e,className:t,sx:n,value:r,defaultValue:i=null,onChange:a,min:o,max:s,step:c=1,label:l,size:u=`medium`,disabled:d=!1,readOnly:f=!1,helperText:p,error:m=!1,"aria-describedby":h,incrementLabel:g=`Increase`,decrementLabel:_=`Decrease`,onKeyDown:v,onBlur:y,...b},x)=>{let S=(0,Vf.useId)(),C=e??S,w=p===void 0?void 0:`${C}-helper`,T=(0,Vf.useRef)(null),ee=r!==void 0,[E,te]=(0,Vf.useState)(i),D=ee?r:E,[O,ne]=(0,Vf.useState)(null),re=O&&(O.value===D||O.before===D)?O.text:null,ie=()=>ne(null),ae=re!==null&&re.trim()!==``&&!(Uf.test(re.trim())&&Number.isFinite(Number(re.trim()))),k=(0,Vf.useRef)(D);k.current=D;let oe=(0,Vf.useRef)(void 0),A=()=>clearTimeout(oe.current);(0,Vf.useEffect)(()=>A,[]);let se=e=>Math.min(s??1/0,Math.max(o??-1/0,e)),ce=e=>{e!==k.current&&(ee||(te(e),k.current=e),a?.(e))},le=!d&&!f,ue=(0,Vf.useRef)(le);ue.current=le,(0,Vf.useEffect)(()=>{le||A()},[le]);let de=e=>{let t=k.current??0,n=Math.max(Wf(c),Wf(t));ie(),ce(se(Number((t+e).toFixed(n))))},fe=(0,Vf.useRef)(de);fe.current=de;let pe=e=>{A(),de(e);let t=()=>{ue.current&&(fe.current(e),oe.current=setTimeout(t,Hf))};oe.current=setTimeout(t,Q)},me=e=>{let t=e.target.value,n=t.trim(),r=k.current;n===``?r=null:Uf.test(n)&&Number.isFinite(Number(n))&&(r=Number(n)),ne({text:t,before:k.current,value:r}),ce(r)},he=e=>{if(v?.(e),e.defaultPrevented||!le)return;let t={ArrowUp:c,ArrowDown:-c,PageUp:c*10,PageDown:-c*10};e.key in t?(e.preventDefault(),de(t[e.key])):e.key===`Enter`?(k.current!==null&&ce(se(k.current)),ie()):e.key===`Home`&&o!==void 0?(e.preventDefault(),ie(),ce(o)):e.key===`End`&&s!==void 0&&(e.preventDefault(),ie(),ce(s))},ge=e=>{y?.(e),e.defaultPrevented||(k.current!==null&&ce(se(k.current)),ie())},_e=(e,t)=>z(Rf,{type:`button`,tabIndex:-1,"aria-label":t,disabled:d,className:`numberinput-spin-button`,onMouseDown:e=>e.preventDefault(),onPointerDown:t=>{t.button===0&&le&&(T.current?.focus(),pe(e))},onPointerUp:A,onPointerLeave:A,onPointerCancel:A,onClick:t=>{t.detail===0&&le&&de(e)},children:z(Gf,{down:e<0,small:u!==`large`})});return B(Nf,{sx:n,className:L(`numberinput-root`,t,I),children:[l!==void 0&&z(Pf,{htmlFor:C,$disabled:d,className:`numberinput-label`,children:l}),B(Ff,{$size:u,$disabled:d,$readOnly:f,children:[z(If,{ref:e=>{T.current=e,typeof x==`function`?x(e):x&&(x.current=e)},id:C,type:`text`,inputMode:`decimal`,autoComplete:`off`,role:`spinbutton`,"aria-valuenow":D??void 0,"aria-invalid":m||ae||void 0,"aria-describedby":L(h,w)||void 0,"aria-valuemin":o,"aria-valuemax":s,disabled:d,readOnly:f,className:`numberinput-input`,...b,value:re??(D===null?``:String(D)),onChange:me,onKeyDown:he,onBlur:ge}),B(Lf,{$size:u,children:[_e(c,g),_e(-c,_)]})]}),(p!==void 0||m)&&z(zf,{id:w,"aria-hidden":p===void 0||void 0,$error:m,className:`numberinput-helper`,children:p??`\xA0`})]})}),Kf.displayName=`NumberInput`})),Jf=o((()=>{qf()})),Yf,Xf,Zf,Qf,$f,ep=o((()=>{$t(),Ar(),Xr(),Rr(),ri(),ci(),Fr(),Li(),Yf={small:W.SMALL,medium:W.NORMAL,large:W.MEDIUM},Xf=V.div`
	display: inline-flex;
	flex-direction: column;
	font-family: ${U};
`,Zf=V.label`
	${Pi}

	${e=>e.$disabled&&ai}

	${e=>e.$required&&N`
			&::after {
				content: ' *';
			}
		`}
`,Qf=V.textarea`
	${Gr}
	box-sizing: border-box;
	min-width: 200px;
	min-height: 40px;
	margin: 0;
	padding: 3px 4px;
	background: ${H.window};
	color: ${H.windowText};
	font-family: ${U};
	font-size: ${e=>Yf[e.$size]};
	line-height: 1.3;
	resize: ${e=>e.$resize};
	overflow: auto;
	/* A Windows text field shows focus with its caret alone. */
	outline: none;

	${ni}

	&::placeholder {
		color: ${H.grayText};
		opacity: 1;
	}

	&:read-only {
		background-color: ${H.buttonFace};
	}

	&:disabled {
		background-color: ${H.buttonFace};
		${ai}
		cursor: not-allowed;
	}
`,$f=V.div`
	${e=>e.$error?Ii:Fi}
`})),tp,np,rp=o((()=>{tp=l(d()),zn(),Bn(),ep(),mr(),np=(0,tp.forwardRef)(({id:e,className:t,label:n,helperText:r,error:i=!1,rows:a=4,resize:o=`vertical`,size:s=`medium`,sx:c,"aria-describedby":l,...u},d)=>{let f=(0,tp.useId)(),p=e??f,m=r===void 0?void 0:`${p}-helper`;return B(Xf,{sx:c,className:L(`textarea-root`,t,I),children:[n!==void 0&&z(Zf,{htmlFor:p,$required:!!u.required,$disabled:!!u.disabled,className:`textarea-label`,children:n}),z(Qf,{ref:d,id:p,rows:a,$size:s,$resize:o,$error:i,"aria-invalid":i||void 0,"aria-describedby":L(l,m)||void 0,className:`textarea-input`,...u}),(r!==void 0||i)&&z($f,{id:m,"aria-hidden":r===void 0||void 0,$error:i,className:`textarea-helper`,children:r??`\xA0`})]})}),np.displayName=`TextArea`})),ip=o((()=>{rp()})),ap,op,sp=o((()=>{Ar(),Xr(),Rr(),ci(),Fr(),ap=V.fieldset`
	${Yr}
	margin: 0;
	padding: 8px 10px 10px;
	min-width: 0;
	font-family: ${U};
	font-size: ${W.SMALL};
	color: ${H.buttonText};

	&:disabled > legend {
		${ai}
	}
`,op=V.legend`
	padding: 0 3px;
	font-family: ${U};
	font-size: ${W.SMALL};
	line-height: 1.2;
`})),cp,lp,up=o((()=>{cp=l(d()),zn(),Bn(),sp(),mr(),lp=(0,cp.forwardRef)(({label:e,disabled:t=!1,className:n,sx:r,children:i,...a},o)=>B(ap,{ref:o,disabled:t,sx:r,className:L(`groupbox-root`,n,I),...a,children:[e!==void 0&&z(op,{className:`groupbox-legend`,children:e}),i]})),lp.displayName=`GroupBox`})),dp=o((()=>{up()})),fp,pp,mp,hp,gp,_p,vp,yp=o((()=>{Ar(),Xr(),Rr(),ci(),Fr(),fp=V.div`
	display: inline-block;
	padding: 8px;
	background: ${H.buttonFace};
	color: ${H.buttonText};
	font-family: ${U};
	font-size: ${W.SMALL};
`,pp=V.div`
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
`,mp=V.div`
	${Gr}
	padding: 1px;
	background: ${H.window};
`,hp=V.table`
	border-collapse: collapse;
	border-spacing: 0;
	width: 100%;
	font: inherit;
`,gp=V.td`
	height: 20px;
	padding: 0;
`,_p=V.th`
	height: 18px;
	padding: 0;
	text-align: center;
	background: ${H.buttonFace};
	color: ${H.buttonText};
	font-weight: normal;
`,vp=V.button`
	display: block;
	width: 100%;
	min-width: 26px;
	height: 20px;
	margin: 0;
	padding: 0;
	border: 0;
	border-radius: 0;
	background: transparent;
	color: ${H.windowText};
	font: inherit;
	cursor: default;

	${ii(-1)}

	&:disabled {
		color: ${H.grayText};
	}

	${e=>e.$selected&&oi}
`})),bp,xp,Sp,Cp,wp,Tp,Ep,Dp,Op,kp,Ap=o((()=>{bp=l(d()),zn(),Bn(),Jf(),Ms(),yp(),mr(),xp=(e,t,n)=>{let r=new Date(0);return r.setFullYear(e,t,n),r.setHours(0,0,0,0),r},Sp=e=>xp(e.getFullYear(),e.getMonth(),e.getDate()),Cp=(e,t)=>xp(e.getFullYear(),e.getMonth(),e.getDate()+t),wp=(e,t)=>xp(e,t+1,0).getDate(),Tp=(e,t,n)=>{let r=xp(t,n,1),i=wp(r.getFullYear(),r.getMonth());return xp(r.getFullYear(),r.getMonth(),Math.min(e.getDate(),i))},Ep=Array.from({length:12},(e,t)=>t),Dp=Array.from({length:7},(e,t)=>t),Op=Array.from({length:6},(e,t)=>t),kp=(0,bp.forwardRef)(({value:e,defaultValue:t=null,onChange:n,min:r,max:i,weekStartsOn:a=0,locale:o=`en-US`,disabled:s=!1,monthLabel:c=`Month`,yearLabel:l=`Year`,nextYearLabel:u=`Next year`,previousYearLabel:d=`Previous year`,today:f,className:p,sx:m,onKeyDown:h,...g},_)=>{let v=r?Sp(r).getTime():-1/0,y=i?Sp(i).getTime():1/0,b=e=>e.getTime()<v?new Date(v):e.getTime()>y?new Date(y):e,x=e!==void 0,[S,C]=(0,bp.useState)(t),w=x?e:S,T=w?Sp(w).getTime():null,[ee]=(0,bp.useState)(()=>Sp(new Date)),E=f?Sp(f):ee,[te,D]=(0,bp.useState)(()=>T===null?E:new Date(T)),O=b(te),[ne,re]=(0,bp.useState)(T);T!==ne&&(re(T),T!==null&&D(new Date(T)));let ie=O.getFullYear(),ae=O.getMonth(),k=(0,bp.useMemo)(()=>{let e=new Intl.DateTimeFormat(o,{month:`long`}),t=new Intl.DateTimeFormat(o,{weekday:`narrow`}),n=new Intl.DateTimeFormat(o,{weekday:`long`}),r=e=>xp(2021,0,3+e);return{months:Ep.map(t=>e.format(xp(2021,t,1))),weekdays:Dp.map(e=>({narrow:t.format(r(e)),long:n.format(r(e))})),day:new Intl.DateTimeFormat(o,{dateStyle:`full`}),title:new Intl.DateTimeFormat(o,{month:`long`,year:`numeric`})}},[o]),oe=(0,bp.useRef)(null),A=(0,bp.useRef)(!1);(0,bp.useEffect)(()=>{A.current&&(A.current=!1,oe.current?.querySelector(`button[tabindex="0"]`)?.focus())},[O]);let se=e=>{D(e),e.getTime()!==T&&(x||C(e),n?.(new Date(e)))},ce=e=>{let t=b(e);t.getTime()!==O.getTime()&&(A.current=!0,D(t))},le=e=>{if(h?.(e),e.defaultPrevented||!oe.current?.contains(e.target))return;let t=(O.getDay()-a+7)%7,n=e.shiftKey?12:1,r={ArrowLeft:()=>Cp(O,-1),ArrowRight:()=>Cp(O,1),ArrowUp:()=>Cp(O,-7),ArrowDown:()=>Cp(O,7),Home:()=>Cp(O,-t),End:()=>Cp(O,6-t),PageUp:()=>Tp(O,ie,ae-n),PageDown:()=>Tp(O,ie,ae+n)};e.key in r&&(e.preventDefault(),ce(r[e.key]()))},ue=r?r.getFullYear():1,de=i?i.getFullYear():9999,fe=e=>xp(ie,e+1,0).getTime()>=v&&xp(ie,e,1).getTime()<=y,pe=(xp(ie,ae,1).getDay()-a+7)%7,me=wp(ie,ae);return B(fp,{ref:_,role:`group`,sx:m,className:L(`datepicker-root`,p,I),...g,onKeyDown:le,children:[B(pp,{className:`datepicker-header`,children:[z(As,{variant:`classic`,size:`small`,"aria-label":c,clearable:!1,disabled:s,value:String(ae),onChange:e=>D(b(Tp(O,ie,Number(e.target.value)))),children:k.months.map((e,t)=>z(`option`,{value:t,disabled:!fe(t),children:e},t))}),z(Kf,{size:`small`,"aria-label":l,incrementLabel:u,decrementLabel:d,disabled:s,min:ue,max:de,value:ie,onChange:e=>{e!==null&&Number.isInteger(e)&&(e<ue||e>de||D(b(Tp(O,e,ae))))}})]}),z(mp,{className:`datepicker-calendar`,children:B(hp,{ref:oe,role:`grid`,"aria-label":k.title.format(O),"aria-disabled":s||void 0,children:[z(`thead`,{children:z(`tr`,{children:Dp.map(e=>{let t=k.weekdays[(e+a)%7];return z(_p,{scope:`col`,"aria-label":t.long,children:t.narrow},e)})})}),z(`tbody`,{children:Op.map(e=>z(`tr`,{children:Dp.map(t=>{let n=e*7+t-pe+1;if(n<1||n>me)return z(gp,{},t);let r=xp(ie,ae,n),i=r.getTime(),a=i===T;return z(gp,{role:`gridcell`,"aria-selected":a,children:z(vp,{type:`button`,$selected:a,tabIndex:i===O.getTime()?0:-1,"aria-label":k.day.format(r),"aria-current":i===E.getTime()?`date`:void 0,disabled:s||i<v||i>y,onClick:()=>se(r),children:n})},t)})},e))})]})})]})}),kp.displayName=`DatePicker`})),jp=o((()=>{Ap()})),Mp,Np,Pp,Fp,Ip,Lp,Rp=o((()=>{Mp={windows:[],stack:[],nextId:1},Np=(e,{origin:t={x:24,y:24},step:n=24,count:r=8}={})=>{let i=e%Math.max(1,r)*n;return{x:t.x+i,y:t.y+i}},Pp=e=>{for(let t=e.stack.length-1;t>=0;t--){let n=e.stack[t];if(!e.windows.find(e=>e.id===n)?.minimized)return n}return null},Fp=(e,t,n)=>({...e,windows:e.windows.map(e=>e.id===t?{...e,...n}:e)}),Ip=(e,t)=>({...Fp(e,t,{minimized:!1}),stack:[...e.stack.filter(e=>e!==t),t]}),Lp=(e,t)=>{if(t.type===`open`){if(t.id!==void 0&&e.stack.includes(t.id))return Ip(e,t.id);let n=e.nextId;if(t.id===void 0)for(;e.stack.includes(`window-${n}`);)n++;let r=t.id??`window-${n}`,i={id:r,position:t.position??Np(e.nextId-1),minimized:!1,maximized:t.maximized??!1};return t.title!==void 0&&(i.title=t.title),t.data!==void 0&&(i.data=t.data),t.size!==void 0&&(i.size=t.size),{windows:[...e.windows,i],stack:[...e.stack,r],nextId:n+1}}if(!e.stack.includes(t.id))return e;switch(t.type){case`close`:return{...e,windows:e.windows.filter(e=>e.id!==t.id),stack:e.stack.filter(e=>e!==t.id)};case`activate`:return Ip(e,t.id);case`minimize`:return Fp(e,t.id,{minimized:!0});case`setMaximized`:return Fp(e,t.id,{maximized:t.maximized});case`move`:return Fp(e,t.id,{position:t.position});case`resize`:return Fp(e,t.id,{size:t.size});case`update`:return Fp(e,t.id,t.patch)}}})),zp,Bp,Vp,Hp,Up,Wp=o((()=>{zp=l(d()),Rp(),Bp=l(R()),Vp=(0,zp.createContext)(null),Hp=({state:e,defaultState:t,onStateChange:n,cascade:r,baseZIndex:i=100,children:a})=>{let o=e!==void 0,[s,c]=(0,zp.useState)(t??Mp),l=o?e:s,u=(0,zp.useRef)(l);u.current=l;let d=(0,zp.useRef)({onStateChange:n,cascade:r,isControlled:o});d.current={onStateChange:n,cascade:r,isControlled:o};let f=(0,zp.useCallback)(e=>{let t=Lp(u.current,e);t!==u.current&&(u.current=t,d.current.isControlled||c(t),d.current.onStateChange?.(t,e))},[]),p=(0,zp.useMemo)(()=>({state:l,activeId:Pp(l),baseZIndex:i,dispatch:f,open:(e={})=>f({type:`open`,...e,position:e.position??Np(u.current.nextId-1,d.current.cascade)}),close:e=>f({type:`close`,id:e}),activate:e=>f({type:`activate`,id:e}),minimize:e=>f({type:`minimize`,id:e}),setMaximized:(e,t)=>f({type:`setMaximized`,id:e,maximized:t}),move:(e,t)=>f({type:`move`,id:e,position:t}),resize:(e,t)=>f({type:`resize`,id:e,size:t}),update:(e,t)=>f({type:`update`,id:e,patch:t})}),[l,i,f]);return(0,Bp.jsx)(Vp.Provider,{value:p,children:a})},Hp.displayName=`WindowManager`,Up=()=>{let e=(0,zp.useContext)(Vp);if(!e)throw Error(`[retro-react] useWindowManager must be used inside a WindowManager.`);return e}})),Gp,Kp,qp,Jp=o((()=>{Gp=l(d()),Bn(),bl(),Wp(),Kp=l(R()),qp=(0,Gp.forwardRef)(({windowId:e,className:t,style:n,title:r,position:i,size:a,resizable:o=!1,minimizable:s=!0,maximizable:c,onClose:l,onActivate:u,onMinimize:d,onMaximizedChange:f,onPositionChange:p,onSizeChange:m,onFocus:h,...g},_)=>{let v=Up(),y=v.state.windows.find(t=>t.id===e),b=v.activeId===e,x=(0,Gp.useRef)(null),S=(0,Gp.useRef)(null);return(0,Gp.useEffect)(()=>{let e=x.current;b&&e&&!e.contains(document.activeElement)&&((S.current&&e.contains(S.current)?S.current:null)??e.querySelector(`[data-autofocus]`)??e).focus({preventScroll:!0})},[b]),y?(0,Kp.jsx)(yl,{ref:e=>{x.current=e,typeof _==`function`?_(e):_&&(_.current=e)},className:L(`managedwindow-root`,t),title:r??y.title,active:b,onActivate:()=>{u?.(),v.activate(e)},position:i??y.position,onPositionChange:t=>{p?.(t),v.move(e,t)},size:a??y.size,onSizeChange:t=>{m?.(t),v.resize(e,t)},resizable:o,minimizable:s,onMinimize:()=>{d?.(),v.minimize(e)},maximizable:c??o,maximized:y.maximized,onMaximizedChange:t=>{f?.(t),v.setMaximized(e,t),v.activate(e)},onClose:l??(()=>v.close(e)),onFocus:t=>{h?.(t),t.target!==t.currentTarget&&(S.current=t.target),!b&&!t.defaultPrevented&&v.activate(e)},"data-window-id":e,...g,style:{zIndex:v.baseZIndex+v.state.stack.indexOf(e),display:y.minimized?`none`:void 0,...n}}):null}),qp.displayName=`ManagedWindow`})),Yp,Xp,Zp,Qp=o((()=>{Ar(),Yp=l(d()),zn(),Bn(),td(),Wp(),mr(),Xp=V.div`
	display: flex;
	flex: 1;
	align-items: center;
	gap: 3px;
	min-width: 0;
`,Zp=(0,Yp.forwardRef)(({className:e,getLabel:t,getIcon:n,sx:r,...i},a)=>{let{state:o,activeId:s,activate:c,minimize:l}=Up();return z(Xp,{ref:a,role:`group`,"aria-label":`Open windows`,sx:r,className:L(`taskbarwindowlist-root`,e,I),...i,children:o.windows.map(e=>{let r=e.id===s;return z(Z,{active:r,icon:n?.(e),className:`taskbarwindowlist-button`,"data-window-id":e.id,onClick:()=>r?l(e.id):c(e.id),children:t?t(e):e.title??e.id},e.id)})})}),Zp.displayName=`TaskbarWindowList`})),$p=o((()=>{Jp(),Qp(),Wp(),Rp()})),em=o((()=>{$t(),mn(),Rn(),gr(),Ar(),Ir(),Rr(),zi(),Vi(),qi(),Yi(),Zi(),$i(),ea(),fa(),ma(),ga(),va(),Ha(),Wa(),Ka(),Ja(),Xa(),ao(),so(),_o(),yo(),Yo(),Zo(),$o(),ts(),rs(),_s(),ys(),Ms(),Ps(),Is(),nc(),ic(),oc(),cc(),uc(),fc(),mc(),Dc(),kc(),jc(),ul(),fl(),xl(),Cl(),Tl(),Dl(),kl(),jl(),Nl(),Cu(),Tu(),Du(),ku(),nd(),ud(),Sd(),Ad(),Yd(),pf(),Ef(),Mf(),Jf(),ip(),dp(),jp(),$p()})),tm,nm,rm,im,am,om=o((()=>{tm=l(d()),nm=`retro-react-demo:v1:`,rm=e=>{try{let t=localStorage.getItem(nm+e);return t===null?void 0:JSON.parse(t)}catch{return}},im=(e,t)=>{let[n,r]=(0,tm.useState)(()=>rm(e)??t());return(0,tm.useEffect)(()=>{try{localStorage.setItem(nm+e,JSON.stringify(n))}catch{}},[e,n]),[n,r]},am=()=>{Object.keys(localStorage).filter(e=>e.startsWith(nm)).forEach(e=>localStorage.removeItem(e))}})),sm,cm,lm,um,dm,fm,pm,mm,hm,gm,_m,vm,ym,bm,xm,Sm,Cm,wm,Tm,Em,Dm,Om,km,Am,jm=o((()=>{sm=`root`,cm=`C:`,lm=`\\`,um=/[\\/:*?"<>|]/,dm=e=>({nodes:{[sm]:{id:sm,kind:`folder`,name:cm,parentId:null,modified:e}},nextId:1}),fm=(e,t)=>e.nodes[t],pm=(e,t)=>{let n=t===void 0?void 0:e.nodes[t];return n?.kind===`file`?n:void 0},mm=(e,t)=>{let n=t===void 0?void 0:e.nodes[t];return n?.kind===`folder`?n:void 0},hm=(e,t)=>e.kind===t.kind?e.name.localeCompare(t.name,void 0,{sensitivity:`base`}):e.kind===`folder`?-1:1,gm=(e,t)=>Object.values(e.nodes).filter(e=>e.parentId===t).sort(hm),_m=(e,t)=>gm(e,t).flatMap(t=>[t,..._m(e,t.id)]),vm=(e,t)=>{let n=e.nodes[t];return n?n.kind===`file`?n.content.length:gm(e,t).reduce((t,n)=>t+vm(e,n.id),0):0},ym=(e,t)=>{let n=[];for(let r=fm(e,t);r;r=r.parentId===null?void 0:fm(e,r.parentId))n.unshift(r.name);return n.length===1?n[0]+lm:n.join(lm)},bm=(e,t)=>{let n=[];for(let r=e.nodes[t]?.parentId;r;r=e.nodes[r]?.parentId)n.unshift(r);return n},xm=(e,t)=>e.localeCompare(t,void 0,{sensitivity:`base`})===0,Sm=(e,t)=>{let[n,...r]=t.trim().split(/[\\/]/).filter(e=>e!==``);if(n===void 0||!xm(n,cm))return;let i=e.nodes[sm];for(let t of r){let n=i?.id;if(i=Object.values(e.nodes).find(e=>e.parentId===n&&xm(e.name,t)),!i)return}return i},Cm=(e,t,n,r)=>n===``?`You must type a name.`:um.test(n)?`A name cannot contain any of these characters: \\ / : * ? " < > |`:gm(e,t).some(e=>e.id!==r&&xm(e.name,n))?`This folder already contains an item named '${n}'.`:null,wm=(e,t,n)=>{let r=n.lastIndexOf(`.`),i=r>0?n.slice(0,r):n,a=r>0?n.slice(r):``,o=n;for(let n=2;Cm(e,t,o)!==null;n++)o=`${i} (${n})${a}`;return o},Tm=(e,t,n,r,i)=>{if(e.nodes[t]?.kind!==`folder`)return{ok:!1,error:`The folder no longer exists.`};let a=n.trim(),o=Cm(e,t,a);if(o)return{ok:!1,error:o};let s=`n${e.nextId}`;return{ok:!0,id:s,fs:{nodes:{...e.nodes,[s]:i({id:s,name:a,parentId:t,modified:r})},nextId:e.nextId+1}}},Em=(e,t,n,r)=>Tm(e,t,n,r,e=>({...e,kind:`folder`})),Dm=(e,t,n,r,i)=>Tm(e,t,n,i,e=>({...e,kind:`file`,content:r})),Om=(e,t,n,r)=>{let i=e.nodes[t];if(!i||i.parentId===null)return{ok:!1,error:`This item cannot be renamed.`};let a=n.trim(),o=Cm(e,i.parentId,a,t);return o?{ok:!1,error:o}:{ok:!0,id:t,fs:{...e,nodes:{...e.nodes,[t]:{...i,name:a,modified:r}}}}},km=(e,t,n,r)=>{let i=e.nodes[t];return i?.kind===`file`?{...e,nodes:{...e.nodes,[t]:{...i,content:n,modified:r}}}:e},Am=(e,t)=>{let n=e.nodes[t];if(!n||n.parentId===null)return e;let r=new Set([t,..._m(e,t).map(e=>e.id)]);return{...e,nodes:Object.fromEntries(Object.entries(e.nodes).filter(([e])=>!r.has(e)))}}})),Mm,Nm,Pm,Fm,Im=o((()=>{jm(),Mm=`C:\\Documents\\Read me.txt`,Nm=[{name:`Documents`,children:[{name:`Read me.txt`,content:`Welcome.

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

The shortcuts on the desktop and in the Start menu open the package
on npm, the source code on GitHub and the documentation.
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
`}]},{name:`Unsorted`,children:[]}],Pm=(e,t,n,r)=>{let i=`content`in n?Dm(e,t,n.name,n.content,r):Em(e,t,n.name,r);if(!i.ok)throw Error(i.error);return`content`in n?i.fs:n.children.reduce((e,t)=>Pm(e,i.id,t,r),i.fs)},Fm=e=>Nm.reduce((t,n)=>Pm(t,sm,n,e),dm(e))})),Lm,Rm,zm,Bm,Vm,Hm=o((()=>{Lm=l(d()),om(),jm(),Im(),Rm=l(R()),zm=(0,Lm.createContext)(null),Bm=({children:e})=>{let[t,n]=im(`files`,()=>Fm(Date.now())),r=(0,Lm.useMemo)(()=>{let e=e=>(e.ok&&n(e.fs),e);return{fs:t,createFolder:(n,r)=>e(Em(t,n,r,Date.now())),createFile:(n,r,i)=>e(Dm(t,n,r,i,Date.now())),rename:(n,r)=>e(Om(t,n,r,Date.now())),write:(e,t)=>n(n=>km(n,e,t,Date.now())),remove:e=>n(t=>Am(t,e))}},[t,n]);return(0,Rm.jsx)(zm.Provider,{value:r,children:e})},Vm=()=>{let e=(0,Lm.useContext)(zm);if(!e)throw Error(`useFileSystem needs a FileSystemProvider`);return e}})),Um,Wm,Gm,Km,qm,Jm=o((()=>{em(),Um=new Map(Object.entries(Fn).map(([e,t])=>[t,e])),Wm=Object.values(Fn),Gm=Wm[0],Km=()=>Gm,qm=e=>{let t=Um.get(e)??Um.get(Wm[0]);if(!t)return;Gm=Fn[t];let n=Ln(Pn[t]);for(let[e,t]of Object.entries(n))document.documentElement.style.setProperty(e,String(t))}})),Ym,Xm,Zm,Qm,$m,eh=o((()=>{Jm(),Ym={background:`#008080`,iconSpacing:16,colorScheme:Km(),showClock:!0,clockFormat:`12`,showDate:!1,clockOffset:0},Xm=[{name:`Teal`,value:`#008080`},{name:`Navy`,value:`#000080`},{name:`Forest`,value:`#005c2e`},{name:`Plum`,value:`#5c2a55`},{name:`Slate`,value:`#3a4a5c`},{name:`Brick`,value:`#80302a`},{name:`Black`,value:`#000000`}],Zm=(e,t)=>{let n=e.toLocaleTimeString([],{hour:t.clockFormat===`24`?`2-digit`:`numeric`,minute:`2-digit`,hour12:t.clockFormat===`12`});return t.showDate?`${e.toLocaleDateString([],{day:`numeric`,month:`short`})}  ${n}`:n},Qm=(e,t,n)=>{let r=new Date(t+e);return r.setFullYear(n.getFullYear(),n.getMonth(),n.getDate()),r.getTime()-t},$m=(e,t,n,r)=>{let i=new Date(t+e);return i.setHours(n,r),i.getTime()-t}})),th,nh,rh,ih,ah,oh=o((()=>{th=l(d()),Jm(),om(),eh(),nh=l(R()),rh=(0,th.createContext)(null),ih=({children:e})=>{let[t,n]=im(`settings`,()=>Ym);(0,th.useEffect)(()=>{qm(t.colorScheme)},[t.colorScheme]);let r=(0,th.useMemo)(()=>({settings:t,setSettings:n}),[t,n]);return(0,nh.jsx)(rh.Provider,{value:r,children:e})},ah=()=>{let e=(0,th.useContext)(rh);if(!e)throw Error(`useSettings needs a SettingsProvider`);return e}})),$,sh,ch,lh,uh,dh,fh,ph,mh,hh,gh,_h,vh,yh,bh,xh,Sh,Ch,wh,Th,Eh,Dh,Oh=o((()=>{$=l(R()),sh=({size:e=32,children:t})=>(0,$.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 16 16`,shapeRendering:`crispEdges`,"aria-hidden":`true`,children:t}),ch=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M1 1h14v10H1zM2 12h12v3H2z`}),(0,$.jsx)(`path`,{fill:`#c0c0c0`,d:`M2 2h12v8H2zM3 13h10v1H3z`}),(0,$.jsx)(`path`,{fill:`#fff`,d:`M2 2h12v1H2zM2 2h1v8H2z`}),(0,$.jsx)(`path`,{fill:`#000`,d:`M3 3h10v6H3z`}),(0,$.jsx)(`path`,{fill:`#00a8a8`,d:`M4 4h8v4H4z`}),(0,$.jsx)(`path`,{fill:`#fff`,d:`M5 5h3v1H5z`}),(0,$.jsx)(`path`,{fill:`#808080`,d:`M5 11h6v1H5z`}),(0,$.jsx)(`path`,{fill:`#00aa00`,d:`M11 13h1v1h-1z`})]}),lh=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M1 2h6v2H1zM1 3h14v11H1z`}),(0,$.jsx)(`path`,{fill:`#ffe680`,d:`M2 3h4v1H2zM2 4h12v1H2z`}),(0,$.jsx)(`path`,{fill:`#e8b800`,d:`M2 5h12v8H2z`}),(0,$.jsx)(`path`,{fill:`#a07800`,d:`M2 12h12v1H2zM13 5h1v8h-1z`})]}),uh=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M3 1h10v14H3z`}),(0,$.jsx)(`path`,{fill:`#fff`,d:`M4 2h8v12H4z`}),(0,$.jsx)(`path`,{fill:`#000080`,d:`M5 4h6v1H5zM5 6h6v1H5zM5 8h6v1H5z`}),(0,$.jsx)(`path`,{fill:`#808080`,d:`M5 10h4v1H5z`})]}),dh=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M3 1h10v14H3z`}),(0,$.jsx)(`path`,{fill:`#fff`,d:`M4 2h8v12H4z`}),(0,$.jsx)(`path`,{fill:`#00a8a8`,d:`M4 2h8v2H4z`}),(0,$.jsx)(`path`,{fill:`#000`,d:`M5 1h1v2H5zM8 1h1v2H8zM11 1h1v2h-1z`}),(0,$.jsx)(`path`,{fill:`#808080`,d:`M5 6h6v1H5zM5 8h6v1H5zM5 10h6v1H5zM5 12h3v1H5z`})]}),fh=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M2 1h12v14H2z`}),(0,$.jsx)(`path`,{fill:`#c0c0c0`,d:`M3 2h10v12H3z`}),(0,$.jsx)(`path`,{fill:`#fff`,d:`M3 2h10v1H3zM3 2h1v12H3z`}),(0,$.jsx)(`path`,{fill:`#003c00`,d:`M4 3h8v3H4z`}),(0,$.jsx)(`path`,{fill:`#55ff55`,d:`M9 4h2v1H9z`}),(0,$.jsx)(`path`,{fill:`#000080`,d:`M4 7h2v2H4zM7 7h2v2H7zM4 10h2v1H4zM7 10h2v1H7zM4 12h2v1H4zM7 12h2v1H7z`}),(0,$.jsx)(`path`,{fill:`#aa0000`,d:`M10 7h2v2h-2zM10 10h2v3h-2z`})]}),ph=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M1 2h14v12H1z`}),(0,$.jsx)(`path`,{fill:`#c0c0c0`,d:`M2 3h12v10H2z`}),(0,$.jsx)(`path`,{fill:`#808080`,d:`M4 4h1v8H4zM8 4h1v8H8zM12 4h1v8h-1z`}),(0,$.jsx)(`path`,{fill:`#000080`,d:`M3 6h3v2H3z`}),(0,$.jsx)(`path`,{fill:`#aa0000`,d:`M7 9h3v2H7z`}),(0,$.jsx)(`path`,{fill:`#00aa00`,d:`M11 5h3v2h-3z`})]}),mh=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M1 2h14v12H1z`}),(0,$.jsx)(`path`,{fill:`#fff`,d:`M2 5h12v8H2z`}),(0,$.jsx)(`path`,{fill:`#000080`,d:`M2 3h12v2H2z`}),(0,$.jsx)(`path`,{fill:`#c0c0c0`,d:`M12 3h1v1h-1z`}),(0,$.jsx)(`path`,{fill:`#000`,d:`M4 7h1v1H4zM5 8h1v1H5zM4 9h1v1H4zM7 10h4v1H7z`})]}),hh=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M2 1h12v14H2z`}),(0,$.jsx)(`path`,{fill:`#800080`,d:`M3 2h10v11H3z`}),(0,$.jsx)(`path`,{fill:`#fff`,d:`M4 13h9v1H4z`}),(0,$.jsx)(`path`,{fill:`#ffff55`,d:`M6 4h4v1H6zM5 5h2v1H5zM9 5h2v2H9zM8 7h2v1H8zM7 8h2v1H7zM7 10h2v2H7z`})]}),gh=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M1 1h14v10H1zM2 12h12v3H2z`}),(0,$.jsx)(`path`,{fill:`#c0c0c0`,d:`M2 2h12v8H2zM3 13h10v1H3z`}),(0,$.jsx)(`path`,{fill:`#fff`,d:`M2 2h12v1H2zM2 2h1v8H2z`}),(0,$.jsx)(`path`,{fill:`#000`,d:`M3 3h10v6H3z`}),(0,$.jsx)(`path`,{fill:`#808080`,d:`M5 11h6v1H5z`}),(0,$.jsx)(`path`,{fill:`#aa0000`,d:`M11 13h1v1h-1z`})]}),_h=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M1 3h6v2H1zM1 4h14v10H1z`}),(0,$.jsx)(`path`,{fill:`#e8b800`,d:`M2 4h4v1H2zM2 5h12v8H2z`}),(0,$.jsx)(`path`,{fill:`#000`,d:`M7 6h1v1H7zM6 7h3v1H6zM5 8h5v1H5zM7 9h1v2H7zM7 11h4v1H7z`})]}),vh=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M1 4h6v2H1zM1 5h13v10H1z`}),(0,$.jsx)(`path`,{fill:`#ffe680`,d:`M2 5h4v1H2zM2 6h11v1H2z`}),(0,$.jsx)(`path`,{fill:`#e8b800`,d:`M2 7h11v7H2z`}),(0,$.jsx)(`path`,{fill:`#aa0000`,d:`M12 0h1v5h-1zM10 2h5v1h-5z`}),(0,$.jsx)(`path`,{fill:`#fff`,d:`M11 1h1v1h-1zM13 1h1v1h-1zM11 3h1v1h-1zM13 3h1v1h-1z`})]}),yh=({size:e})=>(0,$.jsx)(sh,{size:e,children:(0,$.jsx)(`path`,{fill:`#aa0000`,d:`M3 3h2v1H3zM11 3h2v1h-2zM4 4h2v1H4zM10 4h2v1h-2zM5 5h2v1H5zM9 5h2v1H9zM6 6h4v1H6zM7 7h2v2H7zM6 9h4v1H6zM5 10h2v1H5zM9 10h2v1H9zM4 11h2v1H4zM10 11h2v1h-2zM3 12h2v1H3zM11 12h2v1h-2z`})}),bh=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M1 5h10v6H1z`}),(0,$.jsx)(`path`,{fill:`#fff`,d:`M2 6h8v4H2z`}),(0,$.jsx)(`path`,{fill:`#000080`,d:`M3 7h3v2H3z`}),(0,$.jsx)(`path`,{fill:`#000`,d:`M11 3h4v1h-4zM13 4h1v8h-1zM11 12h4v1h-4z`})]}),xh=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M2 1h12v14H2z`}),(0,$.jsx)(`path`,{fill:`#fff`,d:`M3 2h10v12H3z`}),(0,$.jsx)(`path`,{fill:`#aa0000`,d:`M4 4h2v2H4zM4 7h2v2H4zM4 10h2v2H4z`}),(0,$.jsx)(`path`,{fill:`#808080`,d:`M7 5h5v1H7zM7 8h5v1H7zM7 11h5v1H7z`})]}),Sh=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000080`,d:`M2 2h5v4H2zM9 2h5v4H9zM2 9h5v4H2zM9 9h5v4H9z`}),(0,$.jsx)(`path`,{fill:`#000`,d:`M2 7h5v1H2zM9 7h5v1H9zM2 14h5v1H2zM9 14h5v1H9z`})]}),Ch=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000080`,d:`M2 2h2v2H2zM9 2h2v2H9zM2 6h2v2H2zM9 6h2v2H9zM2 10h2v2H2zM9 10h2v2H9z`}),(0,$.jsx)(`path`,{fill:`#000`,d:`M5 3h3v1H5zM12 3h3v1h-3zM5 7h3v1H5zM12 7h3v1h-3zM5 11h3v1H5zM12 11h3v1h-3z`})]}),wh=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000080`,d:`M1 3h2v2H1zM1 7h2v2H1zM1 11h2v2H1z`}),(0,$.jsx)(`path`,{fill:`#000`,d:`M4 4h4v1H4zM9 4h3v1H9zM13 4h2v1h-2zM4 8h4v1H4zM9 8h3v1H9zM13 8h2v1h-2zM4 12h4v1H4zM9 12h3v1H9zM13 12h2v1h-2z`})]}),Th=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M3 1h10v1H3zM2 2h12v3H2zM1 5h14v10H1z`}),(0,$.jsx)(`path`,{fill:`#e0a860`,d:`M4 2h8v1H4zM3 3h10v2H3z`}),(0,$.jsx)(`path`,{fill:`#c08040`,d:`M2 6h12v8H2z`}),(0,$.jsx)(`path`,{fill:`#804000`,d:`M7 3h2v2H7zM2 6h12v1H2z`}),(0,$.jsx)(`path`,{fill:`#f0e0b0`,d:`M7 6h2v8H7z`}),(0,$.jsx)(`path`,{fill:`#fff`,d:`M3 9h3v3H3z`}),(0,$.jsx)(`path`,{fill:`#000`,d:`M4 10h1v1H4z`})]}),Eh=({size:e})=>(0,$.jsxs)(sh,{size:e,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M1 2h14v12H1z`}),(0,$.jsx)(`path`,{fill:`#fff`,d:`M2 5h12v8H2z`}),(0,$.jsx)(`path`,{fill:`#000080`,d:`M2 3h12v2H2z`}),(0,$.jsx)(`path`,{fill:`#c0c0c0`,d:`M12 3h1v1h-1z`}),(0,$.jsx)(`path`,{fill:`#008000`,d:`M5 7h1v1H5zM4 8h1v1H4zM3 9h1v1H3zM4 10h1v1H4zM5 11h1v1H5zM10 7h1v1h-1zM11 8h1v1h-1zM12 9h1v1h-1zM11 10h1v1h-1zM10 11h1v1h-1z`}),(0,$.jsx)(`path`,{fill:`#000`,d:`M8 7h1v2H8zM7 9h1v3H7z`})]}),Dh=({icon:e,size:t=32})=>(0,$.jsxs)(`span`,{style:{position:`relative`,display:`inline-block`,width:t,height:t},children:[(0,$.jsx)(e,{size:t}),(0,$.jsx)(`span`,{style:{position:`absolute`,left:0,top:0},children:(0,$.jsxs)(sh,{size:t,children:[(0,$.jsx)(`path`,{fill:`#000`,d:`M0 8h8v8H0z`}),(0,$.jsx)(`path`,{fill:`#fff`,d:`M1 9h6v6H1z`}),(0,$.jsx)(`path`,{fill:`#000`,d:`M3 9h4v1H3zM4 10h3v1H4zM3 11h4v1H3zM2 12h3v1H2zM6 12h1v1H6zM1 13h3v1H1zM1 14h2v1H1z`})]})})]})})),kh,Ah,jh=o((()=>{Oh(),kh={files:{name:`Files`,icon:lh,chrome:`app`,width:620,height:400,minimizable:!0},notes:{name:`Notes`,icon:dh,chrome:`app`,width:440,height:340,minimizable:!0},calculator:{name:`Calculator`,icon:fh,chrome:`dialog`,width:232,minimizable:!0},settings:{name:`Settings`,icon:ph,chrome:`dialog`,width:440,minimizable:!1},run:{name:`Run`,icon:mh,chrome:`dialog`,width:340,minimizable:!1}},Ah=[`files`,`notes`,`calculator`]})),Mh,Nh,Ph,Fh=o((()=>{Mh=l(d()),Nh=()=>({width:window.innerWidth,height:window.innerHeight}),Ph=()=>{let[e,t]=(0,Mh.useState)(Nh);return(0,Mh.useEffect)(()=>{let e=()=>t(Nh());return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),e}})),Ih,Lh,Rh=o((()=>{jh(),jm(),Hm(),Ih=({data:e})=>{let{fs:t}=Vm(),{name:n}=kh[e.app];if(e.app===`files`){let r=mm(t,e.target);return`${r?.parentId?r.name:ym(t,sm)} - ${n}`}return e.app===`notes`?`${pm(t,e.target)?.name??`Untitled`} - ${n}`:n},Lh=({win:e})=>Ih(e)})),zh,Bh,Vh,Hh,Uh,Wh,Gh=o((()=>{em(),jh(),Fh(),Rh(),zh=l(R()),Bh=40,Vh={width:240,height:160},Hh={".window-content":{display:`flex`,flexDirection:`column`,padding:0,overflow:`hidden`}},Uh=(e,t,n)=>Math.max(t,Math.min(e,n)),Wh=({win:e,children:t,onClose:n,onKeyDown:r})=>{let i=Ih(e),a=Ph(),{icon:o,chrome:s,width:c,minimizable:l}=kh[e.data.app],u=s===`app`,d=a.height-28,f=Math.min(e.size?.width??c,a.width),p=e.size&&Math.min(e.size.height,d),m={x:Uh(e.position.x,0,a.width-f),y:Uh(e.position.y,0,d-(p??Bh))};return(0,zh.jsx)(qp,{windowId:e.id,title:i,icon:(0,zh.jsx)(o,{size:16}),bounds:`parent`,position:m,resizable:u,minimizable:l,minSize:Vh,size:p===void 0?void 0:{width:f,height:p},onClose:n,closeOnEscape:!u,onKeyDown:r,sx:u?Hh:void 0,style:e.maximized?void 0:{width:f},children:t})}})),Kh,qh,Jh,Yh,Xh,Zh,Qh,$h,eg,tg,ng,rg,ig=o((()=>{Kh={display:`0`,stored:null,operator:null,fresh:!0,error:!1},qh=14,Jh=`Cannot divide by zero`,Yh=`Invalid input`,Xh=e=>String(Number(e.toPrecision(12))),Zh=e=>({...Kh,display:e,error:!0}),Qh=(e,t,n)=>{switch(t){case`+`:return e+n;case`-`:return e-n;case`*`:return e*n;case`/`:return n===0?null:e/n}},$h=(e,t)=>({...e,display:Xh(t),fresh:!0}),eg=e=>/^[0-9]$/.test(e),tg=(e,t)=>{if(t===`clear`)return Kh;if(e.error)return t===`clearEntry`?Kh:e;let n=Number(e.display);if(eg(t))return e.fresh||e.display===`0`?{...e,display:t,fresh:!1}:e.display.replace(/[^0-9]/g,``).length>=qh?e:{...e,display:e.display+t};switch(t){case`.`:return e.fresh?{...e,display:`0.`,fresh:!1}:e.display.includes(`.`)?e:{...e,display:`${e.display}.`};case`backspace`:{if(e.fresh)return e;let t=e.display.slice(0,-1);return{...e,display:t===``||t===`-`?`0`:t}}case`clearEntry`:return{...e,display:`0`,fresh:!0};case`negate`:return n===0?e:{...e,display:Xh(-n)};case`sqrt`:return n<0?Zh(Yh):$h(e,Math.sqrt(n));case`reciprocal`:return n===0?Zh(Jh):$h(e,1/n);case`percent`:return $h(e,(e.stored??0)*n/100);case`=`:{if(e.operator===null||e.stored===null)return{...e,fresh:!0};let t=Qh(e.stored,e.operator,n);return t===null?Zh(Jh):{...Kh,display:Xh(t)}}default:{let r=t;if(e.operator===null||e.stored===null||e.fresh)return{...e,stored:n,operator:r,fresh:!0};let i=Qh(e.stored,e.operator,n);return i===null?Zh(Jh):{...e,display:Xh(i),stored:i,operator:r,fresh:!0}}}},ng={Enter:`=`,Escape:`clear`,Delete:`clearEntry`,Backspace:`backspace`,",":`.`,"%":`percent`},rg=e=>/^[0-9.+\-*/=]$/.test(e)?e:ng[e]??null})),ag,og,sg,cg,lg,ug,dg,fg,pg=o((()=>{ag=l(d()),em(),Gh(),ig(),og=l(R()),sg=[{key:`backspace`,label:`Back`,name:`Backspace`},{key:`clearEntry`,label:`CE`,name:`Clear entry`},{key:`clear`,label:`C`,name:`Clear`}],cg=[{key:`7`,label:`7`},{key:`8`,label:`8`},{key:`9`,label:`9`},{key:`/`,label:`/`,name:`Divide`,kind:`operator`},{key:`sqrt`,label:`sqrt`,name:`Square root`},{key:`4`,label:`4`},{key:`5`,label:`5`},{key:`6`,label:`6`},{key:`*`,label:`*`,name:`Multiply`,kind:`operator`},{key:`percent`,label:`%`,name:`Percent`},{key:`1`,label:`1`},{key:`2`,label:`2`},{key:`3`,label:`3`},{key:`-`,label:`-`,name:`Subtract`,kind:`operator`},{key:`reciprocal`,label:`1/x`,name:`Reciprocal`},{key:`0`,label:`0`},{key:`negate`,label:`+/-`,name:`Change sign`},{key:`.`,label:`.`,name:`Decimal point`},{key:`+`,label:`+`,name:`Add`,kind:`operator`},{key:`=`,label:`=`,name:`Equals`,kind:`operator`}],lg=V.div`
	display: grid;
	gap: 8px;
`,ug=V.div`
	display: grid;
	grid-template-columns: repeat(${({$columns:e})=>e}, 1fr);
	gap: 4px;
`,dg={minWidth:0,width:`100%`,height:28,padding:0},fg=({win:e})=>{let[t,n]=(0,ag.useState)(Kh),r=e=>{if(e.target.tagName===`BUTTON`&&(e.key===`Enter`||e.key===` `)||e.ctrlKey||e.metaKey||e.altKey)return;let t=rg(e.key);t&&(e.preventDefault(),n(e=>tg(e,t)))},i=({key:e,label:t,name:r,kind:i})=>(0,og.jsx)(ua,{"aria-label":r,sx:{...dg,color:i===`operator`?`#aa0000`:`#000080`},onClick:()=>n(t=>tg(t,e)),children:t},e);return(0,og.jsx)(Wh,{win:e,onKeyDown:r,children:(0,og.jsxs)(lg,{children:[(0,og.jsx)(ho,{readOnly:!0,"aria-label":`Display`,"aria-live":`polite`,value:t.display,style:{textAlign:`right`,background:`#fff`}}),(0,og.jsx)(ug,{$columns:3,children:sg.map(i)}),(0,og.jsx)(ug,{$columns:5,children:cg.map(i)})]})})}})),mg,hg,gg,_g=o((()=>{mg=e=>e<1024?`${e} bytes`:`${(e/1024).toFixed(1)} KB`,hg=e=>new Date(e).toLocaleString([],{dateStyle:`short`,timeStyle:`short`}),gg=e=>{if(e.kind===`folder`)return`Folder`;let t=e.name.lastIndexOf(`.`),n=t>0?e.name.slice(t+1).toUpperCase():``;return n===`TXT`?`Text Document`:n===``?`File`:`${n} File`}})),vg,yg,bg,xg,Sg,Cg=o((()=>{vg=l(d()),em(),yg=l(R()),bg=V.div`
	display: flex;
	gap: 16px;
	max-width: 320px;

	svg {
		flex-shrink: 0;
	}

	p {
		margin: 0 0 8px;
	}
`,xg=V.div`
	display: flex;
	justify-content: flex-end;
	margin-top: 8px;
`,Sg=({open:e,onClose:t,name:n,icon:r})=>{let i=(0,vg.useRef)(null);return(0,yg.jsxs)(qo,{initialFocus:i,open:e,onClose:t,title:`About ${n}`,children:[(0,yg.jsxs)(bg,{children:[(0,yg.jsx)(r,{}),(0,yg.jsxs)(`div`,{children:[(0,yg.jsx)(`p`,{children:(0,yg.jsx)(`strong`,{children:n})}),(0,yg.jsx)(`p`,{children:`Part of the retro-react demo. Every control you see is a component from the library.`}),(0,yg.jsx)(`p`,{children:(0,yg.jsx)(`a`,{href:`https://github.com/retro-react/retro-react`,target:`_blank`,rel:`noreferrer`,children:`github.com/retro-react/retro-react`})}),(0,yg.jsx)(`p`,{children:`Not affiliated with any operating system, living or discontinued.`})]})]}),(0,yg.jsx)(xg,{children:(0,yg.jsx)(ua,{ref:i,onClick:t,children:`OK`})})]})}})),wg,Tg,Eg,Dg,Og=o((()=>{em(),jh(),wg={origin:{x:96,y:24},step:26,count:6},Tg=(e,t,n)=>e.windows.find(e=>e.data?.app===t&&(kh[t].chrome===`dialog`||n!==void 0&&e.data.target===n)),Eg=(e,t,n)=>{let r=Tg(e,t,n);if(r)return{type:`activate`,id:r.id};let{width:i,height:a}=kh[t];return{type:`open`,data:{app:t,target:n},position:Np(e.nextId-1,wg),size:a===void 0?void 0:{width:i,height:a}}},Dg=()=>{let e=Up(),{state:t,dispatch:n,update:r}=e;return{...e,openApp:(e,r)=>n(Eg(t,e,r)),retarget:(e,t)=>r(e.id,{data:{...e.data,target:t}})}}})),kg,Ag,jg,Mg,Ng=o((()=>{em(),kg=l(R()),Ag=V.span`
	float: right;
	margin-left: 24px;
`,jg=V.svg`
	position: absolute;
	left: 5px;
	top: 5px;
`,Mg=()=>(0,kg.jsx)(jg,{width:`7`,height:`7`,viewBox:`0 0 7 7`,shapeRendering:`crispEdges`,"aria-label":`Selected`,role:`img`,children:(0,kg.jsx)(`path`,{fill:`currentColor`,d:`M6 0h1v3H6zM5 1h1v3H5zM4 2h1v3H4zM3 3h1v3H3zM2 4h1v3H2zM1 3h1v3H1zM0 2h1v3H0z`})})})),Pg,Fg=o((()=>{Pg=[{view:`icons`,name:`Large Icons`},{view:`list`,name:`List`},{view:`details`,name:`Details`}]})),Ig,Lg,Rg=o((()=>{em(),Ng(),Fg(),Ig=l(R()),Lg=({commands:e,view:t,active:n})=>{let r=e=>n?e:void 0;return(0,Ig.jsxs)(Cf,{children:[(0,Ig.jsxs)(wf,{label:`File`,mnemonic:r(`F`),children:[(0,Ig.jsx)(q,{onClick:e.newFolder,children:`New Folder`}),(0,Ig.jsx)(q,{onClick:e.newDocument,children:`New Text Document`}),(0,Ig.jsx)(_u,{}),(0,Ig.jsxs)(q,{disabled:!e.open,onClick:e.open,children:[`Open`,(0,Ig.jsx)(Ag,{children:`Enter`})]}),(0,Ig.jsxs)(q,{disabled:!e.rename,onClick:e.rename,children:[`Rename`,(0,Ig.jsx)(Ag,{children:`F2`})]}),(0,Ig.jsxs)(q,{disabled:!e.remove,onClick:e.remove,children:[`Delete`,(0,Ig.jsx)(Ag,{children:`Del`})]}),(0,Ig.jsx)(q,{onClick:e.properties,children:`Properties`}),(0,Ig.jsx)(_u,{}),(0,Ig.jsx)(q,{onClick:e.close,children:`Close`})]}),(0,Ig.jsx)(wf,{label:`View`,mnemonic:r(`V`),children:Pg.map(({view:n,name:r})=>(0,Ig.jsxs)(q,{onClick:()=>e.setView(n),children:[n===t&&(0,Ig.jsx)(Mg,{}),r]},n))}),(0,Ig.jsx)(wf,{label:`Go`,mnemonic:r(`G`),children:(0,Ig.jsxs)(q,{disabled:!e.up,onClick:e.up,children:[`Up One Level`,(0,Ig.jsx)(Ag,{children:`Backspace`})]})}),(0,Ig.jsx)(wf,{label:`Help`,mnemonic:r(`H`),children:(0,Ig.jsx)(q,{onClick:e.about,children:`About Files`})})]})}})),zg,Bg,Vg,Hg=o((()=>{em(),Oh(),Fg(),zg=l(R()),Bg={icons:Sh,list:Ch,details:wh},Vg=({commands:e,view:t})=>{let n=(e,t,n)=>(0,zg.jsx)(yd,{"aria-label":e,title:e,disabled:!n,onClick:n,children:(0,zg.jsx)(t,{size:16})});return(0,zg.jsxs)(vd,{"aria-label":`Files`,size:`small`,children:[n(`Up One Level`,_h,e.up),(0,zg.jsx)(bd,{}),n(`New Folder`,vh,e.newFolder),n(`Rename`,bh,e.rename),n(`Delete`,yh,e.remove),n(`Properties`,xh,e.properties),(0,zg.jsx)(bd,{}),Pg.map(({view:n,name:r})=>{let i=Bg[n];return(0,zg.jsx)(yd,{"aria-label":r,title:r,active:n===t,onClick:()=>e.setView(n),children:(0,zg.jsx)(i,{size:16})},n)})]})}})),Ug,Wg,Gg,Kg=o((()=>{em(),jm(),Hm(),Ug=l(R()),Wg={flexShrink:0,width:170,overflow:`auto`,"@container (max-width: 480px)":{display:`none`},".tree-node:not([aria-expanded]) > .tree-node-label":{svg:{visibility:`hidden`},"> span:nth-of-type(2)":{background:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' shape-rendering='crispEdges'%3E%3Cpath d='M1.5 3.5h4l1 1h7v8h-12z' fill='%23ffff80' stroke='%23000'/%3E%3Cpath d='M2.5 11.5v-6h10' fill='none' stroke='%23fff'/%3E%3Cpath d='M3 11.5h9.5v-6' fill='none' stroke='%23808000'/%3E%3C/svg%3E") no-repeat center`}}},Gg=({currentId:e,expanded:t,onSelect:n,onToggle:r})=>{let{fs:i}=Vm(),a=mm(i,sm);if(!a)return null;let o=new Map,s=new Map,c=e=>{let t=e.parentId===null?ym(i,e.id):e.name;for(;o.has(t);)t+=`​`;return o.set(t,e.id),s.set(e.id,t),{label:t,children:gm(i,e.id).filter(e=>e.kind===`folder`).map(c)}},l=[c(a)],u=(e,t)=>{let n=o.get(e);n&&t(n)};return(0,Ug.jsx)(cl,{"aria-label":`Folders`,data:l,selectedNode:s.get(e),expandedNodes:[...t].flatMap(e=>s.get(e)??[]),onNodeSelect:e=>u(e,n),onNodeToggle:(e,t)=>u(e,e=>r(e,t)),sx:Wg})}})),qg,Jg,Yg,Xg,Zg,Qg,$g,e_,t_,n_=o((()=>{qg=l(d()),em(),jm(),Hm(),_g(),Oh(),Jg=l(R()),Yg=V.div`
	display: flex;
	align-items: center;
	gap: 12px;
	padding-bottom: 10px;
	margin-bottom: 10px;
	border-bottom: 1px solid #808080;
	box-shadow: 0 1px 0 #fff;
`,Xg=V.dl`
	display: grid;
	grid-template-columns: 76px 1fr;
	gap: 6px 8px;
	margin: 0;

	dd {
		margin: 0;
		overflow-wrap: anywhere;
	}
`,Zg=V.div`
	display: flex;
	justify-content: flex-end;
	margin-top: 8px;
`,Qg=({facts:e})=>(0,Jg.jsx)(Xg,{children:e.map(([e,t])=>(0,Jg.jsxs)(`div`,{style:{display:`contents`},children:[(0,Jg.jsxs)(`dt`,{children:[e,`:`]}),(0,Jg.jsx)(`dd`,{children:t})]},e))}),$g=(e,t)=>`${e} ${t}${e===1?``:`s`}`,e_=e=>e.split(/\s+/).filter(Boolean).length,t_=({node:e,onClose:t})=>{let{fs:n}=Vm(),r=(0,qg.useRef)(null),i=e.kind===`folder`?lh:uh,a=ym(n,e.id),o=e.parentId===null,s=[[`Type`,gg(e)],[`Location`,e.parentId===null?a:ym(n,e.parentId)],[`Size`,mg(vm(n,e.id))],[`Modified`,hg(e.modified)]],c=e.kind===`folder`?_m(n,e.id):[],l=e.kind===`folder`?[[`Files`,String(c.filter(e=>e.kind===`file`).length)],[`Folders`,String(c.filter(e=>e.kind===`folder`).length)]]:[[`Lines`,String(e.content.split(`
`).length)],[`Words`,String(e_(e.content))],[`Characters`,String(e.content.length)]];return(0,Jg.jsxs)(qo,{initialFocus:r,open:!0,onClose:t,title:`${e.name} Properties`,children:[(0,Jg.jsxs)(Cc,{sx:{width:300,maxWidth:`100%`},children:[(0,Jg.jsx)(wc,{label:`General`,children:`General`}),(0,Jg.jsx)(wc,{label:`Statistics`,children:`Statistics`}),(0,Jg.jsxs)(Tc,{label:`General`,sx:{minHeight:150},children:[(0,Jg.jsxs)(Yg,{children:[(0,Jg.jsx)(i,{}),(0,Jg.jsx)(`strong`,{children:o?a:e.name})]}),(0,Jg.jsx)(Qg,{facts:s})]}),(0,Jg.jsxs)(Tc,{label:`Statistics`,sx:{minHeight:150},children:[(0,Jg.jsx)(`p`,{style:{marginTop:0},children:e.kind===`folder`?`This folder holds ${$g(c.length,`item`)} in all.`:`Counted from the text as it was last saved.`}),(0,Jg.jsx)(Qg,{facts:l})]})]}),(0,Jg.jsx)(Zg,{children:(0,Jg.jsx)(ua,{ref:r,onClick:t,children:`OK`})})]})}})),r_,i_,a_,o_,s_,c_=o((()=>{r_=l(d()),em(),Hm(),i_=l(R()),a_=V.form`
	display: grid;
	gap: 12px;
	width: 280px;
	max-width: 100%;
`,o_=V.div`
	display: flex;
	justify-content: flex-end;
	gap: 6px;
`,s_=({node:e,onClose:t})=>{let{rename:n}=Vm(),[r,i]=(0,r_.useState)(e.name),[a,o]=(0,r_.useState)(null),s=(0,r_.useRef)(null);return(0,i_.jsx)(qo,{initialFocus:s,open:!0,onClose:t,title:`Rename`,children:(0,i_.jsxs)(a_,{onSubmit:i=>{i.preventDefault();let a=n(e.id,r);a.ok?t():o(a.error)},children:[(0,i_.jsx)(ho,{ref:s,label:`New name for '${e.name}':`,value:r,error:a!==null,helperText:a??void 0,onFocus:e=>e.target.select(),onChange:e=>{i(e.target.value),o(null)}}),(0,i_.jsxs)(o_,{children:[(0,i_.jsx)(ua,{type:`submit`,children:`OK`}),(0,i_.jsx)(ua,{type:`button`,onClick:t,children:`Cancel`})]})]})})}})),l_,u_,d_=o((()=>{jm(),_g(),l_=(e,t)=>e.name.localeCompare(t.name,void 0,{sensitivity:`base`}),u_=(e,t,{key:n,direction:r})=>{let i=(t,r)=>{switch(n){case`name`:return l_(t,r);case`size`:return vm(e,t.id)-vm(e,r.id)||l_(t,r);case`type`:return gg(t).localeCompare(gg(r))||l_(t,r);case`modified`:return t.modified-r.modified||l_(t,r)}},a=r===`ascending`?1:-1;return[...t].sort((e,t)=>e.kind===t.kind?a*i(e,t):e.kind===`folder`?-1:1)}})),f_,p_,m_,h_,g_,__,v_=o((()=>{f_=l(d()),em(),jm(),Hm(),_g(),Oh(),Cg(),Gh(),Og(),jh(),Rg(),Hg(),Kg(),n_(),c_(),d_(),p_=l(R()),m_=V.div`
	display: flex;
	flex: 1;
	min-height: 0;
	container-type: inline-size;
`,h_=[{key:`name`,label:`Name`},{key:`size`,label:`Size`,width:70},{key:`type`,label:`Type`,width:100},{key:`modified`,label:`Modified`,width:120}],g_={display:`flex`,flex:1,minWidth:0},__=({win:e})=>{let{fs:t,createFolder:n,createFile:r,remove:i}=Vm(),{activeId:a,openApp:o,close:s,retarget:c}=Dg(),l=mm(t,e.data.target)?.id??`root`,[u,d]=(0,f_.useState)(`details`),[f,p]=(0,f_.useState)({key:`name`,direction:`ascending`}),[m,h]=(0,f_.useState)(null),[g,_]=(0,f_.useState)(null),[v,y]=(0,f_.useState)(()=>new Set([sm,...bm(t,l)])),b=u_(t,gm(t,l),f),x=b.find(e=>e.id===m),S=fm(t,l)?.parentId,C=g&&`id`in g?fm(t,g.id):void 0,w=n=>{c(e,n),h(null),y(e=>new Set([...e,...bm(t,n)]))},T=e=>e.kind===`folder`?w(e.id):o(`notes`,e.id),ee=e=>{e.ok?(h(e.id),_({type:`rename`,id:e.id})):_({type:`error`,text:e.error})},E={up:S?()=>w(S):void 0,newFolder:()=>ee(n(l,wm(t,l,`New Folder`))),newDocument:()=>ee(r(l,wm(t,l,`New Text Document.txt`),``)),open:x&&(()=>T(x)),rename:x&&(()=>_({type:`rename`,id:x.id})),remove:x&&(()=>_({type:`remove`,id:x.id})),properties:()=>_({type:`properties`,id:x?.id??l}),setView:d,close:()=>s(e.id),about:()=>_({type:`about`})},te=e=>{let t={Delete:E.remove,F2:E.rename,Backspace:E.up}[e.key];t&&(e.preventDefault(),t())},D=e=>{let t=e.target.closest(`.listview-item`);if(!t){e.currentTarget.contains(e.target)&&h(null);return}let n=e.currentTarget.querySelectorAll(`.listview-item`);h(b[Array.from(n).indexOf(t)]?.id??null)},O=e=>p(t=>({key:e,direction:t.key===e&&t.direction===`ascending`?`descending`:`ascending`})),ne=()=>_(null),re=u===`icons`?32:16;return(0,p_.jsxs)(Wh,{win:e,children:[(0,p_.jsx)(Lg,{commands:E,view:u,active:a===e.id}),(0,p_.jsx)(Vg,{commands:E,view:u}),(0,p_.jsxs)(m_,{children:[(0,p_.jsx)(Gg,{currentId:l,expanded:v,onSelect:w,onToggle:(e,t)=>y(n=>{let r=new Set(n);return t?r.add(e):r.delete(e),r})}),(0,p_.jsx)(Af,{menuLabel:x?x.name:`Folder`,onContextMenu:D,sx:g_,menu:x?(0,p_.jsxs)(p_.Fragment,{children:[(0,p_.jsx)(q,{onClick:E.open,children:`Open`}),(0,p_.jsx)(_u,{}),(0,p_.jsx)(q,{onClick:E.rename,children:`Rename`}),(0,p_.jsx)(q,{onClick:E.remove,children:`Delete`}),(0,p_.jsx)(_u,{}),(0,p_.jsx)(q,{onClick:E.properties,children:`Properties`})]}):(0,p_.jsxs)(p_.Fragment,{children:[(0,p_.jsx)(q,{onClick:E.newFolder,children:`New Folder`}),(0,p_.jsx)(q,{onClick:E.newDocument,children:`New Text Document`}),(0,p_.jsx)(_u,{}),(0,p_.jsx)(q,{onClick:E.properties,children:`Properties`})]}),children:(0,p_.jsx)(qd,{"data-autofocus":!0,"aria-label":`Contents of ${ym(t,l)}`,view:u,columns:h_,sortKey:f.key,sortDirection:f.direction,onSort:O,items:b.map(e=>({id:e.id,label:e.name,icon:e.kind===`folder`?(0,p_.jsx)(lh,{size:re}):(0,p_.jsx)(uh,{size:re}),values:{size:e.kind===`file`?mg(vm(t,e.id)):``,type:gg(e),modified:hg(e.modified)}})),selectedIds:x?[x.id]:[],onSelectionChange:e=>h(e[0]??null),onOpen:e=>{let n=fm(t,e.id);n&&T(n)},onKeyDown:te,sx:g_})})]}),(0,p_.jsxs)(Dd,{sizeGrip:!0,children:[(0,p_.jsx)(Od,{grow:!0,children:x?x.name:`${b.length} object(s)`}),(0,p_.jsx)(Od,{sx:{width:90},children:mg(vm(t,x?.id??l))})]}),g?.type===`rename`&&C&&(0,p_.jsx)(s_,{node:C,onClose:ne}),g?.type===`properties`&&C&&(0,p_.jsx)(t_,{node:C,onClose:ne}),(0,p_.jsxs)(df,{open:g?.type===`remove`&&C!==void 0,title:`Confirm Delete`,icon:`question`,buttons:`yesNo`,onAction:e=>{e===`yes`&&C&&i(C.id)},onClose:ne,children:[C?.kind===`folder`?`Are you sure you want to delete the folder '${C.name}' and everything in it?`:`Are you sure you want to delete '${C?.name}'?`,` `,`There is no recycle bin.`]}),(0,p_.jsx)(df,{open:g?.type===`error`,title:kh.files.name,icon:`error`,onClose:ne,children:g?.type===`error`&&g.text}),(0,p_.jsx)(Sg,{open:g?.type===`about`,onClose:ne,name:kh.files.name,icon:kh.files.icon})]})}})),y_,b_,x_,S_,C_,w_,T_,E_=o((()=>{y_=l(d()),em(),jm(),Hm(),Oh(),b_=l(R()),x_=V.form`
	display: grid;
	gap: 8px;
	width: 380px;
	max-width: 100%;
`,S_=V.div`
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
`,C_=V.div`
	display: flex;
	justify-content: flex-end;
	gap: 6px;
`,w_=(e,t)=>e.toLowerCase()===t.toLowerCase(),T_=({mode:e,folderId:t=sm,name:n=``,onChoose:r,onClose:i})=>{let{fs:a}=Vm(),[o,s]=(0,y_.useState)(t),[c,l]=(0,y_.useState)(n),[u,d]=(0,y_.useState)([]),[f,p]=(0,y_.useState)(null),m=(0,y_.useRef)(null),h=mm(a,o)??mm(a,`root`);if(!h)return null;let g=gm(a,h.id),_=e===`save`,v=_?`Save`:`Open`,y=e=>{s(e),d([])},b=e=>{let t=g.find(t=>w_(t.name,e));if(t?.kind===`folder`){y(t.id);return}if(t){_?p({type:`replace`,file:t}):r({folderId:h.id,name:t.name,file:t});return}if(!_){p({type:`error`,text:`Cannot find '${e}'.`});return}let n=Cm(a,h.id,e);n?p({type:`error`,text:n}):r({folderId:h.id,name:e})};return(0,b_.jsxs)(qo,{initialFocus:m,open:!0,onClose:i,title:_?`Save As`:`Open`,children:[(0,b_.jsxs)(x_,{onSubmit:e=>{e.preventDefault();let t=c.trim();t!==``&&b(_&&!t.includes(`.`)?`${t}.txt`:t)},children:[(0,b_.jsxs)(S_,{children:[(0,b_.jsxs)(`span`,{children:[_?`Save in`:`Look in`,`: `,ym(a,h.id)]}),(0,b_.jsx)(ua,{type:`button`,size:`small`,disabled:h.parentId===null,onClick:()=>h.parentId&&y(h.parentId),children:`Up`})]}),(0,b_.jsx)(qd,{"aria-label":`Contents of ${h.name}`,view:`list`,sx:{height:150},items:g.map(e=>({id:e.id,label:e.name,icon:e.kind===`folder`?(0,b_.jsx)(lh,{size:16}):(0,b_.jsx)(uh,{size:16})})),selectedIds:u,onSelectionChange:e=>{d(e);let t=g.find(t=>t.id===e[0]);t?.kind===`file`&&l(t.name)},onOpen:e=>{let t=g.find(({id:t})=>t===e.id);t&&b(t.name)}}),(0,b_.jsx)(ho,{ref:m,label:`File name:`,value:c,onChange:e=>l(e.target.value)}),(0,b_.jsxs)(C_,{children:[(0,b_.jsx)(ua,{type:`submit`,children:v}),(0,b_.jsx)(ua,{type:`button`,onClick:i,children:`Cancel`})]})]}),(0,b_.jsx)(df,{open:f?.type===`error`,title:v,icon:`error`,onClose:()=>p(null),children:f?.type===`error`&&f.text}),(0,b_.jsx)(df,{open:f?.type===`replace`,title:`Save As`,icon:`warning`,buttons:`yesNo`,defaultButton:`no`,onAction:e=>{if(e===`yes`&&f?.type===`replace`){let{file:e}=f;r({folderId:h.id,name:e.name,file:e})}},onClose:()=>p(null),children:f?.type===`replace`&&`${f.file.name} already exists. Do you want to replace it?`})]})}})),D_,O_,k_=o((()=>{em(),Ng(),D_=l(R()),O_=({commands:e,wrap:t,active:n})=>{let r=e=>n?e:void 0;return(0,D_.jsxs)(Cf,{children:[(0,D_.jsxs)(wf,{label:`File`,mnemonic:r(`F`),children:[(0,D_.jsx)(q,{onClick:e.newDocument,children:`New`}),(0,D_.jsx)(q,{onClick:e.open,children:`Open...`}),(0,D_.jsxs)(q,{onClick:e.save,children:[`Save`,(0,D_.jsx)(Ag,{children:`Ctrl+S`})]}),(0,D_.jsx)(q,{onClick:e.saveAs,children:`Save As...`}),(0,D_.jsx)(_u,{}),(0,D_.jsx)(q,{onClick:e.exit,children:`Exit`})]}),(0,D_.jsxs)(wf,{label:`Edit`,mnemonic:r(`E`),children:[(0,D_.jsx)(q,{onClick:e.cut,children:`Cut`}),(0,D_.jsx)(q,{onClick:e.copy,children:`Copy`}),(0,D_.jsx)(q,{onClick:e.deleteSelection,children:`Delete`}),(0,D_.jsx)(_u,{}),(0,D_.jsx)(q,{onClick:e.selectAll,children:`Select All`}),(0,D_.jsx)(q,{onClick:e.insertDateTime,children:`Time/Date`}),(0,D_.jsx)(_u,{}),(0,D_.jsxs)(q,{onClick:e.toggleWrap,children:[t&&(0,D_.jsx)(Mg,{}),`Word Wrap`]})]}),(0,D_.jsx)(wf,{label:`Help`,mnemonic:r(`H`),children:(0,D_.jsx)(q,{onClick:e.about,children:`About Notes`})})]})}})),A_,j_,M_,N_,P_=o((()=>{A_=l(d()),em(),jm(),Hm(),Cg(),Gh(),Og(),jh(),E_(),k_(),j_=l(R()),M_={display:`flex`,flex:1,minHeight:0,".textarea-input":{flex:1,minWidth:0}},N_=({win:e})=>{let{fs:t,write:n,createFile:r}=Vm(),{activeId:i,close:a,retarget:o}=Dg(),s=pm(t,e.data.target),[c,l]=(0,A_.useState)(s?.content??``),[u,d]=(0,A_.useState)(!0),[f,p]=(0,A_.useState)(null),m=(0,A_.useRef)(null),h=c!==(s?.content??``),g=s?.name??`Untitled`,_=t=>{p(t===`open`?{type:`open`}:null),t===`close`&&a(e.id),t===`new`&&(o(e),l(``))},v=e=>h?p({type:`confirm`,next:e}):_(e),y=e=>{s?(n(s.id,c),_(e)):p({type:`saveAs`,next:e})},b=({folderId:t,name:i,file:a},s)=>{if(a)n(a.id,c),o(e,a.id);else{let n=r(t,i,c);if(!n.ok){p({type:`error`,text:n.error});return}o(e,n.id)}_(s)},x=({file:t})=>{t&&(o(e,t.id),l(t.content),p(null))},S=e=>{let t=m.current;t&&(t.setRangeText(e,t.selectionStart,t.selectionEnd,`end`),l(t.value))},C=()=>{let e=m.current;if(!e)return;let t=e.value.slice(e.selectionStart,e.selectionEnd);navigator.clipboard?.writeText(t).catch(()=>void 0)},w=e=>()=>{e(),setTimeout(()=>m.current?.focus(),0)},T={newDocument:()=>v(`new`),open:()=>v(`open`),save:()=>y(),saveAs:()=>p({type:`saveAs`}),exit:()=>v(`close`),cut:w(()=>{C(),S(``)}),copy:w(C),deleteSelection:w(()=>S(``)),selectAll:w(()=>m.current?.select()),insertDateTime:w(()=>S(new Date().toLocaleString([],{dateStyle:`short`,timeStyle:`short`}))),toggleWrap:()=>d(e=>!e),about:()=>p({type:`about`})},ee=e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`s`&&(e.preventDefault(),y())},E=()=>p(null);return(0,j_.jsxs)(Wh,{win:e,onClose:()=>v(`close`),onKeyDown:ee,children:[(0,j_.jsx)(O_,{commands:T,wrap:u,active:i===e.id}),(0,j_.jsx)(np,{ref:m,"data-autofocus":!0,"aria-label":`Document text`,resize:`none`,spellCheck:!1,wrap:u?`soft`:`off`,value:c,onChange:e=>l(e.target.value),sx:M_}),(0,j_.jsxs)(Dd,{sizeGrip:!0,children:[(0,j_.jsx)(Od,{grow:!0,children:s?ym(t,s.id):`Not saved yet`}),(0,j_.jsx)(Od,{sx:{width:70},children:h?`Modified`:``}),(0,j_.jsxs)(Od,{sx:{width:100},children:[c.length,` characters`]})]}),(0,j_.jsxs)(df,{open:f?.type===`confirm`,title:kh.notes.name,icon:`warning`,buttons:`yesNoCancel`,onAction:e=>{f?.type===`confirm`&&(e===`yes`&&y(f.next),e===`no`&&_(f.next))},onClose:()=>p(e=>e?.type===`confirm`?null:e),children:[`The text in `,g,` has changed. Do you want to save the changes?`]}),(f?.type===`open`||f?.type===`saveAs`)&&(0,j_.jsx)(T_,{mode:f.type===`open`?`open`:`save`,folderId:s?.parentId??void 0,name:f.type===`saveAs`?g:``,onChoose:e=>f.type===`open`?x(e):b(e,f.next),onClose:E}),(0,j_.jsx)(df,{open:f?.type===`error`,title:kh.notes.name,icon:`error`,onClose:E,children:f?.type===`error`&&f.text}),(0,j_.jsx)(Sg,{open:f?.type===`about`,onClose:E,name:kh.notes.name,icon:kh.notes.icon})]})}})),F_,I_,L_,R_,z_,B_,V_=o((()=>{F_=l(d()),em(),jm(),Hm(),Oh(),Gh(),Og(),jh(),I_=l(R()),L_=V.div`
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
`,R_=V.div`
	display: flex;
	justify-content: flex-end;
	gap: 6px;
	margin-top: 12px;
`,z_=e=>Object.keys(kh).find(t=>t!==`run`&&kh[t].name.toLowerCase()===e),B_=({win:e})=>{let{fs:t}=Vm(),{openApp:n,close:r}=Dg(),[i,a]=(0,F_.useState)(``),[o,s]=(0,F_.useState)(null),c=()=>r(e.id);return(0,I_.jsxs)(Wh,{win:e,children:[(0,I_.jsxs)(`form`,{onSubmit:e=>{e.preventDefault();let r=i.trim();if(r===``)return;let a=z_(r.toLowerCase()),o=Sm(t,r);if(a)n(a);else if(o)n(o.kind===`folder`?`files`:`notes`,o.id);else{s(r);return}c()},children:[(0,I_.jsxs)(L_,{children:[(0,I_.jsx)(mh,{}),(0,I_.jsx)(`p`,{children:`Type the name of a program, folder or document, and the desktop will open it for you.`})]}),(0,I_.jsx)(ho,{"data-autofocus":!0,label:`Open:`,helperText:`For example: calculator, or C:\\Documents`,value:i,onChange:e=>a(e.target.value)}),(0,I_.jsxs)(R_,{children:[(0,I_.jsx)(ua,{type:`submit`,children:`OK`}),(0,I_.jsx)(ua,{type:`button`,onClick:c,children:`Cancel`})]})]}),(0,I_.jsxs)(df,{open:o!==null,title:`Run`,icon:`error`,onClose:()=>s(null),children:[`Cannot find ‘`,o,`’. Check the name and try again.`]})]})}})),H_,U_,W_=o((()=>{em(),Jm(),H_=l(R()),U_=({draft:e,onChange:t})=>(0,H_.jsxs)(lp,{label:`Colour scheme`,children:[(0,H_.jsx)(As,{label:`Scheme:`,clearable:!1,value:e.colorScheme,onChange:e=>t({colorScheme:e.target.value}),children:Wm.map(e=>(0,H_.jsx)(`option`,{value:e,children:e},e))}),(0,H_.jsx)(`p`,{children:`The scheme sets the colours of windows, buttons and title bars. More schemes are listed here as they are installed.`})]})})),G_,K_,q_,J_,Y_,X_,Z_=o((()=>{G_=l(d()),em(),eh(),K_=l(R()),q_=V.div`
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
`,J_=V.div`
	display: grid;
	gap: 8px;
`,Y_=V.p`
	margin: 8px 0 0;
`,X_=({draft:e,onChange:t})=>{let[n]=(0,G_.useState)(()=>Date.now()),r=new Date(n+e.clockOffset),i=(r,i)=>t({clockOffset:$m(e.clockOffset,n,r,i)});return(0,K_.jsxs)(K_.Fragment,{children:[(0,K_.jsxs)(q_,{children:[(0,K_.jsx)(lp,{label:`Date`,children:(0,K_.jsx)(kp,{value:r,onChange:r=>r&&t({clockOffset:Qm(e.clockOffset,n,r)})})}),(0,K_.jsx)(lp,{label:`Time`,children:(0,K_.jsxs)(J_,{children:[(0,K_.jsx)(Kf,{label:`Hour:`,min:0,max:23,value:r.getHours(),onChange:e=>i(e??0,r.getMinutes())}),(0,K_.jsx)(Kf,{label:`Minute:`,min:0,max:59,value:r.getMinutes(),onChange:e=>i(r.getHours(),e??0)}),(0,K_.jsx)(ua,{disabled:e.clockOffset===0,onClick:()=>t({clockOffset:0}),children:`Reset`})]})})]}),(0,K_.jsx)(Y_,{children:`This sets the desktop's clock only. Your computer keeps its own time.`})]})}})),Q_,$_,e1,t1,n1,r1=o((()=>{em(),eh(),Q_=l(R()),$_=V.div`
	display: grid;
	gap: 10px;
`,e1=V.div`
	box-sizing: border-box;
	width: 120px;
	height: 84px;
	margin: 0 auto 10px;
	border: 6px solid #c0c0c0;
	outline: 1px solid #000;
	box-shadow:
		inset 1px 1px 0 #000,
		0 0 0 2px #808080;
`,t1=V.label`
	display: block;
	margin-bottom: 4px;
`,n1=({draft:e,onChange:t})=>(0,Q_.jsxs)($_,{children:[(0,Q_.jsxs)(lp,{label:`Background`,children:[(0,Q_.jsx)(e1,{style:{background:e.background},"aria-hidden":`true`}),(0,Q_.jsx)(As,{label:`Colour:`,clearable:!1,value:e.background,onChange:e=>t({background:e.target.value}),children:Xm.map(({name:e,value:t})=>(0,Q_.jsx)(`option`,{value:t,children:e},t))})]}),(0,Q_.jsxs)(lp,{label:`Icons`,children:[(0,Q_.jsx)(t1,{htmlFor:`icon-spacing`,children:`Spacing:`}),(0,Q_.jsx)(ec,{id:`icon-spacing`,min:4,max:36,step:4,showTicks:!0,showTooltip:!1,marks:{4:`Tight`,36:`Loose`},value:e.iconSpacing,onChange:e=>t({iconSpacing:e})})]})]})})),i1,a1,o1,s1,c1,l1=o((()=>{i1=l(d()),em(),eh(),a1=l(R()),o1=V.div`
	display: grid;
	gap: 8px;
`,s1=V.div`
	padding: 4px 8px;
	text-align: right;
`,c1=({draft:e,onChange:t})=>{let[n]=(0,i1.useState)(()=>Date.now());return(0,a1.jsxs)(o1,{children:[(0,a1.jsx)(lp,{label:`Clock`,children:(0,a1.jsxs)(o1,{children:[(0,a1.jsx)(Ba,{label:`Show the clock`,checked:e.showClock,onChange:e=>t({showClock:e.target.checked})}),(0,a1.jsx)(Ba,{label:`Show the date next to the time`,disabled:!e.showClock,checked:e.showDate,onChange:e=>t({showDate:e.target.checked})})]})}),(0,a1.jsx)(lp,{label:`Time format`,disabled:!e.showClock,children:(0,a1.jsxs)(ms,{name:`clock-format`,"aria-label":`Time format`,value:e.clockFormat,onChange:e=>t({clockFormat:e}),children:[(0,a1.jsx)(hs,{value:`12`,label:`12-hour, with AM and PM`}),(0,a1.jsx)(hs,{value:`24`,label:`24-hour`})]})}),e.showClock&&(0,a1.jsxs)(s1,{children:[`Preview: `,Zm(new Date(n+e.clockOffset),e)]})]})}})),u1,d1,f1,p1,m1,h1=o((()=>{u1=l(d()),em(),oh(),Gh(),Og(),W_(),Z_(),r1(),l1(),d1=l(R()),f1=V.div`
	display: flex;
	justify-content: flex-end;
	gap: 6px;
	margin-top: 8px;
`,p1={minHeight:290},m1=({win:e})=>{let{settings:t,setSettings:n}=ah(),{close:r}=Dg(),[i,a]=(0,u1.useState)(t),o=Object.keys(i).some(e=>i[e]!==t[e]),s=e=>a(t=>({...t,...e})),c=()=>r(e.id);return(0,d1.jsxs)(Wh,{win:e,children:[(0,d1.jsxs)(Cc,{children:[(0,d1.jsx)(wc,{label:`Desktop`,"data-autofocus":!0,children:`Desktop`}),(0,d1.jsx)(wc,{label:`Appearance`,children:`Appearance`}),(0,d1.jsx)(wc,{label:`Taskbar`,children:`Taskbar`}),(0,d1.jsx)(wc,{label:`Date & Time`,children:`Date & Time`}),(0,d1.jsx)(Tc,{label:`Desktop`,sx:p1,children:(0,d1.jsx)(n1,{draft:i,onChange:s})}),(0,d1.jsx)(Tc,{label:`Appearance`,sx:p1,children:(0,d1.jsx)(U_,{draft:i,onChange:s})}),(0,d1.jsx)(Tc,{label:`Taskbar`,sx:p1,children:(0,d1.jsx)(c1,{draft:i,onChange:s})}),(0,d1.jsx)(Tc,{label:`Date & Time`,sx:p1,children:(0,d1.jsx)(X_,{draft:i,onChange:s})})]}),(0,d1.jsxs)(f1,{children:[(0,d1.jsx)(ua,{onClick:()=>{n(i),c()},children:`OK`}),(0,d1.jsx)(ua,{onClick:c,children:`Cancel`}),(0,d1.jsx)(ua,{disabled:!o,onClick:()=>n(i),children:`Apply`})]})]})}})),g1,_1=o((()=>{pg(),v_(),P_(),V_(),h1(),g1={files:__,notes:N_,calculator:fg,settings:m1,run:B_}})),v1,y1,b1=o((()=>{Oh(),v1=[{label:`retro-react on npm`,url:`https://www.npmjs.com/package/retro-react`,icon:Th},{label:`GitHub`,url:`https://github.com/retro-react/retro-react`,icon:Eh},{label:`Documentation`,url:`https://retro-react.github.io/retro-react/`,icon:hh}],y1=e=>{window.open(e.url,`_blank`,`noopener,noreferrer`)}})),x1,S1,C1,w1=o((()=>{x1=l(d()),em(),jh(),Oh(),eh(),oh(),Og(),Rh(),b1(),S1=l(R()),C1=({onShutDown:e})=>{let{openApp:t}=Dg(),{settings:n}=ah(),r=(0,x1.useRef)(null);(0,x1.useEffect)(()=>{let e=e=>{e.ctrlKey&&e.key===`Escape`&&r.current?.querySelector(`button`)?.click()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]);let{settings:i,run:a}=kh;return(0,S1.jsxs)(Yu,{position:`absolute`,"data-testid":`taskbar`,children:[(0,S1.jsxs)(J,{ref:r,banner:`retro-react`,children:[Ah.map(e=>{let{name:n,icon:r}=kh[e];return(0,S1.jsx)(Y,{icon:(0,S1.jsx)(r,{}),onClick:()=>t(e),children:n},e)}),(0,S1.jsx)(X,{}),(0,S1.jsx)(Y,{icon:(0,S1.jsx)(i.icon,{}),onClick:()=>t(`settings`),children:`Settings`}),(0,S1.jsx)(Y,{icon:(0,S1.jsx)(a.icon,{}),onClick:()=>t(`run`),children:`Run...`}),(0,S1.jsx)(X,{}),v1.map(e=>(0,S1.jsx)(Y,{icon:(0,S1.jsx)(e.icon,{}),onClick:()=>y1(e),children:e.label},e.url)),(0,S1.jsx)(X,{}),(0,S1.jsx)(Y,{icon:(0,S1.jsx)(gh,{}),onClick:e,children:`Shut Down...`})]}),(0,S1.jsx)(Zp,{getLabel:e=>(0,S1.jsx)(Lh,{win:e}),getIcon:e=>{let t=e.data&&kh[e.data.app]?.icon;return t&&(0,S1.jsx)(t,{size:16})}}),n.showClock&&(0,S1.jsx)(Qu,{children:(0,S1.jsx)(ed,{format:e=>Zm(new Date(e.getTime()+n.clockOffset),n)})})]})}})),T1,E1,D1,O1=o((()=>{em(),T1=l(R()),E1=V.div`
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
`,D1=({onStart:e})=>(0,T1.jsxs)(E1,{children:[(0,T1.jsx)(`p`,{children:`The desktop has shut down. Your files are where you left them.`}),(0,T1.jsx)(ua,{autoFocus:!0,onClick:e,children:`Switch on`})]})})),k1,A1,j1,M1,N1,P1,F1=o((()=>{k1=l(d()),em(),Oh(),om(),A1=l(R()),j1=V.div`
	display: flex;
	gap: 16px;

	svg {
		flex-shrink: 0;
	}

	p {
		margin: 0 0 8px;
	}
`,M1=V.div`
	display: flex;
	justify-content: flex-end;
	gap: 6px;
	margin-top: 12px;
`,N1=[{value:`shutDown`,label:`Shut down`},{value:`restart`,label:`Restart, keeping files and settings`},{value:`reset`,label:`Reset: erase files and settings, then restart`}],P1=({open:e,onClose:t,onShutDown:n})=>{let[r,i]=(0,k1.useState)(`shutDown`),a=(0,k1.useRef)(null);return(0,A1.jsx)(qo,{initialFocus:a,open:e,onClose:t,title:`Shut Down`,children:(0,A1.jsxs)(`form`,{onSubmit:e=>{e.preventDefault(),t(),r===`shutDown`?n():(r===`reset`&&am(),window.location.reload())},children:[(0,A1.jsxs)(j1,{children:[(0,A1.jsx)(gh,{}),(0,A1.jsxs)(`div`,{children:[(0,A1.jsx)(`p`,{id:`shut-down-question`,children:`What do you want the desktop to do?`}),(0,A1.jsx)(ms,{name:`shut-down`,"aria-labelledby":`shut-down-question`,value:r,onChange:e=>i(e),children:N1.map(({value:e,label:t})=>(0,A1.jsx)(hs,{ref:e===r?a:void 0,value:e,label:t},e))})]})]}),(0,A1.jsxs)(M1,{children:[(0,A1.jsx)(ua,{type:`submit`,children:`OK`}),(0,A1.jsx)(ua,{type:`button`,onClick:t,children:`Cancel`})]})]})})}})),I1,L1,R1,z1,B1,V1,H1,U1=o((()=>{I1=l(d()),em(),jh(),_1(),jm(),Hm(),Im(),Oh(),oh(),Gh(),Og(),Cg(),w1(),b1(),O1(),F1(),L1=l(R()),R1=V.div`
	position: fixed;
	inset: 0;
	overflow: hidden;
`,z1=V.div`
	position: absolute;
	inset: 0 0 ${28}px 0;
`,B1=V.div`
	display: flex;
	flex-direction: column;
	flex-wrap: wrap;
	align-content: flex-start;
	box-sizing: border-box;
	height: 100%;
	padding: 12px 8px;
`,V1=[...Ah,`settings`],H1=()=>{let{state:e,openApp:t}=Dg(),{settings:n}=ah(),{fs:r}=Vm(),[i,a]=(0,I1.useState)(null),[o,s]=(0,I1.useState)(!1);if(o)return(0,L1.jsx)(D1,{onStart:()=>s(!1)});let c=Sm(r,Mm),l=()=>a(null);return(0,L1.jsxs)(R1,{style:{background:n.background},children:[(0,L1.jsxs)(z1,{children:[(0,L1.jsx)(Af,{menuLabel:`Desktop`,sx:{position:`absolute`,inset:0},menu:(0,L1.jsxs)(L1.Fragment,{children:[(0,L1.jsx)(q,{onClick:()=>t(`settings`),children:`Settings`}),(0,L1.jsx)(q,{onClick:()=>t(`run`),children:`Run...`}),(0,L1.jsx)(_u,{}),(0,L1.jsx)(q,{onClick:()=>a(`about`),children:`About this desktop`})]}),children:(0,L1.jsxs)(B1,{style:{gap:n.iconSpacing},children:[V1.map(e=>{let{name:n,icon:r}=kh[e];return(0,L1.jsx)(cd,{icon:(0,L1.jsx)(r,{}),label:n,onOpen:()=>t(e)},e)}),c&&(0,L1.jsx)(cd,{icon:(0,L1.jsx)(uh,{}),label:c.name,onOpen:()=>t(`notes`,c.id)}),v1.map(e=>(0,L1.jsx)(cd,{icon:(0,L1.jsx)(Dh,{icon:e.icon}),label:e.label,title:e.url,onOpen:()=>y1(e)},e.url))]})}),e.windows.map(e=>{if(!e.data||!(e.data.app in g1))return null;let t=g1[e.data.app];return(0,L1.jsx)(t,{win:e},e.id)})]}),(0,L1.jsx)(C1,{onShutDown:()=>a(`shutDown`)}),(0,L1.jsx)(Sg,{open:i===`about`,onClose:l,name:`The desktop`,icon:ch}),(0,L1.jsx)(P1,{open:i===`shutDown`,onClose:l,onShutDown:()=>s(!0)})]})}})),W1,G1=o((()=>{em(),jm(),Im(),Og(),W1=()=>{let e=Sm(Fm(0),Mm),t=Mp;return t=Lp(t,Eg(t,`files`)),t=Lp(t,Eg(t,`notes`,e?.id)),Lp(t,{type:`move`,id:t.stack[t.stack.length-1],position:{x:470,y:150}})}})),K1,q1,J1,Y1=o((()=>{em(),Hm(),oh(),U1(),G1(),om(),K1=l(R()),q1=({children:e})=>{let[t,n]=im(`window-manager`,W1);return(0,K1.jsx)(Hp,{state:t,onStateChange:n,children:e})},J1=()=>(0,K1.jsx)(ih,{children:(0,K1.jsx)(Bm,{children:(0,K1.jsx)(q1,{children:(0,K1.jsx)(H1,{})})})})}));s((()=>{var e=l(d()),t=_();Y1();var n=l(R());(0,t.createRoot)(document.getElementById(`root`)).render((0,n.jsx)(e.StrictMode,{children:(0,n.jsx)(J1,{})}))}))();