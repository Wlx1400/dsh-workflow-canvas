var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-dify-studio", factory: (require) => {
"use strict";var mc=Object.create;var Pt=Object.defineProperty;var yc=Object.getOwnPropertyDescriptor;var bc=Object.getOwnPropertyNames;var wc=Object.getPrototypeOf,xc=Object.prototype.hasOwnProperty;var vc=(e,t,n)=>t in e?Pt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var tn=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),_c=(e,t)=>{for(var n in t)Pt(e,n,{get:t[n],enumerable:!0})},zr=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of bc(t))!xc.call(e,r)&&r!==n&&Pt(e,r,{get:()=>t[r],enumerable:!(o=yc(t,r))||o.enumerable});return e};var to=(e,t,n)=>(n=e!=null?mc(wc(e)):{},zr(t||!e||!e.__esModule?Pt(n,"default",{value:e,enumerable:!0}):n,e)),Sc=e=>zr(Pt({},"__esModule",{value:!0}),e);var no=(e,t,n)=>vc(e,typeof t!="symbol"?t+"":t,n);var Is=tn(Ms=>{"use strict";var Dt=require("react");function Vp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Bp=typeof Object.is=="function"?Object.is:Vp,Fp=Dt.useState,Wp=Dt.useEffect,Xp=Dt.useLayoutEffect,Yp=Dt.useDebugValue;function Zp(e,t){var n=t(),o=Fp({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return Xp(function(){r.value=n,r.getSnapshot=t,hr(r)&&i({inst:r})},[e,n,t]),Wp(function(){return hr(r)&&i({inst:r}),e(function(){hr(r)&&i({inst:r})})},[e]),Yp(n),n}function hr(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Bp(e,n)}catch{return!0}}function qp(e,t){return t()}var Kp=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?qp:Zp;Ms.useSyncExternalStore=Dt.useSyncExternalStore!==void 0?Dt.useSyncExternalStore:Kp});var As=tn((Ry,Ds)=>{"use strict";Ds.exports=Is()});var zs=tn(Ps=>{"use strict";var Wn=require("react"),Gp=As();function Up(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Qp=typeof Object.is=="function"?Object.is:Up,jp=Gp.useSyncExternalStore,Jp=Wn.useRef,eh=Wn.useEffect,th=Wn.useMemo,nh=Wn.useDebugValue;Ps.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=Jp(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=th(function(){function l(p){if(!c){if(c=!0,d=p,p=o(p),r!==void 0&&s.hasValue){var h=s.value;if(r(h,p))return f=h}return f=p}if(h=f,Qp(d,p))return h;var w=o(p);return r!==void 0&&r(h,w)?(d=p,h):(d=p,f=w)}var c=!1,d,f,u=n===void 0?null:n;return[function(){return l(t())},u===null?void 0:function(){return l(u())}]},[t,n,o,r]);var a=jp(e,i[0],i[1]);return eh(function(){s.hasValue=!0,s.value=a},[a]),nh(a),a}});var Hs=tn((Ly,Ts)=>{"use strict";Ts.exports=zs()});var Pm={};_c(Pm,{PANEL_ID:()=>Sr,StudioIcon:()=>fl,StudioNodeView:()=>Be,StudioPage:()=>ul,apply:()=>Am,inject:()=>Dm,nodeTypes:()=>dl});module.exports=Sc(Pm);var ie=to(require("react"),1);var z=require("react/jsx-runtime"),P=require("react");function fe(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,o;n<e.length;n++)(o=fe(e[n]))!==""&&(t+=(t&&" ")+o);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var Ec={value:()=>{}};function Je(){for(var e=0,t=arguments.length,n={},o;e<t;++e){if(!(o=arguments[e]+"")||o in n||/[\s.]/.test(o))throw new Error("illegal type: "+o);n[o]=[]}return new nn(n)}function nn(e){this._=e}function Nc(e,t){return e.trim().split(/^|\s+/).map(function(n){var o="",r=n.indexOf(".");if(r>=0&&(o=n.slice(r+1),n=n.slice(0,r)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:o}})}nn.prototype=Je.prototype={constructor:nn,on:function(e,t){var n=this._,o=Nc(e+"",n),r,i=-1,s=o.length;if(arguments.length<2){for(;++i<s;)if((r=(e=o[i]).type)&&(r=kc(n[r],e.name)))return r;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<s;)if(r=(e=o[i]).type)n[r]=Tr(n[r],e.name,t);else if(t==null)for(r in n)n[r]=Tr(n[r],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new nn(e)},call:function(e,t){if((r=arguments.length-2)>0)for(var n=new Array(r),o=0,r,i;o<r;++o)n[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(t,n)}};function kc(e,t){for(var n=0,o=e.length,r;n<o;++n)if((r=e[n]).name===t)return r.value}function Tr(e,t,n){for(var o=0,r=e.length;o<r;++o)if(e[o].name===t){e[o]=Ec,e=e.slice(0,o).concat(e.slice(o+1));break}return n!=null&&e.push({name:t,value:n}),e}var oo="http://www.w3.org/1999/xhtml",Hr={svg:"http://www.w3.org/2000/svg",xhtml:oo,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function zt(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Hr.hasOwnProperty(t)?{space:Hr[t],local:e}:e}function Cc(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===oo&&t.documentElement.namespaceURI===oo?t.createElement(e):t.createElementNS(n,e)}}function Mc(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function $r(e){var t=zt(e);return(t.local?Mc:Cc)(t)}function Ic(){}function rn(e){return e==null?Ic:function(){return this.querySelector(e)}}function Dc(e){typeof e!="function"&&(e=rn(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=new Array(s),l,c,d=0;d<s;++d)(l=i[d])&&(c=e.call(l,l.__data__,d,i))&&("__data__"in l&&(c.__data__=l.__data__),a[d]=c);return new we(o,this._parents)}function Ac(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Pc(){return[]}function io(e){return e==null?Pc:function(){return this.querySelectorAll(e)}}function zc(e){return function(){return Ac(e.apply(this,arguments))}}function Tc(e){typeof e=="function"?e=zc(e):e=io(e);for(var t=this._groups,n=t.length,o=[],r=[],i=0;i<n;++i)for(var s=t[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&(o.push(e.call(l,l.__data__,c,s)),r.push(l));return new we(o,r)}function so(e){return function(){return this.matches(e)}}function Rr(e){return function(t){return t.matches(e)}}var Hc=Array.prototype.find;function $c(e){return function(){return Hc.call(this.children,e)}}function Rc(){return this.firstElementChild}function Oc(e){return this.select(e==null?Rc:$c(typeof e=="function"?e:Rr(e)))}var Lc=Array.prototype.filter;function Vc(){return Array.from(this.children)}function Bc(e){return function(){return Lc.call(this.children,e)}}function Fc(e){return this.selectAll(e==null?Vc:Bc(typeof e=="function"?e:Rr(e)))}function Wc(e){typeof e!="function"&&(e=so(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new we(o,this._parents)}function Or(e){return new Array(e.length)}function Xc(){return new we(this._enter||this._groups.map(Or),this._parents)}function on(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}on.prototype={constructor:on,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Yc(e){return function(){return e}}function Zc(e,t,n,o,r,i){for(var s=0,a,l=t.length,c=i.length;s<c;++s)(a=t[s])?(a.__data__=i[s],o[s]=a):n[s]=new on(e,i[s]);for(;s<l;++s)(a=t[s])&&(r[s]=a)}function qc(e,t,n,o,r,i,s){var a,l,c=new Map,d=t.length,f=i.length,u=new Array(d),p;for(a=0;a<d;++a)(l=t[a])&&(u[a]=p=s.call(l,l.__data__,a,t)+"",c.has(p)?r[a]=l:c.set(p,l));for(a=0;a<f;++a)p=s.call(e,i[a],a,i)+"",(l=c.get(p))?(o[a]=l,l.__data__=i[a],c.delete(p)):n[a]=new on(e,i[a]);for(a=0;a<d;++a)(l=t[a])&&c.get(u[a])===l&&(r[a]=l)}function Kc(e){return e.__data__}function Gc(e,t){if(!arguments.length)return Array.from(this,Kc);var n=t?qc:Zc,o=this._parents,r=this._groups;typeof e!="function"&&(e=Yc(e));for(var i=r.length,s=new Array(i),a=new Array(i),l=new Array(i),c=0;c<i;++c){var d=o[c],f=r[c],u=f.length,p=Uc(e.call(d,d&&d.__data__,c,o)),h=p.length,w=a[c]=new Array(h),b=s[c]=new Array(h),y=l[c]=new Array(u);n(d,f,w,b,y,p,t);for(var _=0,g=0,x,k;_<h;++_)if(x=w[_]){for(_>=g&&(g=_+1);!(k=b[g])&&++g<h;);x._next=k||null}}return s=new we(s,o),s._enter=a,s._exit=l,s}function Uc(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Qc(){return new we(this._exit||this._groups.map(Or),this._parents)}function jc(e,t,n){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),t!=null&&(r=t(r),r&&(r=r.selection())),n==null?i.remove():n(i),o&&r?o.merge(r).order():r}function Jc(e){for(var t=e.selection?e.selection():e,n=this._groups,o=t._groups,r=n.length,i=o.length,s=Math.min(r,i),a=new Array(r),l=0;l<s;++l)for(var c=n[l],d=o[l],f=c.length,u=a[l]=new Array(f),p,h=0;h<f;++h)(p=c[h]||d[h])&&(u[h]=p);for(;l<r;++l)a[l]=n[l];return new we(a,this._parents)}function ed(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var o=e[t],r=o.length-1,i=o[r],s;--r>=0;)(s=o[r])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function td(e){e||(e=nd);function t(f,u){return f&&u?e(f.__data__,u.__data__):!f-!u}for(var n=this._groups,o=n.length,r=new Array(o),i=0;i<o;++i){for(var s=n[i],a=s.length,l=r[i]=new Array(a),c,d=0;d<a;++d)(c=s[d])&&(l[d]=c);l.sort(t)}return new we(r,this._parents).order()}function nd(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function od(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function rd(){return Array.from(this)}function id(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length;r<i;++r){var s=o[r];if(s)return s}return null}function sd(){let e=0;for(let t of this)++e;return e}function ad(){return!this.node()}function ld(e){for(var t=this._groups,n=0,o=t.length;n<o;++n)for(var r=t[n],i=0,s=r.length,a;i<s;++i)(a=r[i])&&e.call(a,a.__data__,i,r);return this}function cd(e){return function(){this.removeAttribute(e)}}function dd(e){return function(){this.removeAttributeNS(e.space,e.local)}}function ud(e,t){return function(){this.setAttribute(e,t)}}function fd(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function pd(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function hd(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function gd(e,t){var n=zt(e);if(arguments.length<2){var o=this.node();return n.local?o.getAttributeNS(n.space,n.local):o.getAttribute(n)}return this.each((t==null?n.local?dd:cd:typeof t=="function"?n.local?hd:pd:n.local?fd:ud)(n,t))}function Lr(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function md(e){return function(){this.style.removeProperty(e)}}function yd(e,t,n){return function(){this.style.setProperty(e,t,n)}}function bd(e,t,n){return function(){var o=t.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,n)}}function wd(e,t,n){return arguments.length>1?this.each((t==null?md:typeof t=="function"?bd:yd)(e,t,n??"")):et(this.node(),e)}function et(e,t){return e.style.getPropertyValue(t)||Lr(e).getComputedStyle(e,null).getPropertyValue(t)}function xd(e){return function(){delete this[e]}}function vd(e,t){return function(){this[e]=t}}function _d(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function Sd(e,t){return arguments.length>1?this.each((t==null?xd:typeof t=="function"?_d:vd)(e,t)):this.node()[e]}function Vr(e){return e.trim().split(/^|\s+/)}function ao(e){return e.classList||new Br(e)}function Br(e){this._node=e,this._names=Vr(e.getAttribute("class")||"")}Br.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Fr(e,t){for(var n=ao(e),o=-1,r=t.length;++o<r;)n.add(t[o])}function Wr(e,t){for(var n=ao(e),o=-1,r=t.length;++o<r;)n.remove(t[o])}function Ed(e){return function(){Fr(this,e)}}function Nd(e){return function(){Wr(this,e)}}function kd(e,t){return function(){(t.apply(this,arguments)?Fr:Wr)(this,e)}}function Cd(e,t){var n=Vr(e+"");if(arguments.length<2){for(var o=ao(this.node()),r=-1,i=n.length;++r<i;)if(!o.contains(n[r]))return!1;return!0}return this.each((typeof t=="function"?kd:t?Ed:Nd)(n,t))}function Md(){this.textContent=""}function Id(e){return function(){this.textContent=e}}function Dd(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function Ad(e){return arguments.length?this.each(e==null?Md:(typeof e=="function"?Dd:Id)(e)):this.node().textContent}function Pd(){this.innerHTML=""}function zd(e){return function(){this.innerHTML=e}}function Td(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function Hd(e){return arguments.length?this.each(e==null?Pd:(typeof e=="function"?Td:zd)(e)):this.node().innerHTML}function $d(){this.nextSibling&&this.parentNode.appendChild(this)}function Rd(){return this.each($d)}function Od(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Ld(){return this.each(Od)}function Vd(e){var t=typeof e=="function"?e:$r(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Bd(){return null}function Fd(e,t){var n=typeof e=="function"?e:$r(e),o=t==null?Bd:typeof t=="function"?t:rn(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),o.apply(this,arguments)||null)})}function Wd(){var e=this.parentNode;e&&e.removeChild(this)}function Xd(){return this.each(Wd)}function Yd(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Zd(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function qd(e){return this.select(e?Zd:Yd)}function Kd(e){return arguments.length?this.property("__data__",e):this.node().__data__}function Gd(e){return function(t){e.call(this,t,this.__data__)}}function Ud(e){return e.trim().split(/^|\s+/).map(function(t){var n="",o=t.indexOf(".");return o>=0&&(n=t.slice(o+1),t=t.slice(0,o)),{type:t,name:n}})}function Qd(e){return function(){var t=this.__on;if(t){for(var n=0,o=-1,r=t.length,i;n<r;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++o]=i;++o?t.length=o:delete this.__on}}}function jd(e,t,n){return function(){var o=this.__on,r,i=Gd(t);if(o){for(var s=0,a=o.length;s<a;++s)if((r=o[s]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=n),r.value=t;return}}this.addEventListener(e.type,i,n),r={type:e.type,name:e.name,value:t,listener:i,options:n},o?o.push(r):this.__on=[r]}}function Jd(e,t,n){var o=Ud(e+""),r,i=o.length,s;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,c=a.length,d;l<c;++l)for(r=0,d=a[l];r<i;++r)if((s=o[r]).type===d.type&&s.name===d.name)return d.value}return}for(a=t?jd:Qd,r=0;r<i;++r)this.each(a(o[r],t,n));return this}function Xr(e,t,n){var o=Lr(e),r=o.CustomEvent;typeof r=="function"?r=new r(t,n):(r=o.document.createEvent("Event"),n?(r.initEvent(t,n.bubbles,n.cancelable),r.detail=n.detail):r.initEvent(t,!1,!1)),e.dispatchEvent(r)}function eu(e,t){return function(){return Xr(this,e,t)}}function tu(e,t){return function(){return Xr(this,e,t.apply(this,arguments))}}function nu(e,t){return this.each((typeof t=="function"?tu:eu)(e,t))}function*ou(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length,s;r<i;++r)(s=o[r])&&(yield s)}var Yr=[null];function we(e,t){this._groups=e,this._parents=t}function tt(){return new we([[document.documentElement]],Yr)}function ru(){return this}we.prototype=tt.prototype={constructor:we,select:Dc,selectAll:Tc,selectChild:Oc,selectChildren:Fc,filter:Wc,data:Gc,enter:Xc,exit:Qc,join:jc,merge:Jc,selection:ru,order:ed,sort:td,call:od,nodes:rd,node:id,size:sd,empty:ad,each:ld,attr:gd,style:wd,property:Sd,classed:Cd,text:Ad,html:Hd,raise:Rd,lower:Ld,append:Vd,insert:Fd,remove:Xd,clone:qd,datum:Kd,on:Jd,dispatch:nu,[Symbol.iterator]:ou};function me(e){return typeof e=="string"?new we([[document.querySelector(e)]],[document.documentElement]):new we([[e]],Yr)}var iu=0;function su(){return new ro}function ro(){this._="@"+(++iu).toString(36)}ro.prototype=su.prototype={constructor:ro,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function au(e){let t;for(;t=e.sourceEvent;)e=t;return e}function ye(e,t){if(e=au(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var o=n.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(t.getScreenCTM().inverse()),[o.x,o.y]}if(t.getBoundingClientRect){var r=t.getBoundingClientRect();return[e.clientX-r.left-t.clientLeft,e.clientY-r.top-t.clientTop]}}return[e.pageX,e.pageY]}var lu={passive:!1},Tt={capture:!0,passive:!1};function lo(e){e.stopImmediatePropagation()}function ft(e){e.preventDefault(),e.stopImmediatePropagation()}function uo(e){var t=e.document.documentElement,n=me(e).on("dragstart.drag",ft,Tt);"onselectstart"in t?n.on("selectstart.drag",ft,Tt):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function fo(e,t){var n=e.document.documentElement,o=me(e).on("dragstart.drag",null);t&&(o.on("click.drag",ft,Tt),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in n?o.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var sn=e=>()=>e;function co(e,{sourceEvent:t,subject:n,target:o,identifier:r,active:i,x:s,y:a,dx:l,dy:c,dispatch:d}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:d}})}co.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function cu(e){return!e.ctrlKey&&!e.button}function du(){return this.parentNode}function uu(e,t){return t??{x:e.x,y:e.y}}function fu(){return navigator.maxTouchPoints||"ontouchstart"in this}function po(){var e=cu,t=du,n=uu,o=fu,r={},i=Je("start","drag","end"),s=0,a,l,c,d,f=0;function u(x){x.on("mousedown.drag",p).filter(o).on("touchstart.drag",b).on("touchmove.drag",y,lu).on("touchend.drag touchcancel.drag",_).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function p(x,k){if(!(d||!e.call(this,x,k))){var E=g(this,t.call(this,x,k),x,k,"mouse");E&&(me(x.view).on("mousemove.drag",h,Tt).on("mouseup.drag",w,Tt),uo(x.view),lo(x),c=!1,a=x.clientX,l=x.clientY,E("start",x))}}function h(x){if(ft(x),!c){var k=x.clientX-a,E=x.clientY-l;c=k*k+E*E>f}r.mouse("drag",x)}function w(x){me(x.view).on("mousemove.drag mouseup.drag",null),fo(x.view,c),ft(x),r.mouse("end",x)}function b(x,k){if(e.call(this,x,k)){var E=x.changedTouches,M=t.call(this,x,k),T=E.length,A,B;for(A=0;A<T;++A)(B=g(this,M,x,k,E[A].identifier,E[A]))&&(lo(x),B("start",x,E[A]))}}function y(x){var k=x.changedTouches,E=k.length,M,T;for(M=0;M<E;++M)(T=r[k[M].identifier])&&(ft(x),T("drag",x,k[M]))}function _(x){var k=x.changedTouches,E=k.length,M,T;for(d&&clearTimeout(d),d=setTimeout(function(){d=null},500),M=0;M<E;++M)(T=r[k[M].identifier])&&(lo(x),T("end",x,k[M]))}function g(x,k,E,M,T,A){var B=i.copy(),$=ye(A||E,k),F,O,m;if((m=n.call(x,new co("beforestart",{sourceEvent:E,target:u,identifier:T,active:s,x:$[0],y:$[1],dx:0,dy:0,dispatch:B}),M))!=null)return F=m.x-$[0]||0,O=m.y-$[1]||0,function S(C,I,D){var H=$,V;switch(C){case"start":r[T]=S,V=s++;break;case"end":delete r[T],--s;case"drag":$=ye(D||I,k),V=s;break}B.call(C,x,new co(C,{sourceEvent:I,subject:m,target:u,identifier:T,active:V,x:$[0]+F,y:$[1]+O,dx:$[0]-H[0],dy:$[1]-H[1],dispatch:B}),M)}}return u.filter=function(x){return arguments.length?(e=typeof x=="function"?x:sn(!!x),u):e},u.container=function(x){return arguments.length?(t=typeof x=="function"?x:sn(x),u):t},u.subject=function(x){return arguments.length?(n=typeof x=="function"?x:sn(x),u):n},u.touchable=function(x){return arguments.length?(o=typeof x=="function"?x:sn(!!x),u):o},u.on=function(){var x=i.on.apply(i,arguments);return x===i?u:x},u.clickDistance=function(x){return arguments.length?(f=(x=+x)*x,u):Math.sqrt(f)},u}function mt(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function Rt(e,t){var n=Object.create(e.prototype);for(var o in t)n[o]=t[o];return n}function Fe(){}var it=.7,gt=1/it,pt="\\s*([+-]?\\d+)\\s*",Ht="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Me="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",pu=/^#([0-9a-f]{3,8})$/,hu=new RegExp(`^rgb\\(${pt},${pt},${pt}\\)$`),gu=new RegExp(`^rgb\\(${Me},${Me},${Me}\\)$`),mu=new RegExp(`^rgba\\(${pt},${pt},${pt},${Ht}\\)$`),yu=new RegExp(`^rgba\\(${Me},${Me},${Me},${Ht}\\)$`),bu=new RegExp(`^hsl\\(${Ht},${Me},${Me}\\)$`),wu=new RegExp(`^hsla\\(${Ht},${Me},${Me},${Ht}\\)$`),Zr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};mt(Fe,He,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:qr,formatHex:qr,formatHex8:xu,formatHsl:vu,formatRgb:Kr,toString:Kr});function qr(){return this.rgb().formatHex()}function xu(){return this.rgb().formatHex8()}function vu(){return oi(this).formatHsl()}function Kr(){return this.rgb().formatRgb()}function He(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=pu.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Gr(t):n===3?new ge(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?an(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?an(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=hu.exec(e))?new ge(t[1],t[2],t[3],1):(t=gu.exec(e))?new ge(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=mu.exec(e))?an(t[1],t[2],t[3],t[4]):(t=yu.exec(e))?an(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=bu.exec(e))?jr(t[1],t[2]/100,t[3]/100,1):(t=wu.exec(e))?jr(t[1],t[2]/100,t[3]/100,t[4]):Zr.hasOwnProperty(e)?Gr(Zr[e]):e==="transparent"?new ge(NaN,NaN,NaN,0):null}function Gr(e){return new ge(e>>16&255,e>>8&255,e&255,1)}function an(e,t,n,o){return o<=0&&(e=t=n=NaN),new ge(e,t,n,o)}function wo(e){return e instanceof Fe||(e=He(e)),e?(e=e.rgb(),new ge(e.r,e.g,e.b,e.opacity)):new ge}function Ot(e,t,n,o){return arguments.length===1?wo(e):new ge(e,t,n,o??1)}function ge(e,t,n,o){this.r=+e,this.g=+t,this.b=+n,this.opacity=+o}mt(ge,Ot,Rt(Fe,{brighter(e){return e=e==null?gt:Math.pow(gt,e),new ge(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?it:Math.pow(it,e),new ge(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new ge(ot(this.r),ot(this.g),ot(this.b),cn(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Ur,formatHex:Ur,formatHex8:_u,formatRgb:Qr,toString:Qr}));function Ur(){return`#${nt(this.r)}${nt(this.g)}${nt(this.b)}`}function _u(){return`#${nt(this.r)}${nt(this.g)}${nt(this.b)}${nt((isNaN(this.opacity)?1:this.opacity)*255)}`}function Qr(){let e=cn(this.opacity);return`${e===1?"rgb(":"rgba("}${ot(this.r)}, ${ot(this.g)}, ${ot(this.b)}${e===1?")":`, ${e})`}`}function cn(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function ot(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function nt(e){return e=ot(e),(e<16?"0":"")+e.toString(16)}function jr(e,t,n,o){return o<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new Ne(e,t,n,o)}function oi(e){if(e instanceof Ne)return new Ne(e.h,e.s,e.l,e.opacity);if(e instanceof Fe||(e=He(e)),!e)return new Ne;if(e instanceof Ne)return e;e=e.rgb();var t=e.r/255,n=e.g/255,o=e.b/255,r=Math.min(t,n,o),i=Math.max(t,n,o),s=NaN,a=i-r,l=(i+r)/2;return a?(t===i?s=(n-o)/a+(n<o)*6:n===i?s=(o-t)/a+2:s=(t-n)/a+4,a/=l<.5?i+r:2-i-r,s*=60):a=l>0&&l<1?0:s,new Ne(s,a,l,e.opacity)}function un(e,t,n,o){return arguments.length===1?oi(e):new Ne(e,t,n,o??1)}function Ne(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}mt(Ne,un,Rt(Fe,{brighter(e){return e=e==null?gt:Math.pow(gt,e),new Ne(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?it:Math.pow(it,e),new Ne(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,o=n+(n<.5?n:1-n)*t,r=2*n-o;return new ge(ho(e>=240?e-240:e+120,r,o),ho(e,r,o),ho(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new Ne(Jr(this.h),ln(this.s),ln(this.l),cn(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=cn(this.opacity);return`${e===1?"hsl(":"hsla("}${Jr(this.h)}, ${ln(this.s)*100}%, ${ln(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Jr(e){return e=(e||0)%360,e<0?e+360:e}function ln(e){return Math.max(0,Math.min(1,e||0))}function ho(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var ri=Math.PI/180,ii=180/Math.PI,dn=18,si=.96422,ai=1,li=.82521,ci=4/29,ht=6/29,di=3*ht*ht,Su=ht*ht*ht;function ui(e){if(e instanceof Ie)return new Ie(e.l,e.a,e.b,e.opacity);if(e instanceof Te)return pi(e);e instanceof ge||(e=wo(e));var t=bo(e.r),n=bo(e.g),o=bo(e.b),r=go((.2225045*t+.7168786*n+.0606169*o)/ai),i,s;return t===n&&n===o?i=s=r:(i=go((.4360747*t+.3850649*n+.1430804*o)/si),s=go((.0139322*t+.0971045*n+.7141733*o)/li)),new Ie(116*r-16,500*(i-r),200*(r-s),e.opacity)}function fi(e,t,n,o){return arguments.length===1?ui(e):new Ie(e,t,n,o??1)}function Ie(e,t,n,o){this.l=+e,this.a=+t,this.b=+n,this.opacity=+o}mt(Ie,fi,Rt(Fe,{brighter(e){return new Ie(this.l+dn*(e??1),this.a,this.b,this.opacity)},darker(e){return new Ie(this.l-dn*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=si*mo(t),e=ai*mo(e),n=li*mo(n),new ge(yo(3.1338561*t-1.6168667*e-.4906146*n),yo(-.9787684*t+1.9161415*e+.033454*n),yo(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function go(e){return e>Su?Math.pow(e,1/3):e/di+ci}function mo(e){return e>ht?e*e*e:di*(e-ci)}function yo(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function bo(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Eu(e){if(e instanceof Te)return new Te(e.h,e.c,e.l,e.opacity);if(e instanceof Ie||(e=ui(e)),e.a===0&&e.b===0)return new Te(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*ii;return new Te(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function fn(e,t,n,o){return arguments.length===1?Eu(e):new Te(e,t,n,o??1)}function Te(e,t,n,o){this.h=+e,this.c=+t,this.l=+n,this.opacity=+o}function pi(e){if(isNaN(e.h))return new Ie(e.l,0,0,e.opacity);var t=e.h*ri;return new Ie(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}mt(Te,fn,Rt(Fe,{brighter(e){return new Te(this.h,this.c,this.l+dn*(e??1),this.opacity)},darker(e){return new Te(this.h,this.c,this.l-dn*(e??1),this.opacity)},rgb(){return pi(this).rgb()}}));var hi=-.14861,xo=1.78277,vo=-.29227,pn=-.90649,$t=1.97294,ei=$t*pn,ti=$t*xo,ni=xo*vo-pn*hi;function Nu(e){if(e instanceof rt)return new rt(e.h,e.s,e.l,e.opacity);e instanceof ge||(e=wo(e));var t=e.r/255,n=e.g/255,o=e.b/255,r=(ni*o+ei*t-ti*n)/(ni+ei-ti),i=o-r,s=($t*(n-r)-vo*i)/pn,a=Math.sqrt(s*s+i*i)/($t*r*(1-r)),l=a?Math.atan2(s,i)*ii-120:NaN;return new rt(l<0?l+360:l,a,r,e.opacity)}function hn(e,t,n,o){return arguments.length===1?Nu(e):new rt(e,t,n,o??1)}function rt(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}mt(rt,hn,Rt(Fe,{brighter(e){return e=e==null?gt:Math.pow(gt,e),new rt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?it:Math.pow(it,e),new rt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*ri,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),o=Math.cos(e),r=Math.sin(e);return new ge(255*(t+n*(hi*o+xo*r)),255*(t+n*(vo*o+pn*r)),255*(t+n*($t*o)),this.opacity)}}));function yi(e,t,n,o,r){var i=e*e,s=i*e;return((1-3*e+3*i-s)*t+(4-6*i+3*s)*n+(1+3*e+3*i-3*s)*o+s*r)/6}function ku(e){var t=e.length-1;return function(n){var o=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),r=e[o],i=e[o+1],s=o>0?e[o-1]:2*r-i,a=o<t-1?e[o+2]:2*i-r;return yi((n-o/t)*t,s,r,i,a)}}function Cu(e){var t=e.length;return function(n){var o=Math.floor(((n%=1)<0?++n:n)*t),r=e[(o+t-1)%t],i=e[o%t],s=e[(o+1)%t],a=e[(o+2)%t];return yi((n-o/t)*t,r,i,s,a)}}var mn=e=>()=>e;function bi(e,t){return function(n){return e+n*t}}function Mu(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(o){return Math.pow(e+o*t,n)}}function No(e,t){var n=t-e;return n?bi(e,n>180||n<-180?n-360*Math.round(n/360):n):mn(isNaN(e)?t:e)}function Iu(e){return(e=+e)==1?be:function(t,n){return n-t?Mu(t,n,e):mn(isNaN(t)?n:t)}}function be(e,t){var n=t-e;return n?bi(e,n):mn(isNaN(e)?t:e)}var Lt=(function e(t){var n=Iu(t);function o(r,i){var s=n((r=Ot(r)).r,(i=Ot(i)).r),a=n(r.g,i.g),l=n(r.b,i.b),c=be(r.opacity,i.opacity);return function(d){return r.r=s(d),r.g=a(d),r.b=l(d),r.opacity=c(d),r+""}}return o.gamma=e,o})(1);function wi(e){return function(t){var n=t.length,o=new Array(n),r=new Array(n),i=new Array(n),s,a;for(s=0;s<n;++s)a=Ot(t[s]),o[s]=a.r||0,r[s]=a.g||0,i[s]=a.b||0;return o=e(o),r=e(r),i=e(i),a.opacity=1,function(l){return a.r=o(l),a.g=r(l),a.b=i(l),a+""}}}var Fm=wi(ku),Wm=wi(Cu);function Du(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,o=t.slice(),r;return function(i){for(r=0;r<n;++r)o[r]=e[r]*(1-i)+t[r]*i;return o}}function Au(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Pu(e,t){var n=t?t.length:0,o=e?Math.min(n,e.length):0,r=new Array(o),i=new Array(n),s;for(s=0;s<o;++s)r[s]=yt(e[s],t[s]);for(;s<n;++s)i[s]=t[s];return function(a){for(s=0;s<o;++s)i[s]=r[s](a);return i}}function zu(e,t){var n=new Date;return e=+e,t=+t,function(o){return n.setTime(e*(1-o)+t*o),n}}function ke(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function Tu(e,t){var n={},o={},r;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(r in t)r in e?n[r]=yt(e[r],t[r]):o[r]=t[r];return function(i){for(r in n)o[r]=n[r](i);return o}}var So=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,_o=new RegExp(So.source,"g");function Hu(e){return function(){return e}}function $u(e){return function(t){return e(t)+""}}function ko(e,t){var n=So.lastIndex=_o.lastIndex=0,o,r,i,s=-1,a=[],l=[];for(e=e+"",t=t+"";(o=So.exec(e))&&(r=_o.exec(t));)(i=r.index)>n&&(i=t.slice(n,i),a[s]?a[s]+=i:a[++s]=i),(o=o[0])===(r=r[0])?a[s]?a[s]+=r:a[++s]=r:(a[++s]=null,l.push({i:s,x:ke(o,r)})),n=_o.lastIndex;return n<t.length&&(i=t.slice(n),a[s]?a[s]+=i:a[++s]=i),a.length<2?l[0]?$u(l[0].x):Hu(t):(t=l.length,function(c){for(var d=0,f;d<t;++d)a[(f=l[d]).i]=f.x(c);return a.join("")})}function yt(e,t){var n=typeof t,o;return t==null||n==="boolean"?mn(t):(n==="number"?ke:n==="string"?(o=He(t))?(t=o,Lt):ko:t instanceof He?Lt:t instanceof Date?zu:Au(t)?Du:Array.isArray(t)?Pu:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?Tu:ke)(e,t)}var gi=180/Math.PI,Eo={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function xi(e,t,n,o,r,i){var s,a,l;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(l=e*n+t*o)&&(n-=e*l,o-=t*l),(a=Math.sqrt(n*n+o*o))&&(n/=a,o/=a,l/=a),e*o<t*n&&(e=-e,t=-t,l=-l,s=-s),{translateX:r,translateY:i,rotate:Math.atan2(t,e)*gi,skewX:Math.atan(l)*gi,scaleX:s,scaleY:a}}var gn;function Ru(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?Eo:xi(t.a,t.b,t.c,t.d,t.e,t.f)}function Ou(e){return e==null||(gn||(gn=document.createElementNS("http://www.w3.org/2000/svg","g")),gn.setAttribute("transform",e),!(e=gn.transform.baseVal.consolidate()))?Eo:(e=e.matrix,xi(e.a,e.b,e.c,e.d,e.e,e.f))}function vi(e,t,n,o){function r(c){return c.length?c.pop()+" ":""}function i(c,d,f,u,p,h){if(c!==f||d!==u){var w=p.push("translate(",null,t,null,n);h.push({i:w-4,x:ke(c,f)},{i:w-2,x:ke(d,u)})}else(f||u)&&p.push("translate("+f+t+u+n)}function s(c,d,f,u){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),u.push({i:f.push(r(f)+"rotate(",null,o)-2,x:ke(c,d)})):d&&f.push(r(f)+"rotate("+d+o)}function a(c,d,f,u){c!==d?u.push({i:f.push(r(f)+"skewX(",null,o)-2,x:ke(c,d)}):d&&f.push(r(f)+"skewX("+d+o)}function l(c,d,f,u,p,h){if(c!==f||d!==u){var w=p.push(r(p)+"scale(",null,",",null,")");h.push({i:w-4,x:ke(c,f)},{i:w-2,x:ke(d,u)})}else(f!==1||u!==1)&&p.push(r(p)+"scale("+f+","+u+")")}return function(c,d){var f=[],u=[];return c=e(c),d=e(d),i(c.translateX,c.translateY,d.translateX,d.translateY,f,u),s(c.rotate,d.rotate,f,u),a(c.skewX,d.skewX,f,u),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,f,u),c=d=null,function(p){for(var h=-1,w=u.length,b;++h<w;)f[(b=u[h]).i]=b.x(p);return f.join("")}}}var _i=vi(Ru,"px, ","px)","deg)"),Si=vi(Ou,", ",")",")"),Lu=1e-12;function mi(e){return((e=Math.exp(e))+1/e)/2}function Vu(e){return((e=Math.exp(e))-1/e)/2}function Bu(e){return((e=Math.exp(2*e))-1)/(e+1)}var bt=(function e(t,n,o){function r(i,s){var a=i[0],l=i[1],c=i[2],d=s[0],f=s[1],u=s[2],p=d-a,h=f-l,w=p*p+h*h,b,y;if(w<Lu)y=Math.log(u/c)/t,b=function(M){return[a+M*p,l+M*h,c*Math.exp(t*M*y)]};else{var _=Math.sqrt(w),g=(u*u-c*c+o*w)/(2*c*n*_),x=(u*u-c*c-o*w)/(2*u*n*_),k=Math.log(Math.sqrt(g*g+1)-g),E=Math.log(Math.sqrt(x*x+1)-x);y=(E-k)/t,b=function(M){var T=M*y,A=mi(k),B=c/(n*_)*(A*Bu(t*T+k)-Vu(k));return[a+B*p,l+B*h,c*A/mi(t*T+k)]}}return b.duration=Math.abs(y)*1e3*t/Math.SQRT2,b}return r.rho=function(i){var s=Math.max(.001,+i),a=s*s,l=a*a;return e(s,a,l)},r})(Math.SQRT2,2,4);function Ei(e){return function(t,n){var o=e((t=un(t)).h,(n=un(n)).h),r=be(t.s,n.s),i=be(t.l,n.l),s=be(t.opacity,n.opacity);return function(a){return t.h=o(a),t.s=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var Xm=Ei(No),Ym=Ei(be);function Ni(e){return function(t,n){var o=e((t=fn(t)).h,(n=fn(n)).h),r=be(t.c,n.c),i=be(t.l,n.l),s=be(t.opacity,n.opacity);return function(a){return t.h=o(a),t.c=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var Zm=Ni(No),qm=Ni(be);function ki(e){return(function t(n){n=+n;function o(r,i){var s=e((r=hn(r)).h,(i=hn(i)).h),a=be(r.s,i.s),l=be(r.l,i.l),c=be(r.opacity,i.opacity);return function(d){return r.h=s(d),r.s=a(d),r.l=l(Math.pow(d,n)),r.opacity=c(d),r+""}}return o.gamma=t,o})(1)}var Km=ki(No),Gm=ki(be);var wt=0,Bt=0,Vt=0,Mi=1e3,yn,Ft,bn=0,st=0,xn=0,Wt=typeof performance=="object"&&performance.now?performance:Date,Ii=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function vn(){return st||(Ii(Fu),st=Wt.now()+xn)}function Fu(){st=0}function wn(){this._call=this._time=this._next=null}wn.prototype=Mo.prototype={constructor:wn,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?vn():+n)+(t==null?0:+t),!this._next&&Ft!==this&&(Ft?Ft._next=this:yn=this,Ft=this),this._call=e,this._time=n,Co()},stop:function(){this._call&&(this._call=null,this._time=1/0,Co())}};function Mo(e,t,n){var o=new wn;return o.restart(e,t,n),o}function Wu(){vn(),++wt;for(var e=yn,t;e;)(t=st-e._time)>=0&&e._call.call(void 0,t),e=e._next;--wt}function Ci(){st=(bn=Wt.now())+xn,wt=Bt=0;try{Wu()}finally{wt=0,Yu(),st=0}}function Xu(){var e=Wt.now(),t=e-bn;t>Mi&&(xn-=t,bn=e)}function Yu(){for(var e,t=yn,n,o=1/0;t;)t._call?(o>t._time&&(o=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:yn=n);Ft=e,Co(o)}function Co(e){if(!wt){Bt&&(Bt=clearTimeout(Bt));var t=e-st;t>24?(e<1/0&&(Bt=setTimeout(Ci,Math.ceil(e-Wt.now()-xn)+1)),Vt&&(Vt=clearInterval(Vt))):(Vt||(bn=Wt.now(),Vt=setInterval(Xu,Mi)),wt=1,Ii(Ci))}}function Io(e,t,n){var o=new wn;return t=t==null?0:+t,o.restart(r=>{o.stop(),e(r+t)},t,n),o}function Ai(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Do=3,jm=(function e(t){t=+t;function n(o){return Math.pow(o,t)}return n.exponent=e,n})(Do),Jm=(function e(t){t=+t;function n(o){return 1-Math.pow(1-o,t)}return n.exponent=e,n})(Do),ey=(function e(t){t=+t;function n(o){return((o*=2)<=1?Math.pow(o,t):2-Math.pow(2-o,t))/2}return n.exponent=e,n})(Do),Zu=Math.PI,ty=Zu/2;function _n(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Di=4/11,ny=6/11,oy=8/11,ry=3/4,iy=9/11,sy=10/11,ay=15/16,ly=21/22,cy=63/64,dy=1/Di/Di;var Ao=1.70158,uy=(function e(t){t=+t;function n(o){return(o=+o)*o*(t*(o-1)+o)}return n.overshoot=e,n})(Ao),fy=(function e(t){t=+t;function n(o){return--o*o*((o+1)*t+o)+1}return n.overshoot=e,n})(Ao),py=(function e(t){t=+t;function n(o){return((o*=2)<1?o*o*((t+1)*o-t):(o-=2)*o*((t+1)*o+t)+2)/2}return n.overshoot=e,n})(Ao),xt=2*Math.PI,Po=1,zo=.3,hy=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=xt);function r(i){return t*_n(- --i)*Math.sin((o-i)/n)}return r.amplitude=function(i){return e(i,n*xt)},r.period=function(i){return e(t,i)},r})(Po,zo),gy=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=xt);function r(i){return 1-t*_n(i=+i)*Math.sin((i+o)/n)}return r.amplitude=function(i){return e(i,n*xt)},r.period=function(i){return e(t,i)},r})(Po,zo),my=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=xt);function r(i){return((i=i*2-1)<0?t*_n(-i)*Math.sin((o-i)/n):2-t*_n(i)*Math.sin((o+i)/n))/2}return r.amplitude=function(i){return e(i,n*xt)},r.period=function(i){return e(t,i)},r})(Po,zo);var qu=Je("start","end","cancel","interrupt"),Ku=[],Ti=0,Pi=1,To=2,Sn=3,zi=4,Ho=5,En=6;function Nn(e,t,n,o,r,i){var s=e.__transition;if(!s)e.__transition={};else if(n in s)return;Gu(e,n,{name:t,index:o,group:r,on:qu,tween:Ku,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:Ti})}function $o(e,t){var n=Ce(e,t);if(n.state>Ti)throw new Error("too late; already scheduled");return n}function De(e,t){var n=Ce(e,t);if(n.state>Sn)throw new Error("too late; already running");return n}function Ce(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function Gu(e,t,n){var o=e.__transition,r;o[t]=n,n.timer=Mo(i,0,n.time);function i(c){n.state=Pi,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var d,f,u,p;if(n.state!==Pi)return l();for(d in o)if(p=o[d],p.name===n.name){if(p.state===Sn)return Io(s);p.state===zi?(p.state=En,p.timer.stop(),p.on.call("interrupt",e,e.__data__,p.index,p.group),delete o[d]):+d<t&&(p.state=En,p.timer.stop(),p.on.call("cancel",e,e.__data__,p.index,p.group),delete o[d])}if(Io(function(){n.state===Sn&&(n.state=zi,n.timer.restart(a,n.delay,n.time),a(c))}),n.state=To,n.on.call("start",e,e.__data__,n.index,n.group),n.state===To){for(n.state=Sn,r=new Array(u=n.tween.length),d=0,f=-1;d<u;++d)(p=n.tween[d].value.call(e,e.__data__,n.index,n.group))&&(r[++f]=p);r.length=f+1}}function a(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=Ho,1),f=-1,u=r.length;++f<u;)r[f].call(e,d);n.state===Ho&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=En,n.timer.stop(),delete o[t];for(var c in o)return;delete e.__transition}}function Xt(e,t){var n=e.__transition,o,r,i=!0,s;if(n){t=t==null?null:t+"";for(s in n){if((o=n[s]).name!==t){i=!1;continue}r=o.state>To&&o.state<Ho,o.state=En,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete n[s]}i&&delete e.__transition}}function Uu(e){return this.each(function(){Xt(this,e)})}function Qu(e,t){var n,o;return function(){var r=De(this,e),i=r.tween;if(i!==n){o=n=i;for(var s=0,a=o.length;s<a;++s)if(o[s].name===t){o=o.slice(),o.splice(s,1);break}}r.tween=o}}function ju(e,t,n){var o,r;if(typeof n!="function")throw new Error;return function(){var i=De(this,e),s=i.tween;if(s!==o){r=(o=s).slice();for(var a={name:t,value:n},l=0,c=r.length;l<c;++l)if(r[l].name===t){r[l]=a;break}l===c&&r.push(a)}i.tween=r}}function Ju(e,t){var n=this._id;if(e+="",arguments.length<2){for(var o=Ce(this.node(),n).tween,r=0,i=o.length,s;r<i;++r)if((s=o[r]).name===e)return s.value;return null}return this.each((t==null?Qu:ju)(n,e,t))}function Ro(e,t,n){var o=e._id;return e.each(function(){var r=De(this,o);(r.value||(r.value={}))[t]=n.apply(this,arguments)}),function(r){return Ce(r,o).value[t]}}function Hi(e,t){var n;return(typeof t=="number"?ke:t instanceof He?Lt:(n=He(t))?(t=n,Lt):ko)(e,t)}function ef(e){return function(){this.removeAttribute(e)}}function tf(e){return function(){this.removeAttributeNS(e.space,e.local)}}function nf(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttribute(e);return s===r?null:s===o?i:i=t(o=s,n)}}function of(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===r?null:s===o?i:i=t(o=s,n)}}function rf(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttribute(e):(s=this.getAttribute(e),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function sf(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function af(e,t){var n=zt(e),o=n==="transform"?Si:Hi;return this.attrTween(e,typeof t=="function"?(n.local?sf:rf)(n,o,Ro(this,"attr."+e,t)):t==null?(n.local?tf:ef)(n):(n.local?of:nf)(n,o,t))}function lf(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function cf(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function df(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&cf(e,i)),n}return r._value=t,r}function uf(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&lf(e,i)),n}return r._value=t,r}function ff(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var o=zt(e);return this.tween(n,(o.local?df:uf)(o,t))}function pf(e,t){return function(){$o(this,e).delay=+t.apply(this,arguments)}}function hf(e,t){return t=+t,function(){$o(this,e).delay=t}}function gf(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?pf:hf)(t,e)):Ce(this.node(),t).delay}function mf(e,t){return function(){De(this,e).duration=+t.apply(this,arguments)}}function yf(e,t){return t=+t,function(){De(this,e).duration=t}}function bf(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?mf:yf)(t,e)):Ce(this.node(),t).duration}function wf(e,t){if(typeof t!="function")throw new Error;return function(){De(this,e).ease=t}}function xf(e){var t=this._id;return arguments.length?this.each(wf(t,e)):Ce(this.node(),t).ease}function vf(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;De(this,e).ease=n}}function _f(e){if(typeof e!="function")throw new Error;return this.each(vf(this._id,e))}function Sf(e){typeof e!="function"&&(e=so(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new Re(o,this._parents,this._name,this._id)}function Ef(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,o=t.length,r=n.length,i=Math.min(o,r),s=new Array(o),a=0;a<i;++a)for(var l=t[a],c=n[a],d=l.length,f=s[a]=new Array(d),u,p=0;p<d;++p)(u=l[p]||c[p])&&(f[p]=u);for(;a<o;++a)s[a]=t[a];return new Re(s,this._parents,this._name,this._id)}function Nf(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function kf(e,t,n){var o,r,i=Nf(t)?$o:De;return function(){var s=i(this,e),a=s.on;a!==o&&(r=(o=a).copy()).on(t,n),s.on=r}}function Cf(e,t){var n=this._id;return arguments.length<2?Ce(this.node(),n).on.on(e):this.each(kf(n,e,t))}function Mf(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function If(){return this.on("end.remove",Mf(this._id))}function Df(e){var t=this._name,n=this._id;typeof e!="function"&&(e=rn(e));for(var o=this._groups,r=o.length,i=new Array(r),s=0;s<r;++s)for(var a=o[s],l=a.length,c=i[s]=new Array(l),d,f,u=0;u<l;++u)(d=a[u])&&(f=e.call(d,d.__data__,u,a))&&("__data__"in d&&(f.__data__=d.__data__),c[u]=f,Nn(c[u],t,n,u,c,Ce(d,n)));return new Re(i,this._parents,t,n)}function Af(e){var t=this._name,n=this._id;typeof e!="function"&&(e=io(e));for(var o=this._groups,r=o.length,i=[],s=[],a=0;a<r;++a)for(var l=o[a],c=l.length,d,f=0;f<c;++f)if(d=l[f]){for(var u=e.call(d,d.__data__,f,l),p,h=Ce(d,n),w=0,b=u.length;w<b;++w)(p=u[w])&&Nn(p,t,n,w,u,h);i.push(u),s.push(d)}return new Re(i,s,t,n)}var Pf=tt.prototype.constructor;function zf(){return new Pf(this._groups,this._parents)}function Tf(e,t){var n,o,r;return function(){var i=et(this,e),s=(this.style.removeProperty(e),et(this,e));return i===s?null:i===n&&s===o?r:r=t(n=i,o=s)}}function $i(e){return function(){this.style.removeProperty(e)}}function Hf(e,t,n){var o,r=n+"",i;return function(){var s=et(this,e);return s===r?null:s===o?i:i=t(o=s,n)}}function $f(e,t,n){var o,r,i;return function(){var s=et(this,e),a=n(this),l=a+"";return a==null&&(l=a=(this.style.removeProperty(e),et(this,e))),s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a))}}function Rf(e,t){var n,o,r,i="style."+t,s="end."+i,a;return function(){var l=De(this,e),c=l.on,d=l.value[i]==null?a||(a=$i(t)):void 0;(c!==n||r!==d)&&(o=(n=c).copy()).on(s,r=d),l.on=o}}function Of(e,t,n){var o=(e+="")=="transform"?_i:Hi;return t==null?this.styleTween(e,Tf(e,o)).on("end.style."+e,$i(e)):typeof t=="function"?this.styleTween(e,$f(e,o,Ro(this,"style."+e,t))).each(Rf(this._id,e)):this.styleTween(e,Hf(e,o,t),n).on("end.style."+e,null)}function Lf(e,t,n){return function(o){this.style.setProperty(e,t.call(this,o),n)}}function Vf(e,t,n){var o,r;function i(){var s=t.apply(this,arguments);return s!==r&&(o=(r=s)&&Lf(e,s,n)),o}return i._value=t,i}function Bf(e,t,n){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(t==null)return this.tween(o,null);if(typeof t!="function")throw new Error;return this.tween(o,Vf(e,t,n??""))}function Ff(e){return function(){this.textContent=e}}function Wf(e){return function(){var t=e(this);this.textContent=t??""}}function Xf(e){return this.tween("text",typeof e=="function"?Wf(Ro(this,"text",e)):Ff(e==null?"":e+""))}function Yf(e){return function(t){this.textContent=e.call(this,t)}}function Zf(e){var t,n;function o(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&Yf(r)),t}return o._value=e,o}function qf(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Zf(e))}function Kf(){for(var e=this._name,t=this._id,n=Ri(),o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)if(l=s[c]){var d=Ce(l,t);Nn(l,e,n,c,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new Re(o,this._parents,e,n)}function Gf(){var e,t,n=this,o=n._id,r=n.size();return new Promise(function(i,s){var a={value:s},l={value:function(){--r===0&&i()}};n.each(function(){var c=De(this,o),d=c.on;d!==e&&(t=(e=d).copy(),t._.cancel.push(a),t._.interrupt.push(a),t._.end.push(l)),c.on=t}),r===0&&i()})}var Uf=0;function Re(e,t,n,o){this._groups=e,this._parents=t,this._name=n,this._id=o}function Qf(e){return tt().transition(e)}function Ri(){return++Uf}var $e=tt.prototype;Re.prototype=Qf.prototype={constructor:Re,select:Df,selectAll:Af,selectChild:$e.selectChild,selectChildren:$e.selectChildren,filter:Sf,merge:Ef,selection:zf,transition:Kf,call:$e.call,nodes:$e.nodes,node:$e.node,size:$e.size,empty:$e.empty,each:$e.each,on:Cf,attr:af,attrTween:ff,style:Of,styleTween:Bf,text:Xf,textTween:qf,remove:If,tween:Ju,delay:gf,duration:bf,ease:xf,easeVarying:_f,end:Gf,[Symbol.iterator]:$e[Symbol.iterator]};var jf={time:null,delay:0,duration:250,ease:Ai};function Jf(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function ep(e){var t,n;e instanceof Re?(t=e._id,e=e._name):(t=Ri(),(n=jf).time=vn(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&Nn(l,e,t,c,s,n||Jf(l,t));return new Re(o,this._parents,e,t)}tt.prototype.interrupt=Uu;tt.prototype.transition=ep;var kn=e=>()=>e;function tp(e,{sourceEvent:t,target:n,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function Oe(e,t,n){this.k=e,this.x=t,this.y=n}Oe.prototype={constructor:Oe,scale:function(e){return e===1?this:new Oe(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new Oe(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Zt=new Oe(1,0,0);Lo.prototype=Oe.prototype;function Lo(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Zt;return e.__zoom}function Oo(e){e.stopImmediatePropagation()}function Yt(e){e.preventDefault(),e.stopImmediatePropagation()}function np(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function op(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Oi(){return this.__zoom||Zt}function rp(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function ip(){return navigator.maxTouchPoints||"ontouchstart"in this}function sp(e,t,n){var o=e.invertX(t[0][0])-n[0][0],r=e.invertX(t[1][0])-n[1][0],i=e.invertY(t[0][1])-n[0][1],s=e.invertY(t[1][1])-n[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),s>i?(i+s)/2:Math.min(0,i)||Math.max(0,s))}function Vo(){var e=np,t=op,n=sp,o=rp,r=ip,i=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],a=250,l=bt,c=Je("start","zoom","end"),d,f,u,p=500,h=150,w=0,b=10;function y(m){m.property("__zoom",Oi).on("wheel.zoom",T,{passive:!1}).on("mousedown.zoom",A).on("dblclick.zoom",B).filter(r).on("touchstart.zoom",$).on("touchmove.zoom",F).on("touchend.zoom touchcancel.zoom",O).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}y.transform=function(m,S,C,I){var D=m.selection?m.selection():m;D.property("__zoom",Oi),m!==D?k(m,S,C,I):D.interrupt().each(function(){E(this,arguments).event(I).start().zoom(null,typeof S=="function"?S.apply(this,arguments):S).end()})},y.scaleBy=function(m,S,C,I){y.scaleTo(m,function(){var D=this.__zoom.k,H=typeof S=="function"?S.apply(this,arguments):S;return D*H},C,I)},y.scaleTo=function(m,S,C,I){y.transform(m,function(){var D=t.apply(this,arguments),H=this.__zoom,V=C==null?x(D):typeof C=="function"?C.apply(this,arguments):C,L=H.invert(V),Y=typeof S=="function"?S.apply(this,arguments):S;return n(g(_(H,Y),V,L),D,s)},C,I)},y.translateBy=function(m,S,C,I){y.transform(m,function(){return n(this.__zoom.translate(typeof S=="function"?S.apply(this,arguments):S,typeof C=="function"?C.apply(this,arguments):C),t.apply(this,arguments),s)},null,I)},y.translateTo=function(m,S,C,I,D){y.transform(m,function(){var H=t.apply(this,arguments),V=this.__zoom,L=I==null?x(H):typeof I=="function"?I.apply(this,arguments):I;return n(Zt.translate(L[0],L[1]).scale(V.k).translate(typeof S=="function"?-S.apply(this,arguments):-S,typeof C=="function"?-C.apply(this,arguments):-C),H,s)},I,D)};function _(m,S){return S=Math.max(i[0],Math.min(i[1],S)),S===m.k?m:new Oe(S,m.x,m.y)}function g(m,S,C){var I=S[0]-C[0]*m.k,D=S[1]-C[1]*m.k;return I===m.x&&D===m.y?m:new Oe(m.k,I,D)}function x(m){return[(+m[0][0]+ +m[1][0])/2,(+m[0][1]+ +m[1][1])/2]}function k(m,S,C,I){m.on("start.zoom",function(){E(this,arguments).event(I).start()}).on("interrupt.zoom end.zoom",function(){E(this,arguments).event(I).end()}).tween("zoom",function(){var D=this,H=arguments,V=E(D,H).event(I),L=t.apply(D,H),Y=C==null?x(L):typeof C=="function"?C.apply(D,H):C,ee=Math.max(L[1][0]-L[0][0],L[1][1]-L[0][1]),K=D.__zoom,X=typeof S=="function"?S.apply(D,H):S,j=l(K.invert(Y).concat(ee/K.k),X.invert(Y).concat(ee/X.k));return function(Q){if(Q===1)Q=X;else{var R=j(Q),q=ee/R[2];Q=new Oe(q,Y[0]-R[0]*q,Y[1]-R[1]*q)}V.zoom(null,Q)}})}function E(m,S,C){return!C&&m.__zooming||new M(m,S)}function M(m,S){this.that=m,this.args=S,this.active=0,this.sourceEvent=null,this.extent=t.apply(m,S),this.taps=0}M.prototype={event:function(m){return m&&(this.sourceEvent=m),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(m,S){return this.mouse&&m!=="mouse"&&(this.mouse[1]=S.invert(this.mouse[0])),this.touch0&&m!=="touch"&&(this.touch0[1]=S.invert(this.touch0[0])),this.touch1&&m!=="touch"&&(this.touch1[1]=S.invert(this.touch1[0])),this.that.__zoom=S,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(m){var S=me(this.that).datum();c.call(m,this.that,new tp(m,{sourceEvent:this.sourceEvent,target:y,transform:this.that.__zoom,dispatch:c}),S)}};function T(m,...S){if(!e.apply(this,arguments))return;var C=E(this,S).event(m),I=this.__zoom,D=Math.max(i[0],Math.min(i[1],I.k*Math.pow(2,o.apply(this,arguments)))),H=ye(m);if(C.wheel)(C.mouse[0][0]!==H[0]||C.mouse[0][1]!==H[1])&&(C.mouse[1]=I.invert(C.mouse[0]=H)),clearTimeout(C.wheel);else{if(I.k===D)return;C.mouse=[H,I.invert(H)],Xt(this),C.start()}Yt(m),C.wheel=setTimeout(V,h),C.zoom("mouse",n(g(_(I,D),C.mouse[0],C.mouse[1]),C.extent,s));function V(){C.wheel=null,C.end()}}function A(m,...S){if(u||!e.apply(this,arguments))return;var C=m.currentTarget,I=E(this,S,!0).event(m),D=me(m.view).on("mousemove.zoom",Y,!0).on("mouseup.zoom",ee,!0),H=ye(m,C),V=m.clientX,L=m.clientY;uo(m.view),Oo(m),I.mouse=[H,this.__zoom.invert(H)],Xt(this),I.start();function Y(K){if(Yt(K),!I.moved){var X=K.clientX-V,j=K.clientY-L;I.moved=X*X+j*j>w}I.event(K).zoom("mouse",n(g(I.that.__zoom,I.mouse[0]=ye(K,C),I.mouse[1]),I.extent,s))}function ee(K){D.on("mousemove.zoom mouseup.zoom",null),fo(K.view,I.moved),Yt(K),I.event(K).end()}}function B(m,...S){if(e.apply(this,arguments)){var C=this.__zoom,I=ye(m.changedTouches?m.changedTouches[0]:m,this),D=C.invert(I),H=C.k*(m.shiftKey?.5:2),V=n(g(_(C,H),I,D),t.apply(this,S),s);Yt(m),a>0?me(this).transition().duration(a).call(k,V,I,m):me(this).call(y.transform,V,I,m)}}function $(m,...S){if(e.apply(this,arguments)){var C=m.touches,I=C.length,D=E(this,S,m.changedTouches.length===I).event(m),H,V,L,Y;for(Oo(m),V=0;V<I;++V)L=C[V],Y=ye(L,this),Y=[Y,this.__zoom.invert(Y),L.identifier],D.touch0?!D.touch1&&D.touch0[2]!==Y[2]&&(D.touch1=Y,D.taps=0):(D.touch0=Y,H=!0,D.taps=1+!!d);d&&(d=clearTimeout(d)),H&&(D.taps<2&&(f=Y[0],d=setTimeout(function(){d=null},p)),Xt(this),D.start())}}function F(m,...S){if(this.__zooming){var C=E(this,S).event(m),I=m.changedTouches,D=I.length,H,V,L,Y;for(Yt(m),H=0;H<D;++H)V=I[H],L=ye(V,this),C.touch0&&C.touch0[2]===V.identifier?C.touch0[0]=L:C.touch1&&C.touch1[2]===V.identifier&&(C.touch1[0]=L);if(V=C.that.__zoom,C.touch1){var ee=C.touch0[0],K=C.touch0[1],X=C.touch1[0],j=C.touch1[1],Q=(Q=X[0]-ee[0])*Q+(Q=X[1]-ee[1])*Q,R=(R=j[0]-K[0])*R+(R=j[1]-K[1])*R;V=_(V,Math.sqrt(Q/R)),L=[(ee[0]+X[0])/2,(ee[1]+X[1])/2],Y=[(K[0]+j[0])/2,(K[1]+j[1])/2]}else if(C.touch0)L=C.touch0[0],Y=C.touch0[1];else return;C.zoom("touch",n(g(V,L,Y),C.extent,s))}}function O(m,...S){if(this.__zooming){var C=E(this,S).event(m),I=m.changedTouches,D=I.length,H,V;for(Oo(m),u&&clearTimeout(u),u=setTimeout(function(){u=null},p),H=0;H<D;++H)V=I[H],C.touch0&&C.touch0[2]===V.identifier?delete C.touch0:C.touch1&&C.touch1[2]===V.identifier&&delete C.touch1;if(C.touch1&&!C.touch0&&(C.touch0=C.touch1,delete C.touch1),C.touch0)C.touch0[1]=this.__zoom.invert(C.touch0[0]);else if(C.end(),C.taps===2&&(V=ye(V,this),Math.hypot(f[0]-V[0],f[1]-V[1])<b)){var L=me(this).on("dblclick.zoom");L&&L.apply(this,arguments)}}}return y.wheelDelta=function(m){return arguments.length?(o=typeof m=="function"?m:kn(+m),y):o},y.filter=function(m){return arguments.length?(e=typeof m=="function"?m:kn(!!m),y):e},y.touchable=function(m){return arguments.length?(r=typeof m=="function"?m:kn(!!m),y):r},y.extent=function(m){return arguments.length?(t=typeof m=="function"?m:kn([[+m[0][0],+m[0][1]],[+m[1][0],+m[1][1]]]),y):t},y.scaleExtent=function(m){return arguments.length?(i[0]=+m[0],i[1]=+m[1],y):[i[0],i[1]]},y.translateExtent=function(m){return arguments.length?(s[0][0]=+m[0][0],s[1][0]=+m[1][0],s[0][1]=+m[0][1],s[1][1]=+m[1][1],y):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},y.constrain=function(m){return arguments.length?(n=m,y):n},y.duration=function(m){return arguments.length?(a=+m,y):a},y.interpolate=function(m){return arguments.length?(l=m,y):l},y.on=function(){var m=c.on.apply(c,arguments);return m===c?y:m},y.clickDistance=function(m){return arguments.length?(w=(m=+m)*m,y):Math.sqrt(w)},y.tapDistance=function(m){return arguments.length?(b=+m,y):b},y}var xe={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:o}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},Et=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Yo=["Enter"," ","Escape"],Zo={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},Ze;(function(e){e.Strict="strict",e.Loose="loose"})(Ze||(Ze={}));var Le;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(Le||(Le={}));var at;(function(e){e.Partial="partial",e.Full="full"})(at||(at={}));var qo={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Ae;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Ae||(Ae={}));var _t;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(_t||(_t={}));var U;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(U||(U={}));var Li={[U.Left]:U.Right,[U.Right]:U.Left,[U.Top]:U.Bottom,[U.Bottom]:U.Top},Ko=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,ji=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),Go=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var Kt=(e,t=[0,0])=>{let{width:n,height:o}=Se(e),r=e.origin??t,i=n*r[0],s=o*r[1];return{x:e.position.x-i,y:e.position.y-s}},Uo=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,o=e.reduce((r,i)=>{let s=typeof i=="string",a=!t.nodeLookup&&!s?i:void 0;return t.nodeLookup&&(a=s?t.nodeLookup.get(i):Go(i)?i:t.nodeLookup.get(i.id)),a?(n=!0,Pn(r,In(a,t.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?zn(o):{x:0,y:0,width:0,height:0}},Nt=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(t.filter===void 0||t.filter(r))&&(n=Pn(n,In(r)),o=!0)}),o?zn(n):{x:0,y:0,width:0,height:0}},Dn=(e,t,[n,o,r]=[0,0,1],i=!1,s=!1)=>{let a=(t.x-n)/r,l=(t.y-o)/r,c=t.width/r,d=t.height/r,f=[];for(let u of e.values()){let{measured:p,selectable:h=!0,hidden:w=!1}=u;if(s&&!h||w)continue;let b=p.width??u.width??u.initialWidth??0,y=p.height??u.height??u.initialHeight??0,{x:_,y:g}=u.internals.positionAbsolute,x=os(a,l,c,d,_,g,b,y),k=b*y,E=i&&x>0;(!u.internals.handleBounds||E||x>=k||u.dragging)&&f.push(u)}return f},Ji=(e,t)=>{let n=new Set;return e.forEach(o=>{n.add(o.id)}),t.filter(o=>n.has(o.source)||n.has(o.target))};function ap(e,t){let n=new Map,o=t?.nodes?new Set(t.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(t?.includeHiddenNodes){let{width:s,height:a}=Se(r);i=s>0&&a>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&n.set(r.id,r)}),n}async function es({nodes:e,width:t,height:n,panZoom:o,minZoom:r,maxZoom:i},s){if(e.size===0)return!0;let a=ap(e,s),l=Nt(a),c=Ut(l,t,n,s?.minZoom??r,s?.maxZoom??i,s?.padding??.1);return await o.setViewport(c,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function Qo({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let s=n.get(e),a=s.parentId?n.get(s.parentId):void 0,{x:l,y:c}=a?a.internals.positionAbsolute:{x:0,y:0},d=s.origin??o,f=s.extent||r;if(s.extent==="parent"&&!s.expandParent)if(!a)i?.("005",xe.error005());else{let{width:p,height:h}=Se(a);p&&h&&(f=[[l,c],[l+p,c+h]])}else a&&dt(s.extent)&&(f=[[s.extent[0][0]+l,s.extent[0][1]+c],[s.extent[1][0]+l,s.extent[1][1]+c]]);let u=dt(f)?lt(t,f,s.measured):t;return(s.measured.width===void 0||s.measured.height===void 0)&&i?.("015",xe.error015()),{position:{x:u.x-l+(s.measured.width??0)*d[0],y:u.y-c+(s.measured.height??0)*d[1]},positionAbsolute:u}}async function ts({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:o,onBeforeDelete:r}){let i=new Set(e.map(u=>u.id)),s=[];for(let u of n){if(u.deletable===!1)continue;let p=i.has(u.id),h=!p&&u.parentId&&s.find(w=>w.id===u.parentId);(p||h)&&s.push(u)}let a=new Set(t.map(u=>u.id)),l=o.filter(u=>u.deletable!==!1),d=Ji(s,l);for(let u of l)a.has(u.id)&&!d.find(h=>h.id===u.id)&&d.push(u);if(!r)return{edges:d,nodes:s};let f=await r({nodes:s,edges:d});return typeof f=="boolean"?f?{edges:d,nodes:s}:{edges:[],nodes:[]}:f}var St=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),lt=(e={x:0,y:0},t,n)=>({x:St(e.x,t[0][0],t[1][0]-(n?.width??0)),y:St(e.y,t[0][1],t[1][1]-(n?.height??0))});function ns(e,t,n){let{width:o,height:r}=Se(n),{x:i,y:s}=n.internals.positionAbsolute;return lt(e,[[i,s],[i+o,s+r]],t)}var Vi=(e,t,n)=>e<t?St(Math.abs(e-t),1,t)/t:e>n?-St(Math.abs(e-n),1,t)/t:0,An=(e,t,n=15,o=40)=>{let r=Vi(e.x,o,t.width-o)*n,i=Vi(e.y,o,t.height-o)*n;return[r,i]},Pn=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),Xo=({x:e,y:t,width:n,height:o})=>({x:e,y:t,x2:e+n,y2:t+o}),zn=({x:e,y:t,x2:n,y2:o})=>({x:e,y:t,width:n-e,height:o-t}),kt=(e,t=[0,0])=>{let{x:n,y:o}=Go(e)?e.internals.positionAbsolute:Kt(e,t);return{x:n,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},In=(e,t=[0,0])=>{let{x:n,y:o}=Go(e)?e.internals.positionAbsolute:Kt(e,t);return{x:n,y:o,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},jo=(e,t)=>zn(Pn(Xo(e),Xo(t))),os=(e,t,n,o,r,i,s,a)=>{let l=Math.max(0,Math.min(e+n,r+s)-Math.max(e,r)),c=Math.max(0,Math.min(t+o,i+a)-Math.max(t,i));return Math.ceil(l*c)},Gt=(e,t)=>os(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),Jo=e=>ve(e.width)&&ve(e.height)&&ve(e.x)&&ve(e.y),ve=e=>!isNaN(e)&&isFinite(e),er=(e,t)=>(n,o)=>{},Ct=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),Mt=({x:e,y:t},[n,o,r],i=!1,s=[1,1])=>{let a={x:(e-n)/r,y:(t-o)/r};return i?Ct(a,s):a},ct=({x:e,y:t},[n,o,r])=>({x:e*r+n,y:t*r+o});function vt(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function lp(e,t,n){if(typeof e=="string"||typeof e=="number"){let o=vt(e,n),r=vt(e,t);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=vt(e.top??e.y??0,n),r=vt(e.bottom??e.y??0,n),i=vt(e.left??e.x??0,t),s=vt(e.right??e.x??0,t);return{top:o,right:s,bottom:r,left:i,x:i+s,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function cp(e,t,n,o,r,i){let{x:s,y:a}=ct(e,[t,n,o]),{x:l,y:c}=ct({x:e.x+e.width,y:e.y+e.height},[t,n,o]),d=r-l,f=i-c;return{left:Math.floor(s),top:Math.floor(a),right:Math.floor(d),bottom:Math.floor(f)}}var Ut=(e,t,n,o,r,i)=>{let s=lp(i,t,n),a=(t-s.x)/e.width,l=(n-s.y)/e.height,c=Math.min(a,l),d=St(c,o,r),f=e.x+e.width/2,u=e.y+e.height/2,p=t/2-f*d,h=n/2-u*d,w=cp(e,p,h,d,t,n),b={left:Math.min(w.left-s.left,0),top:Math.min(w.top-s.top,0),right:Math.min(w.right-s.right,0),bottom:Math.min(w.bottom-s.bottom,0)};return{x:p-b.left+b.right,y:h-b.top+b.bottom,zoom:d}},It=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function dt(e){return e!=null&&e!=="parent"}function Se(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function tr(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function nr(e,t={width:0,height:0},n,o,r){let i={...e},s=o.get(n);if(s){let a=s.origin||r;i.x+=s.internals.positionAbsolute.x-(t.width??0)*a[0],i.y+=s.internals.positionAbsolute.y-(t.height??0)*a[1]}return i}function or(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function rs(){let e,t;return{promise:new Promise((o,r)=>{e=o,t=r}),resolve:e,reject:t}}function is(e){return{...Zo,...e||{}}}function rr(e){return e===null?null:e?"valid":"invalid"}function qt(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:o,containerBounds:r}){let{x:i,y:s}=_e(e),a=Mt({x:i-(r?.left??0),y:s-(r?.top??0)},o),{x:l,y:c}=n?Ct(a,t):a;return{xSnapped:l,ySnapped:c,...a}}var Tn=e=>({width:e.offsetWidth,height:e.offsetHeight}),ir=e=>e?.getRootNode?.()||window?.document,dp=["INPUT","SELECT","TEXTAREA"];function sr(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:dp.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var ar=e=>"clientX"in e,_e=(e,t)=>{let n=ar(e),o=n?e.clientX:e.touches?.[0].clientX,r=n?e.clientY:e.touches?.[0].clientY;return{x:o-(t?.left??0),y:r-(t?.top??0)}},Bi=(e,t,n,o,r)=>{let i=t.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(s=>{let a=s.getBoundingClientRect();return{id:s.getAttribute("data-handleid"),type:e,nodeId:r,position:s.getAttribute("data-handlepos"),x:(a.left-n.left)/o,y:(a.top-n.top)/o,...Tn(s)}})};function Hn({sourceX:e,sourceY:t,targetX:n,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:s,targetControlY:a}){let l=e*.125+r*.375+s*.375+n*.125,c=t*.125+i*.375+a*.375+o*.125,d=Math.abs(l-e),f=Math.abs(c-t);return[l,c,d,f]}function Cn(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function Fi({pos:e,x1:t,y1:n,x2:o,y2:r,c:i}){switch(e){case U.Left:return[t-Cn(t-o,i),n];case U.Right:return[t+Cn(o-t,i),n];case U.Top:return[t,n-Cn(n-r,i)];case U.Bottom:return[t,n+Cn(r-n,i)]}}function $n({sourceX:e,sourceY:t,sourcePosition:n=U.Bottom,targetX:o,targetY:r,targetPosition:i=U.Top,curvature:s=.25}){let[a,l]=Fi({pos:n,x1:e,y1:t,x2:o,y2:r,c:s}),[c,d]=Fi({pos:i,x1:o,y1:r,x2:e,y2:t,c:s}),[f,u,p,h]=Hn({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:c,targetControlY:d});return[`M${e},${t} C${a},${l} ${c},${d} ${o},${r}`,f,u,p,h]}function lr({sourceX:e,sourceY:t,targetX:n,targetY:o}){let r=Math.abs(n-e)/2,i=n<e?n+r:n-r,s=Math.abs(o-t)/2,a=o<t?o+s:o-s;return[i,a,r,s]}function ss({sourceNode:e,targetNode:t,selected:n=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let s=r&&n?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,t.parentId||r&&t.selected?t.internals.z:0);return s+a}function as({sourceNode:e,targetNode:t,width:n,height:o,transform:r}){let i=Pn(In(e),In(t));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let s={x:-r[0]/r[2],y:-r[1]/r[2],width:n/r[2],height:o/r[2]};return Gt(s,zn(i))>0}var up=({source:e,sourceHandle:t,target:n,targetHandle:o})=>`xy-edge__${e}${t||""}-${n}${o||""}`,fp=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),ls=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",xe.error006()),t;let o=n.getEdgeId||up,r;return Ko(e)?r={...e}:r={...e,id:o(e)},fp(r,t)?t:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,t.concat(r))};function Rn({sourceX:e,sourceY:t,targetX:n,targetY:o}){let[r,i,s,a]=lr({sourceX:e,sourceY:t,targetX:n,targetY:o});return[`M ${e},${t}L ${n},${o}`,r,i,s,a]}var Wi={[U.Left]:{x:-1,y:0},[U.Right]:{x:1,y:0},[U.Top]:{x:0,y:-1},[U.Bottom]:{x:0,y:1}},pp=({source:e,sourcePosition:t=U.Bottom,target:n})=>t===U.Left||t===U.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},Xi=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),hp=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function gp({source:e,sourcePosition:t=U.Bottom,target:n,targetPosition:o=U.Top,center:r,offset:i,stepPosition:s}){let a=Wi[t],l=Wi[o],c={x:e.x+a.x*i,y:e.y+a.y*i},d={x:n.x+l.x*i,y:n.y+l.y*i},f=pp({source:c,sourcePosition:t,target:d}),u=f.x!==0?"x":"y",p=f[u],h=[],w,b,y={x:0,y:0},_={x:0,y:0},[,,g,x]=lr({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(a[u]*l[u]===-1){u==="x"?(w=r.x??c.x+(d.x-c.x)*s,b=r.y??(c.y+d.y)/2):(w=r.x??(c.x+d.x)/2,b=r.y??c.y+(d.y-c.y)*s);let T=[{x:w,y:c.y},{x:w,y:d.y}],A=[{x:c.x,y:b},{x:d.x,y:b}];a[u]===p?h=u==="x"?T:A:h=u==="x"?A:T}else{let T=[{x:c.x,y:d.y}],A=[{x:d.x,y:c.y}];if(u==="x"?h=a.x===p?A:T:h=a.y===p?T:A,t===o){let m=Math.abs(e[u]-n[u]);if(m<=i){let S=Math.min(i-1,i-m);a[u]===p?y[u]=(c[u]>e[u]?-1:1)*S:_[u]=(d[u]>n[u]?-1:1)*S}}if(t!==o){let m=u==="x"?"y":"x",S=a[u]===l[m],C=c[m]>d[m],I=c[m]<d[m];(a[u]===1&&(!S&&C||S&&I)||a[u]!==1&&(!S&&I||S&&C))&&(h=u==="x"?T:A)}let B={x:c.x+y.x,y:c.y+y.y},$={x:d.x+_.x,y:d.y+_.y},F=Math.max(Math.abs(B.x-h[0].x),Math.abs($.x-h[0].x)),O=Math.max(Math.abs(B.y-h[0].y),Math.abs($.y-h[0].y));F>=O?(w=(B.x+$.x)/2,b=h[0].y):(w=h[0].x,b=(B.y+$.y)/2)}let k={x:c.x+y.x,y:c.y+y.y},E={x:d.x+_.x,y:d.y+_.y},M=[];for(let T of[e,k,...h,E,n]){let[A,B]=M.slice(-2);B&&hp(A,B,T)&&M.pop(),M.push(T)}return[M,w,b,g,x]}function mp(e,t,n,o){let r=Math.min(Xi(e,t)/2,Xi(t,n)/2,o),{x:i,y:s}=t;if(e.x===i&&i===n.x||e.y===s&&s===n.y)return`L${i} ${s}`;if(e.y===s){let c=e.x<n.x?-1:1,d=e.y<n.y?1:-1;return`L ${i+r*c},${s}Q ${i},${s} ${i},${s+r*d}`}let a=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${i},${s+r*l}Q ${i},${s} ${i+r*a},${s}`}function Qt({sourceX:e,sourceY:t,sourcePosition:n=U.Bottom,targetX:o,targetY:r,targetPosition:i=U.Top,borderRadius:s=5,centerX:a,centerY:l,offset:c=20,stepPosition:d=.5}){let[f,u,p,h,w]=gp({source:{x:e,y:t},sourcePosition:n,target:{x:o,y:r},targetPosition:i,center:{x:a,y:l},offset:c,stepPosition:d}),b=`M${f[0].x} ${f[0].y}`;for(let y=1;y<f.length-1;y++)b+=mp(f[y-1],f[y],f[y+1],s);return b+=`L${f[f.length-1].x} ${f[f.length-1].y}`,[b,u,p,h,w]}function Yi(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function cs(e){let{sourceNode:t,targetNode:n}=e;if(!Yi(t)||!Yi(n))return null;let o=t.internals.handleBounds||Zi(t.handles),r=n.internals.handleBounds||Zi(n.handles),i=qi(o?.source??[],e.sourceHandle),s=qi(e.connectionMode===Ze.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!s)return e.onError?.("008",xe.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=i?.position||U.Bottom,l=s?.position||U.Top,c=qe(t,i,a),d=qe(n,s,l);return{sourceX:c.x,sourceY:c.y,targetX:d.x,targetY:d.y,sourcePosition:a,targetPosition:l}}function Zi(e){if(!e)return null;let t=[],n=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?t.push(o):o.type==="target"&&n.push(o);return{source:t,target:n}}function qe(e,t,n=U.Left,o=!1){let r=(t?.x??0)+e.internals.positionAbsolute.x,i=(t?.y??0)+e.internals.positionAbsolute.y,{width:s,height:a}=t??Se(e);if(o)return{x:r+s/2,y:i+a/2};switch(t?.position??n){case U.Top:return{x:r+s/2,y:i};case U.Right:return{x:r+s,y:i+a/2};case U.Bottom:return{x:r+s/2,y:i+a};case U.Left:return{x:r,y:i+a/2}}}function qi(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function On(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function ds(e,{id:t,defaultColor:n,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((s,a)=>([a.markerStart||o,a.markerEnd||r].forEach(l=>{if(l&&typeof l=="object"){let c=On(l,t);i.has(c)||(s.push({id:c,color:l.color||n,...l}),i.add(c))}}),s),[]).sort((s,a)=>s.id.localeCompare(a.id))}var us=1e3,yp=10,cr={nodeOrigin:[0,0],nodeExtent:Et,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},bp={...cr,checkEquality:!0};function dr(e,t){let n={...e};for(let o in t)t[o]!==void 0&&(n[o]=t[o]);return n}function fs(e,t,n){let o=dr(cr,n);for(let r of e.values())if(r.parentId)fr(r,e,t,o);else{let i=Kt(r,o.nodeOrigin),s=dt(r.extent)?r.extent:o.nodeExtent,a=lt(i,s,Se(r));r.internals.positionAbsolute=a}}function wp(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?n.push(i):r.type==="target"&&o.push(i)}return{source:n,target:o}}function ur(e){return e==="manual"}function Ln(e,t,n,o={}){let r=dr(bp,o),i={i:0},s=new Map(t),a=r?.elevateNodesOnSelect&&!ur(r.zIndexMode)?us:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let d of e){let f=s.get(d.id);if(r.checkEquality&&d===f?.internals.userNode)t.set(d.id,f);else{let u=Kt(d,r.nodeOrigin),p=dt(d.extent)?d.extent:r.nodeExtent,h=lt(u,p,Se(d));f={...r.defaults,...d,measured:{width:d.measured?.width,height:d.measured?.height},internals:{positionAbsolute:h,handleBounds:wp(d,f),z:ps(d,a,r.zIndexMode),userNode:d}},t.set(d.id,f)}(f.measured===void 0||f.measured.width===void 0||f.measured.height===void 0)&&!f.hidden&&(l=!1),d.parentId&&fr(f,t,n,o,i),c||(c=d.selected??!1)}return{nodesInitialized:l,hasSelectedNodes:c}}function xp(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function fr(e,t,n,o,r){let{elevateNodesOnSelect:i,nodeOrigin:s,nodeExtent:a,zIndexMode:l}=dr(cr,o),c=e.parentId,d=t.get(c);if(!d){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}xp(e,n),r&&!d.parentId&&d.internals.rootParentIndex===void 0&&l==="auto"&&(d.internals.rootParentIndex=++r.i,d.internals.z=d.internals.z+r.i*yp),r&&d.internals.rootParentIndex!==void 0&&(r.i=d.internals.rootParentIndex);let f=i&&!ur(l)?us:0,{x:u,y:p,z:h}=vp(e,d,s,a,f,l),{positionAbsolute:w}=e.internals,b=u!==w.x||p!==w.y;(b||h!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:b?{x:u,y:p}:w,z:h}})}function ps(e,t,n){let o=ve(e.zIndex)?e.zIndex:0;return ur(n)?o:o+(e.selected?t:0)}function vp(e,t,n,o,r,i){let{x:s,y:a}=t.internals.positionAbsolute,l=Se(e),c=Kt(e,n),d=dt(e.extent)?lt(c,e.extent,l):c,f=lt({x:s+d.x,y:a+d.y},o,l);e.extent==="parent"&&(f=ns(f,l,t));let u=ps(e,r,i),p=t.internals.z??0;return{x:f.x,y:f.y,z:p>=u?p+1:u}}function Vn(e,t,n,o=[0,0]){let r=[],i=new Map;for(let s of e){let a=t.get(s.parentId);if(!a)continue;let l=i.get(s.parentId)?.expandedRect??kt(a),c=jo(l,s.rect);i.set(s.parentId,{expandedRect:c,parent:a})}return i.size>0&&i.forEach(({expandedRect:s,parent:a},l)=>{let c=a.internals.positionAbsolute,d=Se(a),f=a.origin??o,u=s.x<c.x?Math.round(Math.abs(c.x-s.x)):0,p=s.y<c.y?Math.round(Math.abs(c.y-s.y)):0,h=Math.max(d.width,Math.round(s.width)),w=Math.max(d.height,Math.round(s.height)),b=(h-d.width)*f[0],y=(w-d.height)*f[1];(u>0||p>0||b||y)&&(r.push({id:l,type:"position",position:{x:a.position.x-u+b,y:a.position.y-p+y}}),n.get(l)?.forEach(_=>{e.some(g=>g.id===_.id)||r.push({id:_.id,type:"position",position:{x:_.position.x+u,y:_.position.y+p}})})),(d.width<s.width||d.height<s.height||u||p)&&r.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:h+(u?f[0]*u-b:0),height:w+(p?f[1]*p-y:0)}})}),r}function hs(e,t,n,o,r,i,s){let a=o?.querySelector(".xyflow__viewport"),l=!1;if(!a)return{changes:[],updatedInternals:l};let c=[],d=window.getComputedStyle(a),{m22:f}=new window.DOMMatrixReadOnly(d.transform),u=[];for(let p of e.values()){let h=t.get(p.id);if(!h)continue;if(h.hidden){t.set(h.id,{...h,internals:{...h.internals,handleBounds:void 0}}),l=!0;continue}let w=Tn(p.nodeElement),b=h.measured.width!==w.width||h.measured.height!==w.height;if(!!(w.width&&w.height&&(b||!h.internals.handleBounds||p.force))){let _=p.nodeElement.getBoundingClientRect(),g=dt(h.extent)?h.extent:i,{positionAbsolute:x}=h.internals;if(h.parentId&&h.extent==="parent"){let E=t.get(h.parentId);E&&(x=ns(x,w,E))}else g&&(x=lt(x,g,w));let k={...h,measured:w,internals:{...h.internals,positionAbsolute:x,handleBounds:{source:Bi("source",p.nodeElement,_,f,h.id),target:Bi("target",p.nodeElement,_,f,h.id)}}};t.set(h.id,k),h.parentId&&fr(k,t,n,{nodeOrigin:r,zIndexMode:s}),l=!0,b&&(c.push({id:h.id,type:"dimensions",dimensions:w}),h.expandParent&&h.parentId&&u.push({id:h.id,parentId:h.parentId,rect:kt(k,r)}))}}if(u.length>0){let p=Vn(u,t,n,r);c.push(...p)}return{changes:c,updatedInternals:l}}async function gs({delta:e,panZoom:t,transform:n,translateExtent:o,width:r,height:i}){if(!t||!e.x&&!e.y)return!1;let s=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[r,i]],o);return!!s&&(s.x!==n[0]||s.y!==n[1]||s.k!==n[2])}function Ki(e,t,n,o,r,i){let s=r,a=o.get(s)||new Map;o.set(s,a.set(n,t)),s=`${r}-${e}`;let l=o.get(s)||new Map;if(o.set(s,l.set(n,t)),i){s=`${r}-${e}-${i}`;let c=o.get(s)||new Map;o.set(s,c.set(n,t))}}function pr(e,t,n){e.clear(),t.clear();for(let o of n){let{source:r,target:i,sourceHandle:s=null,targetHandle:a=null}=o,l={edgeId:o.id,source:r,target:i,sourceHandle:s,targetHandle:a},c=`${r}-${s}--${i}-${a}`,d=`${i}-${a}--${r}-${s}`;Ki("source",l,d,e,r,s),Ki("target",l,c,e,i,a),t.set(o.id,o)}}function ms(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:ms(n,t):!1}function Gi(e,t,n){let o=e;do{if(o?.matches?.(t))return!0;if(o===n)return!1;o=o?.parentElement}while(o);return!1}function _p(e,t,n,o,r){let i=new Map;for(let[s,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!ms(a,e))&&(a.draggable||t&&typeof a.draggable>"u")){let c=e.get(s);c&&i.set(s,{id:s,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return i}function Bo({nodeId:e,dragItems:t,nodeLookup:n,dragging:o=!0}){let r=[];for(let[s,a]of t){let l=n.get(s)?.internals.userNode;l&&r.push({...l,position:a.position,dragging:o})}if(!e)return[r[0],r];let i=n.get(e)?.internals.userNode;return[i?{...i,position:t.get(e)?.position||i.position,dragging:o}:r[0],r]}function Sp({dragItems:e,snapGrid:t,x:n,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:n-r.distance.x,y:o-r.distance.y},s=Ct(i,t);return{x:s.x-i.x,y:s.y-i.y}}function ys({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:o,onDragStop:r}){let i={x:null,y:null},s=0,a=new Map,l=!1,c={x:0,y:0},d=null,f=!1,u=null,p=!1,h=!1,w=null;function b({noDragClassName:_,handleSelector:g,domNode:x,isSelectable:k,nodeId:E,nodeClickDistance:M=0}){u=me(x);function T({x:F,y:O}){let{nodeLookup:m,nodeExtent:S,snapGrid:C,snapToGrid:I,nodeOrigin:D,onNodeDrag:H,onSelectionDrag:V,onError:L,updateNodePositions:Y}=t();i={x:F,y:O};let ee=!1,K=a.size>1,X=K&&S?Xo(Nt(a)):null,j=K&&I?Sp({dragItems:a,snapGrid:C,x:F,y:O}):null;for(let[Q,R]of a){if(!m.has(Q))continue;let q={x:F-R.distance.x,y:O-R.distance.y};I&&(q=j?{x:Math.round(q.x+j.x),y:Math.round(q.y+j.y)}:Ct(q,C));let oe=null;if(K&&S&&!R.extent&&X){let{positionAbsolute:J}=R.internals,re=J.x-X.x+S[0][0],se=J.x+R.measured.width-X.x2+S[1][0],le=J.y-X.y+S[0][1],he=J.y+R.measured.height-X.y2+S[1][1];oe=[[re,le],[se,he]]}let{position:ne,positionAbsolute:G}=Qo({nodeId:Q,nextPosition:q,nodeLookup:m,nodeExtent:oe||S,nodeOrigin:D,onError:L});ee=ee||R.position.x!==ne.x||R.position.y!==ne.y,R.position=ne,R.internals.positionAbsolute=G}if(h=h||ee,!!ee&&(Y(a,!0),w&&(o||H||!E&&V))){let[Q,R]=Bo({nodeId:E,dragItems:a,nodeLookup:m});o?.(w,a,Q,R),H?.(w,Q,R),E||V?.(w,R)}}async function A(){if(!d)return;let{transform:F,panBy:O,autoPanSpeed:m,autoPanOnNodeDrag:S}=t();if(!S){l=!1,cancelAnimationFrame(s);return}let[C,I]=An(c,d,m);(C!==0||I!==0)&&(i.x=(i.x??0)-C/F[2],i.y=(i.y??0)-I/F[2],await O({x:C,y:I})&&T(i)),s=requestAnimationFrame(A)}function B(F){let{nodeLookup:O,multiSelectionActive:m,nodesDraggable:S,transform:C,snapGrid:I,snapToGrid:D,selectNodesOnDrag:H,onNodeDragStart:V,onSelectionDragStart:L,unselectNodesAndEdges:Y}=t();f=!0;let ee=!!E&&!m&&!O.get(E)?.selected;(!H||!k)&&!m&&E&&(O.get(E)?.selected||Y()),k&&H&&E&&e?.(E);let K=qt(F.sourceEvent,{transform:C,snapGrid:I,snapToGrid:D,containerBounds:d});if(i=K,a=_p(O,S,K,E,ee),a.size>0&&(n||V||!E&&L)){let[X,j]=Bo({nodeId:E,dragItems:a,nodeLookup:O});n?.(F.sourceEvent,a,X,j),V?.(F.sourceEvent,X,j),E||L?.(F.sourceEvent,j)}}let $=po().clickDistance(M).on("start",F=>{let{domNode:O,nodeDragThreshold:m,transform:S,snapGrid:C,snapToGrid:I}=t();d=O?.getBoundingClientRect()||null,p=!1,h=!1,w=F.sourceEvent,m===0&&B(F),i=qt(F.sourceEvent,{transform:S,snapGrid:C,snapToGrid:I,containerBounds:d}),c=_e(F.sourceEvent,d)}).on("drag",F=>{let{autoPanOnNodeDrag:O,transform:m,snapGrid:S,snapToGrid:C,nodeDragThreshold:I,nodeLookup:D}=t(),H=qt(F.sourceEvent,{transform:m,snapGrid:S,snapToGrid:C,containerBounds:d});if(w=F.sourceEvent,(F.sourceEvent.type==="touchmove"&&F.sourceEvent.touches.length>1||E&&!D.has(E))&&(p=!0),!p){if(!l&&O&&f&&(l=!0,A()),!f){let V=_e(F.sourceEvent,d),L=V.x-c.x,Y=V.y-c.y;Math.sqrt(L*L+Y*Y)>I&&B(F)}(i.x!==H.xSnapped||i.y!==H.ySnapped)&&a&&f&&(c=_e(F.sourceEvent,d),T(H))}}).on("end",F=>{if(!f||p){p&&a.size>0&&t().updateNodePositions(a,!1);return}if(l=!1,f=!1,cancelAnimationFrame(s),a.size>0){let{nodeLookup:O,updateNodePositions:m,onNodeDragStop:S,onSelectionDragStop:C}=t();if(h&&(m(a,!1),h=!1),r||S||!E&&C){let[I,D]=Bo({nodeId:E,dragItems:a,nodeLookup:O,dragging:!1});r?.(F.sourceEvent,a,I,D),S?.(F.sourceEvent,I,D),E||C?.(F.sourceEvent,D)}}}).filter(F=>{let O=F.target;return!F.button&&(!_||!Gi(O,`.${_}`,x))&&(!g||Gi(O,g,x))});u.call($)}function y(){u?.on(".drag",null)}return{update:b,destroy:y}}function Ep(e,t,n){let o=[],r={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let i of t.values())Gt(r,kt(i))>0&&o.push(i);return o}var Np=250;function kp(e,t,n,o){let r=[],i=1/0,s=Ep(e,n,t+Np);for(let a of s){let l=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let c of l){if(o.nodeId===c.nodeId&&o.type===c.type&&o.id===c.id)continue;let{x:d,y:f}=qe(a,c,c.position,!0),u=Math.sqrt(Math.pow(d-e.x,2)+Math.pow(f-e.y,2));u>t||(u<i?(r=[{...c,x:d,y:f}],i=u):u===i&&r.push({...c,x:d,y:f}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(l=>l.type===a)??r[0]}return r[0]}function bs(e,t,n,o,r,i=!1){let s=o.get(e);if(!s)return null;let a=r==="strict"?s.internals.handleBounds?.[t]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],l=(n?a?.find(c=>c.id===n):a?.[0])??null;return l&&i?{...l,...qe(s,l,l.position,!0)}:l}function ws(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function Cp(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var xs=()=>!0;function Mp(e,{connectionMode:t,connectionRadius:n,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:s,domNode:a,nodeLookup:l,lib:c,autoPanOnConnect:d,flowId:f,panBy:u,cancelConnection:p,onConnectStart:h,onConnect:w,onConnectEnd:b,isValidConnection:y=xs,onReconnectEnd:_,updateConnection:g,getTransform:x,getFromHandle:k,autoPanSpeed:E,dragThreshold:M=1,handleDomNode:T}){let A=ir(e.target),B=0,$,{x:F,y:O}=_e(e),m=ws(i,T),S=a?.getBoundingClientRect(),C=!1;if(!S||!m)return;let I=bs(r,m,o,l,t);if(!I)return;let D=_e(e,S),H=!1,V=null,L=!1,Y=null;function ee(){if(!d||!S)return;let[ne,G]=An(D,S,E);u({x:ne,y:G}),B=requestAnimationFrame(ee)}let K={...I,nodeId:r,type:m,position:I.position},X=l.get(r),Q={inProgress:!0,isValid:null,from:qe(X,K,U.Left,!0),fromHandle:K,fromPosition:K.position,fromNode:X,to:D,toHandle:null,toPosition:Li[K.position],toNode:null,pointer:D};function R(){C=!0,g(Q),h?.(e,{nodeId:r,handleId:o,handleType:m})}M===0&&R();function q(ne){if(!C){let{x:he,y:N}=_e(ne),W=he-F,Z=N-O;if(!(W*W+Z*Z>M*M))return;R()}if(!k()||!K){oe(ne);return}let G=x();D=_e(ne,S),$=kp(Mt(D,G,!1,[1,1]),n,l,K),H||(ee(),H=!0);let J=vs(ne,{handle:$,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:s?"target":"source",isValidConnection:y,doc:A,lib:c,flowId:f,nodeLookup:l});Y=J.handleDomNode,V=J.connection,L=Cp(!!$,J.isValid);let re=l.get(r),se=re?qe(re,K,U.Left,!0):Q.from,le={...Q,from:se,isValid:L,to:J.toHandle&&L?ct({x:J.toHandle.x,y:J.toHandle.y},G):D,toHandle:J.toHandle,toPosition:L&&J.toHandle?J.toHandle.position:Li[K.position],toNode:J.toHandle?l.get(J.toHandle.nodeId):null,pointer:D};g(le),Q=le}function oe(ne){if(!("touches"in ne&&ne.touches.length>0)){if(C){($||Y)&&V&&L&&w?.(V);let{inProgress:G,...J}=Q,re={...J,toPosition:Q.toHandle?Q.toPosition:null};b?.(ne,re),i&&_?.(ne,re)}p(),cancelAnimationFrame(B),H=!1,L=!1,V=null,Y=null,A.removeEventListener("mousemove",q),A.removeEventListener("mouseup",oe),A.removeEventListener("touchmove",q),A.removeEventListener("touchend",oe)}}A.addEventListener("mousemove",q),A.addEventListener("mouseup",oe),A.addEventListener("touchmove",q),A.addEventListener("touchend",oe)}function vs(e,{handle:t,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:i,doc:s,lib:a,flowId:l,isValidConnection:c=xs,nodeLookup:d}){let f=i==="target",u=t?s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:p,y:h}=_e(e),w=s.elementFromPoint(p,h),b=w?.classList.contains(`${a}-flow__handle`)?w:u,y={handleDomNode:b,isValid:!1,connection:null,toHandle:null};if(b){let _=ws(void 0,b),g=b.getAttribute("data-nodeid"),x=b.getAttribute("data-handleid"),k=b.classList.contains("connectable"),E=b.classList.contains("connectableend");if(!g||!_)return y;let M={source:f?g:o,sourceHandle:f?x:r,target:f?o:g,targetHandle:f?r:x};y.connection=M;let A=k&&E&&(n===Ze.Strict?f&&_==="source"||!f&&_==="target":g!==o||x!==r);y.isValid=A&&c(M),y.toHandle=bs(g,_,x,d,n,!0)}return y}var Bn={onPointerDown:Mp,isValid:vs};function _s({domNode:e,panZoom:t,getTransform:n,getViewScale:o}){let r=me(e);function i({translateExtent:a,width:l,height:c,zoomStep:d=1,pannable:f=!0,zoomable:u=!0,inversePan:p=!1}){let h=g=>{if(g.sourceEvent.type!=="wheel"||!t)return;let x=n(),k=g.sourceEvent.ctrlKey&&It()?10:1,E=-g.sourceEvent.deltaY*(g.sourceEvent.deltaMode===1?.05:g.sourceEvent.deltaMode?1:.002)*d,M=x[2]*Math.pow(2,E*k);t.scaleTo(M)},w=[0,0],b=g=>{(g.sourceEvent.type==="mousedown"||g.sourceEvent.type==="touchstart")&&(w=[g.sourceEvent.clientX??g.sourceEvent.touches[0].clientX,g.sourceEvent.clientY??g.sourceEvent.touches[0].clientY])},y=g=>{let x=n();if(g.sourceEvent.type!=="mousemove"&&g.sourceEvent.type!=="touchmove"||!t)return;let k=[g.sourceEvent.clientX??g.sourceEvent.touches[0].clientX,g.sourceEvent.clientY??g.sourceEvent.touches[0].clientY],E=[k[0]-w[0],k[1]-w[1]];w=k;let M=o()*Math.max(x[2],Math.log(x[2]))*(p?-1:1),T={x:x[0]-E[0]*M,y:x[1]-E[1]*M},A=[[0,0],[l,c]];t.setViewportConstrained({x:T.x,y:T.y,zoom:x[2]},A,a)},_=Vo().on("start",b).on("zoom",f?y:null).on("zoom.wheel",u?h:null);r.call(_,{})}function s(){r.on("zoom",null)}return{update:i,destroy:s,pointer:ye}}var Fn=e=>({x:e.x,y:e.y,zoom:e.k}),Fo=({x:e,y:t,zoom:n})=>Zt.translate(e,t).scale(n),Ye=(e,t)=>e.target.closest(`.${t}`),Ss=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),Ip=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,Wo=(e,t=0,n=Ip,o=()=>{})=>{let r=typeof t=="number"&&t>0;return r||o(),r?e.transition().duration(t).ease(n).on("end",o):e},Es=e=>{let t=e.ctrlKey&&It()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function Dp({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:s,onPanZoomStart:a,onPanZoom:l,onPanZoomEnd:c}){return d=>{if(Ye(d,t))return d.ctrlKey&&d.preventDefault(),!1;d.preventDefault(),d.stopImmediatePropagation();let f=n.property("__zoom").k||1;if(d.ctrlKey&&s){let b=ye(d),y=Es(d),_=f*Math.pow(2,y);o.scaleTo(n,_,b,d);return}let u=d.deltaMode===1?20:1,p=r===Le.Vertical?0:d.deltaX*u,h=r===Le.Horizontal?0:d.deltaY*u;!It()&&d.shiftKey&&r!==Le.Vertical&&(p=d.deltaY*u,h=0),o.translateBy(n,-(p/f)*i,-(h/f)*i,{internal:!0});let w=Fn(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(d,w):(e.isPanScrolling=!0,a?.(d,w)),e.panScrollTimeout=setTimeout(()=>{c?.(d,w),e.isPanScrolling=!1},150)}}function Ap({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(o,r){let i=o.type==="wheel",s=!t&&i&&!o.ctrlKey,a=Ye(o,e);if(o.ctrlKey&&i&&a&&o.preventDefault(),s||a)return null;o.preventDefault(),n.call(this,o,r)}}function Pp({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return o=>{if(o.sourceEvent?.internal)return;let r=Fn(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(o.sourceEvent,r)}}function zp({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(n&&Ss(t,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,Fn(i.transform))}}function Tp({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&Ss(t,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&i(s.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=Fn(s.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(s.sourceEvent,a)},n?150:0)}}}function Hp({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:s,userSelectionActive:a,noWheelClassName:l,noPanClassName:c,lib:d,connectionInProgress:f}){return u=>{let p=t||n,h=o&&u.ctrlKey,w=u.type==="wheel";if(u.button===1&&u.type==="mousedown"&&(Ye(u,`${d}-flow__node`)||Ye(u,`${d}-flow__edge`)||Ye(u,`${d}-flow__selection`)||Ye(u,`${d}-flow__nodesselection`)))return!0;if(!r&&!p&&!i&&!s&&!o||a||f&&!w||Ye(u,l)&&w||Ye(u,c)&&(!w||i&&w&&!t)||!o&&u.ctrlKey&&w)return!1;if(!o&&u.type==="touchstart"&&u.touches?.length>1)return u.preventDefault(),!1;if(!p&&!i&&!h&&w||!r&&(u.type==="mousedown"||u.type==="touchstart")||Array.isArray(r)&&!r.includes(u.button)&&u.type==="mousedown")return!1;let b=Array.isArray(r)&&r.includes(u.button)||!u.button||u.button<=1;return(!u.ctrlKey||w||e)&&b}}function Ns({domNode:e,minZoom:t,maxZoom:n,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:s,onPanZoomEnd:a,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},d=e.getBoundingClientRect(),f=[[0,0],[d.width,d.height]],u=typeof ResizeObserver<"u"?new ResizeObserver(O=>{let m=O[0];m?.contentRect&&(f=[[0,0],[m.contentRect.width,m.contentRect.height]])}):null;u?.observe(e);let p=Vo().extent(()=>f).scaleExtent([t,n]).translateExtent(o),h=me(e).call(p);x({x:r.x,y:r.y,zoom:St(r.zoom,t,n)},[[0,0],[d.width,d.height]],o);let w=h.on("wheel.zoom"),b=h.on("dblclick.zoom");p.wheelDelta(Es);async function y(O,m){return h?new Promise(S=>{p?.interpolate(m?.interpolate==="linear"?yt:bt).transform(Wo(h,m?.duration,m?.ease,()=>S(!0)),O)}):!1}function _({noWheelClassName:O,noPanClassName:m,onPaneContextMenu:S,userSelectionActive:C,panOnScroll:I,panOnDrag:D,panOnScrollMode:H,panOnScrollSpeed:V,preventScrolling:L,zoomOnPinch:Y,zoomOnScroll:ee,zoomOnDoubleClick:K,panActivationKeyPressed:X=!1,zoomActivationKeyPressed:j,lib:Q,onTransformChange:R,connectionInProgress:q,paneClickDistance:oe,selectionOnDrag:ne}){C&&!c.isZoomingOrPanning&&p.on("zoom",null);let G=I&&!j&&!C;p.clickDistance(ne?1/0:!ve(oe)||oe<0?0:oe);let J=G?Dp({zoomPanValues:c,noWheelClassName:O,d3Selection:h,d3Zoom:p,panOnScrollMode:H,panOnScrollSpeed:V,zoomOnPinch:Y,onPanZoomStart:s,onPanZoom:i,onPanZoomEnd:a}):Ap({noWheelClassName:O,preventScrolling:L,d3ZoomHandler:w});h.on("wheel.zoom",J,{passive:!1});let re=Pp({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:s});p.on("start",re);let se=zp({zoomPanValues:c,panOnDrag:D,onPaneContextMenu:!!S,onPanZoom:i,onTransformChange:R});p.on("zoom",se);let le=Tp({zoomPanValues:c,panOnDrag:D,panOnScroll:I,onPaneContextMenu:S,onPanZoomEnd:a,onDraggingChange:l});p.on("end",le);let he=Hp({panActivationKeyPressed:X,zoomActivationKeyPressed:j,panOnDrag:D,zoomOnScroll:ee,panOnScroll:I,zoomOnDoubleClick:K,zoomOnPinch:Y,userSelectionActive:C,noPanClassName:m,noWheelClassName:O,lib:Q,connectionInProgress:q});p.filter(he),K?h.on("dblclick.zoom",b):h.on("dblclick.zoom",null)}function g(){p.on("zoom",null),u?.disconnect()}async function x(O,m,S){let C=Fo(O),I=p?.constrain()(C,m,S);return I&&await y(I),I}async function k(O,m){let S=Fo(O);return await y(S,m),S}function E(O){if(h){let m=Fo(O),S=h.property("__zoom");(S.k!==O.zoom||S.x!==O.x||S.y!==O.y)&&p?.transform(h,m,null,{sync:!0})}}function M(){let O=h?Lo(h.node()):{x:0,y:0,k:1};return{x:O.x,y:O.y,zoom:O.k}}async function T(O,m){return h?new Promise(S=>{p?.interpolate(m?.interpolate==="linear"?yt:bt).scaleTo(Wo(h,m?.duration,m?.ease,()=>S(!0)),O)}):!1}async function A(O,m){return h?new Promise(S=>{p?.interpolate(m?.interpolate==="linear"?yt:bt).scaleBy(Wo(h,m?.duration,m?.ease,()=>S(!0)),O)}):!1}function B(O){p?.scaleExtent(O)}function $(O){p?.translateExtent(O)}function F(O){let m=!ve(O)||O<0?0:O;p?.clickDistance(m)}return{update:_,destroy:g,setViewport:k,setViewportConstrained:x,getViewport:M,scaleTo:T,scaleBy:A,setScaleExtent:B,setTranslateExtent:$,syncViewport:E,setClickDistance:F}}var Ke;(function(e){e.Line="line",e.Handle="handle"})(Ke||(Ke={}));function $p({width:e,prevWidth:t,height:n,prevHeight:o,affectsX:r,affectsY:i}){let s=e-t,a=n-o,l=[s>0?1:s<0?-1:0,a>0?1:a<0?-1:0];return s&&r&&(l[0]=l[0]*-1),a&&i&&(l[1]=l[1]*-1),l}function Ui(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:o,affectsY:r}}function We(e,t){return Math.max(0,t-e)}function Xe(e,t){return Math.max(0,e-t)}function Mn(e,t,n){return Math.max(0,t-e,e-n)}function Qi(e,t){return e?!t:t}function Rp(e,t,n,o,r,i,s,a){let{affectsX:l,affectsY:c}=t,{isHorizontal:d,isVertical:f}=t,u=d&&f,{xSnapped:p,ySnapped:h}=n,{minWidth:w,maxWidth:b,minHeight:y,maxHeight:_}=o,{x:g,y:x,width:k,height:E,aspectRatio:M}=e,T=Math.floor(d?p-e.pointerX:0),A=Math.floor(f?h-e.pointerY:0),B=k+(l?-T:T),$=E+(c?-A:A),F=-i[0]*k,O=-i[1]*E,m=Mn(B,w,b),S=Mn($,y,_);if(s){let D=0,H=0;l&&T<0?D=We(g+T+F,s[0][0]):!l&&T>0&&(D=Xe(g+B+F,s[1][0])),c&&A<0?H=We(x+A+O,s[0][1]):!c&&A>0&&(H=Xe(x+$+O,s[1][1])),m=Math.max(m,D),S=Math.max(S,H)}if(a){let D=0,H=0;l&&T>0?D=Xe(g+T,a[0][0]):!l&&T<0&&(D=We(g+B,a[1][0])),c&&A>0?H=Xe(x+A,a[0][1]):!c&&A<0&&(H=We(x+$,a[1][1])),m=Math.max(m,D),S=Math.max(S,H)}if(r){if(d){let D=Mn(B/M,y,_)*M;if(m=Math.max(m,D),s){let H=0;!l&&!c||l&&!c&&u?H=Xe(x+O+B/M,s[1][1])*M:H=We(x+O+(l?T:-T)/M,s[0][1])*M,m=Math.max(m,H)}if(a){let H=0;!l&&!c||l&&!c&&u?H=We(x+B/M,a[1][1])*M:H=Xe(x+(l?T:-T)/M,a[0][1])*M,m=Math.max(m,H)}}if(f){let D=Mn($*M,w,b)/M;if(S=Math.max(S,D),s){let H=0;!l&&!c||c&&!l&&u?H=Xe(g+$*M+F,s[1][0])/M:H=We(g+(c?A:-A)*M+F,s[0][0])/M,S=Math.max(S,H)}if(a){let H=0;!l&&!c||c&&!l&&u?H=We(g+$*M,a[1][0])/M:H=Xe(g+(c?A:-A)*M,a[0][0])/M,S=Math.max(S,H)}}}A=A+(A<0?S:-S),T=T+(T<0?m:-m),r&&(u?B>$*M?A=(Qi(l,c)?-T:T)/M:T=(Qi(l,c)?-A:A)*M:d?(A=T/M,c=l):(T=A*M,l=c));let C=l?g+T:g,I=c?x+A:x;return{width:k+(l?-T:T),height:E+(c?-A:A),x:i[0]*T*(l?-1:1)+C,y:i[1]*A*(c?-1:1)+I}}var ks={width:0,height:0,x:0,y:0},Op={...ks,pointerX:0,pointerY:0,aspectRatio:1};function Lp(e,t,n){let o=t.position.x+e.position.x,r=t.position.y+e.position.y,i=e.measured.width??0,s=e.measured.height??0,a=n[0]*i,l=n[1]*s;return[[o-a,r-l],[o+i-a,r+s-l]]}function Cs({domNode:e,nodeId:t,getStoreItems:n,onChange:o,onEnd:r}){let i=me(e),s={controlDirection:Ui("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:c,boundaries:d,keepAspectRatio:f,resizeDirection:u,onResizeStart:p,onResize:h,onResizeEnd:w,shouldResize:b}){let y={...ks},_={...Op};s={boundaries:d,resizeDirection:u,keepAspectRatio:f,controlDirection:Ui(c)};let g,x=null,k=[],E,M,T,A=po().on("start",B=>{let{nodeLookup:$,transform:F,snapGrid:O,snapToGrid:m,nodeOrigin:S,paneDomNode:C}=n();if(g=$.get(t),!g)return;x=C?.getBoundingClientRect()??null;let{xSnapped:I,ySnapped:D}=qt(B.sourceEvent,{transform:F,snapGrid:O,snapToGrid:m,containerBounds:x});y={width:g.measured.width??0,height:g.measured.height??0,x:g.position.x??0,y:g.position.y??0},_={...y,pointerX:I,pointerY:D,aspectRatio:y.width/y.height},E=void 0,M=dt(g.extent)?g.extent:void 0,g.parentId&&(g.extent==="parent"||g.expandParent)&&(E=$.get(g.parentId)),E&&g.extent==="parent"&&(M=[[0,0],[E.measured.width,E.measured.height]]),k=[],T=void 0;for(let[H,V]of $)if(V.parentId===t&&(k.push({id:H,position:{...V.position},extent:V.extent}),V.extent==="parent"||V.expandParent)){let L=Lp(V,g,V.origin??S);T?T=[[Math.min(L[0][0],T[0][0]),Math.min(L[0][1],T[0][1])],[Math.max(L[1][0],T[1][0]),Math.max(L[1][1],T[1][1])]]:T=L}p?.(B,{...y})}).on("drag",B=>{let{transform:$,snapGrid:F,snapToGrid:O,nodeOrigin:m}=n(),S=qt(B.sourceEvent,{transform:$,snapGrid:F,snapToGrid:O,containerBounds:x}),C=[];if(!g)return;let{x:I,y:D,width:H,height:V}=y,L={},Y=g.origin??m,{width:ee,height:K,x:X,y:j}=Rp(_,s.controlDirection,S,s.boundaries,s.keepAspectRatio,Y,M,T),Q=ee!==H,R=K!==V,q=X!==I&&Q,oe=j!==D&&R;if(!q&&!oe&&!Q&&!R)return;let ne={prevValues:{...y},startX:_.x,startY:_.y,childNodes:k.map(se=>({...se,position:{...se.position}}))};if((q||oe||Y[0]===1||Y[1]===1)&&(L.x=q?X:y.x,L.y=oe?j:y.y,y.x=L.x,y.y=L.y,k.length>0)){let se=X-I,le=j-D;for(let he of k)he.position={x:he.position.x-se+Y[0]*(ee-H),y:he.position.y-le+Y[1]*(K-V)},C.push(he)}if((Q||R)&&(L.width=Q&&(!s.resizeDirection||s.resizeDirection==="horizontal")?ee:y.width,L.height=R&&(!s.resizeDirection||s.resizeDirection==="vertical")?K:y.height,y.width=L.width,y.height=L.height),E&&g.expandParent){let se=Y[0]*(L.width??0);L.x&&L.x<se&&(y.x=se,_.x=_.x-(L.x-se));let le=Y[1]*(L.height??0);L.y&&L.y<le&&(y.y=le,_.y=_.y-(L.y-le))}let G=$p({width:y.width,prevWidth:H,height:y.height,prevHeight:V,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),J={...y,direction:G};if(b?.(B,J)===!1){y=ne.prevValues,_.x=ne.startX,_.y=ne.startY,k.forEach((se,le)=>{se.position=ne.childNodes[le].position});return}h?.(B,J),o(L,C)}).on("end",B=>{w?.(B,{...y}),r?.({...y})});i.call(A)}function l(){i.on(".drag",null)}return{update:a,destroy:l}}var Vs=to(require("react"),1),Bs=to(Hs(),1);var Rs={},$s=e=>{let t,n=new Set,o=(d,f)=>{let u=typeof d=="function"?d(t):d;if(!Object.is(u,t)){let p=t;t=f??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(h=>h(t,p))}},r=()=>t,l={setState:o,getState:r,getInitialState:()=>c,subscribe:d=>(n.add(d),()=>n.delete(d)),destroy:()=>{(Rs.env?Rs.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(o,r,l);return l},Os=e=>e?$s(e):$s;var{useDebugValue:oh}=Vs.default,{useSyncExternalStoreWithSelector:rh}=Bs.default,ih=e=>e;function gr(e,t=ih,n){let o=rh(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return oh(o),o}var Ls=(e,t)=>{let n=Os(e),o=(r,i=t)=>gr(n,r,i);return Object.assign(o,n),o},Fs=(e,t)=>e?Ls(e,t):Ls;function ue(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[o,r]of e)if(!Object.is(r,t.get(o)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let o of e)if(!t.has(o))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let o of n)if(!Object.prototype.hasOwnProperty.call(t,o)||!Object.is(e[o],t[o]))return!1;return!0}var sh=require("react-dom"),qn=(0,P.createContext)(null),ah=qn.Provider,ga=xe.error001("react");function ce(e,t){let n=(0,P.useContext)(qn);if(n===null)throw new Error(ga);return gr(n,e,t)}function de(){let e=(0,P.useContext)(qn);if(e===null)throw new Error(ga);return(0,P.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Ws={display:"none"},lh={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},ma="react-flow__node-desc",ya="react-flow__edge-desc",ch="react-flow__aria-live",dh=e=>e.ariaLiveMessage,uh=e=>e.ariaLabelConfig;function fh({rfId:e}){let t=ce(dh);return(0,z.jsx)("div",{id:`${ch}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:lh,children:t})}function ph({rfId:e,disableKeyboardA11y:t}){let n=ce(uh);return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("div",{id:`${ma}-${e}`,style:Ws,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,z.jsx)("div",{id:`${ya}-${e}`,style:Ws,children:n["edge.a11yDescription.default"]}),!t&&(0,z.jsx)(fh,{rfId:e})]})}var Kn=(0,P.forwardRef)(({position:e="top-left",children:t,className:n,style:o,...r},i)=>{let s=`${e}`.split("-");return(0,z.jsx)("div",{className:fe(["react-flow__panel",n,...s]),style:o,ref:i,...r,children:t})});Kn.displayName="Panel";var Xs="https://reactflow.dev?utm_source=attribution";function hh({proOptions:e,position:t="bottom-right"}){return(0,P.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,z.jsx)(Kn,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Xs}`,children:(0,z.jsx)("a",{href:Xs,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var gh=e=>{let t=[],n=[];for(let[,o]of e.nodeLookup)o.selected&&t.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&n.push(o);return{selectedNodes:t,selectedEdges:n}},Xn=e=>e.id;function mh(e,t){return ue(e.selectedNodes.map(Xn),t.selectedNodes.map(Xn))&&ue(e.selectedEdges.map(Xn),t.selectedEdges.map(Xn))}function yh({onSelectionChange:e}){let t=de(),{selectedNodes:n,selectedEdges:o}=ce(gh,mh);return(0,P.useEffect)(()=>{let r={nodes:n,edges:o};e?.(r),t.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[n,o,e]),null}var bh=e=>!!e.onSelectionChangeHandlers;function wh({onSelectionChange:e}){let t=ce(bh);return e||t?(0,z.jsx)(yh,{onSelectionChange:e}):null}var ba=[0,0],xh={x:0,y:0,zoom:1},vh=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Ys=[...vh,"rfId"],_h=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Zs={translateExtent:Et,nodeOrigin:ba,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function Sh(e){let{setNodes:t,setEdges:n,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:s,reset:a,setDefaultNodesAndEdges:l}=ce(_h,ue),c=de();(0,P.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{d.current=Zs,a()}),[]);let d=(0,P.useRef)(Zs);return(0,P.useEffect)(()=>{for(let f of Ys){let u=e[f],p=d.current[f];u!==p&&(typeof e[f]>"u"||(f==="nodes"?t(u):f==="edges"?n(u):f==="minZoom"?o(u):f==="maxZoom"?r(u):f==="translateExtent"?i(u):f==="nodeExtent"?s(u):f==="ariaLabelConfig"?c.setState({ariaLabelConfig:is(u)}):f==="fitView"?c.setState({fitViewQueued:u}):f==="fitViewOptions"?c.setState({fitViewOptions:u}):c.setState({[f]:u})))}d.current=e},Ys.map(f=>e[f])),null}function qs(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function Eh(e){let[t,n]=(0,P.useState)(e==="system"?null:e);return(0,P.useEffect)(()=>{if(e!=="system"){n(e);return}let o=qs(),r=()=>n(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),t!==null?t:qs()?.matches?"dark":"light"}var Ks=typeof document<"u"?document:null;function jt(e=null,t={target:Ks,actInsideInputWithModifier:!0}){let[n,o]=(0,P.useState)(!1),r=(0,P.useRef)(!1),i=(0,P.useRef)(new Set([])),[s,a]=(0,P.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(f=>typeof f=="string").map(f=>f.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),d=c.reduce((f,u)=>f.concat(...u),[]);return[c,d]}return[[],[]]},[e]);return(0,P.useEffect)(()=>{let l=t?.target??Ks,c=t?.actInsideInputWithModifier??!0;if(e!==null){let d=p=>{if(r.current=p.ctrlKey||p.metaKey||p.shiftKey||p.altKey,(!r.current||r.current&&!c)&&sr(p))return!1;let w=Us(p.code,a);if(i.current.add(p[w]),Gs(s,i.current,!1)){let b=p.composedPath?.()?.[0]||p.target,y=b?.nodeName==="BUTTON"||b?.nodeName==="A";t.preventDefault!==!1&&(r.current||!y)&&p.preventDefault(),o(!0)}},f=p=>{let h=Us(p.code,a);Gs(s,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(p[h]),p.key==="Meta"&&i.current.clear(),r.current=!1},u=()=>{i.current.clear(),o(!1)};return l?.addEventListener("keydown",d),l?.addEventListener("keyup",f),window.addEventListener("blur",u),window.addEventListener("contextmenu",u),()=>{l?.removeEventListener("keydown",d),l?.removeEventListener("keyup",f),window.removeEventListener("blur",u),window.removeEventListener("contextmenu",u)}}},[e,o]),n}function Gs(e,t,n){return e.filter(o=>n||o.length===t.size).some(o=>o.every(r=>t.has(r)))}function Us(e,t){return t.includes(e)?"code":"key"}var Nh=()=>{let e=de();return(0,P.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[o,r,i],panZoom:s}=e.getState();return s?(await s.setViewport({x:t.x??o,y:t.y??r,zoom:t.zoom??i},n),!0):!1},getViewport:()=>{let[t,n,o]=e.getState().transform;return{x:t,y:n,zoom:o}},setCenter:async(t,n,o)=>e.getState().setCenter(t,n,o),fitBounds:async(t,n)=>{let{width:o,height:r,minZoom:i,maxZoom:s,panZoom:a}=e.getState(),l=Ut(t,o,r,i,s,n?.padding??.1);return a?(await a.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:s}=e.getState();if(!s)return t;let{x:a,y:l}=s.getBoundingClientRect(),c={x:t.x-a,y:t.y-l},d=n.snapGrid??r,f=n.snapToGrid??i;return Mt(c,o,f,d)},flowToScreenPosition:t=>{let{transform:n,domNode:o}=e.getState();if(!o)return t;let{x:r,y:i}=o.getBoundingClientRect(),s=ct(t,n);return{x:s.x+r,y:s.y+i}}}),[])};function wa(e,t){let n=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let s=o.get(i.id);s?s.push(i):o.set(i.id,[i])}for(let i of t){let s=o.get(i.id);if(!s){n.push(i);continue}if(s[0].type==="remove")continue;if(s[0].type==="replace"){n.push({...s[0].item});continue}let a={...i};for(let l of s)kh(l,a);n.push(a)}return r.length&&r.forEach(i=>{i.index!==void 0?n.splice(i.index,0,{...i.item}):n.push({...i.item})}),n}function kh(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function xa(e,t){return wa(e,t)}function va(e,t){return wa(e,t)}function ut(e,t){return{id:e,type:"select",selected:t}}function At(e,t=new Set){let n=[];for(let[o,r]of e){let i=t.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&n.push(ut(r.id,i))}return n}function Qs({items:e=[],lookup:t}){let n=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let s=t.get(i.id),a=s?.internals?.userNode??s;a!==void 0&&a!==i&&n.push({id:i.id,item:i,type:"replace"}),a===void 0&&n.push({item:i,type:"add",index:r})}for(let[r]of t)o.get(r)===void 0&&n.push({id:r,type:"remove"});return n}function js(e){return{id:e.id,type:"remove"}}var Ch=er("React Flow","https://reactflow.dev/");function wr(e,t,n={}){return ls(e,t,{...n,onError:n.onError??Ch})}var Js=e=>ji(e),Mh=e=>Ko(e);function _a(e){return(0,P.forwardRef)(e)}var Sa=typeof window<"u"?P.useLayoutEffect:P.useEffect;function ea(e){let[t,n]=(0,P.useState)(BigInt(0)),[o]=(0,P.useState)(()=>Ih(()=>n(r=>r+BigInt(1))));return Sa(()=>{let r=o.get();r.length&&(e(r),o.reset())},[t]),o}function Ih(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var Ea=(0,P.createContext)(null);function Dh({children:e}){let t=de(),n=(0,P.useCallback)(a=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:d,onNodesChange:f,nodeLookup:u,fitViewQueued:p,onNodesChangeMiddlewareMap:h}=t.getState(),w=l;for(let y of a)w=typeof y=="function"?y(w):y;let b=Qs({items:w,lookup:u});for(let y of h.values())b=y(b);d&&c(w),b.length>0?f?.(b):p&&window.requestAnimationFrame(()=>{let{fitViewQueued:y,nodes:_,setNodes:g}=t.getState();y&&g(_)})},[]),o=ea(n),r=(0,P.useCallback)(a=>{let{edges:l=[],setEdges:c,hasDefaultEdges:d,onEdgesChange:f,edgeLookup:u}=t.getState(),p=l;for(let h of a)p=typeof h=="function"?h(p):h;d?c(p):f&&f(Qs({items:p,lookup:u}))},[]),i=ea(r),s=(0,P.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,z.jsx)(Ea.Provider,{value:s,children:e})}function Ah(){let e=(0,P.useContext)(Ea);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var Ph=e=>!!e.panZoom;function Jt(){let e=Nh(),t=de(),n=Ah(),o=ce(Ph),r=(0,P.useMemo)(()=>{let i=f=>t.getState().nodeLookup.get(f),s=f=>{n.nodeQueue.push(f)},a=f=>{n.edgeQueue.push(f)},l=f=>{let{nodeLookup:u,nodeOrigin:p}=t.getState(),h=Js(f)?f:u.get(f.id),w=h.parentId?nr(h.position,h.measured,h.parentId,u,p):h.position,b={...h,position:w,width:h.measured?.width??h.width,height:h.measured?.height??h.height};return kt(b,h.parentId?void 0:p)},c=(f,u,p={replace:!1})=>{s(h=>h.map(w=>{if(w.id===f){let b=typeof u=="function"?u(w):u;return p.replace&&Js(b)?b:{...w,...b}}return w}))},d=(f,u,p={replace:!1})=>{a(h=>h.map(w=>{if(w.id===f){let b=typeof u=="function"?u(w):u;return p.replace&&Mh(b)?b:{...w,...b}}return w}))};return{getNodes:()=>t.getState().nodes.map(f=>({...f})),getNode:f=>i(f)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:f=[]}=t.getState();return f.map(u=>({...u}))},getEdge:f=>t.getState().edgeLookup.get(f),setNodes:s,setEdges:a,addNodes:f=>{let u=Array.isArray(f)?f:[f];n.nodeQueue.push(p=>[...p,...u])},addEdges:f=>{let u=Array.isArray(f)?f:[f];n.edgeQueue.push(p=>[...p,...u])},toObject:()=>{let{nodes:f=[],edges:u=[],transform:p}=t.getState(),[h,w,b]=p;return{nodes:f.map(y=>({...y})),edges:u.map(y=>({...y})),viewport:{x:h,y:w,zoom:b}}},deleteElements:async({nodes:f=[],edges:u=[]})=>{let{nodes:p,edges:h,onNodesDelete:w,onEdgesDelete:b,triggerNodeChanges:y,triggerEdgeChanges:_,onDelete:g,onBeforeDelete:x}=t.getState(),{nodes:k,edges:E}=await ts({nodesToRemove:f,edgesToRemove:u,nodes:p,edges:h,onBeforeDelete:x}),M=E.length>0,T=k.length>0;if(M){let A=E.map(js);b?.(E),_(A)}if(T){let A=k.map(js);w?.(k),y(A)}return(T||M)&&g?.({nodes:k,edges:E}),{deletedNodes:k,deletedEdges:E}},getIntersectingNodes:(f,u=!0,p)=>{let h=Jo(f),w=h?f:l(f),b=p!==void 0;if(!w)return[];let{nodeOrigin:y}=t.getState();return(p||t.getState().nodes).filter(_=>{let g=t.getState().nodeLookup.get(_.id);if(g&&!h&&(_.id===f.id||!g.internals.positionAbsolute))return!1;let x=kt(b?_:g,y),k=Gt(x,w);return u&&k>0||k>=x.width*x.height||k>=w.width*w.height})},isNodeIntersecting:(f,u,p=!0)=>{let w=Jo(f)?f:l(f);if(!w)return!1;let b=Gt(w,u);return p&&b>0||b>=u.width*u.height||b>=w.width*w.height},updateNode:c,updateNodeData:(f,u,p={replace:!1})=>{c(f,h=>{let w=typeof u=="function"?u(h):u;return p.replace?{...h,data:w}:{...h,data:{...h.data,...w}}},p)},updateEdge:d,updateEdgeData:(f,u,p={replace:!1})=>{d(f,h=>{let w=typeof u=="function"?u(h):u;return p.replace?{...h,data:w}:{...h,data:{...h.data,...w}}},p)},getNodesBounds:f=>{let{nodeLookup:u,nodeOrigin:p}=t.getState();return Uo(f,{nodeLookup:u,nodeOrigin:p})},getHandleConnections:({type:f,id:u,nodeId:p})=>Array.from(t.getState().connectionLookup.get(`${p}-${f}${u?`-${u}`:""}`)?.values()??[]),getNodeConnections:({type:f,handleId:u,nodeId:p})=>Array.from(t.getState().connectionLookup.get(`${p}${f?u?`-${f}-${u}`:`-${f}`:""}`)?.values()??[]),fitView:async f=>{let u=t.getState().fitViewResolver??rs();return t.setState({fitViewQueued:!0,fitViewOptions:f,fitViewResolver:u}),n.nodeQueue.push(p=>[...p]),u.promise}}},[]);return(0,P.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var ta=e=>e.selected,zh=typeof window<"u"?window:void 0;function Th({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=de(),{deleteElements:o}=Jt(),r=jt(e,{actInsideInputWithModifier:!1}),i=jt(t,{target:zh});(0,P.useEffect)(()=>{if(r){let{edges:s,nodes:a}=n.getState();o({nodes:a.filter(ta),edges:s.filter(ta)}),n.setState({nodesSelectionActive:!1})}},[r]),(0,P.useEffect)(()=>{n.setState({multiSelectionActive:i})},[i])}function Hh(e){let t=de();(0,P.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=Tn(e.current);(o.height===0||o.width===0)&&t.getState().onError?.("004",xe.error004()),t.setState({width:o.width||500,height:o.height||500})};if(e.current){n(),window.addEventListener("resize",n);let o=new ResizeObserver(()=>n());return o.observe(e.current),()=>{window.removeEventListener("resize",n),o.disconnect()}}},[])}var Gn={position:"absolute",width:"100%",height:"100%",top:0,left:0},$h=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function Rh({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:s=Le.Free,zoomOnDoubleClick:a=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:d,minZoom:f,maxZoom:u,zoomActivationKeyCode:p,preventScrolling:h=!0,children:w,noWheelClassName:b,noPanClassName:y,onViewportChange:_,isControlledViewport:g,paneClickDistance:x,selectionOnDrag:k}){let E=de(),M=(0,P.useRef)(null),{userSelectionActive:T,lib:A,connectionInProgress:B}=ce($h,ue),$=jt(p),F=(0,P.useRef)();Hh(M);let O=(0,P.useCallback)(m=>{_?.({x:m[0],y:m[1],zoom:m[2]}),g||E.setState({transform:m})},[_,g]);return(0,P.useEffect)(()=>{if(M.current){F.current=Ns({domNode:M.current,minZoom:f,maxZoom:u,translateExtent:d,viewport:c,onDraggingChange:I=>E.setState(D=>D.paneDragging===I?D:{paneDragging:I}),onPanZoomStart:(I,D)=>{let{onViewportChangeStart:H,onMoveStart:V}=E.getState();V?.(I,D),H?.(D)},onPanZoom:(I,D)=>{let{onViewportChange:H,onMove:V}=E.getState();V?.(I,D),H?.(D)},onPanZoomEnd:(I,D)=>{let{onViewportChangeEnd:H,onMoveEnd:V}=E.getState();V?.(I,D),H?.(D)}});let{x:m,y:S,zoom:C}=F.current.getViewport();return E.setState({panZoom:F.current,transform:[m,S,C],domNode:M.current.closest(".react-flow")}),()=>{F.current?.destroy()}}},[]),(0,P.useEffect)(()=>{F.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:s,zoomOnDoubleClick:a,panOnDrag:l,zoomActivationKeyPressed:$,preventScrolling:h,noPanClassName:y,userSelectionActive:T,noWheelClassName:b,lib:A,onTransformChange:O,connectionInProgress:B,selectionOnDrag:k,paneClickDistance:x})},[e,t,n,o,r,i,s,a,l,$,h,y,T,b,A,O,B,k,x]),(0,z.jsx)("div",{className:"react-flow__renderer",ref:M,style:Gn,children:w})}var Oh=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function Lh(){let{userSelectionActive:e,userSelectionRect:t}=ce(Oh,ue);return e&&t?(0,z.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var mr=(e,t)=>n=>{n.target===t.current&&e?.(n)},Vh=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function Bh({isSelecting:e,selectionKeyPressed:t,selectionMode:n=at.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:s,onSelectionStart:a,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:d,onPaneScroll:f,onPaneMouseEnter:u,onPaneMouseMove:p,onPaneMouseLeave:h,children:w}){let b=(0,P.useRef)(0),y=de(),{userSelectionActive:_,elementsSelectable:g,dragging:x,panBy:k,autoPanSpeed:E}=ce(Vh,ue),M=g&&(e||_),T=(0,P.useRef)(null),A=(0,P.useRef)(),B=(0,P.useRef)(new Set),$=(0,P.useRef)(new Set),F=(0,P.useRef)(!1),O=(0,P.useRef)(!1),m=(0,P.useRef)({x:0,y:0}),S=(0,P.useRef)(!1),C=R=>{if(O.current||F.current||y.getState().connection.inProgress){O.current=!1,F.current=!1;return}let{connectionClickStartHandle:q,connection:oe,onClickConnectEnd:ne,resetSelectedElements:G}=y.getState();if(q){let J=structuredClone(oe);delete J.inProgress,J.toPosition=J.toHandle?J.toHandle.position:null,ne?.(R.nativeEvent,J),y.setState({connectionClickStartHandle:null})}c?.(R),G(),y.setState({nodesSelectionActive:!1})},I=R=>{if(Array.isArray(o)&&o?.includes(2)){R.preventDefault();return}d?.(R)},D=f?R=>f(R):void 0,H=R=>{O.current&&(R.stopPropagation(),O.current=!1)},V=R=>{if(R.pointerType==="touch"&&o!==!1&&!t)return;let{domNode:q,transform:oe}=y.getState();if(A.current=q?.getBoundingClientRect(),!A.current)return;let ne=R.target===T.current;if(!ne&&!!R.target.closest(".nokey")||!e||!(s&&ne||t)||R.button!==0||!R.isPrimary)return;R.target?.setPointerCapture?.(R.pointerId),O.current=!1;let{x:re,y:se}=_e(R.nativeEvent,A.current),le=Mt({x:re,y:se},oe);y.setState({userSelectionRect:{width:0,height:0,startX:le.x,startY:le.y,x:re,y:se}}),ne||(R.stopPropagation(),R.preventDefault())};function L(R,q){let{userSelectionRect:oe}=y.getState();if(!oe)return;let{transform:ne,nodeLookup:G,edgeLookup:J,connectionLookup:re,triggerNodeChanges:se,triggerEdgeChanges:le,defaultEdgeOptions:he}=y.getState(),N={x:oe.startX,y:oe.startY},{x:W,y:Z}=ct(N,ne),te={startX:N.x,startY:N.y,x:R<W?R:W,y:q<Z?q:Z,width:Math.abs(R-W),height:Math.abs(q-Z)},ae=B.current,pe=$.current;B.current=new Set(Dn(G,te,ne,n===at.Partial,!0).map(Ee=>Ee.id)),$.current=new Set;let Qe=he?.selectable??!0;for(let Ee of B.current){let Pe=re.get(Ee);if(Pe)for(let{edgeId:ze}of Pe.values()){let je=J.get(ze);je&&(je.selectable??Qe)&&$.current.add(ze)}}if(!or(ae,B.current)){let Ee=At(G,B.current);se(Ee)}if(!or(pe,$.current)){let Ee=At(J,$.current);le(Ee)}y.setState({userSelectionRect:te,userSelectionActive:!0,nodesSelectionActive:!1})}function Y(){if(!r||!A.current)return;let[R,q]=An(m.current,A.current,E);k({x:R,y:q}).then(oe=>{if(!O.current||!oe){b.current=requestAnimationFrame(Y);return}let{x:ne,y:G}=m.current;L(ne,G),b.current=requestAnimationFrame(Y)})}let ee=()=>{cancelAnimationFrame(b.current),b.current=0,S.current=!1};(0,P.useEffect)(()=>()=>ee(),[]);let K=R=>{let{userSelectionRect:q,transform:oe,resetSelectedElements:ne}=y.getState();if(!A.current||!q)return;let{x:G,y:J}=_e(R.nativeEvent,A.current);m.current={x:G,y:J};let re=ct({x:q.startX,y:q.startY},oe);if(!O.current){let se=t?0:i;if(Math.hypot(G-re.x,J-re.y)<=se)return;ne(),a?.(R)}O.current=!0,S.current||(Y(),S.current=!0),L(G,J)},X=R=>{if(!M){R.target===T.current&&y.getState().connection.inProgress&&(F.current=!0);return}R.button===0&&(R.target?.releasePointerCapture?.(R.pointerId),!_&&R.target===T.current&&y.getState().userSelectionRect&&C?.(R),y.setState({userSelectionActive:!1,userSelectionRect:null}),O.current&&(l?.(R),y.setState({nodesSelectionActive:B.current.size>0})),ee())},j=R=>{R.target?.releasePointerCapture?.(R.pointerId),ee()},Q=o===!0||Array.isArray(o)&&o.includes(0);return(0,z.jsxs)("div",{className:fe(["react-flow__pane",{draggable:Q,dragging:x,selection:e}]),onClick:M?void 0:mr(C,T),onContextMenu:mr(I,T),onWheel:mr(D,T),onPointerEnter:M?void 0:u,onPointerMove:M?K:p,onPointerUp:X,onPointerCancel:M?j:void 0,onPointerDownCapture:M?V:void 0,onClickCapture:M?H:void 0,onPointerLeave:h,ref:T,style:Gn,children:[w,(0,z.jsx)(Lh,{})]})}function br({id:e,store:t,unselect:n=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:s,nodeLookup:a,onError:l}=t.getState(),c=a.get(e);if(!c){l?.("012",xe.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&s)&&(i({nodes:[c],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function Na({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:s}){let a=de(),[l,c]=(0,P.useState)(!1),d=(0,P.useRef)();return(0,P.useEffect)(()=>{if(!t)return d.current=ys({getStoreItems:()=>a.getState(),onNodeMouseDown:f=>{br({id:f,store:a,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{d.current?.destroy(),d.current=void 0}},[t,a,e]),(0,P.useEffect)(()=>{t||!e.current||!d.current||d.current.update({noDragClassName:n,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:s})},[n,o,t,i,e,r,s]),l}var Fh=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function ka(){let e=de();return(0,P.useCallback)(n=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:s,onError:a,updateNodePositions:l,nodeLookup:c,nodeOrigin:d}=e.getState(),f=new Map,u=Fh(s),p=r?i[0]:5,h=r?i[1]:5,w=n.direction.x*p*n.factor,b=n.direction.y*h*n.factor;for(let[,y]of c){if(!u(y))continue;let _={x:y.internals.positionAbsolute.x+w,y:y.internals.positionAbsolute.y+b};r&&(_=Ct(_,i));let{position:g,positionAbsolute:x}=Qo({nodeId:y.id,nextPosition:_,nodeLookup:c,nodeExtent:o,nodeOrigin:d,onError:a});y.position=g,y.internals.positionAbsolute=x,f.set(y.id,y)}l(f)},[])}var xr=(0,P.createContext)(null),Wh=xr.Provider;xr.Consumer;var Ca=()=>(0,P.useContext)(xr),Xh=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),Ma=(0,P.createContext)(null);function Yh({children:e}){let t=ce(Xh,ue);return(0,z.jsx)(Ma.Provider,{value:t,children:e})}function Zh(){let e=(0,P.useContext)(Ma);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var qh={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},Kh=(e,t,n)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:s}=o,{fromHandle:a,toHandle:l,isValid:c}=s;if(!a&&!r)return qh;let d=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:a?.nodeId===e&&a?.id===t&&a?.type===n,connectingTo:d,clickConnecting:r?.nodeId===e&&r?.id===t&&r?.type===n,isPossibleEndHandle:i===Ze.Strict?a?.type!==n:e!==a?.nodeId||t!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:d&&c}};function Gh({type:e="source",position:t=U.Top,isValidConnection:n,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:s,onConnect:a,children:l,className:c,onMouseDown:d,onTouchStart:f,...u},p){let h=s||null,w=e==="target",b=de(),y=Ca(),{connectOnClick:_,noPanClassName:g,rfId:x}=Zh(),{connectingFrom:k,connectingTo:E,clickConnecting:M,isPossibleEndHandle:T,connectionInProcess:A,clickConnectionInProcess:B,valid:$}=ce(Kh(y,h,e),ue);y||b.getState().onError?.("010",xe.error010());let F=S=>{let{defaultEdgeOptions:C,onConnect:I,hasDefaultEdges:D}=b.getState(),H={...C,...S};if(D){let{edges:V,setEdges:L,onError:Y}=b.getState();L(wr(H,V,{onError:Y}))}I?.(H),a?.(H)},O=S=>{if(!y)return;let C=ar(S.nativeEvent);if(r&&(C&&S.button===0||!C)){let I=b.getState();Bn.onPointerDown(S.nativeEvent,{handleDomNode:S.currentTarget,autoPanOnConnect:I.autoPanOnConnect,connectionMode:I.connectionMode,connectionRadius:I.connectionRadius,domNode:I.domNode,nodeLookup:I.nodeLookup,lib:I.lib,isTarget:w,handleId:h,nodeId:y,flowId:I.rfId,panBy:I.panBy,cancelConnection:I.cancelConnection,onConnectStart:I.onConnectStart,onConnectEnd:(...D)=>b.getState().onConnectEnd?.(...D),updateConnection:I.updateConnection,onConnect:F,isValidConnection:n||((...D)=>b.getState().isValidConnection?.(...D)??!0),getTransform:()=>b.getState().transform,getFromHandle:()=>b.getState().connection.fromHandle,autoPanSpeed:I.autoPanSpeed,dragThreshold:I.connectionDragThreshold})}C?d?.(S):f?.(S)},m=S=>{let{onClickConnectStart:C,onClickConnectEnd:I,connectionClickStartHandle:D,connectionMode:H,isValidConnection:V,lib:L,rfId:Y,nodeLookup:ee,connection:K}=b.getState();if(!y||!D&&!r)return;if(!D){C?.(S.nativeEvent,{nodeId:y,handleId:h,handleType:e}),b.setState({connectionClickStartHandle:{nodeId:y,type:e,id:h}});return}let X=ir(S.target),j=n||V,{connection:Q,isValid:R}=Bn.isValid(S.nativeEvent,{handle:{nodeId:y,id:h,type:e},connectionMode:H,fromNodeId:D.nodeId,fromHandleId:D.id||null,fromType:D.type,isValidConnection:j,flowId:Y,doc:X,lib:L,nodeLookup:ee});R&&Q&&F(Q);let q=structuredClone(K);delete q.inProgress,q.toPosition=q.toHandle?q.toHandle.position:null,I?.(S,q),b.setState({connectionClickStartHandle:null})};return(0,z.jsx)("div",{"data-handleid":h,"data-nodeid":y,"data-handlepos":t,"data-id":`${x}-${y}-${h}-${e}`,className:fe(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",g,c,{source:!w,target:w,connectable:o,connectablestart:r,connectableend:i,clickconnecting:M,connectingfrom:k,connectingto:E,valid:$,connectionindicator:o&&(!A||T)&&(A||B?i:r)}]),onMouseDown:O,onTouchStart:O,onClick:_?m:void 0,ref:p,...u,children:l})}var Ve=(0,P.memo)(_a(Gh));function Uh({data:e,isConnectable:t,sourcePosition:n=U.Bottom}){return(0,z.jsxs)(z.Fragment,{children:[e?.label,(0,z.jsx)(Ve,{type:"source",position:n,isConnectable:t})]})}function Qh({data:e,isConnectable:t,targetPosition:n=U.Top,sourcePosition:o=U.Bottom}){return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Ve,{type:"target",position:n,isConnectable:t}),e?.label,(0,z.jsx)(Ve,{type:"source",position:o,isConnectable:t})]})}function jh(){return null}function Jh({data:e,isConnectable:t,targetPosition:n=U.Top}){return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Ve,{type:"target",position:n,isConnectable:t}),e?.label]})}var Zn={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},na={input:Uh,default:Qh,output:Jh,group:jh};function eg(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var tg=e=>{let{width:t,height:n,x:o,y:r}=Nt(e.nodeLookup,{filter:i=>!!i.selected});return{width:ve(t)?t:null,height:ve(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function ng({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let o=de(),{width:r,height:i,transformString:s,userSelectionActive:a}=ce(tg,ue),l=ka(),c=(0,P.useRef)(null);(0,P.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let d=!a&&r!==null&&i!==null;if(Na({nodeRef:c,disabled:!d}),!d)return null;let f=e?p=>{let h=o.getState().nodes.filter(w=>w.selected);e(p,h)}:void 0,u=p=>{Object.prototype.hasOwnProperty.call(Zn,p.key)&&(p.preventDefault(),l({direction:Zn[p.key],factor:p.shiftKey?4:1}))};return(0,z.jsx)("div",{className:fe(["react-flow__nodesselection","react-flow__container",t]),style:{transform:s},children:(0,z.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:f,tabIndex:n?void 0:-1,onKeyDown:n?void 0:u,style:{width:r,height:i}})})}var oa=typeof window<"u"?window:void 0,og=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Ia({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,paneClickDistance:a,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:d,selectionMode:f,onSelectionStart:u,onSelectionEnd:p,multiSelectionKeyCode:h,panActivationKeyCode:w,zoomActivationKeyCode:b,elementsSelectable:y,zoomOnScroll:_,zoomOnPinch:g,panOnScroll:x,panOnScrollSpeed:k,panOnScrollMode:E,zoomOnDoubleClick:M,panOnDrag:T,autoPanOnSelection:A,defaultViewport:B,translateExtent:$,minZoom:F,maxZoom:O,preventScrolling:m,onSelectionContextMenu:S,noWheelClassName:C,noPanClassName:I,disableKeyboardA11y:D,onViewportChange:H,isControlledViewport:V}){let{nodesSelectionActive:L,userSelectionActive:Y}=ce(og,ue),ee=jt(c,{target:oa}),K=jt(w,{target:oa}),X=K||T,j=K||x,Q=d&&X!==!0,R=ee||Y||Q;return Th({deleteKeyCode:l,multiSelectionKeyCode:h}),(0,z.jsx)(Rh,{onPaneContextMenu:i,elementsSelectable:y,zoomOnScroll:_,zoomOnPinch:g,panOnScroll:j,panActivationKeyPressed:K,panOnScrollSpeed:k,panOnScrollMode:E,zoomOnDoubleClick:M,panOnDrag:!ee&&X,defaultViewport:B,translateExtent:$,minZoom:F,maxZoom:O,zoomActivationKeyCode:b,preventScrolling:m,noWheelClassName:C,noPanClassName:I,onViewportChange:H,isControlledViewport:V,paneClickDistance:a,selectionOnDrag:Q,children:(0,z.jsxs)(Bh,{onSelectionStart:u,onSelectionEnd:p,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,panOnDrag:X,autoPanOnSelection:A,isSelecting:!!R,selectionMode:f,selectionKeyPressed:ee,paneClickDistance:a,selectionOnDrag:Q,children:[e,L&&(0,z.jsx)(ng,{onSelectionContextMenu:S,noPanClassName:I,disableKeyboardA11y:D})]})})}Ia.displayName="FlowRenderer";var rg=(0,P.memo)(Ia),ig=e=>t=>e?Dn(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function sg(e){return ce((0,P.useCallback)(ig(e),[e]),ue)}var ag=e=>e.updateNodeInternals;function lg(){let e=ce(ag),[t]=(0,P.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let o=new Map;n.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,P.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function cg({node:e,nodeType:t,hasDimensions:n,resizeObserver:o}){let r=de(),i=(0,P.useRef)(null),s=(0,P.useRef)(null),a=(0,P.useRef)(e.sourcePosition),l=(0,P.useRef)(e.targetPosition),c=(0,P.useRef)(t),d=n&&!!e.internals.handleBounds;return(0,P.useEffect)(()=>{i.current&&!e.hidden&&(!d||s.current!==i.current)&&(s.current&&o?.unobserve(s.current),o?.observe(i.current),s.current=i.current)},[d,e.hidden]),(0,P.useEffect)(()=>()=>{s.current&&(o?.unobserve(s.current),s.current=null)},[]),(0,P.useEffect)(()=>{if(i.current){let f=c.current!==t,u=a.current!==e.sourcePosition,p=l.current!==e.targetPosition;(f||u||p)&&(c.current=t,a.current=e.sourcePosition,l.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),i}function dg({id:e,onClick:t,onMouseEnter:n,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:s,nodesDraggable:a,elementsSelectable:l,nodesConnectable:c,nodesFocusable:d,resizeObserver:f,noDragClassName:u,noPanClassName:p,disableKeyboardA11y:h,rfId:w,nodeTypes:b,nodeClickDistance:y,onError:_}){let{node:g,internals:x,isParent:k}=ce(R=>{let q=R.nodeLookup.get(e),oe=R.parentLookup.has(e);return{node:q,internals:q.internals,isParent:oe}},ue),E=g.type||"default",M=b?.[E]||na[E];M===void 0&&(_?.("003",xe.error003(E)),E="default",M=b?.default||na.default);let T=!!(g.draggable||a&&typeof g.draggable>"u"),A=!!(g.selectable||l&&typeof g.selectable>"u"),B=!!(g.connectable||c&&typeof g.connectable>"u"),$=!!(g.focusable||d&&typeof g.focusable>"u"),F=de(),O=tr(g),m=cg({node:g,nodeType:E,hasDimensions:O,resizeObserver:f}),S=Na({nodeRef:m,disabled:g.hidden||!T,noDragClassName:u,handleSelector:g.dragHandle,nodeId:e,isSelectable:A,nodeClickDistance:y}),C=ka();if(g.hidden)return null;let I=Se(g),D=eg(g),H=A||T||t||n||o||r,V=n?R=>n(R,{...x.userNode}):void 0,L=o?R=>o(R,{...x.userNode}):void 0,Y=r?R=>r(R,{...x.userNode}):void 0,ee=i?R=>i(R,{...x.userNode}):void 0,K=s?R=>s(R,{...x.userNode}):void 0,X=R=>{let{selectNodesOnDrag:q,nodeDragThreshold:oe}=F.getState();A&&(!q||!T||oe>0)&&br({id:e,store:F,nodeRef:m}),t&&t(R,{...x.userNode})},j=R=>{if(!(sr(R.nativeEvent)||h)){if(Yo.includes(R.key)&&A){let q=R.key==="Escape";br({id:e,store:F,unselect:q,nodeRef:m})}else if(T&&g.selected&&Object.prototype.hasOwnProperty.call(Zn,R.key)){R.preventDefault();let{ariaLabelConfig:q}=F.getState();F.setState({ariaLiveMessage:q["node.a11yDescription.ariaLiveMessage"]({direction:R.key.replace("Arrow","").toLowerCase(),x:~~x.positionAbsolute.x,y:~~x.positionAbsolute.y})}),C({direction:Zn[R.key],factor:R.shiftKey?4:1})}}},Q=()=>{if(h||!m.current?.matches(":focus-visible"))return;let{transform:R,width:q,height:oe,autoPanOnNodeFocus:ne,setCenter:G}=F.getState();if(!ne)return;Dn(new Map([[e,g]]),{x:0,y:0,width:q,height:oe},R,!0).length>0||G(g.position.x+I.width/2,g.position.y+I.height/2,{zoom:R[2]})};return(0,z.jsx)("div",{className:fe(["react-flow__node",`react-flow__node-${E}`,{[p]:T},g.className,{selected:g.selected,selectable:A,parent:k,draggable:T,dragging:S}]),ref:m,style:{zIndex:x.z,transform:`translate(${x.positionAbsolute.x}px,${x.positionAbsolute.y}px)`,pointerEvents:H?"all":"none",visibility:O?"visible":"hidden",...g.style,...D},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:V,onMouseMove:L,onMouseLeave:Y,onContextMenu:ee,onClick:X,onDoubleClick:K,onKeyDown:$?j:void 0,tabIndex:$?0:void 0,onFocus:$?Q:void 0,role:g.ariaRole??($?"group":void 0),"aria-roledescription":"node","aria-describedby":h?void 0:`${ma}-${w}`,"aria-label":g.ariaLabel,...g.domAttributes,children:(0,z.jsx)(Wh,{value:e,children:(0,z.jsx)(M,{id:e,data:g.data,type:E,positionAbsoluteX:x.positionAbsolute.x,positionAbsoluteY:x.positionAbsolute.y,selected:g.selected??!1,selectable:A,draggable:T,deletable:g.deletable??!0,isConnectable:B,sourcePosition:g.sourcePosition,targetPosition:g.targetPosition,dragging:S,dragHandle:g.dragHandle,zIndex:x.z,parentId:g.parentId,...I})})})}var ug=(0,P.memo)(dg),fg=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Da(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,onError:r}=ce(fg,ue),i=sg(e.onlyRenderVisibleElements),s=lg();return(0,z.jsx)("div",{className:"react-flow__nodes",style:Gn,children:i.map(a=>(0,z.jsx)(ug,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:s,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}Da.displayName="NodeRenderer";var pg=(0,P.memo)(Da);function hg(e){return ce((0,P.useCallback)(n=>{if(!e)return n.edges.map(r=>r.id);let o=[];if(n.width&&n.height)for(let r of n.edges){let i=n.nodeLookup.get(r.source),s=n.nodeLookup.get(r.target);i&&s&&as({sourceNode:i,targetNode:s,width:n.width,height:n.height,transform:n.transform})&&o.push(r.id)}return o},[e]),ue)}var gg=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,z.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},mg=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,z.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},ra={[_t.Arrow]:gg,[_t.ArrowClosed]:mg};function yg(e){let t=de();return(0,P.useMemo)(()=>Object.prototype.hasOwnProperty.call(ra,e)?ra[e]:(t.getState().onError?.("009",xe.error009(e)),null),[e])}var bg=({id:e,type:t,color:n,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:s,orient:a="auto-start-reverse"})=>{let l=yg(t);return l?(0,z.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:a,refX:"0",refY:"0",children:(0,z.jsx)(l,{color:n,strokeWidth:s})}):null},Aa=({defaultColor:e,rfId:t})=>{let n=ce(i=>i.edges),o=ce(i=>i.defaultEdgeOptions),r=(0,P.useMemo)(()=>ds(n,{id:t,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[n,o,t,e]);return r.length?(0,z.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,z.jsx)("defs",{children:r.map(i=>(0,z.jsx)(bg,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};Aa.displayName="MarkerDefinitions";var wg=(0,P.memo)(Aa);function Pa({x:e,y:t,label:n,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:s=[2,4],labelBgBorderRadius:a=2,children:l,className:c,...d}){let[f,u]=(0,P.useState)({x:1,y:0,width:0,height:0}),p=fe(["react-flow__edge-textwrapper",c]),h=(0,P.useRef)(null);return(0,P.useEffect)(()=>{if(h.current){let w=h.current.getBBox();u({x:w.x,y:w.y,width:w.width,height:w.height})}},[n]),n?(0,z.jsxs)("g",{transform:`translate(${e-f.width/2} ${t-f.height/2})`,className:p,visibility:f.width?"visible":"hidden",...d,children:[r&&(0,z.jsx)("rect",{width:f.width+2*s[0],x:-s[0],y:-s[1],height:f.height+2*s[1],className:"react-flow__edge-textbg",style:i,rx:a,ry:a}),(0,z.jsx)("text",{className:"react-flow__edge-text",y:f.height/2,dy:"0.3em",ref:h,style:o,children:n}),l]}):null}Pa.displayName="EdgeText";var xg=(0,P.memo)(Pa);function Un({path:e,labelX:t,labelY:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l,interactionWidth:c=20,...d}){return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{...d,d:e,fill:"none",className:fe(["react-flow__edge-path",d.className])}),c?(0,z.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,o&&ve(t)&&ve(n)?(0,z.jsx)(xg,{x:t,y:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l}):null]})}function ia({pos:e,x1:t,y1:n,x2:o,y2:r}){return e===U.Left||e===U.Right?[.5*(t+o),n]:[t,.5*(n+r)]}function za({sourceX:e,sourceY:t,sourcePosition:n=U.Bottom,targetX:o,targetY:r,targetPosition:i=U.Top}){let[s,a]=ia({pos:n,x1:e,y1:t,x2:o,y2:r}),[l,c]=ia({pos:i,x1:o,y1:r,x2:e,y2:t}),[d,f,u,p]=Hn({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:s,sourceControlY:a,targetControlX:l,targetControlY:c});return[`M${e},${t} C${s},${a} ${l},${c} ${o},${r}`,d,f,u,p]}function Ta(e){return(0,P.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s,targetPosition:a,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:h,markerEnd:w,markerStart:b,interactionWidth:y})=>{let[_,g,x]=za({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a}),k=e.isInternal?void 0:t;return(0,z.jsx)(Un,{id:k,path:_,labelX:g,labelY:x,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:h,markerEnd:w,markerStart:b,interactionWidth:y})})}var vg=Ta({isInternal:!1}),Ha=Ta({isInternal:!0});vg.displayName="SimpleBezierEdge";Ha.displayName="SimpleBezierEdgeInternal";function $a(e){return(0,P.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,sourcePosition:p=U.Bottom,targetPosition:h=U.Top,markerEnd:w,markerStart:b,pathOptions:y,interactionWidth:_})=>{let[g,x,k]=Qt({sourceX:n,sourceY:o,sourcePosition:p,targetX:r,targetY:i,targetPosition:h,borderRadius:y?.borderRadius,offset:y?.offset,stepPosition:y?.stepPosition}),E=e.isInternal?void 0:t;return(0,z.jsx)(Un,{id:E,path:g,labelX:x,labelY:k,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:w,markerStart:b,interactionWidth:_})})}var Ra=$a({isInternal:!1}),Oa=$a({isInternal:!0});Ra.displayName="SmoothStepEdge";Oa.displayName="SmoothStepEdgeInternal";function La(e){return(0,P.memo)(({id:t,...n})=>{let o=e.isInternal?void 0:t;return(0,z.jsx)(Ra,{...n,id:o,pathOptions:(0,P.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var _g=La({isInternal:!1}),Va=La({isInternal:!0});_g.displayName="StepEdge";Va.displayName="StepEdgeInternal";function Ba(e){return(0,P.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:p,markerStart:h,interactionWidth:w})=>{let[b,y,_]=Rn({sourceX:n,sourceY:o,targetX:r,targetY:i}),g=e.isInternal?void 0:t;return(0,z.jsx)(Un,{id:g,path:b,labelX:y,labelY:_,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:p,markerStart:h,interactionWidth:w})})}var Sg=Ba({isInternal:!1}),Fa=Ba({isInternal:!0});Sg.displayName="StraightEdge";Fa.displayName="StraightEdgeInternal";function Wa(e){return(0,P.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s=U.Bottom,targetPosition:a=U.Top,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:h,markerEnd:w,markerStart:b,pathOptions:y,interactionWidth:_})=>{let[g,x,k]=$n({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a,curvature:y?.curvature}),E=e.isInternal?void 0:t;return(0,z.jsx)(Un,{id:E,path:g,labelX:x,labelY:k,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:h,markerEnd:w,markerStart:b,interactionWidth:_})})}var Eg=Wa({isInternal:!1}),Xa=Wa({isInternal:!0});Eg.displayName="BezierEdge";Xa.displayName="BezierEdgeInternal";var sa={default:Xa,straight:Fa,step:Va,smoothstep:Oa,simplebezier:Ha},aa={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},Ng=(e,t,n)=>n===U.Left?e-t:n===U.Right?e+t:e,kg=(e,t,n)=>n===U.Top?e-t:n===U.Bottom?e+t:e,la="react-flow__edgeupdater";function ca({position:e,centerX:t,centerY:n,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:s,type:a}){return(0,z.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:s,className:fe([la,`${la}-${a}`]),cx:Ng(t,o,e),cy:kg(n,o,e),r:o,stroke:"transparent",fill:"transparent"})}function Cg({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:o,sourceY:r,targetX:i,targetY:s,sourcePosition:a,targetPosition:l,onReconnect:c,onReconnectStart:d,onReconnectEnd:f,setReconnecting:u,setUpdateHover:p}){let h=de(),w=(x,k)=>{if(x.button!==0)return;let{autoPanOnConnect:E,domNode:M,connectionMode:T,connectionRadius:A,lib:B,onConnectStart:$,cancelConnection:F,nodeLookup:O,rfId:m,panBy:S,updateConnection:C}=h.getState(),I=k.type==="target",D=(L,Y)=>{u(!1),f?.(L,n,k.type,Y)},H=L=>c?.(n,L),V=(L,Y)=>{u(!0),d?.(x,n,k.type),$?.(L,Y)};Bn.onPointerDown(x.nativeEvent,{autoPanOnConnect:E,connectionMode:T,connectionRadius:A,domNode:M,handleId:k.id,nodeId:k.nodeId,nodeLookup:O,isTarget:I,edgeUpdaterType:k.type,lib:B,flowId:m,cancelConnection:F,panBy:S,isValidConnection:(...L)=>h.getState().isValidConnection?.(...L)??!0,onConnect:H,onConnectStart:V,onConnectEnd:(...L)=>h.getState().onConnectEnd?.(...L),onReconnectEnd:D,updateConnection:C,getTransform:()=>h.getState().transform,getFromHandle:()=>h.getState().connection.fromHandle,dragThreshold:h.getState().connectionDragThreshold,handleDomNode:x.currentTarget})},b=x=>w(x,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),y=x=>w(x,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),_=()=>p(!0),g=()=>p(!1);return(0,z.jsxs)(z.Fragment,{children:[(e===!0||e==="source")&&(0,z.jsx)(ca,{position:a,centerX:o,centerY:r,radius:t,onMouseDown:b,onMouseEnter:_,onMouseOut:g,type:"source"}),(e===!0||e==="target")&&(0,z.jsx)(ca,{position:l,centerX:i,centerY:s,radius:t,onMouseDown:y,onMouseEnter:_,onMouseOut:g,type:"target"})]})}function Mg({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:p,rfId:h,edgeTypes:w,noPanClassName:b,onError:y,disableKeyboardA11y:_}){let g=ce(G=>G.edgeLookup.get(e)),x=ce(G=>G.defaultEdgeOptions);g=x?{...x,...g}:g;let k=g.type||"default",E=w?.[k]||sa[k];E===void 0&&(y?.("011",xe.error011(k)),k="default",E=w?.default||sa.default);let M=!!(g.focusable||t&&typeof g.focusable>"u"),T=typeof f<"u"&&(g.reconnectable||n&&typeof g.reconnectable>"u"),A=!!(g.selectable||o&&typeof g.selectable>"u"),B=(0,P.useRef)(null),[$,F]=(0,P.useState)(!1),[O,m]=(0,P.useState)(!1),S=de(),{zIndex:C=g.zIndex,sourceX:I,sourceY:D,targetX:H,targetY:V,sourcePosition:L,targetPosition:Y}=ce((0,P.useCallback)(G=>{let J=G.nodeLookup.get(g.source),re=G.nodeLookup.get(g.target);if(!J||!re)return aa;let se=cs({id:e,sourceNode:J,targetNode:re,sourceHandle:g.sourceHandle||null,targetHandle:g.targetHandle||null,connectionMode:G.connectionMode,onError:y}),le=ss({selected:g.selected,zIndex:g.zIndex,sourceNode:J,targetNode:re,elevateOnSelect:G.elevateEdgesOnSelect,zIndexMode:G.zIndexMode});return{...se||aa,zIndex:le}},[g.source,g.target,g.sourceHandle,g.targetHandle,g.selected,g.zIndex,y]),ue),ee=(0,P.useMemo)(()=>g.markerStart?`url('#${On(g.markerStart,h)}')`:void 0,[g.markerStart,h]),K=(0,P.useMemo)(()=>g.markerEnd?`url('#${On(g.markerEnd,h)}')`:void 0,[g.markerEnd,h]);if(g.hidden||I===null||D===null||H===null||V===null)return null;let X=G=>{let{addSelectedEdges:J,unselectNodesAndEdges:re,multiSelectionActive:se}=S.getState();A&&(S.setState({nodesSelectionActive:!1}),g.selected&&se?(re({nodes:[],edges:[g]}),B.current?.blur()):J([e])),r&&r(G,g)},j=i?G=>{i(G,{...g})}:void 0,Q=s?G=>{s(G,{...g})}:void 0,R=a?G=>{a(G,{...g})}:void 0,q=l?G=>{l(G,{...g})}:void 0,oe=c?G=>{c(G,{...g})}:void 0,ne=G=>{if(!_&&Yo.includes(G.key)&&A){let{unselectNodesAndEdges:J,addSelectedEdges:re}=S.getState();G.key==="Escape"?(B.current?.blur(),J({edges:[g]})):re([e])}};return(0,z.jsx)("svg",{style:{zIndex:C},children:(0,z.jsxs)("g",{className:fe(["react-flow__edge",`react-flow__edge-${k}`,g.className,b,{selected:g.selected,animated:g.animated,inactive:!A&&!r,updating:$,selectable:A}]),onClick:X,onDoubleClick:j,onContextMenu:Q,onMouseEnter:R,onMouseMove:q,onMouseLeave:oe,onKeyDown:M?ne:void 0,tabIndex:M?0:void 0,role:g.ariaRole??(M?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":g.ariaLabel===null?void 0:g.ariaLabel||`Edge from ${g.source} to ${g.target}`,"aria-describedby":M?`${ya}-${h}`:void 0,ref:B,...g.domAttributes,children:[!O&&(0,z.jsx)(E,{id:e,source:g.source,target:g.target,type:g.type,selected:g.selected,animated:g.animated,selectable:A,deletable:g.deletable??!0,label:g.label,labelStyle:g.labelStyle,labelShowBg:g.labelShowBg,labelBgStyle:g.labelBgStyle,labelBgPadding:g.labelBgPadding,labelBgBorderRadius:g.labelBgBorderRadius,sourceX:I,sourceY:D,targetX:H,targetY:V,sourcePosition:L,targetPosition:Y,data:g.data,style:g.style,sourceHandleId:g.sourceHandle,targetHandleId:g.targetHandle,markerStart:ee,markerEnd:K,pathOptions:"pathOptions"in g?g.pathOptions:void 0,interactionWidth:g.interactionWidth}),T&&(0,z.jsx)(Cg,{edge:g,isReconnectable:T,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:p,sourceX:I,sourceY:D,targetX:H,targetY:V,sourcePosition:L,targetPosition:Y,setUpdateHover:F,setReconnecting:m})]})})}var Ig=(0,P.memo)(Mg),Dg=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Ya({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:s,onEdgeMouseEnter:a,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:d,reconnectRadius:f,onEdgeDoubleClick:u,onReconnectStart:p,onReconnectEnd:h,disableKeyboardA11y:w}){let{edgesFocusable:b,edgesReconnectable:y,elementsSelectable:_,onError:g}=ce(Dg,ue),x=hg(t);return(0,z.jsxs)("div",{className:"react-flow__edges",children:[(0,z.jsx)(wg,{defaultColor:e,rfId:n}),x.map(k=>(0,z.jsx)(Ig,{id:k,edgesFocusable:b,edgesReconnectable:y,elementsSelectable:_,noPanClassName:r,onReconnect:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,onClick:d,reconnectRadius:f,onDoubleClick:u,onReconnectStart:p,onReconnectEnd:h,rfId:n,onError:g,edgeTypes:o,disableKeyboardA11y:w},k))]})}Ya.displayName="EdgeRenderer";var Ag=(0,P.memo)(Ya),da=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function Pg({children:e}){let t=de(),n=(0,P.useRef)(null),[o]=(0,P.useState)(()=>t.getState().transform);return Sa(()=>{let r=null,i=()=>{let s=t.getState().transform;r&&s[0]===r[0]&&s[1]===r[1]&&s[2]===r[2]||(r=s,n.current&&(n.current.style.transform=da(s)))};return i(),t.subscribe(i)},[t]),(0,z.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:da(o)},children:e})}function zg(e){let t=Jt(),n=(0,P.useRef)(!1);(0,P.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var Tg=e=>e.panZoom?.syncViewport;function Hg(e){let t=ce(Tg),n=de();return(0,P.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function ua(e){return e.connection.inProgress?{...e.connection,to:Mt(e.connection.to,e.transform)}:{...e.connection}}function $g(e){return e?n=>{let o=ua(n);return e(o)}:ua}function Rg(e){let t=$g(e);return ce(t,ue)}var Og=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function Lg({containerStyle:e,style:t,type:n,component:o}){let{nodesConnectable:r,width:i,height:s,isValid:a,inProgress:l}=ce(Og,ue);return!(i&&r&&l)?null:(0,z.jsx)("svg",{style:e,width:i,height:s,className:"react-flow__connectionline react-flow__container",children:(0,z.jsx)("g",{className:fe(["react-flow__connection",rr(a)]),children:(0,z.jsx)(Za,{style:t,type:n,CustomComponent:o,isValid:a})})})}var Za=({style:e,type:t=Ae.Bezier,CustomComponent:n,isValid:o})=>{let{inProgress:r,from:i,fromNode:s,fromHandle:a,fromPosition:l,to:c,toNode:d,toHandle:f,toPosition:u,pointer:p}=Rg();if(!r)return;if(n)return(0,z.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:s,fromHandle:a,fromX:i.x,fromY:i.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:u,connectionStatus:rr(o),toNode:d,toHandle:f,pointer:p});let h="",w={sourceX:i.x,sourceY:i.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:u};switch(t){case Ae.Bezier:[h]=$n(w);break;case Ae.SimpleBezier:[h]=za(w);break;case Ae.Step:[h]=Qt({...w,borderRadius:0});break;case Ae.SmoothStep:[h]=Qt(w);break;default:[h]=Rn(w)}return(0,z.jsx)("path",{d:h,fill:"none",className:"react-flow__connection-path",style:e})};Za.displayName="ConnectionLine";var Vg={};function fa(e=Vg){let t=(0,P.useRef)(e),n=de();(0,P.useEffect)(()=>{},[e])}function Bg(){let e=de(),t=(0,P.useRef)(!1);(0,P.useEffect)(()=>{},[])}function qa({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,onSelectionContextMenu:f,onSelectionStart:u,onSelectionEnd:p,connectionLineType:h,connectionLineStyle:w,connectionLineComponent:b,connectionLineContainerStyle:y,selectionKeyCode:_,selectionOnDrag:g,selectionMode:x,multiSelectionKeyCode:k,panActivationKeyCode:E,zoomActivationKeyCode:M,deleteKeyCode:T,onlyRenderVisibleElements:A,elementsSelectable:B,defaultViewport:$,translateExtent:F,minZoom:O,maxZoom:m,preventScrolling:S,defaultMarkerColor:C,zoomOnScroll:I,zoomOnPinch:D,panOnScroll:H,panOnScrollSpeed:V,panOnScrollMode:L,zoomOnDoubleClick:Y,panOnDrag:ee,autoPanOnSelection:K,onPaneClick:X,onPaneMouseEnter:j,onPaneMouseMove:Q,onPaneMouseLeave:R,onPaneScroll:q,onPaneContextMenu:oe,paneClickDistance:ne,nodeClickDistance:G,onEdgeContextMenu:J,onEdgeMouseEnter:re,onEdgeMouseMove:se,onEdgeMouseLeave:le,reconnectRadius:he,onReconnect:N,onReconnectStart:W,onReconnectEnd:Z,noDragClassName:te,noWheelClassName:ae,noPanClassName:pe,disableKeyboardA11y:Qe,nodeExtent:Ee,rfId:Pe,viewport:ze,onViewportChange:je,nodesDraggable:jn}){return fa(e),fa(t),Bg(),zg(n),Hg(ze),(0,z.jsx)(rg,{onPaneClick:X,onPaneMouseEnter:j,onPaneMouseMove:Q,onPaneMouseLeave:R,onPaneContextMenu:oe,onPaneScroll:q,paneClickDistance:ne,deleteKeyCode:T,selectionKeyCode:_,selectionOnDrag:g,selectionMode:x,onSelectionStart:u,onSelectionEnd:p,multiSelectionKeyCode:k,panActivationKeyCode:E,zoomActivationKeyCode:M,elementsSelectable:B,zoomOnScroll:I,zoomOnPinch:D,zoomOnDoubleClick:Y,panOnScroll:H,panOnScrollSpeed:V,panOnScrollMode:L,panOnDrag:ee,autoPanOnSelection:K,defaultViewport:$,translateExtent:F,minZoom:O,maxZoom:m,onSelectionContextMenu:f,preventScrolling:S,noDragClassName:te,noWheelClassName:ae,noPanClassName:pe,disableKeyboardA11y:Qe,onViewportChange:je,isControlledViewport:!!ze,children:(0,z.jsxs)(Pg,{children:[(0,z.jsx)(Ag,{edgeTypes:t,onEdgeClick:r,onEdgeDoubleClick:s,onReconnect:N,onReconnectStart:W,onReconnectEnd:Z,onlyRenderVisibleElements:A,onEdgeContextMenu:J,onEdgeMouseEnter:re,onEdgeMouseMove:se,onEdgeMouseLeave:le,reconnectRadius:he,defaultMarkerColor:C,noPanClassName:pe,disableKeyboardA11y:Qe,rfId:Pe}),(0,z.jsx)(Lg,{style:w,type:h,component:b,containerStyle:y}),(0,z.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,z.jsx)(pg,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,nodeClickDistance:G,onlyRenderVisibleElements:A,noPanClassName:pe,noDragClassName:te,disableKeyboardA11y:Qe,nodeExtent:Ee,rfId:Pe,nodesDraggable:jn}),(0,z.jsx)("div",{className:"react-flow__viewport-portal"})]})})}qa.displayName="GraphView";var Fg=(0,P.memo)(qa),Wg=er("React Flow","https://reactflow.dev/"),pa=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l=.5,maxZoom:c=2,nodeOrigin:d,nodeExtent:f,zIndexMode:u="basic"}={})=>{let p=new Map,h=new Map,w=new Map,b=new Map,y=o??t??[],_=n??e??[],g=d??[0,0],x=f??Et;pr(w,b,y);let{nodesInitialized:k}=Ln(_,p,h,{nodeOrigin:g,nodeExtent:x,zIndexMode:u}),E=[0,0,1];if(s&&r&&i){let M=Nt(p,{filter:$=>!!(($.width||$.initialWidth)&&($.height||$.initialHeight))}),{x:T,y:A,zoom:B}=Ut(M,r,i,l,c,a?.padding??.1);E=[T,A,B]}return{rfId:"1",width:r??0,height:i??0,transform:E,nodes:_,nodesInitialized:k,nodeLookup:p,parentLookup:h,edges:y,edgeLookup:b,connectionLookup:w,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:Et,nodeExtent:x,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:Ze.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:g,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:s??!1,fitViewOptions:a,fitViewResolver:null,connection:{...qo},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:Wg,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:Zo,zIndexMode:u,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},Xg=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u})=>Fs((p,h)=>{async function w(){let{nodeLookup:b,panZoom:y,fitViewOptions:_,fitViewResolver:g,width:x,height:k,minZoom:E,maxZoom:M}=h();y&&(await es({nodes:b,width:x,height:k,panZoom:y,minZoom:E,maxZoom:M},_),g?.resolve(!0),p({fitViewResolver:null}))}return{...pa({nodes:e,edges:t,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,defaultNodes:n,defaultEdges:o,zIndexMode:u}),setNodes:b=>{let{nodeLookup:y,parentLookup:_,nodeOrigin:g,nodeExtent:x,elevateNodesOnSelect:k,fitViewQueued:E,zIndexMode:M,nodesSelectionActive:T}=h(),{nodesInitialized:A,hasSelectedNodes:B}=Ln(b,y,_,{nodeOrigin:g,nodeExtent:x,elevateNodesOnSelect:k,checkEquality:!0,zIndexMode:M}),$=T&&B;E&&A?(w(),p({nodes:b,nodesInitialized:A,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:$})):p({nodes:b,nodesInitialized:A,nodesSelectionActive:$})},setEdges:b=>{let{connectionLookup:y,edgeLookup:_}=h();pr(y,_,b),p({edges:b})},setDefaultNodesAndEdges:(b,y)=>{if(b){let{setNodes:_}=h();_(b),p({hasDefaultNodes:!0})}if(y){let{setEdges:_}=h();_(y),p({hasDefaultEdges:!0})}},updateNodeInternals:b=>{let{triggerNodeChanges:y,nodeLookup:_,parentLookup:g,domNode:x,nodeOrigin:k,nodeExtent:E,debug:M,fitViewQueued:T,zIndexMode:A}=h(),{changes:B,updatedInternals:$}=hs(b,_,g,x,k,E,A);$&&(fs(_,g,{nodeOrigin:k,nodeExtent:E,zIndexMode:A}),T?(w(),p({fitViewQueued:!1,fitViewOptions:void 0})):p({}),B?.length>0&&(M&&console.log("React Flow: trigger node changes",B),y?.(B)))},updateNodePositions:(b,y=!1)=>{let _=[],g=[],{nodeLookup:x,triggerNodeChanges:k,connection:E,updateConnection:M,onNodesChangeMiddlewareMap:T}=h();for(let[A,B]of b){let $=x.get(A),F=!!($?.expandParent&&$?.parentId&&B?.position),O={id:A,type:"position",position:F?{x:Math.max(0,B.position.x),y:Math.max(0,B.position.y)}:B.position,dragging:y};if($&&E.inProgress&&E.fromNode.id===$.id){let m=qe($,E.fromHandle,U.Left,!0);M({...E,from:m})}F&&$.parentId&&_.push({id:A,parentId:$.parentId,rect:{...B.internals.positionAbsolute,width:B.measured.width??0,height:B.measured.height??0}}),g.push(O)}if(_.length>0){let{parentLookup:A,nodeOrigin:B}=h(),$=Vn(_,x,A,B);g.push(...$)}for(let A of T.values())g=A(g);k(g)},triggerNodeChanges:b=>{let{onNodesChange:y,setNodes:_,nodes:g,hasDefaultNodes:x,debug:k}=h();if(b?.length){if(x){let E=xa(b,g);_(E)}k&&console.log("React Flow: trigger node changes",b),y?.(b)}},triggerEdgeChanges:b=>{let{onEdgesChange:y,setEdges:_,edges:g,hasDefaultEdges:x,debug:k}=h();if(b?.length){if(x){let E=va(b,g);_(E)}k&&console.log("React Flow: trigger edge changes",b),y?.(b)}},addSelectedNodes:b=>{let{multiSelectionActive:y,edgeLookup:_,nodeLookup:g,triggerNodeChanges:x,triggerEdgeChanges:k}=h();if(y){let E=b.map(M=>ut(M,!0));x(E);return}x(At(g,new Set([...b]))),k(At(_))},addSelectedEdges:b=>{let{multiSelectionActive:y,edgeLookup:_,nodeLookup:g,triggerNodeChanges:x,triggerEdgeChanges:k}=h();if(y){let E=b.map(M=>ut(M,!0));k(E);return}k(At(_,new Set([...b]))),x(At(g,new Set))},unselectNodesAndEdges:({nodes:b,edges:y}={})=>{let{edges:_,nodes:g,nodeLookup:x,triggerNodeChanges:k,triggerEdgeChanges:E}=h(),M=b||g,T=y||_,A=[];for(let $ of M)$.selected&&A.push(ut($.id,!1));let B=[];for(let $ of T)$.selected&&B.push(ut($.id,!1));k(A),E(B)},setMinZoom:b=>{let{panZoom:y,maxZoom:_}=h();y?.setScaleExtent([b,_]),p({minZoom:b})},setMaxZoom:b=>{let{panZoom:y,minZoom:_}=h();y?.setScaleExtent([_,b]),p({maxZoom:b})},setTranslateExtent:b=>{h().panZoom?.setTranslateExtent(b),p({translateExtent:b})},resetSelectedElements:()=>{let{edges:b,nodes:y,triggerNodeChanges:_,triggerEdgeChanges:g,elementsSelectable:x}=h();if(!x)return;let k=y.reduce((M,T)=>T.selected?[...M,ut(T.id,!1)]:M,[]),E=b.reduce((M,T)=>T.selected?[...M,ut(T.id,!1)]:M,[]);_(k),g(E)},setNodeExtent:b=>{let{nodes:y,nodeLookup:_,parentLookup:g,nodeOrigin:x,elevateNodesOnSelect:k,nodeExtent:E,zIndexMode:M}=h();b[0][0]===E[0][0]&&b[0][1]===E[0][1]&&b[1][0]===E[1][0]&&b[1][1]===E[1][1]||(Ln(y,_,g,{nodeOrigin:x,nodeExtent:b,elevateNodesOnSelect:k,checkEquality:!1,zIndexMode:M}),p({nodeExtent:b}))},panBy:b=>{let{transform:y,width:_,height:g,panZoom:x,translateExtent:k}=h();return gs({delta:b,panZoom:x,transform:y,translateExtent:k,width:_,height:g})},setCenter:async(b,y,_)=>{let{width:g,height:x,maxZoom:k,panZoom:E}=h();if(!E)return!1;let M=typeof _?.zoom<"u"?_.zoom:k;return await E.setViewport({x:g/2-b*M,y:x/2-y*M,zoom:M},{duration:_?.duration,ease:_?.ease,interpolate:_?.interpolate}),!0},cancelConnection:()=>{p({connection:{...qo}})},updateConnection:b=>{p({connection:b})},reset:()=>p({...pa()})}},Object.is);function vr({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:s,initialMaxZoom:a,initialFitViewOptions:l,fitView:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u,children:p}){let[h]=(0,P.useState)(()=>Xg({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:c,minZoom:s,maxZoom:a,fitViewOptions:l,nodeOrigin:d,nodeExtent:f,zIndexMode:u}));return(0,z.jsx)(ah,{value:h,children:(0,z.jsx)(Dh,{children:(0,z.jsx)(Yh,{children:p})})})}function Yg({children:e,nodes:t,edges:n,defaultNodes:o,defaultEdges:r,width:i,height:s,fitView:a,fitViewOptions:l,minZoom:c,maxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:p}){return(0,P.useContext)(qn)?(0,z.jsx)(z.Fragment,{children:e}):(0,z.jsx)(vr,{initialNodes:t,initialEdges:n,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:s,fitView:a,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:p,children:e})}var Zg={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function qg({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:s,onNodeClick:a,onEdgeClick:l,onInit:c,onMove:d,onMoveStart:f,onMoveEnd:u,onConnect:p,onConnectStart:h,onConnectEnd:w,onClickConnectStart:b,onClickConnectEnd:y,onNodeMouseEnter:_,onNodeMouseMove:g,onNodeMouseLeave:x,onNodeContextMenu:k,onNodeDoubleClick:E,onNodeDragStart:M,onNodeDrag:T,onNodeDragStop:A,onNodesDelete:B,onEdgesDelete:$,onDelete:F,onSelectionChange:O,onSelectionDragStart:m,onSelectionDrag:S,onSelectionDragStop:C,onSelectionContextMenu:I,onSelectionStart:D,onSelectionEnd:H,onBeforeDelete:V,connectionMode:L,connectionLineType:Y=Ae.Bezier,connectionLineStyle:ee,connectionLineComponent:K,connectionLineContainerStyle:X,deleteKeyCode:j="Backspace",selectionKeyCode:Q="Shift",selectionOnDrag:R=!1,selectionMode:q=at.Full,panActivationKeyCode:oe="Space",multiSelectionKeyCode:ne=It()?"Meta":"Control",zoomActivationKeyCode:G=It()?"Meta":"Control",snapToGrid:J,snapGrid:re,onlyRenderVisibleElements:se=!1,selectNodesOnDrag:le,nodesDraggable:he,autoPanOnNodeFocus:N,nodesConnectable:W,nodesFocusable:Z,nodeOrigin:te=ba,edgesFocusable:ae,edgesReconnectable:pe,elementsSelectable:Qe=!0,defaultViewport:Ee=xh,minZoom:Pe=.5,maxZoom:ze=2,translateExtent:je=Et,preventScrolling:jn=!0,nodeExtent:Jn,defaultMarkerColor:pl="#b1b1b7",zoomOnScroll:hl=!0,zoomOnPinch:gl=!0,panOnScroll:ml=!1,panOnScrollSpeed:yl=.5,panOnScrollMode:bl=Le.Free,zoomOnDoubleClick:wl=!0,panOnDrag:xl=!0,onPaneClick:vl,onPaneMouseEnter:_l,onPaneMouseMove:Sl,onPaneMouseLeave:El,onPaneScroll:Nl,onPaneContextMenu:kl,paneClickDistance:Cl=1,nodeClickDistance:Ml=0,children:Il,onReconnect:Dl,onReconnectStart:Al,onReconnectEnd:Pl,onEdgeContextMenu:zl,onEdgeDoubleClick:Tl,onEdgeMouseEnter:Hl,onEdgeMouseMove:$l,onEdgeMouseLeave:Rl,reconnectRadius:Ol=10,onNodesChange:Ll,onEdgesChange:Vl,noDragClassName:Bl="nodrag",noWheelClassName:Fl="nowheel",noPanClassName:Nr="nopan",fitView:kr,fitViewOptions:Cr,connectOnClick:Wl,attributionPosition:Xl,proOptions:Yl,defaultEdgeOptions:Zl,elevateNodesOnSelect:ql=!0,elevateEdgesOnSelect:Kl=!1,disableKeyboardA11y:Mr=!1,autoPanOnConnect:Gl,autoPanOnNodeDrag:Ul,autoPanOnSelection:Ql=!0,autoPanSpeed:jl,connectionRadius:Jl,isValidConnection:ec,onError:tc,style:nc,id:Ir,nodeDragThreshold:oc,connectionDragThreshold:rc,viewport:ic,onViewportChange:sc,width:ac,height:lc,colorMode:cc="light",debug:dc,onScroll:Dr,ariaLabelConfig:uc,zIndexMode:Ar="basic",...fc},pc){let eo=Ir||"1",hc=Eh(cc),gc=(0,P.useCallback)(Pr=>{Pr.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),Dr?.(Pr)},[Dr]);return(0,z.jsx)("div",{"data-testid":"rf__wrapper",...fc,onScroll:gc,style:{...nc,...Zg},ref:pc,className:fe(["react-flow",r,hc]),id:Ir,role:"application",children:(0,z.jsxs)(Yg,{nodes:e,edges:t,width:ac,height:lc,fitView:kr,fitViewOptions:Cr,minZoom:Pe,maxZoom:ze,nodeOrigin:te,nodeExtent:Jn,zIndexMode:Ar,children:[(0,z.jsx)(Sh,{nodes:e,edges:t,defaultNodes:n,defaultEdges:o,onConnect:p,onConnectStart:h,onConnectEnd:w,onClickConnectStart:b,onClickConnectEnd:y,nodesDraggable:he,autoPanOnNodeFocus:N,nodesConnectable:W,nodesFocusable:Z,edgesFocusable:ae,edgesReconnectable:pe,elementsSelectable:Qe,elevateNodesOnSelect:ql,elevateEdgesOnSelect:Kl,minZoom:Pe,maxZoom:ze,nodeExtent:Jn,onNodesChange:Ll,onEdgesChange:Vl,snapToGrid:J,snapGrid:re,connectionMode:L,translateExtent:je,connectOnClick:Wl,defaultEdgeOptions:Zl,fitView:kr,fitViewOptions:Cr,onNodesDelete:B,onEdgesDelete:$,onDelete:F,onNodeDragStart:M,onNodeDrag:T,onNodeDragStop:A,onSelectionDrag:S,onSelectionDragStart:m,onSelectionDragStop:C,onMove:d,onMoveStart:f,onMoveEnd:u,noPanClassName:Nr,nodeOrigin:te,rfId:eo,autoPanOnConnect:Gl,autoPanOnNodeDrag:Ul,autoPanSpeed:jl,onError:tc,connectionRadius:Jl,isValidConnection:ec,selectNodesOnDrag:le,nodeDragThreshold:oc,connectionDragThreshold:rc,onBeforeDelete:V,debug:dc,ariaLabelConfig:uc,zIndexMode:Ar}),(0,z.jsx)(Fg,{onInit:c,onNodeClick:a,onEdgeClick:l,onNodeMouseEnter:_,onNodeMouseMove:g,onNodeMouseLeave:x,onNodeContextMenu:k,onNodeDoubleClick:E,nodeTypes:i,edgeTypes:s,connectionLineType:Y,connectionLineStyle:ee,connectionLineComponent:K,connectionLineContainerStyle:X,selectionKeyCode:Q,selectionOnDrag:R,selectionMode:q,deleteKeyCode:j,multiSelectionKeyCode:ne,panActivationKeyCode:oe,zoomActivationKeyCode:G,onlyRenderVisibleElements:se,defaultViewport:Ee,translateExtent:je,minZoom:Pe,maxZoom:ze,preventScrolling:jn,zoomOnScroll:hl,zoomOnPinch:gl,zoomOnDoubleClick:wl,panOnScroll:ml,panOnScrollSpeed:yl,panOnScrollMode:bl,panOnDrag:xl,autoPanOnSelection:Ql,onPaneClick:vl,onPaneMouseEnter:_l,onPaneMouseMove:Sl,onPaneMouseLeave:El,onPaneScroll:Nl,onPaneContextMenu:kl,paneClickDistance:Cl,nodeClickDistance:Ml,onSelectionContextMenu:I,onSelectionStart:D,onSelectionEnd:H,onReconnect:Dl,onReconnectStart:Al,onReconnectEnd:Pl,onEdgeContextMenu:zl,onEdgeDoubleClick:Tl,onEdgeMouseEnter:Hl,onEdgeMouseMove:$l,onEdgeMouseLeave:Rl,reconnectRadius:Ol,defaultMarkerColor:pl,noDragClassName:Bl,noWheelClassName:Fl,noPanClassName:Nr,rfId:eo,disableKeyboardA11y:Mr,nodeExtent:Jn,viewport:ic,onViewportChange:sc,nodesDraggable:he}),(0,z.jsx)(wh,{onSelectionChange:O}),Il,(0,z.jsx)(hh,{proOptions:Yl,position:Xl}),(0,z.jsx)(ph,{rfId:eo,disableKeyboardA11y:Mr})]})})}var Ka=_a(qg);function Ga(e){let[t,n]=(0,P.useState)(e),o=(0,P.useCallback)(r=>n(i=>xa(r,i)),[]);return[t,n,o]}function Ua(e){let[t,n]=(0,P.useState)(e),o=(0,P.useCallback)(r=>n(i=>va(r,i)),[]);return[t,n,o]}var i0=xe.error014();function Kg({dimensions:e,lineWidth:t,variant:n,className:o}){return(0,z.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:fe(["react-flow__background-pattern",n,o])})}function Gg({radius:e,className:t}){return(0,z.jsx)("circle",{cx:e,cy:e,r:e,className:fe(["react-flow__background-pattern","dots",t])})}var Ge;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(Ge||(Ge={}));var Ug={[Ge.Dots]:1,[Ge.Lines]:1,[Ge.Cross]:6},Qg=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Qa({id:e,variant:t=Ge.Dots,gap:n=20,size:o,lineWidth:r=1,offset:i=0,color:s,bgColor:a,style:l,className:c,patternClassName:d}){let f=(0,P.useRef)(null),{transform:u,patternId:p}=ce(Qg,ue),h=o||Ug[t],w=t===Ge.Dots,b=t===Ge.Cross,y=Array.isArray(n)?n:[n,n],_=[y[0]*u[2]||1,y[1]*u[2]||1],g=h*u[2],x=Array.isArray(i)?i:[i,i],k=b?[g,g]:_,E=[x[0]*u[2]+k[0]/2,x[1]*u[2]+k[1]/2],M=`${p}${e||""}`;return(0,z.jsxs)("svg",{className:fe(["react-flow__background",c]),style:{...l,...Gn,"--xy-background-color-props":a,"--xy-background-pattern-color-props":s},ref:f,"data-testid":"rf__background",children:[(0,z.jsx)("pattern",{id:M,x:u[0]%_[0],y:u[1]%_[1],width:_[0],height:_[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${E[0]},-${E[1]})`,children:w?(0,z.jsx)(Gg,{radius:g/2,className:d}):(0,z.jsx)(Kg,{dimensions:k,lineWidth:r,variant:t,className:d})}),(0,z.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${M})`})]})}Qa.displayName="Background";var ja=(0,P.memo)(Qa);function jg(){return(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,z.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function Jg(){return(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,z.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function em(){return(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,z.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function tm(){return(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,z.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function nm(){return(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,z.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function Yn({children:e,className:t,...n}){return(0,z.jsx)("button",{type:"button",className:fe(["react-flow__controls-button",t]),...n,children:e})}var om=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Ja({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:s,onFitView:a,onInteractiveChange:l,className:c,children:d,position:f="bottom-left",orientation:u="vertical","aria-label":p}){let h=de(),{isInteractive:w,minZoomReached:b,maxZoomReached:y,ariaLabelConfig:_}=ce(om,ue),{zoomIn:g,zoomOut:x,fitView:k}=Jt(),E=()=>{g(),i?.()},M=()=>{x(),s?.()},T=()=>{k(r),a?.()},A=()=>{h.setState({nodesDraggable:!w,nodesConnectable:!w,elementsSelectable:!w}),l?.(!w)};return(0,z.jsxs)(Kn,{className:fe(["react-flow__controls",u==="horizontal"?"horizontal":"vertical",c]),position:f,style:e,"data-testid":"rf__controls","aria-label":p??_["controls.ariaLabel"],children:[t&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Yn,{onClick:E,className:"react-flow__controls-zoomin",title:_["controls.zoomIn.ariaLabel"],"aria-label":_["controls.zoomIn.ariaLabel"],disabled:y,children:(0,z.jsx)(jg,{})}),(0,z.jsx)(Yn,{onClick:M,className:"react-flow__controls-zoomout",title:_["controls.zoomOut.ariaLabel"],"aria-label":_["controls.zoomOut.ariaLabel"],disabled:b,children:(0,z.jsx)(Jg,{})})]}),n&&(0,z.jsx)(Yn,{className:"react-flow__controls-fitview",onClick:T,title:_["controls.fitView.ariaLabel"],"aria-label":_["controls.fitView.ariaLabel"],children:(0,z.jsx)(em,{})}),o&&(0,z.jsx)(Yn,{className:"react-flow__controls-interactive",onClick:A,title:_["controls.interactive.ariaLabel"],"aria-label":_["controls.interactive.ariaLabel"],children:w?(0,z.jsx)(nm,{}):(0,z.jsx)(tm,{})}),d]})}Ja.displayName="Controls";var el=(0,P.memo)(Ja);function rm({id:e,x:t,y:n,width:o,height:r,style:i,color:s,strokeColor:a,strokeWidth:l,className:c,borderRadius:d,shapeRendering:f,selected:u,onClick:p}){let{background:h,backgroundColor:w}=i||{},b=s||h||w;return(0,z.jsx)("rect",{className:fe(["react-flow__minimap-node",{selected:u},c]),x:t,y:n,rx:d,ry:d,width:o,height:r,style:{fill:b,stroke:a,strokeWidth:l},shapeRendering:f,onClick:p?y=>p(y,e):void 0})}var im=(0,P.memo)(rm),sm=e=>e.nodes.map(t=>t.id),yr=e=>e instanceof Function?e:()=>e;function am({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=im,onClick:s}){let a=ce(sm,ue),l=yr(t),c=yr(e),d=yr(n),f=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,z.jsx)(z.Fragment,{children:a.map(u=>(0,z.jsx)(cm,{id:u,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:d,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:s,shapeRendering:f},u))})}function lm({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:s,NodeComponent:a,onClick:l}){let{node:c,x:d,y:f,width:u,height:p}=ce(h=>{let w=h.nodeLookup.get(e);if(!w)return{node:void 0,x:0,y:0,width:0,height:0};let b=w.internals.userNode,{x:y,y:_}=w.internals.positionAbsolute,{width:g,height:x}=Se(b);return{node:b,x:y,y:_,width:g,height:x}},ue);return!c||c.hidden||!tr(c)?null:(0,z.jsx)(a,{x:d,y:f,width:u,height:p,style:c.style,selected:!!c.selected,className:o(c),color:t(c),borderRadius:r,strokeColor:n(c),strokeWidth:i,shapeRendering:s,onClick:l,id:c.id})}var cm=(0,P.memo)(lm),dm=(0,P.memo)(am),um=200,fm=150,pm=e=>!e.hidden,hm=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let o of e.nodeLookup.values())if(!o.hidden){n=!0;break}return{viewBB:t,boundingRect:n?jo(Nt(e.nodeLookup,{filter:pm}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},ha=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,gm=(e,t)=>ha(e.viewBB,t.viewBB)&&ha(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,mm="react-flow__minimap-desc";function tl({style:e,className:t,nodeStrokeColor:n,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:s,nodeComponent:a,bgColor:l,maskColor:c,maskStrokeColor:d,maskStrokeWidth:f,position:u="bottom-right",onClick:p,onNodeClick:h,pannable:w=!1,zoomable:b=!1,ariaLabel:y,inversePan:_,zoomStep:g=1,offsetScale:x=5}){let k=de(),E=(0,P.useRef)(null),{boundingRect:M,panZoom:T,viewBB:A,rfId:B,translateExtent:$,flowWidth:F,flowHeight:O,ariaLabelConfig:m}=ce(hm,gm),S=e?.width??um,C=e?.height??fm,I=M.width/S,D=M.height/C,H=Math.max(I,D),V=H*S,L=H*C,Y=x*H,ee=M.x-(V-M.width)/2-Y,K=M.y-(L-M.height)/2-Y,X=V+Y*2,j=L+Y*2,Q=`${mm}-${B}`,R=(0,P.useRef)(0),q=(0,P.useRef)();R.current=H,(0,P.useEffect)(()=>{let re=k.getState().panZoom;if(E.current&&re)return q.current=_s({domNode:E.current,panZoom:re,getTransform:()=>k.getState().transform,getViewScale:()=>R.current}),()=>{q.current?.destroy()}},[T]),(0,P.useEffect)(()=>{q.current?.update({translateExtent:$,width:F,height:O,inversePan:_,pannable:w,zoomStep:g,zoomable:b})},[w,b,_,g,$,F,O]);let oe=p?re=>{let[se,le]=q.current?.pointer(re)||[0,0];p(re,{x:se,y:le})}:void 0,ne=(0,P.useCallback)((re,se)=>{let le=k.getState().nodeLookup.get(se).internals.userNode;h?.(re,le)},[h]),G=h?ne:void 0,J=y??m["minimap.ariaLabel"];return(0,z.jsx)(Kn,{position:u,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-width-props":typeof f=="number"?f*H:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof s=="number"?s:void 0},className:fe(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,z.jsxs)("svg",{width:S,height:C,viewBox:`${ee} ${K} ${X} ${j}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":Q,ref:E,onClick:oe,children:[J&&(0,z.jsx)("title",{id:Q,children:J}),(0,z.jsx)(dm,{onClick:G,nodeColor:o,nodeStrokeColor:n,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:s,nodeComponent:a}),(0,z.jsx)("path",{className:"react-flow__minimap-mask",d:`M${ee-Y},${K-Y}h${X+Y*2}v${j+Y*2}h${-X-Y*2}z
        M${A.x},${A.y}h${A.width}v${A.height}h${-A.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}tl.displayName="MiniMap";var nl=(0,P.memo)(tl),ym=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,bm={[Ke.Line]:"right",[Ke.Handle]:"bottom-right"};function wm({nodeId:e,position:t,variant:n=Ke.Handle,className:o,style:r=void 0,children:i,color:s,minWidth:a=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:d=Number.MAX_VALUE,keepAspectRatio:f=!1,resizeDirection:u,autoScale:p=!0,shouldResize:h,onResizeStart:w,onResize:b,onResizeEnd:y}){let _=Ca(),g=typeof e=="string"?e:_,x=de(),k=(0,P.useRef)(null),E=n===Ke.Handle,M=ce((0,P.useCallback)(ym(E&&p),[E,p]),ue),T=(0,P.useRef)(null),A=t??bm[n];(0,P.useEffect)(()=>{if(!(!k.current||!g))return T.current||(T.current=Cs({domNode:k.current,nodeId:g,getStoreItems:()=>{let{nodeLookup:$,transform:F,snapGrid:O,snapToGrid:m,nodeOrigin:S,domNode:C}=x.getState();return{nodeLookup:$,transform:F,snapGrid:O,snapToGrid:m,nodeOrigin:S,paneDomNode:C}},onChange:($,F)=>{let{triggerNodeChanges:O,nodeLookup:m,parentLookup:S,nodeOrigin:C}=x.getState(),I=[],D={x:$.x,y:$.y},H=m.get(g);if(H&&H.expandParent&&H.parentId){let V=H.origin??C,L=$.width??H.measured.width??0,Y=$.height??H.measured.height??0,ee={id:H.id,parentId:H.parentId,rect:{width:L,height:Y,...nr({x:$.x??H.position.x,y:$.y??H.position.y},{width:L,height:Y},H.parentId,m,V)}},K=Vn([ee],m,S,C);I.push(...K),D.x=$.x?Math.max(V[0]*L,$.x):void 0,D.y=$.y?Math.max(V[1]*Y,$.y):void 0}if(D.x!==void 0&&D.y!==void 0){let V={id:g,type:"position",position:{...D}};I.push(V)}if($.width!==void 0&&$.height!==void 0){let L={id:g,type:"dimensions",resizing:!0,setAttributes:u?u==="horizontal"?"width":"height":!0,dimensions:{width:$.width,height:$.height}};I.push(L)}for(let V of F){let L={...V,type:"position"};I.push(L)}O(I)},onEnd:({width:$,height:F})=>{let O={id:g,type:"dimensions",resizing:!1,dimensions:{width:$,height:F}};x.getState().triggerNodeChanges([O])}})),T.current.update({controlPosition:A,boundaries:{minWidth:a,minHeight:l,maxWidth:c,maxHeight:d},keepAspectRatio:f,resizeDirection:u,onResizeStart:w,onResize:b,onResizeEnd:y,shouldResize:h}),()=>{T.current?.destroy()}},[A,a,l,c,d,f,w,b,y,h]);let B=A.split("-");return(0,z.jsx)("div",{className:fe(["react-flow__resize-control","nodrag",...B,n,o]),ref:k,style:{...r,scale:M,...s&&{[E?"backgroundColor":"borderColor"]:s}},children:i})}var s0=(0,P.memo)(wm);var ol=`/* this gets exported as style.css and can be used for the default theming */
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

.dify-palette-code .dify-palette-glyph {
  background: var(--dify-accent);
  font-size: 8px;
}

.dify-palette-http .dify-palette-glyph {
  background: var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff);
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

.dify-field textarea.dify-code-input {
  min-height: 200px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px;
  line-height: 1.55;
  tab-size: 2;
  white-space: pre;
  overflow: auto;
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
`;var il=["start","end","llm","template-transform","if-else","variable-assigner","code","http"],sl=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],al=["GET","POST","PUT","PATCH","DELETE","HEAD"],_m="0.2.0";function ll(){return{version:_m,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u7ED3\u675F"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}var v=require("react/jsx-runtime"),en="difyStudio",Sr="dify-studio",cl="application/dify-studio-node",Er={panel:"Dify Studio",brand:"Dify Studio",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.runRunning":"\u8FD0\u884C\u4E2D\u2026","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.end":"\u7ED3\u675F","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.endDesc":"\u8F93\u51FA\u6700\u7EC8\u7ED3\u679C","palette.hint":"\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4F1A\u628A\u4E0A\u6E38\u8F93\u51FA\u4F5C\u4E3A\u6700\u7EC8\u7ED3\u679C\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.done":"\u8FD0\u884C\u5B8C\u6210","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002"},Sm={panel:"Dify Studio",brand:"Dify Studio",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.runRunning":"Running\u2026","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.end":"End","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.endDesc":"Emit the final result","palette.hint":"Drag nodes onto the canvas and connect handles. Select a node to edit it on the right.","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The End node emits the upstream output as the final result.","inspector.delete":"Delete node","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.step":"Node","run.output":"Final output","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.done":"Run finished","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked."},Ue=class extends Error{constructor(n,o){super(n);no(this,"code");this.name="StudioApiError",this.code=o}};function Em(e){let t=`/dify-studio/${e}`;if(typeof document>"u")return t;try{let n=new URL(document.baseURI);return n.protocol!=="http:"&&n.protocol!=="https:"?t:(n.pathname.endsWith("/")||(n.pathname+="/"),n.search="",n.hash="",new URL(`dify-studio/${e}`,n).pathname)}catch{return t}}async function Qn(e,t={},n=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),n);try{let i;try{i=await fetch(Em(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:o.signal,credentials:"same-origin"})}catch(l){throw o.signal.aborted?new Ue("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Ue(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${l instanceof Error?l.message:String(l)}`,"CONNECTION")}let s;try{s=await i.json()}catch{throw new Ue(`HTTP ${i.status}`,"PARSE")}let a=s!==null&&typeof s=="object"?s:{};if(!i.ok||a.ok===!1){let l=a.error!==null&&typeof a.error=="object"?a.error:{},c=typeof l.message=="string"?l.message:`HTTP ${i.status}`,d=typeof l.code=="string"?l.code:void 0;throw new Ue(c,d)}if(!("value"in a))throw new Ue("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return a.value}finally{clearTimeout(r)}}var Nm={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},km={start:"START",end:"END",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP"};function Cm(e,t,n){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,r;return e==="start"?r={kind:e,title:n.start,input:n.input}:e==="llm"?r={kind:e,title:n.llm,systemPrompt:"",prompt:"{{input}}"}:e==="template-transform"?r={kind:e,title:n.template,template:"{{input}}"}:e==="if-else"?r={kind:e,title:n.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]}:e==="variable-assigner"?r={kind:e,title:n.assigner,assignments:[{name:"var1",value:"{{input}}"}]}:e==="code"?r={kind:e,title:n.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`}:e==="http"?r={kind:e,title:n.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4}:r={kind:e,title:n.end},{id:o,type:e,position:t,data:r}}function Mm(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end")return"\u2014";if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],i=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(i=>i.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();let t=e.provider&&e.model?`${e.provider} / ${e.model}`:"",n=e.prompt?.trim()||"{{input}}";return t?`${t}
${n}`:n}function _r(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"}}function Be({data:e,selected:t}){let n=e,o=Nm[n.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",r=km[n.kind]??"NODE",i=Mm(n);return(0,v.jsxs)("div",{className:`dify-node dify-node-${n.kind}${t?" is-selected":""}`,style:{"--node-accent":o},children:[n.kind!=="start"&&(0,v.jsx)(Ve,{type:"target",position:U.Left,id:"in",className:"dify-handle"}),(0,v.jsxs)("div",{className:"dify-node-head",children:[(0,v.jsx)("span",{className:"dify-node-badge",children:r}),(0,v.jsx)("span",{className:"dify-node-title",children:n.title})]}),(0,v.jsx)("div",{className:"dify-node-body",children:i}),n.kind==="if-else"&&(0,v.jsxs)("div",{className:"dify-branch-labels","aria-hidden":"true",children:[(0,v.jsx)("span",{className:"dify-branch-label is-true",children:"true"}),(0,v.jsx)("span",{className:"dify-branch-label is-false",children:"false"})]}),n.kind==="if-else"?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(Ve,{type:"source",position:U.Right,id:"true",className:"dify-handle dify-handle-true"}),(0,v.jsx)(Ve,{type:"source",position:U.Right,id:"false",className:"dify-handle dify-handle-false"})]}):n.kind!=="end"?(0,v.jsx)(Ve,{type:"source",position:U.Right,id:"out",className:"dify-handle"}):null]})}var dl={start:Be,llm:Be,end:Be,"template-transform":Be,"if-else":Be,"variable-assigner":Be,code:Be,http:Be};function Im(e){let[t,n]=(0,ie.useState)(0);return(0,ie.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>n(o=>o+1))},[e]),t}function ul({locale:e}){let t=Im(e),n=(0,ie.useCallback)(N=>{try{let W=e.bind(en)(N);if(typeof W=="string")return W}catch{}return N in Er?Er[N]:N},[e,t]),[o,r]=(0,ie.useState)(""),[i,s,a]=Ga([]),[l,c,d]=Ua([]),[f,u]=(0,ie.useState)(null),[p,h]=(0,ie.useState)(!1),[w,b]=(0,ie.useState)(null),[y,_]=(0,ie.useState)(!1),[g,x]=(0,ie.useState)(null),[k,E]=(0,ie.useState)(null),[M,T]=(0,ie.useState)(null),[A,B]=(0,ie.useState)(null),[$,F]=(0,ie.useState)(null),[O,m]=(0,ie.useState)(""),{fitView:S,screenToFlowPosition:C}=Jt(),I=(0,ie.useCallback)(N=>{r(N.app?.name||"\u65B0\u5DE5\u4F5C\u6D41");let W=(N.workflow?.graph?.nodes??[]).map(te=>({id:te.id,type:te.type,position:te.position,data:{...te.data}})),Z=(N.workflow?.graph?.edges??[]).map(te=>({id:te.id,source:te.source,target:te.target,sourceHandle:te.sourceHandle??"out",targetHandle:te.targetHandle??"in",..._r(te.sourceHandle)?{style:_r(te.sourceHandle)}:{}}));s(W),c(Z),u(null),F(null),B(null),window.setTimeout(()=>{try{S({padding:.25,duration:200})}catch{}},80)},[S,c,s]);(0,ie.useEffect)(()=>{let N=!0;return b("load"),m(n("status.loading")),Qn("bootstrap",{},6e4).then(W=>{N&&(I(W.workflow),x(W.savedAt),E(W.model),T(W.warning??null),_(!1),h(!0),m(""))}).catch(W=>{N&&(I(ll()),h(!0),B(W instanceof Error?W.message:String(W)),m(""))}).finally(()=>{N&&b(null)}),()=>{N=!1}},[]);let D=(0,ie.useCallback)(()=>_(!0),[]),H=(0,ie.useCallback)(N=>{a(N),N.some(W=>W?.type==="position"||W?.type==="add"||W?.type==="remove"||W?.type==="replace")&&D()},[D,a]),V=(0,ie.useCallback)(N=>{d(N),N.some(W=>W?.type==="add"||W?.type==="remove"||W?.type==="replace")&&D()},[D,d]),L=(0,ie.useCallback)(N=>{let W=_r(N.sourceHandle);c(Z=>wr({...N,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:N.sourceHandle??"out",targetHandle:N.targetHandle??"in",...W?{style:W}:{}},Z)),D()},[D,c]),Y=(0,ie.useCallback)(N=>{N.preventDefault();let W=N.dataTransfer.getData(cl);if(!il.includes(W))return;let Z=C({x:N.clientX,y:N.clientY}),te=Cm(W,{x:Z.x-100,y:Z.y-36},{start:n("palette.start"),llm:n("palette.llm"),end:n("palette.end"),template:n("palette.template"),ifElse:n("palette.ifElse"),assigner:n("palette.assigner"),code:n("palette.code"),http:n("palette.http"),input:n("run.defaultInput")});s(ae=>[...ae,te]),u(te.id),D()},[D,C,s,n]),ee=(0,ie.useCallback)(N=>{N.preventDefault(),N.dataTransfer.dropEffect="move"},[]),K=(0,ie.useMemo)(()=>f===null?null:i.find(N=>N.id===f)??null,[i,f]),X=K?K.data:null,j=(0,ie.useCallback)(N=>{f!==null&&(s(W=>W.map(Z=>Z.id===f?{...Z,data:{...Z.data,...N}}:Z)),D())},[D,f,s]),Q=(0,ie.useCallback)(N=>{f!==null&&(s(W=>W.map(Z=>{if(Z.id!==f)return Z;let te=Z.data;return{...Z,data:{...Z.data,conditions:N([...te.conditions??[]])}}})),D())},[D,f,s]),R=(0,ie.useCallback)(N=>{f!==null&&(s(W=>W.map(Z=>{if(Z.id!==f)return Z;let te=Z.data;return{...Z,data:{...Z.data,assignments:N([...te.assignments??[]])}}})),D())},[D,f,s]),q=(0,ie.useCallback)(N=>{f!==null&&(s(W=>W.map(Z=>{if(Z.id!==f)return Z;let te=Z.data;return{...Z,data:{...Z.data,headers:N([...te.headers??[]])}}})),D())},[D,f,s]),oe=(0,ie.useCallback)(()=>{f!==null&&(s(N=>N.filter(W=>W.id!==f)),c(N=>N.filter(W=>W.source!==f&&W.target!==f)),u(null),D())},[D,f,c,s]),ne=(0,ie.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:i.map(N=>({id:String(N.id),type:N.data.kind,position:{x:N.position?.x??0,y:N.position?.y??0},data:{...N.data}})),edges:l.map(N=>({id:String(N.id),source:String(N.source),target:String(N.target),sourceHandle:typeof N.sourceHandle=="string"?N.sourceHandle:null,targetHandle:typeof N.targetHandle=="string"?N.targetHandle:null}))}}}),[l,o,i]),G=(0,ie.useCallback)(N=>N instanceof Ue?N.code?`${N.message}\uFF08${N.code}\uFF09`:N.message:N instanceof Error?N.message:String(N),[]),J=(0,ie.useCallback)(async()=>{if(w===null){b("save"),B(null);try{let N=await Qn("save",{workflow:ne()},6e4);x(N.savedAt),_(!1),m(n("status.saved"))}catch(N){B(G(N))}finally{b(null)}}},[w,G,n,ne]),re=(0,ie.useCallback)(async()=>{if(w===null&&!(y&&!window.confirm(n("run.confirmReload")))){b("load"),B(null),m(n("status.loading"));try{let N=await Qn("bootstrap",{},6e4);I(N.workflow),x(N.savedAt),E(N.model),T(N.warning??null),_(!1),m("")}catch(N){B(G(N)),m("")}finally{b(null)}}},[I,w,y,G,n]),se=(0,ie.useCallback)(async()=>{if(w===null){b("run"),B(null),F(null),m(n("status.running"));try{let N=ne(),W=N.workflow.graph.nodes.find(te=>te.type==="start"),Z=await Qn("run",{workflow:N,input:W?.data.input??""},6e5);F(Z),m(n("status.done"))}catch(N){B(G(N)),m("")}finally{b(null)}}},[w,G,n,ne]),le=g?`${n("toolbar.saved")} ${(()=>{try{return new Date(g).toLocaleTimeString()}catch{return""}})()}`:"",he=[{key:"basic",title:n("palette.section.basic"),items:[{kind:"start",label:n("palette.start"),desc:n("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:n("palette.end"),desc:n("palette.endDesc"),glyph:"\u25A0"}]},{key:"model",title:n("palette.section.model"),items:[{kind:"llm",label:n("palette.llm"),desc:n("palette.llmDesc"),glyph:"AI"}]},{key:"logic",title:n("palette.section.logic"),items:[{kind:"template-transform",label:n("palette.template"),desc:n("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:n("palette.ifElse"),desc:n("palette.ifElseDesc"),glyph:"IF"},{kind:"variable-assigner",label:n("palette.assigner"),desc:n("palette.assignerDesc"),glyph:"VAR"}]},{key:"code",title:n("palette.section.code"),items:[{kind:"code",label:n("palette.code"),desc:n("palette.codeDesc"),glyph:"</>"},{kind:"http",label:n("palette.http"),desc:n("palette.httpDesc"),glyph:"HTTP"}]}];return(0,v.jsxs)("div",{className:"dify-studio",children:[(0,v.jsxs)("header",{className:"dify-toolbar",children:[(0,v.jsxs)("div",{className:"dify-brand",children:[(0,v.jsx)("span",{className:"dify-brand-mark","aria-hidden":"true",children:"D"}),(0,v.jsx)("span",{children:n("brand")}),(0,v.jsx)("span",{className:"dify-brand-sub",children:n("brandSub")})]}),(0,v.jsx)("input",{className:"dify-name",value:o,onChange:N=>{r(N.target.value),D()},placeholder:n("toolbar.untitled"),"aria-label":n("toolbar.untitled"),spellCheck:!1}),(0,v.jsx)("span",{className:"dify-toolbar-spacer"}),(0,v.jsx)("span",{className:"dify-status",title:le||void 0,children:w==="load"?n("toolbar.loading"):y?n("toolbar.dirty"):le||n("toolbar.default")}),(0,v.jsx)("button",{className:"dify-btn",type:"button",onClick:re,disabled:w!==null,children:n("toolbar.reload")}),(0,v.jsx)("button",{className:"dify-btn",type:"button",onClick:J,disabled:w!==null||!p,children:n("toolbar.save")}),(0,v.jsx)("button",{className:"dify-btn is-primary",type:"button",onClick:se,disabled:w!==null||!p,children:n(w==="run"?"toolbar.runRunning":"toolbar.run")})]}),M&&(0,v.jsx)("div",{className:"dify-banner is-warning",role:"status",children:M}),(0,v.jsxs)("div",{className:"dify-main",children:[(0,v.jsxs)("aside",{className:"dify-palette","aria-label":n("palette.title"),children:[(0,v.jsx)("div",{className:"dify-section-title",children:n("palette.title")}),he.map(N=>(0,v.jsxs)(ie.default.Fragment,{children:[(0,v.jsx)("div",{className:"dify-section-title dify-palette-section-title",children:N.title}),N.items.map(W=>(0,v.jsxs)("div",{className:`dify-palette-item dify-palette-${W.kind}`,draggable:!0,onDragStart:Z=>{Z.dataTransfer.setData(cl,W.kind),Z.dataTransfer.effectAllowed="move"},title:W.desc,children:[(0,v.jsx)("span",{className:"dify-palette-glyph","aria-hidden":"true",children:W.glyph}),(0,v.jsxs)("span",{className:"dify-palette-text",children:[(0,v.jsx)("strong",{children:W.label}),(0,v.jsx)("small",{children:W.desc})]})]},W.kind))]},N.key)),(0,v.jsx)("p",{className:"dify-palette-hint",children:n("palette.hint")})]}),(0,v.jsx)("div",{className:"dify-canvas",onDragOver:ee,onDrop:Y,"data-testid":"dify-studio-canvas",children:(0,v.jsxs)(Ka,{nodes:i,edges:l,nodeTypes:dl,onNodesChange:H,onEdgesChange:V,onConnect:L,onNodeClick:(N,W)=>u(W.id),onPaneClick:()=>u(null),onNodesDelete:N=>{f&&N.some(W=>W.id===f)&&u(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.3,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,v.jsx)(ja,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,v.jsx)(el,{showInteractive:!1}),(0,v.jsx)(nl,{pannable:!0,zoomable:!0,nodeColor:"var(--dsw-alias-button-info-fill)",maskColor:"rgba(0,0,0,0.08)"})]})}),(0,v.jsxs)("aside",{className:"dify-inspector","aria-label":n("inspector.title"),children:[(0,v.jsx)("div",{className:"dify-section-title",children:n("inspector.title")}),K&&X?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("div",{className:"dify-inspector-head",children:[(0,v.jsx)("span",{className:`dify-kind-pill dify-kind-${X.kind}`,children:X.kind.toUpperCase()}),(0,v.jsx)("button",{className:"dify-link-danger",type:"button",onClick:oe,children:n("inspector.delete")})]}),(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.titleField")}),(0,v.jsx)("input",{value:X.title,onChange:N=>j({title:N.target.value}),maxLength:200})]}),(0,v.jsxs)("div",{className:"dify-node-id",children:[n("inspector.nodeId"),": ",(0,v.jsx)("code",{children:K.id})]}),X.kind==="start"&&(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.input")}),(0,v.jsx)("textarea",{value:X.input??"",onChange:N=>j({input:N.target.value}),rows:5,placeholder:n("run.defaultInput")})]}),X.kind==="llm"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.systemPrompt")}),(0,v.jsx)("textarea",{value:X.systemPrompt??"",onChange:N=>j({systemPrompt:N.target.value}),rows:4,placeholder:"You are a helpful assistant."})]}),(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.prompt")}),(0,v.jsx)("textarea",{value:X.prompt??"",onChange:N=>j({prompt:N.target.value}),rows:7,placeholder:"{{input}}"}),(0,v.jsx)("small",{children:n("inspector.promptHint")})]}),(0,v.jsxs)("div",{className:"dify-model-note",children:[(0,v.jsx)("span",{children:n("inspector.model")}),(0,v.jsx)("strong",{children:X.provider&&X.model?`${X.provider} / ${X.model}`:k?`${k.provider} / ${k.model}${k.reasoningEffort?` \xB7 ${k.reasoningEffort}`:""}`:n("inspector.modelNone")}),!X.provider&&k&&(0,v.jsx)("small",{children:n("inspector.modelDefault")})]}),(0,v.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),X.kind==="template-transform"&&(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.template")}),(0,v.jsx)("textarea",{value:X.template??"",onChange:N=>j({template:N.target.value}),rows:8,placeholder:"{{input}}"}),(0,v.jsx)("small",{children:n("inspector.templateHint")})]}),X.kind==="if-else"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.ifElseHint")}),(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.logic")}),(0,v.jsxs)("select",{value:X.logic??"and",onChange:N=>j({logic:N.target.value==="or"?"or":"and"}),children:[(0,v.jsx)("option",{value:"and",children:n("inspector.logicAnd")}),(0,v.jsx)("option",{value:"or",children:n("inspector.logicOr")})]})]}),(X.conditions??[]).map((N,W)=>(0,v.jsxs)("div",{className:"dify-condition",children:[(0,v.jsxs)("div",{className:"dify-condition-head",children:[(0,v.jsxs)("span",{children:[n("inspector.condition")," ",W+1]}),(0,v.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>Q(Z=>Z.filter((te,ae)=>ae!==W)),children:n("inspector.remove")})]}),(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.conditionLeft")}),(0,v.jsx)("input",{value:N.left,onChange:Z=>Q(te=>te.map((ae,pe)=>pe===W?{...ae,left:Z.target.value}:ae)),placeholder:"{{input}}"})]}),(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.conditionOperator")}),(0,v.jsx)("select",{value:N.operator,onChange:Z=>Q(te=>te.map((ae,pe)=>pe===W?{...ae,operator:Z.target.value}:ae)),children:sl.map(Z=>(0,v.jsx)("option",{value:Z,children:n(`operator.${Z}`)},Z))})]}),N.operator!=="isEmpty"&&N.operator!=="isNotEmpty"&&(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.conditionRight")}),(0,v.jsx)("input",{value:N.right,onChange:Z=>Q(te=>te.map((ae,pe)=>pe===W?{...ae,right:Z.target.value}:ae)),placeholder:"value"})]})]},W)),(0,v.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>Q(N=>[...N,{left:"{{input}}",operator:"contains",right:""}]),children:n("inspector.addCondition")}),(0,v.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),X.kind==="variable-assigner"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.assignerHint")}),(X.assignments??[]).map((N,W)=>(0,v.jsxs)("div",{className:"dify-condition",children:[(0,v.jsxs)("div",{className:"dify-condition-head",children:[(0,v.jsxs)("span",{children:[n("inspector.assignments")," ",W+1]}),(0,v.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>R(Z=>Z.filter((te,ae)=>ae!==W)),children:n("inspector.remove")})]}),(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.assignmentName")}),(0,v.jsx)("input",{value:N.name,onChange:Z=>R(te=>te.map((ae,pe)=>pe===W?{...ae,name:Z.target.value}:ae)),spellCheck:!1})]}),(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.assignmentValue")}),(0,v.jsx)("input",{value:N.value,onChange:Z=>R(te=>te.map((ae,pe)=>pe===W?{...ae,value:Z.target.value}:ae)),placeholder:"{{input}}"})]})]},W)),(0,v.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>R(N=>[...N,{name:`var${N.length+1}`,value:"{{input}}"}]),children:n("inspector.addAssignment")}),(0,v.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),X.kind==="code"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.language")}),(0,v.jsxs)("select",{value:X.language??"python",onChange:N=>j({language:N.target.value==="javascript"?"javascript":"python"}),children:[(0,v.jsx)("option",{value:"python",children:"Python"}),(0,v.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.code")}),(0,v.jsx)("textarea",{className:"dify-code-input",value:X.code??"",onChange:N=>j({code:N.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,v.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.codeHint")})]}),X.kind==="http"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.method")}),(0,v.jsx)("select",{value:X.method??"GET",onChange:N=>j({method:N.target.value}),children:al.map(N=>(0,v.jsx)("option",{value:N,children:N},N))})]}),(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.url")}),(0,v.jsx)("input",{value:X.url??"",onChange:N=>j({url:N.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(X.headers??[]).map((N,W)=>(0,v.jsxs)("div",{className:"dify-condition",children:[(0,v.jsxs)("div",{className:"dify-condition-head",children:[(0,v.jsxs)("span",{children:[n("inspector.headers")," ",W+1]}),(0,v.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>q(Z=>Z.filter((te,ae)=>ae!==W)),children:n("inspector.remove")})]}),(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.headerName")}),(0,v.jsx)("input",{value:N.name,onChange:Z=>q(te=>te.map((ae,pe)=>pe===W?{...ae,name:Z.target.value}:ae)),placeholder:"Authorization",spellCheck:!1})]}),(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.headerValue")}),(0,v.jsx)("input",{value:N.value,onChange:Z=>q(te=>te.map((ae,pe)=>pe===W?{...ae,value:Z.target.value}:ae)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},W)),(0,v.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>q(N=>[...N,{name:"",value:""}]),children:n("inspector.addHeader")}),(X.method??"GET")!=="GET"&&(X.method??"GET")!=="HEAD"&&(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.body")}),(0,v.jsx)("textarea",{value:X.body??"",onChange:N=>j({body:N.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,v.jsxs)("label",{className:"dify-field",children:[(0,v.jsx)("span",{children:n("inspector.timeout")}),(0,v.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:X.timeoutMs??3e4,onChange:N=>j({timeoutMs:Number(N.target.value)||void 0})})]}),(0,v.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.httpHint")})]}),X.kind==="end"&&(0,v.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.endHint")})]}):(0,v.jsx)("p",{className:"dify-inspector-empty",children:n("inspector.empty")})]})]}),(0,v.jsxs)("footer",{className:"dify-run",children:[(0,v.jsxs)("div",{className:"dify-run-head",children:[(0,v.jsx)("span",{children:n("run.title")}),(0,v.jsxs)("span",{className:"dify-run-head-actions",children:[O&&(0,v.jsx)("span",{className:"dify-run-status",children:O}),$&&(0,v.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{F(null),m("")},children:n("run.clear")})]})]}),(0,v.jsxs)("div",{className:"dify-run-scroll",children:[A&&(0,v.jsx)("div",{className:"dify-banner is-error",role:"alert",children:A}),$?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("div",{className:"dify-run-output-label",children:n("run.output")}),(0,v.jsx)("div",{className:"dify-run-output",children:$.output||n("run.empty")}),(0,v.jsx)("div",{className:"dify-steps",children:$.steps.map((N,W)=>(0,v.jsxs)("details",{className:"dify-step",children:[(0,v.jsxs)("summary",{children:[(0,v.jsx)("span",{className:`dify-step-dot dify-step-${N.nodeType}`}),(0,v.jsx)("span",{children:N.title}),(0,v.jsxs)("span",{className:"dify-step-meta",children:[N.branch&&(0,v.jsx)("span",{className:`dify-branch-chip is-${N.branch}`,children:N.branch==="true"?n("run.branchTrue"):n("run.branchFalse")}),N.provider&&N.model?`${N.provider}/${N.model} \xB7 `:"",N.ms," ms"]})]}),(0,v.jsxs)("div",{className:"dify-step-body",children:[(0,v.jsxs)("div",{children:[(0,v.jsx)("span",{children:"input"}),(0,v.jsx)("pre",{children:N.input||"\u2014"})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("span",{children:"output"}),(0,v.jsx)("pre",{children:N.output||"\u2014"})]}),N.fields&&Object.keys(N.fields).length>0&&(0,v.jsxs)("div",{children:[(0,v.jsx)("span",{children:"fields"}),(0,v.jsx)("pre",{children:Object.entries(N.fields).map(([Z,te])=>`${Z}=${te}`).join(`
`)})]})]})]},`${N.nodeId}-${W}`))}),$.variables&&Object.keys($.variables).length>0&&(0,v.jsxs)("div",{className:"dify-usage",children:[n("run.variables"),": ",Object.entries($.variables).map(([N,W])=>`${N}=${W}`).join(" \xB7 ")]}),$.usage&&(0,v.jsxs)("div",{className:"dify-usage",children:["tokens: ",$.usage.inputTokens??0," in / ",$.usage.outputTokens??0," out"]})]}):(0,v.jsx)("div",{className:"dify-run-empty",children:A?"":O||n("run.hint")})]})]})]})}function fl(){return(0,v.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,v.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,v.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,v.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,v.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Dm=["slots","locale"];function Am(e){let t=e.locale;e.effect(()=>t.register(en,{zh:Er,en:Sm}),"dify-studio: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-dify-studio",r.textContent=`${ol}
${rl}`,document.head.appendChild(r),()=>{r.remove()}},"dify-studio: styles");let n=t.bind(en),o=()=>(0,v.jsx)(vr,{children:(0,v.jsx)(ul,{locale:t})});e.slots.inject("main",()=>e.slots.register({name:"main",key:Sr,locale:en},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Sr,order:20,locale:en,label:()=>n("panel")},fl))}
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
