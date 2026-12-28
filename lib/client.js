var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-dify-studio", factory: (require) => {
"use strict";var gc=Object.create;var zt=Object.defineProperty;var mc=Object.getOwnPropertyDescriptor;var yc=Object.getOwnPropertyNames;var wc=Object.getPrototypeOf,xc=Object.prototype.hasOwnProperty;var bc=(e,t,n)=>t in e?zt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var tn=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),vc=(e,t)=>{for(var n in t)zt(e,n,{get:t[n],enumerable:!0})},Pr=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of yc(t))!xc.call(e,r)&&r!==n&&zt(e,r,{get:()=>t[r],enumerable:!(o=mc(t,r))||o.enumerable});return e};var to=(e,t,n)=>(n=e!=null?gc(wc(e)):{},Pr(t||!e||!e.__esModule?zt(n,"default",{value:e,enumerable:!0}):n,e)),_c=e=>Pr(zt({},"__esModule",{value:!0}),e);var no=(e,t,n)=>bc(e,typeof t!="symbol"?t+"":t,n);var Is=tn(Ms=>{"use strict";var Dt=require("react");function Lp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Bp=typeof Object.is=="function"?Object.is:Lp,Vp=Dt.useState,Fp=Dt.useEffect,Wp=Dt.useLayoutEffect,Xp=Dt.useDebugValue;function Yp(e,t){var n=t(),o=Vp({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return Wp(function(){r.value=n,r.getSnapshot=t,hr(r)&&i({inst:r})},[e,n,t]),Fp(function(){return hr(r)&&i({inst:r}),e(function(){hr(r)&&i({inst:r})})},[e]),Xp(n),n}function hr(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Bp(e,n)}catch{return!0}}function Zp(e,t){return t()}var qp=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Zp:Yp;Ms.useSyncExternalStore=Dt.useSyncExternalStore!==void 0?Dt.useSyncExternalStore:qp});var As=tn((Ty,Ds)=>{"use strict";Ds.exports=Is()});var Ps=tn(zs=>{"use strict";var Wn=require("react"),Kp=As();function Gp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Up=typeof Object.is=="function"?Object.is:Gp,Qp=Kp.useSyncExternalStore,jp=Wn.useRef,Jp=Wn.useEffect,eh=Wn.useMemo,th=Wn.useDebugValue;zs.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=jp(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=eh(function(){function l(p){if(!c){if(c=!0,d=p,p=o(p),r!==void 0&&s.hasValue){var h=s.value;if(r(h,p))return f=h}return f=p}if(h=f,Up(d,p))return h;var x=o(p);return r!==void 0&&r(h,x)?(d=p,h):(d=p,f=x)}var c=!1,d,f,u=n===void 0?null:n;return[function(){return l(t())},u===null?void 0:function(){return l(u())}]},[t,n,o,r]);var a=Qp(e,i[0],i[1]);return Jp(function(){s.hasValue=!0,s.value=a},[a]),th(a),a}});var Rs=tn((Hy,$s)=>{"use strict";$s.exports=Ps()});var Am={};vc(Am,{PANEL_ID:()=>Sr,StudioIcon:()=>ul,StudioNodeView:()=>ut,StudioPage:()=>dl,apply:()=>Dm,inject:()=>Im,nodeTypes:()=>cl});module.exports=_c(Am);var se=to(require("react"),1);var P=require("react/jsx-runtime"),z=require("react");function fe(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,o;n<e.length;n++)(o=fe(e[n]))!==""&&(t+=(t&&" ")+o);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var Sc={value:()=>{}};function je(){for(var e=0,t=arguments.length,n={},o;e<t;++e){if(!(o=arguments[e]+"")||o in n||/[\s.]/.test(o))throw new Error("illegal type: "+o);n[o]=[]}return new nn(n)}function nn(e){this._=e}function Ec(e,t){return e.trim().split(/^|\s+/).map(function(n){var o="",r=n.indexOf(".");if(r>=0&&(o=n.slice(r+1),n=n.slice(0,r)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:o}})}nn.prototype=je.prototype={constructor:nn,on:function(e,t){var n=this._,o=Ec(e+"",n),r,i=-1,s=o.length;if(arguments.length<2){for(;++i<s;)if((r=(e=o[i]).type)&&(r=Nc(n[r],e.name)))return r;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<s;)if(r=(e=o[i]).type)n[r]=$r(n[r],e.name,t);else if(t==null)for(r in n)n[r]=$r(n[r],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new nn(e)},call:function(e,t){if((r=arguments.length-2)>0)for(var n=new Array(r),o=0,r,i;o<r;++o)n[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(t,n)}};function Nc(e,t){for(var n=0,o=e.length,r;n<o;++n)if((r=e[n]).name===t)return r.value}function $r(e,t,n){for(var o=0,r=e.length;o<r;++o)if(e[o].name===t){e[o]=Sc,e=e.slice(0,o).concat(e.slice(o+1));break}return n!=null&&e.push({name:t,value:n}),e}var oo="http://www.w3.org/1999/xhtml",Rr={svg:"http://www.w3.org/2000/svg",xhtml:oo,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function Pt(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Rr.hasOwnProperty(t)?{space:Rr[t],local:e}:e}function kc(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===oo&&t.documentElement.namespaceURI===oo?t.createElement(e):t.createElementNS(n,e)}}function Cc(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Tr(e){var t=Pt(e);return(t.local?Cc:kc)(t)}function Mc(){}function rn(e){return e==null?Mc:function(){return this.querySelector(e)}}function Ic(e){typeof e!="function"&&(e=rn(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=new Array(s),l,c,d=0;d<s;++d)(l=i[d])&&(c=e.call(l,l.__data__,d,i))&&("__data__"in l&&(c.__data__=l.__data__),a[d]=c);return new we(o,this._parents)}function Dc(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Ac(){return[]}function io(e){return e==null?Ac:function(){return this.querySelectorAll(e)}}function zc(e){return function(){return Dc(e.apply(this,arguments))}}function Pc(e){typeof e=="function"?e=zc(e):e=io(e);for(var t=this._groups,n=t.length,o=[],r=[],i=0;i<n;++i)for(var s=t[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&(o.push(e.call(l,l.__data__,c,s)),r.push(l));return new we(o,r)}function so(e){return function(){return this.matches(e)}}function Or(e){return function(t){return t.matches(e)}}var $c=Array.prototype.find;function Rc(e){return function(){return $c.call(this.children,e)}}function Tc(){return this.firstElementChild}function Oc(e){return this.select(e==null?Tc:Rc(typeof e=="function"?e:Or(e)))}var Hc=Array.prototype.filter;function Lc(){return Array.from(this.children)}function Bc(e){return function(){return Hc.call(this.children,e)}}function Vc(e){return this.selectAll(e==null?Lc:Bc(typeof e=="function"?e:Or(e)))}function Fc(e){typeof e!="function"&&(e=so(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new we(o,this._parents)}function Hr(e){return new Array(e.length)}function Wc(){return new we(this._enter||this._groups.map(Hr),this._parents)}function on(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}on.prototype={constructor:on,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Xc(e){return function(){return e}}function Yc(e,t,n,o,r,i){for(var s=0,a,l=t.length,c=i.length;s<c;++s)(a=t[s])?(a.__data__=i[s],o[s]=a):n[s]=new on(e,i[s]);for(;s<l;++s)(a=t[s])&&(r[s]=a)}function Zc(e,t,n,o,r,i,s){var a,l,c=new Map,d=t.length,f=i.length,u=new Array(d),p;for(a=0;a<d;++a)(l=t[a])&&(u[a]=p=s.call(l,l.__data__,a,t)+"",c.has(p)?r[a]=l:c.set(p,l));for(a=0;a<f;++a)p=s.call(e,i[a],a,i)+"",(l=c.get(p))?(o[a]=l,l.__data__=i[a],c.delete(p)):n[a]=new on(e,i[a]);for(a=0;a<d;++a)(l=t[a])&&c.get(u[a])===l&&(r[a]=l)}function qc(e){return e.__data__}function Kc(e,t){if(!arguments.length)return Array.from(this,qc);var n=t?Zc:Yc,o=this._parents,r=this._groups;typeof e!="function"&&(e=Xc(e));for(var i=r.length,s=new Array(i),a=new Array(i),l=new Array(i),c=0;c<i;++c){var d=o[c],f=r[c],u=f.length,p=Gc(e.call(d,d&&d.__data__,c,o)),h=p.length,x=a[c]=new Array(h),w=s[c]=new Array(h),y=l[c]=new Array(u);n(d,f,x,w,y,p,t);for(var v=0,g=0,b,E;v<h;++v)if(b=x[v]){for(v>=g&&(g=v+1);!(E=w[g])&&++g<h;);b._next=E||null}}return s=new we(s,o),s._enter=a,s._exit=l,s}function Gc(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Uc(){return new we(this._exit||this._groups.map(Hr),this._parents)}function Qc(e,t,n){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),t!=null&&(r=t(r),r&&(r=r.selection())),n==null?i.remove():n(i),o&&r?o.merge(r).order():r}function jc(e){for(var t=e.selection?e.selection():e,n=this._groups,o=t._groups,r=n.length,i=o.length,s=Math.min(r,i),a=new Array(r),l=0;l<s;++l)for(var c=n[l],d=o[l],f=c.length,u=a[l]=new Array(f),p,h=0;h<f;++h)(p=c[h]||d[h])&&(u[h]=p);for(;l<r;++l)a[l]=n[l];return new we(a,this._parents)}function Jc(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var o=e[t],r=o.length-1,i=o[r],s;--r>=0;)(s=o[r])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function ed(e){e||(e=td);function t(f,u){return f&&u?e(f.__data__,u.__data__):!f-!u}for(var n=this._groups,o=n.length,r=new Array(o),i=0;i<o;++i){for(var s=n[i],a=s.length,l=r[i]=new Array(a),c,d=0;d<a;++d)(c=s[d])&&(l[d]=c);l.sort(t)}return new we(r,this._parents).order()}function td(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function nd(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function od(){return Array.from(this)}function rd(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length;r<i;++r){var s=o[r];if(s)return s}return null}function id(){let e=0;for(let t of this)++e;return e}function sd(){return!this.node()}function ad(e){for(var t=this._groups,n=0,o=t.length;n<o;++n)for(var r=t[n],i=0,s=r.length,a;i<s;++i)(a=r[i])&&e.call(a,a.__data__,i,r);return this}function ld(e){return function(){this.removeAttribute(e)}}function cd(e){return function(){this.removeAttributeNS(e.space,e.local)}}function dd(e,t){return function(){this.setAttribute(e,t)}}function ud(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function fd(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function pd(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function hd(e,t){var n=Pt(e);if(arguments.length<2){var o=this.node();return n.local?o.getAttributeNS(n.space,n.local):o.getAttribute(n)}return this.each((t==null?n.local?cd:ld:typeof t=="function"?n.local?pd:fd:n.local?ud:dd)(n,t))}function Lr(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function gd(e){return function(){this.style.removeProperty(e)}}function md(e,t,n){return function(){this.style.setProperty(e,t,n)}}function yd(e,t,n){return function(){var o=t.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,n)}}function wd(e,t,n){return arguments.length>1?this.each((t==null?gd:typeof t=="function"?yd:md)(e,t,n??"")):Je(this.node(),e)}function Je(e,t){return e.style.getPropertyValue(t)||Lr(e).getComputedStyle(e,null).getPropertyValue(t)}function xd(e){return function(){delete this[e]}}function bd(e,t){return function(){this[e]=t}}function vd(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function _d(e,t){return arguments.length>1?this.each((t==null?xd:typeof t=="function"?vd:bd)(e,t)):this.node()[e]}function Br(e){return e.trim().split(/^|\s+/)}function ao(e){return e.classList||new Vr(e)}function Vr(e){this._node=e,this._names=Br(e.getAttribute("class")||"")}Vr.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Fr(e,t){for(var n=ao(e),o=-1,r=t.length;++o<r;)n.add(t[o])}function Wr(e,t){for(var n=ao(e),o=-1,r=t.length;++o<r;)n.remove(t[o])}function Sd(e){return function(){Fr(this,e)}}function Ed(e){return function(){Wr(this,e)}}function Nd(e,t){return function(){(t.apply(this,arguments)?Fr:Wr)(this,e)}}function kd(e,t){var n=Br(e+"");if(arguments.length<2){for(var o=ao(this.node()),r=-1,i=n.length;++r<i;)if(!o.contains(n[r]))return!1;return!0}return this.each((typeof t=="function"?Nd:t?Sd:Ed)(n,t))}function Cd(){this.textContent=""}function Md(e){return function(){this.textContent=e}}function Id(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function Dd(e){return arguments.length?this.each(e==null?Cd:(typeof e=="function"?Id:Md)(e)):this.node().textContent}function Ad(){this.innerHTML=""}function zd(e){return function(){this.innerHTML=e}}function Pd(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function $d(e){return arguments.length?this.each(e==null?Ad:(typeof e=="function"?Pd:zd)(e)):this.node().innerHTML}function Rd(){this.nextSibling&&this.parentNode.appendChild(this)}function Td(){return this.each(Rd)}function Od(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Hd(){return this.each(Od)}function Ld(e){var t=typeof e=="function"?e:Tr(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Bd(){return null}function Vd(e,t){var n=typeof e=="function"?e:Tr(e),o=t==null?Bd:typeof t=="function"?t:rn(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),o.apply(this,arguments)||null)})}function Fd(){var e=this.parentNode;e&&e.removeChild(this)}function Wd(){return this.each(Fd)}function Xd(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Yd(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Zd(e){return this.select(e?Yd:Xd)}function qd(e){return arguments.length?this.property("__data__",e):this.node().__data__}function Kd(e){return function(t){e.call(this,t,this.__data__)}}function Gd(e){return e.trim().split(/^|\s+/).map(function(t){var n="",o=t.indexOf(".");return o>=0&&(n=t.slice(o+1),t=t.slice(0,o)),{type:t,name:n}})}function Ud(e){return function(){var t=this.__on;if(t){for(var n=0,o=-1,r=t.length,i;n<r;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++o]=i;++o?t.length=o:delete this.__on}}}function Qd(e,t,n){return function(){var o=this.__on,r,i=Kd(t);if(o){for(var s=0,a=o.length;s<a;++s)if((r=o[s]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=n),r.value=t;return}}this.addEventListener(e.type,i,n),r={type:e.type,name:e.name,value:t,listener:i,options:n},o?o.push(r):this.__on=[r]}}function jd(e,t,n){var o=Gd(e+""),r,i=o.length,s;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,c=a.length,d;l<c;++l)for(r=0,d=a[l];r<i;++r)if((s=o[r]).type===d.type&&s.name===d.name)return d.value}return}for(a=t?Qd:Ud,r=0;r<i;++r)this.each(a(o[r],t,n));return this}function Xr(e,t,n){var o=Lr(e),r=o.CustomEvent;typeof r=="function"?r=new r(t,n):(r=o.document.createEvent("Event"),n?(r.initEvent(t,n.bubbles,n.cancelable),r.detail=n.detail):r.initEvent(t,!1,!1)),e.dispatchEvent(r)}function Jd(e,t){return function(){return Xr(this,e,t)}}function eu(e,t){return function(){return Xr(this,e,t.apply(this,arguments))}}function tu(e,t){return this.each((typeof t=="function"?eu:Jd)(e,t))}function*nu(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length,s;r<i;++r)(s=o[r])&&(yield s)}var Yr=[null];function we(e,t){this._groups=e,this._parents=t}function et(){return new we([[document.documentElement]],Yr)}function ou(){return this}we.prototype=et.prototype={constructor:we,select:Ic,selectAll:Pc,selectChild:Oc,selectChildren:Vc,filter:Fc,data:Kc,enter:Wc,exit:Uc,join:Qc,merge:jc,selection:ou,order:Jc,sort:ed,call:nd,nodes:od,node:rd,size:id,empty:sd,each:ad,attr:hd,style:wd,property:_d,classed:kd,text:Dd,html:$d,raise:Td,lower:Hd,append:Ld,insert:Vd,remove:Wd,clone:Zd,datum:qd,on:jd,dispatch:tu,[Symbol.iterator]:nu};function he(e){return typeof e=="string"?new we([[document.querySelector(e)]],[document.documentElement]):new we([[e]],Yr)}var ru=0;function iu(){return new ro}function ro(){this._="@"+(++ru).toString(36)}ro.prototype=iu.prototype={constructor:ro,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function su(e){let t;for(;t=e.sourceEvent;)e=t;return e}function me(e,t){if(e=su(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var o=n.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(t.getScreenCTM().inverse()),[o.x,o.y]}if(t.getBoundingClientRect){var r=t.getBoundingClientRect();return[e.clientX-r.left-t.clientLeft,e.clientY-r.top-t.clientTop]}}return[e.pageX,e.pageY]}var au={passive:!1},$t={capture:!0,passive:!1};function lo(e){e.stopImmediatePropagation()}function ft(e){e.preventDefault(),e.stopImmediatePropagation()}function uo(e){var t=e.document.documentElement,n=he(e).on("dragstart.drag",ft,$t);"onselectstart"in t?n.on("selectstart.drag",ft,$t):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function fo(e,t){var n=e.document.documentElement,o=he(e).on("dragstart.drag",null);t&&(o.on("click.drag",ft,$t),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in n?o.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var sn=e=>()=>e;function co(e,{sourceEvent:t,subject:n,target:o,identifier:r,active:i,x:s,y:a,dx:l,dy:c,dispatch:d}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:d}})}co.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function lu(e){return!e.ctrlKey&&!e.button}function cu(){return this.parentNode}function du(e,t){return t??{x:e.x,y:e.y}}function uu(){return navigator.maxTouchPoints||"ontouchstart"in this}function po(){var e=lu,t=cu,n=du,o=uu,r={},i=je("start","drag","end"),s=0,a,l,c,d,f=0;function u(b){b.on("mousedown.drag",p).filter(o).on("touchstart.drag",w).on("touchmove.drag",y,au).on("touchend.drag touchcancel.drag",v).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function p(b,E){if(!(d||!e.call(this,b,E))){var S=g(this,t.call(this,b,E),b,E,"mouse");S&&(he(b.view).on("mousemove.drag",h,$t).on("mouseup.drag",x,$t),uo(b.view),lo(b),c=!1,a=b.clientX,l=b.clientY,S("start",b))}}function h(b){if(ft(b),!c){var E=b.clientX-a,S=b.clientY-l;c=E*E+S*S>f}r.mouse("drag",b)}function x(b){he(b.view).on("mousemove.drag mouseup.drag",null),fo(b.view,c),ft(b),r.mouse("end",b)}function w(b,E){if(e.call(this,b,E)){var S=b.changedTouches,k=t.call(this,b,E),$=S.length,A,V;for(A=0;A<$;++A)(V=g(this,k,b,E,S[A].identifier,S[A]))&&(lo(b),V("start",b,S[A]))}}function y(b){var E=b.changedTouches,S=E.length,k,$;for(k=0;k<S;++k)($=r[E[k].identifier])&&(ft(b),$("drag",b,E[k]))}function v(b){var E=b.changedTouches,S=E.length,k,$;for(d&&clearTimeout(d),d=setTimeout(function(){d=null},500),k=0;k<S;++k)($=r[E[k].identifier])&&(lo(b),$("end",b,E[k]))}function g(b,E,S,k,$,A){var V=i.copy(),T=me(A||S,E),F,H,m;if((m=n.call(b,new co("beforestart",{sourceEvent:S,target:u,identifier:$,active:s,x:T[0],y:T[1],dx:0,dy:0,dispatch:V}),k))!=null)return F=m.x-T[0]||0,H=m.y-T[1]||0,function _(N,M,D){var R=T,B;switch(N){case"start":r[$]=_,B=s++;break;case"end":delete r[$],--s;case"drag":T=me(D||M,E),B=s;break}V.call(N,b,new co(N,{sourceEvent:M,subject:m,target:u,identifier:$,active:B,x:T[0]+F,y:T[1]+H,dx:T[0]-R[0],dy:T[1]-R[1],dispatch:V}),k)}}return u.filter=function(b){return arguments.length?(e=typeof b=="function"?b:sn(!!b),u):e},u.container=function(b){return arguments.length?(t=typeof b=="function"?b:sn(b),u):t},u.subject=function(b){return arguments.length?(n=typeof b=="function"?b:sn(b),u):n},u.touchable=function(b){return arguments.length?(o=typeof b=="function"?b:sn(!!b),u):o},u.on=function(){var b=i.on.apply(i,arguments);return b===i?u:b},u.clickDistance=function(b){return arguments.length?(f=(b=+b)*b,u):Math.sqrt(f)},u}function mt(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function Ot(e,t){var n=Object.create(e.prototype);for(var o in t)n[o]=t[o];return n}function Be(){}var rt=.7,gt=1/rt,pt="\\s*([+-]?\\d+)\\s*",Rt="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Ce="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",fu=/^#([0-9a-f]{3,8})$/,pu=new RegExp(`^rgb\\(${pt},${pt},${pt}\\)$`),hu=new RegExp(`^rgb\\(${Ce},${Ce},${Ce}\\)$`),gu=new RegExp(`^rgba\\(${pt},${pt},${pt},${Rt}\\)$`),mu=new RegExp(`^rgba\\(${Ce},${Ce},${Ce},${Rt}\\)$`),yu=new RegExp(`^hsl\\(${Rt},${Ce},${Ce}\\)$`),wu=new RegExp(`^hsla\\(${Rt},${Ce},${Ce},${Rt}\\)$`),Zr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};mt(Be,$e,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:qr,formatHex:qr,formatHex8:xu,formatHsl:bu,formatRgb:Kr,toString:Kr});function qr(){return this.rgb().formatHex()}function xu(){return this.rgb().formatHex8()}function bu(){return oi(this).formatHsl()}function Kr(){return this.rgb().formatRgb()}function $e(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=fu.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Gr(t):n===3?new pe(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?an(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?an(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=pu.exec(e))?new pe(t[1],t[2],t[3],1):(t=hu.exec(e))?new pe(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=gu.exec(e))?an(t[1],t[2],t[3],t[4]):(t=mu.exec(e))?an(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=yu.exec(e))?jr(t[1],t[2]/100,t[3]/100,1):(t=wu.exec(e))?jr(t[1],t[2]/100,t[3]/100,t[4]):Zr.hasOwnProperty(e)?Gr(Zr[e]):e==="transparent"?new pe(NaN,NaN,NaN,0):null}function Gr(e){return new pe(e>>16&255,e>>8&255,e&255,1)}function an(e,t,n,o){return o<=0&&(e=t=n=NaN),new pe(e,t,n,o)}function xo(e){return e instanceof Be||(e=$e(e)),e?(e=e.rgb(),new pe(e.r,e.g,e.b,e.opacity)):new pe}function Ht(e,t,n,o){return arguments.length===1?xo(e):new pe(e,t,n,o??1)}function pe(e,t,n,o){this.r=+e,this.g=+t,this.b=+n,this.opacity=+o}mt(pe,Ht,Ot(Be,{brighter(e){return e=e==null?gt:Math.pow(gt,e),new pe(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?rt:Math.pow(rt,e),new pe(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new pe(nt(this.r),nt(this.g),nt(this.b),cn(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Ur,formatHex:Ur,formatHex8:vu,formatRgb:Qr,toString:Qr}));function Ur(){return`#${tt(this.r)}${tt(this.g)}${tt(this.b)}`}function vu(){return`#${tt(this.r)}${tt(this.g)}${tt(this.b)}${tt((isNaN(this.opacity)?1:this.opacity)*255)}`}function Qr(){let e=cn(this.opacity);return`${e===1?"rgb(":"rgba("}${nt(this.r)}, ${nt(this.g)}, ${nt(this.b)}${e===1?")":`, ${e})`}`}function cn(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function nt(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function tt(e){return e=nt(e),(e<16?"0":"")+e.toString(16)}function jr(e,t,n,o){return o<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new Ee(e,t,n,o)}function oi(e){if(e instanceof Ee)return new Ee(e.h,e.s,e.l,e.opacity);if(e instanceof Be||(e=$e(e)),!e)return new Ee;if(e instanceof Ee)return e;e=e.rgb();var t=e.r/255,n=e.g/255,o=e.b/255,r=Math.min(t,n,o),i=Math.max(t,n,o),s=NaN,a=i-r,l=(i+r)/2;return a?(t===i?s=(n-o)/a+(n<o)*6:n===i?s=(o-t)/a+2:s=(t-n)/a+4,a/=l<.5?i+r:2-i-r,s*=60):a=l>0&&l<1?0:s,new Ee(s,a,l,e.opacity)}function un(e,t,n,o){return arguments.length===1?oi(e):new Ee(e,t,n,o??1)}function Ee(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}mt(Ee,un,Ot(Be,{brighter(e){return e=e==null?gt:Math.pow(gt,e),new Ee(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?rt:Math.pow(rt,e),new Ee(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,o=n+(n<.5?n:1-n)*t,r=2*n-o;return new pe(ho(e>=240?e-240:e+120,r,o),ho(e,r,o),ho(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new Ee(Jr(this.h),ln(this.s),ln(this.l),cn(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=cn(this.opacity);return`${e===1?"hsl(":"hsla("}${Jr(this.h)}, ${ln(this.s)*100}%, ${ln(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Jr(e){return e=(e||0)%360,e<0?e+360:e}function ln(e){return Math.max(0,Math.min(1,e||0))}function ho(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var ri=Math.PI/180,ii=180/Math.PI,dn=18,si=.96422,ai=1,li=.82521,ci=4/29,ht=6/29,di=3*ht*ht,_u=ht*ht*ht;function ui(e){if(e instanceof Me)return new Me(e.l,e.a,e.b,e.opacity);if(e instanceof Pe)return pi(e);e instanceof pe||(e=xo(e));var t=wo(e.r),n=wo(e.g),o=wo(e.b),r=go((.2225045*t+.7168786*n+.0606169*o)/ai),i,s;return t===n&&n===o?i=s=r:(i=go((.4360747*t+.3850649*n+.1430804*o)/si),s=go((.0139322*t+.0971045*n+.7141733*o)/li)),new Me(116*r-16,500*(i-r),200*(r-s),e.opacity)}function fi(e,t,n,o){return arguments.length===1?ui(e):new Me(e,t,n,o??1)}function Me(e,t,n,o){this.l=+e,this.a=+t,this.b=+n,this.opacity=+o}mt(Me,fi,Ot(Be,{brighter(e){return new Me(this.l+dn*(e??1),this.a,this.b,this.opacity)},darker(e){return new Me(this.l-dn*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=si*mo(t),e=ai*mo(e),n=li*mo(n),new pe(yo(3.1338561*t-1.6168667*e-.4906146*n),yo(-.9787684*t+1.9161415*e+.033454*n),yo(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function go(e){return e>_u?Math.pow(e,1/3):e/di+ci}function mo(e){return e>ht?e*e*e:di*(e-ci)}function yo(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function wo(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Su(e){if(e instanceof Pe)return new Pe(e.h,e.c,e.l,e.opacity);if(e instanceof Me||(e=ui(e)),e.a===0&&e.b===0)return new Pe(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*ii;return new Pe(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function fn(e,t,n,o){return arguments.length===1?Su(e):new Pe(e,t,n,o??1)}function Pe(e,t,n,o){this.h=+e,this.c=+t,this.l=+n,this.opacity=+o}function pi(e){if(isNaN(e.h))return new Me(e.l,0,0,e.opacity);var t=e.h*ri;return new Me(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}mt(Pe,fn,Ot(Be,{brighter(e){return new Pe(this.h,this.c,this.l+dn*(e??1),this.opacity)},darker(e){return new Pe(this.h,this.c,this.l-dn*(e??1),this.opacity)},rgb(){return pi(this).rgb()}}));var hi=-.14861,bo=1.78277,vo=-.29227,pn=-.90649,Tt=1.97294,ei=Tt*pn,ti=Tt*bo,ni=bo*vo-pn*hi;function Eu(e){if(e instanceof ot)return new ot(e.h,e.s,e.l,e.opacity);e instanceof pe||(e=xo(e));var t=e.r/255,n=e.g/255,o=e.b/255,r=(ni*o+ei*t-ti*n)/(ni+ei-ti),i=o-r,s=(Tt*(n-r)-vo*i)/pn,a=Math.sqrt(s*s+i*i)/(Tt*r*(1-r)),l=a?Math.atan2(s,i)*ii-120:NaN;return new ot(l<0?l+360:l,a,r,e.opacity)}function hn(e,t,n,o){return arguments.length===1?Eu(e):new ot(e,t,n,o??1)}function ot(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}mt(ot,hn,Ot(Be,{brighter(e){return e=e==null?gt:Math.pow(gt,e),new ot(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?rt:Math.pow(rt,e),new ot(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*ri,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),o=Math.cos(e),r=Math.sin(e);return new pe(255*(t+n*(hi*o+bo*r)),255*(t+n*(vo*o+pn*r)),255*(t+n*(Tt*o)),this.opacity)}}));function yi(e,t,n,o,r){var i=e*e,s=i*e;return((1-3*e+3*i-s)*t+(4-6*i+3*s)*n+(1+3*e+3*i-3*s)*o+s*r)/6}function Nu(e){var t=e.length-1;return function(n){var o=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),r=e[o],i=e[o+1],s=o>0?e[o-1]:2*r-i,a=o<t-1?e[o+2]:2*i-r;return yi((n-o/t)*t,s,r,i,a)}}function ku(e){var t=e.length;return function(n){var o=Math.floor(((n%=1)<0?++n:n)*t),r=e[(o+t-1)%t],i=e[o%t],s=e[(o+1)%t],a=e[(o+2)%t];return yi((n-o/t)*t,r,i,s,a)}}var mn=e=>()=>e;function wi(e,t){return function(n){return e+n*t}}function Cu(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(o){return Math.pow(e+o*t,n)}}function No(e,t){var n=t-e;return n?wi(e,n>180||n<-180?n-360*Math.round(n/360):n):mn(isNaN(e)?t:e)}function Mu(e){return(e=+e)==1?ye:function(t,n){return n-t?Cu(t,n,e):mn(isNaN(t)?n:t)}}function ye(e,t){var n=t-e;return n?wi(e,n):mn(isNaN(e)?t:e)}var Lt=(function e(t){var n=Mu(t);function o(r,i){var s=n((r=Ht(r)).r,(i=Ht(i)).r),a=n(r.g,i.g),l=n(r.b,i.b),c=ye(r.opacity,i.opacity);return function(d){return r.r=s(d),r.g=a(d),r.b=l(d),r.opacity=c(d),r+""}}return o.gamma=e,o})(1);function xi(e){return function(t){var n=t.length,o=new Array(n),r=new Array(n),i=new Array(n),s,a;for(s=0;s<n;++s)a=Ht(t[s]),o[s]=a.r||0,r[s]=a.g||0,i[s]=a.b||0;return o=e(o),r=e(r),i=e(i),a.opacity=1,function(l){return a.r=o(l),a.g=r(l),a.b=i(l),a+""}}}var Vm=xi(Nu),Fm=xi(ku);function Iu(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,o=t.slice(),r;return function(i){for(r=0;r<n;++r)o[r]=e[r]*(1-i)+t[r]*i;return o}}function Du(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Au(e,t){var n=t?t.length:0,o=e?Math.min(n,e.length):0,r=new Array(o),i=new Array(n),s;for(s=0;s<o;++s)r[s]=yt(e[s],t[s]);for(;s<n;++s)i[s]=t[s];return function(a){for(s=0;s<o;++s)i[s]=r[s](a);return i}}function zu(e,t){var n=new Date;return e=+e,t=+t,function(o){return n.setTime(e*(1-o)+t*o),n}}function Ne(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function Pu(e,t){var n={},o={},r;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(r in t)r in e?n[r]=yt(e[r],t[r]):o[r]=t[r];return function(i){for(r in n)o[r]=n[r](i);return o}}var So=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,_o=new RegExp(So.source,"g");function $u(e){return function(){return e}}function Ru(e){return function(t){return e(t)+""}}function ko(e,t){var n=So.lastIndex=_o.lastIndex=0,o,r,i,s=-1,a=[],l=[];for(e=e+"",t=t+"";(o=So.exec(e))&&(r=_o.exec(t));)(i=r.index)>n&&(i=t.slice(n,i),a[s]?a[s]+=i:a[++s]=i),(o=o[0])===(r=r[0])?a[s]?a[s]+=r:a[++s]=r:(a[++s]=null,l.push({i:s,x:Ne(o,r)})),n=_o.lastIndex;return n<t.length&&(i=t.slice(n),a[s]?a[s]+=i:a[++s]=i),a.length<2?l[0]?Ru(l[0].x):$u(t):(t=l.length,function(c){for(var d=0,f;d<t;++d)a[(f=l[d]).i]=f.x(c);return a.join("")})}function yt(e,t){var n=typeof t,o;return t==null||n==="boolean"?mn(t):(n==="number"?Ne:n==="string"?(o=$e(t))?(t=o,Lt):ko:t instanceof $e?Lt:t instanceof Date?zu:Du(t)?Iu:Array.isArray(t)?Au:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?Pu:Ne)(e,t)}var gi=180/Math.PI,Eo={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function bi(e,t,n,o,r,i){var s,a,l;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(l=e*n+t*o)&&(n-=e*l,o-=t*l),(a=Math.sqrt(n*n+o*o))&&(n/=a,o/=a,l/=a),e*o<t*n&&(e=-e,t=-t,l=-l,s=-s),{translateX:r,translateY:i,rotate:Math.atan2(t,e)*gi,skewX:Math.atan(l)*gi,scaleX:s,scaleY:a}}var gn;function Tu(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?Eo:bi(t.a,t.b,t.c,t.d,t.e,t.f)}function Ou(e){return e==null||(gn||(gn=document.createElementNS("http://www.w3.org/2000/svg","g")),gn.setAttribute("transform",e),!(e=gn.transform.baseVal.consolidate()))?Eo:(e=e.matrix,bi(e.a,e.b,e.c,e.d,e.e,e.f))}function vi(e,t,n,o){function r(c){return c.length?c.pop()+" ":""}function i(c,d,f,u,p,h){if(c!==f||d!==u){var x=p.push("translate(",null,t,null,n);h.push({i:x-4,x:Ne(c,f)},{i:x-2,x:Ne(d,u)})}else(f||u)&&p.push("translate("+f+t+u+n)}function s(c,d,f,u){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),u.push({i:f.push(r(f)+"rotate(",null,o)-2,x:Ne(c,d)})):d&&f.push(r(f)+"rotate("+d+o)}function a(c,d,f,u){c!==d?u.push({i:f.push(r(f)+"skewX(",null,o)-2,x:Ne(c,d)}):d&&f.push(r(f)+"skewX("+d+o)}function l(c,d,f,u,p,h){if(c!==f||d!==u){var x=p.push(r(p)+"scale(",null,",",null,")");h.push({i:x-4,x:Ne(c,f)},{i:x-2,x:Ne(d,u)})}else(f!==1||u!==1)&&p.push(r(p)+"scale("+f+","+u+")")}return function(c,d){var f=[],u=[];return c=e(c),d=e(d),i(c.translateX,c.translateY,d.translateX,d.translateY,f,u),s(c.rotate,d.rotate,f,u),a(c.skewX,d.skewX,f,u),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,f,u),c=d=null,function(p){for(var h=-1,x=u.length,w;++h<x;)f[(w=u[h]).i]=w.x(p);return f.join("")}}}var _i=vi(Tu,"px, ","px)","deg)"),Si=vi(Ou,", ",")",")"),Hu=1e-12;function mi(e){return((e=Math.exp(e))+1/e)/2}function Lu(e){return((e=Math.exp(e))-1/e)/2}function Bu(e){return((e=Math.exp(2*e))-1)/(e+1)}var wt=(function e(t,n,o){function r(i,s){var a=i[0],l=i[1],c=i[2],d=s[0],f=s[1],u=s[2],p=d-a,h=f-l,x=p*p+h*h,w,y;if(x<Hu)y=Math.log(u/c)/t,w=function(k){return[a+k*p,l+k*h,c*Math.exp(t*k*y)]};else{var v=Math.sqrt(x),g=(u*u-c*c+o*x)/(2*c*n*v),b=(u*u-c*c-o*x)/(2*u*n*v),E=Math.log(Math.sqrt(g*g+1)-g),S=Math.log(Math.sqrt(b*b+1)-b);y=(S-E)/t,w=function(k){var $=k*y,A=mi(E),V=c/(n*v)*(A*Bu(t*$+E)-Lu(E));return[a+V*p,l+V*h,c*A/mi(t*$+E)]}}return w.duration=Math.abs(y)*1e3*t/Math.SQRT2,w}return r.rho=function(i){var s=Math.max(.001,+i),a=s*s,l=a*a;return e(s,a,l)},r})(Math.SQRT2,2,4);function Ei(e){return function(t,n){var o=e((t=un(t)).h,(n=un(n)).h),r=ye(t.s,n.s),i=ye(t.l,n.l),s=ye(t.opacity,n.opacity);return function(a){return t.h=o(a),t.s=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var Wm=Ei(No),Xm=Ei(ye);function Ni(e){return function(t,n){var o=e((t=fn(t)).h,(n=fn(n)).h),r=ye(t.c,n.c),i=ye(t.l,n.l),s=ye(t.opacity,n.opacity);return function(a){return t.h=o(a),t.c=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var Ym=Ni(No),Zm=Ni(ye);function ki(e){return(function t(n){n=+n;function o(r,i){var s=e((r=hn(r)).h,(i=hn(i)).h),a=ye(r.s,i.s),l=ye(r.l,i.l),c=ye(r.opacity,i.opacity);return function(d){return r.h=s(d),r.s=a(d),r.l=l(Math.pow(d,n)),r.opacity=c(d),r+""}}return o.gamma=t,o})(1)}var qm=ki(No),Km=ki(ye);var xt=0,Vt=0,Bt=0,Mi=1e3,yn,Ft,wn=0,it=0,bn=0,Wt=typeof performance=="object"&&performance.now?performance:Date,Ii=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function vn(){return it||(Ii(Vu),it=Wt.now()+bn)}function Vu(){it=0}function xn(){this._call=this._time=this._next=null}xn.prototype=Mo.prototype={constructor:xn,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?vn():+n)+(t==null?0:+t),!this._next&&Ft!==this&&(Ft?Ft._next=this:yn=this,Ft=this),this._call=e,this._time=n,Co()},stop:function(){this._call&&(this._call=null,this._time=1/0,Co())}};function Mo(e,t,n){var o=new xn;return o.restart(e,t,n),o}function Fu(){vn(),++xt;for(var e=yn,t;e;)(t=it-e._time)>=0&&e._call.call(void 0,t),e=e._next;--xt}function Ci(){it=(wn=Wt.now())+bn,xt=Vt=0;try{Fu()}finally{xt=0,Xu(),it=0}}function Wu(){var e=Wt.now(),t=e-wn;t>Mi&&(bn-=t,wn=e)}function Xu(){for(var e,t=yn,n,o=1/0;t;)t._call?(o>t._time&&(o=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:yn=n);Ft=e,Co(o)}function Co(e){if(!xt){Vt&&(Vt=clearTimeout(Vt));var t=e-it;t>24?(e<1/0&&(Vt=setTimeout(Ci,Math.ceil(e-Wt.now()-bn)+1)),Bt&&(Bt=clearInterval(Bt))):(Bt||(wn=Wt.now(),Bt=setInterval(Wu,Mi)),xt=1,Ii(Ci))}}function Io(e,t,n){var o=new xn;return t=t==null?0:+t,o.restart(r=>{o.stop(),e(r+t)},t,n),o}function Ai(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Do=3,Qm=(function e(t){t=+t;function n(o){return Math.pow(o,t)}return n.exponent=e,n})(Do),jm=(function e(t){t=+t;function n(o){return 1-Math.pow(1-o,t)}return n.exponent=e,n})(Do),Jm=(function e(t){t=+t;function n(o){return((o*=2)<=1?Math.pow(o,t):2-Math.pow(2-o,t))/2}return n.exponent=e,n})(Do),Yu=Math.PI,ey=Yu/2;function _n(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Di=4/11,ty=6/11,ny=8/11,oy=3/4,ry=9/11,iy=10/11,sy=15/16,ay=21/22,ly=63/64,cy=1/Di/Di;var Ao=1.70158,dy=(function e(t){t=+t;function n(o){return(o=+o)*o*(t*(o-1)+o)}return n.overshoot=e,n})(Ao),uy=(function e(t){t=+t;function n(o){return--o*o*((o+1)*t+o)+1}return n.overshoot=e,n})(Ao),fy=(function e(t){t=+t;function n(o){return((o*=2)<1?o*o*((t+1)*o-t):(o-=2)*o*((t+1)*o+t)+2)/2}return n.overshoot=e,n})(Ao),bt=2*Math.PI,zo=1,Po=.3,py=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=bt);function r(i){return t*_n(- --i)*Math.sin((o-i)/n)}return r.amplitude=function(i){return e(i,n*bt)},r.period=function(i){return e(t,i)},r})(zo,Po),hy=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=bt);function r(i){return 1-t*_n(i=+i)*Math.sin((i+o)/n)}return r.amplitude=function(i){return e(i,n*bt)},r.period=function(i){return e(t,i)},r})(zo,Po),gy=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=bt);function r(i){return((i=i*2-1)<0?t*_n(-i)*Math.sin((o-i)/n):2-t*_n(i)*Math.sin((o+i)/n))/2}return r.amplitude=function(i){return e(i,n*bt)},r.period=function(i){return e(t,i)},r})(zo,Po);var Zu=je("start","end","cancel","interrupt"),qu=[],$i=0,zi=1,$o=2,Sn=3,Pi=4,Ro=5,En=6;function Nn(e,t,n,o,r,i){var s=e.__transition;if(!s)e.__transition={};else if(n in s)return;Ku(e,n,{name:t,index:o,group:r,on:Zu,tween:qu,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:$i})}function To(e,t){var n=ke(e,t);if(n.state>$i)throw new Error("too late; already scheduled");return n}function Ie(e,t){var n=ke(e,t);if(n.state>Sn)throw new Error("too late; already running");return n}function ke(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function Ku(e,t,n){var o=e.__transition,r;o[t]=n,n.timer=Mo(i,0,n.time);function i(c){n.state=zi,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var d,f,u,p;if(n.state!==zi)return l();for(d in o)if(p=o[d],p.name===n.name){if(p.state===Sn)return Io(s);p.state===Pi?(p.state=En,p.timer.stop(),p.on.call("interrupt",e,e.__data__,p.index,p.group),delete o[d]):+d<t&&(p.state=En,p.timer.stop(),p.on.call("cancel",e,e.__data__,p.index,p.group),delete o[d])}if(Io(function(){n.state===Sn&&(n.state=Pi,n.timer.restart(a,n.delay,n.time),a(c))}),n.state=$o,n.on.call("start",e,e.__data__,n.index,n.group),n.state===$o){for(n.state=Sn,r=new Array(u=n.tween.length),d=0,f=-1;d<u;++d)(p=n.tween[d].value.call(e,e.__data__,n.index,n.group))&&(r[++f]=p);r.length=f+1}}function a(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=Ro,1),f=-1,u=r.length;++f<u;)r[f].call(e,d);n.state===Ro&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=En,n.timer.stop(),delete o[t];for(var c in o)return;delete e.__transition}}function Xt(e,t){var n=e.__transition,o,r,i=!0,s;if(n){t=t==null?null:t+"";for(s in n){if((o=n[s]).name!==t){i=!1;continue}r=o.state>$o&&o.state<Ro,o.state=En,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete n[s]}i&&delete e.__transition}}function Gu(e){return this.each(function(){Xt(this,e)})}function Uu(e,t){var n,o;return function(){var r=Ie(this,e),i=r.tween;if(i!==n){o=n=i;for(var s=0,a=o.length;s<a;++s)if(o[s].name===t){o=o.slice(),o.splice(s,1);break}}r.tween=o}}function Qu(e,t,n){var o,r;if(typeof n!="function")throw new Error;return function(){var i=Ie(this,e),s=i.tween;if(s!==o){r=(o=s).slice();for(var a={name:t,value:n},l=0,c=r.length;l<c;++l)if(r[l].name===t){r[l]=a;break}l===c&&r.push(a)}i.tween=r}}function ju(e,t){var n=this._id;if(e+="",arguments.length<2){for(var o=ke(this.node(),n).tween,r=0,i=o.length,s;r<i;++r)if((s=o[r]).name===e)return s.value;return null}return this.each((t==null?Uu:Qu)(n,e,t))}function Oo(e,t,n){var o=e._id;return e.each(function(){var r=Ie(this,o);(r.value||(r.value={}))[t]=n.apply(this,arguments)}),function(r){return ke(r,o).value[t]}}function Ri(e,t){var n;return(typeof t=="number"?Ne:t instanceof $e?Lt:(n=$e(t))?(t=n,Lt):ko)(e,t)}function Ju(e){return function(){this.removeAttribute(e)}}function ef(e){return function(){this.removeAttributeNS(e.space,e.local)}}function tf(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttribute(e);return s===r?null:s===o?i:i=t(o=s,n)}}function nf(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===r?null:s===o?i:i=t(o=s,n)}}function of(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttribute(e):(s=this.getAttribute(e),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function rf(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function sf(e,t){var n=Pt(e),o=n==="transform"?Si:Ri;return this.attrTween(e,typeof t=="function"?(n.local?rf:of)(n,o,Oo(this,"attr."+e,t)):t==null?(n.local?ef:Ju)(n):(n.local?nf:tf)(n,o,t))}function af(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function lf(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function cf(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&lf(e,i)),n}return r._value=t,r}function df(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&af(e,i)),n}return r._value=t,r}function uf(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var o=Pt(e);return this.tween(n,(o.local?cf:df)(o,t))}function ff(e,t){return function(){To(this,e).delay=+t.apply(this,arguments)}}function pf(e,t){return t=+t,function(){To(this,e).delay=t}}function hf(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?ff:pf)(t,e)):ke(this.node(),t).delay}function gf(e,t){return function(){Ie(this,e).duration=+t.apply(this,arguments)}}function mf(e,t){return t=+t,function(){Ie(this,e).duration=t}}function yf(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?gf:mf)(t,e)):ke(this.node(),t).duration}function wf(e,t){if(typeof t!="function")throw new Error;return function(){Ie(this,e).ease=t}}function xf(e){var t=this._id;return arguments.length?this.each(wf(t,e)):ke(this.node(),t).ease}function bf(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Ie(this,e).ease=n}}function vf(e){if(typeof e!="function")throw new Error;return this.each(bf(this._id,e))}function _f(e){typeof e!="function"&&(e=so(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new Te(o,this._parents,this._name,this._id)}function Sf(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,o=t.length,r=n.length,i=Math.min(o,r),s=new Array(o),a=0;a<i;++a)for(var l=t[a],c=n[a],d=l.length,f=s[a]=new Array(d),u,p=0;p<d;++p)(u=l[p]||c[p])&&(f[p]=u);for(;a<o;++a)s[a]=t[a];return new Te(s,this._parents,this._name,this._id)}function Ef(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function Nf(e,t,n){var o,r,i=Ef(t)?To:Ie;return function(){var s=i(this,e),a=s.on;a!==o&&(r=(o=a).copy()).on(t,n),s.on=r}}function kf(e,t){var n=this._id;return arguments.length<2?ke(this.node(),n).on.on(e):this.each(Nf(n,e,t))}function Cf(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function Mf(){return this.on("end.remove",Cf(this._id))}function If(e){var t=this._name,n=this._id;typeof e!="function"&&(e=rn(e));for(var o=this._groups,r=o.length,i=new Array(r),s=0;s<r;++s)for(var a=o[s],l=a.length,c=i[s]=new Array(l),d,f,u=0;u<l;++u)(d=a[u])&&(f=e.call(d,d.__data__,u,a))&&("__data__"in d&&(f.__data__=d.__data__),c[u]=f,Nn(c[u],t,n,u,c,ke(d,n)));return new Te(i,this._parents,t,n)}function Df(e){var t=this._name,n=this._id;typeof e!="function"&&(e=io(e));for(var o=this._groups,r=o.length,i=[],s=[],a=0;a<r;++a)for(var l=o[a],c=l.length,d,f=0;f<c;++f)if(d=l[f]){for(var u=e.call(d,d.__data__,f,l),p,h=ke(d,n),x=0,w=u.length;x<w;++x)(p=u[x])&&Nn(p,t,n,x,u,h);i.push(u),s.push(d)}return new Te(i,s,t,n)}var Af=et.prototype.constructor;function zf(){return new Af(this._groups,this._parents)}function Pf(e,t){var n,o,r;return function(){var i=Je(this,e),s=(this.style.removeProperty(e),Je(this,e));return i===s?null:i===n&&s===o?r:r=t(n=i,o=s)}}function Ti(e){return function(){this.style.removeProperty(e)}}function $f(e,t,n){var o,r=n+"",i;return function(){var s=Je(this,e);return s===r?null:s===o?i:i=t(o=s,n)}}function Rf(e,t,n){var o,r,i;return function(){var s=Je(this,e),a=n(this),l=a+"";return a==null&&(l=a=(this.style.removeProperty(e),Je(this,e))),s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a))}}function Tf(e,t){var n,o,r,i="style."+t,s="end."+i,a;return function(){var l=Ie(this,e),c=l.on,d=l.value[i]==null?a||(a=Ti(t)):void 0;(c!==n||r!==d)&&(o=(n=c).copy()).on(s,r=d),l.on=o}}function Of(e,t,n){var o=(e+="")=="transform"?_i:Ri;return t==null?this.styleTween(e,Pf(e,o)).on("end.style."+e,Ti(e)):typeof t=="function"?this.styleTween(e,Rf(e,o,Oo(this,"style."+e,t))).each(Tf(this._id,e)):this.styleTween(e,$f(e,o,t),n).on("end.style."+e,null)}function Hf(e,t,n){return function(o){this.style.setProperty(e,t.call(this,o),n)}}function Lf(e,t,n){var o,r;function i(){var s=t.apply(this,arguments);return s!==r&&(o=(r=s)&&Hf(e,s,n)),o}return i._value=t,i}function Bf(e,t,n){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(t==null)return this.tween(o,null);if(typeof t!="function")throw new Error;return this.tween(o,Lf(e,t,n??""))}function Vf(e){return function(){this.textContent=e}}function Ff(e){return function(){var t=e(this);this.textContent=t??""}}function Wf(e){return this.tween("text",typeof e=="function"?Ff(Oo(this,"text",e)):Vf(e==null?"":e+""))}function Xf(e){return function(t){this.textContent=e.call(this,t)}}function Yf(e){var t,n;function o(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&Xf(r)),t}return o._value=e,o}function Zf(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Yf(e))}function qf(){for(var e=this._name,t=this._id,n=Oi(),o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)if(l=s[c]){var d=ke(l,t);Nn(l,e,n,c,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new Te(o,this._parents,e,n)}function Kf(){var e,t,n=this,o=n._id,r=n.size();return new Promise(function(i,s){var a={value:s},l={value:function(){--r===0&&i()}};n.each(function(){var c=Ie(this,o),d=c.on;d!==e&&(t=(e=d).copy(),t._.cancel.push(a),t._.interrupt.push(a),t._.end.push(l)),c.on=t}),r===0&&i()})}var Gf=0;function Te(e,t,n,o){this._groups=e,this._parents=t,this._name=n,this._id=o}function Uf(e){return et().transition(e)}function Oi(){return++Gf}var Re=et.prototype;Te.prototype=Uf.prototype={constructor:Te,select:If,selectAll:Df,selectChild:Re.selectChild,selectChildren:Re.selectChildren,filter:_f,merge:Sf,selection:zf,transition:qf,call:Re.call,nodes:Re.nodes,node:Re.node,size:Re.size,empty:Re.empty,each:Re.each,on:kf,attr:sf,attrTween:uf,style:Of,styleTween:Bf,text:Wf,textTween:Zf,remove:Mf,tween:ju,delay:hf,duration:yf,ease:xf,easeVarying:vf,end:Kf,[Symbol.iterator]:Re[Symbol.iterator]};var Qf={time:null,delay:0,duration:250,ease:Ai};function jf(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function Jf(e){var t,n;e instanceof Te?(t=e._id,e=e._name):(t=Oi(),(n=Qf).time=vn(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&Nn(l,e,t,c,s,n||jf(l,t));return new Te(o,this._parents,e,t)}et.prototype.interrupt=Gu;et.prototype.transition=Jf;var kn=e=>()=>e;function ep(e,{sourceEvent:t,target:n,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function Oe(e,t,n){this.k=e,this.x=t,this.y=n}Oe.prototype={constructor:Oe,scale:function(e){return e===1?this:new Oe(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new Oe(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Zt=new Oe(1,0,0);Lo.prototype=Oe.prototype;function Lo(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Zt;return e.__zoom}function Ho(e){e.stopImmediatePropagation()}function Yt(e){e.preventDefault(),e.stopImmediatePropagation()}function tp(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function np(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Hi(){return this.__zoom||Zt}function op(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function rp(){return navigator.maxTouchPoints||"ontouchstart"in this}function ip(e,t,n){var o=e.invertX(t[0][0])-n[0][0],r=e.invertX(t[1][0])-n[1][0],i=e.invertY(t[0][1])-n[0][1],s=e.invertY(t[1][1])-n[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),s>i?(i+s)/2:Math.min(0,i)||Math.max(0,s))}function Bo(){var e=tp,t=np,n=ip,o=op,r=rp,i=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],a=250,l=wt,c=je("start","zoom","end"),d,f,u,p=500,h=150,x=0,w=10;function y(m){m.property("__zoom",Hi).on("wheel.zoom",$,{passive:!1}).on("mousedown.zoom",A).on("dblclick.zoom",V).filter(r).on("touchstart.zoom",T).on("touchmove.zoom",F).on("touchend.zoom touchcancel.zoom",H).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}y.transform=function(m,_,N,M){var D=m.selection?m.selection():m;D.property("__zoom",Hi),m!==D?E(m,_,N,M):D.interrupt().each(function(){S(this,arguments).event(M).start().zoom(null,typeof _=="function"?_.apply(this,arguments):_).end()})},y.scaleBy=function(m,_,N,M){y.scaleTo(m,function(){var D=this.__zoom.k,R=typeof _=="function"?_.apply(this,arguments):_;return D*R},N,M)},y.scaleTo=function(m,_,N,M){y.transform(m,function(){var D=t.apply(this,arguments),R=this.__zoom,B=N==null?b(D):typeof N=="function"?N.apply(this,arguments):N,L=R.invert(B),W=typeof _=="function"?_.apply(this,arguments):_;return n(g(v(R,W),B,L),D,s)},N,M)},y.translateBy=function(m,_,N,M){y.transform(m,function(){return n(this.__zoom.translate(typeof _=="function"?_.apply(this,arguments):_,typeof N=="function"?N.apply(this,arguments):N),t.apply(this,arguments),s)},null,M)},y.translateTo=function(m,_,N,M,D){y.transform(m,function(){var R=t.apply(this,arguments),B=this.__zoom,L=M==null?b(R):typeof M=="function"?M.apply(this,arguments):M;return n(Zt.translate(L[0],L[1]).scale(B.k).translate(typeof _=="function"?-_.apply(this,arguments):-_,typeof N=="function"?-N.apply(this,arguments):-N),R,s)},M,D)};function v(m,_){return _=Math.max(i[0],Math.min(i[1],_)),_===m.k?m:new Oe(_,m.x,m.y)}function g(m,_,N){var M=_[0]-N[0]*m.k,D=_[1]-N[1]*m.k;return M===m.x&&D===m.y?m:new Oe(m.k,M,D)}function b(m){return[(+m[0][0]+ +m[1][0])/2,(+m[0][1]+ +m[1][1])/2]}function E(m,_,N,M){m.on("start.zoom",function(){S(this,arguments).event(M).start()}).on("interrupt.zoom end.zoom",function(){S(this,arguments).event(M).end()}).tween("zoom",function(){var D=this,R=arguments,B=S(D,R).event(M),L=t.apply(D,R),W=N==null?b(L):typeof N=="function"?N.apply(D,R):N,J=Math.max(L[1][0]-L[0][0],L[1][1]-L[0][1]),Z=D.__zoom,Y=typeof _=="function"?_.apply(D,R):_,te=l(Z.invert(W).concat(J/Z.k),Y.invert(W).concat(J/Y.k));return function(G){if(G===1)G=Y;else{var O=te(G),q=J/O[2];G=new Oe(q,W[0]-O[0]*q,W[1]-O[1]*q)}B.zoom(null,G)}})}function S(m,_,N){return!N&&m.__zooming||new k(m,_)}function k(m,_){this.that=m,this.args=_,this.active=0,this.sourceEvent=null,this.extent=t.apply(m,_),this.taps=0}k.prototype={event:function(m){return m&&(this.sourceEvent=m),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(m,_){return this.mouse&&m!=="mouse"&&(this.mouse[1]=_.invert(this.mouse[0])),this.touch0&&m!=="touch"&&(this.touch0[1]=_.invert(this.touch0[0])),this.touch1&&m!=="touch"&&(this.touch1[1]=_.invert(this.touch1[0])),this.that.__zoom=_,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(m){var _=he(this.that).datum();c.call(m,this.that,new ep(m,{sourceEvent:this.sourceEvent,target:y,transform:this.that.__zoom,dispatch:c}),_)}};function $(m,..._){if(!e.apply(this,arguments))return;var N=S(this,_).event(m),M=this.__zoom,D=Math.max(i[0],Math.min(i[1],M.k*Math.pow(2,o.apply(this,arguments)))),R=me(m);if(N.wheel)(N.mouse[0][0]!==R[0]||N.mouse[0][1]!==R[1])&&(N.mouse[1]=M.invert(N.mouse[0]=R)),clearTimeout(N.wheel);else{if(M.k===D)return;N.mouse=[R,M.invert(R)],Xt(this),N.start()}Yt(m),N.wheel=setTimeout(B,h),N.zoom("mouse",n(g(v(M,D),N.mouse[0],N.mouse[1]),N.extent,s));function B(){N.wheel=null,N.end()}}function A(m,..._){if(u||!e.apply(this,arguments))return;var N=m.currentTarget,M=S(this,_,!0).event(m),D=he(m.view).on("mousemove.zoom",W,!0).on("mouseup.zoom",J,!0),R=me(m,N),B=m.clientX,L=m.clientY;uo(m.view),Ho(m),M.mouse=[R,this.__zoom.invert(R)],Xt(this),M.start();function W(Z){if(Yt(Z),!M.moved){var Y=Z.clientX-B,te=Z.clientY-L;M.moved=Y*Y+te*te>x}M.event(Z).zoom("mouse",n(g(M.that.__zoom,M.mouse[0]=me(Z,N),M.mouse[1]),M.extent,s))}function J(Z){D.on("mousemove.zoom mouseup.zoom",null),fo(Z.view,M.moved),Yt(Z),M.event(Z).end()}}function V(m,..._){if(e.apply(this,arguments)){var N=this.__zoom,M=me(m.changedTouches?m.changedTouches[0]:m,this),D=N.invert(M),R=N.k*(m.shiftKey?.5:2),B=n(g(v(N,R),M,D),t.apply(this,_),s);Yt(m),a>0?he(this).transition().duration(a).call(E,B,M,m):he(this).call(y.transform,B,M,m)}}function T(m,..._){if(e.apply(this,arguments)){var N=m.touches,M=N.length,D=S(this,_,m.changedTouches.length===M).event(m),R,B,L,W;for(Ho(m),B=0;B<M;++B)L=N[B],W=me(L,this),W=[W,this.__zoom.invert(W),L.identifier],D.touch0?!D.touch1&&D.touch0[2]!==W[2]&&(D.touch1=W,D.taps=0):(D.touch0=W,R=!0,D.taps=1+!!d);d&&(d=clearTimeout(d)),R&&(D.taps<2&&(f=W[0],d=setTimeout(function(){d=null},p)),Xt(this),D.start())}}function F(m,..._){if(this.__zooming){var N=S(this,_).event(m),M=m.changedTouches,D=M.length,R,B,L,W;for(Yt(m),R=0;R<D;++R)B=M[R],L=me(B,this),N.touch0&&N.touch0[2]===B.identifier?N.touch0[0]=L:N.touch1&&N.touch1[2]===B.identifier&&(N.touch1[0]=L);if(B=N.that.__zoom,N.touch1){var J=N.touch0[0],Z=N.touch0[1],Y=N.touch1[0],te=N.touch1[1],G=(G=Y[0]-J[0])*G+(G=Y[1]-J[1])*G,O=(O=te[0]-Z[0])*O+(O=te[1]-Z[1])*O;B=v(B,Math.sqrt(G/O)),L=[(J[0]+Y[0])/2,(J[1]+Y[1])/2],W=[(Z[0]+te[0])/2,(Z[1]+te[1])/2]}else if(N.touch0)L=N.touch0[0],W=N.touch0[1];else return;N.zoom("touch",n(g(B,L,W),N.extent,s))}}function H(m,..._){if(this.__zooming){var N=S(this,_).event(m),M=m.changedTouches,D=M.length,R,B;for(Ho(m),u&&clearTimeout(u),u=setTimeout(function(){u=null},p),R=0;R<D;++R)B=M[R],N.touch0&&N.touch0[2]===B.identifier?delete N.touch0:N.touch1&&N.touch1[2]===B.identifier&&delete N.touch1;if(N.touch1&&!N.touch0&&(N.touch0=N.touch1,delete N.touch1),N.touch0)N.touch0[1]=this.__zoom.invert(N.touch0[0]);else if(N.end(),N.taps===2&&(B=me(B,this),Math.hypot(f[0]-B[0],f[1]-B[1])<w)){var L=he(this).on("dblclick.zoom");L&&L.apply(this,arguments)}}}return y.wheelDelta=function(m){return arguments.length?(o=typeof m=="function"?m:kn(+m),y):o},y.filter=function(m){return arguments.length?(e=typeof m=="function"?m:kn(!!m),y):e},y.touchable=function(m){return arguments.length?(r=typeof m=="function"?m:kn(!!m),y):r},y.extent=function(m){return arguments.length?(t=typeof m=="function"?m:kn([[+m[0][0],+m[0][1]],[+m[1][0],+m[1][1]]]),y):t},y.scaleExtent=function(m){return arguments.length?(i[0]=+m[0],i[1]=+m[1],y):[i[0],i[1]]},y.translateExtent=function(m){return arguments.length?(s[0][0]=+m[0][0],s[1][0]=+m[1][0],s[0][1]=+m[0][1],s[1][1]=+m[1][1],y):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},y.constrain=function(m){return arguments.length?(n=m,y):n},y.duration=function(m){return arguments.length?(a=+m,y):a},y.interpolate=function(m){return arguments.length?(l=m,y):l},y.on=function(){var m=c.on.apply(c,arguments);return m===c?y:m},y.clickDistance=function(m){return arguments.length?(x=(m=+m)*m,y):Math.sqrt(x)},y.tapDistance=function(m){return arguments.length?(w=+m,y):w},y}var xe={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:o}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},Et=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Yo=["Enter"," ","Escape"],Zo={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},Xe;(function(e){e.Strict="strict",e.Loose="loose"})(Xe||(Xe={}));var He;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(He||(He={}));var st;(function(e){e.Partial="partial",e.Full="full"})(st||(st={}));var qo={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},De;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(De||(De={}));var _t;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(_t||(_t={}));var K;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(K||(K={}));var Li={[K.Left]:K.Right,[K.Right]:K.Left,[K.Top]:K.Bottom,[K.Bottom]:K.Top},Ko=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,ji=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),Go=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var Kt=(e,t=[0,0])=>{let{width:n,height:o}=_e(e),r=e.origin??t,i=n*r[0],s=o*r[1];return{x:e.position.x-i,y:e.position.y-s}},Uo=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,o=e.reduce((r,i)=>{let s=typeof i=="string",a=!t.nodeLookup&&!s?i:void 0;return t.nodeLookup&&(a=s?t.nodeLookup.get(i):Go(i)?i:t.nodeLookup.get(i.id)),a?(n=!0,zn(r,In(a,t.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?Pn(o):{x:0,y:0,width:0,height:0}},Nt=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(t.filter===void 0||t.filter(r))&&(n=zn(n,In(r)),o=!0)}),o?Pn(n):{x:0,y:0,width:0,height:0}},Dn=(e,t,[n,o,r]=[0,0,1],i=!1,s=!1)=>{let a=(t.x-n)/r,l=(t.y-o)/r,c=t.width/r,d=t.height/r,f=[];for(let u of e.values()){let{measured:p,selectable:h=!0,hidden:x=!1}=u;if(s&&!h||x)continue;let w=p.width??u.width??u.initialWidth??0,y=p.height??u.height??u.initialHeight??0,{x:v,y:g}=u.internals.positionAbsolute,b=os(a,l,c,d,v,g,w,y),E=w*y,S=i&&b>0;(!u.internals.handleBounds||S||b>=E||u.dragging)&&f.push(u)}return f},Ji=(e,t)=>{let n=new Set;return e.forEach(o=>{n.add(o.id)}),t.filter(o=>n.has(o.source)||n.has(o.target))};function sp(e,t){let n=new Map,o=t?.nodes?new Set(t.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(t?.includeHiddenNodes){let{width:s,height:a}=_e(r);i=s>0&&a>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&n.set(r.id,r)}),n}async function es({nodes:e,width:t,height:n,panZoom:o,minZoom:r,maxZoom:i},s){if(e.size===0)return!0;let a=sp(e,s),l=Nt(a),c=Ut(l,t,n,s?.minZoom??r,s?.maxZoom??i,s?.padding??.1);return await o.setViewport(c,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function Qo({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let s=n.get(e),a=s.parentId?n.get(s.parentId):void 0,{x:l,y:c}=a?a.internals.positionAbsolute:{x:0,y:0},d=s.origin??o,f=s.extent||r;if(s.extent==="parent"&&!s.expandParent)if(!a)i?.("005",xe.error005());else{let{width:p,height:h}=_e(a);p&&h&&(f=[[l,c],[l+p,c+h]])}else a&&ct(s.extent)&&(f=[[s.extent[0][0]+l,s.extent[0][1]+c],[s.extent[1][0]+l,s.extent[1][1]+c]]);let u=ct(f)?at(t,f,s.measured):t;return(s.measured.width===void 0||s.measured.height===void 0)&&i?.("015",xe.error015()),{position:{x:u.x-l+(s.measured.width??0)*d[0],y:u.y-c+(s.measured.height??0)*d[1]},positionAbsolute:u}}async function ts({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:o,onBeforeDelete:r}){let i=new Set(e.map(u=>u.id)),s=[];for(let u of n){if(u.deletable===!1)continue;let p=i.has(u.id),h=!p&&u.parentId&&s.find(x=>x.id===u.parentId);(p||h)&&s.push(u)}let a=new Set(t.map(u=>u.id)),l=o.filter(u=>u.deletable!==!1),d=Ji(s,l);for(let u of l)a.has(u.id)&&!d.find(h=>h.id===u.id)&&d.push(u);if(!r)return{edges:d,nodes:s};let f=await r({nodes:s,edges:d});return typeof f=="boolean"?f?{edges:d,nodes:s}:{edges:[],nodes:[]}:f}var St=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),at=(e={x:0,y:0},t,n)=>({x:St(e.x,t[0][0],t[1][0]-(n?.width??0)),y:St(e.y,t[0][1],t[1][1]-(n?.height??0))});function ns(e,t,n){let{width:o,height:r}=_e(n),{x:i,y:s}=n.internals.positionAbsolute;return at(e,[[i,s],[i+o,s+r]],t)}var Bi=(e,t,n)=>e<t?St(Math.abs(e-t),1,t)/t:e>n?-St(Math.abs(e-n),1,t)/t:0,An=(e,t,n=15,o=40)=>{let r=Bi(e.x,o,t.width-o)*n,i=Bi(e.y,o,t.height-o)*n;return[r,i]},zn=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),Xo=({x:e,y:t,width:n,height:o})=>({x:e,y:t,x2:e+n,y2:t+o}),Pn=({x:e,y:t,x2:n,y2:o})=>({x:e,y:t,width:n-e,height:o-t}),kt=(e,t=[0,0])=>{let{x:n,y:o}=Go(e)?e.internals.positionAbsolute:Kt(e,t);return{x:n,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},In=(e,t=[0,0])=>{let{x:n,y:o}=Go(e)?e.internals.positionAbsolute:Kt(e,t);return{x:n,y:o,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},jo=(e,t)=>Pn(zn(Xo(e),Xo(t))),os=(e,t,n,o,r,i,s,a)=>{let l=Math.max(0,Math.min(e+n,r+s)-Math.max(e,r)),c=Math.max(0,Math.min(t+o,i+a)-Math.max(t,i));return Math.ceil(l*c)},Gt=(e,t)=>os(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),Jo=e=>be(e.width)&&be(e.height)&&be(e.x)&&be(e.y),be=e=>!isNaN(e)&&isFinite(e),er=(e,t)=>(n,o)=>{},Ct=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),Mt=({x:e,y:t},[n,o,r],i=!1,s=[1,1])=>{let a={x:(e-n)/r,y:(t-o)/r};return i?Ct(a,s):a},lt=({x:e,y:t},[n,o,r])=>({x:e*r+n,y:t*r+o});function vt(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function ap(e,t,n){if(typeof e=="string"||typeof e=="number"){let o=vt(e,n),r=vt(e,t);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=vt(e.top??e.y??0,n),r=vt(e.bottom??e.y??0,n),i=vt(e.left??e.x??0,t),s=vt(e.right??e.x??0,t);return{top:o,right:s,bottom:r,left:i,x:i+s,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function lp(e,t,n,o,r,i){let{x:s,y:a}=lt(e,[t,n,o]),{x:l,y:c}=lt({x:e.x+e.width,y:e.y+e.height},[t,n,o]),d=r-l,f=i-c;return{left:Math.floor(s),top:Math.floor(a),right:Math.floor(d),bottom:Math.floor(f)}}var Ut=(e,t,n,o,r,i)=>{let s=ap(i,t,n),a=(t-s.x)/e.width,l=(n-s.y)/e.height,c=Math.min(a,l),d=St(c,o,r),f=e.x+e.width/2,u=e.y+e.height/2,p=t/2-f*d,h=n/2-u*d,x=lp(e,p,h,d,t,n),w={left:Math.min(x.left-s.left,0),top:Math.min(x.top-s.top,0),right:Math.min(x.right-s.right,0),bottom:Math.min(x.bottom-s.bottom,0)};return{x:p-w.left+w.right,y:h-w.top+w.bottom,zoom:d}},It=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function ct(e){return e!=null&&e!=="parent"}function _e(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function tr(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function nr(e,t={width:0,height:0},n,o,r){let i={...e},s=o.get(n);if(s){let a=s.origin||r;i.x+=s.internals.positionAbsolute.x-(t.width??0)*a[0],i.y+=s.internals.positionAbsolute.y-(t.height??0)*a[1]}return i}function or(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function rs(){let e,t;return{promise:new Promise((o,r)=>{e=o,t=r}),resolve:e,reject:t}}function is(e){return{...Zo,...e||{}}}function rr(e){return e===null?null:e?"valid":"invalid"}function qt(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:o,containerBounds:r}){let{x:i,y:s}=ve(e),a=Mt({x:i-(r?.left??0),y:s-(r?.top??0)},o),{x:l,y:c}=n?Ct(a,t):a;return{xSnapped:l,ySnapped:c,...a}}var $n=e=>({width:e.offsetWidth,height:e.offsetHeight}),ir=e=>e?.getRootNode?.()||window?.document,cp=["INPUT","SELECT","TEXTAREA"];function sr(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:cp.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var ar=e=>"clientX"in e,ve=(e,t)=>{let n=ar(e),o=n?e.clientX:e.touches?.[0].clientX,r=n?e.clientY:e.touches?.[0].clientY;return{x:o-(t?.left??0),y:r-(t?.top??0)}},Vi=(e,t,n,o,r)=>{let i=t.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(s=>{let a=s.getBoundingClientRect();return{id:s.getAttribute("data-handleid"),type:e,nodeId:r,position:s.getAttribute("data-handlepos"),x:(a.left-n.left)/o,y:(a.top-n.top)/o,...$n(s)}})};function Rn({sourceX:e,sourceY:t,targetX:n,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:s,targetControlY:a}){let l=e*.125+r*.375+s*.375+n*.125,c=t*.125+i*.375+a*.375+o*.125,d=Math.abs(l-e),f=Math.abs(c-t);return[l,c,d,f]}function Cn(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function Fi({pos:e,x1:t,y1:n,x2:o,y2:r,c:i}){switch(e){case K.Left:return[t-Cn(t-o,i),n];case K.Right:return[t+Cn(o-t,i),n];case K.Top:return[t,n-Cn(n-r,i)];case K.Bottom:return[t,n+Cn(r-n,i)]}}function Tn({sourceX:e,sourceY:t,sourcePosition:n=K.Bottom,targetX:o,targetY:r,targetPosition:i=K.Top,curvature:s=.25}){let[a,l]=Fi({pos:n,x1:e,y1:t,x2:o,y2:r,c:s}),[c,d]=Fi({pos:i,x1:o,y1:r,x2:e,y2:t,c:s}),[f,u,p,h]=Rn({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:c,targetControlY:d});return[`M${e},${t} C${a},${l} ${c},${d} ${o},${r}`,f,u,p,h]}function lr({sourceX:e,sourceY:t,targetX:n,targetY:o}){let r=Math.abs(n-e)/2,i=n<e?n+r:n-r,s=Math.abs(o-t)/2,a=o<t?o+s:o-s;return[i,a,r,s]}function ss({sourceNode:e,targetNode:t,selected:n=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let s=r&&n?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,t.parentId||r&&t.selected?t.internals.z:0);return s+a}function as({sourceNode:e,targetNode:t,width:n,height:o,transform:r}){let i=zn(In(e),In(t));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let s={x:-r[0]/r[2],y:-r[1]/r[2],width:n/r[2],height:o/r[2]};return Gt(s,Pn(i))>0}var dp=({source:e,sourceHandle:t,target:n,targetHandle:o})=>`xy-edge__${e}${t||""}-${n}${o||""}`,up=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),ls=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",xe.error006()),t;let o=n.getEdgeId||dp,r;return Ko(e)?r={...e}:r={...e,id:o(e)},up(r,t)?t:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,t.concat(r))};function On({sourceX:e,sourceY:t,targetX:n,targetY:o}){let[r,i,s,a]=lr({sourceX:e,sourceY:t,targetX:n,targetY:o});return[`M ${e},${t}L ${n},${o}`,r,i,s,a]}var Wi={[K.Left]:{x:-1,y:0},[K.Right]:{x:1,y:0},[K.Top]:{x:0,y:-1},[K.Bottom]:{x:0,y:1}},fp=({source:e,sourcePosition:t=K.Bottom,target:n})=>t===K.Left||t===K.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},Xi=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),pp=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function hp({source:e,sourcePosition:t=K.Bottom,target:n,targetPosition:o=K.Top,center:r,offset:i,stepPosition:s}){let a=Wi[t],l=Wi[o],c={x:e.x+a.x*i,y:e.y+a.y*i},d={x:n.x+l.x*i,y:n.y+l.y*i},f=fp({source:c,sourcePosition:t,target:d}),u=f.x!==0?"x":"y",p=f[u],h=[],x,w,y={x:0,y:0},v={x:0,y:0},[,,g,b]=lr({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(a[u]*l[u]===-1){u==="x"?(x=r.x??c.x+(d.x-c.x)*s,w=r.y??(c.y+d.y)/2):(x=r.x??(c.x+d.x)/2,w=r.y??c.y+(d.y-c.y)*s);let $=[{x,y:c.y},{x,y:d.y}],A=[{x:c.x,y:w},{x:d.x,y:w}];a[u]===p?h=u==="x"?$:A:h=u==="x"?A:$}else{let $=[{x:c.x,y:d.y}],A=[{x:d.x,y:c.y}];if(u==="x"?h=a.x===p?A:$:h=a.y===p?$:A,t===o){let m=Math.abs(e[u]-n[u]);if(m<=i){let _=Math.min(i-1,i-m);a[u]===p?y[u]=(c[u]>e[u]?-1:1)*_:v[u]=(d[u]>n[u]?-1:1)*_}}if(t!==o){let m=u==="x"?"y":"x",_=a[u]===l[m],N=c[m]>d[m],M=c[m]<d[m];(a[u]===1&&(!_&&N||_&&M)||a[u]!==1&&(!_&&M||_&&N))&&(h=u==="x"?$:A)}let V={x:c.x+y.x,y:c.y+y.y},T={x:d.x+v.x,y:d.y+v.y},F=Math.max(Math.abs(V.x-h[0].x),Math.abs(T.x-h[0].x)),H=Math.max(Math.abs(V.y-h[0].y),Math.abs(T.y-h[0].y));F>=H?(x=(V.x+T.x)/2,w=h[0].y):(x=h[0].x,w=(V.y+T.y)/2)}let E={x:c.x+y.x,y:c.y+y.y},S={x:d.x+v.x,y:d.y+v.y},k=[];for(let $ of[e,E,...h,S,n]){let[A,V]=k.slice(-2);V&&pp(A,V,$)&&k.pop(),k.push($)}return[k,x,w,g,b]}function gp(e,t,n,o){let r=Math.min(Xi(e,t)/2,Xi(t,n)/2,o),{x:i,y:s}=t;if(e.x===i&&i===n.x||e.y===s&&s===n.y)return`L${i} ${s}`;if(e.y===s){let c=e.x<n.x?-1:1,d=e.y<n.y?1:-1;return`L ${i+r*c},${s}Q ${i},${s} ${i},${s+r*d}`}let a=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${i},${s+r*l}Q ${i},${s} ${i+r*a},${s}`}function Qt({sourceX:e,sourceY:t,sourcePosition:n=K.Bottom,targetX:o,targetY:r,targetPosition:i=K.Top,borderRadius:s=5,centerX:a,centerY:l,offset:c=20,stepPosition:d=.5}){let[f,u,p,h,x]=hp({source:{x:e,y:t},sourcePosition:n,target:{x:o,y:r},targetPosition:i,center:{x:a,y:l},offset:c,stepPosition:d}),w=`M${f[0].x} ${f[0].y}`;for(let y=1;y<f.length-1;y++)w+=gp(f[y-1],f[y],f[y+1],s);return w+=`L${f[f.length-1].x} ${f[f.length-1].y}`,[w,u,p,h,x]}function Yi(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function cs(e){let{sourceNode:t,targetNode:n}=e;if(!Yi(t)||!Yi(n))return null;let o=t.internals.handleBounds||Zi(t.handles),r=n.internals.handleBounds||Zi(n.handles),i=qi(o?.source??[],e.sourceHandle),s=qi(e.connectionMode===Xe.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!s)return e.onError?.("008",xe.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=i?.position||K.Bottom,l=s?.position||K.Top,c=Ye(t,i,a),d=Ye(n,s,l);return{sourceX:c.x,sourceY:c.y,targetX:d.x,targetY:d.y,sourcePosition:a,targetPosition:l}}function Zi(e){if(!e)return null;let t=[],n=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?t.push(o):o.type==="target"&&n.push(o);return{source:t,target:n}}function Ye(e,t,n=K.Left,o=!1){let r=(t?.x??0)+e.internals.positionAbsolute.x,i=(t?.y??0)+e.internals.positionAbsolute.y,{width:s,height:a}=t??_e(e);if(o)return{x:r+s/2,y:i+a/2};switch(t?.position??n){case K.Top:return{x:r+s/2,y:i};case K.Right:return{x:r+s,y:i+a/2};case K.Bottom:return{x:r+s/2,y:i+a};case K.Left:return{x:r,y:i+a/2}}}function qi(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function Hn(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function ds(e,{id:t,defaultColor:n,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((s,a)=>([a.markerStart||o,a.markerEnd||r].forEach(l=>{if(l&&typeof l=="object"){let c=Hn(l,t);i.has(c)||(s.push({id:c,color:l.color||n,...l}),i.add(c))}}),s),[]).sort((s,a)=>s.id.localeCompare(a.id))}var us=1e3,mp=10,cr={nodeOrigin:[0,0],nodeExtent:Et,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},yp={...cr,checkEquality:!0};function dr(e,t){let n={...e};for(let o in t)t[o]!==void 0&&(n[o]=t[o]);return n}function fs(e,t,n){let o=dr(cr,n);for(let r of e.values())if(r.parentId)fr(r,e,t,o);else{let i=Kt(r,o.nodeOrigin),s=ct(r.extent)?r.extent:o.nodeExtent,a=at(i,s,_e(r));r.internals.positionAbsolute=a}}function wp(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?n.push(i):r.type==="target"&&o.push(i)}return{source:n,target:o}}function ur(e){return e==="manual"}function Ln(e,t,n,o={}){let r=dr(yp,o),i={i:0},s=new Map(t),a=r?.elevateNodesOnSelect&&!ur(r.zIndexMode)?us:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let d of e){let f=s.get(d.id);if(r.checkEquality&&d===f?.internals.userNode)t.set(d.id,f);else{let u=Kt(d,r.nodeOrigin),p=ct(d.extent)?d.extent:r.nodeExtent,h=at(u,p,_e(d));f={...r.defaults,...d,measured:{width:d.measured?.width,height:d.measured?.height},internals:{positionAbsolute:h,handleBounds:wp(d,f),z:ps(d,a,r.zIndexMode),userNode:d}},t.set(d.id,f)}(f.measured===void 0||f.measured.width===void 0||f.measured.height===void 0)&&!f.hidden&&(l=!1),d.parentId&&fr(f,t,n,o,i),c||(c=d.selected??!1)}return{nodesInitialized:l,hasSelectedNodes:c}}function xp(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function fr(e,t,n,o,r){let{elevateNodesOnSelect:i,nodeOrigin:s,nodeExtent:a,zIndexMode:l}=dr(cr,o),c=e.parentId,d=t.get(c);if(!d){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}xp(e,n),r&&!d.parentId&&d.internals.rootParentIndex===void 0&&l==="auto"&&(d.internals.rootParentIndex=++r.i,d.internals.z=d.internals.z+r.i*mp),r&&d.internals.rootParentIndex!==void 0&&(r.i=d.internals.rootParentIndex);let f=i&&!ur(l)?us:0,{x:u,y:p,z:h}=bp(e,d,s,a,f,l),{positionAbsolute:x}=e.internals,w=u!==x.x||p!==x.y;(w||h!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:w?{x:u,y:p}:x,z:h}})}function ps(e,t,n){let o=be(e.zIndex)?e.zIndex:0;return ur(n)?o:o+(e.selected?t:0)}function bp(e,t,n,o,r,i){let{x:s,y:a}=t.internals.positionAbsolute,l=_e(e),c=Kt(e,n),d=ct(e.extent)?at(c,e.extent,l):c,f=at({x:s+d.x,y:a+d.y},o,l);e.extent==="parent"&&(f=ns(f,l,t));let u=ps(e,r,i),p=t.internals.z??0;return{x:f.x,y:f.y,z:p>=u?p+1:u}}function Bn(e,t,n,o=[0,0]){let r=[],i=new Map;for(let s of e){let a=t.get(s.parentId);if(!a)continue;let l=i.get(s.parentId)?.expandedRect??kt(a),c=jo(l,s.rect);i.set(s.parentId,{expandedRect:c,parent:a})}return i.size>0&&i.forEach(({expandedRect:s,parent:a},l)=>{let c=a.internals.positionAbsolute,d=_e(a),f=a.origin??o,u=s.x<c.x?Math.round(Math.abs(c.x-s.x)):0,p=s.y<c.y?Math.round(Math.abs(c.y-s.y)):0,h=Math.max(d.width,Math.round(s.width)),x=Math.max(d.height,Math.round(s.height)),w=(h-d.width)*f[0],y=(x-d.height)*f[1];(u>0||p>0||w||y)&&(r.push({id:l,type:"position",position:{x:a.position.x-u+w,y:a.position.y-p+y}}),n.get(l)?.forEach(v=>{e.some(g=>g.id===v.id)||r.push({id:v.id,type:"position",position:{x:v.position.x+u,y:v.position.y+p}})})),(d.width<s.width||d.height<s.height||u||p)&&r.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:h+(u?f[0]*u-w:0),height:x+(p?f[1]*p-y:0)}})}),r}function hs(e,t,n,o,r,i,s){let a=o?.querySelector(".xyflow__viewport"),l=!1;if(!a)return{changes:[],updatedInternals:l};let c=[],d=window.getComputedStyle(a),{m22:f}=new window.DOMMatrixReadOnly(d.transform),u=[];for(let p of e.values()){let h=t.get(p.id);if(!h)continue;if(h.hidden){t.set(h.id,{...h,internals:{...h.internals,handleBounds:void 0}}),l=!0;continue}let x=$n(p.nodeElement),w=h.measured.width!==x.width||h.measured.height!==x.height;if(!!(x.width&&x.height&&(w||!h.internals.handleBounds||p.force))){let v=p.nodeElement.getBoundingClientRect(),g=ct(h.extent)?h.extent:i,{positionAbsolute:b}=h.internals;if(h.parentId&&h.extent==="parent"){let S=t.get(h.parentId);S&&(b=ns(b,x,S))}else g&&(b=at(b,g,x));let E={...h,measured:x,internals:{...h.internals,positionAbsolute:b,handleBounds:{source:Vi("source",p.nodeElement,v,f,h.id),target:Vi("target",p.nodeElement,v,f,h.id)}}};t.set(h.id,E),h.parentId&&fr(E,t,n,{nodeOrigin:r,zIndexMode:s}),l=!0,w&&(c.push({id:h.id,type:"dimensions",dimensions:x}),h.expandParent&&h.parentId&&u.push({id:h.id,parentId:h.parentId,rect:kt(E,r)}))}}if(u.length>0){let p=Bn(u,t,n,r);c.push(...p)}return{changes:c,updatedInternals:l}}async function gs({delta:e,panZoom:t,transform:n,translateExtent:o,width:r,height:i}){if(!t||!e.x&&!e.y)return!1;let s=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[r,i]],o);return!!s&&(s.x!==n[0]||s.y!==n[1]||s.k!==n[2])}function Ki(e,t,n,o,r,i){let s=r,a=o.get(s)||new Map;o.set(s,a.set(n,t)),s=`${r}-${e}`;let l=o.get(s)||new Map;if(o.set(s,l.set(n,t)),i){s=`${r}-${e}-${i}`;let c=o.get(s)||new Map;o.set(s,c.set(n,t))}}function pr(e,t,n){e.clear(),t.clear();for(let o of n){let{source:r,target:i,sourceHandle:s=null,targetHandle:a=null}=o,l={edgeId:o.id,source:r,target:i,sourceHandle:s,targetHandle:a},c=`${r}-${s}--${i}-${a}`,d=`${i}-${a}--${r}-${s}`;Ki("source",l,d,e,r,s),Ki("target",l,c,e,i,a),t.set(o.id,o)}}function ms(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:ms(n,t):!1}function Gi(e,t,n){let o=e;do{if(o?.matches?.(t))return!0;if(o===n)return!1;o=o?.parentElement}while(o);return!1}function vp(e,t,n,o,r){let i=new Map;for(let[s,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!ms(a,e))&&(a.draggable||t&&typeof a.draggable>"u")){let c=e.get(s);c&&i.set(s,{id:s,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return i}function Vo({nodeId:e,dragItems:t,nodeLookup:n,dragging:o=!0}){let r=[];for(let[s,a]of t){let l=n.get(s)?.internals.userNode;l&&r.push({...l,position:a.position,dragging:o})}if(!e)return[r[0],r];let i=n.get(e)?.internals.userNode;return[i?{...i,position:t.get(e)?.position||i.position,dragging:o}:r[0],r]}function _p({dragItems:e,snapGrid:t,x:n,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:n-r.distance.x,y:o-r.distance.y},s=Ct(i,t);return{x:s.x-i.x,y:s.y-i.y}}function ys({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:o,onDragStop:r}){let i={x:null,y:null},s=0,a=new Map,l=!1,c={x:0,y:0},d=null,f=!1,u=null,p=!1,h=!1,x=null;function w({noDragClassName:v,handleSelector:g,domNode:b,isSelectable:E,nodeId:S,nodeClickDistance:k=0}){u=he(b);function $({x:F,y:H}){let{nodeLookup:m,nodeExtent:_,snapGrid:N,snapToGrid:M,nodeOrigin:D,onNodeDrag:R,onSelectionDrag:B,onError:L,updateNodePositions:W}=t();i={x:F,y:H};let J=!1,Z=a.size>1,Y=Z&&_?Xo(Nt(a)):null,te=Z&&M?_p({dragItems:a,snapGrid:N,x:F,y:H}):null;for(let[G,O]of a){if(!m.has(G))continue;let q={x:F-O.distance.x,y:H-O.distance.y};M&&(q=te?{x:Math.round(q.x+te.x),y:Math.round(q.y+te.y)}:Ct(q,N));let ne=null;if(Z&&_&&!O.extent&&Y){let{positionAbsolute:j}=O.internals,re=j.x-Y.x+_[0][0],ie=j.x+O.measured.width-Y.x2+_[1][0],le=j.y-Y.y+_[0][1],I=j.y+O.measured.height-Y.y2+_[1][1];ne=[[re,le],[ie,I]]}let{position:ee,positionAbsolute:U}=Qo({nodeId:G,nextPosition:q,nodeLookup:m,nodeExtent:ne||_,nodeOrigin:D,onError:L});J=J||O.position.x!==ee.x||O.position.y!==ee.y,O.position=ee,O.internals.positionAbsolute=U}if(h=h||J,!!J&&(W(a,!0),x&&(o||R||!S&&B))){let[G,O]=Vo({nodeId:S,dragItems:a,nodeLookup:m});o?.(x,a,G,O),R?.(x,G,O),S||B?.(x,O)}}async function A(){if(!d)return;let{transform:F,panBy:H,autoPanSpeed:m,autoPanOnNodeDrag:_}=t();if(!_){l=!1,cancelAnimationFrame(s);return}let[N,M]=An(c,d,m);(N!==0||M!==0)&&(i.x=(i.x??0)-N/F[2],i.y=(i.y??0)-M/F[2],await H({x:N,y:M})&&$(i)),s=requestAnimationFrame(A)}function V(F){let{nodeLookup:H,multiSelectionActive:m,nodesDraggable:_,transform:N,snapGrid:M,snapToGrid:D,selectNodesOnDrag:R,onNodeDragStart:B,onSelectionDragStart:L,unselectNodesAndEdges:W}=t();f=!0;let J=!!S&&!m&&!H.get(S)?.selected;(!R||!E)&&!m&&S&&(H.get(S)?.selected||W()),E&&R&&S&&e?.(S);let Z=qt(F.sourceEvent,{transform:N,snapGrid:M,snapToGrid:D,containerBounds:d});if(i=Z,a=vp(H,_,Z,S,J),a.size>0&&(n||B||!S&&L)){let[Y,te]=Vo({nodeId:S,dragItems:a,nodeLookup:H});n?.(F.sourceEvent,a,Y,te),B?.(F.sourceEvent,Y,te),S||L?.(F.sourceEvent,te)}}let T=po().clickDistance(k).on("start",F=>{let{domNode:H,nodeDragThreshold:m,transform:_,snapGrid:N,snapToGrid:M}=t();d=H?.getBoundingClientRect()||null,p=!1,h=!1,x=F.sourceEvent,m===0&&V(F),i=qt(F.sourceEvent,{transform:_,snapGrid:N,snapToGrid:M,containerBounds:d}),c=ve(F.sourceEvent,d)}).on("drag",F=>{let{autoPanOnNodeDrag:H,transform:m,snapGrid:_,snapToGrid:N,nodeDragThreshold:M,nodeLookup:D}=t(),R=qt(F.sourceEvent,{transform:m,snapGrid:_,snapToGrid:N,containerBounds:d});if(x=F.sourceEvent,(F.sourceEvent.type==="touchmove"&&F.sourceEvent.touches.length>1||S&&!D.has(S))&&(p=!0),!p){if(!l&&H&&f&&(l=!0,A()),!f){let B=ve(F.sourceEvent,d),L=B.x-c.x,W=B.y-c.y;Math.sqrt(L*L+W*W)>M&&V(F)}(i.x!==R.xSnapped||i.y!==R.ySnapped)&&a&&f&&(c=ve(F.sourceEvent,d),$(R))}}).on("end",F=>{if(!f||p){p&&a.size>0&&t().updateNodePositions(a,!1);return}if(l=!1,f=!1,cancelAnimationFrame(s),a.size>0){let{nodeLookup:H,updateNodePositions:m,onNodeDragStop:_,onSelectionDragStop:N}=t();if(h&&(m(a,!1),h=!1),r||_||!S&&N){let[M,D]=Vo({nodeId:S,dragItems:a,nodeLookup:H,dragging:!1});r?.(F.sourceEvent,a,M,D),_?.(F.sourceEvent,M,D),S||N?.(F.sourceEvent,D)}}}).filter(F=>{let H=F.target;return!F.button&&(!v||!Gi(H,`.${v}`,b))&&(!g||Gi(H,g,b))});u.call(T)}function y(){u?.on(".drag",null)}return{update:w,destroy:y}}function Sp(e,t,n){let o=[],r={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let i of t.values())Gt(r,kt(i))>0&&o.push(i);return o}var Ep=250;function Np(e,t,n,o){let r=[],i=1/0,s=Sp(e,n,t+Ep);for(let a of s){let l=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let c of l){if(o.nodeId===c.nodeId&&o.type===c.type&&o.id===c.id)continue;let{x:d,y:f}=Ye(a,c,c.position,!0),u=Math.sqrt(Math.pow(d-e.x,2)+Math.pow(f-e.y,2));u>t||(u<i?(r=[{...c,x:d,y:f}],i=u):u===i&&r.push({...c,x:d,y:f}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(l=>l.type===a)??r[0]}return r[0]}function ws(e,t,n,o,r,i=!1){let s=o.get(e);if(!s)return null;let a=r==="strict"?s.internals.handleBounds?.[t]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],l=(n?a?.find(c=>c.id===n):a?.[0])??null;return l&&i?{...l,...Ye(s,l,l.position,!0)}:l}function xs(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function kp(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var bs=()=>!0;function Cp(e,{connectionMode:t,connectionRadius:n,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:s,domNode:a,nodeLookup:l,lib:c,autoPanOnConnect:d,flowId:f,panBy:u,cancelConnection:p,onConnectStart:h,onConnect:x,onConnectEnd:w,isValidConnection:y=bs,onReconnectEnd:v,updateConnection:g,getTransform:b,getFromHandle:E,autoPanSpeed:S,dragThreshold:k=1,handleDomNode:$}){let A=ir(e.target),V=0,T,{x:F,y:H}=ve(e),m=xs(i,$),_=a?.getBoundingClientRect(),N=!1;if(!_||!m)return;let M=ws(r,m,o,l,t);if(!M)return;let D=ve(e,_),R=!1,B=null,L=!1,W=null;function J(){if(!d||!_)return;let[ee,U]=An(D,_,S);u({x:ee,y:U}),V=requestAnimationFrame(J)}let Z={...M,nodeId:r,type:m,position:M.position},Y=l.get(r),G={inProgress:!0,isValid:null,from:Ye(Y,Z,K.Left,!0),fromHandle:Z,fromPosition:Z.position,fromNode:Y,to:D,toHandle:null,toPosition:Li[Z.position],toNode:null,pointer:D};function O(){N=!0,g(G),h?.(e,{nodeId:r,handleId:o,handleType:m})}k===0&&O();function q(ee){if(!N){let{x:I,y:X}=ve(ee),Q=I-F,oe=X-H;if(!(Q*Q+oe*oe>k*k))return;O()}if(!E()||!Z){ne(ee);return}let U=b();D=ve(ee,_),T=Np(Mt(D,U,!1,[1,1]),n,l,Z),R||(J(),R=!0);let j=vs(ee,{handle:T,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:s?"target":"source",isValidConnection:y,doc:A,lib:c,flowId:f,nodeLookup:l});W=j.handleDomNode,B=j.connection,L=kp(!!T,j.isValid);let re=l.get(r),ie=re?Ye(re,Z,K.Left,!0):G.from,le={...G,from:ie,isValid:L,to:j.toHandle&&L?lt({x:j.toHandle.x,y:j.toHandle.y},U):D,toHandle:j.toHandle,toPosition:L&&j.toHandle?j.toHandle.position:Li[Z.position],toNode:j.toHandle?l.get(j.toHandle.nodeId):null,pointer:D};g(le),G=le}function ne(ee){if(!("touches"in ee&&ee.touches.length>0)){if(N){(T||W)&&B&&L&&x?.(B);let{inProgress:U,...j}=G,re={...j,toPosition:G.toHandle?G.toPosition:null};w?.(ee,re),i&&v?.(ee,re)}p(),cancelAnimationFrame(V),R=!1,L=!1,B=null,W=null,A.removeEventListener("mousemove",q),A.removeEventListener("mouseup",ne),A.removeEventListener("touchmove",q),A.removeEventListener("touchend",ne)}}A.addEventListener("mousemove",q),A.addEventListener("mouseup",ne),A.addEventListener("touchmove",q),A.addEventListener("touchend",ne)}function vs(e,{handle:t,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:i,doc:s,lib:a,flowId:l,isValidConnection:c=bs,nodeLookup:d}){let f=i==="target",u=t?s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:p,y:h}=ve(e),x=s.elementFromPoint(p,h),w=x?.classList.contains(`${a}-flow__handle`)?x:u,y={handleDomNode:w,isValid:!1,connection:null,toHandle:null};if(w){let v=xs(void 0,w),g=w.getAttribute("data-nodeid"),b=w.getAttribute("data-handleid"),E=w.classList.contains("connectable"),S=w.classList.contains("connectableend");if(!g||!v)return y;let k={source:f?g:o,sourceHandle:f?b:r,target:f?o:g,targetHandle:f?r:b};y.connection=k;let A=E&&S&&(n===Xe.Strict?f&&v==="source"||!f&&v==="target":g!==o||b!==r);y.isValid=A&&c(k),y.toHandle=ws(g,v,b,d,n,!0)}return y}var Vn={onPointerDown:Cp,isValid:vs};function _s({domNode:e,panZoom:t,getTransform:n,getViewScale:o}){let r=he(e);function i({translateExtent:a,width:l,height:c,zoomStep:d=1,pannable:f=!0,zoomable:u=!0,inversePan:p=!1}){let h=g=>{if(g.sourceEvent.type!=="wheel"||!t)return;let b=n(),E=g.sourceEvent.ctrlKey&&It()?10:1,S=-g.sourceEvent.deltaY*(g.sourceEvent.deltaMode===1?.05:g.sourceEvent.deltaMode?1:.002)*d,k=b[2]*Math.pow(2,S*E);t.scaleTo(k)},x=[0,0],w=g=>{(g.sourceEvent.type==="mousedown"||g.sourceEvent.type==="touchstart")&&(x=[g.sourceEvent.clientX??g.sourceEvent.touches[0].clientX,g.sourceEvent.clientY??g.sourceEvent.touches[0].clientY])},y=g=>{let b=n();if(g.sourceEvent.type!=="mousemove"&&g.sourceEvent.type!=="touchmove"||!t)return;let E=[g.sourceEvent.clientX??g.sourceEvent.touches[0].clientX,g.sourceEvent.clientY??g.sourceEvent.touches[0].clientY],S=[E[0]-x[0],E[1]-x[1]];x=E;let k=o()*Math.max(b[2],Math.log(b[2]))*(p?-1:1),$={x:b[0]-S[0]*k,y:b[1]-S[1]*k},A=[[0,0],[l,c]];t.setViewportConstrained({x:$.x,y:$.y,zoom:b[2]},A,a)},v=Bo().on("start",w).on("zoom",f?y:null).on("zoom.wheel",u?h:null);r.call(v,{})}function s(){r.on("zoom",null)}return{update:i,destroy:s,pointer:me}}var Fn=e=>({x:e.x,y:e.y,zoom:e.k}),Fo=({x:e,y:t,zoom:n})=>Zt.translate(e,t).scale(n),We=(e,t)=>e.target.closest(`.${t}`),Ss=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),Mp=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,Wo=(e,t=0,n=Mp,o=()=>{})=>{let r=typeof t=="number"&&t>0;return r||o(),r?e.transition().duration(t).ease(n).on("end",o):e},Es=e=>{let t=e.ctrlKey&&It()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function Ip({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:s,onPanZoomStart:a,onPanZoom:l,onPanZoomEnd:c}){return d=>{if(We(d,t))return d.ctrlKey&&d.preventDefault(),!1;d.preventDefault(),d.stopImmediatePropagation();let f=n.property("__zoom").k||1;if(d.ctrlKey&&s){let w=me(d),y=Es(d),v=f*Math.pow(2,y);o.scaleTo(n,v,w,d);return}let u=d.deltaMode===1?20:1,p=r===He.Vertical?0:d.deltaX*u,h=r===He.Horizontal?0:d.deltaY*u;!It()&&d.shiftKey&&r!==He.Vertical&&(p=d.deltaY*u,h=0),o.translateBy(n,-(p/f)*i,-(h/f)*i,{internal:!0});let x=Fn(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(d,x):(e.isPanScrolling=!0,a?.(d,x)),e.panScrollTimeout=setTimeout(()=>{c?.(d,x),e.isPanScrolling=!1},150)}}function Dp({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(o,r){let i=o.type==="wheel",s=!t&&i&&!o.ctrlKey,a=We(o,e);if(o.ctrlKey&&i&&a&&o.preventDefault(),s||a)return null;o.preventDefault(),n.call(this,o,r)}}function Ap({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return o=>{if(o.sourceEvent?.internal)return;let r=Fn(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(o.sourceEvent,r)}}function zp({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(n&&Ss(t,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,Fn(i.transform))}}function Pp({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&Ss(t,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&i(s.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=Fn(s.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(s.sourceEvent,a)},n?150:0)}}}function $p({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:s,userSelectionActive:a,noWheelClassName:l,noPanClassName:c,lib:d,connectionInProgress:f}){return u=>{let p=t||n,h=o&&u.ctrlKey,x=u.type==="wheel";if(u.button===1&&u.type==="mousedown"&&(We(u,`${d}-flow__node`)||We(u,`${d}-flow__edge`)||We(u,`${d}-flow__selection`)||We(u,`${d}-flow__nodesselection`)))return!0;if(!r&&!p&&!i&&!s&&!o||a||f&&!x||We(u,l)&&x||We(u,c)&&(!x||i&&x&&!t)||!o&&u.ctrlKey&&x)return!1;if(!o&&u.type==="touchstart"&&u.touches?.length>1)return u.preventDefault(),!1;if(!p&&!i&&!h&&x||!r&&(u.type==="mousedown"||u.type==="touchstart")||Array.isArray(r)&&!r.includes(u.button)&&u.type==="mousedown")return!1;let w=Array.isArray(r)&&r.includes(u.button)||!u.button||u.button<=1;return(!u.ctrlKey||x||e)&&w}}function Ns({domNode:e,minZoom:t,maxZoom:n,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:s,onPanZoomEnd:a,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},d=e.getBoundingClientRect(),f=[[0,0],[d.width,d.height]],u=typeof ResizeObserver<"u"?new ResizeObserver(H=>{let m=H[0];m?.contentRect&&(f=[[0,0],[m.contentRect.width,m.contentRect.height]])}):null;u?.observe(e);let p=Bo().extent(()=>f).scaleExtent([t,n]).translateExtent(o),h=he(e).call(p);b({x:r.x,y:r.y,zoom:St(r.zoom,t,n)},[[0,0],[d.width,d.height]],o);let x=h.on("wheel.zoom"),w=h.on("dblclick.zoom");p.wheelDelta(Es);async function y(H,m){return h?new Promise(_=>{p?.interpolate(m?.interpolate==="linear"?yt:wt).transform(Wo(h,m?.duration,m?.ease,()=>_(!0)),H)}):!1}function v({noWheelClassName:H,noPanClassName:m,onPaneContextMenu:_,userSelectionActive:N,panOnScroll:M,panOnDrag:D,panOnScrollMode:R,panOnScrollSpeed:B,preventScrolling:L,zoomOnPinch:W,zoomOnScroll:J,zoomOnDoubleClick:Z,panActivationKeyPressed:Y=!1,zoomActivationKeyPressed:te,lib:G,onTransformChange:O,connectionInProgress:q,paneClickDistance:ne,selectionOnDrag:ee}){N&&!c.isZoomingOrPanning&&p.on("zoom",null);let U=M&&!te&&!N;p.clickDistance(ee?1/0:!be(ne)||ne<0?0:ne);let j=U?Ip({zoomPanValues:c,noWheelClassName:H,d3Selection:h,d3Zoom:p,panOnScrollMode:R,panOnScrollSpeed:B,zoomOnPinch:W,onPanZoomStart:s,onPanZoom:i,onPanZoomEnd:a}):Dp({noWheelClassName:H,preventScrolling:L,d3ZoomHandler:x});h.on("wheel.zoom",j,{passive:!1});let re=Ap({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:s});p.on("start",re);let ie=zp({zoomPanValues:c,panOnDrag:D,onPaneContextMenu:!!_,onPanZoom:i,onTransformChange:O});p.on("zoom",ie);let le=Pp({zoomPanValues:c,panOnDrag:D,panOnScroll:M,onPaneContextMenu:_,onPanZoomEnd:a,onDraggingChange:l});p.on("end",le);let I=$p({panActivationKeyPressed:Y,zoomActivationKeyPressed:te,panOnDrag:D,zoomOnScroll:J,panOnScroll:M,zoomOnDoubleClick:Z,zoomOnPinch:W,userSelectionActive:N,noPanClassName:m,noWheelClassName:H,lib:G,connectionInProgress:q});p.filter(I),Z?h.on("dblclick.zoom",w):h.on("dblclick.zoom",null)}function g(){p.on("zoom",null),u?.disconnect()}async function b(H,m,_){let N=Fo(H),M=p?.constrain()(N,m,_);return M&&await y(M),M}async function E(H,m){let _=Fo(H);return await y(_,m),_}function S(H){if(h){let m=Fo(H),_=h.property("__zoom");(_.k!==H.zoom||_.x!==H.x||_.y!==H.y)&&p?.transform(h,m,null,{sync:!0})}}function k(){let H=h?Lo(h.node()):{x:0,y:0,k:1};return{x:H.x,y:H.y,zoom:H.k}}async function $(H,m){return h?new Promise(_=>{p?.interpolate(m?.interpolate==="linear"?yt:wt).scaleTo(Wo(h,m?.duration,m?.ease,()=>_(!0)),H)}):!1}async function A(H,m){return h?new Promise(_=>{p?.interpolate(m?.interpolate==="linear"?yt:wt).scaleBy(Wo(h,m?.duration,m?.ease,()=>_(!0)),H)}):!1}function V(H){p?.scaleExtent(H)}function T(H){p?.translateExtent(H)}function F(H){let m=!be(H)||H<0?0:H;p?.clickDistance(m)}return{update:v,destroy:g,setViewport:E,setViewportConstrained:b,getViewport:k,scaleTo:$,scaleBy:A,setScaleExtent:V,setTranslateExtent:T,syncViewport:S,setClickDistance:F}}var Ze;(function(e){e.Line="line",e.Handle="handle"})(Ze||(Ze={}));function Rp({width:e,prevWidth:t,height:n,prevHeight:o,affectsX:r,affectsY:i}){let s=e-t,a=n-o,l=[s>0?1:s<0?-1:0,a>0?1:a<0?-1:0];return s&&r&&(l[0]=l[0]*-1),a&&i&&(l[1]=l[1]*-1),l}function Ui(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:o,affectsY:r}}function Ve(e,t){return Math.max(0,t-e)}function Fe(e,t){return Math.max(0,e-t)}function Mn(e,t,n){return Math.max(0,t-e,e-n)}function Qi(e,t){return e?!t:t}function Tp(e,t,n,o,r,i,s,a){let{affectsX:l,affectsY:c}=t,{isHorizontal:d,isVertical:f}=t,u=d&&f,{xSnapped:p,ySnapped:h}=n,{minWidth:x,maxWidth:w,minHeight:y,maxHeight:v}=o,{x:g,y:b,width:E,height:S,aspectRatio:k}=e,$=Math.floor(d?p-e.pointerX:0),A=Math.floor(f?h-e.pointerY:0),V=E+(l?-$:$),T=S+(c?-A:A),F=-i[0]*E,H=-i[1]*S,m=Mn(V,x,w),_=Mn(T,y,v);if(s){let D=0,R=0;l&&$<0?D=Ve(g+$+F,s[0][0]):!l&&$>0&&(D=Fe(g+V+F,s[1][0])),c&&A<0?R=Ve(b+A+H,s[0][1]):!c&&A>0&&(R=Fe(b+T+H,s[1][1])),m=Math.max(m,D),_=Math.max(_,R)}if(a){let D=0,R=0;l&&$>0?D=Fe(g+$,a[0][0]):!l&&$<0&&(D=Ve(g+V,a[1][0])),c&&A>0?R=Fe(b+A,a[0][1]):!c&&A<0&&(R=Ve(b+T,a[1][1])),m=Math.max(m,D),_=Math.max(_,R)}if(r){if(d){let D=Mn(V/k,y,v)*k;if(m=Math.max(m,D),s){let R=0;!l&&!c||l&&!c&&u?R=Fe(b+H+V/k,s[1][1])*k:R=Ve(b+H+(l?$:-$)/k,s[0][1])*k,m=Math.max(m,R)}if(a){let R=0;!l&&!c||l&&!c&&u?R=Ve(b+V/k,a[1][1])*k:R=Fe(b+(l?$:-$)/k,a[0][1])*k,m=Math.max(m,R)}}if(f){let D=Mn(T*k,x,w)/k;if(_=Math.max(_,D),s){let R=0;!l&&!c||c&&!l&&u?R=Fe(g+T*k+F,s[1][0])/k:R=Ve(g+(c?A:-A)*k+F,s[0][0])/k,_=Math.max(_,R)}if(a){let R=0;!l&&!c||c&&!l&&u?R=Ve(g+T*k,a[1][0])/k:R=Fe(g+(c?A:-A)*k,a[0][0])/k,_=Math.max(_,R)}}}A=A+(A<0?_:-_),$=$+($<0?m:-m),r&&(u?V>T*k?A=(Qi(l,c)?-$:$)/k:$=(Qi(l,c)?-A:A)*k:d?(A=$/k,c=l):($=A*k,l=c));let N=l?g+$:g,M=c?b+A:b;return{width:E+(l?-$:$),height:S+(c?-A:A),x:i[0]*$*(l?-1:1)+N,y:i[1]*A*(c?-1:1)+M}}var ks={width:0,height:0,x:0,y:0},Op={...ks,pointerX:0,pointerY:0,aspectRatio:1};function Hp(e,t,n){let o=t.position.x+e.position.x,r=t.position.y+e.position.y,i=e.measured.width??0,s=e.measured.height??0,a=n[0]*i,l=n[1]*s;return[[o-a,r-l],[o+i-a,r+s-l]]}function Cs({domNode:e,nodeId:t,getStoreItems:n,onChange:o,onEnd:r}){let i=he(e),s={controlDirection:Ui("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:c,boundaries:d,keepAspectRatio:f,resizeDirection:u,onResizeStart:p,onResize:h,onResizeEnd:x,shouldResize:w}){let y={...ks},v={...Op};s={boundaries:d,resizeDirection:u,keepAspectRatio:f,controlDirection:Ui(c)};let g,b=null,E=[],S,k,$,A=po().on("start",V=>{let{nodeLookup:T,transform:F,snapGrid:H,snapToGrid:m,nodeOrigin:_,paneDomNode:N}=n();if(g=T.get(t),!g)return;b=N?.getBoundingClientRect()??null;let{xSnapped:M,ySnapped:D}=qt(V.sourceEvent,{transform:F,snapGrid:H,snapToGrid:m,containerBounds:b});y={width:g.measured.width??0,height:g.measured.height??0,x:g.position.x??0,y:g.position.y??0},v={...y,pointerX:M,pointerY:D,aspectRatio:y.width/y.height},S=void 0,k=ct(g.extent)?g.extent:void 0,g.parentId&&(g.extent==="parent"||g.expandParent)&&(S=T.get(g.parentId)),S&&g.extent==="parent"&&(k=[[0,0],[S.measured.width,S.measured.height]]),E=[],$=void 0;for(let[R,B]of T)if(B.parentId===t&&(E.push({id:R,position:{...B.position},extent:B.extent}),B.extent==="parent"||B.expandParent)){let L=Hp(B,g,B.origin??_);$?$=[[Math.min(L[0][0],$[0][0]),Math.min(L[0][1],$[0][1])],[Math.max(L[1][0],$[1][0]),Math.max(L[1][1],$[1][1])]]:$=L}p?.(V,{...y})}).on("drag",V=>{let{transform:T,snapGrid:F,snapToGrid:H,nodeOrigin:m}=n(),_=qt(V.sourceEvent,{transform:T,snapGrid:F,snapToGrid:H,containerBounds:b}),N=[];if(!g)return;let{x:M,y:D,width:R,height:B}=y,L={},W=g.origin??m,{width:J,height:Z,x:Y,y:te}=Tp(v,s.controlDirection,_,s.boundaries,s.keepAspectRatio,W,k,$),G=J!==R,O=Z!==B,q=Y!==M&&G,ne=te!==D&&O;if(!q&&!ne&&!G&&!O)return;let ee={prevValues:{...y},startX:v.x,startY:v.y,childNodes:E.map(ie=>({...ie,position:{...ie.position}}))};if((q||ne||W[0]===1||W[1]===1)&&(L.x=q?Y:y.x,L.y=ne?te:y.y,y.x=L.x,y.y=L.y,E.length>0)){let ie=Y-M,le=te-D;for(let I of E)I.position={x:I.position.x-ie+W[0]*(J-R),y:I.position.y-le+W[1]*(Z-B)},N.push(I)}if((G||O)&&(L.width=G&&(!s.resizeDirection||s.resizeDirection==="horizontal")?J:y.width,L.height=O&&(!s.resizeDirection||s.resizeDirection==="vertical")?Z:y.height,y.width=L.width,y.height=L.height),S&&g.expandParent){let ie=W[0]*(L.width??0);L.x&&L.x<ie&&(y.x=ie,v.x=v.x-(L.x-ie));let le=W[1]*(L.height??0);L.y&&L.y<le&&(y.y=le,v.y=v.y-(L.y-le))}let U=Rp({width:y.width,prevWidth:R,height:y.height,prevHeight:B,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),j={...y,direction:U};if(w?.(V,j)===!1){y=ee.prevValues,v.x=ee.startX,v.y=ee.startY,E.forEach((ie,le)=>{ie.position=ee.childNodes[le].position});return}h?.(V,j),o(L,N)}).on("end",V=>{x?.(V,{...y}),r?.({...y})});i.call(A)}function l(){i.on(".drag",null)}return{update:a,destroy:l}}var Bs=to(require("react"),1),Vs=to(Rs(),1);var Os={},Ts=e=>{let t,n=new Set,o=(d,f)=>{let u=typeof d=="function"?d(t):d;if(!Object.is(u,t)){let p=t;t=f??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(h=>h(t,p))}},r=()=>t,l={setState:o,getState:r,getInitialState:()=>c,subscribe:d=>(n.add(d),()=>n.delete(d)),destroy:()=>{(Os.env?Os.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(o,r,l);return l},Hs=e=>e?Ts(e):Ts;var{useDebugValue:nh}=Bs.default,{useSyncExternalStoreWithSelector:oh}=Vs.default,rh=e=>e;function gr(e,t=rh,n){let o=oh(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return nh(o),o}var Ls=(e,t)=>{let n=Hs(e),o=(r,i=t)=>gr(n,r,i);return Object.assign(o,n),o},Fs=(e,t)=>e?Ls(e,t):Ls;function ue(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[o,r]of e)if(!Object.is(r,t.get(o)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let o of e)if(!t.has(o))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let o of n)if(!Object.prototype.hasOwnProperty.call(t,o)||!Object.is(e[o],t[o]))return!1;return!0}var ih=require("react-dom"),qn=(0,z.createContext)(null),sh=qn.Provider,ga=xe.error001("react");function ae(e,t){let n=(0,z.useContext)(qn);if(n===null)throw new Error(ga);return gr(n,e,t)}function de(){let e=(0,z.useContext)(qn);if(e===null)throw new Error(ga);return(0,z.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Ws={display:"none"},ah={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},ma="react-flow__node-desc",ya="react-flow__edge-desc",lh="react-flow__aria-live",ch=e=>e.ariaLiveMessage,dh=e=>e.ariaLabelConfig;function uh({rfId:e}){let t=ae(ch);return(0,P.jsx)("div",{id:`${lh}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:ah,children:t})}function fh({rfId:e,disableKeyboardA11y:t}){let n=ae(dh);return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)("div",{id:`${ma}-${e}`,style:Ws,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,P.jsx)("div",{id:`${ya}-${e}`,style:Ws,children:n["edge.a11yDescription.default"]}),!t&&(0,P.jsx)(uh,{rfId:e})]})}var Kn=(0,z.forwardRef)(({position:e="top-left",children:t,className:n,style:o,...r},i)=>{let s=`${e}`.split("-");return(0,P.jsx)("div",{className:fe(["react-flow__panel",n,...s]),style:o,ref:i,...r,children:t})});Kn.displayName="Panel";var Xs="https://reactflow.dev?utm_source=attribution";function ph({proOptions:e,position:t="bottom-right"}){return(0,z.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,P.jsx)(Kn,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Xs}`,children:(0,P.jsx)("a",{href:Xs,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var hh=e=>{let t=[],n=[];for(let[,o]of e.nodeLookup)o.selected&&t.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&n.push(o);return{selectedNodes:t,selectedEdges:n}},Xn=e=>e.id;function gh(e,t){return ue(e.selectedNodes.map(Xn),t.selectedNodes.map(Xn))&&ue(e.selectedEdges.map(Xn),t.selectedEdges.map(Xn))}function mh({onSelectionChange:e}){let t=de(),{selectedNodes:n,selectedEdges:o}=ae(hh,gh);return(0,z.useEffect)(()=>{let r={nodes:n,edges:o};e?.(r),t.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[n,o,e]),null}var yh=e=>!!e.onSelectionChangeHandlers;function wh({onSelectionChange:e}){let t=ae(yh);return e||t?(0,P.jsx)(mh,{onSelectionChange:e}):null}var wa=[0,0],xh={x:0,y:0,zoom:1},bh=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Ys=[...bh,"rfId"],vh=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Zs={translateExtent:Et,nodeOrigin:wa,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function _h(e){let{setNodes:t,setEdges:n,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:s,reset:a,setDefaultNodesAndEdges:l}=ae(vh,ue),c=de();(0,z.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{d.current=Zs,a()}),[]);let d=(0,z.useRef)(Zs);return(0,z.useEffect)(()=>{for(let f of Ys){let u=e[f],p=d.current[f];u!==p&&(typeof e[f]>"u"||(f==="nodes"?t(u):f==="edges"?n(u):f==="minZoom"?o(u):f==="maxZoom"?r(u):f==="translateExtent"?i(u):f==="nodeExtent"?s(u):f==="ariaLabelConfig"?c.setState({ariaLabelConfig:is(u)}):f==="fitView"?c.setState({fitViewQueued:u}):f==="fitViewOptions"?c.setState({fitViewOptions:u}):c.setState({[f]:u})))}d.current=e},Ys.map(f=>e[f])),null}function qs(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function Sh(e){let[t,n]=(0,z.useState)(e==="system"?null:e);return(0,z.useEffect)(()=>{if(e!=="system"){n(e);return}let o=qs(),r=()=>n(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),t!==null?t:qs()?.matches?"dark":"light"}var Ks=typeof document<"u"?document:null;function jt(e=null,t={target:Ks,actInsideInputWithModifier:!0}){let[n,o]=(0,z.useState)(!1),r=(0,z.useRef)(!1),i=(0,z.useRef)(new Set([])),[s,a]=(0,z.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(f=>typeof f=="string").map(f=>f.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),d=c.reduce((f,u)=>f.concat(...u),[]);return[c,d]}return[[],[]]},[e]);return(0,z.useEffect)(()=>{let l=t?.target??Ks,c=t?.actInsideInputWithModifier??!0;if(e!==null){let d=p=>{if(r.current=p.ctrlKey||p.metaKey||p.shiftKey||p.altKey,(!r.current||r.current&&!c)&&sr(p))return!1;let x=Us(p.code,a);if(i.current.add(p[x]),Gs(s,i.current,!1)){let w=p.composedPath?.()?.[0]||p.target,y=w?.nodeName==="BUTTON"||w?.nodeName==="A";t.preventDefault!==!1&&(r.current||!y)&&p.preventDefault(),o(!0)}},f=p=>{let h=Us(p.code,a);Gs(s,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(p[h]),p.key==="Meta"&&i.current.clear(),r.current=!1},u=()=>{i.current.clear(),o(!1)};return l?.addEventListener("keydown",d),l?.addEventListener("keyup",f),window.addEventListener("blur",u),window.addEventListener("contextmenu",u),()=>{l?.removeEventListener("keydown",d),l?.removeEventListener("keyup",f),window.removeEventListener("blur",u),window.removeEventListener("contextmenu",u)}}},[e,o]),n}function Gs(e,t,n){return e.filter(o=>n||o.length===t.size).some(o=>o.every(r=>t.has(r)))}function Us(e,t){return t.includes(e)?"code":"key"}var Eh=()=>{let e=de();return(0,z.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[o,r,i],panZoom:s}=e.getState();return s?(await s.setViewport({x:t.x??o,y:t.y??r,zoom:t.zoom??i},n),!0):!1},getViewport:()=>{let[t,n,o]=e.getState().transform;return{x:t,y:n,zoom:o}},setCenter:async(t,n,o)=>e.getState().setCenter(t,n,o),fitBounds:async(t,n)=>{let{width:o,height:r,minZoom:i,maxZoom:s,panZoom:a}=e.getState(),l=Ut(t,o,r,i,s,n?.padding??.1);return a?(await a.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:s}=e.getState();if(!s)return t;let{x:a,y:l}=s.getBoundingClientRect(),c={x:t.x-a,y:t.y-l},d=n.snapGrid??r,f=n.snapToGrid??i;return Mt(c,o,f,d)},flowToScreenPosition:t=>{let{transform:n,domNode:o}=e.getState();if(!o)return t;let{x:r,y:i}=o.getBoundingClientRect(),s=lt(t,n);return{x:s.x+r,y:s.y+i}}}),[])};function xa(e,t){let n=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let s=o.get(i.id);s?s.push(i):o.set(i.id,[i])}for(let i of t){let s=o.get(i.id);if(!s){n.push(i);continue}if(s[0].type==="remove")continue;if(s[0].type==="replace"){n.push({...s[0].item});continue}let a={...i};for(let l of s)Nh(l,a);n.push(a)}return r.length&&r.forEach(i=>{i.index!==void 0?n.splice(i.index,0,{...i.item}):n.push({...i.item})}),n}function Nh(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function ba(e,t){return xa(e,t)}function va(e,t){return xa(e,t)}function dt(e,t){return{id:e,type:"select",selected:t}}function At(e,t=new Set){let n=[];for(let[o,r]of e){let i=t.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&n.push(dt(r.id,i))}return n}function Qs({items:e=[],lookup:t}){let n=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let s=t.get(i.id),a=s?.internals?.userNode??s;a!==void 0&&a!==i&&n.push({id:i.id,item:i,type:"replace"}),a===void 0&&n.push({item:i,type:"add",index:r})}for(let[r]of t)o.get(r)===void 0&&n.push({id:r,type:"remove"});return n}function js(e){return{id:e.id,type:"remove"}}var kh=er("React Flow","https://reactflow.dev/");function xr(e,t,n={}){return ls(e,t,{...n,onError:n.onError??kh})}var Js=e=>ji(e),Ch=e=>Ko(e);function _a(e){return(0,z.forwardRef)(e)}var Sa=typeof window<"u"?z.useLayoutEffect:z.useEffect;function ea(e){let[t,n]=(0,z.useState)(BigInt(0)),[o]=(0,z.useState)(()=>Mh(()=>n(r=>r+BigInt(1))));return Sa(()=>{let r=o.get();r.length&&(e(r),o.reset())},[t]),o}function Mh(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var Ea=(0,z.createContext)(null);function Ih({children:e}){let t=de(),n=(0,z.useCallback)(a=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:d,onNodesChange:f,nodeLookup:u,fitViewQueued:p,onNodesChangeMiddlewareMap:h}=t.getState(),x=l;for(let y of a)x=typeof y=="function"?y(x):y;let w=Qs({items:x,lookup:u});for(let y of h.values())w=y(w);d&&c(x),w.length>0?f?.(w):p&&window.requestAnimationFrame(()=>{let{fitViewQueued:y,nodes:v,setNodes:g}=t.getState();y&&g(v)})},[]),o=ea(n),r=(0,z.useCallback)(a=>{let{edges:l=[],setEdges:c,hasDefaultEdges:d,onEdgesChange:f,edgeLookup:u}=t.getState(),p=l;for(let h of a)p=typeof h=="function"?h(p):h;d?c(p):f&&f(Qs({items:p,lookup:u}))},[]),i=ea(r),s=(0,z.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,P.jsx)(Ea.Provider,{value:s,children:e})}function Dh(){let e=(0,z.useContext)(Ea);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var Ah=e=>!!e.panZoom;function Jt(){let e=Eh(),t=de(),n=Dh(),o=ae(Ah),r=(0,z.useMemo)(()=>{let i=f=>t.getState().nodeLookup.get(f),s=f=>{n.nodeQueue.push(f)},a=f=>{n.edgeQueue.push(f)},l=f=>{let{nodeLookup:u,nodeOrigin:p}=t.getState(),h=Js(f)?f:u.get(f.id),x=h.parentId?nr(h.position,h.measured,h.parentId,u,p):h.position,w={...h,position:x,width:h.measured?.width??h.width,height:h.measured?.height??h.height};return kt(w,h.parentId?void 0:p)},c=(f,u,p={replace:!1})=>{s(h=>h.map(x=>{if(x.id===f){let w=typeof u=="function"?u(x):u;return p.replace&&Js(w)?w:{...x,...w}}return x}))},d=(f,u,p={replace:!1})=>{a(h=>h.map(x=>{if(x.id===f){let w=typeof u=="function"?u(x):u;return p.replace&&Ch(w)?w:{...x,...w}}return x}))};return{getNodes:()=>t.getState().nodes.map(f=>({...f})),getNode:f=>i(f)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:f=[]}=t.getState();return f.map(u=>({...u}))},getEdge:f=>t.getState().edgeLookup.get(f),setNodes:s,setEdges:a,addNodes:f=>{let u=Array.isArray(f)?f:[f];n.nodeQueue.push(p=>[...p,...u])},addEdges:f=>{let u=Array.isArray(f)?f:[f];n.edgeQueue.push(p=>[...p,...u])},toObject:()=>{let{nodes:f=[],edges:u=[],transform:p}=t.getState(),[h,x,w]=p;return{nodes:f.map(y=>({...y})),edges:u.map(y=>({...y})),viewport:{x:h,y:x,zoom:w}}},deleteElements:async({nodes:f=[],edges:u=[]})=>{let{nodes:p,edges:h,onNodesDelete:x,onEdgesDelete:w,triggerNodeChanges:y,triggerEdgeChanges:v,onDelete:g,onBeforeDelete:b}=t.getState(),{nodes:E,edges:S}=await ts({nodesToRemove:f,edgesToRemove:u,nodes:p,edges:h,onBeforeDelete:b}),k=S.length>0,$=E.length>0;if(k){let A=S.map(js);w?.(S),v(A)}if($){let A=E.map(js);x?.(E),y(A)}return($||k)&&g?.({nodes:E,edges:S}),{deletedNodes:E,deletedEdges:S}},getIntersectingNodes:(f,u=!0,p)=>{let h=Jo(f),x=h?f:l(f),w=p!==void 0;if(!x)return[];let{nodeOrigin:y}=t.getState();return(p||t.getState().nodes).filter(v=>{let g=t.getState().nodeLookup.get(v.id);if(g&&!h&&(v.id===f.id||!g.internals.positionAbsolute))return!1;let b=kt(w?v:g,y),E=Gt(b,x);return u&&E>0||E>=b.width*b.height||E>=x.width*x.height})},isNodeIntersecting:(f,u,p=!0)=>{let x=Jo(f)?f:l(f);if(!x)return!1;let w=Gt(x,u);return p&&w>0||w>=u.width*u.height||w>=x.width*x.height},updateNode:c,updateNodeData:(f,u,p={replace:!1})=>{c(f,h=>{let x=typeof u=="function"?u(h):u;return p.replace?{...h,data:x}:{...h,data:{...h.data,...x}}},p)},updateEdge:d,updateEdgeData:(f,u,p={replace:!1})=>{d(f,h=>{let x=typeof u=="function"?u(h):u;return p.replace?{...h,data:x}:{...h,data:{...h.data,...x}}},p)},getNodesBounds:f=>{let{nodeLookup:u,nodeOrigin:p}=t.getState();return Uo(f,{nodeLookup:u,nodeOrigin:p})},getHandleConnections:({type:f,id:u,nodeId:p})=>Array.from(t.getState().connectionLookup.get(`${p}-${f}${u?`-${u}`:""}`)?.values()??[]),getNodeConnections:({type:f,handleId:u,nodeId:p})=>Array.from(t.getState().connectionLookup.get(`${p}${f?u?`-${f}-${u}`:`-${f}`:""}`)?.values()??[]),fitView:async f=>{let u=t.getState().fitViewResolver??rs();return t.setState({fitViewQueued:!0,fitViewOptions:f,fitViewResolver:u}),n.nodeQueue.push(p=>[...p]),u.promise}}},[]);return(0,z.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var ta=e=>e.selected,zh=typeof window<"u"?window:void 0;function Ph({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=de(),{deleteElements:o}=Jt(),r=jt(e,{actInsideInputWithModifier:!1}),i=jt(t,{target:zh});(0,z.useEffect)(()=>{if(r){let{edges:s,nodes:a}=n.getState();o({nodes:a.filter(ta),edges:s.filter(ta)}),n.setState({nodesSelectionActive:!1})}},[r]),(0,z.useEffect)(()=>{n.setState({multiSelectionActive:i})},[i])}function $h(e){let t=de();(0,z.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=$n(e.current);(o.height===0||o.width===0)&&t.getState().onError?.("004",xe.error004()),t.setState({width:o.width||500,height:o.height||500})};if(e.current){n(),window.addEventListener("resize",n);let o=new ResizeObserver(()=>n());return o.observe(e.current),()=>{window.removeEventListener("resize",n),o.disconnect()}}},[])}var Gn={position:"absolute",width:"100%",height:"100%",top:0,left:0},Rh=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function Th({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:s=He.Free,zoomOnDoubleClick:a=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:d,minZoom:f,maxZoom:u,zoomActivationKeyCode:p,preventScrolling:h=!0,children:x,noWheelClassName:w,noPanClassName:y,onViewportChange:v,isControlledViewport:g,paneClickDistance:b,selectionOnDrag:E}){let S=de(),k=(0,z.useRef)(null),{userSelectionActive:$,lib:A,connectionInProgress:V}=ae(Rh,ue),T=jt(p),F=(0,z.useRef)();$h(k);let H=(0,z.useCallback)(m=>{v?.({x:m[0],y:m[1],zoom:m[2]}),g||S.setState({transform:m})},[v,g]);return(0,z.useEffect)(()=>{if(k.current){F.current=Ns({domNode:k.current,minZoom:f,maxZoom:u,translateExtent:d,viewport:c,onDraggingChange:M=>S.setState(D=>D.paneDragging===M?D:{paneDragging:M}),onPanZoomStart:(M,D)=>{let{onViewportChangeStart:R,onMoveStart:B}=S.getState();B?.(M,D),R?.(D)},onPanZoom:(M,D)=>{let{onViewportChange:R,onMove:B}=S.getState();B?.(M,D),R?.(D)},onPanZoomEnd:(M,D)=>{let{onViewportChangeEnd:R,onMoveEnd:B}=S.getState();B?.(M,D),R?.(D)}});let{x:m,y:_,zoom:N}=F.current.getViewport();return S.setState({panZoom:F.current,transform:[m,_,N],domNode:k.current.closest(".react-flow")}),()=>{F.current?.destroy()}}},[]),(0,z.useEffect)(()=>{F.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:s,zoomOnDoubleClick:a,panOnDrag:l,zoomActivationKeyPressed:T,preventScrolling:h,noPanClassName:y,userSelectionActive:$,noWheelClassName:w,lib:A,onTransformChange:H,connectionInProgress:V,selectionOnDrag:E,paneClickDistance:b})},[e,t,n,o,r,i,s,a,l,T,h,y,$,w,A,H,V,E,b]),(0,P.jsx)("div",{className:"react-flow__renderer",ref:k,style:Gn,children:x})}var Oh=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function Hh(){let{userSelectionActive:e,userSelectionRect:t}=ae(Oh,ue);return e&&t?(0,P.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var mr=(e,t)=>n=>{n.target===t.current&&e?.(n)},Lh=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function Bh({isSelecting:e,selectionKeyPressed:t,selectionMode:n=st.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:s,onSelectionStart:a,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:d,onPaneScroll:f,onPaneMouseEnter:u,onPaneMouseMove:p,onPaneMouseLeave:h,children:x}){let w=(0,z.useRef)(0),y=de(),{userSelectionActive:v,elementsSelectable:g,dragging:b,panBy:E,autoPanSpeed:S}=ae(Lh,ue),k=g&&(e||v),$=(0,z.useRef)(null),A=(0,z.useRef)(),V=(0,z.useRef)(new Set),T=(0,z.useRef)(new Set),F=(0,z.useRef)(!1),H=(0,z.useRef)(!1),m=(0,z.useRef)({x:0,y:0}),_=(0,z.useRef)(!1),N=O=>{if(H.current||F.current||y.getState().connection.inProgress){H.current=!1,F.current=!1;return}let{connectionClickStartHandle:q,connection:ne,onClickConnectEnd:ee,resetSelectedElements:U}=y.getState();if(q){let j=structuredClone(ne);delete j.inProgress,j.toPosition=j.toHandle?j.toHandle.position:null,ee?.(O.nativeEvent,j),y.setState({connectionClickStartHandle:null})}c?.(O),U(),y.setState({nodesSelectionActive:!1})},M=O=>{if(Array.isArray(o)&&o?.includes(2)){O.preventDefault();return}d?.(O)},D=f?O=>f(O):void 0,R=O=>{H.current&&(O.stopPropagation(),H.current=!1)},B=O=>{if(O.pointerType==="touch"&&o!==!1&&!t)return;let{domNode:q,transform:ne}=y.getState();if(A.current=q?.getBoundingClientRect(),!A.current)return;let ee=O.target===$.current;if(!ee&&!!O.target.closest(".nokey")||!e||!(s&&ee||t)||O.button!==0||!O.isPrimary)return;O.target?.setPointerCapture?.(O.pointerId),H.current=!1;let{x:re,y:ie}=ve(O.nativeEvent,A.current),le=Mt({x:re,y:ie},ne);y.setState({userSelectionRect:{width:0,height:0,startX:le.x,startY:le.y,x:re,y:ie}}),ee||(O.stopPropagation(),O.preventDefault())};function L(O,q){let{userSelectionRect:ne}=y.getState();if(!ne)return;let{transform:ee,nodeLookup:U,edgeLookup:j,connectionLookup:re,triggerNodeChanges:ie,triggerEdgeChanges:le,defaultEdgeOptions:I}=y.getState(),X={x:ne.startX,y:ne.startY},{x:Q,y:oe}=lt(X,ee),ce={startX:X.x,startY:X.y,x:O<Q?O:Q,y:q<oe?q:oe,width:Math.abs(O-Q),height:Math.abs(q-oe)},ge=V.current,Ge=T.current;V.current=new Set(Dn(U,ce,ee,n===st.Partial,!0).map(Se=>Se.id)),T.current=new Set;let Ue=I?.selectable??!0;for(let Se of V.current){let Ae=re.get(Se);if(Ae)for(let{edgeId:ze}of Ae.values()){let Qe=j.get(ze);Qe&&(Qe.selectable??Ue)&&T.current.add(ze)}}if(!or(ge,V.current)){let Se=At(U,V.current);ie(Se)}if(!or(Ge,T.current)){let Se=At(j,T.current);le(Se)}y.setState({userSelectionRect:ce,userSelectionActive:!0,nodesSelectionActive:!1})}function W(){if(!r||!A.current)return;let[O,q]=An(m.current,A.current,S);E({x:O,y:q}).then(ne=>{if(!H.current||!ne){w.current=requestAnimationFrame(W);return}let{x:ee,y:U}=m.current;L(ee,U),w.current=requestAnimationFrame(W)})}let J=()=>{cancelAnimationFrame(w.current),w.current=0,_.current=!1};(0,z.useEffect)(()=>()=>J(),[]);let Z=O=>{let{userSelectionRect:q,transform:ne,resetSelectedElements:ee}=y.getState();if(!A.current||!q)return;let{x:U,y:j}=ve(O.nativeEvent,A.current);m.current={x:U,y:j};let re=lt({x:q.startX,y:q.startY},ne);if(!H.current){let ie=t?0:i;if(Math.hypot(U-re.x,j-re.y)<=ie)return;ee(),a?.(O)}H.current=!0,_.current||(W(),_.current=!0),L(U,j)},Y=O=>{if(!k){O.target===$.current&&y.getState().connection.inProgress&&(F.current=!0);return}O.button===0&&(O.target?.releasePointerCapture?.(O.pointerId),!v&&O.target===$.current&&y.getState().userSelectionRect&&N?.(O),y.setState({userSelectionActive:!1,userSelectionRect:null}),H.current&&(l?.(O),y.setState({nodesSelectionActive:V.current.size>0})),J())},te=O=>{O.target?.releasePointerCapture?.(O.pointerId),J()},G=o===!0||Array.isArray(o)&&o.includes(0);return(0,P.jsxs)("div",{className:fe(["react-flow__pane",{draggable:G,dragging:b,selection:e}]),onClick:k?void 0:mr(N,$),onContextMenu:mr(M,$),onWheel:mr(D,$),onPointerEnter:k?void 0:u,onPointerMove:k?Z:p,onPointerUp:Y,onPointerCancel:k?te:void 0,onPointerDownCapture:k?B:void 0,onClickCapture:k?R:void 0,onPointerLeave:h,ref:$,style:Gn,children:[x,(0,P.jsx)(Hh,{})]})}function wr({id:e,store:t,unselect:n=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:s,nodeLookup:a,onError:l}=t.getState(),c=a.get(e);if(!c){l?.("012",xe.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&s)&&(i({nodes:[c],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function Na({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:s}){let a=de(),[l,c]=(0,z.useState)(!1),d=(0,z.useRef)();return(0,z.useEffect)(()=>{if(!t)return d.current=ys({getStoreItems:()=>a.getState(),onNodeMouseDown:f=>{wr({id:f,store:a,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{d.current?.destroy(),d.current=void 0}},[t,a,e]),(0,z.useEffect)(()=>{t||!e.current||!d.current||d.current.update({noDragClassName:n,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:s})},[n,o,t,i,e,r,s]),l}var Vh=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function ka(){let e=de();return(0,z.useCallback)(n=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:s,onError:a,updateNodePositions:l,nodeLookup:c,nodeOrigin:d}=e.getState(),f=new Map,u=Vh(s),p=r?i[0]:5,h=r?i[1]:5,x=n.direction.x*p*n.factor,w=n.direction.y*h*n.factor;for(let[,y]of c){if(!u(y))continue;let v={x:y.internals.positionAbsolute.x+x,y:y.internals.positionAbsolute.y+w};r&&(v=Ct(v,i));let{position:g,positionAbsolute:b}=Qo({nodeId:y.id,nextPosition:v,nodeLookup:c,nodeExtent:o,nodeOrigin:d,onError:a});y.position=g,y.internals.positionAbsolute=b,f.set(y.id,y)}l(f)},[])}var br=(0,z.createContext)(null),Fh=br.Provider;br.Consumer;var Ca=()=>(0,z.useContext)(br),Wh=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),Ma=(0,z.createContext)(null);function Xh({children:e}){let t=ae(Wh,ue);return(0,P.jsx)(Ma.Provider,{value:t,children:e})}function Yh(){let e=(0,z.useContext)(Ma);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var Zh={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},qh=(e,t,n)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:s}=o,{fromHandle:a,toHandle:l,isValid:c}=s;if(!a&&!r)return Zh;let d=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:a?.nodeId===e&&a?.id===t&&a?.type===n,connectingTo:d,clickConnecting:r?.nodeId===e&&r?.id===t&&r?.type===n,isPossibleEndHandle:i===Xe.Strict?a?.type!==n:e!==a?.nodeId||t!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:d&&c}};function Kh({type:e="source",position:t=K.Top,isValidConnection:n,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:s,onConnect:a,children:l,className:c,onMouseDown:d,onTouchStart:f,...u},p){let h=s||null,x=e==="target",w=de(),y=Ca(),{connectOnClick:v,noPanClassName:g,rfId:b}=Yh(),{connectingFrom:E,connectingTo:S,clickConnecting:k,isPossibleEndHandle:$,connectionInProcess:A,clickConnectionInProcess:V,valid:T}=ae(qh(y,h,e),ue);y||w.getState().onError?.("010",xe.error010());let F=_=>{let{defaultEdgeOptions:N,onConnect:M,hasDefaultEdges:D}=w.getState(),R={...N,..._};if(D){let{edges:B,setEdges:L,onError:W}=w.getState();L(xr(R,B,{onError:W}))}M?.(R),a?.(R)},H=_=>{if(!y)return;let N=ar(_.nativeEvent);if(r&&(N&&_.button===0||!N)){let M=w.getState();Vn.onPointerDown(_.nativeEvent,{handleDomNode:_.currentTarget,autoPanOnConnect:M.autoPanOnConnect,connectionMode:M.connectionMode,connectionRadius:M.connectionRadius,domNode:M.domNode,nodeLookup:M.nodeLookup,lib:M.lib,isTarget:x,handleId:h,nodeId:y,flowId:M.rfId,panBy:M.panBy,cancelConnection:M.cancelConnection,onConnectStart:M.onConnectStart,onConnectEnd:(...D)=>w.getState().onConnectEnd?.(...D),updateConnection:M.updateConnection,onConnect:F,isValidConnection:n||((...D)=>w.getState().isValidConnection?.(...D)??!0),getTransform:()=>w.getState().transform,getFromHandle:()=>w.getState().connection.fromHandle,autoPanSpeed:M.autoPanSpeed,dragThreshold:M.connectionDragThreshold})}N?d?.(_):f?.(_)},m=_=>{let{onClickConnectStart:N,onClickConnectEnd:M,connectionClickStartHandle:D,connectionMode:R,isValidConnection:B,lib:L,rfId:W,nodeLookup:J,connection:Z}=w.getState();if(!y||!D&&!r)return;if(!D){N?.(_.nativeEvent,{nodeId:y,handleId:h,handleType:e}),w.setState({connectionClickStartHandle:{nodeId:y,type:e,id:h}});return}let Y=ir(_.target),te=n||B,{connection:G,isValid:O}=Vn.isValid(_.nativeEvent,{handle:{nodeId:y,id:h,type:e},connectionMode:R,fromNodeId:D.nodeId,fromHandleId:D.id||null,fromType:D.type,isValidConnection:te,flowId:W,doc:Y,lib:L,nodeLookup:J});O&&G&&F(G);let q=structuredClone(Z);delete q.inProgress,q.toPosition=q.toHandle?q.toHandle.position:null,M?.(_,q),w.setState({connectionClickStartHandle:null})};return(0,P.jsx)("div",{"data-handleid":h,"data-nodeid":y,"data-handlepos":t,"data-id":`${b}-${y}-${h}-${e}`,className:fe(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",g,c,{source:!x,target:x,connectable:o,connectablestart:r,connectableend:i,clickconnecting:k,connectingfrom:E,connectingto:S,valid:T,connectionindicator:o&&(!A||$)&&(A||V?i:r)}]),onMouseDown:H,onTouchStart:H,onClick:v?m:void 0,ref:p,...u,children:l})}var Le=(0,z.memo)(_a(Kh));function Gh({data:e,isConnectable:t,sourcePosition:n=K.Bottom}){return(0,P.jsxs)(P.Fragment,{children:[e?.label,(0,P.jsx)(Le,{type:"source",position:n,isConnectable:t})]})}function Uh({data:e,isConnectable:t,targetPosition:n=K.Top,sourcePosition:o=K.Bottom}){return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Le,{type:"target",position:n,isConnectable:t}),e?.label,(0,P.jsx)(Le,{type:"source",position:o,isConnectable:t})]})}function Qh(){return null}function jh({data:e,isConnectable:t,targetPosition:n=K.Top}){return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Le,{type:"target",position:n,isConnectable:t}),e?.label]})}var Zn={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},na={input:Gh,default:Uh,output:jh,group:Qh};function Jh(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var eg=e=>{let{width:t,height:n,x:o,y:r}=Nt(e.nodeLookup,{filter:i=>!!i.selected});return{width:be(t)?t:null,height:be(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function tg({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let o=de(),{width:r,height:i,transformString:s,userSelectionActive:a}=ae(eg,ue),l=ka(),c=(0,z.useRef)(null);(0,z.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let d=!a&&r!==null&&i!==null;if(Na({nodeRef:c,disabled:!d}),!d)return null;let f=e?p=>{let h=o.getState().nodes.filter(x=>x.selected);e(p,h)}:void 0,u=p=>{Object.prototype.hasOwnProperty.call(Zn,p.key)&&(p.preventDefault(),l({direction:Zn[p.key],factor:p.shiftKey?4:1}))};return(0,P.jsx)("div",{className:fe(["react-flow__nodesselection","react-flow__container",t]),style:{transform:s},children:(0,P.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:f,tabIndex:n?void 0:-1,onKeyDown:n?void 0:u,style:{width:r,height:i}})})}var oa=typeof window<"u"?window:void 0,ng=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Ia({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,paneClickDistance:a,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:d,selectionMode:f,onSelectionStart:u,onSelectionEnd:p,multiSelectionKeyCode:h,panActivationKeyCode:x,zoomActivationKeyCode:w,elementsSelectable:y,zoomOnScroll:v,zoomOnPinch:g,panOnScroll:b,panOnScrollSpeed:E,panOnScrollMode:S,zoomOnDoubleClick:k,panOnDrag:$,autoPanOnSelection:A,defaultViewport:V,translateExtent:T,minZoom:F,maxZoom:H,preventScrolling:m,onSelectionContextMenu:_,noWheelClassName:N,noPanClassName:M,disableKeyboardA11y:D,onViewportChange:R,isControlledViewport:B}){let{nodesSelectionActive:L,userSelectionActive:W}=ae(ng,ue),J=jt(c,{target:oa}),Z=jt(x,{target:oa}),Y=Z||$,te=Z||b,G=d&&Y!==!0,O=J||W||G;return Ph({deleteKeyCode:l,multiSelectionKeyCode:h}),(0,P.jsx)(Th,{onPaneContextMenu:i,elementsSelectable:y,zoomOnScroll:v,zoomOnPinch:g,panOnScroll:te,panActivationKeyPressed:Z,panOnScrollSpeed:E,panOnScrollMode:S,zoomOnDoubleClick:k,panOnDrag:!J&&Y,defaultViewport:V,translateExtent:T,minZoom:F,maxZoom:H,zoomActivationKeyCode:w,preventScrolling:m,noWheelClassName:N,noPanClassName:M,onViewportChange:R,isControlledViewport:B,paneClickDistance:a,selectionOnDrag:G,children:(0,P.jsxs)(Bh,{onSelectionStart:u,onSelectionEnd:p,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,panOnDrag:Y,autoPanOnSelection:A,isSelecting:!!O,selectionMode:f,selectionKeyPressed:J,paneClickDistance:a,selectionOnDrag:G,children:[e,L&&(0,P.jsx)(tg,{onSelectionContextMenu:_,noPanClassName:M,disableKeyboardA11y:D})]})})}Ia.displayName="FlowRenderer";var og=(0,z.memo)(Ia),rg=e=>t=>e?Dn(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function ig(e){return ae((0,z.useCallback)(rg(e),[e]),ue)}var sg=e=>e.updateNodeInternals;function ag(){let e=ae(sg),[t]=(0,z.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let o=new Map;n.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,z.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function lg({node:e,nodeType:t,hasDimensions:n,resizeObserver:o}){let r=de(),i=(0,z.useRef)(null),s=(0,z.useRef)(null),a=(0,z.useRef)(e.sourcePosition),l=(0,z.useRef)(e.targetPosition),c=(0,z.useRef)(t),d=n&&!!e.internals.handleBounds;return(0,z.useEffect)(()=>{i.current&&!e.hidden&&(!d||s.current!==i.current)&&(s.current&&o?.unobserve(s.current),o?.observe(i.current),s.current=i.current)},[d,e.hidden]),(0,z.useEffect)(()=>()=>{s.current&&(o?.unobserve(s.current),s.current=null)},[]),(0,z.useEffect)(()=>{if(i.current){let f=c.current!==t,u=a.current!==e.sourcePosition,p=l.current!==e.targetPosition;(f||u||p)&&(c.current=t,a.current=e.sourcePosition,l.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),i}function cg({id:e,onClick:t,onMouseEnter:n,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:s,nodesDraggable:a,elementsSelectable:l,nodesConnectable:c,nodesFocusable:d,resizeObserver:f,noDragClassName:u,noPanClassName:p,disableKeyboardA11y:h,rfId:x,nodeTypes:w,nodeClickDistance:y,onError:v}){let{node:g,internals:b,isParent:E}=ae(O=>{let q=O.nodeLookup.get(e),ne=O.parentLookup.has(e);return{node:q,internals:q.internals,isParent:ne}},ue),S=g.type||"default",k=w?.[S]||na[S];k===void 0&&(v?.("003",xe.error003(S)),S="default",k=w?.default||na.default);let $=!!(g.draggable||a&&typeof g.draggable>"u"),A=!!(g.selectable||l&&typeof g.selectable>"u"),V=!!(g.connectable||c&&typeof g.connectable>"u"),T=!!(g.focusable||d&&typeof g.focusable>"u"),F=de(),H=tr(g),m=lg({node:g,nodeType:S,hasDimensions:H,resizeObserver:f}),_=Na({nodeRef:m,disabled:g.hidden||!$,noDragClassName:u,handleSelector:g.dragHandle,nodeId:e,isSelectable:A,nodeClickDistance:y}),N=ka();if(g.hidden)return null;let M=_e(g),D=Jh(g),R=A||$||t||n||o||r,B=n?O=>n(O,{...b.userNode}):void 0,L=o?O=>o(O,{...b.userNode}):void 0,W=r?O=>r(O,{...b.userNode}):void 0,J=i?O=>i(O,{...b.userNode}):void 0,Z=s?O=>s(O,{...b.userNode}):void 0,Y=O=>{let{selectNodesOnDrag:q,nodeDragThreshold:ne}=F.getState();A&&(!q||!$||ne>0)&&wr({id:e,store:F,nodeRef:m}),t&&t(O,{...b.userNode})},te=O=>{if(!(sr(O.nativeEvent)||h)){if(Yo.includes(O.key)&&A){let q=O.key==="Escape";wr({id:e,store:F,unselect:q,nodeRef:m})}else if($&&g.selected&&Object.prototype.hasOwnProperty.call(Zn,O.key)){O.preventDefault();let{ariaLabelConfig:q}=F.getState();F.setState({ariaLiveMessage:q["node.a11yDescription.ariaLiveMessage"]({direction:O.key.replace("Arrow","").toLowerCase(),x:~~b.positionAbsolute.x,y:~~b.positionAbsolute.y})}),N({direction:Zn[O.key],factor:O.shiftKey?4:1})}}},G=()=>{if(h||!m.current?.matches(":focus-visible"))return;let{transform:O,width:q,height:ne,autoPanOnNodeFocus:ee,setCenter:U}=F.getState();if(!ee)return;Dn(new Map([[e,g]]),{x:0,y:0,width:q,height:ne},O,!0).length>0||U(g.position.x+M.width/2,g.position.y+M.height/2,{zoom:O[2]})};return(0,P.jsx)("div",{className:fe(["react-flow__node",`react-flow__node-${S}`,{[p]:$},g.className,{selected:g.selected,selectable:A,parent:E,draggable:$,dragging:_}]),ref:m,style:{zIndex:b.z,transform:`translate(${b.positionAbsolute.x}px,${b.positionAbsolute.y}px)`,pointerEvents:R?"all":"none",visibility:H?"visible":"hidden",...g.style,...D},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:B,onMouseMove:L,onMouseLeave:W,onContextMenu:J,onClick:Y,onDoubleClick:Z,onKeyDown:T?te:void 0,tabIndex:T?0:void 0,onFocus:T?G:void 0,role:g.ariaRole??(T?"group":void 0),"aria-roledescription":"node","aria-describedby":h?void 0:`${ma}-${x}`,"aria-label":g.ariaLabel,...g.domAttributes,children:(0,P.jsx)(Fh,{value:e,children:(0,P.jsx)(k,{id:e,data:g.data,type:S,positionAbsoluteX:b.positionAbsolute.x,positionAbsoluteY:b.positionAbsolute.y,selected:g.selected??!1,selectable:A,draggable:$,deletable:g.deletable??!0,isConnectable:V,sourcePosition:g.sourcePosition,targetPosition:g.targetPosition,dragging:_,dragHandle:g.dragHandle,zIndex:b.z,parentId:g.parentId,...M})})})}var dg=(0,z.memo)(cg),ug=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Da(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,onError:r}=ae(ug,ue),i=ig(e.onlyRenderVisibleElements),s=ag();return(0,P.jsx)("div",{className:"react-flow__nodes",style:Gn,children:i.map(a=>(0,P.jsx)(dg,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:s,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}Da.displayName="NodeRenderer";var fg=(0,z.memo)(Da);function pg(e){return ae((0,z.useCallback)(n=>{if(!e)return n.edges.map(r=>r.id);let o=[];if(n.width&&n.height)for(let r of n.edges){let i=n.nodeLookup.get(r.source),s=n.nodeLookup.get(r.target);i&&s&&as({sourceNode:i,targetNode:s,width:n.width,height:n.height,transform:n.transform})&&o.push(r.id)}return o},[e]),ue)}var hg=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,P.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},gg=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,P.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},ra={[_t.Arrow]:hg,[_t.ArrowClosed]:gg};function mg(e){let t=de();return(0,z.useMemo)(()=>Object.prototype.hasOwnProperty.call(ra,e)?ra[e]:(t.getState().onError?.("009",xe.error009(e)),null),[e])}var yg=({id:e,type:t,color:n,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:s,orient:a="auto-start-reverse"})=>{let l=mg(t);return l?(0,P.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:a,refX:"0",refY:"0",children:(0,P.jsx)(l,{color:n,strokeWidth:s})}):null},Aa=({defaultColor:e,rfId:t})=>{let n=ae(i=>i.edges),o=ae(i=>i.defaultEdgeOptions),r=(0,z.useMemo)(()=>ds(n,{id:t,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[n,o,t,e]);return r.length?(0,P.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,P.jsx)("defs",{children:r.map(i=>(0,P.jsx)(yg,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};Aa.displayName="MarkerDefinitions";var wg=(0,z.memo)(Aa);function za({x:e,y:t,label:n,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:s=[2,4],labelBgBorderRadius:a=2,children:l,className:c,...d}){let[f,u]=(0,z.useState)({x:1,y:0,width:0,height:0}),p=fe(["react-flow__edge-textwrapper",c]),h=(0,z.useRef)(null);return(0,z.useEffect)(()=>{if(h.current){let x=h.current.getBBox();u({x:x.x,y:x.y,width:x.width,height:x.height})}},[n]),n?(0,P.jsxs)("g",{transform:`translate(${e-f.width/2} ${t-f.height/2})`,className:p,visibility:f.width?"visible":"hidden",...d,children:[r&&(0,P.jsx)("rect",{width:f.width+2*s[0],x:-s[0],y:-s[1],height:f.height+2*s[1],className:"react-flow__edge-textbg",style:i,rx:a,ry:a}),(0,P.jsx)("text",{className:"react-flow__edge-text",y:f.height/2,dy:"0.3em",ref:h,style:o,children:n}),l]}):null}za.displayName="EdgeText";var xg=(0,z.memo)(za);function Un({path:e,labelX:t,labelY:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l,interactionWidth:c=20,...d}){return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)("path",{...d,d:e,fill:"none",className:fe(["react-flow__edge-path",d.className])}),c?(0,P.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,o&&be(t)&&be(n)?(0,P.jsx)(xg,{x:t,y:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l}):null]})}function ia({pos:e,x1:t,y1:n,x2:o,y2:r}){return e===K.Left||e===K.Right?[.5*(t+o),n]:[t,.5*(n+r)]}function Pa({sourceX:e,sourceY:t,sourcePosition:n=K.Bottom,targetX:o,targetY:r,targetPosition:i=K.Top}){let[s,a]=ia({pos:n,x1:e,y1:t,x2:o,y2:r}),[l,c]=ia({pos:i,x1:o,y1:r,x2:e,y2:t}),[d,f,u,p]=Rn({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:s,sourceControlY:a,targetControlX:l,targetControlY:c});return[`M${e},${t} C${s},${a} ${l},${c} ${o},${r}`,d,f,u,p]}function $a(e){return(0,z.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s,targetPosition:a,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:h,markerEnd:x,markerStart:w,interactionWidth:y})=>{let[v,g,b]=Pa({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a}),E=e.isInternal?void 0:t;return(0,P.jsx)(Un,{id:E,path:v,labelX:g,labelY:b,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:h,markerEnd:x,markerStart:w,interactionWidth:y})})}var bg=$a({isInternal:!1}),Ra=$a({isInternal:!0});bg.displayName="SimpleBezierEdge";Ra.displayName="SimpleBezierEdgeInternal";function Ta(e){return(0,z.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,sourcePosition:p=K.Bottom,targetPosition:h=K.Top,markerEnd:x,markerStart:w,pathOptions:y,interactionWidth:v})=>{let[g,b,E]=Qt({sourceX:n,sourceY:o,sourcePosition:p,targetX:r,targetY:i,targetPosition:h,borderRadius:y?.borderRadius,offset:y?.offset,stepPosition:y?.stepPosition}),S=e.isInternal?void 0:t;return(0,P.jsx)(Un,{id:S,path:g,labelX:b,labelY:E,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:x,markerStart:w,interactionWidth:v})})}var Oa=Ta({isInternal:!1}),Ha=Ta({isInternal:!0});Oa.displayName="SmoothStepEdge";Ha.displayName="SmoothStepEdgeInternal";function La(e){return(0,z.memo)(({id:t,...n})=>{let o=e.isInternal?void 0:t;return(0,P.jsx)(Oa,{...n,id:o,pathOptions:(0,z.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var vg=La({isInternal:!1}),Ba=La({isInternal:!0});vg.displayName="StepEdge";Ba.displayName="StepEdgeInternal";function Va(e){return(0,z.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:p,markerStart:h,interactionWidth:x})=>{let[w,y,v]=On({sourceX:n,sourceY:o,targetX:r,targetY:i}),g=e.isInternal?void 0:t;return(0,P.jsx)(Un,{id:g,path:w,labelX:y,labelY:v,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:p,markerStart:h,interactionWidth:x})})}var _g=Va({isInternal:!1}),Fa=Va({isInternal:!0});_g.displayName="StraightEdge";Fa.displayName="StraightEdgeInternal";function Wa(e){return(0,z.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s=K.Bottom,targetPosition:a=K.Top,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:h,markerEnd:x,markerStart:w,pathOptions:y,interactionWidth:v})=>{let[g,b,E]=Tn({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a,curvature:y?.curvature}),S=e.isInternal?void 0:t;return(0,P.jsx)(Un,{id:S,path:g,labelX:b,labelY:E,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:h,markerEnd:x,markerStart:w,interactionWidth:v})})}var Sg=Wa({isInternal:!1}),Xa=Wa({isInternal:!0});Sg.displayName="BezierEdge";Xa.displayName="BezierEdgeInternal";var sa={default:Xa,straight:Fa,step:Ba,smoothstep:Ha,simplebezier:Ra},aa={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},Eg=(e,t,n)=>n===K.Left?e-t:n===K.Right?e+t:e,Ng=(e,t,n)=>n===K.Top?e-t:n===K.Bottom?e+t:e,la="react-flow__edgeupdater";function ca({position:e,centerX:t,centerY:n,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:s,type:a}){return(0,P.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:s,className:fe([la,`${la}-${a}`]),cx:Eg(t,o,e),cy:Ng(n,o,e),r:o,stroke:"transparent",fill:"transparent"})}function kg({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:o,sourceY:r,targetX:i,targetY:s,sourcePosition:a,targetPosition:l,onReconnect:c,onReconnectStart:d,onReconnectEnd:f,setReconnecting:u,setUpdateHover:p}){let h=de(),x=(b,E)=>{if(b.button!==0)return;let{autoPanOnConnect:S,domNode:k,connectionMode:$,connectionRadius:A,lib:V,onConnectStart:T,cancelConnection:F,nodeLookup:H,rfId:m,panBy:_,updateConnection:N}=h.getState(),M=E.type==="target",D=(L,W)=>{u(!1),f?.(L,n,E.type,W)},R=L=>c?.(n,L),B=(L,W)=>{u(!0),d?.(b,n,E.type),T?.(L,W)};Vn.onPointerDown(b.nativeEvent,{autoPanOnConnect:S,connectionMode:$,connectionRadius:A,domNode:k,handleId:E.id,nodeId:E.nodeId,nodeLookup:H,isTarget:M,edgeUpdaterType:E.type,lib:V,flowId:m,cancelConnection:F,panBy:_,isValidConnection:(...L)=>h.getState().isValidConnection?.(...L)??!0,onConnect:R,onConnectStart:B,onConnectEnd:(...L)=>h.getState().onConnectEnd?.(...L),onReconnectEnd:D,updateConnection:N,getTransform:()=>h.getState().transform,getFromHandle:()=>h.getState().connection.fromHandle,dragThreshold:h.getState().connectionDragThreshold,handleDomNode:b.currentTarget})},w=b=>x(b,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),y=b=>x(b,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),v=()=>p(!0),g=()=>p(!1);return(0,P.jsxs)(P.Fragment,{children:[(e===!0||e==="source")&&(0,P.jsx)(ca,{position:a,centerX:o,centerY:r,radius:t,onMouseDown:w,onMouseEnter:v,onMouseOut:g,type:"source"}),(e===!0||e==="target")&&(0,P.jsx)(ca,{position:l,centerX:i,centerY:s,radius:t,onMouseDown:y,onMouseEnter:v,onMouseOut:g,type:"target"})]})}function Cg({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:p,rfId:h,edgeTypes:x,noPanClassName:w,onError:y,disableKeyboardA11y:v}){let g=ae(U=>U.edgeLookup.get(e)),b=ae(U=>U.defaultEdgeOptions);g=b?{...b,...g}:g;let E=g.type||"default",S=x?.[E]||sa[E];S===void 0&&(y?.("011",xe.error011(E)),E="default",S=x?.default||sa.default);let k=!!(g.focusable||t&&typeof g.focusable>"u"),$=typeof f<"u"&&(g.reconnectable||n&&typeof g.reconnectable>"u"),A=!!(g.selectable||o&&typeof g.selectable>"u"),V=(0,z.useRef)(null),[T,F]=(0,z.useState)(!1),[H,m]=(0,z.useState)(!1),_=de(),{zIndex:N=g.zIndex,sourceX:M,sourceY:D,targetX:R,targetY:B,sourcePosition:L,targetPosition:W}=ae((0,z.useCallback)(U=>{let j=U.nodeLookup.get(g.source),re=U.nodeLookup.get(g.target);if(!j||!re)return aa;let ie=cs({id:e,sourceNode:j,targetNode:re,sourceHandle:g.sourceHandle||null,targetHandle:g.targetHandle||null,connectionMode:U.connectionMode,onError:y}),le=ss({selected:g.selected,zIndex:g.zIndex,sourceNode:j,targetNode:re,elevateOnSelect:U.elevateEdgesOnSelect,zIndexMode:U.zIndexMode});return{...ie||aa,zIndex:le}},[g.source,g.target,g.sourceHandle,g.targetHandle,g.selected,g.zIndex,y]),ue),J=(0,z.useMemo)(()=>g.markerStart?`url('#${Hn(g.markerStart,h)}')`:void 0,[g.markerStart,h]),Z=(0,z.useMemo)(()=>g.markerEnd?`url('#${Hn(g.markerEnd,h)}')`:void 0,[g.markerEnd,h]);if(g.hidden||M===null||D===null||R===null||B===null)return null;let Y=U=>{let{addSelectedEdges:j,unselectNodesAndEdges:re,multiSelectionActive:ie}=_.getState();A&&(_.setState({nodesSelectionActive:!1}),g.selected&&ie?(re({nodes:[],edges:[g]}),V.current?.blur()):j([e])),r&&r(U,g)},te=i?U=>{i(U,{...g})}:void 0,G=s?U=>{s(U,{...g})}:void 0,O=a?U=>{a(U,{...g})}:void 0,q=l?U=>{l(U,{...g})}:void 0,ne=c?U=>{c(U,{...g})}:void 0,ee=U=>{if(!v&&Yo.includes(U.key)&&A){let{unselectNodesAndEdges:j,addSelectedEdges:re}=_.getState();U.key==="Escape"?(V.current?.blur(),j({edges:[g]})):re([e])}};return(0,P.jsx)("svg",{style:{zIndex:N},children:(0,P.jsxs)("g",{className:fe(["react-flow__edge",`react-flow__edge-${E}`,g.className,w,{selected:g.selected,animated:g.animated,inactive:!A&&!r,updating:T,selectable:A}]),onClick:Y,onDoubleClick:te,onContextMenu:G,onMouseEnter:O,onMouseMove:q,onMouseLeave:ne,onKeyDown:k?ee:void 0,tabIndex:k?0:void 0,role:g.ariaRole??(k?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":g.ariaLabel===null?void 0:g.ariaLabel||`Edge from ${g.source} to ${g.target}`,"aria-describedby":k?`${ya}-${h}`:void 0,ref:V,...g.domAttributes,children:[!H&&(0,P.jsx)(S,{id:e,source:g.source,target:g.target,type:g.type,selected:g.selected,animated:g.animated,selectable:A,deletable:g.deletable??!0,label:g.label,labelStyle:g.labelStyle,labelShowBg:g.labelShowBg,labelBgStyle:g.labelBgStyle,labelBgPadding:g.labelBgPadding,labelBgBorderRadius:g.labelBgBorderRadius,sourceX:M,sourceY:D,targetX:R,targetY:B,sourcePosition:L,targetPosition:W,data:g.data,style:g.style,sourceHandleId:g.sourceHandle,targetHandleId:g.targetHandle,markerStart:J,markerEnd:Z,pathOptions:"pathOptions"in g?g.pathOptions:void 0,interactionWidth:g.interactionWidth}),$&&(0,P.jsx)(kg,{edge:g,isReconnectable:$,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:p,sourceX:M,sourceY:D,targetX:R,targetY:B,sourcePosition:L,targetPosition:W,setUpdateHover:F,setReconnecting:m})]})})}var Mg=(0,z.memo)(Cg),Ig=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Ya({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:s,onEdgeMouseEnter:a,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:d,reconnectRadius:f,onEdgeDoubleClick:u,onReconnectStart:p,onReconnectEnd:h,disableKeyboardA11y:x}){let{edgesFocusable:w,edgesReconnectable:y,elementsSelectable:v,onError:g}=ae(Ig,ue),b=pg(t);return(0,P.jsxs)("div",{className:"react-flow__edges",children:[(0,P.jsx)(wg,{defaultColor:e,rfId:n}),b.map(E=>(0,P.jsx)(Mg,{id:E,edgesFocusable:w,edgesReconnectable:y,elementsSelectable:v,noPanClassName:r,onReconnect:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,onClick:d,reconnectRadius:f,onDoubleClick:u,onReconnectStart:p,onReconnectEnd:h,rfId:n,onError:g,edgeTypes:o,disableKeyboardA11y:x},E))]})}Ya.displayName="EdgeRenderer";var Dg=(0,z.memo)(Ya),da=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function Ag({children:e}){let t=de(),n=(0,z.useRef)(null),[o]=(0,z.useState)(()=>t.getState().transform);return Sa(()=>{let r=null,i=()=>{let s=t.getState().transform;r&&s[0]===r[0]&&s[1]===r[1]&&s[2]===r[2]||(r=s,n.current&&(n.current.style.transform=da(s)))};return i(),t.subscribe(i)},[t]),(0,P.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:da(o)},children:e})}function zg(e){let t=Jt(),n=(0,z.useRef)(!1);(0,z.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var Pg=e=>e.panZoom?.syncViewport;function $g(e){let t=ae(Pg),n=de();return(0,z.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function ua(e){return e.connection.inProgress?{...e.connection,to:Mt(e.connection.to,e.transform)}:{...e.connection}}function Rg(e){return e?n=>{let o=ua(n);return e(o)}:ua}function Tg(e){let t=Rg(e);return ae(t,ue)}var Og=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function Hg({containerStyle:e,style:t,type:n,component:o}){let{nodesConnectable:r,width:i,height:s,isValid:a,inProgress:l}=ae(Og,ue);return!(i&&r&&l)?null:(0,P.jsx)("svg",{style:e,width:i,height:s,className:"react-flow__connectionline react-flow__container",children:(0,P.jsx)("g",{className:fe(["react-flow__connection",rr(a)]),children:(0,P.jsx)(Za,{style:t,type:n,CustomComponent:o,isValid:a})})})}var Za=({style:e,type:t=De.Bezier,CustomComponent:n,isValid:o})=>{let{inProgress:r,from:i,fromNode:s,fromHandle:a,fromPosition:l,to:c,toNode:d,toHandle:f,toPosition:u,pointer:p}=Tg();if(!r)return;if(n)return(0,P.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:s,fromHandle:a,fromX:i.x,fromY:i.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:u,connectionStatus:rr(o),toNode:d,toHandle:f,pointer:p});let h="",x={sourceX:i.x,sourceY:i.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:u};switch(t){case De.Bezier:[h]=Tn(x);break;case De.SimpleBezier:[h]=Pa(x);break;case De.Step:[h]=Qt({...x,borderRadius:0});break;case De.SmoothStep:[h]=Qt(x);break;default:[h]=On(x)}return(0,P.jsx)("path",{d:h,fill:"none",className:"react-flow__connection-path",style:e})};Za.displayName="ConnectionLine";var Lg={};function fa(e=Lg){let t=(0,z.useRef)(e),n=de();(0,z.useEffect)(()=>{},[e])}function Bg(){let e=de(),t=(0,z.useRef)(!1);(0,z.useEffect)(()=>{},[])}function qa({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,onSelectionContextMenu:f,onSelectionStart:u,onSelectionEnd:p,connectionLineType:h,connectionLineStyle:x,connectionLineComponent:w,connectionLineContainerStyle:y,selectionKeyCode:v,selectionOnDrag:g,selectionMode:b,multiSelectionKeyCode:E,panActivationKeyCode:S,zoomActivationKeyCode:k,deleteKeyCode:$,onlyRenderVisibleElements:A,elementsSelectable:V,defaultViewport:T,translateExtent:F,minZoom:H,maxZoom:m,preventScrolling:_,defaultMarkerColor:N,zoomOnScroll:M,zoomOnPinch:D,panOnScroll:R,panOnScrollSpeed:B,panOnScrollMode:L,zoomOnDoubleClick:W,panOnDrag:J,autoPanOnSelection:Z,onPaneClick:Y,onPaneMouseEnter:te,onPaneMouseMove:G,onPaneMouseLeave:O,onPaneScroll:q,onPaneContextMenu:ne,paneClickDistance:ee,nodeClickDistance:U,onEdgeContextMenu:j,onEdgeMouseEnter:re,onEdgeMouseMove:ie,onEdgeMouseLeave:le,reconnectRadius:I,onReconnect:X,onReconnectStart:Q,onReconnectEnd:oe,noDragClassName:ce,noWheelClassName:ge,noPanClassName:Ge,disableKeyboardA11y:Ue,nodeExtent:Se,rfId:Ae,viewport:ze,onViewportChange:Qe,nodesDraggable:jn}){return fa(e),fa(t),Bg(),zg(n),$g(ze),(0,P.jsx)(og,{onPaneClick:Y,onPaneMouseEnter:te,onPaneMouseMove:G,onPaneMouseLeave:O,onPaneContextMenu:ne,onPaneScroll:q,paneClickDistance:ee,deleteKeyCode:$,selectionKeyCode:v,selectionOnDrag:g,selectionMode:b,onSelectionStart:u,onSelectionEnd:p,multiSelectionKeyCode:E,panActivationKeyCode:S,zoomActivationKeyCode:k,elementsSelectable:V,zoomOnScroll:M,zoomOnPinch:D,zoomOnDoubleClick:W,panOnScroll:R,panOnScrollSpeed:B,panOnScrollMode:L,panOnDrag:J,autoPanOnSelection:Z,defaultViewport:T,translateExtent:F,minZoom:H,maxZoom:m,onSelectionContextMenu:f,preventScrolling:_,noDragClassName:ce,noWheelClassName:ge,noPanClassName:Ge,disableKeyboardA11y:Ue,onViewportChange:Qe,isControlledViewport:!!ze,children:(0,P.jsxs)(Ag,{children:[(0,P.jsx)(Dg,{edgeTypes:t,onEdgeClick:r,onEdgeDoubleClick:s,onReconnect:X,onReconnectStart:Q,onReconnectEnd:oe,onlyRenderVisibleElements:A,onEdgeContextMenu:j,onEdgeMouseEnter:re,onEdgeMouseMove:ie,onEdgeMouseLeave:le,reconnectRadius:I,defaultMarkerColor:N,noPanClassName:Ge,disableKeyboardA11y:Ue,rfId:Ae}),(0,P.jsx)(Hg,{style:x,type:h,component:w,containerStyle:y}),(0,P.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,P.jsx)(fg,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,nodeClickDistance:U,onlyRenderVisibleElements:A,noPanClassName:Ge,noDragClassName:ce,disableKeyboardA11y:Ue,nodeExtent:Se,rfId:Ae,nodesDraggable:jn}),(0,P.jsx)("div",{className:"react-flow__viewport-portal"})]})})}qa.displayName="GraphView";var Vg=(0,z.memo)(qa),Fg=er("React Flow","https://reactflow.dev/"),pa=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l=.5,maxZoom:c=2,nodeOrigin:d,nodeExtent:f,zIndexMode:u="basic"}={})=>{let p=new Map,h=new Map,x=new Map,w=new Map,y=o??t??[],v=n??e??[],g=d??[0,0],b=f??Et;pr(x,w,y);let{nodesInitialized:E}=Ln(v,p,h,{nodeOrigin:g,nodeExtent:b,zIndexMode:u}),S=[0,0,1];if(s&&r&&i){let k=Nt(p,{filter:T=>!!((T.width||T.initialWidth)&&(T.height||T.initialHeight))}),{x:$,y:A,zoom:V}=Ut(k,r,i,l,c,a?.padding??.1);S=[$,A,V]}return{rfId:"1",width:r??0,height:i??0,transform:S,nodes:v,nodesInitialized:E,nodeLookup:p,parentLookup:h,edges:y,edgeLookup:w,connectionLookup:x,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:Et,nodeExtent:b,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:Xe.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:g,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:s??!1,fitViewOptions:a,fitViewResolver:null,connection:{...qo},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:Fg,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:Zo,zIndexMode:u,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},Wg=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u})=>Fs((p,h)=>{async function x(){let{nodeLookup:w,panZoom:y,fitViewOptions:v,fitViewResolver:g,width:b,height:E,minZoom:S,maxZoom:k}=h();y&&(await es({nodes:w,width:b,height:E,panZoom:y,minZoom:S,maxZoom:k},v),g?.resolve(!0),p({fitViewResolver:null}))}return{...pa({nodes:e,edges:t,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,defaultNodes:n,defaultEdges:o,zIndexMode:u}),setNodes:w=>{let{nodeLookup:y,parentLookup:v,nodeOrigin:g,nodeExtent:b,elevateNodesOnSelect:E,fitViewQueued:S,zIndexMode:k,nodesSelectionActive:$}=h(),{nodesInitialized:A,hasSelectedNodes:V}=Ln(w,y,v,{nodeOrigin:g,nodeExtent:b,elevateNodesOnSelect:E,checkEquality:!0,zIndexMode:k}),T=$&&V;S&&A?(x(),p({nodes:w,nodesInitialized:A,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:T})):p({nodes:w,nodesInitialized:A,nodesSelectionActive:T})},setEdges:w=>{let{connectionLookup:y,edgeLookup:v}=h();pr(y,v,w),p({edges:w})},setDefaultNodesAndEdges:(w,y)=>{if(w){let{setNodes:v}=h();v(w),p({hasDefaultNodes:!0})}if(y){let{setEdges:v}=h();v(y),p({hasDefaultEdges:!0})}},updateNodeInternals:w=>{let{triggerNodeChanges:y,nodeLookup:v,parentLookup:g,domNode:b,nodeOrigin:E,nodeExtent:S,debug:k,fitViewQueued:$,zIndexMode:A}=h(),{changes:V,updatedInternals:T}=hs(w,v,g,b,E,S,A);T&&(fs(v,g,{nodeOrigin:E,nodeExtent:S,zIndexMode:A}),$?(x(),p({fitViewQueued:!1,fitViewOptions:void 0})):p({}),V?.length>0&&(k&&console.log("React Flow: trigger node changes",V),y?.(V)))},updateNodePositions:(w,y=!1)=>{let v=[],g=[],{nodeLookup:b,triggerNodeChanges:E,connection:S,updateConnection:k,onNodesChangeMiddlewareMap:$}=h();for(let[A,V]of w){let T=b.get(A),F=!!(T?.expandParent&&T?.parentId&&V?.position),H={id:A,type:"position",position:F?{x:Math.max(0,V.position.x),y:Math.max(0,V.position.y)}:V.position,dragging:y};if(T&&S.inProgress&&S.fromNode.id===T.id){let m=Ye(T,S.fromHandle,K.Left,!0);k({...S,from:m})}F&&T.parentId&&v.push({id:A,parentId:T.parentId,rect:{...V.internals.positionAbsolute,width:V.measured.width??0,height:V.measured.height??0}}),g.push(H)}if(v.length>0){let{parentLookup:A,nodeOrigin:V}=h(),T=Bn(v,b,A,V);g.push(...T)}for(let A of $.values())g=A(g);E(g)},triggerNodeChanges:w=>{let{onNodesChange:y,setNodes:v,nodes:g,hasDefaultNodes:b,debug:E}=h();if(w?.length){if(b){let S=ba(w,g);v(S)}E&&console.log("React Flow: trigger node changes",w),y?.(w)}},triggerEdgeChanges:w=>{let{onEdgesChange:y,setEdges:v,edges:g,hasDefaultEdges:b,debug:E}=h();if(w?.length){if(b){let S=va(w,g);v(S)}E&&console.log("React Flow: trigger edge changes",w),y?.(w)}},addSelectedNodes:w=>{let{multiSelectionActive:y,edgeLookup:v,nodeLookup:g,triggerNodeChanges:b,triggerEdgeChanges:E}=h();if(y){let S=w.map(k=>dt(k,!0));b(S);return}b(At(g,new Set([...w]))),E(At(v))},addSelectedEdges:w=>{let{multiSelectionActive:y,edgeLookup:v,nodeLookup:g,triggerNodeChanges:b,triggerEdgeChanges:E}=h();if(y){let S=w.map(k=>dt(k,!0));E(S);return}E(At(v,new Set([...w]))),b(At(g,new Set))},unselectNodesAndEdges:({nodes:w,edges:y}={})=>{let{edges:v,nodes:g,nodeLookup:b,triggerNodeChanges:E,triggerEdgeChanges:S}=h(),k=w||g,$=y||v,A=[];for(let T of k)T.selected&&A.push(dt(T.id,!1));let V=[];for(let T of $)T.selected&&V.push(dt(T.id,!1));E(A),S(V)},setMinZoom:w=>{let{panZoom:y,maxZoom:v}=h();y?.setScaleExtent([w,v]),p({minZoom:w})},setMaxZoom:w=>{let{panZoom:y,minZoom:v}=h();y?.setScaleExtent([v,w]),p({maxZoom:w})},setTranslateExtent:w=>{h().panZoom?.setTranslateExtent(w),p({translateExtent:w})},resetSelectedElements:()=>{let{edges:w,nodes:y,triggerNodeChanges:v,triggerEdgeChanges:g,elementsSelectable:b}=h();if(!b)return;let E=y.reduce((k,$)=>$.selected?[...k,dt($.id,!1)]:k,[]),S=w.reduce((k,$)=>$.selected?[...k,dt($.id,!1)]:k,[]);v(E),g(S)},setNodeExtent:w=>{let{nodes:y,nodeLookup:v,parentLookup:g,nodeOrigin:b,elevateNodesOnSelect:E,nodeExtent:S,zIndexMode:k}=h();w[0][0]===S[0][0]&&w[0][1]===S[0][1]&&w[1][0]===S[1][0]&&w[1][1]===S[1][1]||(Ln(y,v,g,{nodeOrigin:b,nodeExtent:w,elevateNodesOnSelect:E,checkEquality:!1,zIndexMode:k}),p({nodeExtent:w}))},panBy:w=>{let{transform:y,width:v,height:g,panZoom:b,translateExtent:E}=h();return gs({delta:w,panZoom:b,transform:y,translateExtent:E,width:v,height:g})},setCenter:async(w,y,v)=>{let{width:g,height:b,maxZoom:E,panZoom:S}=h();if(!S)return!1;let k=typeof v?.zoom<"u"?v.zoom:E;return await S.setViewport({x:g/2-w*k,y:b/2-y*k,zoom:k},{duration:v?.duration,ease:v?.ease,interpolate:v?.interpolate}),!0},cancelConnection:()=>{p({connection:{...qo}})},updateConnection:w=>{p({connection:w})},reset:()=>p({...pa()})}},Object.is);function vr({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:s,initialMaxZoom:a,initialFitViewOptions:l,fitView:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u,children:p}){let[h]=(0,z.useState)(()=>Wg({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:c,minZoom:s,maxZoom:a,fitViewOptions:l,nodeOrigin:d,nodeExtent:f,zIndexMode:u}));return(0,P.jsx)(sh,{value:h,children:(0,P.jsx)(Ih,{children:(0,P.jsx)(Xh,{children:p})})})}function Xg({children:e,nodes:t,edges:n,defaultNodes:o,defaultEdges:r,width:i,height:s,fitView:a,fitViewOptions:l,minZoom:c,maxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:p}){return(0,z.useContext)(qn)?(0,P.jsx)(P.Fragment,{children:e}):(0,P.jsx)(vr,{initialNodes:t,initialEdges:n,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:s,fitView:a,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:p,children:e})}var Yg={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function Zg({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:s,onNodeClick:a,onEdgeClick:l,onInit:c,onMove:d,onMoveStart:f,onMoveEnd:u,onConnect:p,onConnectStart:h,onConnectEnd:x,onClickConnectStart:w,onClickConnectEnd:y,onNodeMouseEnter:v,onNodeMouseMove:g,onNodeMouseLeave:b,onNodeContextMenu:E,onNodeDoubleClick:S,onNodeDragStart:k,onNodeDrag:$,onNodeDragStop:A,onNodesDelete:V,onEdgesDelete:T,onDelete:F,onSelectionChange:H,onSelectionDragStart:m,onSelectionDrag:_,onSelectionDragStop:N,onSelectionContextMenu:M,onSelectionStart:D,onSelectionEnd:R,onBeforeDelete:B,connectionMode:L,connectionLineType:W=De.Bezier,connectionLineStyle:J,connectionLineComponent:Z,connectionLineContainerStyle:Y,deleteKeyCode:te="Backspace",selectionKeyCode:G="Shift",selectionOnDrag:O=!1,selectionMode:q=st.Full,panActivationKeyCode:ne="Space",multiSelectionKeyCode:ee=It()?"Meta":"Control",zoomActivationKeyCode:U=It()?"Meta":"Control",snapToGrid:j,snapGrid:re,onlyRenderVisibleElements:ie=!1,selectNodesOnDrag:le,nodesDraggable:I,autoPanOnNodeFocus:X,nodesConnectable:Q,nodesFocusable:oe,nodeOrigin:ce=wa,edgesFocusable:ge,edgesReconnectable:Ge,elementsSelectable:Ue=!0,defaultViewport:Se=xh,minZoom:Ae=.5,maxZoom:ze=2,translateExtent:Qe=Et,preventScrolling:jn=!0,nodeExtent:Jn,defaultMarkerColor:fl="#b1b1b7",zoomOnScroll:pl=!0,zoomOnPinch:hl=!0,panOnScroll:gl=!1,panOnScrollSpeed:ml=.5,panOnScrollMode:yl=He.Free,zoomOnDoubleClick:wl=!0,panOnDrag:xl=!0,onPaneClick:bl,onPaneMouseEnter:vl,onPaneMouseMove:_l,onPaneMouseLeave:Sl,onPaneScroll:El,onPaneContextMenu:Nl,paneClickDistance:kl=1,nodeClickDistance:Cl=0,children:Ml,onReconnect:Il,onReconnectStart:Dl,onReconnectEnd:Al,onEdgeContextMenu:zl,onEdgeDoubleClick:Pl,onEdgeMouseEnter:$l,onEdgeMouseMove:Rl,onEdgeMouseLeave:Tl,reconnectRadius:Ol=10,onNodesChange:Hl,onEdgesChange:Ll,noDragClassName:Bl="nodrag",noWheelClassName:Vl="nowheel",noPanClassName:Nr="nopan",fitView:kr,fitViewOptions:Cr,connectOnClick:Fl,attributionPosition:Wl,proOptions:Xl,defaultEdgeOptions:Yl,elevateNodesOnSelect:Zl=!0,elevateEdgesOnSelect:ql=!1,disableKeyboardA11y:Mr=!1,autoPanOnConnect:Kl,autoPanOnNodeDrag:Gl,autoPanOnSelection:Ul=!0,autoPanSpeed:Ql,connectionRadius:jl,isValidConnection:Jl,onError:ec,style:tc,id:Ir,nodeDragThreshold:nc,connectionDragThreshold:oc,viewport:rc,onViewportChange:ic,width:sc,height:ac,colorMode:lc="light",debug:cc,onScroll:Dr,ariaLabelConfig:dc,zIndexMode:Ar="basic",...uc},fc){let eo=Ir||"1",pc=Sh(lc),hc=(0,z.useCallback)(zr=>{zr.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),Dr?.(zr)},[Dr]);return(0,P.jsx)("div",{"data-testid":"rf__wrapper",...uc,onScroll:hc,style:{...tc,...Yg},ref:fc,className:fe(["react-flow",r,pc]),id:Ir,role:"application",children:(0,P.jsxs)(Xg,{nodes:e,edges:t,width:sc,height:ac,fitView:kr,fitViewOptions:Cr,minZoom:Ae,maxZoom:ze,nodeOrigin:ce,nodeExtent:Jn,zIndexMode:Ar,children:[(0,P.jsx)(_h,{nodes:e,edges:t,defaultNodes:n,defaultEdges:o,onConnect:p,onConnectStart:h,onConnectEnd:x,onClickConnectStart:w,onClickConnectEnd:y,nodesDraggable:I,autoPanOnNodeFocus:X,nodesConnectable:Q,nodesFocusable:oe,edgesFocusable:ge,edgesReconnectable:Ge,elementsSelectable:Ue,elevateNodesOnSelect:Zl,elevateEdgesOnSelect:ql,minZoom:Ae,maxZoom:ze,nodeExtent:Jn,onNodesChange:Hl,onEdgesChange:Ll,snapToGrid:j,snapGrid:re,connectionMode:L,translateExtent:Qe,connectOnClick:Fl,defaultEdgeOptions:Yl,fitView:kr,fitViewOptions:Cr,onNodesDelete:V,onEdgesDelete:T,onDelete:F,onNodeDragStart:k,onNodeDrag:$,onNodeDragStop:A,onSelectionDrag:_,onSelectionDragStart:m,onSelectionDragStop:N,onMove:d,onMoveStart:f,onMoveEnd:u,noPanClassName:Nr,nodeOrigin:ce,rfId:eo,autoPanOnConnect:Kl,autoPanOnNodeDrag:Gl,autoPanSpeed:Ql,onError:ec,connectionRadius:jl,isValidConnection:Jl,selectNodesOnDrag:le,nodeDragThreshold:nc,connectionDragThreshold:oc,onBeforeDelete:B,debug:cc,ariaLabelConfig:dc,zIndexMode:Ar}),(0,P.jsx)(Vg,{onInit:c,onNodeClick:a,onEdgeClick:l,onNodeMouseEnter:v,onNodeMouseMove:g,onNodeMouseLeave:b,onNodeContextMenu:E,onNodeDoubleClick:S,nodeTypes:i,edgeTypes:s,connectionLineType:W,connectionLineStyle:J,connectionLineComponent:Z,connectionLineContainerStyle:Y,selectionKeyCode:G,selectionOnDrag:O,selectionMode:q,deleteKeyCode:te,multiSelectionKeyCode:ee,panActivationKeyCode:ne,zoomActivationKeyCode:U,onlyRenderVisibleElements:ie,defaultViewport:Se,translateExtent:Qe,minZoom:Ae,maxZoom:ze,preventScrolling:jn,zoomOnScroll:pl,zoomOnPinch:hl,zoomOnDoubleClick:wl,panOnScroll:gl,panOnScrollSpeed:ml,panOnScrollMode:yl,panOnDrag:xl,autoPanOnSelection:Ul,onPaneClick:bl,onPaneMouseEnter:vl,onPaneMouseMove:_l,onPaneMouseLeave:Sl,onPaneScroll:El,onPaneContextMenu:Nl,paneClickDistance:kl,nodeClickDistance:Cl,onSelectionContextMenu:M,onSelectionStart:D,onSelectionEnd:R,onReconnect:Il,onReconnectStart:Dl,onReconnectEnd:Al,onEdgeContextMenu:zl,onEdgeDoubleClick:Pl,onEdgeMouseEnter:$l,onEdgeMouseMove:Rl,onEdgeMouseLeave:Tl,reconnectRadius:Ol,defaultMarkerColor:fl,noDragClassName:Bl,noWheelClassName:Vl,noPanClassName:Nr,rfId:eo,disableKeyboardA11y:Mr,nodeExtent:Jn,viewport:rc,onViewportChange:ic,nodesDraggable:I}),(0,P.jsx)(wh,{onSelectionChange:H}),Ml,(0,P.jsx)(ph,{proOptions:Xl,position:Wl}),(0,P.jsx)(fh,{rfId:eo,disableKeyboardA11y:Mr})]})})}var Ka=_a(Zg);function Ga(e){let[t,n]=(0,z.useState)(e),o=(0,z.useCallback)(r=>n(i=>ba(r,i)),[]);return[t,n,o]}function Ua(e){let[t,n]=(0,z.useState)(e),o=(0,z.useCallback)(r=>n(i=>va(r,i)),[]);return[t,n,o]}var r0=xe.error014();function qg({dimensions:e,lineWidth:t,variant:n,className:o}){return(0,P.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:fe(["react-flow__background-pattern",n,o])})}function Kg({radius:e,className:t}){return(0,P.jsx)("circle",{cx:e,cy:e,r:e,className:fe(["react-flow__background-pattern","dots",t])})}var qe;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(qe||(qe={}));var Gg={[qe.Dots]:1,[qe.Lines]:1,[qe.Cross]:6},Ug=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Qa({id:e,variant:t=qe.Dots,gap:n=20,size:o,lineWidth:r=1,offset:i=0,color:s,bgColor:a,style:l,className:c,patternClassName:d}){let f=(0,z.useRef)(null),{transform:u,patternId:p}=ae(Ug,ue),h=o||Gg[t],x=t===qe.Dots,w=t===qe.Cross,y=Array.isArray(n)?n:[n,n],v=[y[0]*u[2]||1,y[1]*u[2]||1],g=h*u[2],b=Array.isArray(i)?i:[i,i],E=w?[g,g]:v,S=[b[0]*u[2]+E[0]/2,b[1]*u[2]+E[1]/2],k=`${p}${e||""}`;return(0,P.jsxs)("svg",{className:fe(["react-flow__background",c]),style:{...l,...Gn,"--xy-background-color-props":a,"--xy-background-pattern-color-props":s},ref:f,"data-testid":"rf__background",children:[(0,P.jsx)("pattern",{id:k,x:u[0]%v[0],y:u[1]%v[1],width:v[0],height:v[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${S[0]},-${S[1]})`,children:x?(0,P.jsx)(Kg,{radius:g/2,className:d}):(0,P.jsx)(qg,{dimensions:E,lineWidth:r,variant:t,className:d})}),(0,P.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${k})`})]})}Qa.displayName="Background";var ja=(0,z.memo)(Qa);function Qg(){return(0,P.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,P.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function jg(){return(0,P.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,P.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function Jg(){return(0,P.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,P.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function em(){return(0,P.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,P.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function tm(){return(0,P.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,P.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function Yn({children:e,className:t,...n}){return(0,P.jsx)("button",{type:"button",className:fe(["react-flow__controls-button",t]),...n,children:e})}var nm=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Ja({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:s,onFitView:a,onInteractiveChange:l,className:c,children:d,position:f="bottom-left",orientation:u="vertical","aria-label":p}){let h=de(),{isInteractive:x,minZoomReached:w,maxZoomReached:y,ariaLabelConfig:v}=ae(nm,ue),{zoomIn:g,zoomOut:b,fitView:E}=Jt(),S=()=>{g(),i?.()},k=()=>{b(),s?.()},$=()=>{E(r),a?.()},A=()=>{h.setState({nodesDraggable:!x,nodesConnectable:!x,elementsSelectable:!x}),l?.(!x)};return(0,P.jsxs)(Kn,{className:fe(["react-flow__controls",u==="horizontal"?"horizontal":"vertical",c]),position:f,style:e,"data-testid":"rf__controls","aria-label":p??v["controls.ariaLabel"],children:[t&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Yn,{onClick:S,className:"react-flow__controls-zoomin",title:v["controls.zoomIn.ariaLabel"],"aria-label":v["controls.zoomIn.ariaLabel"],disabled:y,children:(0,P.jsx)(Qg,{})}),(0,P.jsx)(Yn,{onClick:k,className:"react-flow__controls-zoomout",title:v["controls.zoomOut.ariaLabel"],"aria-label":v["controls.zoomOut.ariaLabel"],disabled:w,children:(0,P.jsx)(jg,{})})]}),n&&(0,P.jsx)(Yn,{className:"react-flow__controls-fitview",onClick:$,title:v["controls.fitView.ariaLabel"],"aria-label":v["controls.fitView.ariaLabel"],children:(0,P.jsx)(Jg,{})}),o&&(0,P.jsx)(Yn,{className:"react-flow__controls-interactive",onClick:A,title:v["controls.interactive.ariaLabel"],"aria-label":v["controls.interactive.ariaLabel"],children:x?(0,P.jsx)(tm,{}):(0,P.jsx)(em,{})}),d]})}Ja.displayName="Controls";var el=(0,z.memo)(Ja);function om({id:e,x:t,y:n,width:o,height:r,style:i,color:s,strokeColor:a,strokeWidth:l,className:c,borderRadius:d,shapeRendering:f,selected:u,onClick:p}){let{background:h,backgroundColor:x}=i||{},w=s||h||x;return(0,P.jsx)("rect",{className:fe(["react-flow__minimap-node",{selected:u},c]),x:t,y:n,rx:d,ry:d,width:o,height:r,style:{fill:w,stroke:a,strokeWidth:l},shapeRendering:f,onClick:p?y=>p(y,e):void 0})}var rm=(0,z.memo)(om),im=e=>e.nodes.map(t=>t.id),yr=e=>e instanceof Function?e:()=>e;function sm({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=rm,onClick:s}){let a=ae(im,ue),l=yr(t),c=yr(e),d=yr(n),f=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,P.jsx)(P.Fragment,{children:a.map(u=>(0,P.jsx)(lm,{id:u,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:d,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:s,shapeRendering:f},u))})}function am({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:s,NodeComponent:a,onClick:l}){let{node:c,x:d,y:f,width:u,height:p}=ae(h=>{let x=h.nodeLookup.get(e);if(!x)return{node:void 0,x:0,y:0,width:0,height:0};let w=x.internals.userNode,{x:y,y:v}=x.internals.positionAbsolute,{width:g,height:b}=_e(w);return{node:w,x:y,y:v,width:g,height:b}},ue);return!c||c.hidden||!tr(c)?null:(0,P.jsx)(a,{x:d,y:f,width:u,height:p,style:c.style,selected:!!c.selected,className:o(c),color:t(c),borderRadius:r,strokeColor:n(c),strokeWidth:i,shapeRendering:s,onClick:l,id:c.id})}var lm=(0,z.memo)(am),cm=(0,z.memo)(sm),dm=200,um=150,fm=e=>!e.hidden,pm=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let o of e.nodeLookup.values())if(!o.hidden){n=!0;break}return{viewBB:t,boundingRect:n?jo(Nt(e.nodeLookup,{filter:fm}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},ha=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,hm=(e,t)=>ha(e.viewBB,t.viewBB)&&ha(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,gm="react-flow__minimap-desc";function tl({style:e,className:t,nodeStrokeColor:n,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:s,nodeComponent:a,bgColor:l,maskColor:c,maskStrokeColor:d,maskStrokeWidth:f,position:u="bottom-right",onClick:p,onNodeClick:h,pannable:x=!1,zoomable:w=!1,ariaLabel:y,inversePan:v,zoomStep:g=1,offsetScale:b=5}){let E=de(),S=(0,z.useRef)(null),{boundingRect:k,panZoom:$,viewBB:A,rfId:V,translateExtent:T,flowWidth:F,flowHeight:H,ariaLabelConfig:m}=ae(pm,hm),_=e?.width??dm,N=e?.height??um,M=k.width/_,D=k.height/N,R=Math.max(M,D),B=R*_,L=R*N,W=b*R,J=k.x-(B-k.width)/2-W,Z=k.y-(L-k.height)/2-W,Y=B+W*2,te=L+W*2,G=`${gm}-${V}`,O=(0,z.useRef)(0),q=(0,z.useRef)();O.current=R,(0,z.useEffect)(()=>{let re=E.getState().panZoom;if(S.current&&re)return q.current=_s({domNode:S.current,panZoom:re,getTransform:()=>E.getState().transform,getViewScale:()=>O.current}),()=>{q.current?.destroy()}},[$]),(0,z.useEffect)(()=>{q.current?.update({translateExtent:T,width:F,height:H,inversePan:v,pannable:x,zoomStep:g,zoomable:w})},[x,w,v,g,T,F,H]);let ne=p?re=>{let[ie,le]=q.current?.pointer(re)||[0,0];p(re,{x:ie,y:le})}:void 0,ee=(0,z.useCallback)((re,ie)=>{let le=E.getState().nodeLookup.get(ie).internals.userNode;h?.(re,le)},[h]),U=h?ee:void 0,j=y??m["minimap.ariaLabel"];return(0,P.jsx)(Kn,{position:u,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-width-props":typeof f=="number"?f*R:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof s=="number"?s:void 0},className:fe(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,P.jsxs)("svg",{width:_,height:N,viewBox:`${J} ${Z} ${Y} ${te}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":G,ref:S,onClick:ne,children:[j&&(0,P.jsx)("title",{id:G,children:j}),(0,P.jsx)(cm,{onClick:U,nodeColor:o,nodeStrokeColor:n,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:s,nodeComponent:a}),(0,P.jsx)("path",{className:"react-flow__minimap-mask",d:`M${J-W},${Z-W}h${Y+W*2}v${te+W*2}h${-Y-W*2}z
        M${A.x},${A.y}h${A.width}v${A.height}h${-A.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}tl.displayName="MiniMap";var nl=(0,z.memo)(tl),mm=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,ym={[Ze.Line]:"right",[Ze.Handle]:"bottom-right"};function wm({nodeId:e,position:t,variant:n=Ze.Handle,className:o,style:r=void 0,children:i,color:s,minWidth:a=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:d=Number.MAX_VALUE,keepAspectRatio:f=!1,resizeDirection:u,autoScale:p=!0,shouldResize:h,onResizeStart:x,onResize:w,onResizeEnd:y}){let v=Ca(),g=typeof e=="string"?e:v,b=de(),E=(0,z.useRef)(null),S=n===Ze.Handle,k=ae((0,z.useCallback)(mm(S&&p),[S,p]),ue),$=(0,z.useRef)(null),A=t??ym[n];(0,z.useEffect)(()=>{if(!(!E.current||!g))return $.current||($.current=Cs({domNode:E.current,nodeId:g,getStoreItems:()=>{let{nodeLookup:T,transform:F,snapGrid:H,snapToGrid:m,nodeOrigin:_,domNode:N}=b.getState();return{nodeLookup:T,transform:F,snapGrid:H,snapToGrid:m,nodeOrigin:_,paneDomNode:N}},onChange:(T,F)=>{let{triggerNodeChanges:H,nodeLookup:m,parentLookup:_,nodeOrigin:N}=b.getState(),M=[],D={x:T.x,y:T.y},R=m.get(g);if(R&&R.expandParent&&R.parentId){let B=R.origin??N,L=T.width??R.measured.width??0,W=T.height??R.measured.height??0,J={id:R.id,parentId:R.parentId,rect:{width:L,height:W,...nr({x:T.x??R.position.x,y:T.y??R.position.y},{width:L,height:W},R.parentId,m,B)}},Z=Bn([J],m,_,N);M.push(...Z),D.x=T.x?Math.max(B[0]*L,T.x):void 0,D.y=T.y?Math.max(B[1]*W,T.y):void 0}if(D.x!==void 0&&D.y!==void 0){let B={id:g,type:"position",position:{...D}};M.push(B)}if(T.width!==void 0&&T.height!==void 0){let L={id:g,type:"dimensions",resizing:!0,setAttributes:u?u==="horizontal"?"width":"height":!0,dimensions:{width:T.width,height:T.height}};M.push(L)}for(let B of F){let L={...B,type:"position"};M.push(L)}H(M)},onEnd:({width:T,height:F})=>{let H={id:g,type:"dimensions",resizing:!1,dimensions:{width:T,height:F}};b.getState().triggerNodeChanges([H])}})),$.current.update({controlPosition:A,boundaries:{minWidth:a,minHeight:l,maxWidth:c,maxHeight:d},keepAspectRatio:f,resizeDirection:u,onResizeStart:x,onResize:w,onResizeEnd:y,shouldResize:h}),()=>{$.current?.destroy()}},[A,a,l,c,d,f,x,w,y,h]);let V=A.split("-");return(0,P.jsx)("div",{className:fe(["react-flow__resize-control","nodrag",...V,n,o]),ref:E,style:{...r,scale:k,...s&&{[S?"backgroundColor":"borderColor"]:s}},children:i})}var i0=(0,z.memo)(wm);var ol=`/* this gets exported as style.css and can be used for the default theming */
/* these are the necessary styles for React/Svelte Flow, they get used by base.css and style.css */
.react-flow {
  direction: ltr;

  --xy-edge-stroke-default: #b1b1b7;
  --xy-edge-stroke-width-default: 1;
  --xy-edge-stroke-selected-default: #555;

  --xy-connectionline-stroke-default: #b1b1b7;
  --xy-connectionline-stroke-width-default: 1;

  --xy-attribution-background-color-default: rgba(255, 255, 255, 0.5);

  --xy-minimap-background-color-default: #fff;
  --xy-minimap-mask-background-color-default: rgba(240, 240, 240, 0.6);
  --xy-minimap-mask-stroke-color-default: transparent;
  --xy-minimap-mask-stroke-width-default: 1;
  --xy-minimap-node-background-color-default: #e2e2e2;
  --xy-minimap-node-stroke-color-default: transparent;
  --xy-minimap-node-stroke-width-default: 2;

  --xy-background-color-default: transparent;
  --xy-background-pattern-dots-color-default: #91919a;
  --xy-background-pattern-lines-color-default: #eee;
  --xy-background-pattern-cross-color-default: #e2e2e2;
  background-color: var(--xy-background-color, var(--xy-background-color-default));
  --xy-node-color-default: inherit;
  --xy-node-border-default: 1px solid #1a192b;
  --xy-node-background-color-default: #fff;
  --xy-node-group-background-color-default: rgba(240, 240, 240, 0.25);
  --xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(0, 0, 0, 0.08);
  --xy-node-boxshadow-selected-default: 0 0 0 0.5px #1a192b;
  --xy-node-border-radius-default: 3px;

  --xy-handle-background-color-default: #1a192b;
  --xy-handle-border-color-default: #fff;

  --xy-selection-background-color-default: rgba(0, 89, 220, 0.08);
  --xy-selection-border-default: 1px dotted rgba(0, 89, 220, 0.8);

  --xy-controls-button-background-color-default: #fefefe;
  --xy-controls-button-background-color-hover-default: #f4f4f4;
  --xy-controls-button-color-default: inherit;
  --xy-controls-button-color-hover-default: inherit;
  --xy-controls-button-border-color-default: #eee;
  --xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, 0.08);

  --xy-edge-label-background-color-default: #ffffff;
  --xy-edge-label-color-default: inherit;
  --xy-resize-background-color-default: #3367d9;
}
.react-flow.dark {
  --xy-edge-stroke-default: #3e3e3e;
  --xy-edge-stroke-width-default: 1;
  --xy-edge-stroke-selected-default: #727272;

  --xy-connectionline-stroke-default: #b1b1b7;
  --xy-connectionline-stroke-width-default: 1;

  --xy-attribution-background-color-default: rgba(150, 150, 150, 0.25);

  --xy-minimap-background-color-default: #141414;
  --xy-minimap-mask-background-color-default: rgba(60, 60, 60, 0.6);
  --xy-minimap-mask-stroke-color-default: transparent;
  --xy-minimap-mask-stroke-width-default: 1;
  --xy-minimap-node-background-color-default: #2b2b2b;
  --xy-minimap-node-stroke-color-default: transparent;
  --xy-minimap-node-stroke-width-default: 2;

  --xy-background-color-default: #141414;
  --xy-background-pattern-dots-color-default: #555;
  --xy-background-pattern-lines-color-default: #333;
  --xy-background-pattern-cross-color-default: #333;
  --xy-node-color-default: #f8f8f8;
  --xy-node-border-default: 1px solid #3c3c3c;
  --xy-node-background-color-default: #1e1e1e;
  --xy-node-group-background-color-default: rgba(240, 240, 240, 0.25);
  --xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(255, 255, 255, 0.08);
  --xy-node-boxshadow-selected-default: 0 0 0 0.5px #999;

  --xy-handle-background-color-default: #bebebe;
  --xy-handle-border-color-default: #1e1e1e;

  --xy-selection-background-color-default: rgba(200, 200, 220, 0.08);
  --xy-selection-border-default: 1px dotted rgba(200, 200, 220, 0.8);

  --xy-controls-button-background-color-default: #2b2b2b;
  --xy-controls-button-background-color-hover-default: #3e3e3e;
  --xy-controls-button-color-default: #f8f8f8;
  --xy-controls-button-color-hover-default: #fff;
  --xy-controls-button-border-color-default: #5b5b5b;
  --xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, 0.08);

  --xy-edge-label-background-color-default: #141414;
  --xy-edge-label-color-default: #f8f8f8;
}
.react-flow__background {
  background-color: var(--xy-background-color-props, var(--xy-background-color, var(--xy-background-color-default)));
  pointer-events: none;
  z-index: -1;
}
.react-flow__container {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
}
.react-flow__pane {
  z-index: 1;
  touch-action: none;
}
.react-flow__pane.draggable {
    cursor: grab;
  }
.react-flow__pane.dragging {
    cursor: grabbing;
  }
.react-flow__pane.selection {
    cursor: pointer;
  }
.react-flow__viewport {
  transform-origin: 0 0;
  z-index: 2;
  pointer-events: none;
}
.react-flow__renderer {
  z-index: 4;
}
.react-flow__selection {
  z-index: 6;
}
.react-flow__nodesselection-rect:focus,
.react-flow__nodesselection-rect:focus-visible {
  outline: none;
}
.react-flow__edge-path {
  stroke: var(--xy-edge-stroke, var(--xy-edge-stroke-default));
  stroke-width: var(--xy-edge-stroke-width, var(--xy-edge-stroke-width-default));
  fill: none;
}
.react-flow__connection-path {
  stroke: var(--xy-connectionline-stroke, var(--xy-connectionline-stroke-default));
  stroke-width: var(--xy-connectionline-stroke-width, var(--xy-connectionline-stroke-width-default));
  fill: none;
}
.react-flow .react-flow__edges {
  position: absolute;
}
.react-flow .react-flow__edges svg {
    overflow: visible;
    position: absolute;
    pointer-events: none;
  }
.react-flow__edge {
  pointer-events: visibleStroke;
}
.react-flow__edge.selectable {
    cursor: pointer;
  }
.react-flow__edge.animated path {
    stroke-dasharray: 5;
    animation: dashdraw 0.5s linear infinite;
  }
.react-flow__edge.animated path.react-flow__edge-interaction {
    stroke-dasharray: none;
    animation: none;
  }
.react-flow__edge.inactive {
    pointer-events: none;
  }
.react-flow__edge.selected,
  .react-flow__edge:focus,
  .react-flow__edge:focus-visible {
    outline: none;
  }
.react-flow__edge.selected .react-flow__edge-path,
  .react-flow__edge.selectable:focus .react-flow__edge-path,
  .react-flow__edge.selectable:focus-visible .react-flow__edge-path {
    stroke: var(--xy-edge-stroke-selected, var(--xy-edge-stroke-selected-default));
  }
.react-flow__edge-textwrapper {
    pointer-events: all;
  }
.react-flow__edge .react-flow__edge-text {
    pointer-events: none;
    -webkit-user-select: none;
       -moz-user-select: none;
            user-select: none;
  }
/* Arrowhead marker styles - use CSS custom properties as default */
.react-flow__arrowhead polyline {
  stroke: var(--xy-edge-stroke, var(--xy-edge-stroke-default));
}
.react-flow__arrowhead polyline.arrowclosed {
  fill: var(--xy-edge-stroke, var(--xy-edge-stroke-default));
}
.react-flow__connection {
  pointer-events: none;
}
.react-flow__connection .animated {
    stroke-dasharray: 5;
    animation: dashdraw 0.5s linear infinite;
  }
svg.react-flow__connectionline {
  z-index: 1001;
  overflow: visible;
  position: absolute;
}
.react-flow__nodes {
  pointer-events: none;
  transform-origin: 0 0;
}
.react-flow__node {
  position: absolute;
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
  pointer-events: all;
  transform-origin: 0 0;
  box-sizing: border-box;
  cursor: default;
}
.react-flow__node.selectable {
    cursor: pointer;
  }
.react-flow__node.draggable {
    cursor: grab;
    pointer-events: all;
  }
.react-flow__node.draggable.dragging {
      cursor: grabbing;
    }
.react-flow__nodesselection {
  z-index: 3;
  transform-origin: left top;
  pointer-events: none;
}
.react-flow__nodesselection-rect {
    position: absolute;
    pointer-events: all;
    cursor: grab;
  }
.react-flow__handle {
  position: absolute;
  pointer-events: none;
  min-width: 5px;
  min-height: 5px;
  width: 6px;
  height: 6px;
  background-color: var(--xy-handle-background-color, var(--xy-handle-background-color-default));
  border: 1px solid var(--xy-handle-border-color, var(--xy-handle-border-color-default));
  border-radius: 100%;
}
.react-flow__handle.connectingfrom {
    pointer-events: all;
  }
.react-flow__handle.connectionindicator {
    pointer-events: all;
    cursor: crosshair;
  }
.react-flow__handle-bottom {
    top: auto;
    left: 50%;
    bottom: 0;
    transform: translate(-50%, 50%);
  }
.react-flow__handle-top {
    top: 0;
    left: 50%;
    transform: translate(-50%, -50%);
  }
.react-flow__handle-left {
    top: 50%;
    left: 0;
    transform: translate(-50%, -50%);
  }
.react-flow__handle-right {
    top: 50%;
    right: 0;
    transform: translate(50%, -50%);
  }
.react-flow__edgeupdater {
  cursor: move;
  pointer-events: all;
}
.react-flow__pane.selection .react-flow__panel {
  pointer-events: none;
}
.react-flow__panel {
  position: absolute;
  z-index: 5;
  margin: 15px;
}
.react-flow__panel.top {
    top: 0;
  }
.react-flow__panel.bottom {
    bottom: 0;
  }
.react-flow__panel.top.center, .react-flow__panel.bottom.center {
      left: 50%;
      transform: translateX(-15px) translateX(-50%);
    }
.react-flow__panel.left {
    left: 0;
  }
.react-flow__panel.right {
    right: 0;
  }
.react-flow__panel.left.center, .react-flow__panel.right.center {
      top: 50%;
      transform: translateY(-15px) translateY(-50%);
    }
.react-flow__attribution {
  font-size: 10px;
  background: var(--xy-attribution-background-color, var(--xy-attribution-background-color-default));
  padding: 2px 3px;
  margin: 0;
}
.react-flow__attribution a {
    text-decoration: none;
    color: #999;
  }
@keyframes dashdraw {
  from {
    stroke-dashoffset: 10;
  }
}
.react-flow__edgelabel-renderer {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
  left: 0;
  top: 0;
}
.react-flow__viewport-portal {
  position: absolute;
  width: 100%;
  height: 100%;
  left: 0;
  top: 0;
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
}
.react-flow__minimap {
  background: var(
    --xy-minimap-background-color-props,
    var(--xy-minimap-background-color, var(--xy-minimap-background-color-default))
  );
}
.react-flow__minimap-svg {
    display: block;
  }
.react-flow__minimap-mask {
    fill: var(
      --xy-minimap-mask-background-color-props,
      var(--xy-minimap-mask-background-color, var(--xy-minimap-mask-background-color-default))
    );
    stroke: var(
      --xy-minimap-mask-stroke-color-props,
      var(--xy-minimap-mask-stroke-color, var(--xy-minimap-mask-stroke-color-default))
    );
    stroke-width: var(
      --xy-minimap-mask-stroke-width-props,
      var(--xy-minimap-mask-stroke-width, var(--xy-minimap-mask-stroke-width-default))
    );
  }
.react-flow__minimap-node {
    fill: var(
      --xy-minimap-node-background-color-props,
      var(--xy-minimap-node-background-color, var(--xy-minimap-node-background-color-default))
    );
    stroke: var(
      --xy-minimap-node-stroke-color-props,
      var(--xy-minimap-node-stroke-color, var(--xy-minimap-node-stroke-color-default))
    );
    stroke-width: var(
      --xy-minimap-node-stroke-width-props,
      var(--xy-minimap-node-stroke-width, var(--xy-minimap-node-stroke-width-default))
    );
  }
.react-flow__background-pattern.dots {
    fill: var(
      --xy-background-pattern-color-props,
      var(--xy-background-pattern-color, var(--xy-background-pattern-dots-color-default))
    );
  }
.react-flow__background-pattern.lines {
    stroke: var(
      --xy-background-pattern-color-props,
      var(--xy-background-pattern-color, var(--xy-background-pattern-lines-color-default))
    );
  }
.react-flow__background-pattern.cross {
    stroke: var(
      --xy-background-pattern-color-props,
      var(--xy-background-pattern-color, var(--xy-background-pattern-cross-color-default))
    );
  }
.react-flow__controls {
  display: flex;
  flex-direction: column;
  box-shadow: var(--xy-controls-box-shadow, var(--xy-controls-box-shadow-default));
}
.react-flow__controls.horizontal {
    flex-direction: row;
  }
.react-flow__controls-button {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 26px;
    width: 26px;
    padding: 4px;
    border: none;
    background: var(--xy-controls-button-background-color, var(--xy-controls-button-background-color-default));
    border-bottom: 1px solid
      var(
        --xy-controls-button-border-color-props,
        var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default))
      );
    color: var(
      --xy-controls-button-color-props,
      var(--xy-controls-button-color, var(--xy-controls-button-color-default))
    );
    cursor: pointer;
    -webkit-user-select: none;
       -moz-user-select: none;
            user-select: none;
  }
.react-flow__controls-button svg {
      width: 100%;
      max-width: 12px;
      max-height: 12px;
      fill: currentColor;
    }
.react-flow__edge.updating .react-flow__edge-path {
      stroke: #777;
    }
.react-flow__edge-text {
    font-size: 10px;
  }
.react-flow__node.selectable:focus,
  .react-flow__node.selectable:focus-visible {
    outline: none;
  }
.react-flow__node-input,
.react-flow__node-default,
.react-flow__node-output,
.react-flow__node-group {
  padding: 10px;
  border-radius: var(--xy-node-border-radius, var(--xy-node-border-radius-default));
  width: 150px;
  font-size: 12px;
  color: var(--xy-node-color, var(--xy-node-color-default));
  text-align: center;
  border: var(--xy-node-border, var(--xy-node-border-default));
  background-color: var(--xy-node-background-color, var(--xy-node-background-color-default));
}
.react-flow__node-input.selectable:hover, .react-flow__node-default.selectable:hover, .react-flow__node-output.selectable:hover, .react-flow__node-group.selectable:hover {
      box-shadow: var(--xy-node-boxshadow-hover, var(--xy-node-boxshadow-hover-default));
    }
.react-flow__node-input.selectable.selected,
    .react-flow__node-input.selectable:focus,
    .react-flow__node-input.selectable:focus-visible,
    .react-flow__node-default.selectable.selected,
    .react-flow__node-default.selectable:focus,
    .react-flow__node-default.selectable:focus-visible,
    .react-flow__node-output.selectable.selected,
    .react-flow__node-output.selectable:focus,
    .react-flow__node-output.selectable:focus-visible,
    .react-flow__node-group.selectable.selected,
    .react-flow__node-group.selectable:focus,
    .react-flow__node-group.selectable:focus-visible {
      box-shadow: var(--xy-node-boxshadow-selected, var(--xy-node-boxshadow-selected-default));
    }
.react-flow__node-group {
  background-color: var(--xy-node-group-background-color, var(--xy-node-group-background-color-default));
}
.react-flow__nodesselection-rect,
.react-flow__selection {
  background: var(--xy-selection-background-color, var(--xy-selection-background-color-default));
  border: var(--xy-selection-border, var(--xy-selection-border-default));
}
.react-flow__nodesselection-rect:focus,
  .react-flow__nodesselection-rect:focus-visible,
  .react-flow__selection:focus,
  .react-flow__selection:focus-visible {
    outline: none;
  }
.react-flow__controls-button:hover {
      background: var(
        --xy-controls-button-background-color-hover-props,
        var(--xy-controls-button-background-color-hover, var(--xy-controls-button-background-color-hover-default))
      );
      color: var(
        --xy-controls-button-color-hover-props,
        var(--xy-controls-button-color-hover, var(--xy-controls-button-color-hover-default))
      );
    }
.react-flow__controls-button:disabled {
      pointer-events: none;
    }
.react-flow__controls-button:disabled svg {
        fill-opacity: 0.4;
      }
.react-flow__controls-button:last-child {
    border-bottom: none;
  }
.react-flow__controls.horizontal .react-flow__controls-button {
    border-bottom: none;
    border-right: 1px solid
      var(
        --xy-controls-button-border-color-props,
        var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default))
      );
  }
.react-flow__controls.horizontal .react-flow__controls-button:last-child {
    border-right: none;
  }
.react-flow__resize-control {
  position: absolute;
}
.react-flow__resize-control.left,
.react-flow__resize-control.right {
  cursor: ew-resize;
}
.react-flow__resize-control.top,
.react-flow__resize-control.bottom {
  cursor: ns-resize;
}
.react-flow__resize-control.top.left,
.react-flow__resize-control.bottom.right {
  cursor: nwse-resize;
}
.react-flow__resize-control.bottom.left,
.react-flow__resize-control.top.right {
  cursor: nesw-resize;
}
/* handle styles */
.react-flow__resize-control.handle {
  width: 5px;
  height: 5px;
  border: 1px solid #fff;
  border-radius: 1px;
  background-color: var(--xy-resize-background-color, var(--xy-resize-background-color-default));
  translate: -50% -50%;
}
.react-flow__resize-control.handle.left {
  left: 0;
  top: 50%;
}
.react-flow__resize-control.handle.right {
  left: 100%;
  top: 50%;
}
.react-flow__resize-control.handle.top {
  left: 50%;
  top: 0;
}
.react-flow__resize-control.handle.bottom {
  left: 50%;
  top: 100%;
}
.react-flow__resize-control.handle.top.left {
  left: 0;
}
.react-flow__resize-control.handle.bottom.left {
  left: 0;
}
.react-flow__resize-control.handle.top.right {
  left: 100%;
}
.react-flow__resize-control.handle.bottom.right {
  left: 100%;
}
/* line styles */
.react-flow__resize-control.line {
  border-color: var(--xy-resize-background-color, var(--xy-resize-background-color-default));
  border-width: 0;
  border-style: solid;
}
.react-flow__resize-control.line.left,
.react-flow__resize-control.line.right {
  width: 1px;
  transform: translate(-50%, 0);
  top: 0;
  height: 100%;
}
.react-flow__resize-control.line.left {
  left: 0;
  border-left-width: 1px;
}
.react-flow__resize-control.line.right {
  left: 100%;
  border-right-width: 1px;
}
.react-flow__resize-control.line.top,
.react-flow__resize-control.line.bottom {
  height: 1px;
  transform: translate(0, -50%);
  left: 0;
  width: 100%;
}
.react-flow__resize-control.line.top {
  top: 0;
  border-top-width: 1px;
}
.react-flow__resize-control.line.bottom {
  border-bottom-width: 1px;
  top: 100%;
}
.react-flow__edge-textbg {
  fill: var(--xy-edge-label-background-color, var(--xy-edge-label-background-color-default));
}
.react-flow__edge-text {
  fill: var(--xy-edge-label-color, var(--xy-edge-label-color-default));
}
`;var rl=`/* Dify Studio \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

.dify-studio {
  --dify-border: var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.08));
  --dify-border-strong: var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.16));
  --dify-surface: var(--dsw-alias-bg-layer-1, #171a21);
  --dify-surface-2: var(--dsw-alias-bg-layer-2, #1f232c);
  --dify-base: var(--dsw-alias-bg-base, #111418);
  --dify-text: var(--dsw-alias-label-primary, #e8eaf0);
  --dify-muted: var(--dsw-alias-label-secondary, #9aa3b2);
  --dify-accent: var(--dsw-alias-button-info-fill, #4d7cff);
  --dify-success: var(--dsw-alias-state-success-primary, #3aa675);
  --dify-warn: var(--dsw-alias-state-warn-primary, #d99a2b);
  --dify-danger: var(--dsw-alias-state-error-primary, #e5604d);
  height: 100%;
  min-height: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--dify-base);
  color: var(--dify-text);
  font-size: 13px;
  line-height: 1.45;
}

.dify-studio *,
.dify-studio *::before,
.dify-studio *::after {
  box-sizing: border-box;
}

.dify-toolbar {
  flex: none;
  min-height: 48px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  background: var(--dify-surface);
  border-bottom: 1px solid var(--dify-border);
}

.dify-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 650;
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.dify-brand-mark {
  width: 22px;
  height: 22px;
  display: grid;
  place-items: center;
  border-radius: 7px;
  background: var(--dify-accent);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}

.dify-brand-sub {
  color: var(--dify-muted);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding-left: 2px;
}

.dify-name {
  width: min(260px, 28vw);
  min-width: 120px;
  padding: 6px 9px;
  border-radius: 7px;
  border: 1px solid var(--dify-border);
  background: var(--dify-surface-2);
  color: var(--dify-text);
  font: inherit;
  font-weight: 550;
  outline: none;
}

.dify-name:focus {
  border-color: var(--dify-accent);
}

.dify-toolbar-spacer {
  flex: 1;
}

.dify-status {
  color: var(--dify-muted);
  font-size: 11px;
  white-space: nowrap;
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dify-btn {
  appearance: none;
  border: 1px solid var(--dify-border-strong);
  background: var(--dify-surface-2);
  color: var(--dify-text);
  border-radius: 7px;
  padding: 6px 12px;
  font: inherit;
  font-size: 12px;
  line-height: 1.2;
  cursor: pointer;
  white-space: nowrap;
}

.dify-btn:hover:not(:disabled) {
  border-color: var(--dify-accent);
}

.dify-btn:disabled {
  opacity: 0.5;
  cursor: default;
}

.dify-btn.is-primary {
  background: var(--dsw-alias-button-primary-fill, #e8eaf0);
  border-color: transparent;
  color: var(--dsw-alias-label-primary-foreground, #111418);
  font-weight: 600;
  padding-inline: 16px;
}

.dify-btn.is-primary:hover:not(:disabled) {
  background: var(--dsw-alias-button-primary-hover, #d5d8de);
  border-color: transparent;
}

.dify-btn.is-ghost {
  border-color: transparent;
  background: transparent;
  color: var(--dify-muted);
  padding: 3px 6px;
}

.dify-main {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 176px minmax(0, 1fr) 308px;
}

.dify-palette {
  min-height: 0;
  overflow: auto;
  padding: 12px 10px;
  background: var(--dify-surface);
  border-right: 1px solid var(--dify-border);
}

.dify-section-title {
  margin: 2px 4px 9px;
  color: var(--dify-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.dify-palette-item {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 8px;
  padding: 8px 9px;
  border: 1px solid var(--dify-border);
  border-radius: 9px;
  background: var(--dify-surface-2);
  cursor: grab;
  user-select: none;
}

.dify-palette-item:hover {
  border-color: var(--dify-border-strong);
}

.dify-palette-item:active {
  cursor: grabbing;
}

.dify-palette-glyph {
  flex: none;
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border-radius: 7px;
  color: #fff;
  font-size: 10px;
  font-weight: 700;
}

.dify-palette-start .dify-palette-glyph {
  background: var(--dify-success);
}

.dify-palette-llm .dify-palette-glyph {
  background: var(--dify-accent);
}

.dify-palette-template-transform .dify-palette-glyph {
  background: var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff);
  font-size: 8px;
}

.dify-palette-if-else .dify-palette-glyph {
  background: var(--dify-warn);
  font-size: 9px;
}

.dify-palette-variable-assigner .dify-palette-glyph {
  background: var(--dify-success);
  font-size: 8px;
}

.dify-palette-end .dify-palette-glyph {
  background: var(--dsw-alias-state-idle-primary, #8b93a7);
}

.dify-palette-section-title {
  margin-top: 12px;
  font-size: 10px;
  opacity: 0.85;
}

.dify-palette-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.dify-palette-text strong {
  font-size: 12px;
  font-weight: 600;
}

.dify-palette-text small {
  color: var(--dify-muted);
  font-size: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dify-palette-hint {
  margin: 14px 4px 0;
  color: var(--dify-muted);
  font-size: 11px;
  line-height: 1.6;
}

.dify-canvas {
  position: relative;
  min-width: 0;
  min-height: 0;
  height: 100%;
  background: var(--dify-base);
}

.dify-canvas .react-flow {
  width: 100%;
  height: 100%;
}

.dify-canvas .react-flow__pane {
  cursor: grab;
}

.dify-canvas .react-flow__edge-path {
  stroke: var(--dify-border-strong);
  stroke-width: 1.6;
}

.dify-canvas .react-flow__edge.selected .react-flow__edge-path {
  stroke: var(--dify-accent);
}

.dify-canvas .react-flow__connection-path {
  stroke: var(--dify-accent);
  stroke-width: 1.6;
}

.dify-canvas .react-flow__controls {
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--dify-border);
}

.dify-canvas .react-flow__controls-button {
  background: var(--dify-surface);
  color: var(--dify-text);
  border-bottom: 1px solid var(--dify-border);
  fill: currentColor;
}

.dify-canvas .react-flow__controls-button:hover {
  background: var(--dify-surface-2);
}

.dify-canvas .react-flow__controls-button svg {
  fill: currentColor;
}

.dify-canvas .react-flow__minimap {
  background: var(--dify-surface);
  border: 1px solid var(--dify-border);
  border-radius: 8px;
  overflow: hidden;
}

.dify-canvas .react-flow__attribution {
  background: transparent;
  font-size: 9px;
  opacity: 0.65;
}

.dify-canvas .react-flow__attribution a {
  color: var(--dify-muted);
}

.dify-node {
  width: 220px;
  padding: 9px 10px 10px;
  border: 1px solid var(--dify-border-strong);
  border-radius: 12px;
  background: var(--dify-surface);
  color: var(--dify-text);
  box-shadow: 0 5px 16px rgba(0, 0, 0, 0.18);
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}

.dify-node.is-selected {
  border-color: var(--dify-accent);
  box-shadow: 0 0 0 1px var(--dify-accent), 0 6px 18px rgba(0, 0, 0, 0.22);
}

.dify-node-head {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 6px;
}

.dify-node-badge {
  flex: none;
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--node-accent, var(--dify-accent));
  color: #fff;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.dify-node-title {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dify-node-body {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: var(--dify-muted);
  font-size: 11px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
  min-height: 16px;
}

.dify-branch-labels {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  margin-top: 4px;
}

.dify-branch-label {
  font-size: 9px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.02em;
}

.dify-branch-label.is-true {
  color: var(--dify-success);
}

.dify-branch-label.is-false {
  color: var(--dify-danger);
}

.dify-studio .react-flow__handle.dify-handle {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--dify-surface);
  border: 2px solid var(--node-accent, var(--dify-accent));
}

.dify-studio .react-flow__handle.dify-handle:hover {
  background: var(--node-accent, var(--dify-accent));
}

.dify-studio .react-flow__handle.dify-handle-true {
  top: calc(100% - 34px);
}

.dify-studio .react-flow__handle.dify-handle-false {
  top: calc(100% - 16px);
}

.dify-inspector {
  min-height: 0;
  overflow: auto;
  padding: 12px;
  background: var(--dify-surface);
  border-left: 1px solid var(--dify-border);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dify-inspector-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dify-kind-pill {
  display: inline-flex;
  align-items: center;
  padding: 2px 7px;
  border-radius: 5px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #fff;
}

.dify-kind-start {
  background: var(--dify-success);
}

.dify-kind-llm {
  background: var(--dify-accent);
}

.dify-kind-end {
  background: var(--dsw-alias-state-idle-primary, #8b93a7);
}

.dify-link-danger {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dify-danger);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
  padding: 2px 4px;
}

.dify-link-danger:hover {
  text-decoration: underline;
}

.dify-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.dify-field > span {
  color: var(--dify-muted);
  font-size: 11px;
  font-weight: 550;
}

.dify-field > small {
  color: var(--dify-muted);
  font-size: 10px;
  line-height: 1.5;
}

.dify-field input,
.dify-field textarea,
.dify-field select {
  width: 100%;
  border: 1px solid var(--dify-border);
  border-radius: 7px;
  background: var(--dify-surface-2);
  color: var(--dify-text);
  padding: 7px 9px;
  font: inherit;
  font-size: 12px;
  line-height: 1.5;
  outline: none;
  resize: vertical;
}

.dify-field select {
  resize: none;
  padding-right: 4px;
}

.dify-field textarea {
  min-height: 68px;
}

.dify-field input:focus,
.dify-field textarea:focus,
.dify-field select:focus {
  border-color: var(--dify-accent);
}

.dify-node-id {
  color: var(--dify-muted);
  font-size: 10px;
  line-height: 1.5;
  word-break: break-all;
}

.dify-node-id code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  color: var(--dify-text);
}

.dify-condition {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px;
  border: 1px solid var(--dify-border);
  border-radius: 8px;
  background: var(--dify-surface-2);
  margin-bottom: 8px;
}

.dify-condition-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  color: var(--dify-muted);
  font-size: 11px;
  font-weight: 600;
}

.dify-model-note {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 8px 10px;
  border: 1px solid var(--dify-border);
  border-radius: 8px;
  background: var(--dify-surface-2);
}

.dify-model-note > span {
  color: var(--dify-muted);
  font-size: 11px;
}

.dify-model-note > strong {
  font-size: 12px;
  font-weight: 600;
  word-break: break-word;
}

.dify-model-note > small {
  color: var(--dify-muted);
  font-size: 10px;
}

.dify-inspector-empty,
.dify-inspector-hint {
  margin: 4px 0;
  color: var(--dify-muted);
  font-size: 12px;
  line-height: 1.7;
}

.dify-banner {
  padding: 7px 10px;
  border-radius: 7px;
  border: 1px solid var(--dify-border-strong);
  background: var(--dify-surface-2);
  font-size: 12px;
  line-height: 1.5;
  word-break: break-word;
}

.dify-banner.is-warning {
  margin: 8px 12px 0;
  border-color: var(--dify-warn);
  color: var(--dify-warn);
}

.dify-banner.is-error {
  border-color: var(--dify-danger);
  color: var(--dify-danger);
  margin-bottom: 8px;
}

.dify-run {
  flex: none;
  height: 196px;
  min-height: 120px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 14px 10px;
  background: var(--dify-surface);
  border-top: 1px solid var(--dify-border);
}

.dify-run-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--dify-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.dify-run-head-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  text-transform: none;
  letter-spacing: 0;
  font-weight: 500;
}

.dify-run-status {
  color: var(--dify-muted);
  font-size: 11px;
}

.dify-run-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding-right: 2px;
}

.dify-run-empty {
  color: var(--dify-muted);
  font-size: 12px;
  padding: 8px 2px;
}

.dify-run-output-label {
  margin-bottom: 4px;
  color: var(--dify-muted);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.dify-run-output {
  margin-bottom: 8px;
  padding: 8px 10px;
  border: 1px solid var(--dify-border);
  border-radius: 7px;
  background: var(--dify-surface-2);
  font-size: 12px;
  line-height: 1.65;
  white-space: pre-wrap;
  word-break: break-word;
}

.dify-steps {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dify-step {
  border: 1px solid var(--dify-border);
  border-radius: 6px;
  background: var(--dify-surface-2);
}

.dify-step > summary {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 8px;
  cursor: pointer;
  font-size: 11px;
  color: var(--dify-text);
  list-style: none;
}

.dify-step > summary::-webkit-details-marker {
  display: none;
}

.dify-step-dot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dify-muted);
}

.dify-step-start {
  background: var(--dify-success);
}

.dify-step-llm {
  background: var(--dify-accent);
}

.dify-step-end {
  background: var(--dsw-alias-state-idle-primary, #8b93a7);
}

.dify-step-meta {
  margin-left: auto;
  color: var(--dify-muted);
  font-size: 10px;
  white-space: nowrap;
}

.dify-branch-chip {
  display: inline-block;
  margin-right: 6px;
  padding: 0 4px;
  border: 1px solid currentColor;
  border-radius: 4px;
  font-size: 9px;
  font-weight: 700;
  line-height: 1.4;
  vertical-align: 1px;
}

.dify-branch-chip.is-true {
  color: var(--dify-success);
}

.dify-branch-chip.is-false {
  color: var(--dify-danger);
}

.dify-step-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 4px 8px 8px;
  border-top: 1px solid var(--dify-border);
}

.dify-step-body > div > span {
  display: block;
  margin-bottom: 2px;
  color: var(--dify-muted);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.dify-step-body pre {
  margin: 0;
  padding: 5px 7px;
  border-radius: 5px;
  background: var(--dify-base);
  color: var(--dify-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
}

.dify-usage {
  margin-top: 6px;
  color: var(--dify-muted);
  font-size: 10px;
}

@media (max-width: 1000px) {
  .dify-main {
    grid-template-columns: 150px minmax(0, 1fr) 250px;
  }

  .dify-brand-sub {
    display: none;
  }
}
`;var il=["start","end","llm","template-transform","if-else","variable-assigner"],sl=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],vm="0.2.0";function al(){return{version:vm,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u7ED3\u675F"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}var C=require("react/jsx-runtime"),en="difyStudio",Sr="dify-studio",ll="application/dify-studio-node",Er={panel:"Dify Studio",brand:"Dify Studio",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.runRunning":"\u8FD0\u884C\u4E2D\u2026","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.end":"\u7ED3\u675F","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.endDesc":"\u8F93\u51FA\u6700\u7EC8\u7ED3\u679C","palette.hint":"\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4F1A\u628A\u4E0A\u6E38\u8F93\u51FA\u4F5C\u4E3A\u6700\u7EC8\u7ED3\u679C\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.done":"\u8FD0\u884C\u5B8C\u6210","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F"},_m={panel:"Dify Studio",brand:"Dify Studio",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.runRunning":"Running\u2026","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.end":"End","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.endDesc":"Emit the final result","palette.hint":"Drag nodes onto the canvas and connect handles. Select a node to edit it on the right.","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The End node emits the upstream output as the final result.","inspector.delete":"Delete node","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.step":"Node","run.output":"Final output","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.done":"Run finished","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch"},Ke=class extends Error{constructor(n,o){super(n);no(this,"code");this.name="StudioApiError",this.code=o}};function Sm(e){let t=`/dify-studio/${e}`;if(typeof document>"u")return t;try{let n=new URL(document.baseURI);return n.protocol!=="http:"&&n.protocol!=="https:"?t:(n.pathname.endsWith("/")||(n.pathname+="/"),n.search="",n.hash="",new URL(`dify-studio/${e}`,n).pathname)}catch{return t}}async function Qn(e,t={},n=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),n);try{let i;try{i=await fetch(Sm(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:o.signal,credentials:"same-origin"})}catch(l){throw o.signal.aborted?new Ke("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Ke(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${l instanceof Error?l.message:String(l)}`,"CONNECTION")}let s;try{s=await i.json()}catch{throw new Ke(`HTTP ${i.status}`,"PARSE")}let a=s!==null&&typeof s=="object"?s:{};if(!i.ok||a.ok===!1){let l=a.error!==null&&typeof a.error=="object"?a.error:{},c=typeof l.message=="string"?l.message:`HTTP ${i.status}`,d=typeof l.code=="string"?l.code:void 0;throw new Ke(c,d)}if(!("value"in a))throw new Ke("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return a.value}finally{clearTimeout(r)}}var Em={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)"},Nm={start:"START",end:"END",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR"};function km(e,t,n){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,r;return e==="start"?r={kind:e,title:n.start,input:n.input}:e==="llm"?r={kind:e,title:n.llm,systemPrompt:"",prompt:"{{input}}"}:e==="template-transform"?r={kind:e,title:n.template,template:"{{input}}"}:e==="if-else"?r={kind:e,title:n.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]}:e==="variable-assigner"?r={kind:e,title:n.assigner,assignments:[{name:"var1",value:"{{input}}"}]}:r={kind:e,title:n.end},{id:o,type:e,position:t,data:r}}function Cm(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end")return"\u2014";if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],i=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}let t=e.provider&&e.model?`${e.provider} / ${e.model}`:"",n=e.prompt?.trim()||"{{input}}";return t?`${t}
${n}`:n}function _r(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"}}function ut({data:e,selected:t}){let n=e,o=Em[n.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",r=Nm[n.kind]??"NODE",i=Cm(n);return(0,C.jsxs)("div",{className:`dify-node dify-node-${n.kind}${t?" is-selected":""}`,style:{"--node-accent":o},children:[n.kind!=="start"&&(0,C.jsx)(Le,{type:"target",position:K.Left,id:"in",className:"dify-handle"}),(0,C.jsxs)("div",{className:"dify-node-head",children:[(0,C.jsx)("span",{className:"dify-node-badge",children:r}),(0,C.jsx)("span",{className:"dify-node-title",children:n.title})]}),(0,C.jsx)("div",{className:"dify-node-body",children:i}),n.kind==="if-else"&&(0,C.jsxs)("div",{className:"dify-branch-labels","aria-hidden":"true",children:[(0,C.jsx)("span",{className:"dify-branch-label is-true",children:"true"}),(0,C.jsx)("span",{className:"dify-branch-label is-false",children:"false"})]}),n.kind==="if-else"?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Le,{type:"source",position:K.Right,id:"true",className:"dify-handle dify-handle-true"}),(0,C.jsx)(Le,{type:"source",position:K.Right,id:"false",className:"dify-handle dify-handle-false"})]}):n.kind!=="end"?(0,C.jsx)(Le,{type:"source",position:K.Right,id:"out",className:"dify-handle"}):null]})}var cl={start:ut,llm:ut,end:ut,"template-transform":ut,"if-else":ut,"variable-assigner":ut};function Mm(e){let[t,n]=(0,se.useState)(0);return(0,se.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>n(o=>o+1))},[e]),t}function dl({locale:e}){let t=Mm(e),n=(0,se.useCallback)(I=>{try{let X=e.bind(en)(I);if(typeof X=="string")return X}catch{}return I in Er?Er[I]:I},[e,t]),[o,r]=(0,se.useState)(""),[i,s,a]=Ga([]),[l,c,d]=Ua([]),[f,u]=(0,se.useState)(null),[p,h]=(0,se.useState)(!1),[x,w]=(0,se.useState)(null),[y,v]=(0,se.useState)(!1),[g,b]=(0,se.useState)(null),[E,S]=(0,se.useState)(null),[k,$]=(0,se.useState)(null),[A,V]=(0,se.useState)(null),[T,F]=(0,se.useState)(null),[H,m]=(0,se.useState)(""),{fitView:_,screenToFlowPosition:N}=Jt(),M=(0,se.useCallback)(I=>{r(I.app?.name||"\u65B0\u5DE5\u4F5C\u6D41");let X=(I.workflow?.graph?.nodes??[]).map(oe=>({id:oe.id,type:oe.type,position:oe.position,data:{...oe.data}})),Q=(I.workflow?.graph?.edges??[]).map(oe=>({id:oe.id,source:oe.source,target:oe.target,sourceHandle:oe.sourceHandle??"out",targetHandle:oe.targetHandle??"in",..._r(oe.sourceHandle)?{style:_r(oe.sourceHandle)}:{}}));s(X),c(Q),u(null),F(null),V(null),window.setTimeout(()=>{try{_({padding:.25,duration:200})}catch{}},80)},[_,c,s]);(0,se.useEffect)(()=>{let I=!0;return w("load"),m(n("status.loading")),Qn("bootstrap",{},6e4).then(X=>{I&&(M(X.workflow),b(X.savedAt),S(X.model),$(X.warning??null),v(!1),h(!0),m(""))}).catch(X=>{I&&(M(al()),h(!0),V(X instanceof Error?X.message:String(X)),m(""))}).finally(()=>{I&&w(null)}),()=>{I=!1}},[]);let D=(0,se.useCallback)(()=>v(!0),[]),R=(0,se.useCallback)(I=>{a(I),I.some(X=>X?.type==="position"||X?.type==="add"||X?.type==="remove"||X?.type==="replace")&&D()},[D,a]),B=(0,se.useCallback)(I=>{d(I),I.some(X=>X?.type==="add"||X?.type==="remove"||X?.type==="replace")&&D()},[D,d]),L=(0,se.useCallback)(I=>{let X=_r(I.sourceHandle);c(Q=>xr({...I,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:I.sourceHandle??"out",targetHandle:I.targetHandle??"in",...X?{style:X}:{}},Q)),D()},[D,c]),W=(0,se.useCallback)(I=>{I.preventDefault();let X=I.dataTransfer.getData(ll);if(!il.includes(X))return;let Q=N({x:I.clientX,y:I.clientY}),oe=km(X,{x:Q.x-100,y:Q.y-36},{start:n("palette.start"),llm:n("palette.llm"),end:n("palette.end"),template:n("palette.template"),ifElse:n("palette.ifElse"),assigner:n("palette.assigner"),input:n("run.defaultInput")});s(ce=>[...ce,oe]),u(oe.id),D()},[D,N,s,n]),J=(0,se.useCallback)(I=>{I.preventDefault(),I.dataTransfer.dropEffect="move"},[]),Z=(0,se.useMemo)(()=>f===null?null:i.find(I=>I.id===f)??null,[i,f]),Y=Z?Z.data:null,te=(0,se.useCallback)(I=>{f!==null&&(s(X=>X.map(Q=>Q.id===f?{...Q,data:{...Q.data,...I}}:Q)),D())},[D,f,s]),G=(0,se.useCallback)(I=>{f!==null&&(s(X=>X.map(Q=>{if(Q.id!==f)return Q;let oe=Q.data;return{...Q,data:{...Q.data,conditions:I([...oe.conditions??[]])}}})),D())},[D,f,s]),O=(0,se.useCallback)(I=>{f!==null&&(s(X=>X.map(Q=>{if(Q.id!==f)return Q;let oe=Q.data;return{...Q,data:{...Q.data,assignments:I([...oe.assignments??[]])}}})),D())},[D,f,s]),q=(0,se.useCallback)(()=>{f!==null&&(s(I=>I.filter(X=>X.id!==f)),c(I=>I.filter(X=>X.source!==f&&X.target!==f)),u(null),D())},[D,f,c,s]),ne=(0,se.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:i.map(I=>({id:String(I.id),type:I.data.kind,position:{x:I.position?.x??0,y:I.position?.y??0},data:{...I.data}})),edges:l.map(I=>({id:String(I.id),source:String(I.source),target:String(I.target),sourceHandle:typeof I.sourceHandle=="string"?I.sourceHandle:null,targetHandle:typeof I.targetHandle=="string"?I.targetHandle:null}))}}}),[l,o,i]),ee=(0,se.useCallback)(I=>I instanceof Ke?I.code?`${I.message}\uFF08${I.code}\uFF09`:I.message:I instanceof Error?I.message:String(I),[]),U=(0,se.useCallback)(async()=>{if(x===null){w("save"),V(null);try{let I=await Qn("save",{workflow:ne()},6e4);b(I.savedAt),v(!1),m(n("status.saved"))}catch(I){V(ee(I))}finally{w(null)}}},[x,ee,n,ne]),j=(0,se.useCallback)(async()=>{if(x===null&&!(y&&!window.confirm(n("run.confirmReload")))){w("load"),V(null),m(n("status.loading"));try{let I=await Qn("bootstrap",{},6e4);M(I.workflow),b(I.savedAt),S(I.model),$(I.warning??null),v(!1),m("")}catch(I){V(ee(I)),m("")}finally{w(null)}}},[M,x,y,ee,n]),re=(0,se.useCallback)(async()=>{if(x===null){w("run"),V(null),F(null),m(n("status.running"));try{let I=ne(),X=I.workflow.graph.nodes.find(oe=>oe.type==="start"),Q=await Qn("run",{workflow:I,input:X?.data.input??""},6e5);F(Q),m(n("status.done"))}catch(I){V(ee(I)),m("")}finally{w(null)}}},[x,ee,n,ne]),ie=g?`${n("toolbar.saved")} ${(()=>{try{return new Date(g).toLocaleTimeString()}catch{return""}})()}`:"",le=[{key:"basic",title:n("palette.section.basic"),items:[{kind:"start",label:n("palette.start"),desc:n("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:n("palette.end"),desc:n("palette.endDesc"),glyph:"\u25A0"}]},{key:"model",title:n("palette.section.model"),items:[{kind:"llm",label:n("palette.llm"),desc:n("palette.llmDesc"),glyph:"AI"}]},{key:"logic",title:n("palette.section.logic"),items:[{kind:"template-transform",label:n("palette.template"),desc:n("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:n("palette.ifElse"),desc:n("palette.ifElseDesc"),glyph:"IF"},{kind:"variable-assigner",label:n("palette.assigner"),desc:n("palette.assignerDesc"),glyph:"VAR"}]}];return(0,C.jsxs)("div",{className:"dify-studio",children:[(0,C.jsxs)("header",{className:"dify-toolbar",children:[(0,C.jsxs)("div",{className:"dify-brand",children:[(0,C.jsx)("span",{className:"dify-brand-mark","aria-hidden":"true",children:"D"}),(0,C.jsx)("span",{children:n("brand")}),(0,C.jsx)("span",{className:"dify-brand-sub",children:n("brandSub")})]}),(0,C.jsx)("input",{className:"dify-name",value:o,onChange:I=>{r(I.target.value),D()},placeholder:n("toolbar.untitled"),"aria-label":n("toolbar.untitled"),spellCheck:!1}),(0,C.jsx)("span",{className:"dify-toolbar-spacer"}),(0,C.jsx)("span",{className:"dify-status",title:ie||void 0,children:x==="load"?n("toolbar.loading"):y?n("toolbar.dirty"):ie||n("toolbar.default")}),(0,C.jsx)("button",{className:"dify-btn",type:"button",onClick:j,disabled:x!==null,children:n("toolbar.reload")}),(0,C.jsx)("button",{className:"dify-btn",type:"button",onClick:U,disabled:x!==null||!p,children:n("toolbar.save")}),(0,C.jsx)("button",{className:"dify-btn is-primary",type:"button",onClick:re,disabled:x!==null||!p,children:n(x==="run"?"toolbar.runRunning":"toolbar.run")})]}),k&&(0,C.jsx)("div",{className:"dify-banner is-warning",role:"status",children:k}),(0,C.jsxs)("div",{className:"dify-main",children:[(0,C.jsxs)("aside",{className:"dify-palette","aria-label":n("palette.title"),children:[(0,C.jsx)("div",{className:"dify-section-title",children:n("palette.title")}),le.map(I=>(0,C.jsxs)(se.default.Fragment,{children:[(0,C.jsx)("div",{className:"dify-section-title dify-palette-section-title",children:I.title}),I.items.map(X=>(0,C.jsxs)("div",{className:`dify-palette-item dify-palette-${X.kind}`,draggable:!0,onDragStart:Q=>{Q.dataTransfer.setData(ll,X.kind),Q.dataTransfer.effectAllowed="move"},title:X.desc,children:[(0,C.jsx)("span",{className:"dify-palette-glyph","aria-hidden":"true",children:X.glyph}),(0,C.jsxs)("span",{className:"dify-palette-text",children:[(0,C.jsx)("strong",{children:X.label}),(0,C.jsx)("small",{children:X.desc})]})]},X.kind))]},I.key)),(0,C.jsx)("p",{className:"dify-palette-hint",children:n("palette.hint")})]}),(0,C.jsx)("div",{className:"dify-canvas",onDragOver:J,onDrop:W,"data-testid":"dify-studio-canvas",children:(0,C.jsxs)(Ka,{nodes:i,edges:l,nodeTypes:cl,onNodesChange:R,onEdgesChange:B,onConnect:L,onNodeClick:(I,X)=>u(X.id),onPaneClick:()=>u(null),onNodesDelete:I=>{f&&I.some(X=>X.id===f)&&u(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.3,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,C.jsx)(ja,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,C.jsx)(el,{showInteractive:!1}),(0,C.jsx)(nl,{pannable:!0,zoomable:!0,nodeColor:"var(--dsw-alias-button-info-fill)",maskColor:"rgba(0,0,0,0.08)"})]})}),(0,C.jsxs)("aside",{className:"dify-inspector","aria-label":n("inspector.title"),children:[(0,C.jsx)("div",{className:"dify-section-title",children:n("inspector.title")}),Z&&Y?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)("div",{className:"dify-inspector-head",children:[(0,C.jsx)("span",{className:`dify-kind-pill dify-kind-${Y.kind}`,children:Y.kind.toUpperCase()}),(0,C.jsx)("button",{className:"dify-link-danger",type:"button",onClick:q,children:n("inspector.delete")})]}),(0,C.jsxs)("label",{className:"dify-field",children:[(0,C.jsx)("span",{children:n("inspector.titleField")}),(0,C.jsx)("input",{value:Y.title,onChange:I=>te({title:I.target.value}),maxLength:200})]}),(0,C.jsxs)("div",{className:"dify-node-id",children:[n("inspector.nodeId"),": ",(0,C.jsx)("code",{children:Z.id})]}),Y.kind==="start"&&(0,C.jsxs)("label",{className:"dify-field",children:[(0,C.jsx)("span",{children:n("inspector.input")}),(0,C.jsx)("textarea",{value:Y.input??"",onChange:I=>te({input:I.target.value}),rows:5,placeholder:n("run.defaultInput")})]}),Y.kind==="llm"&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)("label",{className:"dify-field",children:[(0,C.jsx)("span",{children:n("inspector.systemPrompt")}),(0,C.jsx)("textarea",{value:Y.systemPrompt??"",onChange:I=>te({systemPrompt:I.target.value}),rows:4,placeholder:"You are a helpful assistant."})]}),(0,C.jsxs)("label",{className:"dify-field",children:[(0,C.jsx)("span",{children:n("inspector.prompt")}),(0,C.jsx)("textarea",{value:Y.prompt??"",onChange:I=>te({prompt:I.target.value}),rows:7,placeholder:"{{input}}"}),(0,C.jsx)("small",{children:n("inspector.promptHint")})]}),(0,C.jsxs)("div",{className:"dify-model-note",children:[(0,C.jsx)("span",{children:n("inspector.model")}),(0,C.jsx)("strong",{children:Y.provider&&Y.model?`${Y.provider} / ${Y.model}`:E?`${E.provider} / ${E.model}${E.reasoningEffort?` \xB7 ${E.reasoningEffort}`:""}`:n("inspector.modelNone")}),!Y.provider&&E&&(0,C.jsx)("small",{children:n("inspector.modelDefault")})]}),(0,C.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),Y.kind==="template-transform"&&(0,C.jsxs)("label",{className:"dify-field",children:[(0,C.jsx)("span",{children:n("inspector.template")}),(0,C.jsx)("textarea",{value:Y.template??"",onChange:I=>te({template:I.target.value}),rows:8,placeholder:"{{input}}"}),(0,C.jsx)("small",{children:n("inspector.templateHint")})]}),Y.kind==="if-else"&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.ifElseHint")}),(0,C.jsxs)("label",{className:"dify-field",children:[(0,C.jsx)("span",{children:n("inspector.logic")}),(0,C.jsxs)("select",{value:Y.logic??"and",onChange:I=>te({logic:I.target.value==="or"?"or":"and"}),children:[(0,C.jsx)("option",{value:"and",children:n("inspector.logicAnd")}),(0,C.jsx)("option",{value:"or",children:n("inspector.logicOr")})]})]}),(Y.conditions??[]).map((I,X)=>(0,C.jsxs)("div",{className:"dify-condition",children:[(0,C.jsxs)("div",{className:"dify-condition-head",children:[(0,C.jsxs)("span",{children:[n("inspector.condition")," ",X+1]}),(0,C.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>G(Q=>Q.filter((oe,ce)=>ce!==X)),children:n("inspector.remove")})]}),(0,C.jsxs)("label",{className:"dify-field",children:[(0,C.jsx)("span",{children:n("inspector.conditionLeft")}),(0,C.jsx)("input",{value:I.left,onChange:Q=>G(oe=>oe.map((ce,ge)=>ge===X?{...ce,left:Q.target.value}:ce)),placeholder:"{{input}}"})]}),(0,C.jsxs)("label",{className:"dify-field",children:[(0,C.jsx)("span",{children:n("inspector.conditionOperator")}),(0,C.jsx)("select",{value:I.operator,onChange:Q=>G(oe=>oe.map((ce,ge)=>ge===X?{...ce,operator:Q.target.value}:ce)),children:sl.map(Q=>(0,C.jsx)("option",{value:Q,children:n(`operator.${Q}`)},Q))})]}),I.operator!=="isEmpty"&&I.operator!=="isNotEmpty"&&(0,C.jsxs)("label",{className:"dify-field",children:[(0,C.jsx)("span",{children:n("inspector.conditionRight")}),(0,C.jsx)("input",{value:I.right,onChange:Q=>G(oe=>oe.map((ce,ge)=>ge===X?{...ce,right:Q.target.value}:ce)),placeholder:"value"})]})]},X)),(0,C.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>G(I=>[...I,{left:"{{input}}",operator:"contains",right:""}]),children:n("inspector.addCondition")}),(0,C.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),Y.kind==="variable-assigner"&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.assignerHint")}),(Y.assignments??[]).map((I,X)=>(0,C.jsxs)("div",{className:"dify-condition",children:[(0,C.jsxs)("div",{className:"dify-condition-head",children:[(0,C.jsxs)("span",{children:[n("inspector.assignments")," ",X+1]}),(0,C.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>O(Q=>Q.filter((oe,ce)=>ce!==X)),children:n("inspector.remove")})]}),(0,C.jsxs)("label",{className:"dify-field",children:[(0,C.jsx)("span",{children:n("inspector.assignmentName")}),(0,C.jsx)("input",{value:I.name,onChange:Q=>O(oe=>oe.map((ce,ge)=>ge===X?{...ce,name:Q.target.value}:ce)),spellCheck:!1})]}),(0,C.jsxs)("label",{className:"dify-field",children:[(0,C.jsx)("span",{children:n("inspector.assignmentValue")}),(0,C.jsx)("input",{value:I.value,onChange:Q=>O(oe=>oe.map((ce,ge)=>ge===X?{...ce,value:Q.target.value}:ce)),placeholder:"{{input}}"})]})]},X)),(0,C.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>O(I=>[...I,{name:`var${I.length+1}`,value:"{{input}}"}]),children:n("inspector.addAssignment")}),(0,C.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),Y.kind==="end"&&(0,C.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.endHint")})]}):(0,C.jsx)("p",{className:"dify-inspector-empty",children:n("inspector.empty")})]})]}),(0,C.jsxs)("footer",{className:"dify-run",children:[(0,C.jsxs)("div",{className:"dify-run-head",children:[(0,C.jsx)("span",{children:n("run.title")}),(0,C.jsxs)("span",{className:"dify-run-head-actions",children:[H&&(0,C.jsx)("span",{className:"dify-run-status",children:H}),T&&(0,C.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{F(null),m("")},children:n("run.clear")})]})]}),(0,C.jsxs)("div",{className:"dify-run-scroll",children:[A&&(0,C.jsx)("div",{className:"dify-banner is-error",role:"alert",children:A}),T?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("div",{className:"dify-run-output-label",children:n("run.output")}),(0,C.jsx)("div",{className:"dify-run-output",children:T.output||n("run.empty")}),(0,C.jsx)("div",{className:"dify-steps",children:T.steps.map((I,X)=>(0,C.jsxs)("details",{className:"dify-step",children:[(0,C.jsxs)("summary",{children:[(0,C.jsx)("span",{className:`dify-step-dot dify-step-${I.nodeType}`}),(0,C.jsx)("span",{children:I.title}),(0,C.jsxs)("span",{className:"dify-step-meta",children:[I.branch&&(0,C.jsx)("span",{className:`dify-branch-chip is-${I.branch}`,children:I.branch==="true"?n("run.branchTrue"):n("run.branchFalse")}),I.provider&&I.model?`${I.provider}/${I.model} \xB7 `:"",I.ms," ms"]})]}),(0,C.jsxs)("div",{className:"dify-step-body",children:[(0,C.jsxs)("div",{children:[(0,C.jsx)("span",{children:"input"}),(0,C.jsx)("pre",{children:I.input||"\u2014"})]}),(0,C.jsxs)("div",{children:[(0,C.jsx)("span",{children:"output"}),(0,C.jsx)("pre",{children:I.output||"\u2014"})]})]})]},`${I.nodeId}-${X}`))}),T.variables&&Object.keys(T.variables).length>0&&(0,C.jsxs)("div",{className:"dify-usage",children:[n("run.variables"),": ",Object.entries(T.variables).map(([I,X])=>`${I}=${X}`).join(" \xB7 ")]}),T.usage&&(0,C.jsxs)("div",{className:"dify-usage",children:["tokens: ",T.usage.inputTokens??0," in / ",T.usage.outputTokens??0," out"]})]}):(0,C.jsx)("div",{className:"dify-run-empty",children:A?"":H||n("run.hint")})]})]})]})}function ul(){return(0,C.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,C.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,C.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,C.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,C.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Im=["slots","locale"];function Dm(e){let t=e.locale;e.effect(()=>t.register(en,{zh:Er,en:_m}),"dify-studio: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-dify-studio",r.textContent=`${ol}
${rl}`,document.head.appendChild(r),()=>{r.remove()}},"dify-studio: styles");let n=t.bind(en),o=()=>(0,C.jsx)(vr,{children:(0,C.jsx)(dl,{locale:t})});e.slots.inject("main",()=>e.slots.register({name:"main",key:Sr,locale:en},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Sr,order:20,locale:en,label:()=>n("panel")},ul))}
/*! Bundled license information:

use-sync-external-store/cjs/use-sync-external-store-shim.production.js:
  (**
   * @license React
   * use-sync-external-store-shim.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.production.js:
  (**
   * @license React
   * use-sync-external-store-shim/with-selector.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
return module.exports; } });
