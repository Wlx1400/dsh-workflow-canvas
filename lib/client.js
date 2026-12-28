var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-dify-studio", factory: (require) => {
"use strict";var pc=Object.create;var Dt=Object.defineProperty;var hc=Object.getOwnPropertyDescriptor;var gc=Object.getOwnPropertyNames;var mc=Object.getPrototypeOf,yc=Object.prototype.hasOwnProperty;var wc=(e,t,n)=>t in e?Dt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var en=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),xc=(e,t)=>{for(var n in t)Dt(e,n,{get:t[n],enumerable:!0})},Dr=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of gc(t))!yc.call(e,r)&&r!==n&&Dt(e,r,{get:()=>t[r],enumerable:!(o=hc(t,r))||o.enumerable});return e};var zr=(e,t,n)=>(n=e!=null?pc(mc(e)):{},Dr(t||!e||!e.__esModule?Dt(n,"default",{value:e,enumerable:!0}):n,e)),bc=e=>Dr(Dt({},"__esModule",{value:!0}),e);var to=(e,t,n)=>wc(e,typeof t!="symbol"?t+"":t,n);var Ms=en(Cs=>{"use strict";var Mt=require("react");function Op(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Hp=typeof Object.is=="function"?Object.is:Op,Lp=Mt.useState,Bp=Mt.useEffect,Vp=Mt.useLayoutEffect,Fp=Mt.useDebugValue;function Xp(e,t){var n=t(),o=Lp({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return Vp(function(){r.value=n,r.getSnapshot=t,pr(r)&&i({inst:r})},[e,n,t]),Bp(function(){return pr(r)&&i({inst:r}),e(function(){pr(r)&&i({inst:r})})},[e]),Fp(n),n}function pr(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Hp(e,n)}catch{return!0}}function Yp(e,t){return t()}var Wp=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Yp:Xp;Cs.useSyncExternalStore=Mt.useSyncExternalStore!==void 0?Mt.useSyncExternalStore:Wp});var Ps=en((zy,Is)=>{"use strict";Is.exports=Ms()});var zs=en(Ds=>{"use strict";var Fn=require("react"),Zp=Ps();function qp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Kp=typeof Object.is=="function"?Object.is:qp,Up=Zp.useSyncExternalStore,Gp=Fn.useRef,Qp=Fn.useEffect,Jp=Fn.useMemo,jp=Fn.useDebugValue;Ds.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=Gp(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=Jp(function(){function l(p){if(!c){if(c=!0,u=p,p=o(p),r!==void 0&&s.hasValue){var h=s.value;if(r(h,p))return f=h}return f=p}if(h=f,Kp(u,p))return h;var x=o(p);return r!==void 0&&r(h,x)?(u=p,h):(u=p,f=x)}var c=!1,u,f,d=n===void 0?null:n;return[function(){return l(t())},d===null?void 0:function(){return l(d())}]},[t,n,o,r]);var a=Up(e,i[0],i[1]);return Qp(function(){s.hasValue=!0,s.value=a},[a]),jp(a),a}});var $s=en(($y,As)=>{"use strict";As.exports=zs()});var Cm={};xc(Cm,{PANEL_ID:()=>vr,StudioIcon:()=>cl,StudioNodeView:()=>Qn,StudioPage:()=>ll,apply:()=>Nm,inject:()=>km,nodeTypes:()=>al});module.exports=bc(Cm);var oe=require("react");var z=require("react/jsx-runtime"),D=require("react");function ce(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,o;n<e.length;n++)(o=ce(e[n]))!==""&&(t+=(t&&" ")+o);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var vc={value:()=>{}};function Ge(){for(var e=0,t=arguments.length,n={},o;e<t;++e){if(!(o=arguments[e]+"")||o in n||/[\s.]/.test(o))throw new Error("illegal type: "+o);n[o]=[]}return new tn(n)}function tn(e){this._=e}function _c(e,t){return e.trim().split(/^|\s+/).map(function(n){var o="",r=n.indexOf(".");if(r>=0&&(o=n.slice(r+1),n=n.slice(0,r)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:o}})}tn.prototype=Ge.prototype={constructor:tn,on:function(e,t){var n=this._,o=_c(e+"",n),r,i=-1,s=o.length;if(arguments.length<2){for(;++i<s;)if((r=(e=o[i]).type)&&(r=Sc(n[r],e.name)))return r;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<s;)if(r=(e=o[i]).type)n[r]=Ar(n[r],e.name,t);else if(t==null)for(r in n)n[r]=Ar(n[r],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new tn(e)},call:function(e,t){if((r=arguments.length-2)>0)for(var n=new Array(r),o=0,r,i;o<r;++o)n[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(t,n)}};function Sc(e,t){for(var n=0,o=e.length,r;n<o;++n)if((r=e[n]).name===t)return r.value}function Ar(e,t,n){for(var o=0,r=e.length;o<r;++o)if(e[o].name===t){e[o]=vc,e=e.slice(0,o).concat(e.slice(o+1));break}return n!=null&&e.push({name:t,value:n}),e}var no="http://www.w3.org/1999/xhtml",$r={svg:"http://www.w3.org/2000/svg",xhtml:no,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function zt(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),$r.hasOwnProperty(t)?{space:$r[t],local:e}:e}function Ec(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===no&&t.documentElement.namespaceURI===no?t.createElement(e):t.createElementNS(n,e)}}function kc(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Tr(e){var t=zt(e);return(t.local?kc:Ec)(t)}function Nc(){}function on(e){return e==null?Nc:function(){return this.querySelector(e)}}function Cc(e){typeof e!="function"&&(e=on(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=new Array(s),l,c,u=0;u<s;++u)(l=i[u])&&(c=e.call(l,l.__data__,u,i))&&("__data__"in l&&(c.__data__=l.__data__),a[u]=c);return new he(o,this._parents)}function Mc(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Ic(){return[]}function ro(e){return e==null?Ic:function(){return this.querySelectorAll(e)}}function Pc(e){return function(){return Mc(e.apply(this,arguments))}}function Dc(e){typeof e=="function"?e=Pc(e):e=ro(e);for(var t=this._groups,n=t.length,o=[],r=[],i=0;i<n;++i)for(var s=t[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&(o.push(e.call(l,l.__data__,c,s)),r.push(l));return new he(o,r)}function io(e){return function(){return this.matches(e)}}function Rr(e){return function(t){return t.matches(e)}}var zc=Array.prototype.find;function Ac(e){return function(){return zc.call(this.children,e)}}function $c(){return this.firstElementChild}function Tc(e){return this.select(e==null?$c:Ac(typeof e=="function"?e:Rr(e)))}var Rc=Array.prototype.filter;function Oc(){return Array.from(this.children)}function Hc(e){return function(){return Rc.call(this.children,e)}}function Lc(e){return this.selectAll(e==null?Oc:Hc(typeof e=="function"?e:Rr(e)))}function Bc(e){typeof e!="function"&&(e=io(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new he(o,this._parents)}function Or(e){return new Array(e.length)}function Vc(){return new he(this._enter||this._groups.map(Or),this._parents)}function nn(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}nn.prototype={constructor:nn,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Fc(e){return function(){return e}}function Xc(e,t,n,o,r,i){for(var s=0,a,l=t.length,c=i.length;s<c;++s)(a=t[s])?(a.__data__=i[s],o[s]=a):n[s]=new nn(e,i[s]);for(;s<l;++s)(a=t[s])&&(r[s]=a)}function Yc(e,t,n,o,r,i,s){var a,l,c=new Map,u=t.length,f=i.length,d=new Array(u),p;for(a=0;a<u;++a)(l=t[a])&&(d[a]=p=s.call(l,l.__data__,a,t)+"",c.has(p)?r[a]=l:c.set(p,l));for(a=0;a<f;++a)p=s.call(e,i[a],a,i)+"",(l=c.get(p))?(o[a]=l,l.__data__=i[a],c.delete(p)):n[a]=new nn(e,i[a]);for(a=0;a<u;++a)(l=t[a])&&c.get(d[a])===l&&(r[a]=l)}function Wc(e){return e.__data__}function Zc(e,t){if(!arguments.length)return Array.from(this,Wc);var n=t?Yc:Xc,o=this._parents,r=this._groups;typeof e!="function"&&(e=Fc(e));for(var i=r.length,s=new Array(i),a=new Array(i),l=new Array(i),c=0;c<i;++c){var u=o[c],f=r[c],d=f.length,p=qc(e.call(u,u&&u.__data__,c,o)),h=p.length,x=a[c]=new Array(h),w=s[c]=new Array(h),y=l[c]=new Array(d);n(u,f,x,w,y,p,t);for(var v=0,g=0,b,E;v<h;++v)if(b=x[v]){for(v>=g&&(g=v+1);!(E=w[g])&&++g<h;);b._next=E||null}}return s=new he(s,o),s._enter=a,s._exit=l,s}function qc(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Kc(){return new he(this._exit||this._groups.map(Or),this._parents)}function Uc(e,t,n){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),t!=null&&(r=t(r),r&&(r=r.selection())),n==null?i.remove():n(i),o&&r?o.merge(r).order():r}function Gc(e){for(var t=e.selection?e.selection():e,n=this._groups,o=t._groups,r=n.length,i=o.length,s=Math.min(r,i),a=new Array(r),l=0;l<s;++l)for(var c=n[l],u=o[l],f=c.length,d=a[l]=new Array(f),p,h=0;h<f;++h)(p=c[h]||u[h])&&(d[h]=p);for(;l<r;++l)a[l]=n[l];return new he(a,this._parents)}function Qc(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var o=e[t],r=o.length-1,i=o[r],s;--r>=0;)(s=o[r])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function Jc(e){e||(e=jc);function t(f,d){return f&&d?e(f.__data__,d.__data__):!f-!d}for(var n=this._groups,o=n.length,r=new Array(o),i=0;i<o;++i){for(var s=n[i],a=s.length,l=r[i]=new Array(a),c,u=0;u<a;++u)(c=s[u])&&(l[u]=c);l.sort(t)}return new he(r,this._parents).order()}function jc(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function eu(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function tu(){return Array.from(this)}function nu(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length;r<i;++r){var s=o[r];if(s)return s}return null}function ou(){let e=0;for(let t of this)++e;return e}function ru(){return!this.node()}function iu(e){for(var t=this._groups,n=0,o=t.length;n<o;++n)for(var r=t[n],i=0,s=r.length,a;i<s;++i)(a=r[i])&&e.call(a,a.__data__,i,r);return this}function su(e){return function(){this.removeAttribute(e)}}function au(e){return function(){this.removeAttributeNS(e.space,e.local)}}function lu(e,t){return function(){this.setAttribute(e,t)}}function cu(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function uu(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function du(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function fu(e,t){var n=zt(e);if(arguments.length<2){var o=this.node();return n.local?o.getAttributeNS(n.space,n.local):o.getAttribute(n)}return this.each((t==null?n.local?au:su:typeof t=="function"?n.local?du:uu:n.local?cu:lu)(n,t))}function Hr(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function pu(e){return function(){this.style.removeProperty(e)}}function hu(e,t,n){return function(){this.style.setProperty(e,t,n)}}function gu(e,t,n){return function(){var o=t.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,n)}}function mu(e,t,n){return arguments.length>1?this.each((t==null?pu:typeof t=="function"?gu:hu)(e,t,n??"")):Qe(this.node(),e)}function Qe(e,t){return e.style.getPropertyValue(t)||Hr(e).getComputedStyle(e,null).getPropertyValue(t)}function yu(e){return function(){delete this[e]}}function wu(e,t){return function(){this[e]=t}}function xu(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function bu(e,t){return arguments.length>1?this.each((t==null?yu:typeof t=="function"?xu:wu)(e,t)):this.node()[e]}function Lr(e){return e.trim().split(/^|\s+/)}function so(e){return e.classList||new Br(e)}function Br(e){this._node=e,this._names=Lr(e.getAttribute("class")||"")}Br.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Vr(e,t){for(var n=so(e),o=-1,r=t.length;++o<r;)n.add(t[o])}function Fr(e,t){for(var n=so(e),o=-1,r=t.length;++o<r;)n.remove(t[o])}function vu(e){return function(){Vr(this,e)}}function _u(e){return function(){Fr(this,e)}}function Su(e,t){return function(){(t.apply(this,arguments)?Vr:Fr)(this,e)}}function Eu(e,t){var n=Lr(e+"");if(arguments.length<2){for(var o=so(this.node()),r=-1,i=n.length;++r<i;)if(!o.contains(n[r]))return!1;return!0}return this.each((typeof t=="function"?Su:t?vu:_u)(n,t))}function ku(){this.textContent=""}function Nu(e){return function(){this.textContent=e}}function Cu(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function Mu(e){return arguments.length?this.each(e==null?ku:(typeof e=="function"?Cu:Nu)(e)):this.node().textContent}function Iu(){this.innerHTML=""}function Pu(e){return function(){this.innerHTML=e}}function Du(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function zu(e){return arguments.length?this.each(e==null?Iu:(typeof e=="function"?Du:Pu)(e)):this.node().innerHTML}function Au(){this.nextSibling&&this.parentNode.appendChild(this)}function $u(){return this.each(Au)}function Tu(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Ru(){return this.each(Tu)}function Ou(e){var t=typeof e=="function"?e:Tr(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Hu(){return null}function Lu(e,t){var n=typeof e=="function"?e:Tr(e),o=t==null?Hu:typeof t=="function"?t:on(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),o.apply(this,arguments)||null)})}function Bu(){var e=this.parentNode;e&&e.removeChild(this)}function Vu(){return this.each(Bu)}function Fu(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Xu(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Yu(e){return this.select(e?Xu:Fu)}function Wu(e){return arguments.length?this.property("__data__",e):this.node().__data__}function Zu(e){return function(t){e.call(this,t,this.__data__)}}function qu(e){return e.trim().split(/^|\s+/).map(function(t){var n="",o=t.indexOf(".");return o>=0&&(n=t.slice(o+1),t=t.slice(0,o)),{type:t,name:n}})}function Ku(e){return function(){var t=this.__on;if(t){for(var n=0,o=-1,r=t.length,i;n<r;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++o]=i;++o?t.length=o:delete this.__on}}}function Uu(e,t,n){return function(){var o=this.__on,r,i=Zu(t);if(o){for(var s=0,a=o.length;s<a;++s)if((r=o[s]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=n),r.value=t;return}}this.addEventListener(e.type,i,n),r={type:e.type,name:e.name,value:t,listener:i,options:n},o?o.push(r):this.__on=[r]}}function Gu(e,t,n){var o=qu(e+""),r,i=o.length,s;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,c=a.length,u;l<c;++l)for(r=0,u=a[l];r<i;++r)if((s=o[r]).type===u.type&&s.name===u.name)return u.value}return}for(a=t?Uu:Ku,r=0;r<i;++r)this.each(a(o[r],t,n));return this}function Xr(e,t,n){var o=Hr(e),r=o.CustomEvent;typeof r=="function"?r=new r(t,n):(r=o.document.createEvent("Event"),n?(r.initEvent(t,n.bubbles,n.cancelable),r.detail=n.detail):r.initEvent(t,!1,!1)),e.dispatchEvent(r)}function Qu(e,t){return function(){return Xr(this,e,t)}}function Ju(e,t){return function(){return Xr(this,e,t.apply(this,arguments))}}function ju(e,t){return this.each((typeof t=="function"?Ju:Qu)(e,t))}function*ed(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length,s;r<i;++r)(s=o[r])&&(yield s)}var Yr=[null];function he(e,t){this._groups=e,this._parents=t}function Je(){return new he([[document.documentElement]],Yr)}function td(){return this}he.prototype=Je.prototype={constructor:he,select:Cc,selectAll:Dc,selectChild:Tc,selectChildren:Lc,filter:Bc,data:Zc,enter:Vc,exit:Kc,join:Uc,merge:Gc,selection:td,order:Qc,sort:Jc,call:eu,nodes:tu,node:nu,size:ou,empty:ru,each:iu,attr:fu,style:mu,property:bu,classed:Eu,text:Mu,html:zu,raise:$u,lower:Ru,append:Ou,insert:Lu,remove:Vu,clone:Yu,datum:Wu,on:Gu,dispatch:ju,[Symbol.iterator]:ed};function de(e){return typeof e=="string"?new he([[document.querySelector(e)]],[document.documentElement]):new he([[e]],Yr)}var nd=0;function od(){return new oo}function oo(){this._="@"+(++nd).toString(36)}oo.prototype=od.prototype={constructor:oo,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function rd(e){let t;for(;t=e.sourceEvent;)e=t;return e}function fe(e,t){if(e=rd(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var o=n.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(t.getScreenCTM().inverse()),[o.x,o.y]}if(t.getBoundingClientRect){var r=t.getBoundingClientRect();return[e.clientX-r.left-t.clientLeft,e.clientY-r.top-t.clientTop]}}return[e.pageX,e.pageY]}var id={passive:!1},At={capture:!0,passive:!1};function ao(e){e.stopImmediatePropagation()}function ut(e){e.preventDefault(),e.stopImmediatePropagation()}function co(e){var t=e.document.documentElement,n=de(e).on("dragstart.drag",ut,At);"onselectstart"in t?n.on("selectstart.drag",ut,At):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function uo(e,t){var n=e.document.documentElement,o=de(e).on("dragstart.drag",null);t&&(o.on("click.drag",ut,At),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in n?o.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var rn=e=>()=>e;function lo(e,{sourceEvent:t,subject:n,target:o,identifier:r,active:i,x:s,y:a,dx:l,dy:c,dispatch:u}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:u}})}lo.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function sd(e){return!e.ctrlKey&&!e.button}function ad(){return this.parentNode}function ld(e,t){return t??{x:e.x,y:e.y}}function cd(){return navigator.maxTouchPoints||"ontouchstart"in this}function fo(){var e=sd,t=ad,n=ld,o=cd,r={},i=Ge("start","drag","end"),s=0,a,l,c,u,f=0;function d(b){b.on("mousedown.drag",p).filter(o).on("touchstart.drag",w).on("touchmove.drag",y,id).on("touchend.drag touchcancel.drag",v).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function p(b,E){if(!(u||!e.call(this,b,E))){var S=g(this,t.call(this,b,E),b,E,"mouse");S&&(de(b.view).on("mousemove.drag",h,At).on("mouseup.drag",x,At),co(b.view),ao(b),c=!1,a=b.clientX,l=b.clientY,S("start",b))}}function h(b){if(ut(b),!c){var E=b.clientX-a,S=b.clientY-l;c=E*E+S*S>f}r.mouse("drag",b)}function x(b){de(b.view).on("mousemove.drag mouseup.drag",null),uo(b.view,c),ut(b),r.mouse("end",b)}function w(b,E){if(e.call(this,b,E)){var S=b.changedTouches,N=t.call(this,b,E),A=S.length,P,B;for(P=0;P<A;++P)(B=g(this,N,b,E,S[P].identifier,S[P]))&&(ao(b),B("start",b,S[P]))}}function y(b){var E=b.changedTouches,S=E.length,N,A;for(N=0;N<S;++N)(A=r[E[N].identifier])&&(ut(b),A("drag",b,E[N]))}function v(b){var E=b.changedTouches,S=E.length,N,A;for(u&&clearTimeout(u),u=setTimeout(function(){u=null},500),N=0;N<S;++N)(A=r[E[N].identifier])&&(ao(b),A("end",b,E[N]))}function g(b,E,S,N,A,P){var B=i.copy(),T=fe(P||S,E),F,O,m;if((m=n.call(b,new lo("beforestart",{sourceEvent:S,target:d,identifier:A,active:s,x:T[0],y:T[1],dx:0,dy:0,dispatch:B}),N))!=null)return F=m.x-T[0]||0,O=m.y-T[1]||0,function _(k,C,I){var $=T,L;switch(k){case"start":r[A]=_,L=s++;break;case"end":delete r[A],--s;case"drag":T=fe(I||C,E),L=s;break}B.call(k,b,new lo(k,{sourceEvent:C,subject:m,target:d,identifier:A,active:L,x:T[0]+F,y:T[1]+O,dx:T[0]-$[0],dy:T[1]-$[1],dispatch:B}),N)}}return d.filter=function(b){return arguments.length?(e=typeof b=="function"?b:rn(!!b),d):e},d.container=function(b){return arguments.length?(t=typeof b=="function"?b:rn(b),d):t},d.subject=function(b){return arguments.length?(n=typeof b=="function"?b:rn(b),d):n},d.touchable=function(b){return arguments.length?(o=typeof b=="function"?b:rn(!!b),d):o},d.on=function(){var b=i.on.apply(i,arguments);return b===i?d:b},d.clickDistance=function(b){return arguments.length?(f=(b=+b)*b,d):Math.sqrt(f)},d}function ht(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function Rt(e,t){var n=Object.create(e.prototype);for(var o in t)n[o]=t[o];return n}function He(){}var nt=.7,pt=1/nt,dt="\\s*([+-]?\\d+)\\s*",$t="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",ke="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",ud=/^#([0-9a-f]{3,8})$/,dd=new RegExp(`^rgb\\(${dt},${dt},${dt}\\)$`),fd=new RegExp(`^rgb\\(${ke},${ke},${ke}\\)$`),pd=new RegExp(`^rgba\\(${dt},${dt},${dt},${$t}\\)$`),hd=new RegExp(`^rgba\\(${ke},${ke},${ke},${$t}\\)$`),gd=new RegExp(`^hsl\\(${$t},${ke},${ke}\\)$`),md=new RegExp(`^hsla\\(${$t},${ke},${ke},${$t}\\)$`),Wr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};ht(He,Ae,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Zr,formatHex:Zr,formatHex8:yd,formatHsl:wd,formatRgb:qr,toString:qr});function Zr(){return this.rgb().formatHex()}function yd(){return this.rgb().formatHex8()}function wd(){return ni(this).formatHsl()}function qr(){return this.rgb().formatRgb()}function Ae(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=ud.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Kr(t):n===3?new ue(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?sn(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?sn(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=dd.exec(e))?new ue(t[1],t[2],t[3],1):(t=fd.exec(e))?new ue(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=pd.exec(e))?sn(t[1],t[2],t[3],t[4]):(t=hd.exec(e))?sn(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=gd.exec(e))?Qr(t[1],t[2]/100,t[3]/100,1):(t=md.exec(e))?Qr(t[1],t[2]/100,t[3]/100,t[4]):Wr.hasOwnProperty(e)?Kr(Wr[e]):e==="transparent"?new ue(NaN,NaN,NaN,0):null}function Kr(e){return new ue(e>>16&255,e>>8&255,e&255,1)}function sn(e,t,n,o){return o<=0&&(e=t=n=NaN),new ue(e,t,n,o)}function wo(e){return e instanceof He||(e=Ae(e)),e?(e=e.rgb(),new ue(e.r,e.g,e.b,e.opacity)):new ue}function Ot(e,t,n,o){return arguments.length===1?wo(e):new ue(e,t,n,o??1)}function ue(e,t,n,o){this.r=+e,this.g=+t,this.b=+n,this.opacity=+o}ht(ue,Ot,Rt(He,{brighter(e){return e=e==null?pt:Math.pow(pt,e),new ue(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?nt:Math.pow(nt,e),new ue(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new ue(et(this.r),et(this.g),et(this.b),ln(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Ur,formatHex:Ur,formatHex8:xd,formatRgb:Gr,toString:Gr}));function Ur(){return`#${je(this.r)}${je(this.g)}${je(this.b)}`}function xd(){return`#${je(this.r)}${je(this.g)}${je(this.b)}${je((isNaN(this.opacity)?1:this.opacity)*255)}`}function Gr(){let e=ln(this.opacity);return`${e===1?"rgb(":"rgba("}${et(this.r)}, ${et(this.g)}, ${et(this.b)}${e===1?")":`, ${e})`}`}function ln(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function et(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function je(e){return e=et(e),(e<16?"0":"")+e.toString(16)}function Qr(e,t,n,o){return o<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new ve(e,t,n,o)}function ni(e){if(e instanceof ve)return new ve(e.h,e.s,e.l,e.opacity);if(e instanceof He||(e=Ae(e)),!e)return new ve;if(e instanceof ve)return e;e=e.rgb();var t=e.r/255,n=e.g/255,o=e.b/255,r=Math.min(t,n,o),i=Math.max(t,n,o),s=NaN,a=i-r,l=(i+r)/2;return a?(t===i?s=(n-o)/a+(n<o)*6:n===i?s=(o-t)/a+2:s=(t-n)/a+4,a/=l<.5?i+r:2-i-r,s*=60):a=l>0&&l<1?0:s,new ve(s,a,l,e.opacity)}function un(e,t,n,o){return arguments.length===1?ni(e):new ve(e,t,n,o??1)}function ve(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}ht(ve,un,Rt(He,{brighter(e){return e=e==null?pt:Math.pow(pt,e),new ve(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?nt:Math.pow(nt,e),new ve(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,o=n+(n<.5?n:1-n)*t,r=2*n-o;return new ue(po(e>=240?e-240:e+120,r,o),po(e,r,o),po(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new ve(Jr(this.h),an(this.s),an(this.l),ln(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=ln(this.opacity);return`${e===1?"hsl(":"hsla("}${Jr(this.h)}, ${an(this.s)*100}%, ${an(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Jr(e){return e=(e||0)%360,e<0?e+360:e}function an(e){return Math.max(0,Math.min(1,e||0))}function po(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var oi=Math.PI/180,ri=180/Math.PI,cn=18,ii=.96422,si=1,ai=.82521,li=4/29,ft=6/29,ci=3*ft*ft,bd=ft*ft*ft;function ui(e){if(e instanceof Ne)return new Ne(e.l,e.a,e.b,e.opacity);if(e instanceof ze)return fi(e);e instanceof ue||(e=wo(e));var t=yo(e.r),n=yo(e.g),o=yo(e.b),r=ho((.2225045*t+.7168786*n+.0606169*o)/si),i,s;return t===n&&n===o?i=s=r:(i=ho((.4360747*t+.3850649*n+.1430804*o)/ii),s=ho((.0139322*t+.0971045*n+.7141733*o)/ai)),new Ne(116*r-16,500*(i-r),200*(r-s),e.opacity)}function di(e,t,n,o){return arguments.length===1?ui(e):new Ne(e,t,n,o??1)}function Ne(e,t,n,o){this.l=+e,this.a=+t,this.b=+n,this.opacity=+o}ht(Ne,di,Rt(He,{brighter(e){return new Ne(this.l+cn*(e??1),this.a,this.b,this.opacity)},darker(e){return new Ne(this.l-cn*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=ii*go(t),e=si*go(e),n=ai*go(n),new ue(mo(3.1338561*t-1.6168667*e-.4906146*n),mo(-.9787684*t+1.9161415*e+.033454*n),mo(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function ho(e){return e>bd?Math.pow(e,1/3):e/ci+li}function go(e){return e>ft?e*e*e:ci*(e-li)}function mo(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function yo(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function vd(e){if(e instanceof ze)return new ze(e.h,e.c,e.l,e.opacity);if(e instanceof Ne||(e=ui(e)),e.a===0&&e.b===0)return new ze(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*ri;return new ze(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function dn(e,t,n,o){return arguments.length===1?vd(e):new ze(e,t,n,o??1)}function ze(e,t,n,o){this.h=+e,this.c=+t,this.l=+n,this.opacity=+o}function fi(e){if(isNaN(e.h))return new Ne(e.l,0,0,e.opacity);var t=e.h*oi;return new Ne(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}ht(ze,dn,Rt(He,{brighter(e){return new ze(this.h,this.c,this.l+cn*(e??1),this.opacity)},darker(e){return new ze(this.h,this.c,this.l-cn*(e??1),this.opacity)},rgb(){return fi(this).rgb()}}));var pi=-.14861,xo=1.78277,bo=-.29227,fn=-.90649,Tt=1.97294,jr=Tt*fn,ei=Tt*xo,ti=xo*bo-fn*pi;function _d(e){if(e instanceof tt)return new tt(e.h,e.s,e.l,e.opacity);e instanceof ue||(e=wo(e));var t=e.r/255,n=e.g/255,o=e.b/255,r=(ti*o+jr*t-ei*n)/(ti+jr-ei),i=o-r,s=(Tt*(n-r)-bo*i)/fn,a=Math.sqrt(s*s+i*i)/(Tt*r*(1-r)),l=a?Math.atan2(s,i)*ri-120:NaN;return new tt(l<0?l+360:l,a,r,e.opacity)}function pn(e,t,n,o){return arguments.length===1?_d(e):new tt(e,t,n,o??1)}function tt(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}ht(tt,pn,Rt(He,{brighter(e){return e=e==null?pt:Math.pow(pt,e),new tt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?nt:Math.pow(nt,e),new tt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*oi,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),o=Math.cos(e),r=Math.sin(e);return new ue(255*(t+n*(pi*o+xo*r)),255*(t+n*(bo*o+fn*r)),255*(t+n*(Tt*o)),this.opacity)}}));function mi(e,t,n,o,r){var i=e*e,s=i*e;return((1-3*e+3*i-s)*t+(4-6*i+3*s)*n+(1+3*e+3*i-3*s)*o+s*r)/6}function Sd(e){var t=e.length-1;return function(n){var o=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),r=e[o],i=e[o+1],s=o>0?e[o-1]:2*r-i,a=o<t-1?e[o+2]:2*i-r;return mi((n-o/t)*t,s,r,i,a)}}function Ed(e){var t=e.length;return function(n){var o=Math.floor(((n%=1)<0?++n:n)*t),r=e[(o+t-1)%t],i=e[o%t],s=e[(o+1)%t],a=e[(o+2)%t];return mi((n-o/t)*t,r,i,s,a)}}var gn=e=>()=>e;function yi(e,t){return function(n){return e+n*t}}function kd(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(o){return Math.pow(e+o*t,n)}}function Eo(e,t){var n=t-e;return n?yi(e,n>180||n<-180?n-360*Math.round(n/360):n):gn(isNaN(e)?t:e)}function Nd(e){return(e=+e)==1?pe:function(t,n){return n-t?kd(t,n,e):gn(isNaN(t)?n:t)}}function pe(e,t){var n=t-e;return n?yi(e,n):gn(isNaN(e)?t:e)}var Ht=(function e(t){var n=Nd(t);function o(r,i){var s=n((r=Ot(r)).r,(i=Ot(i)).r),a=n(r.g,i.g),l=n(r.b,i.b),c=pe(r.opacity,i.opacity);return function(u){return r.r=s(u),r.g=a(u),r.b=l(u),r.opacity=c(u),r+""}}return o.gamma=e,o})(1);function wi(e){return function(t){var n=t.length,o=new Array(n),r=new Array(n),i=new Array(n),s,a;for(s=0;s<n;++s)a=Ot(t[s]),o[s]=a.r||0,r[s]=a.g||0,i[s]=a.b||0;return o=e(o),r=e(r),i=e(i),a.opacity=1,function(l){return a.r=o(l),a.g=r(l),a.b=i(l),a+""}}}var Om=wi(Sd),Hm=wi(Ed);function Cd(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,o=t.slice(),r;return function(i){for(r=0;r<n;++r)o[r]=e[r]*(1-i)+t[r]*i;return o}}function Md(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Id(e,t){var n=t?t.length:0,o=e?Math.min(n,e.length):0,r=new Array(o),i=new Array(n),s;for(s=0;s<o;++s)r[s]=gt(e[s],t[s]);for(;s<n;++s)i[s]=t[s];return function(a){for(s=0;s<o;++s)i[s]=r[s](a);return i}}function Pd(e,t){var n=new Date;return e=+e,t=+t,function(o){return n.setTime(e*(1-o)+t*o),n}}function _e(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function Dd(e,t){var n={},o={},r;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(r in t)r in e?n[r]=gt(e[r],t[r]):o[r]=t[r];return function(i){for(r in n)o[r]=n[r](i);return o}}var _o=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,vo=new RegExp(_o.source,"g");function zd(e){return function(){return e}}function Ad(e){return function(t){return e(t)+""}}function ko(e,t){var n=_o.lastIndex=vo.lastIndex=0,o,r,i,s=-1,a=[],l=[];for(e=e+"",t=t+"";(o=_o.exec(e))&&(r=vo.exec(t));)(i=r.index)>n&&(i=t.slice(n,i),a[s]?a[s]+=i:a[++s]=i),(o=o[0])===(r=r[0])?a[s]?a[s]+=r:a[++s]=r:(a[++s]=null,l.push({i:s,x:_e(o,r)})),n=vo.lastIndex;return n<t.length&&(i=t.slice(n),a[s]?a[s]+=i:a[++s]=i),a.length<2?l[0]?Ad(l[0].x):zd(t):(t=l.length,function(c){for(var u=0,f;u<t;++u)a[(f=l[u]).i]=f.x(c);return a.join("")})}function gt(e,t){var n=typeof t,o;return t==null||n==="boolean"?gn(t):(n==="number"?_e:n==="string"?(o=Ae(t))?(t=o,Ht):ko:t instanceof Ae?Ht:t instanceof Date?Pd:Md(t)?Cd:Array.isArray(t)?Id:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?Dd:_e)(e,t)}var hi=180/Math.PI,So={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function xi(e,t,n,o,r,i){var s,a,l;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(l=e*n+t*o)&&(n-=e*l,o-=t*l),(a=Math.sqrt(n*n+o*o))&&(n/=a,o/=a,l/=a),e*o<t*n&&(e=-e,t=-t,l=-l,s=-s),{translateX:r,translateY:i,rotate:Math.atan2(t,e)*hi,skewX:Math.atan(l)*hi,scaleX:s,scaleY:a}}var hn;function $d(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?So:xi(t.a,t.b,t.c,t.d,t.e,t.f)}function Td(e){return e==null||(hn||(hn=document.createElementNS("http://www.w3.org/2000/svg","g")),hn.setAttribute("transform",e),!(e=hn.transform.baseVal.consolidate()))?So:(e=e.matrix,xi(e.a,e.b,e.c,e.d,e.e,e.f))}function bi(e,t,n,o){function r(c){return c.length?c.pop()+" ":""}function i(c,u,f,d,p,h){if(c!==f||u!==d){var x=p.push("translate(",null,t,null,n);h.push({i:x-4,x:_e(c,f)},{i:x-2,x:_e(u,d)})}else(f||d)&&p.push("translate("+f+t+d+n)}function s(c,u,f,d){c!==u?(c-u>180?u+=360:u-c>180&&(c+=360),d.push({i:f.push(r(f)+"rotate(",null,o)-2,x:_e(c,u)})):u&&f.push(r(f)+"rotate("+u+o)}function a(c,u,f,d){c!==u?d.push({i:f.push(r(f)+"skewX(",null,o)-2,x:_e(c,u)}):u&&f.push(r(f)+"skewX("+u+o)}function l(c,u,f,d,p,h){if(c!==f||u!==d){var x=p.push(r(p)+"scale(",null,",",null,")");h.push({i:x-4,x:_e(c,f)},{i:x-2,x:_e(u,d)})}else(f!==1||d!==1)&&p.push(r(p)+"scale("+f+","+d+")")}return function(c,u){var f=[],d=[];return c=e(c),u=e(u),i(c.translateX,c.translateY,u.translateX,u.translateY,f,d),s(c.rotate,u.rotate,f,d),a(c.skewX,u.skewX,f,d),l(c.scaleX,c.scaleY,u.scaleX,u.scaleY,f,d),c=u=null,function(p){for(var h=-1,x=d.length,w;++h<x;)f[(w=d[h]).i]=w.x(p);return f.join("")}}}var vi=bi($d,"px, ","px)","deg)"),_i=bi(Td,", ",")",")"),Rd=1e-12;function gi(e){return((e=Math.exp(e))+1/e)/2}function Od(e){return((e=Math.exp(e))-1/e)/2}function Hd(e){return((e=Math.exp(2*e))-1)/(e+1)}var mt=(function e(t,n,o){function r(i,s){var a=i[0],l=i[1],c=i[2],u=s[0],f=s[1],d=s[2],p=u-a,h=f-l,x=p*p+h*h,w,y;if(x<Rd)y=Math.log(d/c)/t,w=function(N){return[a+N*p,l+N*h,c*Math.exp(t*N*y)]};else{var v=Math.sqrt(x),g=(d*d-c*c+o*x)/(2*c*n*v),b=(d*d-c*c-o*x)/(2*d*n*v),E=Math.log(Math.sqrt(g*g+1)-g),S=Math.log(Math.sqrt(b*b+1)-b);y=(S-E)/t,w=function(N){var A=N*y,P=gi(E),B=c/(n*v)*(P*Hd(t*A+E)-Od(E));return[a+B*p,l+B*h,c*P/gi(t*A+E)]}}return w.duration=Math.abs(y)*1e3*t/Math.SQRT2,w}return r.rho=function(i){var s=Math.max(.001,+i),a=s*s,l=a*a;return e(s,a,l)},r})(Math.SQRT2,2,4);function Si(e){return function(t,n){var o=e((t=un(t)).h,(n=un(n)).h),r=pe(t.s,n.s),i=pe(t.l,n.l),s=pe(t.opacity,n.opacity);return function(a){return t.h=o(a),t.s=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var Lm=Si(Eo),Bm=Si(pe);function Ei(e){return function(t,n){var o=e((t=dn(t)).h,(n=dn(n)).h),r=pe(t.c,n.c),i=pe(t.l,n.l),s=pe(t.opacity,n.opacity);return function(a){return t.h=o(a),t.c=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var Vm=Ei(Eo),Fm=Ei(pe);function ki(e){return(function t(n){n=+n;function o(r,i){var s=e((r=pn(r)).h,(i=pn(i)).h),a=pe(r.s,i.s),l=pe(r.l,i.l),c=pe(r.opacity,i.opacity);return function(u){return r.h=s(u),r.s=a(u),r.l=l(Math.pow(u,n)),r.opacity=c(u),r+""}}return o.gamma=t,o})(1)}var Xm=ki(Eo),Ym=ki(pe);var yt=0,Bt=0,Lt=0,Ci=1e3,mn,Vt,yn=0,ot=0,xn=0,Ft=typeof performance=="object"&&performance.now?performance:Date,Mi=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function bn(){return ot||(Mi(Ld),ot=Ft.now()+xn)}function Ld(){ot=0}function wn(){this._call=this._time=this._next=null}wn.prototype=Co.prototype={constructor:wn,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?bn():+n)+(t==null?0:+t),!this._next&&Vt!==this&&(Vt?Vt._next=this:mn=this,Vt=this),this._call=e,this._time=n,No()},stop:function(){this._call&&(this._call=null,this._time=1/0,No())}};function Co(e,t,n){var o=new wn;return o.restart(e,t,n),o}function Bd(){bn(),++yt;for(var e=mn,t;e;)(t=ot-e._time)>=0&&e._call.call(void 0,t),e=e._next;--yt}function Ni(){ot=(yn=Ft.now())+xn,yt=Bt=0;try{Bd()}finally{yt=0,Fd(),ot=0}}function Vd(){var e=Ft.now(),t=e-yn;t>Ci&&(xn-=t,yn=e)}function Fd(){for(var e,t=mn,n,o=1/0;t;)t._call?(o>t._time&&(o=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:mn=n);Vt=e,No(o)}function No(e){if(!yt){Bt&&(Bt=clearTimeout(Bt));var t=e-ot;t>24?(e<1/0&&(Bt=setTimeout(Ni,Math.ceil(e-Ft.now()-xn)+1)),Lt&&(Lt=clearInterval(Lt))):(Lt||(yn=Ft.now(),Lt=setInterval(Vd,Ci)),yt=1,Mi(Ni))}}function Mo(e,t,n){var o=new wn;return t=t==null?0:+t,o.restart(r=>{o.stop(),e(r+t)},t,n),o}function Pi(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Io=3,qm=(function e(t){t=+t;function n(o){return Math.pow(o,t)}return n.exponent=e,n})(Io),Km=(function e(t){t=+t;function n(o){return 1-Math.pow(1-o,t)}return n.exponent=e,n})(Io),Um=(function e(t){t=+t;function n(o){return((o*=2)<=1?Math.pow(o,t):2-Math.pow(2-o,t))/2}return n.exponent=e,n})(Io),Xd=Math.PI,Gm=Xd/2;function vn(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Ii=4/11,Qm=6/11,Jm=8/11,jm=3/4,ey=9/11,ty=10/11,ny=15/16,oy=21/22,ry=63/64,iy=1/Ii/Ii;var Po=1.70158,sy=(function e(t){t=+t;function n(o){return(o=+o)*o*(t*(o-1)+o)}return n.overshoot=e,n})(Po),ay=(function e(t){t=+t;function n(o){return--o*o*((o+1)*t+o)+1}return n.overshoot=e,n})(Po),ly=(function e(t){t=+t;function n(o){return((o*=2)<1?o*o*((t+1)*o-t):(o-=2)*o*((t+1)*o+t)+2)/2}return n.overshoot=e,n})(Po),wt=2*Math.PI,Do=1,zo=.3,cy=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=wt);function r(i){return t*vn(- --i)*Math.sin((o-i)/n)}return r.amplitude=function(i){return e(i,n*wt)},r.period=function(i){return e(t,i)},r})(Do,zo),uy=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=wt);function r(i){return 1-t*vn(i=+i)*Math.sin((i+o)/n)}return r.amplitude=function(i){return e(i,n*wt)},r.period=function(i){return e(t,i)},r})(Do,zo),dy=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=wt);function r(i){return((i=i*2-1)<0?t*vn(-i)*Math.sin((o-i)/n):2-t*vn(i)*Math.sin((o+i)/n))/2}return r.amplitude=function(i){return e(i,n*wt)},r.period=function(i){return e(t,i)},r})(Do,zo);var Yd=Ge("start","end","cancel","interrupt"),Wd=[],Ai=0,Di=1,Ao=2,_n=3,zi=4,$o=5,Sn=6;function En(e,t,n,o,r,i){var s=e.__transition;if(!s)e.__transition={};else if(n in s)return;Zd(e,n,{name:t,index:o,group:r,on:Yd,tween:Wd,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:Ai})}function To(e,t){var n=Se(e,t);if(n.state>Ai)throw new Error("too late; already scheduled");return n}function Ce(e,t){var n=Se(e,t);if(n.state>_n)throw new Error("too late; already running");return n}function Se(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function Zd(e,t,n){var o=e.__transition,r;o[t]=n,n.timer=Co(i,0,n.time);function i(c){n.state=Di,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var u,f,d,p;if(n.state!==Di)return l();for(u in o)if(p=o[u],p.name===n.name){if(p.state===_n)return Mo(s);p.state===zi?(p.state=Sn,p.timer.stop(),p.on.call("interrupt",e,e.__data__,p.index,p.group),delete o[u]):+u<t&&(p.state=Sn,p.timer.stop(),p.on.call("cancel",e,e.__data__,p.index,p.group),delete o[u])}if(Mo(function(){n.state===_n&&(n.state=zi,n.timer.restart(a,n.delay,n.time),a(c))}),n.state=Ao,n.on.call("start",e,e.__data__,n.index,n.group),n.state===Ao){for(n.state=_n,r=new Array(d=n.tween.length),u=0,f=-1;u<d;++u)(p=n.tween[u].value.call(e,e.__data__,n.index,n.group))&&(r[++f]=p);r.length=f+1}}function a(c){for(var u=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=$o,1),f=-1,d=r.length;++f<d;)r[f].call(e,u);n.state===$o&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=Sn,n.timer.stop(),delete o[t];for(var c in o)return;delete e.__transition}}function Xt(e,t){var n=e.__transition,o,r,i=!0,s;if(n){t=t==null?null:t+"";for(s in n){if((o=n[s]).name!==t){i=!1;continue}r=o.state>Ao&&o.state<$o,o.state=Sn,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete n[s]}i&&delete e.__transition}}function qd(e){return this.each(function(){Xt(this,e)})}function Kd(e,t){var n,o;return function(){var r=Ce(this,e),i=r.tween;if(i!==n){o=n=i;for(var s=0,a=o.length;s<a;++s)if(o[s].name===t){o=o.slice(),o.splice(s,1);break}}r.tween=o}}function Ud(e,t,n){var o,r;if(typeof n!="function")throw new Error;return function(){var i=Ce(this,e),s=i.tween;if(s!==o){r=(o=s).slice();for(var a={name:t,value:n},l=0,c=r.length;l<c;++l)if(r[l].name===t){r[l]=a;break}l===c&&r.push(a)}i.tween=r}}function Gd(e,t){var n=this._id;if(e+="",arguments.length<2){for(var o=Se(this.node(),n).tween,r=0,i=o.length,s;r<i;++r)if((s=o[r]).name===e)return s.value;return null}return this.each((t==null?Kd:Ud)(n,e,t))}function Ro(e,t,n){var o=e._id;return e.each(function(){var r=Ce(this,o);(r.value||(r.value={}))[t]=n.apply(this,arguments)}),function(r){return Se(r,o).value[t]}}function $i(e,t){var n;return(typeof t=="number"?_e:t instanceof Ae?Ht:(n=Ae(t))?(t=n,Ht):ko)(e,t)}function Qd(e){return function(){this.removeAttribute(e)}}function Jd(e){return function(){this.removeAttributeNS(e.space,e.local)}}function jd(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttribute(e);return s===r?null:s===o?i:i=t(o=s,n)}}function ef(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===r?null:s===o?i:i=t(o=s,n)}}function tf(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttribute(e):(s=this.getAttribute(e),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function nf(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function of(e,t){var n=zt(e),o=n==="transform"?_i:$i;return this.attrTween(e,typeof t=="function"?(n.local?nf:tf)(n,o,Ro(this,"attr."+e,t)):t==null?(n.local?Jd:Qd)(n):(n.local?ef:jd)(n,o,t))}function rf(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function sf(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function af(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&sf(e,i)),n}return r._value=t,r}function lf(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&rf(e,i)),n}return r._value=t,r}function cf(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var o=zt(e);return this.tween(n,(o.local?af:lf)(o,t))}function uf(e,t){return function(){To(this,e).delay=+t.apply(this,arguments)}}function df(e,t){return t=+t,function(){To(this,e).delay=t}}function ff(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?uf:df)(t,e)):Se(this.node(),t).delay}function pf(e,t){return function(){Ce(this,e).duration=+t.apply(this,arguments)}}function hf(e,t){return t=+t,function(){Ce(this,e).duration=t}}function gf(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?pf:hf)(t,e)):Se(this.node(),t).duration}function mf(e,t){if(typeof t!="function")throw new Error;return function(){Ce(this,e).ease=t}}function yf(e){var t=this._id;return arguments.length?this.each(mf(t,e)):Se(this.node(),t).ease}function wf(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Ce(this,e).ease=n}}function xf(e){if(typeof e!="function")throw new Error;return this.each(wf(this._id,e))}function bf(e){typeof e!="function"&&(e=io(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new Te(o,this._parents,this._name,this._id)}function vf(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,o=t.length,r=n.length,i=Math.min(o,r),s=new Array(o),a=0;a<i;++a)for(var l=t[a],c=n[a],u=l.length,f=s[a]=new Array(u),d,p=0;p<u;++p)(d=l[p]||c[p])&&(f[p]=d);for(;a<o;++a)s[a]=t[a];return new Te(s,this._parents,this._name,this._id)}function _f(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function Sf(e,t,n){var o,r,i=_f(t)?To:Ce;return function(){var s=i(this,e),a=s.on;a!==o&&(r=(o=a).copy()).on(t,n),s.on=r}}function Ef(e,t){var n=this._id;return arguments.length<2?Se(this.node(),n).on.on(e):this.each(Sf(n,e,t))}function kf(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function Nf(){return this.on("end.remove",kf(this._id))}function Cf(e){var t=this._name,n=this._id;typeof e!="function"&&(e=on(e));for(var o=this._groups,r=o.length,i=new Array(r),s=0;s<r;++s)for(var a=o[s],l=a.length,c=i[s]=new Array(l),u,f,d=0;d<l;++d)(u=a[d])&&(f=e.call(u,u.__data__,d,a))&&("__data__"in u&&(f.__data__=u.__data__),c[d]=f,En(c[d],t,n,d,c,Se(u,n)));return new Te(i,this._parents,t,n)}function Mf(e){var t=this._name,n=this._id;typeof e!="function"&&(e=ro(e));for(var o=this._groups,r=o.length,i=[],s=[],a=0;a<r;++a)for(var l=o[a],c=l.length,u,f=0;f<c;++f)if(u=l[f]){for(var d=e.call(u,u.__data__,f,l),p,h=Se(u,n),x=0,w=d.length;x<w;++x)(p=d[x])&&En(p,t,n,x,d,h);i.push(d),s.push(u)}return new Te(i,s,t,n)}var If=Je.prototype.constructor;function Pf(){return new If(this._groups,this._parents)}function Df(e,t){var n,o,r;return function(){var i=Qe(this,e),s=(this.style.removeProperty(e),Qe(this,e));return i===s?null:i===n&&s===o?r:r=t(n=i,o=s)}}function Ti(e){return function(){this.style.removeProperty(e)}}function zf(e,t,n){var o,r=n+"",i;return function(){var s=Qe(this,e);return s===r?null:s===o?i:i=t(o=s,n)}}function Af(e,t,n){var o,r,i;return function(){var s=Qe(this,e),a=n(this),l=a+"";return a==null&&(l=a=(this.style.removeProperty(e),Qe(this,e))),s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a))}}function $f(e,t){var n,o,r,i="style."+t,s="end."+i,a;return function(){var l=Ce(this,e),c=l.on,u=l.value[i]==null?a||(a=Ti(t)):void 0;(c!==n||r!==u)&&(o=(n=c).copy()).on(s,r=u),l.on=o}}function Tf(e,t,n){var o=(e+="")=="transform"?vi:$i;return t==null?this.styleTween(e,Df(e,o)).on("end.style."+e,Ti(e)):typeof t=="function"?this.styleTween(e,Af(e,o,Ro(this,"style."+e,t))).each($f(this._id,e)):this.styleTween(e,zf(e,o,t),n).on("end.style."+e,null)}function Rf(e,t,n){return function(o){this.style.setProperty(e,t.call(this,o),n)}}function Of(e,t,n){var o,r;function i(){var s=t.apply(this,arguments);return s!==r&&(o=(r=s)&&Rf(e,s,n)),o}return i._value=t,i}function Hf(e,t,n){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(t==null)return this.tween(o,null);if(typeof t!="function")throw new Error;return this.tween(o,Of(e,t,n??""))}function Lf(e){return function(){this.textContent=e}}function Bf(e){return function(){var t=e(this);this.textContent=t??""}}function Vf(e){return this.tween("text",typeof e=="function"?Bf(Ro(this,"text",e)):Lf(e==null?"":e+""))}function Ff(e){return function(t){this.textContent=e.call(this,t)}}function Xf(e){var t,n;function o(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&Ff(r)),t}return o._value=e,o}function Yf(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Xf(e))}function Wf(){for(var e=this._name,t=this._id,n=Ri(),o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)if(l=s[c]){var u=Se(l,t);En(l,e,n,c,s,{time:u.time+u.delay+u.duration,delay:0,duration:u.duration,ease:u.ease})}return new Te(o,this._parents,e,n)}function Zf(){var e,t,n=this,o=n._id,r=n.size();return new Promise(function(i,s){var a={value:s},l={value:function(){--r===0&&i()}};n.each(function(){var c=Ce(this,o),u=c.on;u!==e&&(t=(e=u).copy(),t._.cancel.push(a),t._.interrupt.push(a),t._.end.push(l)),c.on=t}),r===0&&i()})}var qf=0;function Te(e,t,n,o){this._groups=e,this._parents=t,this._name=n,this._id=o}function Kf(e){return Je().transition(e)}function Ri(){return++qf}var $e=Je.prototype;Te.prototype=Kf.prototype={constructor:Te,select:Cf,selectAll:Mf,selectChild:$e.selectChild,selectChildren:$e.selectChildren,filter:bf,merge:vf,selection:Pf,transition:Wf,call:$e.call,nodes:$e.nodes,node:$e.node,size:$e.size,empty:$e.empty,each:$e.each,on:Ef,attr:of,attrTween:cf,style:Tf,styleTween:Hf,text:Vf,textTween:Yf,remove:Nf,tween:Gd,delay:ff,duration:gf,ease:yf,easeVarying:xf,end:Zf,[Symbol.iterator]:$e[Symbol.iterator]};var Uf={time:null,delay:0,duration:250,ease:Pi};function Gf(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function Qf(e){var t,n;e instanceof Te?(t=e._id,e=e._name):(t=Ri(),(n=Uf).time=bn(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&En(l,e,t,c,s,n||Gf(l,t));return new Te(o,this._parents,e,t)}Je.prototype.interrupt=qd;Je.prototype.transition=Qf;var kn=e=>()=>e;function Jf(e,{sourceEvent:t,target:n,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function Re(e,t,n){this.k=e,this.x=t,this.y=n}Re.prototype={constructor:Re,scale:function(e){return e===1?this:new Re(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new Re(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Wt=new Re(1,0,0);Ho.prototype=Re.prototype;function Ho(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Wt;return e.__zoom}function Oo(e){e.stopImmediatePropagation()}function Yt(e){e.preventDefault(),e.stopImmediatePropagation()}function jf(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function ep(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Oi(){return this.__zoom||Wt}function tp(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function np(){return navigator.maxTouchPoints||"ontouchstart"in this}function op(e,t,n){var o=e.invertX(t[0][0])-n[0][0],r=e.invertX(t[1][0])-n[1][0],i=e.invertY(t[0][1])-n[0][1],s=e.invertY(t[1][1])-n[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),s>i?(i+s)/2:Math.min(0,i)||Math.max(0,s))}function Lo(){var e=jf,t=ep,n=op,o=tp,r=np,i=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],a=250,l=mt,c=Ge("start","zoom","end"),u,f,d,p=500,h=150,x=0,w=10;function y(m){m.property("__zoom",Oi).on("wheel.zoom",A,{passive:!1}).on("mousedown.zoom",P).on("dblclick.zoom",B).filter(r).on("touchstart.zoom",T).on("touchmove.zoom",F).on("touchend.zoom touchcancel.zoom",O).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}y.transform=function(m,_,k,C){var I=m.selection?m.selection():m;I.property("__zoom",Oi),m!==I?E(m,_,k,C):I.interrupt().each(function(){S(this,arguments).event(C).start().zoom(null,typeof _=="function"?_.apply(this,arguments):_).end()})},y.scaleBy=function(m,_,k,C){y.scaleTo(m,function(){var I=this.__zoom.k,$=typeof _=="function"?_.apply(this,arguments):_;return I*$},k,C)},y.scaleTo=function(m,_,k,C){y.transform(m,function(){var I=t.apply(this,arguments),$=this.__zoom,L=k==null?b(I):typeof k=="function"?k.apply(this,arguments):k,H=$.invert(L),X=typeof _=="function"?_.apply(this,arguments):_;return n(g(v($,X),L,H),I,s)},k,C)},y.translateBy=function(m,_,k,C){y.transform(m,function(){return n(this.__zoom.translate(typeof _=="function"?_.apply(this,arguments):_,typeof k=="function"?k.apply(this,arguments):k),t.apply(this,arguments),s)},null,C)},y.translateTo=function(m,_,k,C,I){y.transform(m,function(){var $=t.apply(this,arguments),L=this.__zoom,H=C==null?b($):typeof C=="function"?C.apply(this,arguments):C;return n(Wt.translate(H[0],H[1]).scale(L.k).translate(typeof _=="function"?-_.apply(this,arguments):-_,typeof k=="function"?-k.apply(this,arguments):-k),$,s)},C,I)};function v(m,_){return _=Math.max(i[0],Math.min(i[1],_)),_===m.k?m:new Re(_,m.x,m.y)}function g(m,_,k){var C=_[0]-k[0]*m.k,I=_[1]-k[1]*m.k;return C===m.x&&I===m.y?m:new Re(m.k,C,I)}function b(m){return[(+m[0][0]+ +m[1][0])/2,(+m[0][1]+ +m[1][1])/2]}function E(m,_,k,C){m.on("start.zoom",function(){S(this,arguments).event(C).start()}).on("interrupt.zoom end.zoom",function(){S(this,arguments).event(C).end()}).tween("zoom",function(){var I=this,$=arguments,L=S(I,$).event(C),H=t.apply(I,$),X=k==null?b(H):typeof k=="function"?k.apply(I,$):k,J=Math.max(H[1][0]-H[0][0],H[1][1]-H[0][1]),Z=I.__zoom,q=typeof _=="function"?_.apply(I,$):_,j=l(Z.invert(X).concat(J/Z.k),q.invert(X).concat(J/q.k));return function(Q){if(Q===1)Q=q;else{var R=j(Q),W=J/R[2];Q=new Re(W,X[0]-R[0]*W,X[1]-R[1]*W)}L.zoom(null,Q)}})}function S(m,_,k){return!k&&m.__zooming||new N(m,_)}function N(m,_){this.that=m,this.args=_,this.active=0,this.sourceEvent=null,this.extent=t.apply(m,_),this.taps=0}N.prototype={event:function(m){return m&&(this.sourceEvent=m),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(m,_){return this.mouse&&m!=="mouse"&&(this.mouse[1]=_.invert(this.mouse[0])),this.touch0&&m!=="touch"&&(this.touch0[1]=_.invert(this.touch0[0])),this.touch1&&m!=="touch"&&(this.touch1[1]=_.invert(this.touch1[0])),this.that.__zoom=_,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(m){var _=de(this.that).datum();c.call(m,this.that,new Jf(m,{sourceEvent:this.sourceEvent,target:y,transform:this.that.__zoom,dispatch:c}),_)}};function A(m,..._){if(!e.apply(this,arguments))return;var k=S(this,_).event(m),C=this.__zoom,I=Math.max(i[0],Math.min(i[1],C.k*Math.pow(2,o.apply(this,arguments)))),$=fe(m);if(k.wheel)(k.mouse[0][0]!==$[0]||k.mouse[0][1]!==$[1])&&(k.mouse[1]=C.invert(k.mouse[0]=$)),clearTimeout(k.wheel);else{if(C.k===I)return;k.mouse=[$,C.invert($)],Xt(this),k.start()}Yt(m),k.wheel=setTimeout(L,h),k.zoom("mouse",n(g(v(C,I),k.mouse[0],k.mouse[1]),k.extent,s));function L(){k.wheel=null,k.end()}}function P(m,..._){if(d||!e.apply(this,arguments))return;var k=m.currentTarget,C=S(this,_,!0).event(m),I=de(m.view).on("mousemove.zoom",X,!0).on("mouseup.zoom",J,!0),$=fe(m,k),L=m.clientX,H=m.clientY;co(m.view),Oo(m),C.mouse=[$,this.__zoom.invert($)],Xt(this),C.start();function X(Z){if(Yt(Z),!C.moved){var q=Z.clientX-L,j=Z.clientY-H;C.moved=q*q+j*j>x}C.event(Z).zoom("mouse",n(g(C.that.__zoom,C.mouse[0]=fe(Z,k),C.mouse[1]),C.extent,s))}function J(Z){I.on("mousemove.zoom mouseup.zoom",null),uo(Z.view,C.moved),Yt(Z),C.event(Z).end()}}function B(m,..._){if(e.apply(this,arguments)){var k=this.__zoom,C=fe(m.changedTouches?m.changedTouches[0]:m,this),I=k.invert(C),$=k.k*(m.shiftKey?.5:2),L=n(g(v(k,$),C,I),t.apply(this,_),s);Yt(m),a>0?de(this).transition().duration(a).call(E,L,C,m):de(this).call(y.transform,L,C,m)}}function T(m,..._){if(e.apply(this,arguments)){var k=m.touches,C=k.length,I=S(this,_,m.changedTouches.length===C).event(m),$,L,H,X;for(Oo(m),L=0;L<C;++L)H=k[L],X=fe(H,this),X=[X,this.__zoom.invert(X),H.identifier],I.touch0?!I.touch1&&I.touch0[2]!==X[2]&&(I.touch1=X,I.taps=0):(I.touch0=X,$=!0,I.taps=1+!!u);u&&(u=clearTimeout(u)),$&&(I.taps<2&&(f=X[0],u=setTimeout(function(){u=null},p)),Xt(this),I.start())}}function F(m,..._){if(this.__zooming){var k=S(this,_).event(m),C=m.changedTouches,I=C.length,$,L,H,X;for(Yt(m),$=0;$<I;++$)L=C[$],H=fe(L,this),k.touch0&&k.touch0[2]===L.identifier?k.touch0[0]=H:k.touch1&&k.touch1[2]===L.identifier&&(k.touch1[0]=H);if(L=k.that.__zoom,k.touch1){var J=k.touch0[0],Z=k.touch0[1],q=k.touch1[0],j=k.touch1[1],Q=(Q=q[0]-J[0])*Q+(Q=q[1]-J[1])*Q,R=(R=j[0]-Z[0])*R+(R=j[1]-Z[1])*R;L=v(L,Math.sqrt(Q/R)),H=[(J[0]+q[0])/2,(J[1]+q[1])/2],X=[(Z[0]+j[0])/2,(Z[1]+j[1])/2]}else if(k.touch0)H=k.touch0[0],X=k.touch0[1];else return;k.zoom("touch",n(g(L,H,X),k.extent,s))}}function O(m,..._){if(this.__zooming){var k=S(this,_).event(m),C=m.changedTouches,I=C.length,$,L;for(Oo(m),d&&clearTimeout(d),d=setTimeout(function(){d=null},p),$=0;$<I;++$)L=C[$],k.touch0&&k.touch0[2]===L.identifier?delete k.touch0:k.touch1&&k.touch1[2]===L.identifier&&delete k.touch1;if(k.touch1&&!k.touch0&&(k.touch0=k.touch1,delete k.touch1),k.touch0)k.touch0[1]=this.__zoom.invert(k.touch0[0]);else if(k.end(),k.taps===2&&(L=fe(L,this),Math.hypot(f[0]-L[0],f[1]-L[1])<w)){var H=de(this).on("dblclick.zoom");H&&H.apply(this,arguments)}}}return y.wheelDelta=function(m){return arguments.length?(o=typeof m=="function"?m:kn(+m),y):o},y.filter=function(m){return arguments.length?(e=typeof m=="function"?m:kn(!!m),y):e},y.touchable=function(m){return arguments.length?(r=typeof m=="function"?m:kn(!!m),y):r},y.extent=function(m){return arguments.length?(t=typeof m=="function"?m:kn([[+m[0][0],+m[0][1]],[+m[1][0],+m[1][1]]]),y):t},y.scaleExtent=function(m){return arguments.length?(i[0]=+m[0],i[1]=+m[1],y):[i[0],i[1]]},y.translateExtent=function(m){return arguments.length?(s[0][0]=+m[0][0],s[1][0]=+m[1][0],s[0][1]=+m[0][1],s[1][1]=+m[1][1],y):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},y.constrain=function(m){return arguments.length?(n=m,y):n},y.duration=function(m){return arguments.length?(a=+m,y):a},y.interpolate=function(m){return arguments.length?(l=m,y):l},y.on=function(){var m=c.on.apply(c,arguments);return m===c?y:m},y.clickDistance=function(m){return arguments.length?(x=(m=+m)*m,y):Math.sqrt(x)},y.tapDistance=function(m){return arguments.length?(w=+m,y):w},y}var ge={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:o}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},_t=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Yo=["Enter"," ","Escape"],Wo={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},Fe;(function(e){e.Strict="strict",e.Loose="loose"})(Fe||(Fe={}));var Oe;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(Oe||(Oe={}));var rt;(function(e){e.Partial="partial",e.Full="full"})(rt||(rt={}));var Zo={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Me;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Me||(Me={}));var bt;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(bt||(bt={}));var K;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(K||(K={}));var Hi={[K.Left]:K.Right,[K.Right]:K.Left,[K.Top]:K.Bottom,[K.Bottom]:K.Top},qo=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,Qi=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),Ko=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var qt=(e,t=[0,0])=>{let{width:n,height:o}=xe(e),r=e.origin??t,i=n*r[0],s=o*r[1];return{x:e.position.x-i,y:e.position.y-s}},Uo=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,o=e.reduce((r,i)=>{let s=typeof i=="string",a=!t.nodeLookup&&!s?i:void 0;return t.nodeLookup&&(a=s?t.nodeLookup.get(i):Ko(i)?i:t.nodeLookup.get(i.id)),a?(n=!0,Dn(r,Mn(a,t.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?zn(o):{x:0,y:0,width:0,height:0}},St=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(t.filter===void 0||t.filter(r))&&(n=Dn(n,Mn(r)),o=!0)}),o?zn(n):{x:0,y:0,width:0,height:0}},In=(e,t,[n,o,r]=[0,0,1],i=!1,s=!1)=>{let a=(t.x-n)/r,l=(t.y-o)/r,c=t.width/r,u=t.height/r,f=[];for(let d of e.values()){let{measured:p,selectable:h=!0,hidden:x=!1}=d;if(s&&!h||x)continue;let w=p.width??d.width??d.initialWidth??0,y=p.height??d.height??d.initialHeight??0,{x:v,y:g}=d.internals.positionAbsolute,b=ns(a,l,c,u,v,g,w,y),E=w*y,S=i&&b>0;(!d.internals.handleBounds||S||b>=E||d.dragging)&&f.push(d)}return f},Ji=(e,t)=>{let n=new Set;return e.forEach(o=>{n.add(o.id)}),t.filter(o=>n.has(o.source)||n.has(o.target))};function rp(e,t){let n=new Map,o=t?.nodes?new Set(t.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(t?.includeHiddenNodes){let{width:s,height:a}=xe(r);i=s>0&&a>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&n.set(r.id,r)}),n}async function ji({nodes:e,width:t,height:n,panZoom:o,minZoom:r,maxZoom:i},s){if(e.size===0)return!0;let a=rp(e,s),l=St(a),c=Ut(l,t,n,s?.minZoom??r,s?.maxZoom??i,s?.padding??.1);return await o.setViewport(c,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function Go({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let s=n.get(e),a=s.parentId?n.get(s.parentId):void 0,{x:l,y:c}=a?a.internals.positionAbsolute:{x:0,y:0},u=s.origin??o,f=s.extent||r;if(s.extent==="parent"&&!s.expandParent)if(!a)i?.("005",ge.error005());else{let{width:p,height:h}=xe(a);p&&h&&(f=[[l,c],[l+p,c+h]])}else a&&at(s.extent)&&(f=[[s.extent[0][0]+l,s.extent[0][1]+c],[s.extent[1][0]+l,s.extent[1][1]+c]]);let d=at(f)?it(t,f,s.measured):t;return(s.measured.width===void 0||s.measured.height===void 0)&&i?.("015",ge.error015()),{position:{x:d.x-l+(s.measured.width??0)*u[0],y:d.y-c+(s.measured.height??0)*u[1]},positionAbsolute:d}}async function es({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:o,onBeforeDelete:r}){let i=new Set(e.map(d=>d.id)),s=[];for(let d of n){if(d.deletable===!1)continue;let p=i.has(d.id),h=!p&&d.parentId&&s.find(x=>x.id===d.parentId);(p||h)&&s.push(d)}let a=new Set(t.map(d=>d.id)),l=o.filter(d=>d.deletable!==!1),u=Ji(s,l);for(let d of l)a.has(d.id)&&!u.find(h=>h.id===d.id)&&u.push(d);if(!r)return{edges:u,nodes:s};let f=await r({nodes:s,edges:u});return typeof f=="boolean"?f?{edges:u,nodes:s}:{edges:[],nodes:[]}:f}var vt=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),it=(e={x:0,y:0},t,n)=>({x:vt(e.x,t[0][0],t[1][0]-(n?.width??0)),y:vt(e.y,t[0][1],t[1][1]-(n?.height??0))});function ts(e,t,n){let{width:o,height:r}=xe(n),{x:i,y:s}=n.internals.positionAbsolute;return it(e,[[i,s],[i+o,s+r]],t)}var Li=(e,t,n)=>e<t?vt(Math.abs(e-t),1,t)/t:e>n?-vt(Math.abs(e-n),1,t)/t:0,Pn=(e,t,n=15,o=40)=>{let r=Li(e.x,o,t.width-o)*n,i=Li(e.y,o,t.height-o)*n;return[r,i]},Dn=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),Xo=({x:e,y:t,width:n,height:o})=>({x:e,y:t,x2:e+n,y2:t+o}),zn=({x:e,y:t,x2:n,y2:o})=>({x:e,y:t,width:n-e,height:o-t}),Et=(e,t=[0,0])=>{let{x:n,y:o}=Ko(e)?e.internals.positionAbsolute:qt(e,t);return{x:n,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},Mn=(e,t=[0,0])=>{let{x:n,y:o}=Ko(e)?e.internals.positionAbsolute:qt(e,t);return{x:n,y:o,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},Qo=(e,t)=>zn(Dn(Xo(e),Xo(t))),ns=(e,t,n,o,r,i,s,a)=>{let l=Math.max(0,Math.min(e+n,r+s)-Math.max(e,r)),c=Math.max(0,Math.min(t+o,i+a)-Math.max(t,i));return Math.ceil(l*c)},Kt=(e,t)=>ns(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),Jo=e=>ye(e.width)&&ye(e.height)&&ye(e.x)&&ye(e.y),ye=e=>!isNaN(e)&&isFinite(e),jo=(e,t)=>(n,o)=>{},kt=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),Nt=({x:e,y:t},[n,o,r],i=!1,s=[1,1])=>{let a={x:(e-n)/r,y:(t-o)/r};return i?kt(a,s):a},st=({x:e,y:t},[n,o,r])=>({x:e*r+n,y:t*r+o});function xt(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function ip(e,t,n){if(typeof e=="string"||typeof e=="number"){let o=xt(e,n),r=xt(e,t);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=xt(e.top??e.y??0,n),r=xt(e.bottom??e.y??0,n),i=xt(e.left??e.x??0,t),s=xt(e.right??e.x??0,t);return{top:o,right:s,bottom:r,left:i,x:i+s,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function sp(e,t,n,o,r,i){let{x:s,y:a}=st(e,[t,n,o]),{x:l,y:c}=st({x:e.x+e.width,y:e.y+e.height},[t,n,o]),u=r-l,f=i-c;return{left:Math.floor(s),top:Math.floor(a),right:Math.floor(u),bottom:Math.floor(f)}}var Ut=(e,t,n,o,r,i)=>{let s=ip(i,t,n),a=(t-s.x)/e.width,l=(n-s.y)/e.height,c=Math.min(a,l),u=vt(c,o,r),f=e.x+e.width/2,d=e.y+e.height/2,p=t/2-f*u,h=n/2-d*u,x=sp(e,p,h,u,t,n),w={left:Math.min(x.left-s.left,0),top:Math.min(x.top-s.top,0),right:Math.min(x.right-s.right,0),bottom:Math.min(x.bottom-s.bottom,0)};return{x:p-w.left+w.right,y:h-w.top+w.bottom,zoom:u}},Ct=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function at(e){return e!=null&&e!=="parent"}function xe(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function er(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function tr(e,t={width:0,height:0},n,o,r){let i={...e},s=o.get(n);if(s){let a=s.origin||r;i.x+=s.internals.positionAbsolute.x-(t.width??0)*a[0],i.y+=s.internals.positionAbsolute.y-(t.height??0)*a[1]}return i}function nr(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function os(){let e,t;return{promise:new Promise((o,r)=>{e=o,t=r}),resolve:e,reject:t}}function rs(e){return{...Wo,...e||{}}}function or(e){return e===null?null:e?"valid":"invalid"}function Zt(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:o,containerBounds:r}){let{x:i,y:s}=we(e),a=Nt({x:i-(r?.left??0),y:s-(r?.top??0)},o),{x:l,y:c}=n?kt(a,t):a;return{xSnapped:l,ySnapped:c,...a}}var An=e=>({width:e.offsetWidth,height:e.offsetHeight}),rr=e=>e?.getRootNode?.()||window?.document,ap=["INPUT","SELECT","TEXTAREA"];function ir(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:ap.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var sr=e=>"clientX"in e,we=(e,t)=>{let n=sr(e),o=n?e.clientX:e.touches?.[0].clientX,r=n?e.clientY:e.touches?.[0].clientY;return{x:o-(t?.left??0),y:r-(t?.top??0)}},Bi=(e,t,n,o,r)=>{let i=t.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(s=>{let a=s.getBoundingClientRect();return{id:s.getAttribute("data-handleid"),type:e,nodeId:r,position:s.getAttribute("data-handlepos"),x:(a.left-n.left)/o,y:(a.top-n.top)/o,...An(s)}})};function $n({sourceX:e,sourceY:t,targetX:n,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:s,targetControlY:a}){let l=e*.125+r*.375+s*.375+n*.125,c=t*.125+i*.375+a*.375+o*.125,u=Math.abs(l-e),f=Math.abs(c-t);return[l,c,u,f]}function Nn(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function Vi({pos:e,x1:t,y1:n,x2:o,y2:r,c:i}){switch(e){case K.Left:return[t-Nn(t-o,i),n];case K.Right:return[t+Nn(o-t,i),n];case K.Top:return[t,n-Nn(n-r,i)];case K.Bottom:return[t,n+Nn(r-n,i)]}}function Tn({sourceX:e,sourceY:t,sourcePosition:n=K.Bottom,targetX:o,targetY:r,targetPosition:i=K.Top,curvature:s=.25}){let[a,l]=Vi({pos:n,x1:e,y1:t,x2:o,y2:r,c:s}),[c,u]=Vi({pos:i,x1:o,y1:r,x2:e,y2:t,c:s}),[f,d,p,h]=$n({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:c,targetControlY:u});return[`M${e},${t} C${a},${l} ${c},${u} ${o},${r}`,f,d,p,h]}function ar({sourceX:e,sourceY:t,targetX:n,targetY:o}){let r=Math.abs(n-e)/2,i=n<e?n+r:n-r,s=Math.abs(o-t)/2,a=o<t?o+s:o-s;return[i,a,r,s]}function is({sourceNode:e,targetNode:t,selected:n=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let s=r&&n?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,t.parentId||r&&t.selected?t.internals.z:0);return s+a}function ss({sourceNode:e,targetNode:t,width:n,height:o,transform:r}){let i=Dn(Mn(e),Mn(t));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let s={x:-r[0]/r[2],y:-r[1]/r[2],width:n/r[2],height:o/r[2]};return Kt(s,zn(i))>0}var lp=({source:e,sourceHandle:t,target:n,targetHandle:o})=>`xy-edge__${e}${t||""}-${n}${o||""}`,cp=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),as=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",ge.error006()),t;let o=n.getEdgeId||lp,r;return qo(e)?r={...e}:r={...e,id:o(e)},cp(r,t)?t:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,t.concat(r))};function Rn({sourceX:e,sourceY:t,targetX:n,targetY:o}){let[r,i,s,a]=ar({sourceX:e,sourceY:t,targetX:n,targetY:o});return[`M ${e},${t}L ${n},${o}`,r,i,s,a]}var Fi={[K.Left]:{x:-1,y:0},[K.Right]:{x:1,y:0},[K.Top]:{x:0,y:-1},[K.Bottom]:{x:0,y:1}},up=({source:e,sourcePosition:t=K.Bottom,target:n})=>t===K.Left||t===K.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},Xi=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),dp=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function fp({source:e,sourcePosition:t=K.Bottom,target:n,targetPosition:o=K.Top,center:r,offset:i,stepPosition:s}){let a=Fi[t],l=Fi[o],c={x:e.x+a.x*i,y:e.y+a.y*i},u={x:n.x+l.x*i,y:n.y+l.y*i},f=up({source:c,sourcePosition:t,target:u}),d=f.x!==0?"x":"y",p=f[d],h=[],x,w,y={x:0,y:0},v={x:0,y:0},[,,g,b]=ar({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(a[d]*l[d]===-1){d==="x"?(x=r.x??c.x+(u.x-c.x)*s,w=r.y??(c.y+u.y)/2):(x=r.x??(c.x+u.x)/2,w=r.y??c.y+(u.y-c.y)*s);let A=[{x,y:c.y},{x,y:u.y}],P=[{x:c.x,y:w},{x:u.x,y:w}];a[d]===p?h=d==="x"?A:P:h=d==="x"?P:A}else{let A=[{x:c.x,y:u.y}],P=[{x:u.x,y:c.y}];if(d==="x"?h=a.x===p?P:A:h=a.y===p?A:P,t===o){let m=Math.abs(e[d]-n[d]);if(m<=i){let _=Math.min(i-1,i-m);a[d]===p?y[d]=(c[d]>e[d]?-1:1)*_:v[d]=(u[d]>n[d]?-1:1)*_}}if(t!==o){let m=d==="x"?"y":"x",_=a[d]===l[m],k=c[m]>u[m],C=c[m]<u[m];(a[d]===1&&(!_&&k||_&&C)||a[d]!==1&&(!_&&C||_&&k))&&(h=d==="x"?A:P)}let B={x:c.x+y.x,y:c.y+y.y},T={x:u.x+v.x,y:u.y+v.y},F=Math.max(Math.abs(B.x-h[0].x),Math.abs(T.x-h[0].x)),O=Math.max(Math.abs(B.y-h[0].y),Math.abs(T.y-h[0].y));F>=O?(x=(B.x+T.x)/2,w=h[0].y):(x=h[0].x,w=(B.y+T.y)/2)}let E={x:c.x+y.x,y:c.y+y.y},S={x:u.x+v.x,y:u.y+v.y},N=[];for(let A of[e,E,...h,S,n]){let[P,B]=N.slice(-2);B&&dp(P,B,A)&&N.pop(),N.push(A)}return[N,x,w,g,b]}function pp(e,t,n,o){let r=Math.min(Xi(e,t)/2,Xi(t,n)/2,o),{x:i,y:s}=t;if(e.x===i&&i===n.x||e.y===s&&s===n.y)return`L${i} ${s}`;if(e.y===s){let c=e.x<n.x?-1:1,u=e.y<n.y?1:-1;return`L ${i+r*c},${s}Q ${i},${s} ${i},${s+r*u}`}let a=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${i},${s+r*l}Q ${i},${s} ${i+r*a},${s}`}function Gt({sourceX:e,sourceY:t,sourcePosition:n=K.Bottom,targetX:o,targetY:r,targetPosition:i=K.Top,borderRadius:s=5,centerX:a,centerY:l,offset:c=20,stepPosition:u=.5}){let[f,d,p,h,x]=fp({source:{x:e,y:t},sourcePosition:n,target:{x:o,y:r},targetPosition:i,center:{x:a,y:l},offset:c,stepPosition:u}),w=`M${f[0].x} ${f[0].y}`;for(let y=1;y<f.length-1;y++)w+=pp(f[y-1],f[y],f[y+1],s);return w+=`L${f[f.length-1].x} ${f[f.length-1].y}`,[w,d,p,h,x]}function Yi(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function ls(e){let{sourceNode:t,targetNode:n}=e;if(!Yi(t)||!Yi(n))return null;let o=t.internals.handleBounds||Wi(t.handles),r=n.internals.handleBounds||Wi(n.handles),i=Zi(o?.source??[],e.sourceHandle),s=Zi(e.connectionMode===Fe.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!s)return e.onError?.("008",ge.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=i?.position||K.Bottom,l=s?.position||K.Top,c=Xe(t,i,a),u=Xe(n,s,l);return{sourceX:c.x,sourceY:c.y,targetX:u.x,targetY:u.y,sourcePosition:a,targetPosition:l}}function Wi(e){if(!e)return null;let t=[],n=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?t.push(o):o.type==="target"&&n.push(o);return{source:t,target:n}}function Xe(e,t,n=K.Left,o=!1){let r=(t?.x??0)+e.internals.positionAbsolute.x,i=(t?.y??0)+e.internals.positionAbsolute.y,{width:s,height:a}=t??xe(e);if(o)return{x:r+s/2,y:i+a/2};switch(t?.position??n){case K.Top:return{x:r+s/2,y:i};case K.Right:return{x:r+s,y:i+a/2};case K.Bottom:return{x:r+s/2,y:i+a};case K.Left:return{x:r,y:i+a/2}}}function Zi(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function On(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function cs(e,{id:t,defaultColor:n,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((s,a)=>([a.markerStart||o,a.markerEnd||r].forEach(l=>{if(l&&typeof l=="object"){let c=On(l,t);i.has(c)||(s.push({id:c,color:l.color||n,...l}),i.add(c))}}),s),[]).sort((s,a)=>s.id.localeCompare(a.id))}var us=1e3,hp=10,lr={nodeOrigin:[0,0],nodeExtent:_t,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},gp={...lr,checkEquality:!0};function cr(e,t){let n={...e};for(let o in t)t[o]!==void 0&&(n[o]=t[o]);return n}function ds(e,t,n){let o=cr(lr,n);for(let r of e.values())if(r.parentId)dr(r,e,t,o);else{let i=qt(r,o.nodeOrigin),s=at(r.extent)?r.extent:o.nodeExtent,a=it(i,s,xe(r));r.internals.positionAbsolute=a}}function mp(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?n.push(i):r.type==="target"&&o.push(i)}return{source:n,target:o}}function ur(e){return e==="manual"}function Hn(e,t,n,o={}){let r=cr(gp,o),i={i:0},s=new Map(t),a=r?.elevateNodesOnSelect&&!ur(r.zIndexMode)?us:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let u of e){let f=s.get(u.id);if(r.checkEquality&&u===f?.internals.userNode)t.set(u.id,f);else{let d=qt(u,r.nodeOrigin),p=at(u.extent)?u.extent:r.nodeExtent,h=it(d,p,xe(u));f={...r.defaults,...u,measured:{width:u.measured?.width,height:u.measured?.height},internals:{positionAbsolute:h,handleBounds:mp(u,f),z:fs(u,a,r.zIndexMode),userNode:u}},t.set(u.id,f)}(f.measured===void 0||f.measured.width===void 0||f.measured.height===void 0)&&!f.hidden&&(l=!1),u.parentId&&dr(f,t,n,o,i),c||(c=u.selected??!1)}return{nodesInitialized:l,hasSelectedNodes:c}}function yp(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function dr(e,t,n,o,r){let{elevateNodesOnSelect:i,nodeOrigin:s,nodeExtent:a,zIndexMode:l}=cr(lr,o),c=e.parentId,u=t.get(c);if(!u){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}yp(e,n),r&&!u.parentId&&u.internals.rootParentIndex===void 0&&l==="auto"&&(u.internals.rootParentIndex=++r.i,u.internals.z=u.internals.z+r.i*hp),r&&u.internals.rootParentIndex!==void 0&&(r.i=u.internals.rootParentIndex);let f=i&&!ur(l)?us:0,{x:d,y:p,z:h}=wp(e,u,s,a,f,l),{positionAbsolute:x}=e.internals,w=d!==x.x||p!==x.y;(w||h!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:w?{x:d,y:p}:x,z:h}})}function fs(e,t,n){let o=ye(e.zIndex)?e.zIndex:0;return ur(n)?o:o+(e.selected?t:0)}function wp(e,t,n,o,r,i){let{x:s,y:a}=t.internals.positionAbsolute,l=xe(e),c=qt(e,n),u=at(e.extent)?it(c,e.extent,l):c,f=it({x:s+u.x,y:a+u.y},o,l);e.extent==="parent"&&(f=ts(f,l,t));let d=fs(e,r,i),p=t.internals.z??0;return{x:f.x,y:f.y,z:p>=d?p+1:d}}function Ln(e,t,n,o=[0,0]){let r=[],i=new Map;for(let s of e){let a=t.get(s.parentId);if(!a)continue;let l=i.get(s.parentId)?.expandedRect??Et(a),c=Qo(l,s.rect);i.set(s.parentId,{expandedRect:c,parent:a})}return i.size>0&&i.forEach(({expandedRect:s,parent:a},l)=>{let c=a.internals.positionAbsolute,u=xe(a),f=a.origin??o,d=s.x<c.x?Math.round(Math.abs(c.x-s.x)):0,p=s.y<c.y?Math.round(Math.abs(c.y-s.y)):0,h=Math.max(u.width,Math.round(s.width)),x=Math.max(u.height,Math.round(s.height)),w=(h-u.width)*f[0],y=(x-u.height)*f[1];(d>0||p>0||w||y)&&(r.push({id:l,type:"position",position:{x:a.position.x-d+w,y:a.position.y-p+y}}),n.get(l)?.forEach(v=>{e.some(g=>g.id===v.id)||r.push({id:v.id,type:"position",position:{x:v.position.x+d,y:v.position.y+p}})})),(u.width<s.width||u.height<s.height||d||p)&&r.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:h+(d?f[0]*d-w:0),height:x+(p?f[1]*p-y:0)}})}),r}function ps(e,t,n,o,r,i,s){let a=o?.querySelector(".xyflow__viewport"),l=!1;if(!a)return{changes:[],updatedInternals:l};let c=[],u=window.getComputedStyle(a),{m22:f}=new window.DOMMatrixReadOnly(u.transform),d=[];for(let p of e.values()){let h=t.get(p.id);if(!h)continue;if(h.hidden){t.set(h.id,{...h,internals:{...h.internals,handleBounds:void 0}}),l=!0;continue}let x=An(p.nodeElement),w=h.measured.width!==x.width||h.measured.height!==x.height;if(!!(x.width&&x.height&&(w||!h.internals.handleBounds||p.force))){let v=p.nodeElement.getBoundingClientRect(),g=at(h.extent)?h.extent:i,{positionAbsolute:b}=h.internals;if(h.parentId&&h.extent==="parent"){let S=t.get(h.parentId);S&&(b=ts(b,x,S))}else g&&(b=it(b,g,x));let E={...h,measured:x,internals:{...h.internals,positionAbsolute:b,handleBounds:{source:Bi("source",p.nodeElement,v,f,h.id),target:Bi("target",p.nodeElement,v,f,h.id)}}};t.set(h.id,E),h.parentId&&dr(E,t,n,{nodeOrigin:r,zIndexMode:s}),l=!0,w&&(c.push({id:h.id,type:"dimensions",dimensions:x}),h.expandParent&&h.parentId&&d.push({id:h.id,parentId:h.parentId,rect:Et(E,r)}))}}if(d.length>0){let p=Ln(d,t,n,r);c.push(...p)}return{changes:c,updatedInternals:l}}async function hs({delta:e,panZoom:t,transform:n,translateExtent:o,width:r,height:i}){if(!t||!e.x&&!e.y)return!1;let s=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[r,i]],o);return!!s&&(s.x!==n[0]||s.y!==n[1]||s.k!==n[2])}function qi(e,t,n,o,r,i){let s=r,a=o.get(s)||new Map;o.set(s,a.set(n,t)),s=`${r}-${e}`;let l=o.get(s)||new Map;if(o.set(s,l.set(n,t)),i){s=`${r}-${e}-${i}`;let c=o.get(s)||new Map;o.set(s,c.set(n,t))}}function fr(e,t,n){e.clear(),t.clear();for(let o of n){let{source:r,target:i,sourceHandle:s=null,targetHandle:a=null}=o,l={edgeId:o.id,source:r,target:i,sourceHandle:s,targetHandle:a},c=`${r}-${s}--${i}-${a}`,u=`${i}-${a}--${r}-${s}`;qi("source",l,u,e,r,s),qi("target",l,c,e,i,a),t.set(o.id,o)}}function gs(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:gs(n,t):!1}function Ki(e,t,n){let o=e;do{if(o?.matches?.(t))return!0;if(o===n)return!1;o=o?.parentElement}while(o);return!1}function xp(e,t,n,o,r){let i=new Map;for(let[s,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!gs(a,e))&&(a.draggable||t&&typeof a.draggable>"u")){let c=e.get(s);c&&i.set(s,{id:s,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return i}function Bo({nodeId:e,dragItems:t,nodeLookup:n,dragging:o=!0}){let r=[];for(let[s,a]of t){let l=n.get(s)?.internals.userNode;l&&r.push({...l,position:a.position,dragging:o})}if(!e)return[r[0],r];let i=n.get(e)?.internals.userNode;return[i?{...i,position:t.get(e)?.position||i.position,dragging:o}:r[0],r]}function bp({dragItems:e,snapGrid:t,x:n,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:n-r.distance.x,y:o-r.distance.y},s=kt(i,t);return{x:s.x-i.x,y:s.y-i.y}}function ms({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:o,onDragStop:r}){let i={x:null,y:null},s=0,a=new Map,l=!1,c={x:0,y:0},u=null,f=!1,d=null,p=!1,h=!1,x=null;function w({noDragClassName:v,handleSelector:g,domNode:b,isSelectable:E,nodeId:S,nodeClickDistance:N=0}){d=de(b);function A({x:F,y:O}){let{nodeLookup:m,nodeExtent:_,snapGrid:k,snapToGrid:C,nodeOrigin:I,onNodeDrag:$,onSelectionDrag:L,onError:H,updateNodePositions:X}=t();i={x:F,y:O};let J=!1,Z=a.size>1,q=Z&&_?Xo(St(a)):null,j=Z&&C?bp({dragItems:a,snapGrid:k,x:F,y:O}):null;for(let[Q,R]of a){if(!m.has(Q))continue;let W={x:F-R.distance.x,y:O-R.distance.y};C&&(W=j?{x:Math.round(W.x+j.x),y:Math.round(W.y+j.y)}:kt(W,k));let te=null;if(Z&&_&&!R.extent&&q){let{positionAbsolute:G}=R.internals,ne=G.x-q.x+_[0][0],M=G.x+R.measured.width-q.x2+_[1][0],Y=G.y-q.y+_[0][1],ie=G.y+R.measured.height-q.y2+_[1][1];te=[[ne,Y],[M,ie]]}let{position:ee,positionAbsolute:U}=Go({nodeId:Q,nextPosition:W,nodeLookup:m,nodeExtent:te||_,nodeOrigin:I,onError:H});J=J||R.position.x!==ee.x||R.position.y!==ee.y,R.position=ee,R.internals.positionAbsolute=U}if(h=h||J,!!J&&(X(a,!0),x&&(o||$||!S&&L))){let[Q,R]=Bo({nodeId:S,dragItems:a,nodeLookup:m});o?.(x,a,Q,R),$?.(x,Q,R),S||L?.(x,R)}}async function P(){if(!u)return;let{transform:F,panBy:O,autoPanSpeed:m,autoPanOnNodeDrag:_}=t();if(!_){l=!1,cancelAnimationFrame(s);return}let[k,C]=Pn(c,u,m);(k!==0||C!==0)&&(i.x=(i.x??0)-k/F[2],i.y=(i.y??0)-C/F[2],await O({x:k,y:C})&&A(i)),s=requestAnimationFrame(P)}function B(F){let{nodeLookup:O,multiSelectionActive:m,nodesDraggable:_,transform:k,snapGrid:C,snapToGrid:I,selectNodesOnDrag:$,onNodeDragStart:L,onSelectionDragStart:H,unselectNodesAndEdges:X}=t();f=!0;let J=!!S&&!m&&!O.get(S)?.selected;(!$||!E)&&!m&&S&&(O.get(S)?.selected||X()),E&&$&&S&&e?.(S);let Z=Zt(F.sourceEvent,{transform:k,snapGrid:C,snapToGrid:I,containerBounds:u});if(i=Z,a=xp(O,_,Z,S,J),a.size>0&&(n||L||!S&&H)){let[q,j]=Bo({nodeId:S,dragItems:a,nodeLookup:O});n?.(F.sourceEvent,a,q,j),L?.(F.sourceEvent,q,j),S||H?.(F.sourceEvent,j)}}let T=fo().clickDistance(N).on("start",F=>{let{domNode:O,nodeDragThreshold:m,transform:_,snapGrid:k,snapToGrid:C}=t();u=O?.getBoundingClientRect()||null,p=!1,h=!1,x=F.sourceEvent,m===0&&B(F),i=Zt(F.sourceEvent,{transform:_,snapGrid:k,snapToGrid:C,containerBounds:u}),c=we(F.sourceEvent,u)}).on("drag",F=>{let{autoPanOnNodeDrag:O,transform:m,snapGrid:_,snapToGrid:k,nodeDragThreshold:C,nodeLookup:I}=t(),$=Zt(F.sourceEvent,{transform:m,snapGrid:_,snapToGrid:k,containerBounds:u});if(x=F.sourceEvent,(F.sourceEvent.type==="touchmove"&&F.sourceEvent.touches.length>1||S&&!I.has(S))&&(p=!0),!p){if(!l&&O&&f&&(l=!0,P()),!f){let L=we(F.sourceEvent,u),H=L.x-c.x,X=L.y-c.y;Math.sqrt(H*H+X*X)>C&&B(F)}(i.x!==$.xSnapped||i.y!==$.ySnapped)&&a&&f&&(c=we(F.sourceEvent,u),A($))}}).on("end",F=>{if(!f||p){p&&a.size>0&&t().updateNodePositions(a,!1);return}if(l=!1,f=!1,cancelAnimationFrame(s),a.size>0){let{nodeLookup:O,updateNodePositions:m,onNodeDragStop:_,onSelectionDragStop:k}=t();if(h&&(m(a,!1),h=!1),r||_||!S&&k){let[C,I]=Bo({nodeId:S,dragItems:a,nodeLookup:O,dragging:!1});r?.(F.sourceEvent,a,C,I),_?.(F.sourceEvent,C,I),S||k?.(F.sourceEvent,I)}}}).filter(F=>{let O=F.target;return!F.button&&(!v||!Ki(O,`.${v}`,b))&&(!g||Ki(O,g,b))});d.call(T)}function y(){d?.on(".drag",null)}return{update:w,destroy:y}}function vp(e,t,n){let o=[],r={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let i of t.values())Kt(r,Et(i))>0&&o.push(i);return o}var _p=250;function Sp(e,t,n,o){let r=[],i=1/0,s=vp(e,n,t+_p);for(let a of s){let l=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let c of l){if(o.nodeId===c.nodeId&&o.type===c.type&&o.id===c.id)continue;let{x:u,y:f}=Xe(a,c,c.position,!0),d=Math.sqrt(Math.pow(u-e.x,2)+Math.pow(f-e.y,2));d>t||(d<i?(r=[{...c,x:u,y:f}],i=d):d===i&&r.push({...c,x:u,y:f}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(l=>l.type===a)??r[0]}return r[0]}function ys(e,t,n,o,r,i=!1){let s=o.get(e);if(!s)return null;let a=r==="strict"?s.internals.handleBounds?.[t]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],l=(n?a?.find(c=>c.id===n):a?.[0])??null;return l&&i?{...l,...Xe(s,l,l.position,!0)}:l}function ws(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function Ep(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var xs=()=>!0;function kp(e,{connectionMode:t,connectionRadius:n,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:s,domNode:a,nodeLookup:l,lib:c,autoPanOnConnect:u,flowId:f,panBy:d,cancelConnection:p,onConnectStart:h,onConnect:x,onConnectEnd:w,isValidConnection:y=xs,onReconnectEnd:v,updateConnection:g,getTransform:b,getFromHandle:E,autoPanSpeed:S,dragThreshold:N=1,handleDomNode:A}){let P=rr(e.target),B=0,T,{x:F,y:O}=we(e),m=ws(i,A),_=a?.getBoundingClientRect(),k=!1;if(!_||!m)return;let C=ys(r,m,o,l,t);if(!C)return;let I=we(e,_),$=!1,L=null,H=!1,X=null;function J(){if(!u||!_)return;let[ee,U]=Pn(I,_,S);d({x:ee,y:U}),B=requestAnimationFrame(J)}let Z={...C,nodeId:r,type:m,position:C.position},q=l.get(r),Q={inProgress:!0,isValid:null,from:Xe(q,Z,K.Left,!0),fromHandle:Z,fromPosition:Z.position,fromNode:q,to:I,toHandle:null,toPosition:Hi[Z.position],toNode:null,pointer:I};function R(){k=!0,g(Q),h?.(e,{nodeId:r,handleId:o,handleType:m})}N===0&&R();function W(ee){if(!k){let{x:ie,y:se}=we(ee),me=ie-F,Ee=se-O;if(!(me*me+Ee*Ee>N*N))return;R()}if(!E()||!Z){te(ee);return}let U=b();I=we(ee,_),T=Sp(Nt(I,U,!1,[1,1]),n,l,Z),$||(J(),$=!0);let G=bs(ee,{handle:T,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:s?"target":"source",isValidConnection:y,doc:P,lib:c,flowId:f,nodeLookup:l});X=G.handleDomNode,L=G.connection,H=Ep(!!T,G.isValid);let ne=l.get(r),M=ne?Xe(ne,Z,K.Left,!0):Q.from,Y={...Q,from:M,isValid:H,to:G.toHandle&&H?st({x:G.toHandle.x,y:G.toHandle.y},U):I,toHandle:G.toHandle,toPosition:H&&G.toHandle?G.toHandle.position:Hi[Z.position],toNode:G.toHandle?l.get(G.toHandle.nodeId):null,pointer:I};g(Y),Q=Y}function te(ee){if(!("touches"in ee&&ee.touches.length>0)){if(k){(T||X)&&L&&H&&x?.(L);let{inProgress:U,...G}=Q,ne={...G,toPosition:Q.toHandle?Q.toPosition:null};w?.(ee,ne),i&&v?.(ee,ne)}p(),cancelAnimationFrame(B),$=!1,H=!1,L=null,X=null,P.removeEventListener("mousemove",W),P.removeEventListener("mouseup",te),P.removeEventListener("touchmove",W),P.removeEventListener("touchend",te)}}P.addEventListener("mousemove",W),P.addEventListener("mouseup",te),P.addEventListener("touchmove",W),P.addEventListener("touchend",te)}function bs(e,{handle:t,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:i,doc:s,lib:a,flowId:l,isValidConnection:c=xs,nodeLookup:u}){let f=i==="target",d=t?s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:p,y:h}=we(e),x=s.elementFromPoint(p,h),w=x?.classList.contains(`${a}-flow__handle`)?x:d,y={handleDomNode:w,isValid:!1,connection:null,toHandle:null};if(w){let v=ws(void 0,w),g=w.getAttribute("data-nodeid"),b=w.getAttribute("data-handleid"),E=w.classList.contains("connectable"),S=w.classList.contains("connectableend");if(!g||!v)return y;let N={source:f?g:o,sourceHandle:f?b:r,target:f?o:g,targetHandle:f?r:b};y.connection=N;let P=E&&S&&(n===Fe.Strict?f&&v==="source"||!f&&v==="target":g!==o||b!==r);y.isValid=P&&c(N),y.toHandle=ys(g,v,b,u,n,!0)}return y}var Bn={onPointerDown:kp,isValid:bs};function vs({domNode:e,panZoom:t,getTransform:n,getViewScale:o}){let r=de(e);function i({translateExtent:a,width:l,height:c,zoomStep:u=1,pannable:f=!0,zoomable:d=!0,inversePan:p=!1}){let h=g=>{if(g.sourceEvent.type!=="wheel"||!t)return;let b=n(),E=g.sourceEvent.ctrlKey&&Ct()?10:1,S=-g.sourceEvent.deltaY*(g.sourceEvent.deltaMode===1?.05:g.sourceEvent.deltaMode?1:.002)*u,N=b[2]*Math.pow(2,S*E);t.scaleTo(N)},x=[0,0],w=g=>{(g.sourceEvent.type==="mousedown"||g.sourceEvent.type==="touchstart")&&(x=[g.sourceEvent.clientX??g.sourceEvent.touches[0].clientX,g.sourceEvent.clientY??g.sourceEvent.touches[0].clientY])},y=g=>{let b=n();if(g.sourceEvent.type!=="mousemove"&&g.sourceEvent.type!=="touchmove"||!t)return;let E=[g.sourceEvent.clientX??g.sourceEvent.touches[0].clientX,g.sourceEvent.clientY??g.sourceEvent.touches[0].clientY],S=[E[0]-x[0],E[1]-x[1]];x=E;let N=o()*Math.max(b[2],Math.log(b[2]))*(p?-1:1),A={x:b[0]-S[0]*N,y:b[1]-S[1]*N},P=[[0,0],[l,c]];t.setViewportConstrained({x:A.x,y:A.y,zoom:b[2]},P,a)},v=Lo().on("start",w).on("zoom",f?y:null).on("zoom.wheel",d?h:null);r.call(v,{})}function s(){r.on("zoom",null)}return{update:i,destroy:s,pointer:fe}}var Vn=e=>({x:e.x,y:e.y,zoom:e.k}),Vo=({x:e,y:t,zoom:n})=>Wt.translate(e,t).scale(n),Ve=(e,t)=>e.target.closest(`.${t}`),_s=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),Np=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,Fo=(e,t=0,n=Np,o=()=>{})=>{let r=typeof t=="number"&&t>0;return r||o(),r?e.transition().duration(t).ease(n).on("end",o):e},Ss=e=>{let t=e.ctrlKey&&Ct()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function Cp({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:s,onPanZoomStart:a,onPanZoom:l,onPanZoomEnd:c}){return u=>{if(Ve(u,t))return u.ctrlKey&&u.preventDefault(),!1;u.preventDefault(),u.stopImmediatePropagation();let f=n.property("__zoom").k||1;if(u.ctrlKey&&s){let w=fe(u),y=Ss(u),v=f*Math.pow(2,y);o.scaleTo(n,v,w,u);return}let d=u.deltaMode===1?20:1,p=r===Oe.Vertical?0:u.deltaX*d,h=r===Oe.Horizontal?0:u.deltaY*d;!Ct()&&u.shiftKey&&r!==Oe.Vertical&&(p=u.deltaY*d,h=0),o.translateBy(n,-(p/f)*i,-(h/f)*i,{internal:!0});let x=Vn(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(u,x):(e.isPanScrolling=!0,a?.(u,x)),e.panScrollTimeout=setTimeout(()=>{c?.(u,x),e.isPanScrolling=!1},150)}}function Mp({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(o,r){let i=o.type==="wheel",s=!t&&i&&!o.ctrlKey,a=Ve(o,e);if(o.ctrlKey&&i&&a&&o.preventDefault(),s||a)return null;o.preventDefault(),n.call(this,o,r)}}function Ip({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return o=>{if(o.sourceEvent?.internal)return;let r=Vn(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(o.sourceEvent,r)}}function Pp({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(n&&_s(t,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,Vn(i.transform))}}function Dp({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&_s(t,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&i(s.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=Vn(s.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(s.sourceEvent,a)},n?150:0)}}}function zp({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:s,userSelectionActive:a,noWheelClassName:l,noPanClassName:c,lib:u,connectionInProgress:f}){return d=>{let p=t||n,h=o&&d.ctrlKey,x=d.type==="wheel";if(d.button===1&&d.type==="mousedown"&&(Ve(d,`${u}-flow__node`)||Ve(d,`${u}-flow__edge`)||Ve(d,`${u}-flow__selection`)||Ve(d,`${u}-flow__nodesselection`)))return!0;if(!r&&!p&&!i&&!s&&!o||a||f&&!x||Ve(d,l)&&x||Ve(d,c)&&(!x||i&&x&&!t)||!o&&d.ctrlKey&&x)return!1;if(!o&&d.type==="touchstart"&&d.touches?.length>1)return d.preventDefault(),!1;if(!p&&!i&&!h&&x||!r&&(d.type==="mousedown"||d.type==="touchstart")||Array.isArray(r)&&!r.includes(d.button)&&d.type==="mousedown")return!1;let w=Array.isArray(r)&&r.includes(d.button)||!d.button||d.button<=1;return(!d.ctrlKey||x||e)&&w}}function Es({domNode:e,minZoom:t,maxZoom:n,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:s,onPanZoomEnd:a,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},u=e.getBoundingClientRect(),f=[[0,0],[u.width,u.height]],d=typeof ResizeObserver<"u"?new ResizeObserver(O=>{let m=O[0];m?.contentRect&&(f=[[0,0],[m.contentRect.width,m.contentRect.height]])}):null;d?.observe(e);let p=Lo().extent(()=>f).scaleExtent([t,n]).translateExtent(o),h=de(e).call(p);b({x:r.x,y:r.y,zoom:vt(r.zoom,t,n)},[[0,0],[u.width,u.height]],o);let x=h.on("wheel.zoom"),w=h.on("dblclick.zoom");p.wheelDelta(Ss);async function y(O,m){return h?new Promise(_=>{p?.interpolate(m?.interpolate==="linear"?gt:mt).transform(Fo(h,m?.duration,m?.ease,()=>_(!0)),O)}):!1}function v({noWheelClassName:O,noPanClassName:m,onPaneContextMenu:_,userSelectionActive:k,panOnScroll:C,panOnDrag:I,panOnScrollMode:$,panOnScrollSpeed:L,preventScrolling:H,zoomOnPinch:X,zoomOnScroll:J,zoomOnDoubleClick:Z,panActivationKeyPressed:q=!1,zoomActivationKeyPressed:j,lib:Q,onTransformChange:R,connectionInProgress:W,paneClickDistance:te,selectionOnDrag:ee}){k&&!c.isZoomingOrPanning&&p.on("zoom",null);let U=C&&!j&&!k;p.clickDistance(ee?1/0:!ye(te)||te<0?0:te);let G=U?Cp({zoomPanValues:c,noWheelClassName:O,d3Selection:h,d3Zoom:p,panOnScrollMode:$,panOnScrollSpeed:L,zoomOnPinch:X,onPanZoomStart:s,onPanZoom:i,onPanZoomEnd:a}):Mp({noWheelClassName:O,preventScrolling:H,d3ZoomHandler:x});h.on("wheel.zoom",G,{passive:!1});let ne=Ip({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:s});p.on("start",ne);let M=Pp({zoomPanValues:c,panOnDrag:I,onPaneContextMenu:!!_,onPanZoom:i,onTransformChange:R});p.on("zoom",M);let Y=Dp({zoomPanValues:c,panOnDrag:I,panOnScroll:C,onPaneContextMenu:_,onPanZoomEnd:a,onDraggingChange:l});p.on("end",Y);let ie=zp({panActivationKeyPressed:q,zoomActivationKeyPressed:j,panOnDrag:I,zoomOnScroll:J,panOnScroll:C,zoomOnDoubleClick:Z,zoomOnPinch:X,userSelectionActive:k,noPanClassName:m,noWheelClassName:O,lib:Q,connectionInProgress:W});p.filter(ie),Z?h.on("dblclick.zoom",w):h.on("dblclick.zoom",null)}function g(){p.on("zoom",null),d?.disconnect()}async function b(O,m,_){let k=Vo(O),C=p?.constrain()(k,m,_);return C&&await y(C),C}async function E(O,m){let _=Vo(O);return await y(_,m),_}function S(O){if(h){let m=Vo(O),_=h.property("__zoom");(_.k!==O.zoom||_.x!==O.x||_.y!==O.y)&&p?.transform(h,m,null,{sync:!0})}}function N(){let O=h?Ho(h.node()):{x:0,y:0,k:1};return{x:O.x,y:O.y,zoom:O.k}}async function A(O,m){return h?new Promise(_=>{p?.interpolate(m?.interpolate==="linear"?gt:mt).scaleTo(Fo(h,m?.duration,m?.ease,()=>_(!0)),O)}):!1}async function P(O,m){return h?new Promise(_=>{p?.interpolate(m?.interpolate==="linear"?gt:mt).scaleBy(Fo(h,m?.duration,m?.ease,()=>_(!0)),O)}):!1}function B(O){p?.scaleExtent(O)}function T(O){p?.translateExtent(O)}function F(O){let m=!ye(O)||O<0?0:O;p?.clickDistance(m)}return{update:v,destroy:g,setViewport:E,setViewportConstrained:b,getViewport:N,scaleTo:A,scaleBy:P,setScaleExtent:B,setTranslateExtent:T,syncViewport:S,setClickDistance:F}}var Ye;(function(e){e.Line="line",e.Handle="handle"})(Ye||(Ye={}));function Ap({width:e,prevWidth:t,height:n,prevHeight:o,affectsX:r,affectsY:i}){let s=e-t,a=n-o,l=[s>0?1:s<0?-1:0,a>0?1:a<0?-1:0];return s&&r&&(l[0]=l[0]*-1),a&&i&&(l[1]=l[1]*-1),l}function Ui(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:o,affectsY:r}}function Le(e,t){return Math.max(0,t-e)}function Be(e,t){return Math.max(0,e-t)}function Cn(e,t,n){return Math.max(0,t-e,e-n)}function Gi(e,t){return e?!t:t}function $p(e,t,n,o,r,i,s,a){let{affectsX:l,affectsY:c}=t,{isHorizontal:u,isVertical:f}=t,d=u&&f,{xSnapped:p,ySnapped:h}=n,{minWidth:x,maxWidth:w,minHeight:y,maxHeight:v}=o,{x:g,y:b,width:E,height:S,aspectRatio:N}=e,A=Math.floor(u?p-e.pointerX:0),P=Math.floor(f?h-e.pointerY:0),B=E+(l?-A:A),T=S+(c?-P:P),F=-i[0]*E,O=-i[1]*S,m=Cn(B,x,w),_=Cn(T,y,v);if(s){let I=0,$=0;l&&A<0?I=Le(g+A+F,s[0][0]):!l&&A>0&&(I=Be(g+B+F,s[1][0])),c&&P<0?$=Le(b+P+O,s[0][1]):!c&&P>0&&($=Be(b+T+O,s[1][1])),m=Math.max(m,I),_=Math.max(_,$)}if(a){let I=0,$=0;l&&A>0?I=Be(g+A,a[0][0]):!l&&A<0&&(I=Le(g+B,a[1][0])),c&&P>0?$=Be(b+P,a[0][1]):!c&&P<0&&($=Le(b+T,a[1][1])),m=Math.max(m,I),_=Math.max(_,$)}if(r){if(u){let I=Cn(B/N,y,v)*N;if(m=Math.max(m,I),s){let $=0;!l&&!c||l&&!c&&d?$=Be(b+O+B/N,s[1][1])*N:$=Le(b+O+(l?A:-A)/N,s[0][1])*N,m=Math.max(m,$)}if(a){let $=0;!l&&!c||l&&!c&&d?$=Le(b+B/N,a[1][1])*N:$=Be(b+(l?A:-A)/N,a[0][1])*N,m=Math.max(m,$)}}if(f){let I=Cn(T*N,x,w)/N;if(_=Math.max(_,I),s){let $=0;!l&&!c||c&&!l&&d?$=Be(g+T*N+F,s[1][0])/N:$=Le(g+(c?P:-P)*N+F,s[0][0])/N,_=Math.max(_,$)}if(a){let $=0;!l&&!c||c&&!l&&d?$=Le(g+T*N,a[1][0])/N:$=Be(g+(c?P:-P)*N,a[0][0])/N,_=Math.max(_,$)}}}P=P+(P<0?_:-_),A=A+(A<0?m:-m),r&&(d?B>T*N?P=(Gi(l,c)?-A:A)/N:A=(Gi(l,c)?-P:P)*N:u?(P=A/N,c=l):(A=P*N,l=c));let k=l?g+A:g,C=c?b+P:b;return{width:E+(l?-A:A),height:S+(c?-P:P),x:i[0]*A*(l?-1:1)+k,y:i[1]*P*(c?-1:1)+C}}var ks={width:0,height:0,x:0,y:0},Tp={...ks,pointerX:0,pointerY:0,aspectRatio:1};function Rp(e,t,n){let o=t.position.x+e.position.x,r=t.position.y+e.position.y,i=e.measured.width??0,s=e.measured.height??0,a=n[0]*i,l=n[1]*s;return[[o-a,r-l],[o+i-a,r+s-l]]}function Ns({domNode:e,nodeId:t,getStoreItems:n,onChange:o,onEnd:r}){let i=de(e),s={controlDirection:Ui("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:c,boundaries:u,keepAspectRatio:f,resizeDirection:d,onResizeStart:p,onResize:h,onResizeEnd:x,shouldResize:w}){let y={...ks},v={...Tp};s={boundaries:u,resizeDirection:d,keepAspectRatio:f,controlDirection:Ui(c)};let g,b=null,E=[],S,N,A,P=fo().on("start",B=>{let{nodeLookup:T,transform:F,snapGrid:O,snapToGrid:m,nodeOrigin:_,paneDomNode:k}=n();if(g=T.get(t),!g)return;b=k?.getBoundingClientRect()??null;let{xSnapped:C,ySnapped:I}=Zt(B.sourceEvent,{transform:F,snapGrid:O,snapToGrid:m,containerBounds:b});y={width:g.measured.width??0,height:g.measured.height??0,x:g.position.x??0,y:g.position.y??0},v={...y,pointerX:C,pointerY:I,aspectRatio:y.width/y.height},S=void 0,N=at(g.extent)?g.extent:void 0,g.parentId&&(g.extent==="parent"||g.expandParent)&&(S=T.get(g.parentId)),S&&g.extent==="parent"&&(N=[[0,0],[S.measured.width,S.measured.height]]),E=[],A=void 0;for(let[$,L]of T)if(L.parentId===t&&(E.push({id:$,position:{...L.position},extent:L.extent}),L.extent==="parent"||L.expandParent)){let H=Rp(L,g,L.origin??_);A?A=[[Math.min(H[0][0],A[0][0]),Math.min(H[0][1],A[0][1])],[Math.max(H[1][0],A[1][0]),Math.max(H[1][1],A[1][1])]]:A=H}p?.(B,{...y})}).on("drag",B=>{let{transform:T,snapGrid:F,snapToGrid:O,nodeOrigin:m}=n(),_=Zt(B.sourceEvent,{transform:T,snapGrid:F,snapToGrid:O,containerBounds:b}),k=[];if(!g)return;let{x:C,y:I,width:$,height:L}=y,H={},X=g.origin??m,{width:J,height:Z,x:q,y:j}=$p(v,s.controlDirection,_,s.boundaries,s.keepAspectRatio,X,N,A),Q=J!==$,R=Z!==L,W=q!==C&&Q,te=j!==I&&R;if(!W&&!te&&!Q&&!R)return;let ee={prevValues:{...y},startX:v.x,startY:v.y,childNodes:E.map(M=>({...M,position:{...M.position}}))};if((W||te||X[0]===1||X[1]===1)&&(H.x=W?q:y.x,H.y=te?j:y.y,y.x=H.x,y.y=H.y,E.length>0)){let M=q-C,Y=j-I;for(let ie of E)ie.position={x:ie.position.x-M+X[0]*(J-$),y:ie.position.y-Y+X[1]*(Z-L)},k.push(ie)}if((Q||R)&&(H.width=Q&&(!s.resizeDirection||s.resizeDirection==="horizontal")?J:y.width,H.height=R&&(!s.resizeDirection||s.resizeDirection==="vertical")?Z:y.height,y.width=H.width,y.height=H.height),S&&g.expandParent){let M=X[0]*(H.width??0);H.x&&H.x<M&&(y.x=M,v.x=v.x-(H.x-M));let Y=X[1]*(H.height??0);H.y&&H.y<Y&&(y.y=Y,v.y=v.y-(H.y-Y))}let U=Ap({width:y.width,prevWidth:$,height:y.height,prevHeight:L,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),G={...y,direction:U};if(w?.(B,G)===!1){y=ee.prevValues,v.x=ee.startX,v.y=ee.startY,E.forEach((M,Y)=>{M.position=ee.childNodes[Y].position});return}h?.(B,G),o(H,k)}).on("end",B=>{x?.(B,{...y}),r?.({...y})});i.call(P)}function l(){i.on(".drag",null)}return{update:a,destroy:l}}var Ls=zr(require("react"),1),Bs=zr($s(),1);var Rs={},Ts=e=>{let t,n=new Set,o=(u,f)=>{let d=typeof u=="function"?u(t):u;if(!Object.is(d,t)){let p=t;t=f??(typeof d!="object"||d===null)?d:Object.assign({},t,d),n.forEach(h=>h(t,p))}},r=()=>t,l={setState:o,getState:r,getInitialState:()=>c,subscribe:u=>(n.add(u),()=>n.delete(u)),destroy:()=>{(Rs.env?Rs.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(o,r,l);return l},Os=e=>e?Ts(e):Ts;var{useDebugValue:eh}=Ls.default,{useSyncExternalStoreWithSelector:th}=Bs.default,nh=e=>e;function hr(e,t=nh,n){let o=th(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return eh(o),o}var Hs=(e,t)=>{let n=Os(e),o=(r,i=t)=>hr(n,r,i);return Object.assign(o,n),o},Vs=(e,t)=>e?Hs(e,t):Hs;function le(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[o,r]of e)if(!Object.is(r,t.get(o)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let o of e)if(!t.has(o))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let o of n)if(!Object.prototype.hasOwnProperty.call(t,o)||!Object.is(e[o],t[o]))return!1;return!0}var oh=require("react-dom"),Zn=(0,D.createContext)(null),rh=Zn.Provider,ha=ge.error001("react");function re(e,t){let n=(0,D.useContext)(Zn);if(n===null)throw new Error(ha);return hr(n,e,t)}function ae(){let e=(0,D.useContext)(Zn);if(e===null)throw new Error(ha);return(0,D.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Fs={display:"none"},ih={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},ga="react-flow__node-desc",ma="react-flow__edge-desc",sh="react-flow__aria-live",ah=e=>e.ariaLiveMessage,lh=e=>e.ariaLabelConfig;function ch({rfId:e}){let t=re(ah);return(0,z.jsx)("div",{id:`${sh}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:ih,children:t})}function uh({rfId:e,disableKeyboardA11y:t}){let n=re(lh);return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("div",{id:`${ga}-${e}`,style:Fs,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,z.jsx)("div",{id:`${ma}-${e}`,style:Fs,children:n["edge.a11yDescription.default"]}),!t&&(0,z.jsx)(ch,{rfId:e})]})}var qn=(0,D.forwardRef)(({position:e="top-left",children:t,className:n,style:o,...r},i)=>{let s=`${e}`.split("-");return(0,z.jsx)("div",{className:ce(["react-flow__panel",n,...s]),style:o,ref:i,...r,children:t})});qn.displayName="Panel";var Xs="https://reactflow.dev?utm_source=attribution";function dh({proOptions:e,position:t="bottom-right"}){return(0,D.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,z.jsx)(qn,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Xs}`,children:(0,z.jsx)("a",{href:Xs,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var fh=e=>{let t=[],n=[];for(let[,o]of e.nodeLookup)o.selected&&t.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&n.push(o);return{selectedNodes:t,selectedEdges:n}},Xn=e=>e.id;function ph(e,t){return le(e.selectedNodes.map(Xn),t.selectedNodes.map(Xn))&&le(e.selectedEdges.map(Xn),t.selectedEdges.map(Xn))}function hh({onSelectionChange:e}){let t=ae(),{selectedNodes:n,selectedEdges:o}=re(fh,ph);return(0,D.useEffect)(()=>{let r={nodes:n,edges:o};e?.(r),t.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[n,o,e]),null}var gh=e=>!!e.onSelectionChangeHandlers;function mh({onSelectionChange:e}){let t=re(gh);return e||t?(0,z.jsx)(hh,{onSelectionChange:e}):null}var ya=[0,0],yh={x:0,y:0,zoom:1},wh=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Ys=[...wh,"rfId"],xh=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Ws={translateExtent:_t,nodeOrigin:ya,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function bh(e){let{setNodes:t,setEdges:n,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:s,reset:a,setDefaultNodesAndEdges:l}=re(xh,le),c=ae();(0,D.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{u.current=Ws,a()}),[]);let u=(0,D.useRef)(Ws);return(0,D.useEffect)(()=>{for(let f of Ys){let d=e[f],p=u.current[f];d!==p&&(typeof e[f]>"u"||(f==="nodes"?t(d):f==="edges"?n(d):f==="minZoom"?o(d):f==="maxZoom"?r(d):f==="translateExtent"?i(d):f==="nodeExtent"?s(d):f==="ariaLabelConfig"?c.setState({ariaLabelConfig:rs(d)}):f==="fitView"?c.setState({fitViewQueued:d}):f==="fitViewOptions"?c.setState({fitViewOptions:d}):c.setState({[f]:d})))}u.current=e},Ys.map(f=>e[f])),null}function Zs(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function vh(e){let[t,n]=(0,D.useState)(e==="system"?null:e);return(0,D.useEffect)(()=>{if(e!=="system"){n(e);return}let o=Zs(),r=()=>n(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),t!==null?t:Zs()?.matches?"dark":"light"}var qs=typeof document<"u"?document:null;function Qt(e=null,t={target:qs,actInsideInputWithModifier:!0}){let[n,o]=(0,D.useState)(!1),r=(0,D.useRef)(!1),i=(0,D.useRef)(new Set([])),[s,a]=(0,D.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(f=>typeof f=="string").map(f=>f.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),u=c.reduce((f,d)=>f.concat(...d),[]);return[c,u]}return[[],[]]},[e]);return(0,D.useEffect)(()=>{let l=t?.target??qs,c=t?.actInsideInputWithModifier??!0;if(e!==null){let u=p=>{if(r.current=p.ctrlKey||p.metaKey||p.shiftKey||p.altKey,(!r.current||r.current&&!c)&&ir(p))return!1;let x=Us(p.code,a);if(i.current.add(p[x]),Ks(s,i.current,!1)){let w=p.composedPath?.()?.[0]||p.target,y=w?.nodeName==="BUTTON"||w?.nodeName==="A";t.preventDefault!==!1&&(r.current||!y)&&p.preventDefault(),o(!0)}},f=p=>{let h=Us(p.code,a);Ks(s,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(p[h]),p.key==="Meta"&&i.current.clear(),r.current=!1},d=()=>{i.current.clear(),o(!1)};return l?.addEventListener("keydown",u),l?.addEventListener("keyup",f),window.addEventListener("blur",d),window.addEventListener("contextmenu",d),()=>{l?.removeEventListener("keydown",u),l?.removeEventListener("keyup",f),window.removeEventListener("blur",d),window.removeEventListener("contextmenu",d)}}},[e,o]),n}function Ks(e,t,n){return e.filter(o=>n||o.length===t.size).some(o=>o.every(r=>t.has(r)))}function Us(e,t){return t.includes(e)?"code":"key"}var _h=()=>{let e=ae();return(0,D.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[o,r,i],panZoom:s}=e.getState();return s?(await s.setViewport({x:t.x??o,y:t.y??r,zoom:t.zoom??i},n),!0):!1},getViewport:()=>{let[t,n,o]=e.getState().transform;return{x:t,y:n,zoom:o}},setCenter:async(t,n,o)=>e.getState().setCenter(t,n,o),fitBounds:async(t,n)=>{let{width:o,height:r,minZoom:i,maxZoom:s,panZoom:a}=e.getState(),l=Ut(t,o,r,i,s,n?.padding??.1);return a?(await a.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:s}=e.getState();if(!s)return t;let{x:a,y:l}=s.getBoundingClientRect(),c={x:t.x-a,y:t.y-l},u=n.snapGrid??r,f=n.snapToGrid??i;return Nt(c,o,f,u)},flowToScreenPosition:t=>{let{transform:n,domNode:o}=e.getState();if(!o)return t;let{x:r,y:i}=o.getBoundingClientRect(),s=st(t,n);return{x:s.x+r,y:s.y+i}}}),[])};function wa(e,t){let n=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let s=o.get(i.id);s?s.push(i):o.set(i.id,[i])}for(let i of t){let s=o.get(i.id);if(!s){n.push(i);continue}if(s[0].type==="remove")continue;if(s[0].type==="replace"){n.push({...s[0].item});continue}let a={...i};for(let l of s)Sh(l,a);n.push(a)}return r.length&&r.forEach(i=>{i.index!==void 0?n.splice(i.index,0,{...i.item}):n.push({...i.item})}),n}function Sh(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function xa(e,t){return wa(e,t)}function ba(e,t){return wa(e,t)}function lt(e,t){return{id:e,type:"select",selected:t}}function It(e,t=new Set){let n=[];for(let[o,r]of e){let i=t.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&n.push(lt(r.id,i))}return n}function Gs({items:e=[],lookup:t}){let n=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let s=t.get(i.id),a=s?.internals?.userNode??s;a!==void 0&&a!==i&&n.push({id:i.id,item:i,type:"replace"}),a===void 0&&n.push({item:i,type:"add",index:r})}for(let[r]of t)o.get(r)===void 0&&n.push({id:r,type:"remove"});return n}function Qs(e){return{id:e.id,type:"remove"}}var Eh=jo("React Flow","https://reactflow.dev/");function wr(e,t,n={}){return as(e,t,{...n,onError:n.onError??Eh})}var Js=e=>Qi(e),kh=e=>qo(e);function va(e){return(0,D.forwardRef)(e)}var _a=typeof window<"u"?D.useLayoutEffect:D.useEffect;function js(e){let[t,n]=(0,D.useState)(BigInt(0)),[o]=(0,D.useState)(()=>Nh(()=>n(r=>r+BigInt(1))));return _a(()=>{let r=o.get();r.length&&(e(r),o.reset())},[t]),o}function Nh(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var Sa=(0,D.createContext)(null);function Ch({children:e}){let t=ae(),n=(0,D.useCallback)(a=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:u,onNodesChange:f,nodeLookup:d,fitViewQueued:p,onNodesChangeMiddlewareMap:h}=t.getState(),x=l;for(let y of a)x=typeof y=="function"?y(x):y;let w=Gs({items:x,lookup:d});for(let y of h.values())w=y(w);u&&c(x),w.length>0?f?.(w):p&&window.requestAnimationFrame(()=>{let{fitViewQueued:y,nodes:v,setNodes:g}=t.getState();y&&g(v)})},[]),o=js(n),r=(0,D.useCallback)(a=>{let{edges:l=[],setEdges:c,hasDefaultEdges:u,onEdgesChange:f,edgeLookup:d}=t.getState(),p=l;for(let h of a)p=typeof h=="function"?h(p):h;u?c(p):f&&f(Gs({items:p,lookup:d}))},[]),i=js(r),s=(0,D.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,z.jsx)(Sa.Provider,{value:s,children:e})}function Mh(){let e=(0,D.useContext)(Sa);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var Ih=e=>!!e.panZoom;function Jt(){let e=_h(),t=ae(),n=Mh(),o=re(Ih),r=(0,D.useMemo)(()=>{let i=f=>t.getState().nodeLookup.get(f),s=f=>{n.nodeQueue.push(f)},a=f=>{n.edgeQueue.push(f)},l=f=>{let{nodeLookup:d,nodeOrigin:p}=t.getState(),h=Js(f)?f:d.get(f.id),x=h.parentId?tr(h.position,h.measured,h.parentId,d,p):h.position,w={...h,position:x,width:h.measured?.width??h.width,height:h.measured?.height??h.height};return Et(w,h.parentId?void 0:p)},c=(f,d,p={replace:!1})=>{s(h=>h.map(x=>{if(x.id===f){let w=typeof d=="function"?d(x):d;return p.replace&&Js(w)?w:{...x,...w}}return x}))},u=(f,d,p={replace:!1})=>{a(h=>h.map(x=>{if(x.id===f){let w=typeof d=="function"?d(x):d;return p.replace&&kh(w)?w:{...x,...w}}return x}))};return{getNodes:()=>t.getState().nodes.map(f=>({...f})),getNode:f=>i(f)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:f=[]}=t.getState();return f.map(d=>({...d}))},getEdge:f=>t.getState().edgeLookup.get(f),setNodes:s,setEdges:a,addNodes:f=>{let d=Array.isArray(f)?f:[f];n.nodeQueue.push(p=>[...p,...d])},addEdges:f=>{let d=Array.isArray(f)?f:[f];n.edgeQueue.push(p=>[...p,...d])},toObject:()=>{let{nodes:f=[],edges:d=[],transform:p}=t.getState(),[h,x,w]=p;return{nodes:f.map(y=>({...y})),edges:d.map(y=>({...y})),viewport:{x:h,y:x,zoom:w}}},deleteElements:async({nodes:f=[],edges:d=[]})=>{let{nodes:p,edges:h,onNodesDelete:x,onEdgesDelete:w,triggerNodeChanges:y,triggerEdgeChanges:v,onDelete:g,onBeforeDelete:b}=t.getState(),{nodes:E,edges:S}=await es({nodesToRemove:f,edgesToRemove:d,nodes:p,edges:h,onBeforeDelete:b}),N=S.length>0,A=E.length>0;if(N){let P=S.map(Qs);w?.(S),v(P)}if(A){let P=E.map(Qs);x?.(E),y(P)}return(A||N)&&g?.({nodes:E,edges:S}),{deletedNodes:E,deletedEdges:S}},getIntersectingNodes:(f,d=!0,p)=>{let h=Jo(f),x=h?f:l(f),w=p!==void 0;if(!x)return[];let{nodeOrigin:y}=t.getState();return(p||t.getState().nodes).filter(v=>{let g=t.getState().nodeLookup.get(v.id);if(g&&!h&&(v.id===f.id||!g.internals.positionAbsolute))return!1;let b=Et(w?v:g,y),E=Kt(b,x);return d&&E>0||E>=b.width*b.height||E>=x.width*x.height})},isNodeIntersecting:(f,d,p=!0)=>{let x=Jo(f)?f:l(f);if(!x)return!1;let w=Kt(x,d);return p&&w>0||w>=d.width*d.height||w>=x.width*x.height},updateNode:c,updateNodeData:(f,d,p={replace:!1})=>{c(f,h=>{let x=typeof d=="function"?d(h):d;return p.replace?{...h,data:x}:{...h,data:{...h.data,...x}}},p)},updateEdge:u,updateEdgeData:(f,d,p={replace:!1})=>{u(f,h=>{let x=typeof d=="function"?d(h):d;return p.replace?{...h,data:x}:{...h,data:{...h.data,...x}}},p)},getNodesBounds:f=>{let{nodeLookup:d,nodeOrigin:p}=t.getState();return Uo(f,{nodeLookup:d,nodeOrigin:p})},getHandleConnections:({type:f,id:d,nodeId:p})=>Array.from(t.getState().connectionLookup.get(`${p}-${f}${d?`-${d}`:""}`)?.values()??[]),getNodeConnections:({type:f,handleId:d,nodeId:p})=>Array.from(t.getState().connectionLookup.get(`${p}${f?d?`-${f}-${d}`:`-${f}`:""}`)?.values()??[]),fitView:async f=>{let d=t.getState().fitViewResolver??os();return t.setState({fitViewQueued:!0,fitViewOptions:f,fitViewResolver:d}),n.nodeQueue.push(p=>[...p]),d.promise}}},[]);return(0,D.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var ea=e=>e.selected,Ph=typeof window<"u"?window:void 0;function Dh({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=ae(),{deleteElements:o}=Jt(),r=Qt(e,{actInsideInputWithModifier:!1}),i=Qt(t,{target:Ph});(0,D.useEffect)(()=>{if(r){let{edges:s,nodes:a}=n.getState();o({nodes:a.filter(ea),edges:s.filter(ea)}),n.setState({nodesSelectionActive:!1})}},[r]),(0,D.useEffect)(()=>{n.setState({multiSelectionActive:i})},[i])}function zh(e){let t=ae();(0,D.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=An(e.current);(o.height===0||o.width===0)&&t.getState().onError?.("004",ge.error004()),t.setState({width:o.width||500,height:o.height||500})};if(e.current){n(),window.addEventListener("resize",n);let o=new ResizeObserver(()=>n());return o.observe(e.current),()=>{window.removeEventListener("resize",n),o.disconnect()}}},[])}var Kn={position:"absolute",width:"100%",height:"100%",top:0,left:0},Ah=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function $h({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:s=Oe.Free,zoomOnDoubleClick:a=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:u,minZoom:f,maxZoom:d,zoomActivationKeyCode:p,preventScrolling:h=!0,children:x,noWheelClassName:w,noPanClassName:y,onViewportChange:v,isControlledViewport:g,paneClickDistance:b,selectionOnDrag:E}){let S=ae(),N=(0,D.useRef)(null),{userSelectionActive:A,lib:P,connectionInProgress:B}=re(Ah,le),T=Qt(p),F=(0,D.useRef)();zh(N);let O=(0,D.useCallback)(m=>{v?.({x:m[0],y:m[1],zoom:m[2]}),g||S.setState({transform:m})},[v,g]);return(0,D.useEffect)(()=>{if(N.current){F.current=Es({domNode:N.current,minZoom:f,maxZoom:d,translateExtent:u,viewport:c,onDraggingChange:C=>S.setState(I=>I.paneDragging===C?I:{paneDragging:C}),onPanZoomStart:(C,I)=>{let{onViewportChangeStart:$,onMoveStart:L}=S.getState();L?.(C,I),$?.(I)},onPanZoom:(C,I)=>{let{onViewportChange:$,onMove:L}=S.getState();L?.(C,I),$?.(I)},onPanZoomEnd:(C,I)=>{let{onViewportChangeEnd:$,onMoveEnd:L}=S.getState();L?.(C,I),$?.(I)}});let{x:m,y:_,zoom:k}=F.current.getViewport();return S.setState({panZoom:F.current,transform:[m,_,k],domNode:N.current.closest(".react-flow")}),()=>{F.current?.destroy()}}},[]),(0,D.useEffect)(()=>{F.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:s,zoomOnDoubleClick:a,panOnDrag:l,zoomActivationKeyPressed:T,preventScrolling:h,noPanClassName:y,userSelectionActive:A,noWheelClassName:w,lib:P,onTransformChange:O,connectionInProgress:B,selectionOnDrag:E,paneClickDistance:b})},[e,t,n,o,r,i,s,a,l,T,h,y,A,w,P,O,B,E,b]),(0,z.jsx)("div",{className:"react-flow__renderer",ref:N,style:Kn,children:x})}var Th=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function Rh(){let{userSelectionActive:e,userSelectionRect:t}=re(Th,le);return e&&t?(0,z.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var gr=(e,t)=>n=>{n.target===t.current&&e?.(n)},Oh=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function Hh({isSelecting:e,selectionKeyPressed:t,selectionMode:n=rt.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:s,onSelectionStart:a,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:u,onPaneScroll:f,onPaneMouseEnter:d,onPaneMouseMove:p,onPaneMouseLeave:h,children:x}){let w=(0,D.useRef)(0),y=ae(),{userSelectionActive:v,elementsSelectable:g,dragging:b,panBy:E,autoPanSpeed:S}=re(Oh,le),N=g&&(e||v),A=(0,D.useRef)(null),P=(0,D.useRef)(),B=(0,D.useRef)(new Set),T=(0,D.useRef)(new Set),F=(0,D.useRef)(!1),O=(0,D.useRef)(!1),m=(0,D.useRef)({x:0,y:0}),_=(0,D.useRef)(!1),k=R=>{if(O.current||F.current||y.getState().connection.inProgress){O.current=!1,F.current=!1;return}let{connectionClickStartHandle:W,connection:te,onClickConnectEnd:ee,resetSelectedElements:U}=y.getState();if(W){let G=structuredClone(te);delete G.inProgress,G.toPosition=G.toHandle?G.toHandle.position:null,ee?.(R.nativeEvent,G),y.setState({connectionClickStartHandle:null})}c?.(R),U(),y.setState({nodesSelectionActive:!1})},C=R=>{if(Array.isArray(o)&&o?.includes(2)){R.preventDefault();return}u?.(R)},I=f?R=>f(R):void 0,$=R=>{O.current&&(R.stopPropagation(),O.current=!1)},L=R=>{if(R.pointerType==="touch"&&o!==!1&&!t)return;let{domNode:W,transform:te}=y.getState();if(P.current=W?.getBoundingClientRect(),!P.current)return;let ee=R.target===A.current;if(!ee&&!!R.target.closest(".nokey")||!e||!(s&&ee||t)||R.button!==0||!R.isPrimary)return;R.target?.setPointerCapture?.(R.pointerId),O.current=!1;let{x:ne,y:M}=we(R.nativeEvent,P.current),Y=Nt({x:ne,y:M},te);y.setState({userSelectionRect:{width:0,height:0,startX:Y.x,startY:Y.y,x:ne,y:M}}),ee||(R.stopPropagation(),R.preventDefault())};function H(R,W){let{userSelectionRect:te}=y.getState();if(!te)return;let{transform:ee,nodeLookup:U,edgeLookup:G,connectionLookup:ne,triggerNodeChanges:M,triggerEdgeChanges:Y,defaultEdgeOptions:ie}=y.getState(),se={x:te.startX,y:te.startY},{x:me,y:Ee}=st(se,ee),Ie={startX:se.x,startY:se.y,x:R<me?R:me,y:W<Ee?W:Ee,width:Math.abs(R-me),height:Math.abs(W-Ee)},Pt=B.current,qe=T.current;B.current=new Set(In(U,Ie,ee,n===rt.Partial,!0).map(be=>be.id)),T.current=new Set;let Ke=ie?.selectable??!0;for(let be of B.current){let Pe=ne.get(be);if(Pe)for(let{edgeId:De}of Pe.values()){let Ue=G.get(De);Ue&&(Ue.selectable??Ke)&&T.current.add(De)}}if(!nr(Pt,B.current)){let be=It(U,B.current);M(be)}if(!nr(qe,T.current)){let be=It(G,T.current);Y(be)}y.setState({userSelectionRect:Ie,userSelectionActive:!0,nodesSelectionActive:!1})}function X(){if(!r||!P.current)return;let[R,W]=Pn(m.current,P.current,S);E({x:R,y:W}).then(te=>{if(!O.current||!te){w.current=requestAnimationFrame(X);return}let{x:ee,y:U}=m.current;H(ee,U),w.current=requestAnimationFrame(X)})}let J=()=>{cancelAnimationFrame(w.current),w.current=0,_.current=!1};(0,D.useEffect)(()=>()=>J(),[]);let Z=R=>{let{userSelectionRect:W,transform:te,resetSelectedElements:ee}=y.getState();if(!P.current||!W)return;let{x:U,y:G}=we(R.nativeEvent,P.current);m.current={x:U,y:G};let ne=st({x:W.startX,y:W.startY},te);if(!O.current){let M=t?0:i;if(Math.hypot(U-ne.x,G-ne.y)<=M)return;ee(),a?.(R)}O.current=!0,_.current||(X(),_.current=!0),H(U,G)},q=R=>{if(!N){R.target===A.current&&y.getState().connection.inProgress&&(F.current=!0);return}R.button===0&&(R.target?.releasePointerCapture?.(R.pointerId),!v&&R.target===A.current&&y.getState().userSelectionRect&&k?.(R),y.setState({userSelectionActive:!1,userSelectionRect:null}),O.current&&(l?.(R),y.setState({nodesSelectionActive:B.current.size>0})),J())},j=R=>{R.target?.releasePointerCapture?.(R.pointerId),J()},Q=o===!0||Array.isArray(o)&&o.includes(0);return(0,z.jsxs)("div",{className:ce(["react-flow__pane",{draggable:Q,dragging:b,selection:e}]),onClick:N?void 0:gr(k,A),onContextMenu:gr(C,A),onWheel:gr(I,A),onPointerEnter:N?void 0:d,onPointerMove:N?Z:p,onPointerUp:q,onPointerCancel:N?j:void 0,onPointerDownCapture:N?L:void 0,onClickCapture:N?$:void 0,onPointerLeave:h,ref:A,style:Kn,children:[x,(0,z.jsx)(Rh,{})]})}function yr({id:e,store:t,unselect:n=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:s,nodeLookup:a,onError:l}=t.getState(),c=a.get(e);if(!c){l?.("012",ge.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&s)&&(i({nodes:[c],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function Ea({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:s}){let a=ae(),[l,c]=(0,D.useState)(!1),u=(0,D.useRef)();return(0,D.useEffect)(()=>{if(!t)return u.current=ms({getStoreItems:()=>a.getState(),onNodeMouseDown:f=>{yr({id:f,store:a,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{u.current?.destroy(),u.current=void 0}},[t,a,e]),(0,D.useEffect)(()=>{t||!e.current||!u.current||u.current.update({noDragClassName:n,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:s})},[n,o,t,i,e,r,s]),l}var Lh=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function ka(){let e=ae();return(0,D.useCallback)(n=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:s,onError:a,updateNodePositions:l,nodeLookup:c,nodeOrigin:u}=e.getState(),f=new Map,d=Lh(s),p=r?i[0]:5,h=r?i[1]:5,x=n.direction.x*p*n.factor,w=n.direction.y*h*n.factor;for(let[,y]of c){if(!d(y))continue;let v={x:y.internals.positionAbsolute.x+x,y:y.internals.positionAbsolute.y+w};r&&(v=kt(v,i));let{position:g,positionAbsolute:b}=Go({nodeId:y.id,nextPosition:v,nodeLookup:c,nodeExtent:o,nodeOrigin:u,onError:a});y.position=g,y.internals.positionAbsolute=b,f.set(y.id,y)}l(f)},[])}var xr=(0,D.createContext)(null),Bh=xr.Provider;xr.Consumer;var Na=()=>(0,D.useContext)(xr),Vh=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),Ca=(0,D.createContext)(null);function Fh({children:e}){let t=re(Vh,le);return(0,z.jsx)(Ca.Provider,{value:t,children:e})}function Xh(){let e=(0,D.useContext)(Ca);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var Yh={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},Wh=(e,t,n)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:s}=o,{fromHandle:a,toHandle:l,isValid:c}=s;if(!a&&!r)return Yh;let u=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:a?.nodeId===e&&a?.id===t&&a?.type===n,connectingTo:u,clickConnecting:r?.nodeId===e&&r?.id===t&&r?.type===n,isPossibleEndHandle:i===Fe.Strict?a?.type!==n:e!==a?.nodeId||t!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:u&&c}};function Zh({type:e="source",position:t=K.Top,isValidConnection:n,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:s,onConnect:a,children:l,className:c,onMouseDown:u,onTouchStart:f,...d},p){let h=s||null,x=e==="target",w=ae(),y=Na(),{connectOnClick:v,noPanClassName:g,rfId:b}=Xh(),{connectingFrom:E,connectingTo:S,clickConnecting:N,isPossibleEndHandle:A,connectionInProcess:P,clickConnectionInProcess:B,valid:T}=re(Wh(y,h,e),le);y||w.getState().onError?.("010",ge.error010());let F=_=>{let{defaultEdgeOptions:k,onConnect:C,hasDefaultEdges:I}=w.getState(),$={...k,..._};if(I){let{edges:L,setEdges:H,onError:X}=w.getState();H(wr($,L,{onError:X}))}C?.($),a?.($)},O=_=>{if(!y)return;let k=sr(_.nativeEvent);if(r&&(k&&_.button===0||!k)){let C=w.getState();Bn.onPointerDown(_.nativeEvent,{handleDomNode:_.currentTarget,autoPanOnConnect:C.autoPanOnConnect,connectionMode:C.connectionMode,connectionRadius:C.connectionRadius,domNode:C.domNode,nodeLookup:C.nodeLookup,lib:C.lib,isTarget:x,handleId:h,nodeId:y,flowId:C.rfId,panBy:C.panBy,cancelConnection:C.cancelConnection,onConnectStart:C.onConnectStart,onConnectEnd:(...I)=>w.getState().onConnectEnd?.(...I),updateConnection:C.updateConnection,onConnect:F,isValidConnection:n||((...I)=>w.getState().isValidConnection?.(...I)??!0),getTransform:()=>w.getState().transform,getFromHandle:()=>w.getState().connection.fromHandle,autoPanSpeed:C.autoPanSpeed,dragThreshold:C.connectionDragThreshold})}k?u?.(_):f?.(_)},m=_=>{let{onClickConnectStart:k,onClickConnectEnd:C,connectionClickStartHandle:I,connectionMode:$,isValidConnection:L,lib:H,rfId:X,nodeLookup:J,connection:Z}=w.getState();if(!y||!I&&!r)return;if(!I){k?.(_.nativeEvent,{nodeId:y,handleId:h,handleType:e}),w.setState({connectionClickStartHandle:{nodeId:y,type:e,id:h}});return}let q=rr(_.target),j=n||L,{connection:Q,isValid:R}=Bn.isValid(_.nativeEvent,{handle:{nodeId:y,id:h,type:e},connectionMode:$,fromNodeId:I.nodeId,fromHandleId:I.id||null,fromType:I.type,isValidConnection:j,flowId:X,doc:q,lib:H,nodeLookup:J});R&&Q&&F(Q);let W=structuredClone(Z);delete W.inProgress,W.toPosition=W.toHandle?W.toHandle.position:null,C?.(_,W),w.setState({connectionClickStartHandle:null})};return(0,z.jsx)("div",{"data-handleid":h,"data-nodeid":y,"data-handlepos":t,"data-id":`${b}-${y}-${h}-${e}`,className:ce(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",g,c,{source:!x,target:x,connectable:o,connectablestart:r,connectableend:i,clickconnecting:N,connectingfrom:E,connectingto:S,valid:T,connectionindicator:o&&(!P||A)&&(P||B?i:r)}]),onMouseDown:O,onTouchStart:O,onClick:v?m:void 0,ref:p,...d,children:l})}var ct=(0,D.memo)(va(Zh));function qh({data:e,isConnectable:t,sourcePosition:n=K.Bottom}){return(0,z.jsxs)(z.Fragment,{children:[e?.label,(0,z.jsx)(ct,{type:"source",position:n,isConnectable:t})]})}function Kh({data:e,isConnectable:t,targetPosition:n=K.Top,sourcePosition:o=K.Bottom}){return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(ct,{type:"target",position:n,isConnectable:t}),e?.label,(0,z.jsx)(ct,{type:"source",position:o,isConnectable:t})]})}function Uh(){return null}function Gh({data:e,isConnectable:t,targetPosition:n=K.Top}){return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(ct,{type:"target",position:n,isConnectable:t}),e?.label]})}var Wn={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},ta={input:qh,default:Kh,output:Gh,group:Uh};function Qh(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var Jh=e=>{let{width:t,height:n,x:o,y:r}=St(e.nodeLookup,{filter:i=>!!i.selected});return{width:ye(t)?t:null,height:ye(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function jh({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let o=ae(),{width:r,height:i,transformString:s,userSelectionActive:a}=re(Jh,le),l=ka(),c=(0,D.useRef)(null);(0,D.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let u=!a&&r!==null&&i!==null;if(Ea({nodeRef:c,disabled:!u}),!u)return null;let f=e?p=>{let h=o.getState().nodes.filter(x=>x.selected);e(p,h)}:void 0,d=p=>{Object.prototype.hasOwnProperty.call(Wn,p.key)&&(p.preventDefault(),l({direction:Wn[p.key],factor:p.shiftKey?4:1}))};return(0,z.jsx)("div",{className:ce(["react-flow__nodesselection","react-flow__container",t]),style:{transform:s},children:(0,z.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:f,tabIndex:n?void 0:-1,onKeyDown:n?void 0:d,style:{width:r,height:i}})})}var na=typeof window<"u"?window:void 0,eg=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Ma({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,paneClickDistance:a,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:u,selectionMode:f,onSelectionStart:d,onSelectionEnd:p,multiSelectionKeyCode:h,panActivationKeyCode:x,zoomActivationKeyCode:w,elementsSelectable:y,zoomOnScroll:v,zoomOnPinch:g,panOnScroll:b,panOnScrollSpeed:E,panOnScrollMode:S,zoomOnDoubleClick:N,panOnDrag:A,autoPanOnSelection:P,defaultViewport:B,translateExtent:T,minZoom:F,maxZoom:O,preventScrolling:m,onSelectionContextMenu:_,noWheelClassName:k,noPanClassName:C,disableKeyboardA11y:I,onViewportChange:$,isControlledViewport:L}){let{nodesSelectionActive:H,userSelectionActive:X}=re(eg,le),J=Qt(c,{target:na}),Z=Qt(x,{target:na}),q=Z||A,j=Z||b,Q=u&&q!==!0,R=J||X||Q;return Dh({deleteKeyCode:l,multiSelectionKeyCode:h}),(0,z.jsx)($h,{onPaneContextMenu:i,elementsSelectable:y,zoomOnScroll:v,zoomOnPinch:g,panOnScroll:j,panActivationKeyPressed:Z,panOnScrollSpeed:E,panOnScrollMode:S,zoomOnDoubleClick:N,panOnDrag:!J&&q,defaultViewport:B,translateExtent:T,minZoom:F,maxZoom:O,zoomActivationKeyCode:w,preventScrolling:m,noWheelClassName:k,noPanClassName:C,onViewportChange:$,isControlledViewport:L,paneClickDistance:a,selectionOnDrag:Q,children:(0,z.jsxs)(Hh,{onSelectionStart:d,onSelectionEnd:p,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,panOnDrag:q,autoPanOnSelection:P,isSelecting:!!R,selectionMode:f,selectionKeyPressed:J,paneClickDistance:a,selectionOnDrag:Q,children:[e,H&&(0,z.jsx)(jh,{onSelectionContextMenu:_,noPanClassName:C,disableKeyboardA11y:I})]})})}Ma.displayName="FlowRenderer";var tg=(0,D.memo)(Ma),ng=e=>t=>e?In(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function og(e){return re((0,D.useCallback)(ng(e),[e]),le)}var rg=e=>e.updateNodeInternals;function ig(){let e=re(rg),[t]=(0,D.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let o=new Map;n.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,D.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function sg({node:e,nodeType:t,hasDimensions:n,resizeObserver:o}){let r=ae(),i=(0,D.useRef)(null),s=(0,D.useRef)(null),a=(0,D.useRef)(e.sourcePosition),l=(0,D.useRef)(e.targetPosition),c=(0,D.useRef)(t),u=n&&!!e.internals.handleBounds;return(0,D.useEffect)(()=>{i.current&&!e.hidden&&(!u||s.current!==i.current)&&(s.current&&o?.unobserve(s.current),o?.observe(i.current),s.current=i.current)},[u,e.hidden]),(0,D.useEffect)(()=>()=>{s.current&&(o?.unobserve(s.current),s.current=null)},[]),(0,D.useEffect)(()=>{if(i.current){let f=c.current!==t,d=a.current!==e.sourcePosition,p=l.current!==e.targetPosition;(f||d||p)&&(c.current=t,a.current=e.sourcePosition,l.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),i}function ag({id:e,onClick:t,onMouseEnter:n,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:s,nodesDraggable:a,elementsSelectable:l,nodesConnectable:c,nodesFocusable:u,resizeObserver:f,noDragClassName:d,noPanClassName:p,disableKeyboardA11y:h,rfId:x,nodeTypes:w,nodeClickDistance:y,onError:v}){let{node:g,internals:b,isParent:E}=re(R=>{let W=R.nodeLookup.get(e),te=R.parentLookup.has(e);return{node:W,internals:W.internals,isParent:te}},le),S=g.type||"default",N=w?.[S]||ta[S];N===void 0&&(v?.("003",ge.error003(S)),S="default",N=w?.default||ta.default);let A=!!(g.draggable||a&&typeof g.draggable>"u"),P=!!(g.selectable||l&&typeof g.selectable>"u"),B=!!(g.connectable||c&&typeof g.connectable>"u"),T=!!(g.focusable||u&&typeof g.focusable>"u"),F=ae(),O=er(g),m=sg({node:g,nodeType:S,hasDimensions:O,resizeObserver:f}),_=Ea({nodeRef:m,disabled:g.hidden||!A,noDragClassName:d,handleSelector:g.dragHandle,nodeId:e,isSelectable:P,nodeClickDistance:y}),k=ka();if(g.hidden)return null;let C=xe(g),I=Qh(g),$=P||A||t||n||o||r,L=n?R=>n(R,{...b.userNode}):void 0,H=o?R=>o(R,{...b.userNode}):void 0,X=r?R=>r(R,{...b.userNode}):void 0,J=i?R=>i(R,{...b.userNode}):void 0,Z=s?R=>s(R,{...b.userNode}):void 0,q=R=>{let{selectNodesOnDrag:W,nodeDragThreshold:te}=F.getState();P&&(!W||!A||te>0)&&yr({id:e,store:F,nodeRef:m}),t&&t(R,{...b.userNode})},j=R=>{if(!(ir(R.nativeEvent)||h)){if(Yo.includes(R.key)&&P){let W=R.key==="Escape";yr({id:e,store:F,unselect:W,nodeRef:m})}else if(A&&g.selected&&Object.prototype.hasOwnProperty.call(Wn,R.key)){R.preventDefault();let{ariaLabelConfig:W}=F.getState();F.setState({ariaLiveMessage:W["node.a11yDescription.ariaLiveMessage"]({direction:R.key.replace("Arrow","").toLowerCase(),x:~~b.positionAbsolute.x,y:~~b.positionAbsolute.y})}),k({direction:Wn[R.key],factor:R.shiftKey?4:1})}}},Q=()=>{if(h||!m.current?.matches(":focus-visible"))return;let{transform:R,width:W,height:te,autoPanOnNodeFocus:ee,setCenter:U}=F.getState();if(!ee)return;In(new Map([[e,g]]),{x:0,y:0,width:W,height:te},R,!0).length>0||U(g.position.x+C.width/2,g.position.y+C.height/2,{zoom:R[2]})};return(0,z.jsx)("div",{className:ce(["react-flow__node",`react-flow__node-${S}`,{[p]:A},g.className,{selected:g.selected,selectable:P,parent:E,draggable:A,dragging:_}]),ref:m,style:{zIndex:b.z,transform:`translate(${b.positionAbsolute.x}px,${b.positionAbsolute.y}px)`,pointerEvents:$?"all":"none",visibility:O?"visible":"hidden",...g.style,...I},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:L,onMouseMove:H,onMouseLeave:X,onContextMenu:J,onClick:q,onDoubleClick:Z,onKeyDown:T?j:void 0,tabIndex:T?0:void 0,onFocus:T?Q:void 0,role:g.ariaRole??(T?"group":void 0),"aria-roledescription":"node","aria-describedby":h?void 0:`${ga}-${x}`,"aria-label":g.ariaLabel,...g.domAttributes,children:(0,z.jsx)(Bh,{value:e,children:(0,z.jsx)(N,{id:e,data:g.data,type:S,positionAbsoluteX:b.positionAbsolute.x,positionAbsoluteY:b.positionAbsolute.y,selected:g.selected??!1,selectable:P,draggable:A,deletable:g.deletable??!0,isConnectable:B,sourcePosition:g.sourcePosition,targetPosition:g.targetPosition,dragging:_,dragHandle:g.dragHandle,zIndex:b.z,parentId:g.parentId,...C})})})}var lg=(0,D.memo)(ag),cg=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Ia(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,onError:r}=re(cg,le),i=og(e.onlyRenderVisibleElements),s=ig();return(0,z.jsx)("div",{className:"react-flow__nodes",style:Kn,children:i.map(a=>(0,z.jsx)(lg,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:s,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}Ia.displayName="NodeRenderer";var ug=(0,D.memo)(Ia);function dg(e){return re((0,D.useCallback)(n=>{if(!e)return n.edges.map(r=>r.id);let o=[];if(n.width&&n.height)for(let r of n.edges){let i=n.nodeLookup.get(r.source),s=n.nodeLookup.get(r.target);i&&s&&ss({sourceNode:i,targetNode:s,width:n.width,height:n.height,transform:n.transform})&&o.push(r.id)}return o},[e]),le)}var fg=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,z.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},pg=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,z.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},oa={[bt.Arrow]:fg,[bt.ArrowClosed]:pg};function hg(e){let t=ae();return(0,D.useMemo)(()=>Object.prototype.hasOwnProperty.call(oa,e)?oa[e]:(t.getState().onError?.("009",ge.error009(e)),null),[e])}var gg=({id:e,type:t,color:n,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:s,orient:a="auto-start-reverse"})=>{let l=hg(t);return l?(0,z.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:a,refX:"0",refY:"0",children:(0,z.jsx)(l,{color:n,strokeWidth:s})}):null},Pa=({defaultColor:e,rfId:t})=>{let n=re(i=>i.edges),o=re(i=>i.defaultEdgeOptions),r=(0,D.useMemo)(()=>cs(n,{id:t,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[n,o,t,e]);return r.length?(0,z.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,z.jsx)("defs",{children:r.map(i=>(0,z.jsx)(gg,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};Pa.displayName="MarkerDefinitions";var mg=(0,D.memo)(Pa);function Da({x:e,y:t,label:n,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:s=[2,4],labelBgBorderRadius:a=2,children:l,className:c,...u}){let[f,d]=(0,D.useState)({x:1,y:0,width:0,height:0}),p=ce(["react-flow__edge-textwrapper",c]),h=(0,D.useRef)(null);return(0,D.useEffect)(()=>{if(h.current){let x=h.current.getBBox();d({x:x.x,y:x.y,width:x.width,height:x.height})}},[n]),n?(0,z.jsxs)("g",{transform:`translate(${e-f.width/2} ${t-f.height/2})`,className:p,visibility:f.width?"visible":"hidden",...u,children:[r&&(0,z.jsx)("rect",{width:f.width+2*s[0],x:-s[0],y:-s[1],height:f.height+2*s[1],className:"react-flow__edge-textbg",style:i,rx:a,ry:a}),(0,z.jsx)("text",{className:"react-flow__edge-text",y:f.height/2,dy:"0.3em",ref:h,style:o,children:n}),l]}):null}Da.displayName="EdgeText";var yg=(0,D.memo)(Da);function Un({path:e,labelX:t,labelY:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l,interactionWidth:c=20,...u}){return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{...u,d:e,fill:"none",className:ce(["react-flow__edge-path",u.className])}),c?(0,z.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,o&&ye(t)&&ye(n)?(0,z.jsx)(yg,{x:t,y:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l}):null]})}function ra({pos:e,x1:t,y1:n,x2:o,y2:r}){return e===K.Left||e===K.Right?[.5*(t+o),n]:[t,.5*(n+r)]}function za({sourceX:e,sourceY:t,sourcePosition:n=K.Bottom,targetX:o,targetY:r,targetPosition:i=K.Top}){let[s,a]=ra({pos:n,x1:e,y1:t,x2:o,y2:r}),[l,c]=ra({pos:i,x1:o,y1:r,x2:e,y2:t}),[u,f,d,p]=$n({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:s,sourceControlY:a,targetControlX:l,targetControlY:c});return[`M${e},${t} C${s},${a} ${l},${c} ${o},${r}`,u,f,d,p]}function Aa(e){return(0,D.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s,targetPosition:a,label:l,labelStyle:c,labelShowBg:u,labelBgStyle:f,labelBgPadding:d,labelBgBorderRadius:p,style:h,markerEnd:x,markerStart:w,interactionWidth:y})=>{let[v,g,b]=za({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a}),E=e.isInternal?void 0:t;return(0,z.jsx)(Un,{id:E,path:v,labelX:g,labelY:b,label:l,labelStyle:c,labelShowBg:u,labelBgStyle:f,labelBgPadding:d,labelBgBorderRadius:p,style:h,markerEnd:x,markerStart:w,interactionWidth:y})})}var wg=Aa({isInternal:!1}),$a=Aa({isInternal:!0});wg.displayName="SimpleBezierEdge";$a.displayName="SimpleBezierEdgeInternal";function Ta(e){return(0,D.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:u,labelBgBorderRadius:f,style:d,sourcePosition:p=K.Bottom,targetPosition:h=K.Top,markerEnd:x,markerStart:w,pathOptions:y,interactionWidth:v})=>{let[g,b,E]=Gt({sourceX:n,sourceY:o,sourcePosition:p,targetX:r,targetY:i,targetPosition:h,borderRadius:y?.borderRadius,offset:y?.offset,stepPosition:y?.stepPosition}),S=e.isInternal?void 0:t;return(0,z.jsx)(Un,{id:S,path:g,labelX:b,labelY:E,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:u,labelBgBorderRadius:f,style:d,markerEnd:x,markerStart:w,interactionWidth:v})})}var Ra=Ta({isInternal:!1}),Oa=Ta({isInternal:!0});Ra.displayName="SmoothStepEdge";Oa.displayName="SmoothStepEdgeInternal";function Ha(e){return(0,D.memo)(({id:t,...n})=>{let o=e.isInternal?void 0:t;return(0,z.jsx)(Ra,{...n,id:o,pathOptions:(0,D.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var xg=Ha({isInternal:!1}),La=Ha({isInternal:!0});xg.displayName="StepEdge";La.displayName="StepEdgeInternal";function Ba(e){return(0,D.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:u,labelBgBorderRadius:f,style:d,markerEnd:p,markerStart:h,interactionWidth:x})=>{let[w,y,v]=Rn({sourceX:n,sourceY:o,targetX:r,targetY:i}),g=e.isInternal?void 0:t;return(0,z.jsx)(Un,{id:g,path:w,labelX:y,labelY:v,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:u,labelBgBorderRadius:f,style:d,markerEnd:p,markerStart:h,interactionWidth:x})})}var bg=Ba({isInternal:!1}),Va=Ba({isInternal:!0});bg.displayName="StraightEdge";Va.displayName="StraightEdgeInternal";function Fa(e){return(0,D.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s=K.Bottom,targetPosition:a=K.Top,label:l,labelStyle:c,labelShowBg:u,labelBgStyle:f,labelBgPadding:d,labelBgBorderRadius:p,style:h,markerEnd:x,markerStart:w,pathOptions:y,interactionWidth:v})=>{let[g,b,E]=Tn({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a,curvature:y?.curvature}),S=e.isInternal?void 0:t;return(0,z.jsx)(Un,{id:S,path:g,labelX:b,labelY:E,label:l,labelStyle:c,labelShowBg:u,labelBgStyle:f,labelBgPadding:d,labelBgBorderRadius:p,style:h,markerEnd:x,markerStart:w,interactionWidth:v})})}var vg=Fa({isInternal:!1}),Xa=Fa({isInternal:!0});vg.displayName="BezierEdge";Xa.displayName="BezierEdgeInternal";var ia={default:Xa,straight:Va,step:La,smoothstep:Oa,simplebezier:$a},sa={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},_g=(e,t,n)=>n===K.Left?e-t:n===K.Right?e+t:e,Sg=(e,t,n)=>n===K.Top?e-t:n===K.Bottom?e+t:e,aa="react-flow__edgeupdater";function la({position:e,centerX:t,centerY:n,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:s,type:a}){return(0,z.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:s,className:ce([aa,`${aa}-${a}`]),cx:_g(t,o,e),cy:Sg(n,o,e),r:o,stroke:"transparent",fill:"transparent"})}function Eg({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:o,sourceY:r,targetX:i,targetY:s,sourcePosition:a,targetPosition:l,onReconnect:c,onReconnectStart:u,onReconnectEnd:f,setReconnecting:d,setUpdateHover:p}){let h=ae(),x=(b,E)=>{if(b.button!==0)return;let{autoPanOnConnect:S,domNode:N,connectionMode:A,connectionRadius:P,lib:B,onConnectStart:T,cancelConnection:F,nodeLookup:O,rfId:m,panBy:_,updateConnection:k}=h.getState(),C=E.type==="target",I=(H,X)=>{d(!1),f?.(H,n,E.type,X)},$=H=>c?.(n,H),L=(H,X)=>{d(!0),u?.(b,n,E.type),T?.(H,X)};Bn.onPointerDown(b.nativeEvent,{autoPanOnConnect:S,connectionMode:A,connectionRadius:P,domNode:N,handleId:E.id,nodeId:E.nodeId,nodeLookup:O,isTarget:C,edgeUpdaterType:E.type,lib:B,flowId:m,cancelConnection:F,panBy:_,isValidConnection:(...H)=>h.getState().isValidConnection?.(...H)??!0,onConnect:$,onConnectStart:L,onConnectEnd:(...H)=>h.getState().onConnectEnd?.(...H),onReconnectEnd:I,updateConnection:k,getTransform:()=>h.getState().transform,getFromHandle:()=>h.getState().connection.fromHandle,dragThreshold:h.getState().connectionDragThreshold,handleDomNode:b.currentTarget})},w=b=>x(b,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),y=b=>x(b,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),v=()=>p(!0),g=()=>p(!1);return(0,z.jsxs)(z.Fragment,{children:[(e===!0||e==="source")&&(0,z.jsx)(la,{position:a,centerX:o,centerY:r,radius:t,onMouseDown:w,onMouseEnter:v,onMouseOut:g,type:"source"}),(e===!0||e==="target")&&(0,z.jsx)(la,{position:l,centerX:i,centerY:s,radius:t,onMouseDown:y,onMouseEnter:v,onMouseOut:g,type:"target"})]})}function kg({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,reconnectRadius:u,onReconnect:f,onReconnectStart:d,onReconnectEnd:p,rfId:h,edgeTypes:x,noPanClassName:w,onError:y,disableKeyboardA11y:v}){let g=re(U=>U.edgeLookup.get(e)),b=re(U=>U.defaultEdgeOptions);g=b?{...b,...g}:g;let E=g.type||"default",S=x?.[E]||ia[E];S===void 0&&(y?.("011",ge.error011(E)),E="default",S=x?.default||ia.default);let N=!!(g.focusable||t&&typeof g.focusable>"u"),A=typeof f<"u"&&(g.reconnectable||n&&typeof g.reconnectable>"u"),P=!!(g.selectable||o&&typeof g.selectable>"u"),B=(0,D.useRef)(null),[T,F]=(0,D.useState)(!1),[O,m]=(0,D.useState)(!1),_=ae(),{zIndex:k=g.zIndex,sourceX:C,sourceY:I,targetX:$,targetY:L,sourcePosition:H,targetPosition:X}=re((0,D.useCallback)(U=>{let G=U.nodeLookup.get(g.source),ne=U.nodeLookup.get(g.target);if(!G||!ne)return sa;let M=ls({id:e,sourceNode:G,targetNode:ne,sourceHandle:g.sourceHandle||null,targetHandle:g.targetHandle||null,connectionMode:U.connectionMode,onError:y}),Y=is({selected:g.selected,zIndex:g.zIndex,sourceNode:G,targetNode:ne,elevateOnSelect:U.elevateEdgesOnSelect,zIndexMode:U.zIndexMode});return{...M||sa,zIndex:Y}},[g.source,g.target,g.sourceHandle,g.targetHandle,g.selected,g.zIndex,y]),le),J=(0,D.useMemo)(()=>g.markerStart?`url('#${On(g.markerStart,h)}')`:void 0,[g.markerStart,h]),Z=(0,D.useMemo)(()=>g.markerEnd?`url('#${On(g.markerEnd,h)}')`:void 0,[g.markerEnd,h]);if(g.hidden||C===null||I===null||$===null||L===null)return null;let q=U=>{let{addSelectedEdges:G,unselectNodesAndEdges:ne,multiSelectionActive:M}=_.getState();P&&(_.setState({nodesSelectionActive:!1}),g.selected&&M?(ne({nodes:[],edges:[g]}),B.current?.blur()):G([e])),r&&r(U,g)},j=i?U=>{i(U,{...g})}:void 0,Q=s?U=>{s(U,{...g})}:void 0,R=a?U=>{a(U,{...g})}:void 0,W=l?U=>{l(U,{...g})}:void 0,te=c?U=>{c(U,{...g})}:void 0,ee=U=>{if(!v&&Yo.includes(U.key)&&P){let{unselectNodesAndEdges:G,addSelectedEdges:ne}=_.getState();U.key==="Escape"?(B.current?.blur(),G({edges:[g]})):ne([e])}};return(0,z.jsx)("svg",{style:{zIndex:k},children:(0,z.jsxs)("g",{className:ce(["react-flow__edge",`react-flow__edge-${E}`,g.className,w,{selected:g.selected,animated:g.animated,inactive:!P&&!r,updating:T,selectable:P}]),onClick:q,onDoubleClick:j,onContextMenu:Q,onMouseEnter:R,onMouseMove:W,onMouseLeave:te,onKeyDown:N?ee:void 0,tabIndex:N?0:void 0,role:g.ariaRole??(N?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":g.ariaLabel===null?void 0:g.ariaLabel||`Edge from ${g.source} to ${g.target}`,"aria-describedby":N?`${ma}-${h}`:void 0,ref:B,...g.domAttributes,children:[!O&&(0,z.jsx)(S,{id:e,source:g.source,target:g.target,type:g.type,selected:g.selected,animated:g.animated,selectable:P,deletable:g.deletable??!0,label:g.label,labelStyle:g.labelStyle,labelShowBg:g.labelShowBg,labelBgStyle:g.labelBgStyle,labelBgPadding:g.labelBgPadding,labelBgBorderRadius:g.labelBgBorderRadius,sourceX:C,sourceY:I,targetX:$,targetY:L,sourcePosition:H,targetPosition:X,data:g.data,style:g.style,sourceHandleId:g.sourceHandle,targetHandleId:g.targetHandle,markerStart:J,markerEnd:Z,pathOptions:"pathOptions"in g?g.pathOptions:void 0,interactionWidth:g.interactionWidth}),A&&(0,z.jsx)(Eg,{edge:g,isReconnectable:A,reconnectRadius:u,onReconnect:f,onReconnectStart:d,onReconnectEnd:p,sourceX:C,sourceY:I,targetX:$,targetY:L,sourcePosition:H,targetPosition:X,setUpdateHover:F,setReconnecting:m})]})})}var Ng=(0,D.memo)(kg),Cg=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Ya({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:s,onEdgeMouseEnter:a,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:u,reconnectRadius:f,onEdgeDoubleClick:d,onReconnectStart:p,onReconnectEnd:h,disableKeyboardA11y:x}){let{edgesFocusable:w,edgesReconnectable:y,elementsSelectable:v,onError:g}=re(Cg,le),b=dg(t);return(0,z.jsxs)("div",{className:"react-flow__edges",children:[(0,z.jsx)(mg,{defaultColor:e,rfId:n}),b.map(E=>(0,z.jsx)(Ng,{id:E,edgesFocusable:w,edgesReconnectable:y,elementsSelectable:v,noPanClassName:r,onReconnect:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,onClick:u,reconnectRadius:f,onDoubleClick:d,onReconnectStart:p,onReconnectEnd:h,rfId:n,onError:g,edgeTypes:o,disableKeyboardA11y:x},E))]})}Ya.displayName="EdgeRenderer";var Mg=(0,D.memo)(Ya),ca=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function Ig({children:e}){let t=ae(),n=(0,D.useRef)(null),[o]=(0,D.useState)(()=>t.getState().transform);return _a(()=>{let r=null,i=()=>{let s=t.getState().transform;r&&s[0]===r[0]&&s[1]===r[1]&&s[2]===r[2]||(r=s,n.current&&(n.current.style.transform=ca(s)))};return i(),t.subscribe(i)},[t]),(0,z.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:ca(o)},children:e})}function Pg(e){let t=Jt(),n=(0,D.useRef)(!1);(0,D.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var Dg=e=>e.panZoom?.syncViewport;function zg(e){let t=re(Dg),n=ae();return(0,D.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function ua(e){return e.connection.inProgress?{...e.connection,to:Nt(e.connection.to,e.transform)}:{...e.connection}}function Ag(e){return e?n=>{let o=ua(n);return e(o)}:ua}function $g(e){let t=Ag(e);return re(t,le)}var Tg=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function Rg({containerStyle:e,style:t,type:n,component:o}){let{nodesConnectable:r,width:i,height:s,isValid:a,inProgress:l}=re(Tg,le);return!(i&&r&&l)?null:(0,z.jsx)("svg",{style:e,width:i,height:s,className:"react-flow__connectionline react-flow__container",children:(0,z.jsx)("g",{className:ce(["react-flow__connection",or(a)]),children:(0,z.jsx)(Wa,{style:t,type:n,CustomComponent:o,isValid:a})})})}var Wa=({style:e,type:t=Me.Bezier,CustomComponent:n,isValid:o})=>{let{inProgress:r,from:i,fromNode:s,fromHandle:a,fromPosition:l,to:c,toNode:u,toHandle:f,toPosition:d,pointer:p}=$g();if(!r)return;if(n)return(0,z.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:s,fromHandle:a,fromX:i.x,fromY:i.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:d,connectionStatus:or(o),toNode:u,toHandle:f,pointer:p});let h="",x={sourceX:i.x,sourceY:i.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:d};switch(t){case Me.Bezier:[h]=Tn(x);break;case Me.SimpleBezier:[h]=za(x);break;case Me.Step:[h]=Gt({...x,borderRadius:0});break;case Me.SmoothStep:[h]=Gt(x);break;default:[h]=Rn(x)}return(0,z.jsx)("path",{d:h,fill:"none",className:"react-flow__connection-path",style:e})};Wa.displayName="ConnectionLine";var Og={};function da(e=Og){let t=(0,D.useRef)(e),n=ae();(0,D.useEffect)(()=>{},[e])}function Hg(){let e=ae(),t=(0,D.useRef)(!1);(0,D.useEffect)(()=>{},[])}function Za({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:u,onSelectionContextMenu:f,onSelectionStart:d,onSelectionEnd:p,connectionLineType:h,connectionLineStyle:x,connectionLineComponent:w,connectionLineContainerStyle:y,selectionKeyCode:v,selectionOnDrag:g,selectionMode:b,multiSelectionKeyCode:E,panActivationKeyCode:S,zoomActivationKeyCode:N,deleteKeyCode:A,onlyRenderVisibleElements:P,elementsSelectable:B,defaultViewport:T,translateExtent:F,minZoom:O,maxZoom:m,preventScrolling:_,defaultMarkerColor:k,zoomOnScroll:C,zoomOnPinch:I,panOnScroll:$,panOnScrollSpeed:L,panOnScrollMode:H,zoomOnDoubleClick:X,panOnDrag:J,autoPanOnSelection:Z,onPaneClick:q,onPaneMouseEnter:j,onPaneMouseMove:Q,onPaneMouseLeave:R,onPaneScroll:W,onPaneContextMenu:te,paneClickDistance:ee,nodeClickDistance:U,onEdgeContextMenu:G,onEdgeMouseEnter:ne,onEdgeMouseMove:M,onEdgeMouseLeave:Y,reconnectRadius:ie,onReconnect:se,onReconnectStart:me,onReconnectEnd:Ee,noDragClassName:Ie,noWheelClassName:Pt,noPanClassName:qe,disableKeyboardA11y:Ke,nodeExtent:be,rfId:Pe,viewport:De,onViewportChange:Ue,nodesDraggable:Jn}){return da(e),da(t),Hg(),Pg(n),zg(De),(0,z.jsx)(tg,{onPaneClick:q,onPaneMouseEnter:j,onPaneMouseMove:Q,onPaneMouseLeave:R,onPaneContextMenu:te,onPaneScroll:W,paneClickDistance:ee,deleteKeyCode:A,selectionKeyCode:v,selectionOnDrag:g,selectionMode:b,onSelectionStart:d,onSelectionEnd:p,multiSelectionKeyCode:E,panActivationKeyCode:S,zoomActivationKeyCode:N,elementsSelectable:B,zoomOnScroll:C,zoomOnPinch:I,zoomOnDoubleClick:X,panOnScroll:$,panOnScrollSpeed:L,panOnScrollMode:H,panOnDrag:J,autoPanOnSelection:Z,defaultViewport:T,translateExtent:F,minZoom:O,maxZoom:m,onSelectionContextMenu:f,preventScrolling:_,noDragClassName:Ie,noWheelClassName:Pt,noPanClassName:qe,disableKeyboardA11y:Ke,onViewportChange:Ue,isControlledViewport:!!De,children:(0,z.jsxs)(Ig,{children:[(0,z.jsx)(Mg,{edgeTypes:t,onEdgeClick:r,onEdgeDoubleClick:s,onReconnect:se,onReconnectStart:me,onReconnectEnd:Ee,onlyRenderVisibleElements:P,onEdgeContextMenu:G,onEdgeMouseEnter:ne,onEdgeMouseMove:M,onEdgeMouseLeave:Y,reconnectRadius:ie,defaultMarkerColor:k,noPanClassName:qe,disableKeyboardA11y:Ke,rfId:Pe}),(0,z.jsx)(Rg,{style:x,type:h,component:w,containerStyle:y}),(0,z.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,z.jsx)(ug,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:u,nodeClickDistance:U,onlyRenderVisibleElements:P,noPanClassName:qe,noDragClassName:Ie,disableKeyboardA11y:Ke,nodeExtent:be,rfId:Pe,nodesDraggable:Jn}),(0,z.jsx)("div",{className:"react-flow__viewport-portal"})]})})}Za.displayName="GraphView";var Lg=(0,D.memo)(Za),Bg=jo("React Flow","https://reactflow.dev/"),fa=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l=.5,maxZoom:c=2,nodeOrigin:u,nodeExtent:f,zIndexMode:d="basic"}={})=>{let p=new Map,h=new Map,x=new Map,w=new Map,y=o??t??[],v=n??e??[],g=u??[0,0],b=f??_t;fr(x,w,y);let{nodesInitialized:E}=Hn(v,p,h,{nodeOrigin:g,nodeExtent:b,zIndexMode:d}),S=[0,0,1];if(s&&r&&i){let N=St(p,{filter:T=>!!((T.width||T.initialWidth)&&(T.height||T.initialHeight))}),{x:A,y:P,zoom:B}=Ut(N,r,i,l,c,a?.padding??.1);S=[A,P,B]}return{rfId:"1",width:r??0,height:i??0,transform:S,nodes:v,nodesInitialized:E,nodeLookup:p,parentLookup:h,edges:y,edgeLookup:w,connectionLookup:x,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:_t,nodeExtent:b,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:Fe.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:g,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:s??!1,fitViewOptions:a,fitViewResolver:null,connection:{...Zo},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:Bg,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:Wo,zIndexMode:d,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},Vg=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:u,nodeExtent:f,zIndexMode:d})=>Vs((p,h)=>{async function x(){let{nodeLookup:w,panZoom:y,fitViewOptions:v,fitViewResolver:g,width:b,height:E,minZoom:S,maxZoom:N}=h();y&&(await ji({nodes:w,width:b,height:E,panZoom:y,minZoom:S,maxZoom:N},v),g?.resolve(!0),p({fitViewResolver:null}))}return{...fa({nodes:e,edges:t,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:u,nodeExtent:f,defaultNodes:n,defaultEdges:o,zIndexMode:d}),setNodes:w=>{let{nodeLookup:y,parentLookup:v,nodeOrigin:g,nodeExtent:b,elevateNodesOnSelect:E,fitViewQueued:S,zIndexMode:N,nodesSelectionActive:A}=h(),{nodesInitialized:P,hasSelectedNodes:B}=Hn(w,y,v,{nodeOrigin:g,nodeExtent:b,elevateNodesOnSelect:E,checkEquality:!0,zIndexMode:N}),T=A&&B;S&&P?(x(),p({nodes:w,nodesInitialized:P,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:T})):p({nodes:w,nodesInitialized:P,nodesSelectionActive:T})},setEdges:w=>{let{connectionLookup:y,edgeLookup:v}=h();fr(y,v,w),p({edges:w})},setDefaultNodesAndEdges:(w,y)=>{if(w){let{setNodes:v}=h();v(w),p({hasDefaultNodes:!0})}if(y){let{setEdges:v}=h();v(y),p({hasDefaultEdges:!0})}},updateNodeInternals:w=>{let{triggerNodeChanges:y,nodeLookup:v,parentLookup:g,domNode:b,nodeOrigin:E,nodeExtent:S,debug:N,fitViewQueued:A,zIndexMode:P}=h(),{changes:B,updatedInternals:T}=ps(w,v,g,b,E,S,P);T&&(ds(v,g,{nodeOrigin:E,nodeExtent:S,zIndexMode:P}),A?(x(),p({fitViewQueued:!1,fitViewOptions:void 0})):p({}),B?.length>0&&(N&&console.log("React Flow: trigger node changes",B),y?.(B)))},updateNodePositions:(w,y=!1)=>{let v=[],g=[],{nodeLookup:b,triggerNodeChanges:E,connection:S,updateConnection:N,onNodesChangeMiddlewareMap:A}=h();for(let[P,B]of w){let T=b.get(P),F=!!(T?.expandParent&&T?.parentId&&B?.position),O={id:P,type:"position",position:F?{x:Math.max(0,B.position.x),y:Math.max(0,B.position.y)}:B.position,dragging:y};if(T&&S.inProgress&&S.fromNode.id===T.id){let m=Xe(T,S.fromHandle,K.Left,!0);N({...S,from:m})}F&&T.parentId&&v.push({id:P,parentId:T.parentId,rect:{...B.internals.positionAbsolute,width:B.measured.width??0,height:B.measured.height??0}}),g.push(O)}if(v.length>0){let{parentLookup:P,nodeOrigin:B}=h(),T=Ln(v,b,P,B);g.push(...T)}for(let P of A.values())g=P(g);E(g)},triggerNodeChanges:w=>{let{onNodesChange:y,setNodes:v,nodes:g,hasDefaultNodes:b,debug:E}=h();if(w?.length){if(b){let S=xa(w,g);v(S)}E&&console.log("React Flow: trigger node changes",w),y?.(w)}},triggerEdgeChanges:w=>{let{onEdgesChange:y,setEdges:v,edges:g,hasDefaultEdges:b,debug:E}=h();if(w?.length){if(b){let S=ba(w,g);v(S)}E&&console.log("React Flow: trigger edge changes",w),y?.(w)}},addSelectedNodes:w=>{let{multiSelectionActive:y,edgeLookup:v,nodeLookup:g,triggerNodeChanges:b,triggerEdgeChanges:E}=h();if(y){let S=w.map(N=>lt(N,!0));b(S);return}b(It(g,new Set([...w]))),E(It(v))},addSelectedEdges:w=>{let{multiSelectionActive:y,edgeLookup:v,nodeLookup:g,triggerNodeChanges:b,triggerEdgeChanges:E}=h();if(y){let S=w.map(N=>lt(N,!0));E(S);return}E(It(v,new Set([...w]))),b(It(g,new Set))},unselectNodesAndEdges:({nodes:w,edges:y}={})=>{let{edges:v,nodes:g,nodeLookup:b,triggerNodeChanges:E,triggerEdgeChanges:S}=h(),N=w||g,A=y||v,P=[];for(let T of N)T.selected&&P.push(lt(T.id,!1));let B=[];for(let T of A)T.selected&&B.push(lt(T.id,!1));E(P),S(B)},setMinZoom:w=>{let{panZoom:y,maxZoom:v}=h();y?.setScaleExtent([w,v]),p({minZoom:w})},setMaxZoom:w=>{let{panZoom:y,minZoom:v}=h();y?.setScaleExtent([v,w]),p({maxZoom:w})},setTranslateExtent:w=>{h().panZoom?.setTranslateExtent(w),p({translateExtent:w})},resetSelectedElements:()=>{let{edges:w,nodes:y,triggerNodeChanges:v,triggerEdgeChanges:g,elementsSelectable:b}=h();if(!b)return;let E=y.reduce((N,A)=>A.selected?[...N,lt(A.id,!1)]:N,[]),S=w.reduce((N,A)=>A.selected?[...N,lt(A.id,!1)]:N,[]);v(E),g(S)},setNodeExtent:w=>{let{nodes:y,nodeLookup:v,parentLookup:g,nodeOrigin:b,elevateNodesOnSelect:E,nodeExtent:S,zIndexMode:N}=h();w[0][0]===S[0][0]&&w[0][1]===S[0][1]&&w[1][0]===S[1][0]&&w[1][1]===S[1][1]||(Hn(y,v,g,{nodeOrigin:b,nodeExtent:w,elevateNodesOnSelect:E,checkEquality:!1,zIndexMode:N}),p({nodeExtent:w}))},panBy:w=>{let{transform:y,width:v,height:g,panZoom:b,translateExtent:E}=h();return hs({delta:w,panZoom:b,transform:y,translateExtent:E,width:v,height:g})},setCenter:async(w,y,v)=>{let{width:g,height:b,maxZoom:E,panZoom:S}=h();if(!S)return!1;let N=typeof v?.zoom<"u"?v.zoom:E;return await S.setViewport({x:g/2-w*N,y:b/2-y*N,zoom:N},{duration:v?.duration,ease:v?.ease,interpolate:v?.interpolate}),!0},cancelConnection:()=>{p({connection:{...Zo}})},updateConnection:w=>{p({connection:w})},reset:()=>p({...fa()})}},Object.is);function br({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:s,initialMaxZoom:a,initialFitViewOptions:l,fitView:c,nodeOrigin:u,nodeExtent:f,zIndexMode:d,children:p}){let[h]=(0,D.useState)(()=>Vg({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:c,minZoom:s,maxZoom:a,fitViewOptions:l,nodeOrigin:u,nodeExtent:f,zIndexMode:d}));return(0,z.jsx)(rh,{value:h,children:(0,z.jsx)(Ch,{children:(0,z.jsx)(Fh,{children:p})})})}function Fg({children:e,nodes:t,edges:n,defaultNodes:o,defaultEdges:r,width:i,height:s,fitView:a,fitViewOptions:l,minZoom:c,maxZoom:u,nodeOrigin:f,nodeExtent:d,zIndexMode:p}){return(0,D.useContext)(Zn)?(0,z.jsx)(z.Fragment,{children:e}):(0,z.jsx)(br,{initialNodes:t,initialEdges:n,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:s,fitView:a,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:u,nodeOrigin:f,nodeExtent:d,zIndexMode:p,children:e})}var Xg={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function Yg({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:s,onNodeClick:a,onEdgeClick:l,onInit:c,onMove:u,onMoveStart:f,onMoveEnd:d,onConnect:p,onConnectStart:h,onConnectEnd:x,onClickConnectStart:w,onClickConnectEnd:y,onNodeMouseEnter:v,onNodeMouseMove:g,onNodeMouseLeave:b,onNodeContextMenu:E,onNodeDoubleClick:S,onNodeDragStart:N,onNodeDrag:A,onNodeDragStop:P,onNodesDelete:B,onEdgesDelete:T,onDelete:F,onSelectionChange:O,onSelectionDragStart:m,onSelectionDrag:_,onSelectionDragStop:k,onSelectionContextMenu:C,onSelectionStart:I,onSelectionEnd:$,onBeforeDelete:L,connectionMode:H,connectionLineType:X=Me.Bezier,connectionLineStyle:J,connectionLineComponent:Z,connectionLineContainerStyle:q,deleteKeyCode:j="Backspace",selectionKeyCode:Q="Shift",selectionOnDrag:R=!1,selectionMode:W=rt.Full,panActivationKeyCode:te="Space",multiSelectionKeyCode:ee=Ct()?"Meta":"Control",zoomActivationKeyCode:U=Ct()?"Meta":"Control",snapToGrid:G,snapGrid:ne,onlyRenderVisibleElements:M=!1,selectNodesOnDrag:Y,nodesDraggable:ie,autoPanOnNodeFocus:se,nodesConnectable:me,nodesFocusable:Ee,nodeOrigin:Ie=ya,edgesFocusable:Pt,edgesReconnectable:qe,elementsSelectable:Ke=!0,defaultViewport:be=yh,minZoom:Pe=.5,maxZoom:De=2,translateExtent:Ue=_t,preventScrolling:Jn=!0,nodeExtent:jn,defaultMarkerColor:ul="#b1b1b7",zoomOnScroll:dl=!0,zoomOnPinch:fl=!0,panOnScroll:pl=!1,panOnScrollSpeed:hl=.5,panOnScrollMode:gl=Oe.Free,zoomOnDoubleClick:ml=!0,panOnDrag:yl=!0,onPaneClick:wl,onPaneMouseEnter:xl,onPaneMouseMove:bl,onPaneMouseLeave:vl,onPaneScroll:_l,onPaneContextMenu:Sl,paneClickDistance:El=1,nodeClickDistance:kl=0,children:Nl,onReconnect:Cl,onReconnectStart:Ml,onReconnectEnd:Il,onEdgeContextMenu:Pl,onEdgeDoubleClick:Dl,onEdgeMouseEnter:zl,onEdgeMouseMove:Al,onEdgeMouseLeave:$l,reconnectRadius:Tl=10,onNodesChange:Rl,onEdgesChange:Ol,noDragClassName:Hl="nodrag",noWheelClassName:Ll="nowheel",noPanClassName:Sr="nopan",fitView:Er,fitViewOptions:kr,connectOnClick:Bl,attributionPosition:Vl,proOptions:Fl,defaultEdgeOptions:Xl,elevateNodesOnSelect:Yl=!0,elevateEdgesOnSelect:Wl=!1,disableKeyboardA11y:Nr=!1,autoPanOnConnect:Zl,autoPanOnNodeDrag:ql,autoPanOnSelection:Kl=!0,autoPanSpeed:Ul,connectionRadius:Gl,isValidConnection:Ql,onError:Jl,style:jl,id:Cr,nodeDragThreshold:ec,connectionDragThreshold:tc,viewport:nc,onViewportChange:oc,width:rc,height:ic,colorMode:sc="light",debug:ac,onScroll:Mr,ariaLabelConfig:lc,zIndexMode:Ir="basic",...cc},uc){let eo=Cr||"1",dc=vh(sc),fc=(0,D.useCallback)(Pr=>{Pr.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),Mr?.(Pr)},[Mr]);return(0,z.jsx)("div",{"data-testid":"rf__wrapper",...cc,onScroll:fc,style:{...jl,...Xg},ref:uc,className:ce(["react-flow",r,dc]),id:Cr,role:"application",children:(0,z.jsxs)(Fg,{nodes:e,edges:t,width:rc,height:ic,fitView:Er,fitViewOptions:kr,minZoom:Pe,maxZoom:De,nodeOrigin:Ie,nodeExtent:jn,zIndexMode:Ir,children:[(0,z.jsx)(bh,{nodes:e,edges:t,defaultNodes:n,defaultEdges:o,onConnect:p,onConnectStart:h,onConnectEnd:x,onClickConnectStart:w,onClickConnectEnd:y,nodesDraggable:ie,autoPanOnNodeFocus:se,nodesConnectable:me,nodesFocusable:Ee,edgesFocusable:Pt,edgesReconnectable:qe,elementsSelectable:Ke,elevateNodesOnSelect:Yl,elevateEdgesOnSelect:Wl,minZoom:Pe,maxZoom:De,nodeExtent:jn,onNodesChange:Rl,onEdgesChange:Ol,snapToGrid:G,snapGrid:ne,connectionMode:H,translateExtent:Ue,connectOnClick:Bl,defaultEdgeOptions:Xl,fitView:Er,fitViewOptions:kr,onNodesDelete:B,onEdgesDelete:T,onDelete:F,onNodeDragStart:N,onNodeDrag:A,onNodeDragStop:P,onSelectionDrag:_,onSelectionDragStart:m,onSelectionDragStop:k,onMove:u,onMoveStart:f,onMoveEnd:d,noPanClassName:Sr,nodeOrigin:Ie,rfId:eo,autoPanOnConnect:Zl,autoPanOnNodeDrag:ql,autoPanSpeed:Ul,onError:Jl,connectionRadius:Gl,isValidConnection:Ql,selectNodesOnDrag:Y,nodeDragThreshold:ec,connectionDragThreshold:tc,onBeforeDelete:L,debug:ac,ariaLabelConfig:lc,zIndexMode:Ir}),(0,z.jsx)(Lg,{onInit:c,onNodeClick:a,onEdgeClick:l,onNodeMouseEnter:v,onNodeMouseMove:g,onNodeMouseLeave:b,onNodeContextMenu:E,onNodeDoubleClick:S,nodeTypes:i,edgeTypes:s,connectionLineType:X,connectionLineStyle:J,connectionLineComponent:Z,connectionLineContainerStyle:q,selectionKeyCode:Q,selectionOnDrag:R,selectionMode:W,deleteKeyCode:j,multiSelectionKeyCode:ee,panActivationKeyCode:te,zoomActivationKeyCode:U,onlyRenderVisibleElements:M,defaultViewport:be,translateExtent:Ue,minZoom:Pe,maxZoom:De,preventScrolling:Jn,zoomOnScroll:dl,zoomOnPinch:fl,zoomOnDoubleClick:ml,panOnScroll:pl,panOnScrollSpeed:hl,panOnScrollMode:gl,panOnDrag:yl,autoPanOnSelection:Kl,onPaneClick:wl,onPaneMouseEnter:xl,onPaneMouseMove:bl,onPaneMouseLeave:vl,onPaneScroll:_l,onPaneContextMenu:Sl,paneClickDistance:El,nodeClickDistance:kl,onSelectionContextMenu:C,onSelectionStart:I,onSelectionEnd:$,onReconnect:Cl,onReconnectStart:Ml,onReconnectEnd:Il,onEdgeContextMenu:Pl,onEdgeDoubleClick:Dl,onEdgeMouseEnter:zl,onEdgeMouseMove:Al,onEdgeMouseLeave:$l,reconnectRadius:Tl,defaultMarkerColor:ul,noDragClassName:Hl,noWheelClassName:Ll,noPanClassName:Sr,rfId:eo,disableKeyboardA11y:Nr,nodeExtent:jn,viewport:nc,onViewportChange:oc,nodesDraggable:ie}),(0,z.jsx)(mh,{onSelectionChange:O}),Nl,(0,z.jsx)(dh,{proOptions:Fl,position:Vl}),(0,z.jsx)(uh,{rfId:eo,disableKeyboardA11y:Nr})]})})}var qa=va(Yg);function Ka(e){let[t,n]=(0,D.useState)(e),o=(0,D.useCallback)(r=>n(i=>xa(r,i)),[]);return[t,n,o]}function Ua(e){let[t,n]=(0,D.useState)(e),o=(0,D.useCallback)(r=>n(i=>ba(r,i)),[]);return[t,n,o]}var e0=ge.error014();function Wg({dimensions:e,lineWidth:t,variant:n,className:o}){return(0,z.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:ce(["react-flow__background-pattern",n,o])})}function Zg({radius:e,className:t}){return(0,z.jsx)("circle",{cx:e,cy:e,r:e,className:ce(["react-flow__background-pattern","dots",t])})}var We;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(We||(We={}));var qg={[We.Dots]:1,[We.Lines]:1,[We.Cross]:6},Kg=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Ga({id:e,variant:t=We.Dots,gap:n=20,size:o,lineWidth:r=1,offset:i=0,color:s,bgColor:a,style:l,className:c,patternClassName:u}){let f=(0,D.useRef)(null),{transform:d,patternId:p}=re(Kg,le),h=o||qg[t],x=t===We.Dots,w=t===We.Cross,y=Array.isArray(n)?n:[n,n],v=[y[0]*d[2]||1,y[1]*d[2]||1],g=h*d[2],b=Array.isArray(i)?i:[i,i],E=w?[g,g]:v,S=[b[0]*d[2]+E[0]/2,b[1]*d[2]+E[1]/2],N=`${p}${e||""}`;return(0,z.jsxs)("svg",{className:ce(["react-flow__background",c]),style:{...l,...Kn,"--xy-background-color-props":a,"--xy-background-pattern-color-props":s},ref:f,"data-testid":"rf__background",children:[(0,z.jsx)("pattern",{id:N,x:d[0]%v[0],y:d[1]%v[1],width:v[0],height:v[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${S[0]},-${S[1]})`,children:x?(0,z.jsx)(Zg,{radius:g/2,className:u}):(0,z.jsx)(Wg,{dimensions:E,lineWidth:r,variant:t,className:u})}),(0,z.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${N})`})]})}Ga.displayName="Background";var Qa=(0,D.memo)(Ga);function Ug(){return(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,z.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function Gg(){return(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,z.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function Qg(){return(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,z.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function Jg(){return(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,z.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function jg(){return(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,z.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function Yn({children:e,className:t,...n}){return(0,z.jsx)("button",{type:"button",className:ce(["react-flow__controls-button",t]),...n,children:e})}var em=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Ja({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:s,onFitView:a,onInteractiveChange:l,className:c,children:u,position:f="bottom-left",orientation:d="vertical","aria-label":p}){let h=ae(),{isInteractive:x,minZoomReached:w,maxZoomReached:y,ariaLabelConfig:v}=re(em,le),{zoomIn:g,zoomOut:b,fitView:E}=Jt(),S=()=>{g(),i?.()},N=()=>{b(),s?.()},A=()=>{E(r),a?.()},P=()=>{h.setState({nodesDraggable:!x,nodesConnectable:!x,elementsSelectable:!x}),l?.(!x)};return(0,z.jsxs)(qn,{className:ce(["react-flow__controls",d==="horizontal"?"horizontal":"vertical",c]),position:f,style:e,"data-testid":"rf__controls","aria-label":p??v["controls.ariaLabel"],children:[t&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Yn,{onClick:S,className:"react-flow__controls-zoomin",title:v["controls.zoomIn.ariaLabel"],"aria-label":v["controls.zoomIn.ariaLabel"],disabled:y,children:(0,z.jsx)(Ug,{})}),(0,z.jsx)(Yn,{onClick:N,className:"react-flow__controls-zoomout",title:v["controls.zoomOut.ariaLabel"],"aria-label":v["controls.zoomOut.ariaLabel"],disabled:w,children:(0,z.jsx)(Gg,{})})]}),n&&(0,z.jsx)(Yn,{className:"react-flow__controls-fitview",onClick:A,title:v["controls.fitView.ariaLabel"],"aria-label":v["controls.fitView.ariaLabel"],children:(0,z.jsx)(Qg,{})}),o&&(0,z.jsx)(Yn,{className:"react-flow__controls-interactive",onClick:P,title:v["controls.interactive.ariaLabel"],"aria-label":v["controls.interactive.ariaLabel"],children:x?(0,z.jsx)(jg,{}):(0,z.jsx)(Jg,{})}),u]})}Ja.displayName="Controls";var ja=(0,D.memo)(Ja);function tm({id:e,x:t,y:n,width:o,height:r,style:i,color:s,strokeColor:a,strokeWidth:l,className:c,borderRadius:u,shapeRendering:f,selected:d,onClick:p}){let{background:h,backgroundColor:x}=i||{},w=s||h||x;return(0,z.jsx)("rect",{className:ce(["react-flow__minimap-node",{selected:d},c]),x:t,y:n,rx:u,ry:u,width:o,height:r,style:{fill:w,stroke:a,strokeWidth:l},shapeRendering:f,onClick:p?y=>p(y,e):void 0})}var nm=(0,D.memo)(tm),om=e=>e.nodes.map(t=>t.id),mr=e=>e instanceof Function?e:()=>e;function rm({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=nm,onClick:s}){let a=re(om,le),l=mr(t),c=mr(e),u=mr(n),f=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,z.jsx)(z.Fragment,{children:a.map(d=>(0,z.jsx)(sm,{id:d,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:u,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:s,shapeRendering:f},d))})}function im({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:s,NodeComponent:a,onClick:l}){let{node:c,x:u,y:f,width:d,height:p}=re(h=>{let x=h.nodeLookup.get(e);if(!x)return{node:void 0,x:0,y:0,width:0,height:0};let w=x.internals.userNode,{x:y,y:v}=x.internals.positionAbsolute,{width:g,height:b}=xe(w);return{node:w,x:y,y:v,width:g,height:b}},le);return!c||c.hidden||!er(c)?null:(0,z.jsx)(a,{x:u,y:f,width:d,height:p,style:c.style,selected:!!c.selected,className:o(c),color:t(c),borderRadius:r,strokeColor:n(c),strokeWidth:i,shapeRendering:s,onClick:l,id:c.id})}var sm=(0,D.memo)(im),am=(0,D.memo)(rm),lm=200,cm=150,um=e=>!e.hidden,dm=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let o of e.nodeLookup.values())if(!o.hidden){n=!0;break}return{viewBB:t,boundingRect:n?Qo(St(e.nodeLookup,{filter:um}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},pa=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,fm=(e,t)=>pa(e.viewBB,t.viewBB)&&pa(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,pm="react-flow__minimap-desc";function el({style:e,className:t,nodeStrokeColor:n,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:s,nodeComponent:a,bgColor:l,maskColor:c,maskStrokeColor:u,maskStrokeWidth:f,position:d="bottom-right",onClick:p,onNodeClick:h,pannable:x=!1,zoomable:w=!1,ariaLabel:y,inversePan:v,zoomStep:g=1,offsetScale:b=5}){let E=ae(),S=(0,D.useRef)(null),{boundingRect:N,panZoom:A,viewBB:P,rfId:B,translateExtent:T,flowWidth:F,flowHeight:O,ariaLabelConfig:m}=re(dm,fm),_=e?.width??lm,k=e?.height??cm,C=N.width/_,I=N.height/k,$=Math.max(C,I),L=$*_,H=$*k,X=b*$,J=N.x-(L-N.width)/2-X,Z=N.y-(H-N.height)/2-X,q=L+X*2,j=H+X*2,Q=`${pm}-${B}`,R=(0,D.useRef)(0),W=(0,D.useRef)();R.current=$,(0,D.useEffect)(()=>{let ne=E.getState().panZoom;if(S.current&&ne)return W.current=vs({domNode:S.current,panZoom:ne,getTransform:()=>E.getState().transform,getViewScale:()=>R.current}),()=>{W.current?.destroy()}},[A]),(0,D.useEffect)(()=>{W.current?.update({translateExtent:T,width:F,height:O,inversePan:v,pannable:x,zoomStep:g,zoomable:w})},[x,w,v,g,T,F,O]);let te=p?ne=>{let[M,Y]=W.current?.pointer(ne)||[0,0];p(ne,{x:M,y:Y})}:void 0,ee=(0,D.useCallback)((ne,M)=>{let Y=E.getState().nodeLookup.get(M).internals.userNode;h?.(ne,Y)},[h]),U=h?ee:void 0,G=y??m["minimap.ariaLabel"];return(0,z.jsx)(qn,{position:d,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof u=="string"?u:void 0,"--xy-minimap-mask-stroke-width-props":typeof f=="number"?f*$:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof s=="number"?s:void 0},className:ce(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,z.jsxs)("svg",{width:_,height:k,viewBox:`${J} ${Z} ${q} ${j}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":Q,ref:S,onClick:te,children:[G&&(0,z.jsx)("title",{id:Q,children:G}),(0,z.jsx)(am,{onClick:U,nodeColor:o,nodeStrokeColor:n,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:s,nodeComponent:a}),(0,z.jsx)("path",{className:"react-flow__minimap-mask",d:`M${J-X},${Z-X}h${q+X*2}v${j+X*2}h${-q-X*2}z
        M${P.x},${P.y}h${P.width}v${P.height}h${-P.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}el.displayName="MiniMap";var tl=(0,D.memo)(el),hm=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,gm={[Ye.Line]:"right",[Ye.Handle]:"bottom-right"};function mm({nodeId:e,position:t,variant:n=Ye.Handle,className:o,style:r=void 0,children:i,color:s,minWidth:a=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:u=Number.MAX_VALUE,keepAspectRatio:f=!1,resizeDirection:d,autoScale:p=!0,shouldResize:h,onResizeStart:x,onResize:w,onResizeEnd:y}){let v=Na(),g=typeof e=="string"?e:v,b=ae(),E=(0,D.useRef)(null),S=n===Ye.Handle,N=re((0,D.useCallback)(hm(S&&p),[S,p]),le),A=(0,D.useRef)(null),P=t??gm[n];(0,D.useEffect)(()=>{if(!(!E.current||!g))return A.current||(A.current=Ns({domNode:E.current,nodeId:g,getStoreItems:()=>{let{nodeLookup:T,transform:F,snapGrid:O,snapToGrid:m,nodeOrigin:_,domNode:k}=b.getState();return{nodeLookup:T,transform:F,snapGrid:O,snapToGrid:m,nodeOrigin:_,paneDomNode:k}},onChange:(T,F)=>{let{triggerNodeChanges:O,nodeLookup:m,parentLookup:_,nodeOrigin:k}=b.getState(),C=[],I={x:T.x,y:T.y},$=m.get(g);if($&&$.expandParent&&$.parentId){let L=$.origin??k,H=T.width??$.measured.width??0,X=T.height??$.measured.height??0,J={id:$.id,parentId:$.parentId,rect:{width:H,height:X,...tr({x:T.x??$.position.x,y:T.y??$.position.y},{width:H,height:X},$.parentId,m,L)}},Z=Ln([J],m,_,k);C.push(...Z),I.x=T.x?Math.max(L[0]*H,T.x):void 0,I.y=T.y?Math.max(L[1]*X,T.y):void 0}if(I.x!==void 0&&I.y!==void 0){let L={id:g,type:"position",position:{...I}};C.push(L)}if(T.width!==void 0&&T.height!==void 0){let H={id:g,type:"dimensions",resizing:!0,setAttributes:d?d==="horizontal"?"width":"height":!0,dimensions:{width:T.width,height:T.height}};C.push(H)}for(let L of F){let H={...L,type:"position"};C.push(H)}O(C)},onEnd:({width:T,height:F})=>{let O={id:g,type:"dimensions",resizing:!1,dimensions:{width:T,height:F}};b.getState().triggerNodeChanges([O])}})),A.current.update({controlPosition:P,boundaries:{minWidth:a,minHeight:l,maxWidth:c,maxHeight:u},keepAspectRatio:f,resizeDirection:d,onResizeStart:x,onResize:w,onResizeEnd:y,shouldResize:h}),()=>{A.current?.destroy()}},[P,a,l,c,u,f,x,w,y,h]);let B=P.split("-");return(0,z.jsx)("div",{className:ce(["react-flow__resize-control","nodrag",...B,n,o]),ref:E,style:{...r,scale:N,...s&&{[S?"backgroundColor":"borderColor"]:s}},children:i})}var t0=(0,D.memo)(mm);var nl=`/* this gets exported as style.css and can be used for the default theming */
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
`;var ol=`/* Dify Studio \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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

.dify-palette-end .dify-palette-glyph {
  background: var(--dsw-alias-state-idle-primary, #8b93a7);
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
.dify-field textarea {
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

.dify-field textarea {
  min-height: 68px;
}

.dify-field input:focus,
.dify-field textarea:focus {
  border-color: var(--dify-accent);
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
`;var rl=["start","llm","end"],xm="0.1.0";function il(){return{version:xm,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u7ED3\u675F"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}var V=require("react/jsx-runtime"),jt="difyStudio",vr="dify-studio",sl="application/dify-studio-node",_r={panel:"Dify Studio",brand:"Dify Studio",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.runRunning":"\u8FD0\u884C\u4E2D\u2026","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.end":"\u7ED3\u675F","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.endDesc":"\u8F93\u51FA\u6700\u7EC8\u7ED3\u679C","palette.hint":"\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4F1A\u628A\u4E0A\u6E38\u8F93\u51FA\u4F5C\u4E3A\u6700\u7EC8\u7ED3\u679C\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.done":"\u8FD0\u884C\u5B8C\u6210","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539"},bm={panel:"Dify Studio",brand:"Dify Studio",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.runRunning":"Running\u2026","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.end":"End","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.endDesc":"Emit the final result","palette.hint":"Drag nodes onto the canvas and connect handles. Select a node to edit it on the right.","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The End node emits the upstream output as the final result.","inspector.delete":"Delete node","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.step":"Node","run.output":"Final output","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.done":"Run finished","status.dirty":"Unsaved changes"},Ze=class extends Error{constructor(n,o){super(n);to(this,"code");this.name="StudioApiError",this.code=o}};function vm(e){let t=`/dify-studio/${e}`;if(typeof document>"u")return t;try{let n=new URL(document.baseURI);return n.protocol!=="http:"&&n.protocol!=="https:"?t:(n.pathname.endsWith("/")||(n.pathname+="/"),n.search="",n.hash="",new URL(`dify-studio/${e}`,n).pathname)}catch{return t}}async function Gn(e,t={},n=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),n);try{let i;try{i=await fetch(vm(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:o.signal,credentials:"same-origin"})}catch(l){throw o.signal.aborted?new Ze("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Ze(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${l instanceof Error?l.message:String(l)}`,"CONNECTION")}let s;try{s=await i.json()}catch{throw new Ze(`HTTP ${i.status}`,"PARSE")}let a=s!==null&&typeof s=="object"?s:{};if(!i.ok||a.ok===!1){let l=a.error!==null&&typeof a.error=="object"?a.error:{},c=typeof l.message=="string"?l.message:`HTTP ${i.status}`,u=typeof l.code=="string"?l.code:void 0;throw new Ze(c,u)}if(!("value"in a))throw new Ze("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return a.value}finally{clearTimeout(r)}}function _m(e,t,n){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,r;return e==="start"?r={kind:e,title:n.start,input:n.input}:e==="llm"?r={kind:e,title:n.llm,systemPrompt:"",prompt:"{{input}}"}:r={kind:e,title:n.end},{id:o,type:e,position:t,data:r}}function Sm(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end")return"\u2014";let t=e.provider&&e.model?`${e.provider} / ${e.model}`:"",n=e.prompt?.trim()||"{{input}}";return t?`${t}
${n}`:n}function Qn({data:e,selected:t}){let n=e,o=n.kind==="start"?"var(--dsw-alias-state-success-primary, #3aa675)":n.kind==="llm"?"var(--dsw-alias-button-info-fill, #4d7cff)":"var(--dsw-alias-state-idle-primary, #8b93a7)",r=n.kind==="start"?"START":n.kind==="llm"?"LLM":"END",i=Sm(n);return(0,V.jsxs)("div",{className:`dify-node dify-node-${n.kind}${t?" is-selected":""}`,style:{"--node-accent":o},children:[n.kind!=="start"&&(0,V.jsx)(ct,{type:"target",position:K.Left,id:"in",className:"dify-handle"}),(0,V.jsxs)("div",{className:"dify-node-head",children:[(0,V.jsx)("span",{className:"dify-node-badge",children:r}),(0,V.jsx)("span",{className:"dify-node-title",children:n.title})]}),(0,V.jsx)("div",{className:"dify-node-body",children:i}),n.kind!=="end"&&(0,V.jsx)(ct,{type:"source",position:K.Right,id:"out",className:"dify-handle"})]})}var al={start:Qn,llm:Qn,end:Qn};function Em(e){let[t,n]=(0,oe.useState)(0);return(0,oe.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>n(o=>o+1))},[e]),t}function ll({locale:e}){let t=Em(e),n=(0,oe.useCallback)(M=>{try{let Y=e.bind(jt)(M);if(typeof Y=="string")return Y}catch{}return M in _r?_r[M]:M},[e,t]),[o,r]=(0,oe.useState)(""),[i,s,a]=Ka([]),[l,c,u]=Ua([]),[f,d]=(0,oe.useState)(null),[p,h]=(0,oe.useState)(!1),[x,w]=(0,oe.useState)(null),[y,v]=(0,oe.useState)(!1),[g,b]=(0,oe.useState)(null),[E,S]=(0,oe.useState)(null),[N,A]=(0,oe.useState)(null),[P,B]=(0,oe.useState)(null),[T,F]=(0,oe.useState)(null),[O,m]=(0,oe.useState)(""),{fitView:_,screenToFlowPosition:k}=Jt(),C=(0,oe.useCallback)(M=>{r(M.app?.name||"\u65B0\u5DE5\u4F5C\u6D41");let Y=(M.workflow?.graph?.nodes??[]).map(se=>({id:se.id,type:se.type,position:se.position,data:{...se.data}})),ie=(M.workflow?.graph?.edges??[]).map(se=>({id:se.id,source:se.source,target:se.target,sourceHandle:se.sourceHandle??"out",targetHandle:se.targetHandle??"in"}));s(Y),c(ie),d(null),F(null),B(null),window.setTimeout(()=>{try{_({padding:.25,duration:200})}catch{}},80)},[_,c,s]);(0,oe.useEffect)(()=>{let M=!0;return w("load"),m(n("status.loading")),Gn("bootstrap",{},6e4).then(Y=>{M&&(C(Y.workflow),b(Y.savedAt),S(Y.model),A(Y.warning??null),v(!1),h(!0),m(""))}).catch(Y=>{M&&(C(il()),h(!0),B(Y instanceof Error?Y.message:String(Y)),m(""))}).finally(()=>{M&&w(null)}),()=>{M=!1}},[]);let I=(0,oe.useCallback)(()=>v(!0),[]),$=(0,oe.useCallback)(M=>{a(M),M.some(Y=>Y?.type==="position"||Y?.type==="add"||Y?.type==="remove"||Y?.type==="replace")&&I()},[I,a]),L=(0,oe.useCallback)(M=>{u(M),M.some(Y=>Y?.type==="add"||Y?.type==="remove"||Y?.type==="replace")&&I()},[I,u]),H=(0,oe.useCallback)(M=>{c(Y=>wr({...M,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:M.sourceHandle??"out",targetHandle:M.targetHandle??"in"},Y)),I()},[I,c]),X=(0,oe.useCallback)(M=>{M.preventDefault();let Y=M.dataTransfer.getData(sl);if(!rl.includes(Y))return;let ie=k({x:M.clientX,y:M.clientY}),se=_m(Y,{x:ie.x-100,y:ie.y-36},{start:n("palette.start"),llm:n("palette.llm"),end:n("palette.end"),input:n("run.defaultInput")});s(me=>[...me,se]),d(se.id),I()},[I,k,s,n]),J=(0,oe.useCallback)(M=>{M.preventDefault(),M.dataTransfer.dropEffect="move"},[]),Z=(0,oe.useMemo)(()=>f===null?null:i.find(M=>M.id===f)??null,[i,f]),q=Z?Z.data:null,j=(0,oe.useCallback)(M=>{f!==null&&(s(Y=>Y.map(ie=>ie.id===f?{...ie,data:{...ie.data,...M}}:ie)),I())},[I,f,s]),Q=(0,oe.useCallback)(()=>{f!==null&&(s(M=>M.filter(Y=>Y.id!==f)),c(M=>M.filter(Y=>Y.source!==f&&Y.target!==f)),d(null),I())},[I,f,c,s]),R=(0,oe.useCallback)(()=>({version:"0.1.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:i.map(M=>({id:String(M.id),type:M.data.kind,position:{x:M.position?.x??0,y:M.position?.y??0},data:{...M.data}})),edges:l.map(M=>({id:String(M.id),source:String(M.source),target:String(M.target),sourceHandle:typeof M.sourceHandle=="string"?M.sourceHandle:null,targetHandle:typeof M.targetHandle=="string"?M.targetHandle:null}))}}}),[l,o,i]),W=(0,oe.useCallback)(M=>M instanceof Ze?M.code?`${M.message}\uFF08${M.code}\uFF09`:M.message:M instanceof Error?M.message:String(M),[]),te=(0,oe.useCallback)(async()=>{if(x===null){w("save"),B(null);try{let M=await Gn("save",{workflow:R()},6e4);b(M.savedAt),v(!1),m(n("status.saved"))}catch(M){B(W(M))}finally{w(null)}}},[x,W,n,R]),ee=(0,oe.useCallback)(async()=>{if(x===null&&!(y&&!window.confirm(n("run.confirmReload")))){w("load"),B(null),m(n("status.loading"));try{let M=await Gn("bootstrap",{},6e4);C(M.workflow),b(M.savedAt),S(M.model),A(M.warning??null),v(!1),m("")}catch(M){B(W(M)),m("")}finally{w(null)}}},[C,x,y,W,n]),U=(0,oe.useCallback)(async()=>{if(x===null){w("run"),B(null),F(null),m(n("status.running"));try{let M=R(),Y=M.workflow.graph.nodes.find(se=>se.type==="start"),ie=await Gn("run",{workflow:M,input:Y?.data.input??""},6e5);F(ie),m(n("status.done"))}catch(M){B(W(M)),m("")}finally{w(null)}}},[x,W,n,R]),G=g?`${n("toolbar.saved")} ${(()=>{try{return new Date(g).toLocaleTimeString()}catch{return""}})()}`:"",ne=[{kind:"start",label:n("palette.start"),desc:n("palette.startDesc"),glyph:"\u25B6"},{kind:"llm",label:n("palette.llm"),desc:n("palette.llmDesc"),glyph:"AI"},{kind:"end",label:n("palette.end"),desc:n("palette.endDesc"),glyph:"\u25A0"}];return(0,V.jsxs)("div",{className:"dify-studio",children:[(0,V.jsxs)("header",{className:"dify-toolbar",children:[(0,V.jsxs)("div",{className:"dify-brand",children:[(0,V.jsx)("span",{className:"dify-brand-mark","aria-hidden":"true",children:"D"}),(0,V.jsx)("span",{children:n("brand")}),(0,V.jsx)("span",{className:"dify-brand-sub",children:n("brandSub")})]}),(0,V.jsx)("input",{className:"dify-name",value:o,onChange:M=>{r(M.target.value),I()},placeholder:n("toolbar.untitled"),"aria-label":n("toolbar.untitled"),spellCheck:!1}),(0,V.jsx)("span",{className:"dify-toolbar-spacer"}),(0,V.jsx)("span",{className:"dify-status",title:G||void 0,children:x==="load"?n("toolbar.loading"):y?n("toolbar.dirty"):G||n("toolbar.default")}),(0,V.jsx)("button",{className:"dify-btn",type:"button",onClick:ee,disabled:x!==null,children:n("toolbar.reload")}),(0,V.jsx)("button",{className:"dify-btn",type:"button",onClick:te,disabled:x!==null||!p,children:n("toolbar.save")}),(0,V.jsx)("button",{className:"dify-btn is-primary",type:"button",onClick:U,disabled:x!==null||!p,children:n(x==="run"?"toolbar.runRunning":"toolbar.run")})]}),N&&(0,V.jsx)("div",{className:"dify-banner is-warning",role:"status",children:N}),(0,V.jsxs)("div",{className:"dify-main",children:[(0,V.jsxs)("aside",{className:"dify-palette","aria-label":n("palette.title"),children:[(0,V.jsx)("div",{className:"dify-section-title",children:n("palette.title")}),ne.map(M=>(0,V.jsxs)("div",{className:`dify-palette-item dify-palette-${M.kind}`,draggable:!0,onDragStart:Y=>{Y.dataTransfer.setData(sl,M.kind),Y.dataTransfer.effectAllowed="move"},title:M.desc,children:[(0,V.jsx)("span",{className:"dify-palette-glyph","aria-hidden":"true",children:M.glyph}),(0,V.jsxs)("span",{className:"dify-palette-text",children:[(0,V.jsx)("strong",{children:M.label}),(0,V.jsx)("small",{children:M.desc})]})]},M.kind)),(0,V.jsx)("p",{className:"dify-palette-hint",children:n("palette.hint")})]}),(0,V.jsx)("div",{className:"dify-canvas",onDragOver:J,onDrop:X,"data-testid":"dify-studio-canvas",children:(0,V.jsxs)(qa,{nodes:i,edges:l,nodeTypes:al,onNodesChange:$,onEdgesChange:L,onConnect:H,onNodeClick:(M,Y)=>d(Y.id),onPaneClick:()=>d(null),onNodesDelete:M=>{f&&M.some(Y=>Y.id===f)&&d(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.3,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,V.jsx)(Qa,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,V.jsx)(ja,{showInteractive:!1}),(0,V.jsx)(tl,{pannable:!0,zoomable:!0,nodeColor:"var(--dsw-alias-button-info-fill)",maskColor:"rgba(0,0,0,0.08)"})]})}),(0,V.jsxs)("aside",{className:"dify-inspector","aria-label":n("inspector.title"),children:[(0,V.jsx)("div",{className:"dify-section-title",children:n("inspector.title")}),Z&&q?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)("div",{className:"dify-inspector-head",children:[(0,V.jsx)("span",{className:`dify-kind-pill dify-kind-${q.kind}`,children:q.kind.toUpperCase()}),(0,V.jsx)("button",{className:"dify-link-danger",type:"button",onClick:Q,children:n("inspector.delete")})]}),(0,V.jsxs)("label",{className:"dify-field",children:[(0,V.jsx)("span",{children:n("inspector.titleField")}),(0,V.jsx)("input",{value:q.title,onChange:M=>j({title:M.target.value}),maxLength:200})]}),q.kind==="start"&&(0,V.jsxs)("label",{className:"dify-field",children:[(0,V.jsx)("span",{children:n("inspector.input")}),(0,V.jsx)("textarea",{value:q.input??"",onChange:M=>j({input:M.target.value}),rows:5,placeholder:n("run.defaultInput")})]}),q.kind==="llm"&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)("label",{className:"dify-field",children:[(0,V.jsx)("span",{children:n("inspector.systemPrompt")}),(0,V.jsx)("textarea",{value:q.systemPrompt??"",onChange:M=>j({systemPrompt:M.target.value}),rows:4,placeholder:"You are a helpful assistant."})]}),(0,V.jsxs)("label",{className:"dify-field",children:[(0,V.jsx)("span",{children:n("inspector.prompt")}),(0,V.jsx)("textarea",{value:q.prompt??"",onChange:M=>j({prompt:M.target.value}),rows:7,placeholder:"{{input}}"}),(0,V.jsx)("small",{children:n("inspector.promptHint")})]}),(0,V.jsxs)("div",{className:"dify-model-note",children:[(0,V.jsx)("span",{children:n("inspector.model")}),(0,V.jsx)("strong",{children:q.provider&&q.model?`${q.provider} / ${q.model}`:E?`${E.provider} / ${E.model}${E.reasoningEffort?` \xB7 ${E.reasoningEffort}`:""}`:n("inspector.modelNone")}),!q.provider&&E&&(0,V.jsx)("small",{children:n("inspector.modelDefault")})]})]}),q.kind==="end"&&(0,V.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.endHint")})]}):(0,V.jsx)("p",{className:"dify-inspector-empty",children:n("inspector.empty")})]})]}),(0,V.jsxs)("footer",{className:"dify-run",children:[(0,V.jsxs)("div",{className:"dify-run-head",children:[(0,V.jsx)("span",{children:n("run.title")}),(0,V.jsxs)("span",{className:"dify-run-head-actions",children:[O&&(0,V.jsx)("span",{className:"dify-run-status",children:O}),T&&(0,V.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{F(null),m("")},children:n("run.clear")})]})]}),(0,V.jsxs)("div",{className:"dify-run-scroll",children:[P&&(0,V.jsx)("div",{className:"dify-banner is-error",role:"alert",children:P}),T?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)("div",{className:"dify-run-output-label",children:n("run.output")}),(0,V.jsx)("div",{className:"dify-run-output",children:T.output||n("run.empty")}),(0,V.jsx)("div",{className:"dify-steps",children:T.steps.map((M,Y)=>(0,V.jsxs)("details",{className:"dify-step",children:[(0,V.jsxs)("summary",{children:[(0,V.jsx)("span",{className:`dify-step-dot dify-step-${M.nodeType}`}),(0,V.jsx)("span",{children:M.title}),(0,V.jsxs)("span",{className:"dify-step-meta",children:[M.provider&&M.model?`${M.provider}/${M.model} \xB7 `:"",M.ms," ms"]})]}),(0,V.jsxs)("div",{className:"dify-step-body",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("span",{children:"input"}),(0,V.jsx)("pre",{children:M.input||"\u2014"})]}),(0,V.jsxs)("div",{children:[(0,V.jsx)("span",{children:"output"}),(0,V.jsx)("pre",{children:M.output||"\u2014"})]})]})]},`${M.nodeId}-${Y}`))}),T.usage&&(0,V.jsxs)("div",{className:"dify-usage",children:["tokens: ",T.usage.inputTokens??0," in / ",T.usage.outputTokens??0," out"]})]}):(0,V.jsx)("div",{className:"dify-run-empty",children:P?"":O||n("run.hint")})]})]})]})}function cl(){return(0,V.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,V.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,V.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,V.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,V.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var km=["slots","locale"];function Nm(e){let t=e.locale;e.effect(()=>t.register(jt,{zh:_r,en:bm}),"dify-studio: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-dify-studio",r.textContent=`${nl}
${ol}`,document.head.appendChild(r),()=>{r.remove()}},"dify-studio: styles");let n=t.bind(jt),o=()=>(0,V.jsx)(br,{children:(0,V.jsx)(ll,{locale:t})});e.slots.inject("main",()=>e.slots.register({name:"main",key:vr,locale:jt},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:vr,order:20,locale:jt,label:()=>n("panel")},cl))}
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
