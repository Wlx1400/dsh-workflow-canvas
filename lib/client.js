var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-workflow-canvas", factory: (require) => {
"use strict";var Mh=Object.create;var nr=Object.defineProperty;var Dh=Object.getOwnPropertyDescriptor;var Ph=Object.getOwnPropertyNames;var Lh=Object.getPrototypeOf,Rh=Object.prototype.hasOwnProperty;var $h=(e,n,t)=>n in e?nr(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var vi=(e,n)=>()=>(n||e((n={exports:{}}).exports,n),n.exports),Hh=(e,n)=>{for(var t in n)nr(e,t,{get:n[t],enumerable:!0})},Yc=(e,n,t,o)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Ph(n))!Rh.call(e,r)&&r!==t&&nr(e,r,{get:()=>n[r],enumerable:!(o=Dh(n,r))||o.enumerable});return e};var Sa=(e,n,t)=>(t=e!=null?Mh(Lh(e)):{},Yc(n||!e||!e.__esModule?nr(t,"default",{value:e,enumerable:!0}):t,e)),Vh=e=>Yc(nr({},"__esModule",{value:!0}),e);var Na=(e,n,t)=>$h(e,typeof n!="symbol"?n+"":n,t);var Pf=vi(Df=>{"use strict";var Do=require("react");function D0(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var P0=typeof Object.is=="function"?Object.is:D0,L0=Do.useState,R0=Do.useEffect,$0=Do.useLayoutEffect,H0=Do.useDebugValue;function V0(e,n){var t=n(),o=L0({inst:{value:t,getSnapshot:n}}),r=o[0].inst,i=o[1];return $0(function(){r.value=t,r.getSnapshot=n,dc(r)&&i({inst:r})},[e,t,n]),R0(function(){return dc(r)&&i({inst:r}),e(function(){dc(r)&&i({inst:r})})},[e]),H0(t),t}function dc(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!P0(e,t)}catch{return!0}}function z0(e,n){return n()}var B0=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?z0:V0;Df.useSyncExternalStore=Do.useSyncExternalStore!==void 0?Do.useSyncExternalStore:B0});var Rf=vi((NT,Lf)=>{"use strict";Lf.exports=Pf()});var Hf=vi($f=>{"use strict";var js=require("react"),F0=Rf();function j0(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var K0=typeof Object.is=="function"?Object.is:j0,q0=F0.useSyncExternalStore,U0=js.useRef,Y0=js.useEffect,G0=js.useMemo,W0=js.useDebugValue;$f.useSyncExternalStoreWithSelector=function(e,n,t,o,r){var i=U0(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=G0(function(){function u(h){if(!d){if(d=!0,f=h,h=o(h),r!==void 0&&s.hasValue){var b=s.value;if(r(b,h))return m=b}return m=h}if(b=m,K0(f,h))return b;var g=o(h);return r!==void 0&&r(b,g)?(f=h,b):(f=h,m=g)}var d=!1,f,m,p=t===void 0?null:t;return[function(){return u(n())},p===null?void 0:function(){return u(p())}]},[n,t,o,r]);var l=q0(e,i[0],i[1]);return Y0(function(){s.hasValue=!0,s.value=l},[l]),W0(l),l}});var zf=vi((ET,Vf)=>{"use strict";Vf.exports=Hf()});var Hk={};Hh(Hk,{PANEL_ID:()=>Tc,StudioIcon:()=>Vm,StudioNodeView:()=>Ye,StudioPage:()=>Hm,apply:()=>$k,inject:()=>Rk,nodeTypes:()=>$m});module.exports=Vh(Hk);var H=Sa(require("react"),1);var xi=Symbol.for("yaml.alias"),ki=Symbol.for("yaml.document"),Ct=Symbol.for("yaml.map"),_a=Symbol.for("yaml.pair"),pt=Symbol.for("yaml.scalar"),en=Symbol.for("yaml.seq"),it=Symbol.for("yaml.node.type"),Tt=e=>!!e&&typeof e=="object"&&e[it]===xi,Ft=e=>!!e&&typeof e=="object"&&e[it]===ki,Ot=e=>!!e&&typeof e=="object"&&e[it]===Ct,Oe=e=>!!e&&typeof e=="object"&&e[it]===_a,_e=e=>!!e&&typeof e=="object"&&e[it]===pt,It=e=>!!e&&typeof e=="object"&&e[it]===en;function Me(e){if(e&&typeof e=="object")switch(e[it]){case Ct:case en:return!0}return!1}function Ie(e){if(e&&typeof e=="object")switch(e[it]){case xi:case Ct:case pt:case en:return!0}return!1}var Si=e=>(_e(e)||Me(e))&&!!e.anchor;var at=Symbol("break visit"),Gc=Symbol("skip children"),jt=Symbol("remove node");function Kt(e,n){let t=Wc(n);Ft(e)?oo(null,e.contents,t,Object.freeze([e]))===jt&&(e.contents=null):oo(null,e,t,Object.freeze([]))}Kt.BREAK=at;Kt.SKIP=Gc;Kt.REMOVE=jt;function oo(e,n,t,o){let r=Jc(e,n,t,o);if(Ie(r)||Oe(r))return Xc(e,o,r),oo(e,r,t,o);if(typeof r!="symbol"){if(Me(n)){o=Object.freeze(o.concat(n));for(let i=0;i<n.items.length;++i){let s=oo(i,n.items[i],t,o);if(typeof s=="number")i=s-1;else{if(s===at)return at;s===jt&&(n.items.splice(i,1),i-=1)}}}else if(Oe(n)){o=Object.freeze(o.concat(n));let i=oo("key",n.key,t,o);if(i===at)return at;i===jt&&(n.key=null);let s=oo("value",n.value,t,o);if(s===at)return at;s===jt&&(n.value=null)}}return r}async function Ni(e,n){let t=Wc(n);Ft(e)?await ro(null,e.contents,t,Object.freeze([e]))===jt&&(e.contents=null):await ro(null,e,t,Object.freeze([]))}Ni.BREAK=at;Ni.SKIP=Gc;Ni.REMOVE=jt;async function ro(e,n,t,o){let r=await Jc(e,n,t,o);if(Ie(r)||Oe(r))return Xc(e,o,r),ro(e,r,t,o);if(typeof r!="symbol"){if(Me(n)){o=Object.freeze(o.concat(n));for(let i=0;i<n.items.length;++i){let s=await ro(i,n.items[i],t,o);if(typeof s=="number")i=s-1;else{if(s===at)return at;s===jt&&(n.items.splice(i,1),i-=1)}}}else if(Oe(n)){o=Object.freeze(o.concat(n));let i=await ro("key",n.key,t,o);if(i===at)return at;i===jt&&(n.key=null);let s=await ro("value",n.value,t,o);if(s===at)return at;s===jt&&(n.value=null)}}return r}function Wc(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function Jc(e,n,t,o){if(typeof t=="function")return t(e,n,o);if(Ot(n))return t.Map?.(e,n,o);if(It(n))return t.Seq?.(e,n,o);if(Oe(n))return t.Pair?.(e,n,o);if(_e(n))return t.Scalar?.(e,n,o);if(Tt(n))return t.Alias?.(e,n,o)}function Xc(e,n,t){let o=n[n.length-1];if(Me(o))o.items[e]=t;else if(Oe(o))e==="key"?o.key=t:o.value=t;else if(Ft(o))o.contents=t;else{let r=Tt(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var zh={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},Bh=e=>e.replace(/[!,[\]{}]/g,n=>zh[n]),qt=class e{constructor(n,t){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,n),this.tags=Object.assign({},e.defaultTags,t)}clone(){let n=new e(this.yaml,this.tags);return n.docStart=this.docStart,n}atDocument(){let n=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return n}add(n,t){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=n.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(t(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[i,s]=o;return this.tags[i]=s,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return t(0,"%YAML directive should contain exactly one part"),!1;let[i]=o;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let s=/^\d+\.\d+$/.test(i);return t(6,`Unsupported YAML version ${i}`,s),!1}}default:return t(0,`Unknown directive ${r}`,!0),!1}}tagName(n,t){if(n==="!")return"!";if(n[0]!=="!")return t(`Not a valid tag: ${n}`),null;if(n[1]==="<"){let s=n.slice(2,-1);return s==="!"||s==="!!"?(t(`Verbatim tags aren't resolved, so ${n} is invalid.`),null):(n[n.length-1]!==">"&&t("Verbatim tags must end with a >"),s)}let[,o,r]=n.match(/^(.*!)([^!]*)$/s);r||t(`The ${n} tag has no suffix`);let i=this.tags[o];if(i)try{return i+decodeURIComponent(r)}catch(s){return t(String(s)),null}return o==="!"?n:(t(`Could not resolve tag: ${n}`),null)}tagString(n){for(let[t,o]of Object.entries(this.tags))if(n.startsWith(o))return t+Bh(n.substring(o.length));return n[0]==="!"?n:`!<${n}>`}toString(n){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(n&&o.length>0&&Ie(n.contents)){let i={};Kt(n.contents,(s,l)=>{Ie(l)&&l.tag&&(i[l.tag]=!0)}),r=Object.keys(i)}else r=[];for(let[i,s]of o)i==="!!"&&s==="tag:yaml.org,2002:"||(!n||r.some(l=>l.startsWith(s)))&&t.push(`%TAG ${i} ${s}`);return t.join(`
`)}};qt.defaultYaml={explicit:!1,version:"1.2"};qt.defaultTags={"!!":"tag:yaml.org,2002:"};function _i(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(t)}return!0}function Ea(e){let n=new Set;return Kt(e,{Value(t,o){o.anchor&&n.add(o.anchor)}}),n}function Ca(e,n){for(let t=1;;++t){let o=`${e}${t}`;if(!n.has(o))return o}}function Zc(e,n){let t=[],o=new Map,r=null;return{onAnchor:i=>{t.push(i),r??(r=Ea(e));let s=Ca(n,r);return r.add(s),s},setAnchors:()=>{for(let i of t){let s=o.get(i);if(typeof s=="object"&&s.anchor&&(_e(s.node)||Me(s.node)))s.node.anchor=s.anchor;else{let l=new Error("Failed to resolve repeated object (this should not happen)");throw l.source=i,l}}},sourceObjects:o}}function pn(e,n,t,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,i=o.length;r<i;++r){let s=o[r],l=pn(e,o,String(r),s);l===void 0?delete o[r]:l!==s&&(o[r]=l)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let i=o.get(r),s=pn(e,o,r,i);s===void 0?o.delete(r):s!==i&&o.set(r,s)}else if(o instanceof Set)for(let r of Array.from(o)){let i=pn(e,o,r,r);i===void 0?o.delete(r):i!==r&&(o.delete(r),o.add(i))}else for(let[r,i]of Object.entries(o)){let s=pn(e,o,r,i);s===void 0?delete o[r]:s!==i&&(o[r]=s)}return e.call(n,t,o)}function Je(e,n,t){if(Array.isArray(e))return e.map((o,r)=>Je(o,String(r),t));if(e&&typeof e.toJSON=="function"){if(!t||!Si(e))return e.toJSON(n,t);let o={aliasCount:0,count:1,res:void 0};t.anchors.set(e,o),t.onCreate=i=>{o.res=i,delete t.onCreate};let r=e.toJSON(n,t);return t.onCreate&&t.onCreate(r),r}return typeof e=="bigint"&&!t?.keep?Number(e):e}var mn=class{constructor(n){Object.defineProperty(this,it,{value:n})}clone(){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(n.range=this.range.slice()),n}toJS(n,{mapAsMap:t,maxAliasCount:o,onAnchor:r,reviver:i}={}){if(!Ft(n))throw new TypeError("A document argument is required");let s={anchors:new Map,doc:n,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},l=Je(this,"",s);if(typeof r=="function")for(let{count:u,res:d}of s.anchors.values())r(d,u);return typeof i=="function"?pn(i,{"":l},"",l):l}};var tn=class extends mn{constructor(n){super(xi),this.source=n,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(n,t){if(t?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;t?.aliasResolveCache?o=t.aliasResolveCache:(o=[],Kt(n,{Node:(i,s)=>{(Tt(s)||Si(s))&&o.push(s)}}),t&&(t.aliasResolveCache=o));let r;for(let i of o){if(i===this)break;i.anchor===this.source&&(r=i)}if(r&&t){let{anchors:i,doc:s,maxAliasCount:l}=t,u=i.get(r);if(u||(Je(r,null,t),u=i.get(r)),u?.res===void 0){let d="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(d)}if(l>=0&&(u.count+=1,u.aliasCount===0&&(u.aliasCount=Ei(s,r,i)),u.count*u.aliasCount>l)){let d="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(d)}}return r}toJSON(n,t){if(!t)return{source:this.source};let o=this.resolve(t.doc,t);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return t.anchors.get(o).res}toString(n,t,o){let r=`*${this.source}`;if(n){if(_i(this.source),n.options.verifyAliasOrder&&!n.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(n.implicitKey)return`${r} `}return r}};function Ei(e,n,t){if(Tt(n)){let o=n.resolve(e),r=t&&o&&t.get(o);return r?r.count*r.aliasCount:0}else if(Me(n)){let o=0;for(let r of n.items){let i=Ei(e,r,t);i>o&&(o=i)}return o}else if(Oe(n)){let o=Ei(e,n.key,t),r=Ei(e,n.value,t);return Math.max(o,r)}return 1}var Ci=e=>!e||typeof e!="function"&&typeof e!="object",pe=class extends mn{constructor(n){super(pt),this.value=n}toJSON(n,t){return t?.keep?this.value:Je(this.value,n,t)}toString(){return String(this.value)}};pe.BLOCK_FOLDED="BLOCK_FOLDED";pe.BLOCK_LITERAL="BLOCK_LITERAL";pe.PLAIN="PLAIN";pe.QUOTE_DOUBLE="QUOTE_DOUBLE";pe.QUOTE_SINGLE="QUOTE_SINGLE";var Fh="tag:yaml.org,2002:";function jh(e,n,t){if(n){let o=t.filter(i=>i.tag===n),r=o.find(i=>!i.format)??o[0];if(!r)throw new Error(`Tag ${n} not found`);return r}return t.find(o=>o.identify?.(e)&&!o.format)}function nn(e,n,t){if(Ft(e)&&(e=e.contents),Ie(e))return e;if(Oe(e)){let m=t.schema[Ct].createNode?.(t.schema,null,t);return m.items.push(e),m}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:i,schema:s,sourceObjects:l}=t,u;if(o&&e&&typeof e=="object"){if(u=l.get(e),u)return u.anchor??(u.anchor=r(e)),new tn(u.anchor);u={anchor:null,node:null},l.set(e,u)}n?.startsWith("!!")&&(n=Fh+n.slice(2));let d=jh(e,n,s.tags);if(!d){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let m=new pe(e);return u&&(u.node=m),m}d=e instanceof Map?s[Ct]:Symbol.iterator in Object(e)?s[en]:s[Ct]}i&&(i(d),delete t.onTagObj);let f=d?.createNode?d.createNode(t.schema,e,t):typeof d?.nodeClass?.from=="function"?d.nodeClass.from(t.schema,e,t):new pe(e);return n?f.tag=n:d.default||(f.tag=d.tag),u&&(u.node=f),f}function or(e,n,t){let o=t;for(let r=n.length-1;r>=0;--r){let i=n[r];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let s=[];s[i]=o,o=s}else o=new Map([[i,o]])}return nn(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var so=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,io=class extends mn{constructor(n,t){super(n),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(n){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return n&&(t.schema=n),t.items=t.items.map(o=>Ie(o)||Oe(o)?o.clone(n):o),this.range&&(t.range=this.range.slice()),t}addIn(n,t){if(so(n))this.add(t);else{let[o,...r]=n,i=this.get(o,!0);if(Me(i))i.addIn(r,t);else if(i===void 0&&this.schema)this.set(o,or(this.schema,r,t));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(n){let[t,...o]=n;if(o.length===0)return this.delete(t);let r=this.get(t,!0);if(Me(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${t}. Remaining path: ${o}`)}getIn(n,t){let[o,...r]=n,i=this.get(o,!0);return r.length===0?!t&&_e(i)?i.value:i:Me(i)?i.getIn(r,t):void 0}hasAllNullValues(n){return this.items.every(t=>{if(!Oe(t))return!1;let o=t.value;return o==null||n&&_e(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(n){let[t,...o]=n;if(o.length===0)return this.has(t);let r=this.get(t,!0);return Me(r)?r.hasIn(o):!1}setIn(n,t){let[o,...r]=n;if(r.length===0)this.set(o,t);else{let i=this.get(o,!0);if(Me(i))i.setIn(r,t);else if(i===void 0&&this.schema)this.set(o,or(this.schema,r,t));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var Qc=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function yt(e,n){return/^\n+$/.test(e)?e.substring(1):n?e.replace(/^(?! *$)/gm,n):e}var Ut=(e,n,t)=>e.endsWith(`
`)?yt(t,n):t.includes(`
`)?`
`+yt(t,n):(e.endsWith(" ")?"":" ")+t;var Ta="flow",Ti="block",rr="quoted";function ir(e,n,t="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:i=20,onFold:s,onOverflow:l}={}){if(!r||r<0)return e;r<i&&(i=0);let u=Math.max(1+i,1+r-n.length);if(e.length<=u)return e;let d=[],f={},m=r-n.length;typeof o=="number"&&(o>r-Math.max(2,i)?d.push(0):m=r-o);let p,h,b=!1,g=-1,w=-1,y=-1;t===Ti&&(g=eu(e,g,n.length),g!==-1&&(m=g+u));for(let v;v=e[g+=1];){if(t===rr&&v==="\\"){switch(w=g,e[g+1]){case"x":g+=3;break;case"u":g+=5;break;case"U":g+=9;break;default:g+=1}y=g}if(v===`
`)t===Ti&&(g=eu(e,g,n.length)),m=g+n.length+u,p=void 0;else{if(v===" "&&h&&h!==" "&&h!==`
`&&h!=="	"){let S=e[g+1];S&&S!==" "&&S!==`
`&&S!=="	"&&(p=g)}if(g>=m)if(p)d.push(p),m=p+u,p=void 0;else if(t===rr){for(;h===" "||h==="	";)h=v,v=e[g+=1],b=!0;let S=g>y+1?g-2:w-1;if(f[S])return e;d.push(S),f[S]=!0,m=S+u,p=void 0}else b=!0}h=v}if(b&&l&&l(),d.length===0)return e;s&&s();let _=e.slice(0,d[0]);for(let v=0;v<d.length;++v){let S=d[v],N=d[v+1]||e.length;S===0?_=`
${n}${e.slice(0,N)}`:(t===rr&&f[S]&&(_+=`${e[S]}\\`),_+=`
${n}${e.slice(S+1,N)}`)}return _}function eu(e,n,t){let o=n,r=n+1,i=e[r];for(;i===" "||i==="	";)if(n<r+t)i=e[++n];else{do i=e[++n];while(i&&i!==`
`);o=n,r=n+1,i=e[r]}return o}var Ii=(e,n)=>({indentAtStart:n?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),Ai=e=>/^(%|---|\.\.\.)/m.test(e);function Kh(e,n,t){if(!n||n<0)return!1;let o=n-t,r=e.length;if(r<=o)return!1;for(let i=0,s=0;i<r;++i)if(e[i]===`
`){if(i-s>o)return!0;if(s=i+1,r-s<=o)return!1}return!0}function sr(e,n){let t=JSON.stringify(e);if(n.options.doubleQuotedAsJSON)return t;let{implicitKey:o}=n,r=n.options.doubleQuotedMinMultiLineLength,i=n.indent||(Ai(e)?"  ":""),s="",l=0;for(let u=0,d=t[u];d;d=t[++u])if(d===" "&&t[u+1]==="\\"&&t[u+2]==="n"&&(s+=t.slice(l,u)+"\\ ",u+=1,l=u,d="\\"),d==="\\")switch(t[u+1]){case"u":{s+=t.slice(l,u);let f=t.substr(u+2,4);switch(f){case"0000":s+="\\0";break;case"0007":s+="\\a";break;case"000b":s+="\\v";break;case"001b":s+="\\e";break;case"0085":s+="\\N";break;case"00a0":s+="\\_";break;case"2028":s+="\\L";break;case"2029":s+="\\P";break;default:f.substr(0,2)==="00"?s+="\\x"+f.substr(2):s+=t.substr(u,6)}u+=5,l=u+1}break;case"n":if(o||t[u+2]==='"'||t.length<r)u+=1;else{for(s+=t.slice(l,u)+`

`;t[u+2]==="\\"&&t[u+3]==="n"&&t[u+4]!=='"';)s+=`
`,u+=2;s+=i,t[u+2]===" "&&(s+="\\"),u+=1,l=u+1}break;default:u+=1}return s=l?s+t.slice(l):t,o?s:ir(s,i,rr,Ii(n,!1))}function Oa(e,n){if(n.options.singleQuote===!1||n.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return sr(e,n);let t=n.indent||(Ai(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${t}`)+"'";return n.implicitKey?o:ir(o,t,Ta,Ii(n,!1))}function ao(e,n){let{singleQuote:t}=n.options,o;if(t===!1)o=sr;else{let r=e.includes('"'),i=e.includes("'");r&&!i?o=Oa:i&&!r?o=sr:o=t?Oa:sr}return o(e,n)}var Ia;try{Ia=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{Ia=/\n+(?!\n|$)/g}function Oi({comment:e,type:n,value:t},o,r,i){let{blockQuote:s,commentString:l,lineWidth:u}=o.options;if(!s||/\n[\t ]+$/.test(t))return ao(t,o);let d=o.indent||(o.forceBlockIndent||Ai(t)?"  ":""),f=s==="literal"?!0:s==="folded"||n===pe.BLOCK_FOLDED?!1:n===pe.BLOCK_LITERAL?!0:!Kh(t,u,d.length);if(!t)return f?`|
`:`>
`;let m,p;for(p=t.length;p>0;--p){let N=t[p-1];if(N!==`
`&&N!=="	"&&N!==" ")break}let h=t.substring(p),b=h.indexOf(`
`);b===-1?m="-":t===h||b!==h.length-1?(m="+",i&&i()):m="",h&&(t=t.slice(0,-h.length),h[h.length-1]===`
`&&(h=h.slice(0,-1)),h=h.replace(Ia,`$&${d}`));let g=!1,w,y=-1;for(w=0;w<t.length;++w){let N=t[w];if(N===" ")g=!0;else if(N===`
`)y=w;else break}let _=t.substring(0,y<w?y+1:w);_&&(t=t.substring(_.length),_=_.replace(/\n+/g,`$&${d}`));let S=(g?d?"2":"1":"")+m;if(e&&(S+=" "+l(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!f){let N=t.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${d}`),O=!1,M=Ii(o,!0);s!=="folded"&&n!==pe.BLOCK_FOLDED&&(M.onOverflow=()=>{O=!0});let A=ir(`${_}${N}${h}`,d,Ti,M);if(!O)return`>${S}
${d}${A}`}return t=t.replace(/\n+/g,`$&${d}`),`|${S}
${d}${_}${t}${h}`}function qh(e,n,t,o){let{type:r,value:i}=e,{actualString:s,implicitKey:l,indent:u,indentStep:d,inFlow:f}=n;if(l&&i.includes(`
`)||f&&/[[\]{},]/.test(i))return ao(i,n);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return l||f||!i.includes(`
`)?ao(i,n):Oi(e,n,t,o);if(!l&&!f&&r!==pe.PLAIN&&i.includes(`
`))return Oi(e,n,t,o);if(Ai(i)){if(u==="")return n.forceBlockIndent=!0,Oi(e,n,t,o);if(l&&u===d)return ao(i,n)}let m=i.replace(/\n+/g,`$&
${u}`);if(s){let p=g=>g.default&&g.tag!=="tag:yaml.org,2002:str"&&g.test?.test(m),{compat:h,tags:b}=n.doc.schema;if(b.some(p)||h?.some(p))return ao(i,n)}return l?m:ir(m,u,Ta,Ii(n,!1))}function Pn(e,n,t,o){let{implicitKey:r,inFlow:i}=n,s=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:l}=e;l!==pe.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(s.value)&&(l=pe.QUOTE_DOUBLE);let u=f=>{switch(f){case pe.BLOCK_FOLDED:case pe.BLOCK_LITERAL:return r||i?ao(s.value,n):Oi(s,n,t,o);case pe.QUOTE_DOUBLE:return sr(s.value,n);case pe.QUOTE_SINGLE:return Oa(s.value,n);case pe.PLAIN:return qh(s,n,t,o);default:return null}},d=u(l);if(d===null){let{defaultKeyType:f,defaultStringType:m}=n.options,p=r&&f||m;if(d=u(p),d===null)throw new Error(`Unsupported default string type ${p}`)}return d}function Mi(e,n){let t=Object.assign({blockQuote:!0,commentString:Qc,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,n),o;switch(t.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:t.flowCollectionPadding?" ":"",indent:"",indentStep:typeof t.indent=="number"?" ".repeat(t.indent):"  ",inFlow:o,options:t}}function Uh(e,n){if(n.tag){let r=e.filter(i=>i.tag===n.tag);if(r.length>0)return r.find(i=>i.format===n.format)??r[0]}let t,o;if(_e(n)){o=n.value;let r=e.filter(i=>i.identify?.(o));if(r.length>1){let i=r.filter(s=>s.test);i.length>0&&(r=i)}t=r.find(i=>i.format===n.format)??r.find(i=>!i.format)}else o=n,t=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!t){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return t}function Yh(e,n,{anchors:t,doc:o}){if(!o.directives)return"";let r=[],i=(_e(e)||Me(e))&&e.anchor;i&&_i(i)&&(t.add(i),r.push(`&${i}`));let s=e.tag??(n.default?null:n.tag);return s&&r.push(o.directives.tagString(s)),r.join(" ")}function on(e,n,t,o){if(Oe(e))return e.toString(n,t,o);if(Tt(e)){if(n.doc.directives)return e.toString(n);if(n.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");n.resolvedAliases?n.resolvedAliases.add(e):n.resolvedAliases=new Set([e]),e=e.resolve(n.doc)}let r,i=Ie(e)?e:n.doc.createNode(e,{onTagObj:u=>r=u});r??(r=Uh(n.doc.schema.tags,i));let s=Yh(i,r,n);s.length>0&&(n.indentAtStart=(n.indentAtStart??0)+s.length+1);let l=typeof r.stringify=="function"?r.stringify(i,n,t,o):_e(i)?Pn(i,n,t,o):i.toString(n,t,o);return s?_e(i)||l[0]==="{"||l[0]==="["?`${s} ${l}`:`${s}
${n.indent}${l}`:l}function tu({key:e,value:n},t,o,r){let{allNullValues:i,doc:s,indent:l,indentStep:u,options:{commentString:d,indentSeq:f,simpleKeys:m}}=t,p=Ie(e)&&e.comment||null;if(m){if(p)throw new Error("With simple keys, key nodes cannot have comments");if(Me(e)||!Ie(e)&&typeof e=="object"){let M="With simple keys, collection cannot be used as a key value";throw new Error(M)}}let h=!m&&(!e||p&&n==null&&!t.inFlow||Me(e)||(_e(e)?e.type===pe.BLOCK_FOLDED||e.type===pe.BLOCK_LITERAL:typeof e=="object"));t=Object.assign({},t,{allNullValues:!1,implicitKey:!h&&(m||!i),indent:l+u});let b=!1,g=!1,w=on(e,t,()=>b=!0,()=>g=!0);if(!h&&!t.inFlow&&w.length>1024){if(m)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");h=!0}if(t.inFlow){if(i||n==null)return b&&o&&o(),w===""?"?":h?`? ${w}`:w}else if(i&&!m||n==null&&h)return w=`? ${w}`,p&&!b?w+=Ut(w,t.indent,d(p)):g&&r&&r(),w;b&&(p=null),h?(p&&(w+=Ut(w,t.indent,d(p))),w=`? ${w}
${l}:`):(w=`${w}:`,p&&(w+=Ut(w,t.indent,d(p))));let y,_,v;Ie(n)?(y=!!n.spaceBefore,_=n.commentBefore,v=n.comment):(y=!1,_=null,v=null,n&&typeof n=="object"&&(n=s.createNode(n))),t.implicitKey=!1,!h&&!p&&_e(n)&&(t.indentAtStart=w.length+1),g=!1,!f&&u.length>=2&&!t.inFlow&&!h&&It(n)&&!n.flow&&!n.tag&&!n.anchor&&(t.indent=t.indent.substring(2));let S=!1,N=on(n,t,()=>S=!0,()=>g=!0),O=" ";if(p||y||_){if(O=y?`
`:"",_){let M=d(_);O+=`
${yt(M,t.indent)}`}N===""&&!t.inFlow?O===`
`&&v&&(O=`

`):O+=`
${t.indent}`}else if(!h&&Me(n)){let M=N[0],A=N.indexOf(`
`),V=A!==-1,X=t.inFlow??n.flow??n.items.length===0;if(V||!X){let K=!1;if(V&&(M==="&"||M==="!")){let J=N.indexOf(" ");M==="&"&&J!==-1&&J<A&&N[J+1]==="!"&&(J=N.indexOf(" ",J+1)),(J===-1||A<J)&&(K=!0)}K||(O=`
${t.indent}`)}}else(N===""||N[0]===`
`)&&(O="");return w+=O+N,t.inFlow?S&&o&&o():v&&!S?w+=Ut(w,t.indent,d(v)):g&&r&&r(),w}function Di(e,n){(e==="debug"||e==="warn")&&console.warn(n)}var Pi="<<",At={identify:e=>e===Pi||typeof e=="symbol"&&e.description===Pi,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new pe(Symbol(Pi)),{addToJSMap:Ma}),stringify:()=>Pi},nu=(e,n)=>(At.identify(n)||_e(n)&&(!n.type||n.type===pe.PLAIN)&&At.identify(n.value))&&e?.doc.schema.tags.some(t=>t.tag===At.tag&&t.default);function Ma(e,n,t){let o=ou(e,t);if(It(o))for(let r of o.items)Aa(e,n,r);else if(Array.isArray(o))for(let r of o)Aa(e,n,r);else Aa(e,n,o)}function Aa(e,n,t){let o=ou(e,t);if(!Ot(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[i,s]of r)n instanceof Map?n.has(i)||n.set(i,s):n instanceof Set?n.add(i):Object.prototype.hasOwnProperty.call(n,i)||Object.defineProperty(n,i,{value:s,writable:!0,enumerable:!0,configurable:!0});return n}function ou(e,n){return e&&Tt(n)?n.resolve(e.doc,e):n}function Li(e,n,{key:t,value:o}){if(Ie(t)&&t.addToJSMap)t.addToJSMap(e,n,o);else if(nu(e,t))Ma(e,n,o);else{let r=Je(t,"",e);if(n instanceof Map)n.set(r,Je(o,r,e));else if(n instanceof Set)n.add(r);else{let i=Gh(t,r,e),s=Je(o,i,e);i in n?Object.defineProperty(n,i,{value:s,writable:!0,enumerable:!0,configurable:!0}):n[i]=s}}return n}function Gh(e,n,t){if(n===null)return"";if(typeof n!="object")return String(n);if(Ie(e)&&t?.doc){let o=Mi(t.doc,{});o.anchors=new Set;for(let i of t.anchors.keys())o.anchors.add(i.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!t.mapKeyWarned){let i=JSON.stringify(r);i.length>40&&(i=i.substring(0,36)+'..."'),Di(t.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),t.mapKeyWarned=!0}return r}return JSON.stringify(n)}function lo(e,n,t){let o=nn(e,void 0,t),r=nn(n,void 0,t);return new Fe(o,r)}var Fe=class e{constructor(n,t=null){Object.defineProperty(this,it,{value:_a}),this.key=n,this.value=t}clone(n){let{key:t,value:o}=this;return Ie(t)&&(t=t.clone(n)),Ie(o)&&(o=o.clone(n)),new e(t,o)}toJSON(n,t){let o=t?.mapAsMap?new Map:{};return Li(t,o,this)}toString(n,t,o){return n?.doc?tu(this,n,t,o):JSON.stringify(this)}};function $i(e,n,t){return(n.inFlow??e.flow?Jh:Wh)(e,n,t)}function Wh({comment:e,items:n},t,{blockItemPrefix:o,flowChars:r,itemIndent:i,onChompKeep:s,onComment:l}){let{indent:u,options:{commentString:d}}=t,f=Object.assign({},t,{indent:i,type:null}),m=!1,p=[];for(let b=0;b<n.length;++b){let g=n[b],w=null;if(Ie(g))!m&&g.spaceBefore&&p.push(""),Ri(t,p,g.commentBefore,m),g.comment&&(w=g.comment);else if(Oe(g)){let _=Ie(g.key)?g.key:null;_&&(!m&&_.spaceBefore&&p.push(""),Ri(t,p,_.commentBefore,m))}m=!1;let y=on(g,f,()=>w=null,()=>m=!0);w&&(y+=Ut(y,i,d(w))),m&&w&&(m=!1),p.push(o+y)}let h;if(p.length===0)h=r.start+r.end;else{h=p[0];for(let b=1;b<p.length;++b){let g=p[b];h+=g?`
${u}${g}`:`
`}}return e?(h+=`
`+yt(d(e),u),l&&l()):m&&s&&s(),h}function Jh({items:e},n,{flowChars:t,itemIndent:o}){let{indent:r,indentStep:i,flowCollectionPadding:s,options:{commentString:l}}=n;o+=i;let u=Object.assign({},n,{indent:o,inFlow:!0,type:null}),d=!1,f=0,m=[];for(let b=0;b<e.length;++b){let g=e[b],w=null;if(Ie(g))g.spaceBefore&&m.push(""),Ri(n,m,g.commentBefore,!1),g.comment&&(w=g.comment);else if(Oe(g)){let _=Ie(g.key)?g.key:null;_&&(_.spaceBefore&&m.push(""),Ri(n,m,_.commentBefore,!1),_.comment&&(d=!0));let v=Ie(g.value)?g.value:null;v?(v.comment&&(w=v.comment),v.commentBefore&&(d=!0)):g.value==null&&_?.comment&&(w=_.comment)}w&&(d=!0);let y=on(g,u,()=>w=null);d||(d=m.length>f||y.includes(`
`)),b<e.length-1?y+=",":n.options.trailingComma&&(n.options.lineWidth>0&&(d||(d=m.reduce((_,v)=>_+v.length+2,2)+(y.length+2)>n.options.lineWidth)),d&&(y+=",")),w&&(y+=Ut(y,o,l(w))),m.push(y),f=m.length}let{start:p,end:h}=t;if(m.length===0)return p+h;if(!d){let b=m.reduce((g,w)=>g+w.length+2,2);d=n.options.lineWidth>0&&b>n.options.lineWidth}if(d){let b=p;for(let g of m)b+=g?`
${i}${r}${g}`:`
`;return`${b}
${r}${h}`}else return`${p}${s}${m.join(" ")}${s}${h}`}function Ri({indent:e,options:{commentString:n}},t,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let i=yt(n(o),e);t.push(i.trimStart())}}function hn(e,n){let t=_e(n)?n.value:n;for(let o of e)if(Oe(o)&&(o.key===n||o.key===t||_e(o.key)&&o.key.value===t))return o}var Ue=class extends io{static get tagName(){return"tag:yaml.org,2002:map"}constructor(n){super(Ct,n),this.items=[]}static from(n,t,o){let{keepUndefined:r,replacer:i}=o,s=new this(n),l=(u,d)=>{if(typeof i=="function")d=i.call(t,u,d);else if(Array.isArray(i)&&!i.includes(u))return;(d!==void 0||r)&&s.items.push(lo(u,d,o))};if(t instanceof Map)for(let[u,d]of t)l(u,d);else if(t&&typeof t=="object")for(let u of Object.keys(t))l(u,t[u]);return typeof n.sortMapEntries=="function"&&s.items.sort(n.sortMapEntries),s}add(n,t){let o;Oe(n)?o=n:!n||typeof n!="object"||!("key"in n)?o=new Fe(n,n?.value):o=new Fe(n.key,n.value);let r=hn(this.items,o.key),i=this.schema?.sortMapEntries;if(r){if(!t)throw new Error(`Key ${o.key} already set`);_e(r.value)&&Ci(o.value)?r.value.value=o.value:r.value=o.value}else if(i){let s=this.items.findIndex(l=>i(o,l)<0);s===-1?this.items.push(o):this.items.splice(s,0,o)}else this.items.push(o)}delete(n){let t=hn(this.items,n);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(n,t){let r=hn(this.items,n)?.value;return(!t&&_e(r)?r.value:r)??void 0}has(n){return!!hn(this.items,n)}set(n,t){this.add(new Fe(n,t),!0)}toJSON(n,t,o){let r=o?new o:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(r);for(let i of this.items)Li(t,r,i);return r}toString(n,t,o){if(!n)return JSON.stringify(this);for(let r of this.items)if(!Oe(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!n.allNullValues&&this.hasAllNullValues(!1)&&(n=Object.assign({},n,{allNullValues:!0})),$i(this,n,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:n.indent||"",onChompKeep:o,onComment:t})}};var Mt={collection:"map",default:!0,nodeClass:Ue,tag:"tag:yaml.org,2002:map",resolve(e,n){return Ot(e)||n("Expected a mapping for this tag"),e},createNode:(e,n,t)=>Ue.from(e,n,t)};var et=class extends io{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(n){super(en,n),this.items=[]}add(n){this.items.push(n)}delete(n){let t=Hi(n);return typeof t!="number"?!1:this.items.splice(t,1).length>0}get(n,t){let o=Hi(n);if(typeof o!="number")return;let r=this.items[o];return!t&&_e(r)?r.value:r}has(n){let t=Hi(n);return typeof t=="number"&&t<this.items.length}set(n,t){let o=Hi(n);if(typeof o!="number")throw new Error(`Expected a valid index, not ${n}.`);let r=this.items[o];_e(r)&&Ci(t)?r.value=t:this.items[o]=t}toJSON(n,t){let o=[];t?.onCreate&&t.onCreate(o);let r=0;for(let i of this.items)o.push(Je(i,String(r++),t));return o}toString(n,t,o){return n?$i(this,n,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(n.indent||"")+"  ",onChompKeep:o,onComment:t}):JSON.stringify(this)}static from(n,t,o){let{replacer:r}=o,i=new this(n);if(t&&Symbol.iterator in Object(t)){let s=0;for(let l of t){if(typeof r=="function"){let u=t instanceof Set?l:String(s++);l=r.call(t,u,l)}i.items.push(nn(l,void 0,o))}}return i}};function Hi(e){let n=_e(e)?e.value:e;return n&&typeof n=="string"&&(n=Number(n)),typeof n=="number"&&Number.isInteger(n)&&n>=0?n:null}var Dt={collection:"seq",default:!0,nodeClass:et,tag:"tag:yaml.org,2002:seq",resolve(e,n){return It(e)||n("Expected a sequence for this tag"),e},createNode:(e,n,t)=>et.from(e,n,t)};var gn={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,n,t,o){return n=Object.assign({actualString:!0},n),Pn(e,n,t,o)}};var Ln={identify:e=>e==null,createNode:()=>new pe(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new pe(null),stringify:({source:e},n)=>typeof e=="string"&&Ln.test.test(e)?e:n.options.nullStr};var ar={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new pe(e[0]==="t"||e[0]==="T"),stringify({source:e,value:n},t){if(e&&ar.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(n===o)return e}return n?t.options.trueStr:t.options.falseStr}};function tt({format:e,minFractionDigits:n,tag:t,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let i=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&n&&(!t||t==="tag:yaml.org,2002:float")&&/^-?\d/.test(i)&&!i.includes("e")){let s=i.indexOf(".");s<0&&(s=i.length,i+=".");let l=n-(i.length-s-1);for(;l-- >0;)i+="0"}return i}var Vi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:tt},zi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():tt(e)}},Bi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let n=new pe(parseFloat(e)),t=e.indexOf(".");return t!==-1&&e[e.length-1]==="0"&&(n.minFractionDigits=e.length-t-1),n},stringify:tt};var Fi=e=>typeof e=="bigint"||Number.isInteger(e),Da=(e,n,t,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(n),t);function ru(e,n,t){let{value:o}=e;return Fi(o)&&o>=0?t+o.toString(n):tt(e)}var ji={identify:e=>Fi(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,n,t)=>Da(e,2,8,t),stringify:e=>ru(e,8,"0o")},Ki={identify:Fi,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,n,t)=>Da(e,0,10,t),stringify:tt},qi={identify:e=>Fi(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,n,t)=>Da(e,2,16,t),stringify:e=>ru(e,16,"0x")};var iu=[Mt,Dt,gn,Ln,ar,ji,Ki,qi,Vi,zi,Bi];function su(e){return typeof e=="bigint"||Number.isInteger(e)}var Ui=({value:e})=>JSON.stringify(e),Xh=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:Ui},{identify:e=>e==null,createNode:()=>new pe(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:Ui},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:Ui},{identify:su,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,n,{intAsBigInt:t})=>t?BigInt(e):parseInt(e,10),stringify:({value:e})=>su(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:Ui}],Zh={default:!0,tag:"",test:/^/,resolve(e,n){return n(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},au=[Mt,Dt].concat(Xh,Zh);var lr={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,n){if(typeof atob=="function"){let t=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(t.length);for(let r=0;r<t.length;++r)o[r]=t.charCodeAt(r);return o}else return n("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:n,value:t},o,r,i){if(!t)return"";let s=t,l;if(typeof btoa=="function"){let u="";for(let d=0;d<s.length;++d)u+=String.fromCharCode(s[d]);l=btoa(u)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(n??(n=pe.BLOCK_LITERAL),n!==pe.QUOTE_DOUBLE){let u=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),d=Math.ceil(l.length/u),f=new Array(d);for(let m=0,p=0;m<d;++m,p+=u)f[m]=l.substr(p,u);l=f.join(n===pe.BLOCK_LITERAL?`
`:" ")}return Pn({comment:e,type:n,value:l},o,r,i)}};function Pa(e,n){if(It(e))for(let t=0;t<e.items.length;++t){let o=e.items[t];if(!Oe(o)){if(Ot(o)){o.items.length>1&&n("Each pair must have its own sequence indicator");let r=o.items[0]||new Fe(new pe(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let i=r.value??r.key;i.comment=i.comment?`${o.comment}
${i.comment}`:o.comment}o=r}e.items[t]=Oe(o)?o:new Fe(o)}}else n("Expected a sequence for this tag");return e}function La(e,n,t){let{replacer:o}=t,r=new et(e);r.tag="tag:yaml.org,2002:pairs";let i=0;if(n&&Symbol.iterator in Object(n))for(let s of n){typeof o=="function"&&(s=o.call(n,String(i++),s));let l,u;if(Array.isArray(s))if(s.length===2)l=s[0],u=s[1];else throw new TypeError(`Expected [key, value] tuple: ${s}`);else if(s&&s instanceof Object){let d=Object.keys(s);if(d.length===1)l=d[0],u=s[l];else throw new TypeError(`Expected tuple with one key, not ${d.length} keys`)}else l=s;r.items.push(lo(l,u,t))}return r}var cr={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Pa,createNode:La};var co=class e extends et{constructor(){super(),this.add=Ue.prototype.add.bind(this),this.delete=Ue.prototype.delete.bind(this),this.get=Ue.prototype.get.bind(this),this.has=Ue.prototype.has.bind(this),this.set=Ue.prototype.set.bind(this),this.tag=e.tag}toJSON(n,t){if(!t)return super.toJSON(n);let o=new Map;t?.onCreate&&t.onCreate(o);for(let r of this.items){let i,s;if(Oe(r)?(i=Je(r.key,"",t),s=Je(r.value,i,t)):i=Je(r,"",t),o.has(i))throw new Error("Ordered maps must not include duplicate keys");o.set(i,s)}return o}static from(n,t,o){let r=La(n,t,o),i=new this;return i.items=r.items,i}};co.tag="tag:yaml.org,2002:omap";var ur={collection:"seq",identify:e=>e instanceof Map,nodeClass:co,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,n){let t=Pa(e,n),o=[];for(let{key:r}of t.items)_e(r)&&(o.includes(r.value)?n(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new co,t)},createNode:(e,n,t)=>co.from(e,n,t)};function lu({value:e,source:n},t){return n&&(e?Ra:$a).test.test(n)?n:e?t.options.trueStr:t.options.falseStr}var Ra={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new pe(!0),stringify:lu},$a={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new pe(!1),stringify:lu};var cu={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:tt},uu={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():tt(e)}},du={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let n=new pe(parseFloat(e.replace(/_/g,""))),t=e.indexOf(".");if(t!==-1){let o=e.substring(t+1).replace(/_/g,"");o[o.length-1]==="0"&&(n.minFractionDigits=o.length)}return n},stringify:tt};var dr=e=>typeof e=="bigint"||Number.isInteger(e);function Yi(e,n,t,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(n+=1),e=e.substring(n).replace(/_/g,""),o){switch(t){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let s=BigInt(e);return r==="-"?BigInt(-1)*s:s}let i=parseInt(e,t);return r==="-"?-1*i:i}function Ha(e,n,t){let{value:o}=e;if(dr(o)){let r=o.toString(n);return o<0?"-"+t+r.substr(1):t+r}return tt(e)}var fu={identify:dr,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,n,t)=>Yi(e,2,2,t),stringify:e=>Ha(e,2,"0b")},pu={identify:dr,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,n,t)=>Yi(e,1,8,t),stringify:e=>Ha(e,8,"0")},mu={identify:dr,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,n,t)=>Yi(e,0,10,t),stringify:tt},hu={identify:dr,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,n,t)=>Yi(e,2,16,t),stringify:e=>Ha(e,16,"0x")};var uo=class e extends Ue{constructor(n){super(n),this.tag=e.tag}add(n){let t;Oe(n)?t=n:n&&typeof n=="object"&&"key"in n&&"value"in n&&n.value===null?t=new Fe(n.key,null):t=new Fe(n,null),hn(this.items,t.key)||this.items.push(t)}get(n,t){let o=hn(this.items,n);return!t&&Oe(o)?_e(o.key)?o.key.value:o.key:o}set(n,t){if(typeof t!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let o=hn(this.items,n);o&&!t?this.items.splice(this.items.indexOf(o),1):!o&&t&&this.items.push(new Fe(n))}toJSON(n,t){return super.toJSON(n,t,Set)}toString(n,t,o){if(!n)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},n,{allNullValues:!0}),t,o);throw new Error("Set items must all have null values")}static from(n,t,o){let{replacer:r}=o,i=new this(n);if(t&&Symbol.iterator in Object(t))for(let s of t)typeof r=="function"&&(s=r.call(t,s,s)),i.items.push(lo(s,null,o));return i}};uo.tag="tag:yaml.org,2002:set";var fr={collection:"map",identify:e=>e instanceof Set,nodeClass:uo,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,n,t)=>uo.from(e,n,t),resolve(e,n){if(Ot(e)){if(e.hasAllNullValues(!0))return Object.assign(new uo,e);n("Set items must all have null values")}else n("Expected a mapping for this tag");return e}};function Va(e,n){let t=e[0],o=t==="-"||t==="+"?e.substring(1):e,r=s=>n?BigInt(s):Number(s),i=o.replace(/_/g,"").split(":").reduce((s,l)=>s*r(60)+r(l),r(0));return t==="-"?r(-1)*i:i}function gu(e){let{value:n}=e,t=s=>s;if(typeof n=="bigint")t=s=>BigInt(s);else if(isNaN(n)||!isFinite(n))return tt(e);let o="";n<0&&(o="-",n*=t(-1));let r=t(60),i=[n%r];return n<60?i.unshift(0):(n=(n-i[0])/r,i.unshift(n%r),n>=60&&(n=(n-i[0])/r,i.unshift(n))),o+i.map(s=>String(s).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var Gi={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,n,{intAsBigInt:t})=>Va(e,t),stringify:gu},Wi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>Va(e,!1),stringify:gu},fo={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let n=e.match(fo.test);if(!n)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,t,o,r,i,s,l]=n.map(Number),u=n[7]?Number((n[7]+"00").substr(1,3)):0,d=Date.UTC(t,o-1,r,i||0,s||0,l||0,u),f=n[8];if(f&&f!=="Z"){let m=Va(f,!1);Math.abs(m)<30&&(m*=60),d-=6e4*m}return new Date(d)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var za=[Mt,Dt,gn,Ln,Ra,$a,fu,pu,mu,hu,cu,uu,du,lr,At,ur,cr,fr,Gi,Wi,fo];var wu=new Map([["core",iu],["failsafe",[Mt,Dt,gn]],["json",au],["yaml11",za],["yaml-1.1",za]]),bu={binary:lr,bool:ar,float:Bi,floatExp:zi,floatNaN:Vi,floatTime:Wi,int:Ki,intHex:qi,intOct:ji,intTime:Gi,map:Mt,merge:At,null:Ln,omap:ur,pairs:cr,seq:Dt,set:fr,timestamp:fo},yu={"tag:yaml.org,2002:binary":lr,"tag:yaml.org,2002:merge":At,"tag:yaml.org,2002:omap":ur,"tag:yaml.org,2002:pairs":cr,"tag:yaml.org,2002:set":fr,"tag:yaml.org,2002:timestamp":fo};function Ji(e,n,t){let o=wu.get(n);if(o&&!e)return t&&!o.includes(At)?o.concat(At):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let i=Array.from(wu.keys()).filter(s=>s!=="yaml11").map(s=>JSON.stringify(s)).join(", ");throw new Error(`Unknown schema "${n}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)r=r.concat(i);else typeof e=="function"&&(r=e(r.slice()));return t&&(r=r.concat(At)),r.reduce((i,s)=>{let l=typeof s=="string"?bu[s]:s;if(!l){let u=JSON.stringify(s),d=Object.keys(bu).map(f=>JSON.stringify(f)).join(", ");throw new Error(`Unknown custom tag ${u}; use one of ${d}`)}return i.includes(l)||i.push(l),i},[])}var Qh=(e,n)=>e.key<n.key?-1:e.key>n.key?1:0,pr=class e{constructor({compat:n,customTags:t,merge:o,resolveKnownTags:r,schema:i,sortMapEntries:s,toStringDefaults:l}){this.compat=Array.isArray(n)?Ji(n,"compat"):n?Ji(null,n):null,this.name=typeof i=="string"&&i||"core",this.knownTags=r?yu:{},this.tags=Ji(t,this.name,o),this.toStringOptions=l??null,Object.defineProperty(this,Ct,{value:Mt}),Object.defineProperty(this,pt,{value:gn}),Object.defineProperty(this,en,{value:Dt}),this.sortMapEntries=typeof s=="function"?s:s===!0?Qh:null}clone(){let n=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return n.tags=this.tags.slice(),n}};function vu(e,n){let t=[],o=n.directives===!0;if(n.directives!==!1&&e.directives){let u=e.directives.toString(e);u?(t.push(u),o=!0):e.directives.docStart&&(o=!0)}o&&t.push("---");let r=Mi(e,n),{commentString:i}=r.options;if(e.commentBefore){t.length!==1&&t.unshift("");let u=i(e.commentBefore);t.unshift(yt(u,""))}let s=!1,l=null;if(e.contents){if(Ie(e.contents)){if(e.contents.spaceBefore&&o&&t.push(""),e.contents.commentBefore){let f=i(e.contents.commentBefore);t.push(yt(f,""))}r.forceBlockIndent=!!e.comment,l=e.contents.comment}let u=l?void 0:()=>s=!0,d=on(e.contents,r,()=>l=null,u);l&&(d+=Ut(d,"",i(l))),(d[0]==="|"||d[0]===">")&&t[t.length-1]==="---"?t[t.length-1]=`--- ${d}`:t.push(d)}else t.push(on(e.contents,r));if(e.directives?.docEnd)if(e.comment){let u=i(e.comment);u.includes(`
`)?(t.push("..."),t.push(yt(u,""))):t.push(`... ${u}`)}else t.push("...");else{let u=e.comment;u&&s&&(u=u.replace(/^\n+/,"")),u&&((!s||l)&&t[t.length-1]!==""&&t.push(""),t.push(yt(i(u),"")))}return t.join(`
`)+`
`}var wn=class e{constructor(n,t,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,it,{value:ki});let r=null;typeof t=="function"||Array.isArray(t)?r=t:o===void 0&&t&&(o=t,t=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=i;let{version:s}=i;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(s=this.directives.yaml.version)):this.directives=new qt({version:s}),this.setSchema(s,o),this.contents=n===void 0?null:this.createNode(n,r,o)}clone(){let n=Object.create(e.prototype,{[it]:{value:ki}});return n.commentBefore=this.commentBefore,n.comment=this.comment,n.errors=this.errors.slice(),n.warnings=this.warnings.slice(),n.options=Object.assign({},this.options),this.directives&&(n.directives=this.directives.clone()),n.schema=this.schema.clone(),n.contents=Ie(this.contents)?this.contents.clone(n.schema):this.contents,this.range&&(n.range=this.range.slice()),n}add(n){po(this.contents)&&this.contents.add(n)}addIn(n,t){po(this.contents)&&this.contents.addIn(n,t)}createAlias(n,t){if(!n.anchor){let o=Ea(this);n.anchor=!t||o.has(t)?Ca(t||"a",o):t}return new tn(n.anchor)}createNode(n,t,o){let r;if(typeof t=="function")n=t.call({"":n},"",n),r=t;else if(Array.isArray(t)){let w=_=>typeof _=="number"||_ instanceof String||_ instanceof Number,y=t.filter(w).map(String);y.length>0&&(t=t.concat(y)),r=t}else o===void 0&&t&&(o=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:s,flow:l,keepUndefined:u,onTagObj:d,tag:f}=o??{},{onAnchor:m,setAnchors:p,sourceObjects:h}=Zc(this,s||"a"),b={aliasDuplicateObjects:i??!0,keepUndefined:u??!1,onAnchor:m,onTagObj:d,replacer:r,schema:this.schema,sourceObjects:h},g=nn(n,f,b);return l&&Me(g)&&(g.flow=!0),p(),g}createPair(n,t,o={}){let r=this.createNode(n,null,o),i=this.createNode(t,null,o);return new Fe(r,i)}delete(n){return po(this.contents)?this.contents.delete(n):!1}deleteIn(n){return so(n)?this.contents==null?!1:(this.contents=null,!0):po(this.contents)?this.contents.deleteIn(n):!1}get(n,t){return Me(this.contents)?this.contents.get(n,t):void 0}getIn(n,t){return so(n)?!t&&_e(this.contents)?this.contents.value:this.contents:Me(this.contents)?this.contents.getIn(n,t):void 0}has(n){return Me(this.contents)?this.contents.has(n):!1}hasIn(n){return so(n)?this.contents!==void 0:Me(this.contents)?this.contents.hasIn(n):!1}set(n,t){this.contents==null?this.contents=or(this.schema,[n],t):po(this.contents)&&this.contents.set(n,t)}setIn(n,t){so(n)?this.contents=t:this.contents==null?this.contents=or(this.schema,Array.from(n),t):po(this.contents)&&this.contents.setIn(n,t)}setSchema(n,t={}){typeof n=="number"&&(n=String(n));let o;switch(n){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new qt({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=n:this.directives=new qt({version:n}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(n);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(o)this.schema=new pr(Object.assign(o,t));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:n,jsonArg:t,mapAsMap:o,maxAliasCount:r,onAnchor:i,reviver:s}={}){let l={anchors:new Map,doc:this,keep:!n,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},u=Je(this.contents,t??"",l);if(typeof i=="function")for(let{count:d,res:f}of l.anchors.values())i(f,d);return typeof s=="function"?pn(s,{"":u},"",u):u}toJSON(n,t){return this.toJS({json:!0,jsonArg:n,mapAsMap:!1,onAnchor:t})}toString(n={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in n&&(!Number.isInteger(n.indent)||Number(n.indent)<=0)){let t=JSON.stringify(n.indent);throw new Error(`"indent" option must be a positive integer, not ${t}`)}return vu(this,n)}};function po(e){if(Me(e))return!0;throw new Error("Expected a YAML collection as document contents")}var mr=class extends Error{constructor(n,t,o,r){super(),this.name=n,this.code=o,this.message=r,this.pos=t}},Pt=class extends mr{constructor(n,t,o){super("YAMLParseError",n,t,o)}},hr=class extends mr{constructor(n,t,o){super("YAMLWarning",n,t,o)}},Ba=(e,n)=>t=>{if(t.pos[0]===-1)return;t.linePos=t.pos.map(l=>n.linePos(l));let{line:o,col:r}=t.linePos[0];t.message+=` at line ${o}, column ${r}`;let i=r-1,s=e.substring(n.lineStarts[o-1],n.lineStarts[o]).replace(/[\n\r]+$/,"");if(i>=60&&s.length>80){let l=Math.min(i-39,s.length-79);s="\u2026"+s.substring(l),i-=l-1}if(s.length>80&&(s=s.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(s.substring(0,i))){let l=e.substring(n.lineStarts[o-2],n.lineStarts[o-1]);l.length>80&&(l=l.substring(0,79)+`\u2026
`),s=l+s}if(/[^ ]/.test(s)){let l=1,u=t.linePos[1];u?.line===o&&u.col>r&&(l=Math.max(1,Math.min(u.col-r,80-i)));let d=" ".repeat(i)+"^".repeat(l);t.message+=`:

${s}
${d}
`}};function Yt(e,{flow:n,indicator:t,next:o,offset:r,onError:i,parentIndent:s,startOnNewline:l}){let u=!1,d=l,f=l,m="",p="",h=!1,b=!1,g=null,w=null,y=null,_=null,v=null,S=null,N=null;for(let A of e)switch(b&&(A.type!=="space"&&A.type!=="newline"&&A.type!=="comma"&&i(A.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),b=!1),g&&(d&&A.type!=="comment"&&A.type!=="newline"&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),g=null),A.type){case"space":!n&&(t!=="doc-start"||o?.type!=="flow-collection")&&A.source.includes("	")&&(g=A),f=!0;break;case"comment":{f||i(A,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let V=A.source.substring(1)||" ";m?m+=p+V:m=V,p="",d=!1;break}case"newline":d?m?m+=A.source:(!S||t!=="seq-item-ind")&&(u=!0):p+=A.source,d=!0,h=!0,(w||y)&&(_=A),f=!0;break;case"anchor":w&&i(A,"MULTIPLE_ANCHORS","A node can have at most one anchor"),A.source.endsWith(":")&&i(A.offset+A.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),w=A,N??(N=A.offset),d=!1,f=!1,b=!0;break;case"tag":{y&&i(A,"MULTIPLE_TAGS","A node can have at most one tag"),y=A,N??(N=A.offset),d=!1,f=!1,b=!0;break}case t:(w||y)&&i(A,"BAD_PROP_ORDER",`Anchors and tags must be after the ${A.source} indicator`),S&&i(A,"UNEXPECTED_TOKEN",`Unexpected ${A.source} in ${n??"collection"}`),S=A,d=t==="seq-item-ind"||t==="explicit-key-ind",f=!1;break;case"comma":if(n){v&&i(A,"UNEXPECTED_TOKEN",`Unexpected , in ${n}`),v=A,d=!1,f=!1;break}default:i(A,"UNEXPECTED_TOKEN",`Unexpected ${A.type} token`),d=!1,f=!1}let O=e[e.length-1],M=O?O.offset+O.source.length:r;return b&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&i(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),g&&(d&&g.indent<=s||o?.type==="block-map"||o?.type==="block-seq")&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:v,found:S,spaceBefore:u,comment:m,hasNewline:h,anchor:w,tag:y,newlineAfterProp:_,end:M,start:N??M}}function bn(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let n of e.end)if(n.type==="newline")return!0}return!1;case"flow-collection":for(let n of e.items){for(let t of n.start)if(t.type==="newline")return!0;if(n.sep){for(let t of n.sep)if(t.type==="newline")return!0}if(bn(n.key)||bn(n.value))return!0}return!1;default:return!0}}function gr(e,n,t){if(n?.type==="flow-collection"){let o=n.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&bn(n)&&t(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function Xi(e,n,t){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(i,s)=>i===s||_e(i)&&_e(s)&&i.value===s.value;return n.some(i=>r(i.key,t))}var xu="All mapping items must start at the same column";function ku({composeNode:e,composeEmptyNode:n},t,o,r,i){let s=i?.nodeClass??Ue,l=new s(t.schema);t.atRoot&&(t.atRoot=!1);let u=o.offset,d=null;for(let f of o.items){let{start:m,key:p,sep:h,value:b}=f,g=Yt(m,{indicator:"explicit-key-ind",next:p??h?.[0],offset:u,onError:r,parentIndent:o.indent,startOnNewline:!0}),w=!g.found;if(w){if(p&&(p.type==="block-seq"?r(u,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in p&&p.indent!==o.indent&&r(u,"BAD_INDENT",xu)),!g.anchor&&!g.tag&&!h){d=g.end,g.comment&&(l.comment?l.comment+=`
`+g.comment:l.comment=g.comment);continue}(g.newlineAfterProp||bn(p))&&r(p??m[m.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else g.found?.indent!==o.indent&&r(u,"BAD_INDENT",xu);t.atKey=!0;let y=g.end,_=p?e(t,p,g,r):n(t,y,m,null,g,r);t.schema.compat&&gr(o.indent,p,r),t.atKey=!1,Xi(t,l.items,_)&&r(y,"DUPLICATE_KEY","Map keys must be unique");let v=Yt(h??[],{indicator:"map-value-ind",next:b,offset:_.range[2],onError:r,parentIndent:o.indent,startOnNewline:!p||p.type==="block-scalar"});if(u=v.end,v.found){w&&(b?.type==="block-map"&&!v.hasNewline&&r(u,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),t.options.strict&&g.start<v.found.offset-1024&&r(_.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let S=b?e(t,b,v,r):n(t,u,h,null,v,r);t.schema.compat&&gr(o.indent,b,r),u=S.range[2];let N=new Fe(_,S);t.options.keepSourceTokens&&(N.srcToken=f),l.items.push(N)}else{w&&r(_.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),v.comment&&(_.comment?_.comment+=`
`+v.comment:_.comment=v.comment);let S=new Fe(_);t.options.keepSourceTokens&&(S.srcToken=f),l.items.push(S)}}return d&&d<u&&r(d,"IMPOSSIBLE","Map comment with trailing content"),l.range=[o.offset,u,d??u],l}function Su({composeNode:e,composeEmptyNode:n},t,o,r,i){let s=i?.nodeClass??et,l=new s(t.schema);t.atRoot&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let u=o.offset,d=null;for(let{start:f,value:m}of o.items){let p=Yt(f,{indicator:"seq-item-ind",next:m,offset:u,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!p.found)if(p.anchor||p.tag||m)m?.type==="block-seq"?r(p.end,"BAD_INDENT","All sequence items must start at the same column"):r(u,"MISSING_CHAR","Sequence item without - indicator");else{d=p.end,p.comment&&(l.comment=p.comment);continue}let h=m?e(t,m,p,r):n(t,p.end,f,null,p,r);t.schema.compat&&gr(o.indent,m,r),u=h.range[2],l.items.push(h)}return l.range=[o.offset,u,d??u],l}function Gt(e,n,t,o){let r="";if(e){let i=!1,s="";for(let l of e){let{source:u,type:d}=l;switch(d){case"space":i=!0;break;case"comment":{t&&!i&&o(l,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let f=u.substring(1)||" ";r?r+=s+f:r=f,s="";break}case"newline":r&&(s+=u),i=!0;break;default:o(l,"UNEXPECTED_TOKEN",`Unexpected ${d} at node end`)}n+=u.length}}return{comment:r,offset:n}}var Fa="Block collections are not allowed within flow collections",ja=e=>e&&(e.type==="block-map"||e.type==="block-seq");function Nu({composeNode:e,composeEmptyNode:n},t,o,r,i){let s=o.start.source==="{",l=s?"flow map":"flow sequence",u=i?.nodeClass??(s?Ue:et),d=new u(t.schema);d.flow=!0;let f=t.atRoot;f&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let m=o.offset+o.start.source.length;for(let w=0;w<o.items.length;++w){let y=o.items[w],{start:_,key:v,sep:S,value:N}=y,O=Yt(_,{flow:l,indicator:"explicit-key-ind",next:v??S?.[0],offset:m,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!O.found){if(!O.anchor&&!O.tag&&!S&&!N){w===0&&O.comma?r(O.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${l}`):w<o.items.length-1&&r(O.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${l}`),O.comment&&(d.comment?d.comment+=`
`+O.comment:d.comment=O.comment),m=O.end;continue}!s&&t.options.strict&&bn(v)&&r(v,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(w===0)O.comma&&r(O.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${l}`);else if(O.comma||r(O.start,"MISSING_CHAR",`Missing , between ${l} items`),O.comment){let M="";e:for(let A of _)switch(A.type){case"comma":case"space":break;case"comment":M=A.source.substring(1);break e;default:break e}if(M){let A=d.items[d.items.length-1];Oe(A)&&(A=A.value??A.key),A.comment?A.comment+=`
`+M:A.comment=M,O.comment=O.comment.substring(M.length+1)}}if(!s&&!S&&!O.found){let M=N?e(t,N,O,r):n(t,O.end,S,null,O,r);d.items.push(M),m=M.range[2],ja(N)&&r(M.range,"BLOCK_IN_FLOW",Fa)}else{t.atKey=!0;let M=O.end,A=v?e(t,v,O,r):n(t,M,_,null,O,r);ja(v)&&r(A.range,"BLOCK_IN_FLOW",Fa),t.atKey=!1;let V=Yt(S??[],{flow:l,indicator:"map-value-ind",next:N,offset:A.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(V.found){if(!s&&!O.found&&t.options.strict){if(S)for(let J of S){if(J===V.found)break;if(J.type==="newline"){r(J,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}O.start<V.found.offset-1024&&r(V.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else N&&("source"in N&&N.source?.[0]===":"?r(N,"MISSING_CHAR",`Missing space after : in ${l}`):r(V.start,"MISSING_CHAR",`Missing , or : between ${l} items`));let X=N?e(t,N,V,r):V.found?n(t,V.end,S,null,V,r):null;X?ja(N)&&r(X.range,"BLOCK_IN_FLOW",Fa):V.comment&&(A.comment?A.comment+=`
`+V.comment:A.comment=V.comment);let K=new Fe(A,X);if(t.options.keepSourceTokens&&(K.srcToken=y),s){let J=d;Xi(t,J.items,A)&&r(M,"DUPLICATE_KEY","Map keys must be unique"),J.items.push(K)}else{let J=new Ue(t.schema);J.flow=!0,J.items.push(K);let G=(X??A).range;J.range=[A.range[0],G[1],G[2]],d.items.push(J)}m=X?X.range[2]:V.end}}let p=s?"}":"]",[h,...b]=o.end,g=m;if(h?.source===p)g=h.offset+h.source.length;else{let w=l[0].toUpperCase()+l.substring(1),y=f?`${w} must end with a ${p}`:`${w} in block collection must be sufficiently indented and end with a ${p}`;r(m,f?"MISSING_CHAR":"BAD_INDENT",y),h&&h.source.length!==1&&b.unshift(h)}if(b.length>0){let w=Gt(b,g,t.options.strict,r);w.comment&&(d.comment?d.comment+=`
`+w.comment:d.comment=w.comment),d.range=[o.offset,g,w.offset]}else d.range=[o.offset,g,g];return d}function Ka(e,n,t,o,r,i){let s=t.type==="block-map"?ku(e,n,t,o,i):t.type==="block-seq"?Su(e,n,t,o,i):Nu(e,n,t,o,i),l=s.constructor;return r==="!"||r===l.tagName?(s.tag=l.tagName,s):(r&&(s.tag=r),s)}function _u(e,n,t,o,r){let i=o.tag,s=i?n.directives.tagName(i.source,p=>r(i,"TAG_RESOLVE_FAILED",p)):null;if(t.type==="block-seq"){let{anchor:p,newlineAfterProp:h}=o,b=p&&i?p.offset>i.offset?p:i:p??i;b&&(!h||h.offset<b.offset)&&r(b,"MISSING_CHAR","Missing newline after block sequence props")}let l=t.type==="block-map"?"map":t.type==="block-seq"?"seq":t.start.source==="{"?"map":"seq";if(!i||!s||s==="!"||s===Ue.tagName&&l==="map"||s===et.tagName&&l==="seq")return Ka(e,n,t,r,s);let u=n.schema.tags.find(p=>p.tag===s&&p.collection===l);if(!u){let p=n.schema.knownTags[s];if(p?.collection===l)n.schema.tags.push(Object.assign({},p,{default:!1})),u=p;else return p?r(i,"BAD_COLLECTION_TYPE",`${p.tag} used for ${l} collection, but expects ${p.collection??"scalar"}`,!0):r(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${s}`,!0),Ka(e,n,t,r,s)}let d=Ka(e,n,t,r,s,u),f=u.resolve?.(d,p=>r(i,"TAG_RESOLVE_FAILED",p),n.options)??d,m=Ie(f)?f:new pe(f);return m.range=d.range,m.tag=s,u?.format&&(m.format=u.format),m}function qa(e,n,t){let o=n.offset,r=eg(n,e.options.strict,t);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let i=r.mode===">"?pe.BLOCK_FOLDED:pe.BLOCK_LITERAL,s=n.source?tg(n.source):[],l=s.length;for(let g=s.length-1;g>=0;--g){let w=s[g][1];if(w===""||w==="\r")l=g;else break}if(l===0){let g=r.chomp==="+"&&s.length>0?`
`.repeat(Math.max(1,s.length-1)):"",w=o+r.length;return n.source&&(w+=n.source.length),{value:g,type:i,comment:r.comment,range:[o,w,w]}}let u=n.indent+r.indent,d=n.offset+r.length,f=0;for(let g=0;g<l;++g){let[w,y]=s[g];if(y===""||y==="\r")r.indent===0&&w.length>u&&(u=w.length);else{w.length<u&&t(d+w.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(u=w.length),f=g,u===0&&!e.atRoot&&t(d,"BAD_INDENT","Block scalar values in collections must be indented");break}d+=w.length+y.length+1}for(let g=s.length-1;g>=l;--g)s[g][0].length>u&&(l=g+1);let m="",p="",h=!1;for(let g=0;g<f;++g)m+=s[g][0].slice(u)+`
`;for(let g=f;g<l;++g){let[w,y]=s[g];d+=w.length+y.length+1;let _=y[y.length-1]==="\r";if(_&&(y=y.slice(0,-1)),y&&w.length<u){let S=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;t(d-y.length-(_?2:1),"BAD_INDENT",S),w=""}i===pe.BLOCK_LITERAL?(m+=p+w.slice(u)+y,p=`
`):w.length>u||y[0]==="	"?(p===" "?p=`
`:!h&&p===`
`&&(p=`

`),m+=p+w.slice(u)+y,p=`
`,h=!0):y===""?p===`
`?m+=`
`:p=`
`:(m+=p+y,p=" ",h=!1)}switch(r.chomp){case"-":break;case"+":for(let g=l;g<s.length;++g)m+=`
`+s[g][0].slice(u);m[m.length-1]!==`
`&&(m+=`
`);break;default:m+=`
`}let b=o+r.length+n.source.length;return{value:m,type:i,comment:r.comment,range:[o,b,b]}}function eg({offset:e,props:n},t,o){if(n[0].type!=="block-scalar-header")return o(n[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=n[0],i=r[0],s=0,l="",u=-1;for(let p=1;p<r.length;++p){let h=r[p];if(!l&&(h==="-"||h==="+"))l=h;else{let b=Number(h);!s&&b?s=b:u===-1&&(u=e+p)}}u!==-1&&o(u,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let d=!1,f="",m=r.length;for(let p=1;p<n.length;++p){let h=n[p];switch(h.type){case"space":d=!0;case"newline":m+=h.source.length;break;case"comment":t&&!d&&o(h,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),m+=h.source.length,f=h.source.substring(1);break;case"error":o(h,"UNEXPECTED_TOKEN",h.message),m+=h.source.length;break;default:{let b=`Unexpected token in block scalar header: ${h.type}`;o(h,"UNEXPECTED_TOKEN",b);let g=h.source;g&&typeof g=="string"&&(m+=g.length)}}}return{mode:i,indent:s,chomp:l,comment:f,length:m}}function tg(e){let n=e.split(/\n( *)/),t=n[0],o=t.match(/^( *)/),i=[o?.[1]?[o[1],t.slice(o[1].length)]:["",t]];for(let s=1;s<n.length;s+=2)i.push([n[s],n[s+1]]);return i}function Ua(e,n,t){let{offset:o,type:r,source:i,end:s}=e,l,u,d=(p,h,b)=>t(o+p,h,b);switch(r){case"scalar":l=pe.PLAIN,u=ng(i,d);break;case"single-quoted-scalar":l=pe.QUOTE_SINGLE,u=og(i,d);break;case"double-quoted-scalar":l=pe.QUOTE_DOUBLE,u=rg(i,d);break;default:return t(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+i.length,o+i.length]}}let f=o+i.length,m=Gt(s,f,n,t);return{value:u,type:l,comment:m.comment,range:[o,f,m.offset]}}function ng(e,n){let t="";switch(e[0]){case"	":t="a tab character";break;case",":t="flow indicator character ,";break;case"%":t="directive indicator character %";break;case"|":case">":{t=`block scalar indicator ${e[0]}`;break}case"@":case"`":{t=`reserved character ${e[0]}`;break}}return t&&n(0,"BAD_SCALAR_START",`Plain value cannot start with ${t}`),Eu(e)}function og(e,n){return(e[e.length-1]!=="'"||e.length===1)&&n(e.length,"MISSING_CHAR","Missing closing 'quote"),Eu(e.slice(1,-1)).replace(/''/g,"'")}function Eu(e){let n=/(.*?)\r?\n/sy,t=n.exec(e);if(!t)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let i=t[1].replace(o,""),s=" ",l=n.lastIndex;for(;t=n.exec(e);){let d=t[1].replace(r,"");d===""?s===`
`?i+=s:s=`
`:(i+=s+d,s=" "),l=n.lastIndex}let u=/[ \t]*(.*)/sy;return u.lastIndex=l,t=u.exec(e),i+s+(t?.[1]??"")}function rg(e,n){let t="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:i,offset:s}=ig(e,o);t+=i,o=s}else if(r==="\\"){let i=e[++o],s=sg[i];if(s)t+=s;else if(i===`
`)for(i=e[o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="\r"&&e[o+1]===`
`)for(i=e[++o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="x"||i==="u"||i==="U"){let l=i==="x"?2:i==="u"?4:8;t+=ag(e,o+1,l,n),o+=l}else{let l=e.substr(o-1,2);n(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${l}`),t+=l}}else if(r===" "||r==="	"){let i=o,s=e[o+1];for(;s===" "||s==="	";)s=e[++o+1];s!==`
`&&!(s==="\r"&&e[o+2]===`
`)&&(t+=o>i?e.slice(i,o+1):r)}else t+=r}return(e[e.length-1]!=='"'||e.length===1)&&n(e.length,"MISSING_CHAR",'Missing closing "quote'),t}function ig(e,n){let t="",o=e[n+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[n+2]!==`
`);)o===`
`&&(t+=`
`),n+=1,o=e[n+1];return t||(t=" "),{fold:t,offset:n}}var sg={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function ag(e,n,t,o){let r=e.substr(n,t),s=r.length===t&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(s)}catch{let l=e.substr(n-2,t+2);return o(n-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${l}`),l}}function Ya(e,n,t,o){let{value:r,type:i,comment:s,range:l}=n.type==="block-scalar"?qa(e,n,o):Ua(n,e.options.strict,o),u=t?e.directives.tagName(t.source,m=>o(t,"TAG_RESOLVE_FAILED",m)):null,d;e.options.stringKeys&&e.atKey?d=e.schema[pt]:u?d=lg(e.schema,r,u,t,o):n.type==="scalar"?d=cg(e,r,n,o):d=e.schema[pt];let f;try{let m=d.resolve(r,p=>o(t??n,"TAG_RESOLVE_FAILED",p),e.options);f=_e(m)?m:new pe(m)}catch(m){let p=m instanceof Error?m.message:String(m);o(t??n,"TAG_RESOLVE_FAILED",p),f=new pe(r)}return f.range=l,f.source=r,i&&(f.type=i),u&&(f.tag=u),d.format&&(f.format=d.format),s&&(f.comment=s),f}function lg(e,n,t,o,r){if(t==="!")return e[pt];let i=[];for(let l of e.tags)if(!l.collection&&l.tag===t)if(l.default&&l.test)i.push(l);else return l;for(let l of i)if(l.test?.test(n))return l;let s=e.knownTags[t];return s&&!s.collection?(e.tags.push(Object.assign({},s,{default:!1,test:void 0})),s):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${t}`,t!=="tag:yaml.org,2002:str"),e[pt])}function cg({atKey:e,directives:n,schema:t},o,r,i){let s=t.tags.find(l=>(l.default===!0||e&&l.default==="key")&&l.test?.test(o))||t[pt];if(t.compat){let l=t.compat.find(u=>u.default&&u.test?.test(o))??t[pt];if(s.tag!==l.tag){let u=n.tagString(s.tag),d=n.tagString(l.tag),f=`Value may be parsed as either ${u} or ${d}`;i(r,"TAG_RESOLVE_FAILED",f,!0)}}return s}function Cu(e,n,t){if(n){t??(t=n.length);for(let o=t-1;o>=0;--o){let r=n[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=n[++o];r?.type==="space";)e+=r.source.length,r=n[++o];break}}return e}var ug={composeNode:Ga,composeEmptyNode:Zi};function Ga(e,n,t,o){let r=e.atKey,{spaceBefore:i,comment:s,anchor:l,tag:u}=t,d,f=!0;switch(n.type){case"alias":d=dg(e,n,o),(l||u)&&o(n,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":d=Ya(e,n,u,o),l&&(d.anchor=l.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{d=_u(ug,e,n,t,o),l&&(d.anchor=l.source.substring(1))}catch(m){let p=m instanceof Error?m.message:String(m);o(n,"RESOURCE_EXHAUSTION",p)}break;default:{let m=n.type==="error"?n.message:`Unsupported token (type: ${n.type})`;o(n,"UNEXPECTED_TOKEN",m),f=!1}}return d??(d=Zi(e,n.offset,void 0,null,t,o)),l&&d.anchor===""&&o(l,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!_e(d)||typeof d.value!="string"||d.tag&&d.tag!=="tag:yaml.org,2002:str")&&o(u??n,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(d.spaceBefore=!0),s&&(n.type==="scalar"&&n.source===""?d.comment=s:d.commentBefore=s),e.options.keepSourceTokens&&f&&(d.srcToken=n),d}function Zi(e,n,t,o,{spaceBefore:r,comment:i,anchor:s,tag:l,end:u},d){let f={type:"scalar",offset:Cu(n,t,o),indent:-1,source:""},m=Ya(e,f,l,d);return s&&(m.anchor=s.source.substring(1),m.anchor===""&&d(s,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(m.spaceBefore=!0),i&&(m.comment=i,m.range[2]=u),m}function dg({options:e},{offset:n,source:t,end:o},r){let i=new tn(t.substring(1));i.source===""&&r(n,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&r(n+t.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let s=n+t.length,l=Gt(o,s,e.strict,r);return i.range=[n,s,l.offset],l.comment&&(i.comment=l.comment),i}function Tu(e,n,{offset:t,start:o,value:r,end:i},s){let l=Object.assign({_directives:n},e),u=new wn(void 0,l),d={atKey:!1,atRoot:!0,directives:u.directives,options:u.options,schema:u.schema},f=Yt(o,{indicator:"doc-start",next:r??i?.[0],offset:t,onError:s,parentIndent:0,startOnNewline:!0});f.found&&(u.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!f.hasNewline&&s(f.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),u.contents=r?Ga(d,r,f,s):Zi(d,f.end,o,null,f,s);let m=u.contents.range[2],p=Gt(i,m,!1,s);return p.comment&&(u.comment=p.comment),u.range=[t,m,p.offset],u}function wr(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:n,source:t}=e;return[n,n+(typeof t=="string"?t.length:1)]}function Ou(e){let n="",t=!1,o=!1;for(let r=0;r<e.length;++r){let i=e[r];switch(i[0]){case"#":n+=(n===""?"":o?`

`:`
`)+(i.substring(1)||" "),t=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),t=!1;break;default:t||(o=!0),t=!1}}return{comment:n,afterEmptyLine:o}}var br=class{constructor(n={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(t,o,r,i)=>{let s=wr(t);i?this.warnings.push(new hr(s,o,r)):this.errors.push(new Pt(s,o,r))},this.directives=new qt({version:n.version||"1.2"}),this.options=n}decorate(n,t){let{comment:o,afterEmptyLine:r}=Ou(this.prelude);if(o){let i=n.contents;if(t)n.comment=n.comment?`${n.comment}
${o}`:o;else if(r||n.directives.docStart||!i)n.commentBefore=o;else if(Me(i)&&!i.flow&&i.items.length>0){let s=i.items[0];Oe(s)&&(s=s.key);let l=s.commentBefore;s.commentBefore=l?`${o}
${l}`:o}else{let s=i.commentBefore;i.commentBefore=s?`${o}
${s}`:o}}if(t){for(let i=0;i<this.errors.length;++i)n.errors.push(this.errors[i]);for(let i=0;i<this.warnings.length;++i)n.warnings.push(this.warnings[i])}else n.errors=this.errors,n.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:Ou(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(n,t=!1,o=-1){for(let r of n)yield*this.next(r);yield*this.end(t,o)}*next(n){switch(n.type){case"directive":this.directives.add(n.source,(t,o,r)=>{let i=wr(n);i[0]+=t,this.onError(i,"BAD_DIRECTIVE",o,r)}),this.prelude.push(n.source),this.atDirectives=!0;break;case"document":{let t=Tu(this.options,this.directives,n,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(n,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(n.source);break;case"error":{let t=n.source?`${n.message}: ${JSON.stringify(n.source)}`:n.message,o=new Pt(wr(n),"UNEXPECTED_TOKEN",t);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new Pt(wr(n),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let t=Gt(n.end,n.offset+n.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new Pt(wr(n),"UNEXPECTED_TOKEN",`Unsupported token ${n.type}`))}}*end(n=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(n){let o=Object.assign({_directives:this.directives},this.options),r=new wn(void 0,o);this.atDirectives&&this.onError(t,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,t,t],this.decorate(r,!1),yield r}}};var Wa=Symbol("break visit"),fg=Symbol("skip children"),Iu=Symbol("remove item");function Rn(e,n){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),Au(Object.freeze([]),e,n)}Rn.BREAK=Wa;Rn.SKIP=fg;Rn.REMOVE=Iu;Rn.itemAtPath=(e,n)=>{let t=e;for(let[o,r]of n){let i=t?.[o];if(i&&"items"in i)t=i.items[r];else return}return t};Rn.parentCollection=(e,n)=>{let t=Rn.itemAtPath(e,n.slice(0,-1)),o=n[n.length-1][0],r=t?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function Au(e,n,t){let o=t(n,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let i=n[r];if(i&&"items"in i){for(let s=0;s<i.items.length;++s){let l=Au(Object.freeze(e.concat([[r,s]])),i.items[s],t);if(typeof l=="number")s=l-1;else{if(l===Wa)return Wa;l===Iu&&(i.items.splice(s,1),s-=1)}}typeof o=="function"&&r==="key"&&(o=o(n,e))}}return typeof o=="function"?o(n,e):o}var Ja="\uFEFF",Xa="",Za="",Qi="";function Mu(e){switch(e){case Ja:return"byte-order-mark";case Xa:return"doc-mode";case Za:return"flow-error-end";case Qi:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function Lt(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var Du=new Set("0123456789ABCDEFabcdef"),mg=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),es=new Set(",[]{}"),hg=new Set(` ,[]{}
\r	`),Qa=e=>!e||hg.has(e),yr=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(n,t=!1){if(n){if(typeof n!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+n:n,this.lineEndPos=null}this.atEnd=!t;let o=this.next??"stream";for(;o&&(t||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let n=this.pos,t=this.buffer[n];for(;t===" "||t==="	";)t=this.buffer[++n];return!t||t==="#"||t===`
`?!0:t==="\r"?this.buffer[n+1]===`
`:!1}charAt(n){return this.buffer[this.pos+n]}continueScalar(n){let t=this.buffer[n];if(this.indentNext>0){let o=0;for(;t===" ";)t=this.buffer[++o+n];if(t==="\r"){let r=this.buffer[o+n+1];if(r===`
`||!r&&!this.atEnd)return n+o+1}return t===`
`||o>=this.indentNext||!t&&!this.atEnd?n+o:-1}if(t==="-"||t==="."){let o=this.buffer.substr(n,3);if((o==="---"||o==="...")&&Lt(this.buffer[n+3]))return-1}return n}getLine(){let n=this.lineEndPos;return(typeof n!="number"||n!==-1&&n<this.pos)&&(n=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=n),n===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[n-1]==="\r"&&(n-=1),this.buffer.substring(this.pos,n))}hasChars(n){return this.pos+n<=this.buffer.length}setNext(n){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=n,null}peek(n){return this.buffer.substr(this.pos,n)}*parseNext(n){switch(n){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let n=this.getLine();if(n===null)return this.setNext("stream");if(n[0]===Ja&&(yield*this.pushCount(1),n=n.substring(1)),n[0]==="%"){let t=n.length,o=n.indexOf("#");for(;o!==-1;){let i=n[o-1];if(i===" "||i==="	"){t=o-1;break}else o=n.indexOf("#",o+1)}for(;;){let i=n[t-1];if(i===" "||i==="	")t-=1;else break}let r=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(n.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let t=yield*this.pushSpaces(!0);return yield*this.pushCount(n.length-t),yield*this.pushNewline(),"stream"}return yield Xa,yield*this.parseLineStart()}*parseLineStart(){let n=this.charAt(0);if(!n&&!this.atEnd)return this.setNext("line-start");if(n==="-"||n==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let t=this.peek(3);if((t==="---"||t==="...")&&Lt(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,t==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!Lt(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[n,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext("block-start");if((n==="-"||n==="?"||n===":")&&Lt(t)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let n=this.getLine();if(n===null)return this.setNext("doc");let t=yield*this.pushIndicators();switch(n[t]){case"#":yield*this.pushCount(n.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(Qa),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(n.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let n,t,o=-1;do n=yield*this.pushNewline(),n>0?(t=yield*this.pushSpaces(!1),this.indentValue=o=t):t=0,t+=yield*this.pushSpaces(!0);while(n+t>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&Lt(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield Za,yield*this.parseLineStart();let i=0;for(;r[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(Qa),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let s=this.charAt(1);if(this.flowKey||Lt(s)||s===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let n=this.charAt(0),t=this.buffer.indexOf(n,this.pos+1);if(n==="'")for(;t!==-1&&this.buffer[t+1]==="'";)t=this.buffer.indexOf("'",t+2);else for(;t!==-1;){let i=0;for(;this.buffer[t-1-i]==="\\";)i+=1;if(i%2===0)break;t=this.buffer.indexOf('"',t+1)}let o=this.buffer.substring(0,t),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let i=this.continueScalar(r+1);if(i===-1)break;r=o.indexOf(`
`,i)}r!==-1&&(t=r-(o[r-1]==="\r"?2:1))}if(t===-1){if(!this.atEnd)return this.setNext("quoted-scalar");t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let n=this.pos;for(;;){let t=this.buffer[++n];if(t==="+")this.blockScalarKeep=!0;else if(t>"0"&&t<="9")this.blockScalarIndent=Number(t)-1;else if(t!=="-")break}return yield*this.pushUntil(t=>Lt(t)||t==="#")}*parseBlockScalar(){let n=this.pos-1,t=0,o;e:for(let i=this.pos;o=this.buffer[i];++i)switch(o){case" ":t+=1;break;case`
`:n=i,t=0;break;case"\r":{let s=this.buffer[i+1];if(!s&&!this.atEnd)return this.setNext("block-scalar");if(s===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(t>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=t:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(n+1);if(i===-1)break;n=this.buffer.indexOf(`
`,i)}while(n!==-1);if(n===-1){if(!this.atEnd)return this.setNext("block-scalar");n=this.buffer.length}}let r=n+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];n=r-1}else if(!this.blockScalarKeep)do{let i=n-1,s=this.buffer[i];s==="\r"&&(s=this.buffer[--i]);let l=i;for(;s===" ";)s=this.buffer[--i];if(s===`
`&&i>=this.pos&&i+1+t>l)n=i;else break}while(!0);return yield Qi,yield*this.pushToIndex(n+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let n=this.flowLevel>0,t=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let i=this.buffer[o+1];if(Lt(i)||n&&es.has(i))break;t=o}else if(Lt(r)){let i=this.buffer[o+1];if(r==="\r"&&(i===`
`?(o+=1,r=`
`,i=this.buffer[o+1]):t=o),i==="#"||n&&es.has(i))break;if(r===`
`){let s=this.continueScalar(o+1);if(s===-1)break;o=Math.max(o,s-2)}}else{if(n&&es.has(r))break;t=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield Qi,yield*this.pushToIndex(t+1,!0),n?"flow":"doc")}*pushCount(n){return n>0?(yield this.buffer.substr(this.pos,n),this.pos+=n,n):0}*pushToIndex(n,t){let o=this.buffer.slice(this.pos,n);return o?(yield o,this.pos+=o.length,o.length):(t&&(yield""),0)}*pushIndicators(){let n=0;e:for(;;){switch(this.charAt(0)){case"!":n+=yield*this.pushTag(),n+=yield*this.pushSpaces(!0);continue e;case"&":n+=yield*this.pushUntil(Qa),n+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let t=this.flowLevel>0,o=this.charAt(1);if(Lt(o)||t&&es.has(o)){t?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,n+=yield*this.pushCount(1),n+=yield*this.pushSpaces(!0);continue e}}}break e}return n}*pushTag(){if(this.charAt(1)==="<"){let n=this.pos+2,t=this.buffer[n];for(;!Lt(t)&&t!==">";)t=this.buffer[++n];return yield*this.pushToIndex(t===">"?n+1:n,!1)}else{let n=this.pos+1,t=this.buffer[n];for(;t;)if(mg.has(t))t=this.buffer[++n];else if(t==="%"&&Du.has(this.buffer[n+1])&&Du.has(this.buffer[n+2]))t=this.buffer[n+=3];else break;return yield*this.pushToIndex(n,!1)}}*pushNewline(){let n=this.buffer[this.pos];return n===`
`?yield*this.pushCount(1):n==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(n){let t=this.pos-1,o;do o=this.buffer[++t];while(o===" "||n&&o==="	");let r=t-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=t),r}*pushUntil(n){let t=this.pos,o=this.buffer[t];for(;!n(o);)o=this.buffer[++t];return yield*this.pushToIndex(t,!1)}};var vr=class{constructor(){this.lineStarts=[],this.addNewLine=n=>this.lineStarts.push(n),this.linePos=n=>{let t=0,o=this.lineStarts.length;for(;t<o;){let i=t+o>>1;this.lineStarts[i]<n?t=i+1:o=i}if(this.lineStarts[t]===n)return{line:t+1,col:1};if(t===0)return{line:0,col:n};let r=this.lineStarts[t-1];return{line:t,col:n-r+1}}}};function yn(e,n){for(let t=0;t<e.length;++t)if(e[t].type===n)return!0;return!1}function Pu(e){for(let n=0;n<e.length;++n)switch(e[n].type){case"space":case"comment":case"newline":break;default:return n}return-1}function Ru(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function ts(e){switch(e.type){case"document":return e.start;case"block-map":{let n=e.items[e.items.length-1];return n.sep??n.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function mo(e){if(e.length===0)return[];let n=e.length;e:for(;--n>=0;)switch(e[n].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++n]?.type==="space";);return e.splice(n,e.length)}function ns(e,n){if(n.length<1e5)Array.prototype.push.apply(e,n);else for(let t=0;t<n.length;++t)e.push(n[t])}function Lu(e){if(e.start.type==="flow-seq-start")for(let n of e.items)n.sep&&!n.value&&!yn(n.start,"explicit-key-ind")&&!yn(n.sep,"map-value-ind")&&(n.key&&(n.value=n.key),delete n.key,Ru(n.value)?n.value.end?ns(n.value.end,n.sep):n.value.end=n.sep:ns(n.start,n.sep),delete n.sep)}var xr=class{constructor(n){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new yr,this.onNewLine=n}*parse(n,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(n,t))yield*this.next(o);t||(yield*this.end())}*next(n){if(this.source=n,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=n.length;return}let t=Mu(n);if(t)if(t==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=t,yield*this.step(),t){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+n.length);break;case"space":this.atNewLine&&n[0]===" "&&(this.indent+=n.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=n.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=n.length}else{let o=`Not a YAML token: ${n}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:n}),this.offset+=n.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let n=this.peek(1);if(this.type==="doc-end"&&n?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!n)return yield*this.stream();switch(n.type){case"document":return yield*this.document(n);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(n);case"block-scalar":return yield*this.blockScalar(n);case"block-map":return yield*this.blockMap(n);case"block-seq":return yield*this.blockSequence(n);case"flow-collection":return yield*this.flowCollection(n);case"doc-end":return yield*this.documentEnd(n)}yield*this.pop()}peek(n){return this.stack[this.stack.length-n]}*pop(n){let t=n??this.stack.pop();if(!t)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield t;else{let o=this.peek(1);switch(t.type==="block-scalar"?t.indent="indent"in o?o.indent:0:t.type==="flow-collection"&&o.type==="document"&&(t.indent=0),t.type==="flow-collection"&&Lu(t),o.type){case"document":o.value=t;break;case"block-scalar":o.props.push(t);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=t;else{Object.assign(r,{key:t,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:t}):r.value=t;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:t,sep:[]}):r.sep?r.value=t:Object.assign(r,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(t.type==="block-map"||t.type==="block-seq")){let r=t.items[t.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&Pu(r.start)===-1&&(t.indent===0||r.start.every(i=>i.type!=="comment"||i.indent<t.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let n={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&n.start.push(this.sourceToken),this.stack.push(n);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(n){if(n.value)return yield*this.lineEnd(n);switch(this.type){case"doc-start":{Pu(n.start)!==-1?(yield*this.pop(),yield*this.step()):n.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":n.start.push(this.sourceToken);return}let t=this.startBlockValue(n);t?this.stack.push(t):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(n){if(this.type==="map-value-ind"){let t=ts(this.peek(2)),o=mo(t),r;n.end?(r=n.end,r.push(this.sourceToken),delete n.end):r=[this.sourceToken];let i={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:o,key:n,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(n)}*blockScalar(n){switch(this.type){case"space":case"comment":case"newline":n.props.push(this.sourceToken);return;case"scalar":if(n.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,t.value){let o="end"in t.value?t.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,n.indent)){let r=n.items[n.items.length-2]?.value?.end;if(Array.isArray(r)){ns(r,t.start),r.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=n.indent){let o=!this.onKeyLine&&this.indent===n.indent,r=o&&(t.sep||t.explicitKey)&&this.type!=="seq-item-ind",i=[];if(r&&t.sep&&!t.value){let s=[];for(let l=0;l<t.sep.length;++l){let u=t.sep[l];switch(u.type){case"newline":s.push(l);break;case"space":break;case"comment":u.indent>n.indent&&(s.length=0);break;default:s.length=0}}s.length>=2&&(i=t.sep.splice(s[1]))}switch(this.type){case"anchor":case"tag":r||t.value?(i.push(this.sourceToken),n.items.push({start:i}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"explicit-key-ind":!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):r||t.value?(i.push(this.sourceToken),n.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(t.explicitKey)if(t.sep)if(t.value)n.items.push({start:[],key:null,sep:[this.sourceToken]});else if(yn(t.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(Ru(t.key)&&!yn(t.sep,"newline")){let s=mo(t.start),l=t.key,u=t.sep;u.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:l,sep:u}]})}else i.length>0?t.sep=t.sep.concat(i,this.sourceToken):t.sep.push(this.sourceToken);else if(yn(t.start,"newline"))Object.assign(t,{key:null,sep:[this.sourceToken]});else{let s=mo(t.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]})}else t.sep?t.value||r?n.items.push({start:i,key:null,sep:[this.sourceToken]}):yn(t.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let s=this.flowScalar(this.type);r||t.value?(n.items.push({start:i,key:s,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(s):(Object.assign(t,{key:s,sep:[]}),this.onKeyLine=!0);return}default:{let s=this.startBlockValue(n);if(s){if(s.type==="block-seq"){if(!t.explicitKey&&t.sep&&!yn(t.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&n.items.push({start:i});this.stack.push(s);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(t.value){let o="end"in t.value?t.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,n.indent)){let r=n.items[n.items.length-2]?.value?.end;if(Array.isArray(r)){ns(r,t.start),r.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return;case"anchor":case"tag":if(t.value||this.indent<=n.indent)break;t.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==n.indent)break;t.value||yn(t.start,"seq-item-ind")?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>n.indent){let o=this.startBlockValue(n);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(n){let t=n.items[n.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(n.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!t||t.sep?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case"map-value-ind":!t||t.value?n.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!t||t.value?n.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!t||t.value?n.items.push({start:[],key:r,sep:[]}):t.sep?this.stack.push(r):Object.assign(t,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":n.end.push(this.sourceToken);return}let o=this.startBlockValue(n);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===n.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=ts(o),i=mo(r);Lu(n);let s=n.end.splice(1,n.end.length);s.push(this.sourceToken);let l={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:i,key:n,sep:s}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=l}else yield*this.lineEnd(n)}}flowScalar(n){if(this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}return{type:n,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(n){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let t=ts(n),o=mo(t);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let t=ts(n),o=mo(t);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(n,t){return this.type!=="comment"||this.indent<=t?!1:n.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(n){this.type!=="doc-mode"&&(n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(n){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function gg(e){let n=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||n&&new vr||null,prettyErrors:n}}function $u(e,n={}){let{lineCounter:t,prettyErrors:o}=gg(n),r=new xr(t?.addNewLine),i=new br(n),s=null;for(let l of i.compose(r.parse(e),!0,e.length))if(!s)s=l;else if(s.options.logLevel!=="silent"){s.errors.push(new Pt(l.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&t&&(s.errors.forEach(Ba(e,t)),s.warnings.forEach(Ba(e,t))),s}function el(e,n,t){let o;typeof n=="function"?o=n:t===void 0&&n&&typeof n=="object"&&(t=n);let r=$u(e,t);if(!r)return null;if(r.warnings.forEach(i=>Di(r.options.logLevel,i)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},t))}var j=require("react/jsx-runtime"),B=require("react");function je(e){if(typeof e=="string"||typeof e=="number")return""+e;let n="";if(Array.isArray(e))for(let t=0,o;t<e.length;t++)(o=je(e[t]))!==""&&(n+=(n&&" ")+o);else for(let t in e)e[t]&&(n+=(n&&" ")+t);return n}var bg={value:()=>{}};function $n(){for(var e=0,n=arguments.length,t={},o;e<n;++e){if(!(o=arguments[e]+"")||o in t||/[\s.]/.test(o))throw new Error("illegal type: "+o);t[o]=[]}return new os(t)}function os(e){this._=e}function yg(e,n){return e.trim().split(/^|\s+/).map(function(t){var o="",r=t.indexOf(".");if(r>=0&&(o=t.slice(r+1),t=t.slice(0,r)),t&&!n.hasOwnProperty(t))throw new Error("unknown type: "+t);return{type:t,name:o}})}os.prototype=$n.prototype={constructor:os,on:function(e,n){var t=this._,o=yg(e+"",t),r,i=-1,s=o.length;if(arguments.length<2){for(;++i<s;)if((r=(e=o[i]).type)&&(r=vg(t[r],e.name)))return r;return}if(n!=null&&typeof n!="function")throw new Error("invalid callback: "+n);for(;++i<s;)if(r=(e=o[i]).type)t[r]=Hu(t[r],e.name,n);else if(n==null)for(r in t)t[r]=Hu(t[r],e.name,null);return this},copy:function(){var e={},n=this._;for(var t in n)e[t]=n[t].slice();return new os(e)},call:function(e,n){if((r=arguments.length-2)>0)for(var t=new Array(r),o=0,r,i;o<r;++o)t[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(n,t)},apply:function(e,n,t){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(n,t)}};function vg(e,n){for(var t=0,o=e.length,r;t<o;++t)if((r=e[t]).name===n)return r.value}function Hu(e,n,t){for(var o=0,r=e.length;o<r;++o)if(e[o].name===n){e[o]=bg,e=e.slice(0,o).concat(e.slice(o+1));break}return t!=null&&e.push({name:n,value:t}),e}var tl="http://www.w3.org/1999/xhtml",Vu={svg:"http://www.w3.org/2000/svg",xhtml:tl,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function kr(e){var n=e+="",t=n.indexOf(":");return t>=0&&(n=e.slice(0,t))!=="xmlns"&&(e=e.slice(t+1)),Vu.hasOwnProperty(n)?{space:Vu[n],local:e}:e}function xg(e){return function(){var n=this.ownerDocument,t=this.namespaceURI;return t===tl&&n.documentElement.namespaceURI===tl?n.createElement(e):n.createElementNS(t,e)}}function kg(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function zu(e){var n=kr(e);return(n.local?kg:xg)(n)}function Sg(){}function is(e){return e==null?Sg:function(){return this.querySelector(e)}}function Ng(e){typeof e!="function"&&(e=is(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],s=i.length,l=o[r]=new Array(s),u,d,f=0;f<s;++f)(u=i[f])&&(d=e.call(u,u.__data__,f,i))&&("__data__"in u&&(d.__data__=u.__data__),l[f]=d);return new mt(o,this._parents)}function _g(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Eg(){return[]}function ol(e){return e==null?Eg:function(){return this.querySelectorAll(e)}}function Cg(e){return function(){return _g(e.apply(this,arguments))}}function Tg(e){typeof e=="function"?e=Cg(e):e=ol(e);for(var n=this._groups,t=n.length,o=[],r=[],i=0;i<t;++i)for(var s=n[i],l=s.length,u,d=0;d<l;++d)(u=s[d])&&(o.push(e.call(u,u.__data__,d,s)),r.push(u));return new mt(o,r)}function rl(e){return function(){return this.matches(e)}}function Bu(e){return function(n){return n.matches(e)}}var Og=Array.prototype.find;function Ig(e){return function(){return Og.call(this.children,e)}}function Ag(){return this.firstElementChild}function Mg(e){return this.select(e==null?Ag:Ig(typeof e=="function"?e:Bu(e)))}var Dg=Array.prototype.filter;function Pg(){return Array.from(this.children)}function Lg(e){return function(){return Dg.call(this.children,e)}}function Rg(e){return this.selectAll(e==null?Pg:Lg(typeof e=="function"?e:Bu(e)))}function $g(e){typeof e!="function"&&(e=rl(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],s=i.length,l=o[r]=[],u,d=0;d<s;++d)(u=i[d])&&e.call(u,u.__data__,d,i)&&l.push(u);return new mt(o,this._parents)}function Fu(e){return new Array(e.length)}function Hg(){return new mt(this._enter||this._groups.map(Fu),this._parents)}function rs(e,n){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=n}rs.prototype={constructor:rs,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,n){return this._parent.insertBefore(e,n)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Vg(e){return function(){return e}}function zg(e,n,t,o,r,i){for(var s=0,l,u=n.length,d=i.length;s<d;++s)(l=n[s])?(l.__data__=i[s],o[s]=l):t[s]=new rs(e,i[s]);for(;s<u;++s)(l=n[s])&&(r[s]=l)}function Bg(e,n,t,o,r,i,s){var l,u,d=new Map,f=n.length,m=i.length,p=new Array(f),h;for(l=0;l<f;++l)(u=n[l])&&(p[l]=h=s.call(u,u.__data__,l,n)+"",d.has(h)?r[l]=u:d.set(h,u));for(l=0;l<m;++l)h=s.call(e,i[l],l,i)+"",(u=d.get(h))?(o[l]=u,u.__data__=i[l],d.delete(h)):t[l]=new rs(e,i[l]);for(l=0;l<f;++l)(u=n[l])&&d.get(p[l])===u&&(r[l]=u)}function Fg(e){return e.__data__}function jg(e,n){if(!arguments.length)return Array.from(this,Fg);var t=n?Bg:zg,o=this._parents,r=this._groups;typeof e!="function"&&(e=Vg(e));for(var i=r.length,s=new Array(i),l=new Array(i),u=new Array(i),d=0;d<i;++d){var f=o[d],m=r[d],p=m.length,h=Kg(e.call(f,f&&f.__data__,d,o)),b=h.length,g=l[d]=new Array(b),w=s[d]=new Array(b),y=u[d]=new Array(p);t(f,m,g,w,y,h,n);for(var _=0,v=0,S,N;_<b;++_)if(S=g[_]){for(_>=v&&(v=_+1);!(N=w[v])&&++v<b;);S._next=N||null}}return s=new mt(s,o),s._enter=l,s._exit=u,s}function Kg(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function qg(){return new mt(this._exit||this._groups.map(Fu),this._parents)}function Ug(e,n,t){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),n!=null&&(r=n(r),r&&(r=r.selection())),t==null?i.remove():t(i),o&&r?o.merge(r).order():r}function Yg(e){for(var n=e.selection?e.selection():e,t=this._groups,o=n._groups,r=t.length,i=o.length,s=Math.min(r,i),l=new Array(r),u=0;u<s;++u)for(var d=t[u],f=o[u],m=d.length,p=l[u]=new Array(m),h,b=0;b<m;++b)(h=d[b]||f[b])&&(p[b]=h);for(;u<r;++u)l[u]=t[u];return new mt(l,this._parents)}function Gg(){for(var e=this._groups,n=-1,t=e.length;++n<t;)for(var o=e[n],r=o.length-1,i=o[r],s;--r>=0;)(s=o[r])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function Wg(e){e||(e=Jg);function n(m,p){return m&&p?e(m.__data__,p.__data__):!m-!p}for(var t=this._groups,o=t.length,r=new Array(o),i=0;i<o;++i){for(var s=t[i],l=s.length,u=r[i]=new Array(l),d,f=0;f<l;++f)(d=s[f])&&(u[f]=d);u.sort(n)}return new mt(r,this._parents).order()}function Jg(e,n){return e<n?-1:e>n?1:e>=n?0:NaN}function Xg(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function Zg(){return Array.from(this)}function Qg(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var o=e[n],r=0,i=o.length;r<i;++r){var s=o[r];if(s)return s}return null}function ew(){let e=0;for(let n of this)++e;return e}function tw(){return!this.node()}function nw(e){for(var n=this._groups,t=0,o=n.length;t<o;++t)for(var r=n[t],i=0,s=r.length,l;i<s;++i)(l=r[i])&&e.call(l,l.__data__,i,r);return this}function ow(e){return function(){this.removeAttribute(e)}}function rw(e){return function(){this.removeAttributeNS(e.space,e.local)}}function iw(e,n){return function(){this.setAttribute(e,n)}}function sw(e,n){return function(){this.setAttributeNS(e.space,e.local,n)}}function aw(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttribute(e):this.setAttribute(e,t)}}function lw(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,t)}}function cw(e,n){var t=kr(e);if(arguments.length<2){var o=this.node();return t.local?o.getAttributeNS(t.space,t.local):o.getAttribute(t)}return this.each((n==null?t.local?rw:ow:typeof n=="function"?t.local?lw:aw:t.local?sw:iw)(t,n))}function ju(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function uw(e){return function(){this.style.removeProperty(e)}}function dw(e,n,t){return function(){this.style.setProperty(e,n,t)}}function fw(e,n,t){return function(){var o=n.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,t)}}function pw(e,n,t){return arguments.length>1?this.each((n==null?uw:typeof n=="function"?fw:dw)(e,n,t??"")):Hn(this.node(),e)}function Hn(e,n){return e.style.getPropertyValue(n)||ju(e).getComputedStyle(e,null).getPropertyValue(n)}function mw(e){return function(){delete this[e]}}function hw(e,n){return function(){this[e]=n}}function gw(e,n){return function(){var t=n.apply(this,arguments);t==null?delete this[e]:this[e]=t}}function ww(e,n){return arguments.length>1?this.each((n==null?mw:typeof n=="function"?gw:hw)(e,n)):this.node()[e]}function Ku(e){return e.trim().split(/^|\s+/)}function il(e){return e.classList||new qu(e)}function qu(e){this._node=e,this._names=Ku(e.getAttribute("class")||"")}qu.prototype={add:function(e){var n=this._names.indexOf(e);n<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var n=this._names.indexOf(e);n>=0&&(this._names.splice(n,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Uu(e,n){for(var t=il(e),o=-1,r=n.length;++o<r;)t.add(n[o])}function Yu(e,n){for(var t=il(e),o=-1,r=n.length;++o<r;)t.remove(n[o])}function bw(e){return function(){Uu(this,e)}}function yw(e){return function(){Yu(this,e)}}function vw(e,n){return function(){(n.apply(this,arguments)?Uu:Yu)(this,e)}}function xw(e,n){var t=Ku(e+"");if(arguments.length<2){for(var o=il(this.node()),r=-1,i=t.length;++r<i;)if(!o.contains(t[r]))return!1;return!0}return this.each((typeof n=="function"?vw:n?bw:yw)(t,n))}function kw(){this.textContent=""}function Sw(e){return function(){this.textContent=e}}function Nw(e){return function(){var n=e.apply(this,arguments);this.textContent=n??""}}function _w(e){return arguments.length?this.each(e==null?kw:(typeof e=="function"?Nw:Sw)(e)):this.node().textContent}function Ew(){this.innerHTML=""}function Cw(e){return function(){this.innerHTML=e}}function Tw(e){return function(){var n=e.apply(this,arguments);this.innerHTML=n??""}}function Ow(e){return arguments.length?this.each(e==null?Ew:(typeof e=="function"?Tw:Cw)(e)):this.node().innerHTML}function Iw(){this.nextSibling&&this.parentNode.appendChild(this)}function Aw(){return this.each(Iw)}function Mw(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Dw(){return this.each(Mw)}function Pw(e){var n=typeof e=="function"?e:zu(e);return this.select(function(){return this.appendChild(n.apply(this,arguments))})}function Lw(){return null}function Rw(e,n){var t=typeof e=="function"?e:zu(e),o=n==null?Lw:typeof n=="function"?n:is(n);return this.select(function(){return this.insertBefore(t.apply(this,arguments),o.apply(this,arguments)||null)})}function $w(){var e=this.parentNode;e&&e.removeChild(this)}function Hw(){return this.each($w)}function Vw(){var e=this.cloneNode(!1),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function zw(){var e=this.cloneNode(!0),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function Bw(e){return this.select(e?zw:Vw)}function Fw(e){return arguments.length?this.property("__data__",e):this.node().__data__}function jw(e){return function(n){e.call(this,n,this.__data__)}}function Kw(e){return e.trim().split(/^|\s+/).map(function(n){var t="",o=n.indexOf(".");return o>=0&&(t=n.slice(o+1),n=n.slice(0,o)),{type:n,name:t}})}function qw(e){return function(){var n=this.__on;if(n){for(var t=0,o=-1,r=n.length,i;t<r;++t)i=n[t],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):n[++o]=i;++o?n.length=o:delete this.__on}}}function Uw(e,n,t){return function(){var o=this.__on,r,i=jw(n);if(o){for(var s=0,l=o.length;s<l;++s)if((r=o[s]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=t),r.value=n;return}}this.addEventListener(e.type,i,t),r={type:e.type,name:e.name,value:n,listener:i,options:t},o?o.push(r):this.__on=[r]}}function Yw(e,n,t){var o=Kw(e+""),r,i=o.length,s;if(arguments.length<2){var l=this.node().__on;if(l){for(var u=0,d=l.length,f;u<d;++u)for(r=0,f=l[u];r<i;++r)if((s=o[r]).type===f.type&&s.name===f.name)return f.value}return}for(l=n?Uw:qw,r=0;r<i;++r)this.each(l(o[r],n,t));return this}function Gu(e,n,t){var o=ju(e),r=o.CustomEvent;typeof r=="function"?r=new r(n,t):(r=o.document.createEvent("Event"),t?(r.initEvent(n,t.bubbles,t.cancelable),r.detail=t.detail):r.initEvent(n,!1,!1)),e.dispatchEvent(r)}function Gw(e,n){return function(){return Gu(this,e,n)}}function Ww(e,n){return function(){return Gu(this,e,n.apply(this,arguments))}}function Jw(e,n){return this.each((typeof n=="function"?Ww:Gw)(e,n))}function*Xw(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var o=e[n],r=0,i=o.length,s;r<i;++r)(s=o[r])&&(yield s)}var Wu=[null];function mt(e,n){this._groups=e,this._parents=n}function Vn(){return new mt([[document.documentElement]],Wu)}function Zw(){return this}mt.prototype=Vn.prototype={constructor:mt,select:Ng,selectAll:Tg,selectChild:Mg,selectChildren:Rg,filter:$g,data:jg,enter:Hg,exit:qg,join:Ug,merge:Yg,selection:Zw,order:Gg,sort:Wg,call:Xg,nodes:Zg,node:Qg,size:ew,empty:tw,each:nw,attr:cw,style:pw,property:ww,classed:xw,text:_w,html:Ow,raise:Aw,lower:Dw,append:Pw,insert:Rw,remove:Hw,clone:Bw,datum:Fw,on:Yw,dispatch:Jw,[Symbol.iterator]:Xw};function nt(e){return typeof e=="string"?new mt([[document.querySelector(e)]],[document.documentElement]):new mt([[e]],Wu)}var Qw=0;function eb(){return new nl}function nl(){this._="@"+(++Qw).toString(36)}nl.prototype=eb.prototype={constructor:nl,get:function(e){for(var n=this._;!(n in e);)if(!(e=e.parentNode))return;return e[n]},set:function(e,n){return e[this._]=n},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function tb(e){let n;for(;n=e.sourceEvent;)e=n;return e}function lt(e,n){if(e=tb(e),n===void 0&&(n=e.currentTarget),n){var t=n.ownerSVGElement||n;if(t.createSVGPoint){var o=t.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(n.getScreenCTM().inverse()),[o.x,o.y]}if(n.getBoundingClientRect){var r=n.getBoundingClientRect();return[e.clientX-r.left-n.clientLeft,e.clientY-r.top-n.clientTop]}}return[e.pageX,e.pageY]}var nb={passive:!1},Sr={capture:!0,passive:!1};function sl(e){e.stopImmediatePropagation()}function ho(e){e.preventDefault(),e.stopImmediatePropagation()}function ll(e){var n=e.document.documentElement,t=nt(e).on("dragstart.drag",ho,Sr);"onselectstart"in n?t.on("selectstart.drag",ho,Sr):(n.__noselect=n.style.MozUserSelect,n.style.MozUserSelect="none")}function cl(e,n){var t=e.document.documentElement,o=nt(e).on("dragstart.drag",null);n&&(o.on("click.drag",ho,Sr),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in t?o.on("selectstart.drag",null):(t.style.MozUserSelect=t.__noselect,delete t.__noselect)}var ss=e=>()=>e;function al(e,{sourceEvent:n,subject:t,target:o,identifier:r,active:i,x:s,y:l,dx:u,dy:d,dispatch:f}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},subject:{value:t,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:l,enumerable:!0,configurable:!0},dx:{value:u,enumerable:!0,configurable:!0},dy:{value:d,enumerable:!0,configurable:!0},_:{value:f}})}al.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function ob(e){return!e.ctrlKey&&!e.button}function rb(){return this.parentNode}function ib(e,n){return n??{x:e.x,y:e.y}}function sb(){return navigator.maxTouchPoints||"ontouchstart"in this}function ul(){var e=ob,n=rb,t=ib,o=sb,r={},i=$n("start","drag","end"),s=0,l,u,d,f,m=0;function p(S){S.on("mousedown.drag",h).filter(o).on("touchstart.drag",w).on("touchmove.drag",y,nb).on("touchend.drag touchcancel.drag",_).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function h(S,N){if(!(f||!e.call(this,S,N))){var O=v(this,n.call(this,S,N),S,N,"mouse");O&&(nt(S.view).on("mousemove.drag",b,Sr).on("mouseup.drag",g,Sr),ll(S.view),sl(S),d=!1,l=S.clientX,u=S.clientY,O("start",S))}}function b(S){if(ho(S),!d){var N=S.clientX-l,O=S.clientY-u;d=N*N+O*O>m}r.mouse("drag",S)}function g(S){nt(S.view).on("mousemove.drag mouseup.drag",null),cl(S.view,d),ho(S),r.mouse("end",S)}function w(S,N){if(e.call(this,S,N)){var O=S.changedTouches,M=n.call(this,S,N),A=O.length,V,X;for(V=0;V<A;++V)(X=v(this,M,S,N,O[V].identifier,O[V]))&&(sl(S),X("start",S,O[V]))}}function y(S){var N=S.changedTouches,O=N.length,M,A;for(M=0;M<O;++M)(A=r[N[M].identifier])&&(ho(S),A("drag",S,N[M]))}function _(S){var N=S.changedTouches,O=N.length,M,A;for(f&&clearTimeout(f),f=setTimeout(function(){f=null},500),M=0;M<O;++M)(A=r[N[M].identifier])&&(sl(S),A("end",S,N[M]))}function v(S,N,O,M,A,V){var X=i.copy(),K=lt(V||O,N),J,G,C;if((C=t.call(S,new al("beforestart",{sourceEvent:O,target:p,identifier:A,active:s,x:K[0],y:K[1],dx:0,dy:0,dispatch:X}),M))!=null)return J=C.x-K[0]||0,G=C.y-K[1]||0,function L($,z,q){var U=K,ee;switch($){case"start":r[A]=L,ee=s++;break;case"end":delete r[A],--s;case"drag":K=lt(q||z,N),ee=s;break}X.call($,S,new al($,{sourceEvent:z,subject:C,target:p,identifier:A,active:ee,x:K[0]+J,y:K[1]+G,dx:K[0]-U[0],dy:K[1]-U[1],dispatch:X}),M)}}return p.filter=function(S){return arguments.length?(e=typeof S=="function"?S:ss(!!S),p):e},p.container=function(S){return arguments.length?(n=typeof S=="function"?S:ss(S),p):n},p.subject=function(S){return arguments.length?(t=typeof S=="function"?S:ss(S),p):t},p.touchable=function(S){return arguments.length?(o=typeof S=="function"?S:ss(!!S),p):o},p.on=function(){var S=i.on.apply(i,arguments);return S===i?p:S},p.clickDistance=function(S){return arguments.length?(m=(S=+S)*S,p):Math.sqrt(m)},p}function yo(e,n,t){e.prototype=n.prototype=t,t.constructor=e}function Er(e,n){var t=Object.create(e.prototype);for(var o in n)t[o]=n[o];return t}function vn(){}var jn=.7,bo=1/jn,go="\\s*([+-]?\\d+)\\s*",Nr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Wt="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",ab=/^#([0-9a-f]{3,8})$/,lb=new RegExp(`^rgb\\(${go},${go},${go}\\)$`),cb=new RegExp(`^rgb\\(${Wt},${Wt},${Wt}\\)$`),ub=new RegExp(`^rgba\\(${go},${go},${go},${Nr}\\)$`),db=new RegExp(`^rgba\\(${Wt},${Wt},${Wt},${Nr}\\)$`),fb=new RegExp(`^hsl\\(${Nr},${Wt},${Wt}\\)$`),pb=new RegExp(`^hsla\\(${Nr},${Wt},${Wt},${Nr}\\)$`),Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};yo(vn,sn,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Xu,formatHex:Xu,formatHex8:mb,formatHsl:hb,formatRgb:Zu,toString:Zu});function Xu(){return this.rgb().formatHex()}function mb(){return this.rgb().formatHex8()}function hb(){return ad(this).formatHsl()}function Zu(){return this.rgb().formatRgb()}function sn(e){var n,t;return e=(e+"").trim().toLowerCase(),(n=ab.exec(e))?(t=n[1].length,n=parseInt(n[1],16),t===6?Qu(n):t===3?new Xe(n>>8&15|n>>4&240,n>>4&15|n&240,(n&15)<<4|n&15,1):t===8?as(n>>24&255,n>>16&255,n>>8&255,(n&255)/255):t===4?as(n>>12&15|n>>8&240,n>>8&15|n>>4&240,n>>4&15|n&240,((n&15)<<4|n&15)/255):null):(n=lb.exec(e))?new Xe(n[1],n[2],n[3],1):(n=cb.exec(e))?new Xe(n[1]*255/100,n[2]*255/100,n[3]*255/100,1):(n=ub.exec(e))?as(n[1],n[2],n[3],n[4]):(n=db.exec(e))?as(n[1]*255/100,n[2]*255/100,n[3]*255/100,n[4]):(n=fb.exec(e))?nd(n[1],n[2]/100,n[3]/100,1):(n=pb.exec(e))?nd(n[1],n[2]/100,n[3]/100,n[4]):Ju.hasOwnProperty(e)?Qu(Ju[e]):e==="transparent"?new Xe(NaN,NaN,NaN,0):null}function Qu(e){return new Xe(e>>16&255,e>>8&255,e&255,1)}function as(e,n,t,o){return o<=0&&(e=n=t=NaN),new Xe(e,n,t,o)}function gl(e){return e instanceof vn||(e=sn(e)),e?(e=e.rgb(),new Xe(e.r,e.g,e.b,e.opacity)):new Xe}function Cr(e,n,t,o){return arguments.length===1?gl(e):new Xe(e,n,t,o??1)}function Xe(e,n,t,o){this.r=+e,this.g=+n,this.b=+t,this.opacity=+o}yo(Xe,Cr,Er(vn,{brighter(e){return e=e==null?bo:Math.pow(bo,e),new Xe(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?jn:Math.pow(jn,e),new Xe(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new Xe(Bn(this.r),Bn(this.g),Bn(this.b),cs(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:ed,formatHex:ed,formatHex8:gb,formatRgb:td,toString:td}));function ed(){return`#${zn(this.r)}${zn(this.g)}${zn(this.b)}`}function gb(){return`#${zn(this.r)}${zn(this.g)}${zn(this.b)}${zn((isNaN(this.opacity)?1:this.opacity)*255)}`}function td(){let e=cs(this.opacity);return`${e===1?"rgb(":"rgba("}${Bn(this.r)}, ${Bn(this.g)}, ${Bn(this.b)}${e===1?")":`, ${e})`}`}function cs(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Bn(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function zn(e){return e=Bn(e),(e<16?"0":"")+e.toString(16)}function nd(e,n,t,o){return o<=0?e=n=t=NaN:t<=0||t>=1?e=n=NaN:n<=0&&(e=NaN),new Rt(e,n,t,o)}function ad(e){if(e instanceof Rt)return new Rt(e.h,e.s,e.l,e.opacity);if(e instanceof vn||(e=sn(e)),!e)return new Rt;if(e instanceof Rt)return e;e=e.rgb();var n=e.r/255,t=e.g/255,o=e.b/255,r=Math.min(n,t,o),i=Math.max(n,t,o),s=NaN,l=i-r,u=(i+r)/2;return l?(n===i?s=(t-o)/l+(t<o)*6:t===i?s=(o-n)/l+2:s=(n-t)/l+4,l/=u<.5?i+r:2-i-r,s*=60):l=u>0&&u<1?0:s,new Rt(s,l,u,e.opacity)}function ds(e,n,t,o){return arguments.length===1?ad(e):new Rt(e,n,t,o??1)}function Rt(e,n,t,o){this.h=+e,this.s=+n,this.l=+t,this.opacity=+o}yo(Rt,ds,Er(vn,{brighter(e){return e=e==null?bo:Math.pow(bo,e),new Rt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?jn:Math.pow(jn,e),new Rt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,n=isNaN(e)||isNaN(this.s)?0:this.s,t=this.l,o=t+(t<.5?t:1-t)*n,r=2*t-o;return new Xe(dl(e>=240?e-240:e+120,r,o),dl(e,r,o),dl(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new Rt(od(this.h),ls(this.s),ls(this.l),cs(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=cs(this.opacity);return`${e===1?"hsl(":"hsla("}${od(this.h)}, ${ls(this.s)*100}%, ${ls(this.l)*100}%${e===1?")":`, ${e})`}`}}));function od(e){return e=(e||0)%360,e<0?e+360:e}function ls(e){return Math.max(0,Math.min(1,e||0))}function dl(e,n,t){return(e<60?n+(t-n)*e/60:e<180?t:e<240?n+(t-n)*(240-e)/60:n)*255}var ld=Math.PI/180,cd=180/Math.PI,us=18,ud=.96422,dd=1,fd=.82521,pd=4/29,wo=6/29,md=3*wo*wo,wb=wo*wo*wo;function hd(e){if(e instanceof Jt)return new Jt(e.l,e.a,e.b,e.opacity);if(e instanceof rn)return wd(e);e instanceof Xe||(e=gl(e));var n=hl(e.r),t=hl(e.g),o=hl(e.b),r=fl((.2225045*n+.7168786*t+.0606169*o)/dd),i,s;return n===t&&t===o?i=s=r:(i=fl((.4360747*n+.3850649*t+.1430804*o)/ud),s=fl((.0139322*n+.0971045*t+.7141733*o)/fd)),new Jt(116*r-16,500*(i-r),200*(r-s),e.opacity)}function gd(e,n,t,o){return arguments.length===1?hd(e):new Jt(e,n,t,o??1)}function Jt(e,n,t,o){this.l=+e,this.a=+n,this.b=+t,this.opacity=+o}yo(Jt,gd,Er(vn,{brighter(e){return new Jt(this.l+us*(e??1),this.a,this.b,this.opacity)},darker(e){return new Jt(this.l-us*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,n=isNaN(this.a)?e:e+this.a/500,t=isNaN(this.b)?e:e-this.b/200;return n=ud*pl(n),e=dd*pl(e),t=fd*pl(t),new Xe(ml(3.1338561*n-1.6168667*e-.4906146*t),ml(-.9787684*n+1.9161415*e+.033454*t),ml(.0719453*n-.2289914*e+1.4052427*t),this.opacity)}}));function fl(e){return e>wb?Math.pow(e,1/3):e/md+pd}function pl(e){return e>wo?e*e*e:md*(e-pd)}function ml(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function hl(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function bb(e){if(e instanceof rn)return new rn(e.h,e.c,e.l,e.opacity);if(e instanceof Jt||(e=hd(e)),e.a===0&&e.b===0)return new rn(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var n=Math.atan2(e.b,e.a)*cd;return new rn(n<0?n+360:n,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function fs(e,n,t,o){return arguments.length===1?bb(e):new rn(e,n,t,o??1)}function rn(e,n,t,o){this.h=+e,this.c=+n,this.l=+t,this.opacity=+o}function wd(e){if(isNaN(e.h))return new Jt(e.l,0,0,e.opacity);var n=e.h*ld;return new Jt(e.l,Math.cos(n)*e.c,Math.sin(n)*e.c,e.opacity)}yo(rn,fs,Er(vn,{brighter(e){return new rn(this.h,this.c,this.l+us*(e??1),this.opacity)},darker(e){return new rn(this.h,this.c,this.l-us*(e??1),this.opacity)},rgb(){return wd(this).rgb()}}));var bd=-.14861,wl=1.78277,bl=-.29227,ps=-.90649,_r=1.97294,rd=_r*ps,id=_r*wl,sd=wl*bl-ps*bd;function yb(e){if(e instanceof Fn)return new Fn(e.h,e.s,e.l,e.opacity);e instanceof Xe||(e=gl(e));var n=e.r/255,t=e.g/255,o=e.b/255,r=(sd*o+rd*n-id*t)/(sd+rd-id),i=o-r,s=(_r*(t-r)-bl*i)/ps,l=Math.sqrt(s*s+i*i)/(_r*r*(1-r)),u=l?Math.atan2(s,i)*cd-120:NaN;return new Fn(u<0?u+360:u,l,r,e.opacity)}function ms(e,n,t,o){return arguments.length===1?yb(e):new Fn(e,n,t,o??1)}function Fn(e,n,t,o){this.h=+e,this.s=+n,this.l=+t,this.opacity=+o}yo(Fn,ms,Er(vn,{brighter(e){return e=e==null?bo:Math.pow(bo,e),new Fn(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?jn:Math.pow(jn,e),new Fn(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*ld,n=+this.l,t=isNaN(this.s)?0:this.s*n*(1-n),o=Math.cos(e),r=Math.sin(e);return new Xe(255*(n+t*(bd*o+wl*r)),255*(n+t*(bl*o+ps*r)),255*(n+t*(_r*o)),this.opacity)}}));function xd(e,n,t,o,r){var i=e*e,s=i*e;return((1-3*e+3*i-s)*n+(4-6*i+3*s)*t+(1+3*e+3*i-3*s)*o+s*r)/6}function vb(e){var n=e.length-1;return function(t){var o=t<=0?t=0:t>=1?(t=1,n-1):Math.floor(t*n),r=e[o],i=e[o+1],s=o>0?e[o-1]:2*r-i,l=o<n-1?e[o+2]:2*i-r;return xd((t-o/n)*n,s,r,i,l)}}function xb(e){var n=e.length;return function(t){var o=Math.floor(((t%=1)<0?++t:t)*n),r=e[(o+n-1)%n],i=e[o%n],s=e[(o+1)%n],l=e[(o+2)%n];return xd((t-o/n)*n,r,i,s,l)}}var gs=e=>()=>e;function kd(e,n){return function(t){return e+t*n}}function kb(e,n,t){return e=Math.pow(e,t),n=Math.pow(n,t)-e,t=1/t,function(o){return Math.pow(e+o*n,t)}}function kl(e,n){var t=n-e;return t?kd(e,t>180||t<-180?t-360*Math.round(t/360):t):gs(isNaN(e)?n:e)}function Sb(e){return(e=+e)==1?ct:function(n,t){return t-n?kb(n,t,e):gs(isNaN(n)?t:n)}}function ct(e,n){var t=n-e;return t?kd(e,t):gs(isNaN(e)?n:e)}var Tr=(function e(n){var t=Sb(n);function o(r,i){var s=t((r=Cr(r)).r,(i=Cr(i)).r),l=t(r.g,i.g),u=t(r.b,i.b),d=ct(r.opacity,i.opacity);return function(f){return r.r=s(f),r.g=l(f),r.b=u(f),r.opacity=d(f),r+""}}return o.gamma=e,o})(1);function Sd(e){return function(n){var t=n.length,o=new Array(t),r=new Array(t),i=new Array(t),s,l;for(s=0;s<t;++s)l=Cr(n[s]),o[s]=l.r||0,r[s]=l.g||0,i[s]=l.b||0;return o=e(o),r=e(r),i=e(i),l.opacity=1,function(u){return l.r=o(u),l.g=r(u),l.b=i(u),l+""}}}var OC=Sd(vb),IC=Sd(xb);function Nb(e,n){n||(n=[]);var t=e?Math.min(n.length,e.length):0,o=n.slice(),r;return function(i){for(r=0;r<t;++r)o[r]=e[r]*(1-i)+n[r]*i;return o}}function _b(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Eb(e,n){var t=n?n.length:0,o=e?Math.min(t,e.length):0,r=new Array(o),i=new Array(t),s;for(s=0;s<o;++s)r[s]=vo(e[s],n[s]);for(;s<t;++s)i[s]=n[s];return function(l){for(s=0;s<o;++s)i[s]=r[s](l);return i}}function Cb(e,n){var t=new Date;return e=+e,n=+n,function(o){return t.setTime(e*(1-o)+n*o),t}}function $t(e,n){return e=+e,n=+n,function(t){return e*(1-t)+n*t}}function Tb(e,n){var t={},o={},r;(e===null||typeof e!="object")&&(e={}),(n===null||typeof n!="object")&&(n={});for(r in n)r in e?t[r]=vo(e[r],n[r]):o[r]=n[r];return function(i){for(r in t)o[r]=t[r](i);return o}}var vl=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,yl=new RegExp(vl.source,"g");function Ob(e){return function(){return e}}function Ib(e){return function(n){return e(n)+""}}function Sl(e,n){var t=vl.lastIndex=yl.lastIndex=0,o,r,i,s=-1,l=[],u=[];for(e=e+"",n=n+"";(o=vl.exec(e))&&(r=yl.exec(n));)(i=r.index)>t&&(i=n.slice(t,i),l[s]?l[s]+=i:l[++s]=i),(o=o[0])===(r=r[0])?l[s]?l[s]+=r:l[++s]=r:(l[++s]=null,u.push({i:s,x:$t(o,r)})),t=yl.lastIndex;return t<n.length&&(i=n.slice(t),l[s]?l[s]+=i:l[++s]=i),l.length<2?u[0]?Ib(u[0].x):Ob(n):(n=u.length,function(d){for(var f=0,m;f<n;++f)l[(m=u[f]).i]=m.x(d);return l.join("")})}function vo(e,n){var t=typeof n,o;return n==null||t==="boolean"?gs(n):(t==="number"?$t:t==="string"?(o=sn(n))?(n=o,Tr):Sl:n instanceof sn?Tr:n instanceof Date?Cb:_b(n)?Nb:Array.isArray(n)?Eb:typeof n.valueOf!="function"&&typeof n.toString!="function"||isNaN(n)?Tb:$t)(e,n)}var yd=180/Math.PI,xl={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Nd(e,n,t,o,r,i){var s,l,u;return(s=Math.sqrt(e*e+n*n))&&(e/=s,n/=s),(u=e*t+n*o)&&(t-=e*u,o-=n*u),(l=Math.sqrt(t*t+o*o))&&(t/=l,o/=l,u/=l),e*o<n*t&&(e=-e,n=-n,u=-u,s=-s),{translateX:r,translateY:i,rotate:Math.atan2(n,e)*yd,skewX:Math.atan(u)*yd,scaleX:s,scaleY:l}}var hs;function Ab(e){let n=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return n.isIdentity?xl:Nd(n.a,n.b,n.c,n.d,n.e,n.f)}function Mb(e){return e==null||(hs||(hs=document.createElementNS("http://www.w3.org/2000/svg","g")),hs.setAttribute("transform",e),!(e=hs.transform.baseVal.consolidate()))?xl:(e=e.matrix,Nd(e.a,e.b,e.c,e.d,e.e,e.f))}function _d(e,n,t,o){function r(d){return d.length?d.pop()+" ":""}function i(d,f,m,p,h,b){if(d!==m||f!==p){var g=h.push("translate(",null,n,null,t);b.push({i:g-4,x:$t(d,m)},{i:g-2,x:$t(f,p)})}else(m||p)&&h.push("translate("+m+n+p+t)}function s(d,f,m,p){d!==f?(d-f>180?f+=360:f-d>180&&(d+=360),p.push({i:m.push(r(m)+"rotate(",null,o)-2,x:$t(d,f)})):f&&m.push(r(m)+"rotate("+f+o)}function l(d,f,m,p){d!==f?p.push({i:m.push(r(m)+"skewX(",null,o)-2,x:$t(d,f)}):f&&m.push(r(m)+"skewX("+f+o)}function u(d,f,m,p,h,b){if(d!==m||f!==p){var g=h.push(r(h)+"scale(",null,",",null,")");b.push({i:g-4,x:$t(d,m)},{i:g-2,x:$t(f,p)})}else(m!==1||p!==1)&&h.push(r(h)+"scale("+m+","+p+")")}return function(d,f){var m=[],p=[];return d=e(d),f=e(f),i(d.translateX,d.translateY,f.translateX,f.translateY,m,p),s(d.rotate,f.rotate,m,p),l(d.skewX,f.skewX,m,p),u(d.scaleX,d.scaleY,f.scaleX,f.scaleY,m,p),d=f=null,function(h){for(var b=-1,g=p.length,w;++b<g;)m[(w=p[b]).i]=w.x(h);return m.join("")}}}var Ed=_d(Ab,"px, ","px)","deg)"),Cd=_d(Mb,", ",")",")"),Db=1e-12;function vd(e){return((e=Math.exp(e))+1/e)/2}function Pb(e){return((e=Math.exp(e))-1/e)/2}function Lb(e){return((e=Math.exp(2*e))-1)/(e+1)}var xo=(function e(n,t,o){function r(i,s){var l=i[0],u=i[1],d=i[2],f=s[0],m=s[1],p=s[2],h=f-l,b=m-u,g=h*h+b*b,w,y;if(g<Db)y=Math.log(p/d)/n,w=function(M){return[l+M*h,u+M*b,d*Math.exp(n*M*y)]};else{var _=Math.sqrt(g),v=(p*p-d*d+o*g)/(2*d*t*_),S=(p*p-d*d-o*g)/(2*p*t*_),N=Math.log(Math.sqrt(v*v+1)-v),O=Math.log(Math.sqrt(S*S+1)-S);y=(O-N)/n,w=function(M){var A=M*y,V=vd(N),X=d/(t*_)*(V*Lb(n*A+N)-Pb(N));return[l+X*h,u+X*b,d*V/vd(n*A+N)]}}return w.duration=Math.abs(y)*1e3*n/Math.SQRT2,w}return r.rho=function(i){var s=Math.max(.001,+i),l=s*s,u=l*l;return e(s,l,u)},r})(Math.SQRT2,2,4);function Td(e){return function(n,t){var o=e((n=ds(n)).h,(t=ds(t)).h),r=ct(n.s,t.s),i=ct(n.l,t.l),s=ct(n.opacity,t.opacity);return function(l){return n.h=o(l),n.s=r(l),n.l=i(l),n.opacity=s(l),n+""}}}var AC=Td(kl),MC=Td(ct);function Od(e){return function(n,t){var o=e((n=fs(n)).h,(t=fs(t)).h),r=ct(n.c,t.c),i=ct(n.l,t.l),s=ct(n.opacity,t.opacity);return function(l){return n.h=o(l),n.c=r(l),n.l=i(l),n.opacity=s(l),n+""}}}var DC=Od(kl),PC=Od(ct);function Id(e){return(function n(t){t=+t;function o(r,i){var s=e((r=ms(r)).h,(i=ms(i)).h),l=ct(r.s,i.s),u=ct(r.l,i.l),d=ct(r.opacity,i.opacity);return function(f){return r.h=s(f),r.s=l(f),r.l=u(Math.pow(f,t)),r.opacity=d(f),r+""}}return o.gamma=n,o})(1)}var LC=Id(kl),RC=Id(ct);var ko=0,Ir=0,Or=0,Md=1e3,ws,Ar,bs=0,Kn=0,vs=0,Mr=typeof performance=="object"&&performance.now?performance:Date,Dd=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function xs(){return Kn||(Dd(Rb),Kn=Mr.now()+vs)}function Rb(){Kn=0}function ys(){this._call=this._time=this._next=null}ys.prototype=_l.prototype={constructor:ys,restart:function(e,n,t){if(typeof e!="function")throw new TypeError("callback is not a function");t=(t==null?xs():+t)+(n==null?0:+n),!this._next&&Ar!==this&&(Ar?Ar._next=this:ws=this,Ar=this),this._call=e,this._time=t,Nl()},stop:function(){this._call&&(this._call=null,this._time=1/0,Nl())}};function _l(e,n,t){var o=new ys;return o.restart(e,n,t),o}function $b(){xs(),++ko;for(var e=ws,n;e;)(n=Kn-e._time)>=0&&e._call.call(void 0,n),e=e._next;--ko}function Ad(){Kn=(bs=Mr.now())+vs,ko=Ir=0;try{$b()}finally{ko=0,Vb(),Kn=0}}function Hb(){var e=Mr.now(),n=e-bs;n>Md&&(vs-=n,bs=e)}function Vb(){for(var e,n=ws,t,o=1/0;n;)n._call?(o>n._time&&(o=n._time),e=n,n=n._next):(t=n._next,n._next=null,n=e?e._next=t:ws=t);Ar=e,Nl(o)}function Nl(e){if(!ko){Ir&&(Ir=clearTimeout(Ir));var n=e-Kn;n>24?(e<1/0&&(Ir=setTimeout(Ad,Math.ceil(e-Mr.now()-vs)+1)),Or&&(Or=clearInterval(Or))):(Or||(bs=Mr.now(),Or=setInterval(Hb,Md)),ko=1,Dd(Ad))}}function El(e,n,t){var o=new ys;return n=n==null?0:+n,o.restart(r=>{o.stop(),e(r+n)},n,t),o}function Ld(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Cl=3,VC=(function e(n){n=+n;function t(o){return Math.pow(o,n)}return t.exponent=e,t})(Cl),zC=(function e(n){n=+n;function t(o){return 1-Math.pow(1-o,n)}return t.exponent=e,t})(Cl),BC=(function e(n){n=+n;function t(o){return((o*=2)<=1?Math.pow(o,n):2-Math.pow(2-o,n))/2}return t.exponent=e,t})(Cl),zb=Math.PI,FC=zb/2;function ks(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Pd=4/11,jC=6/11,KC=8/11,qC=3/4,UC=9/11,YC=10/11,GC=15/16,WC=21/22,JC=63/64,XC=1/Pd/Pd;var Tl=1.70158,ZC=(function e(n){n=+n;function t(o){return(o=+o)*o*(n*(o-1)+o)}return t.overshoot=e,t})(Tl),QC=(function e(n){n=+n;function t(o){return--o*o*((o+1)*n+o)+1}return t.overshoot=e,t})(Tl),eT=(function e(n){n=+n;function t(o){return((o*=2)<1?o*o*((n+1)*o-n):(o-=2)*o*((n+1)*o+n)+2)/2}return t.overshoot=e,t})(Tl),So=2*Math.PI,Ol=1,Il=.3,tT=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=So);function r(i){return n*ks(- --i)*Math.sin((o-i)/t)}return r.amplitude=function(i){return e(i,t*So)},r.period=function(i){return e(n,i)},r})(Ol,Il),nT=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=So);function r(i){return 1-n*ks(i=+i)*Math.sin((i+o)/t)}return r.amplitude=function(i){return e(i,t*So)},r.period=function(i){return e(n,i)},r})(Ol,Il),oT=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=So);function r(i){return((i=i*2-1)<0?n*ks(-i)*Math.sin((o-i)/t):2-n*ks(i)*Math.sin((o+i)/t))/2}return r.amplitude=function(i){return e(i,t*So)},r.period=function(i){return e(n,i)},r})(Ol,Il);var Bb=$n("start","end","cancel","interrupt"),Fb=[],Hd=0,Rd=1,Al=2,Ss=3,$d=4,Ml=5,Ns=6;function _s(e,n,t,o,r,i){var s=e.__transition;if(!s)e.__transition={};else if(t in s)return;jb(e,t,{name:n,index:o,group:r,on:Bb,tween:Fb,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:Hd})}function Dl(e,n){var t=Ht(e,n);if(t.state>Hd)throw new Error("too late; already scheduled");return t}function Xt(e,n){var t=Ht(e,n);if(t.state>Ss)throw new Error("too late; already running");return t}function Ht(e,n){var t=e.__transition;if(!t||!(t=t[n]))throw new Error("transition not found");return t}function jb(e,n,t){var o=e.__transition,r;o[n]=t,t.timer=_l(i,0,t.time);function i(d){t.state=Rd,t.timer.restart(s,t.delay,t.time),t.delay<=d&&s(d-t.delay)}function s(d){var f,m,p,h;if(t.state!==Rd)return u();for(f in o)if(h=o[f],h.name===t.name){if(h.state===Ss)return El(s);h.state===$d?(h.state=Ns,h.timer.stop(),h.on.call("interrupt",e,e.__data__,h.index,h.group),delete o[f]):+f<n&&(h.state=Ns,h.timer.stop(),h.on.call("cancel",e,e.__data__,h.index,h.group),delete o[f])}if(El(function(){t.state===Ss&&(t.state=$d,t.timer.restart(l,t.delay,t.time),l(d))}),t.state=Al,t.on.call("start",e,e.__data__,t.index,t.group),t.state===Al){for(t.state=Ss,r=new Array(p=t.tween.length),f=0,m=-1;f<p;++f)(h=t.tween[f].value.call(e,e.__data__,t.index,t.group))&&(r[++m]=h);r.length=m+1}}function l(d){for(var f=d<t.duration?t.ease.call(null,d/t.duration):(t.timer.restart(u),t.state=Ml,1),m=-1,p=r.length;++m<p;)r[m].call(e,f);t.state===Ml&&(t.on.call("end",e,e.__data__,t.index,t.group),u())}function u(){t.state=Ns,t.timer.stop(),delete o[n];for(var d in o)return;delete e.__transition}}function Dr(e,n){var t=e.__transition,o,r,i=!0,s;if(t){n=n==null?null:n+"";for(s in t){if((o=t[s]).name!==n){i=!1;continue}r=o.state>Al&&o.state<Ml,o.state=Ns,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete t[s]}i&&delete e.__transition}}function Kb(e){return this.each(function(){Dr(this,e)})}function qb(e,n){var t,o;return function(){var r=Xt(this,e),i=r.tween;if(i!==t){o=t=i;for(var s=0,l=o.length;s<l;++s)if(o[s].name===n){o=o.slice(),o.splice(s,1);break}}r.tween=o}}function Ub(e,n,t){var o,r;if(typeof t!="function")throw new Error;return function(){var i=Xt(this,e),s=i.tween;if(s!==o){r=(o=s).slice();for(var l={name:n,value:t},u=0,d=r.length;u<d;++u)if(r[u].name===n){r[u]=l;break}u===d&&r.push(l)}i.tween=r}}function Yb(e,n){var t=this._id;if(e+="",arguments.length<2){for(var o=Ht(this.node(),t).tween,r=0,i=o.length,s;r<i;++r)if((s=o[r]).name===e)return s.value;return null}return this.each((n==null?qb:Ub)(t,e,n))}function Pl(e,n,t){var o=e._id;return e.each(function(){var r=Xt(this,o);(r.value||(r.value={}))[n]=t.apply(this,arguments)}),function(r){return Ht(r,o).value[n]}}function Vd(e,n){var t;return(typeof n=="number"?$t:n instanceof sn?Tr:(t=sn(n))?(n=t,Tr):Sl)(e,n)}function Gb(e){return function(){this.removeAttribute(e)}}function Wb(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Jb(e,n,t){var o,r=t+"",i;return function(){var s=this.getAttribute(e);return s===r?null:s===o?i:i=n(o=s,t)}}function Xb(e,n,t){var o,r=t+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===r?null:s===o?i:i=n(o=s,t)}}function Zb(e,n,t){var o,r,i;return function(){var s,l=t(this),u;return l==null?void this.removeAttribute(e):(s=this.getAttribute(e),u=l+"",s===u?null:s===o&&u===r?i:(r=u,i=n(o=s,l)))}}function Qb(e,n,t){var o,r,i;return function(){var s,l=t(this),u;return l==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),u=l+"",s===u?null:s===o&&u===r?i:(r=u,i=n(o=s,l)))}}function ey(e,n){var t=kr(e),o=t==="transform"?Cd:Vd;return this.attrTween(e,typeof n=="function"?(t.local?Qb:Zb)(t,o,Pl(this,"attr."+e,n)):n==null?(t.local?Wb:Gb)(t):(t.local?Xb:Jb)(t,o,n))}function ty(e,n){return function(t){this.setAttribute(e,n.call(this,t))}}function ny(e,n){return function(t){this.setAttributeNS(e.space,e.local,n.call(this,t))}}function oy(e,n){var t,o;function r(){var i=n.apply(this,arguments);return i!==o&&(t=(o=i)&&ny(e,i)),t}return r._value=n,r}function ry(e,n){var t,o;function r(){var i=n.apply(this,arguments);return i!==o&&(t=(o=i)&&ty(e,i)),t}return r._value=n,r}function iy(e,n){var t="attr."+e;if(arguments.length<2)return(t=this.tween(t))&&t._value;if(n==null)return this.tween(t,null);if(typeof n!="function")throw new Error;var o=kr(e);return this.tween(t,(o.local?oy:ry)(o,n))}function sy(e,n){return function(){Dl(this,e).delay=+n.apply(this,arguments)}}function ay(e,n){return n=+n,function(){Dl(this,e).delay=n}}function ly(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?sy:ay)(n,e)):Ht(this.node(),n).delay}function cy(e,n){return function(){Xt(this,e).duration=+n.apply(this,arguments)}}function uy(e,n){return n=+n,function(){Xt(this,e).duration=n}}function dy(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?cy:uy)(n,e)):Ht(this.node(),n).duration}function fy(e,n){if(typeof n!="function")throw new Error;return function(){Xt(this,e).ease=n}}function py(e){var n=this._id;return arguments.length?this.each(fy(n,e)):Ht(this.node(),n).ease}function my(e,n){return function(){var t=n.apply(this,arguments);if(typeof t!="function")throw new Error;Xt(this,e).ease=t}}function hy(e){if(typeof e!="function")throw new Error;return this.each(my(this._id,e))}function gy(e){typeof e!="function"&&(e=rl(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],s=i.length,l=o[r]=[],u,d=0;d<s;++d)(u=i[d])&&e.call(u,u.__data__,d,i)&&l.push(u);return new ln(o,this._parents,this._name,this._id)}function wy(e){if(e._id!==this._id)throw new Error;for(var n=this._groups,t=e._groups,o=n.length,r=t.length,i=Math.min(o,r),s=new Array(o),l=0;l<i;++l)for(var u=n[l],d=t[l],f=u.length,m=s[l]=new Array(f),p,h=0;h<f;++h)(p=u[h]||d[h])&&(m[h]=p);for(;l<o;++l)s[l]=n[l];return new ln(s,this._parents,this._name,this._id)}function by(e){return(e+"").trim().split(/^|\s+/).every(function(n){var t=n.indexOf(".");return t>=0&&(n=n.slice(0,t)),!n||n==="start"})}function yy(e,n,t){var o,r,i=by(n)?Dl:Xt;return function(){var s=i(this,e),l=s.on;l!==o&&(r=(o=l).copy()).on(n,t),s.on=r}}function vy(e,n){var t=this._id;return arguments.length<2?Ht(this.node(),t).on.on(e):this.each(yy(t,e,n))}function xy(e){return function(){var n=this.parentNode;for(var t in this.__transition)if(+t!==e)return;n&&n.removeChild(this)}}function ky(){return this.on("end.remove",xy(this._id))}function Sy(e){var n=this._name,t=this._id;typeof e!="function"&&(e=is(e));for(var o=this._groups,r=o.length,i=new Array(r),s=0;s<r;++s)for(var l=o[s],u=l.length,d=i[s]=new Array(u),f,m,p=0;p<u;++p)(f=l[p])&&(m=e.call(f,f.__data__,p,l))&&("__data__"in f&&(m.__data__=f.__data__),d[p]=m,_s(d[p],n,t,p,d,Ht(f,t)));return new ln(i,this._parents,n,t)}function Ny(e){var n=this._name,t=this._id;typeof e!="function"&&(e=ol(e));for(var o=this._groups,r=o.length,i=[],s=[],l=0;l<r;++l)for(var u=o[l],d=u.length,f,m=0;m<d;++m)if(f=u[m]){for(var p=e.call(f,f.__data__,m,u),h,b=Ht(f,t),g=0,w=p.length;g<w;++g)(h=p[g])&&_s(h,n,t,g,p,b);i.push(p),s.push(f)}return new ln(i,s,n,t)}var _y=Vn.prototype.constructor;function Ey(){return new _y(this._groups,this._parents)}function Cy(e,n){var t,o,r;return function(){var i=Hn(this,e),s=(this.style.removeProperty(e),Hn(this,e));return i===s?null:i===t&&s===o?r:r=n(t=i,o=s)}}function zd(e){return function(){this.style.removeProperty(e)}}function Ty(e,n,t){var o,r=t+"",i;return function(){var s=Hn(this,e);return s===r?null:s===o?i:i=n(o=s,t)}}function Oy(e,n,t){var o,r,i;return function(){var s=Hn(this,e),l=t(this),u=l+"";return l==null&&(u=l=(this.style.removeProperty(e),Hn(this,e))),s===u?null:s===o&&u===r?i:(r=u,i=n(o=s,l))}}function Iy(e,n){var t,o,r,i="style."+n,s="end."+i,l;return function(){var u=Xt(this,e),d=u.on,f=u.value[i]==null?l||(l=zd(n)):void 0;(d!==t||r!==f)&&(o=(t=d).copy()).on(s,r=f),u.on=o}}function Ay(e,n,t){var o=(e+="")=="transform"?Ed:Vd;return n==null?this.styleTween(e,Cy(e,o)).on("end.style."+e,zd(e)):typeof n=="function"?this.styleTween(e,Oy(e,o,Pl(this,"style."+e,n))).each(Iy(this._id,e)):this.styleTween(e,Ty(e,o,n),t).on("end.style."+e,null)}function My(e,n,t){return function(o){this.style.setProperty(e,n.call(this,o),t)}}function Dy(e,n,t){var o,r;function i(){var s=n.apply(this,arguments);return s!==r&&(o=(r=s)&&My(e,s,t)),o}return i._value=n,i}function Py(e,n,t){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(n==null)return this.tween(o,null);if(typeof n!="function")throw new Error;return this.tween(o,Dy(e,n,t??""))}function Ly(e){return function(){this.textContent=e}}function Ry(e){return function(){var n=e(this);this.textContent=n??""}}function $y(e){return this.tween("text",typeof e=="function"?Ry(Pl(this,"text",e)):Ly(e==null?"":e+""))}function Hy(e){return function(n){this.textContent=e.call(this,n)}}function Vy(e){var n,t;function o(){var r=e.apply(this,arguments);return r!==t&&(n=(t=r)&&Hy(r)),n}return o._value=e,o}function zy(e){var n="text";if(arguments.length<1)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;return this.tween(n,Vy(e))}function By(){for(var e=this._name,n=this._id,t=Bd(),o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],l=s.length,u,d=0;d<l;++d)if(u=s[d]){var f=Ht(u,n);_s(u,e,t,d,s,{time:f.time+f.delay+f.duration,delay:0,duration:f.duration,ease:f.ease})}return new ln(o,this._parents,e,t)}function Fy(){var e,n,t=this,o=t._id,r=t.size();return new Promise(function(i,s){var l={value:s},u={value:function(){--r===0&&i()}};t.each(function(){var d=Xt(this,o),f=d.on;f!==e&&(n=(e=f).copy(),n._.cancel.push(l),n._.interrupt.push(l),n._.end.push(u)),d.on=n}),r===0&&i()})}var jy=0;function ln(e,n,t,o){this._groups=e,this._parents=n,this._name=t,this._id=o}function Ky(e){return Vn().transition(e)}function Bd(){return++jy}var an=Vn.prototype;ln.prototype=Ky.prototype={constructor:ln,select:Sy,selectAll:Ny,selectChild:an.selectChild,selectChildren:an.selectChildren,filter:gy,merge:wy,selection:Ey,transition:By,call:an.call,nodes:an.nodes,node:an.node,size:an.size,empty:an.empty,each:an.each,on:vy,attr:ey,attrTween:iy,style:Ay,styleTween:Py,text:$y,textTween:zy,remove:ky,tween:Yb,delay:ly,duration:dy,ease:py,easeVarying:hy,end:Fy,[Symbol.iterator]:an[Symbol.iterator]};var qy={time:null,delay:0,duration:250,ease:Ld};function Uy(e,n){for(var t;!(t=e.__transition)||!(t=t[n]);)if(!(e=e.parentNode))throw new Error(`transition ${n} not found`);return t}function Yy(e){var n,t;e instanceof ln?(n=e._id,e=e._name):(n=Bd(),(t=qy).time=xs(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],l=s.length,u,d=0;d<l;++d)(u=s[d])&&_s(u,e,n,d,s,t||Uy(u,n));return new ln(o,this._parents,e,n)}Vn.prototype.interrupt=Kb;Vn.prototype.transition=Yy;var Es=e=>()=>e;function Gy(e,{sourceEvent:n,target:t,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},target:{value:t,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function cn(e,n,t){this.k=e,this.x=n,this.y=t}cn.prototype={constructor:cn,scale:function(e){return e===1?this:new cn(this.k*e,this.x,this.y)},translate:function(e,n){return e===0&n===0?this:new cn(this.k,this.x+this.k*e,this.y+this.k*n)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Lr=new cn(1,0,0);Rl.prototype=cn.prototype;function Rl(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Lr;return e.__zoom}function Ll(e){e.stopImmediatePropagation()}function Pr(e){e.preventDefault(),e.stopImmediatePropagation()}function Wy(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function Jy(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Fd(){return this.__zoom||Lr}function Xy(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function Zy(){return navigator.maxTouchPoints||"ontouchstart"in this}function Qy(e,n,t){var o=e.invertX(n[0][0])-t[0][0],r=e.invertX(n[1][0])-t[1][0],i=e.invertY(n[0][1])-t[0][1],s=e.invertY(n[1][1])-t[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),s>i?(i+s)/2:Math.min(0,i)||Math.max(0,s))}function $l(){var e=Wy,n=Jy,t=Qy,o=Xy,r=Zy,i=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],l=250,u=xo,d=$n("start","zoom","end"),f,m,p,h=500,b=150,g=0,w=10;function y(C){C.property("__zoom",Fd).on("wheel.zoom",A,{passive:!1}).on("mousedown.zoom",V).on("dblclick.zoom",X).filter(r).on("touchstart.zoom",K).on("touchmove.zoom",J).on("touchend.zoom touchcancel.zoom",G).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}y.transform=function(C,L,$,z){var q=C.selection?C.selection():C;q.property("__zoom",Fd),C!==q?N(C,L,$,z):q.interrupt().each(function(){O(this,arguments).event(z).start().zoom(null,typeof L=="function"?L.apply(this,arguments):L).end()})},y.scaleBy=function(C,L,$,z){y.scaleTo(C,function(){var q=this.__zoom.k,U=typeof L=="function"?L.apply(this,arguments):L;return q*U},$,z)},y.scaleTo=function(C,L,$,z){y.transform(C,function(){var q=n.apply(this,arguments),U=this.__zoom,ee=$==null?S(q):typeof $=="function"?$.apply(this,arguments):$,Q=U.invert(ee),se=typeof L=="function"?L.apply(this,arguments):L;return t(v(_(U,se),ee,Q),q,s)},$,z)},y.translateBy=function(C,L,$,z){y.transform(C,function(){return t(this.__zoom.translate(typeof L=="function"?L.apply(this,arguments):L,typeof $=="function"?$.apply(this,arguments):$),n.apply(this,arguments),s)},null,z)},y.translateTo=function(C,L,$,z,q){y.transform(C,function(){var U=n.apply(this,arguments),ee=this.__zoom,Q=z==null?S(U):typeof z=="function"?z.apply(this,arguments):z;return t(Lr.translate(Q[0],Q[1]).scale(ee.k).translate(typeof L=="function"?-L.apply(this,arguments):-L,typeof $=="function"?-$.apply(this,arguments):-$),U,s)},z,q)};function _(C,L){return L=Math.max(i[0],Math.min(i[1],L)),L===C.k?C:new cn(L,C.x,C.y)}function v(C,L,$){var z=L[0]-$[0]*C.k,q=L[1]-$[1]*C.k;return z===C.x&&q===C.y?C:new cn(C.k,z,q)}function S(C){return[(+C[0][0]+ +C[1][0])/2,(+C[0][1]+ +C[1][1])/2]}function N(C,L,$,z){C.on("start.zoom",function(){O(this,arguments).event(z).start()}).on("interrupt.zoom end.zoom",function(){O(this,arguments).event(z).end()}).tween("zoom",function(){var q=this,U=arguments,ee=O(q,U).event(z),Q=n.apply(q,U),se=$==null?S(Q):typeof $=="function"?$.apply(q,U):$,be=Math.max(Q[1][0]-Q[0][0],Q[1][1]-Q[0][1]),le=q.__zoom,we=typeof L=="function"?L.apply(q,U):L,xe=u(le.invert(se).concat(be/le.k),we.invert(se).concat(be/we.k));return function(me){if(me===1)me=we;else{var W=xe(me),ie=be/W[2];me=new cn(ie,se[0]-W[0]*ie,se[1]-W[1]*ie)}ee.zoom(null,me)}})}function O(C,L,$){return!$&&C.__zooming||new M(C,L)}function M(C,L){this.that=C,this.args=L,this.active=0,this.sourceEvent=null,this.extent=n.apply(C,L),this.taps=0}M.prototype={event:function(C){return C&&(this.sourceEvent=C),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(C,L){return this.mouse&&C!=="mouse"&&(this.mouse[1]=L.invert(this.mouse[0])),this.touch0&&C!=="touch"&&(this.touch0[1]=L.invert(this.touch0[0])),this.touch1&&C!=="touch"&&(this.touch1[1]=L.invert(this.touch1[0])),this.that.__zoom=L,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(C){var L=nt(this.that).datum();d.call(C,this.that,new Gy(C,{sourceEvent:this.sourceEvent,target:y,transform:this.that.__zoom,dispatch:d}),L)}};function A(C,...L){if(!e.apply(this,arguments))return;var $=O(this,L).event(C),z=this.__zoom,q=Math.max(i[0],Math.min(i[1],z.k*Math.pow(2,o.apply(this,arguments)))),U=lt(C);if($.wheel)($.mouse[0][0]!==U[0]||$.mouse[0][1]!==U[1])&&($.mouse[1]=z.invert($.mouse[0]=U)),clearTimeout($.wheel);else{if(z.k===q)return;$.mouse=[U,z.invert(U)],Dr(this),$.start()}Pr(C),$.wheel=setTimeout(ee,b),$.zoom("mouse",t(v(_(z,q),$.mouse[0],$.mouse[1]),$.extent,s));function ee(){$.wheel=null,$.end()}}function V(C,...L){if(p||!e.apply(this,arguments))return;var $=C.currentTarget,z=O(this,L,!0).event(C),q=nt(C.view).on("mousemove.zoom",se,!0).on("mouseup.zoom",be,!0),U=lt(C,$),ee=C.clientX,Q=C.clientY;ll(C.view),Ll(C),z.mouse=[U,this.__zoom.invert(U)],Dr(this),z.start();function se(le){if(Pr(le),!z.moved){var we=le.clientX-ee,xe=le.clientY-Q;z.moved=we*we+xe*xe>g}z.event(le).zoom("mouse",t(v(z.that.__zoom,z.mouse[0]=lt(le,$),z.mouse[1]),z.extent,s))}function be(le){q.on("mousemove.zoom mouseup.zoom",null),cl(le.view,z.moved),Pr(le),z.event(le).end()}}function X(C,...L){if(e.apply(this,arguments)){var $=this.__zoom,z=lt(C.changedTouches?C.changedTouches[0]:C,this),q=$.invert(z),U=$.k*(C.shiftKey?.5:2),ee=t(v(_($,U),z,q),n.apply(this,L),s);Pr(C),l>0?nt(this).transition().duration(l).call(N,ee,z,C):nt(this).call(y.transform,ee,z,C)}}function K(C,...L){if(e.apply(this,arguments)){var $=C.touches,z=$.length,q=O(this,L,C.changedTouches.length===z).event(C),U,ee,Q,se;for(Ll(C),ee=0;ee<z;++ee)Q=$[ee],se=lt(Q,this),se=[se,this.__zoom.invert(se),Q.identifier],q.touch0?!q.touch1&&q.touch0[2]!==se[2]&&(q.touch1=se,q.taps=0):(q.touch0=se,U=!0,q.taps=1+!!f);f&&(f=clearTimeout(f)),U&&(q.taps<2&&(m=se[0],f=setTimeout(function(){f=null},h)),Dr(this),q.start())}}function J(C,...L){if(this.__zooming){var $=O(this,L).event(C),z=C.changedTouches,q=z.length,U,ee,Q,se;for(Pr(C),U=0;U<q;++U)ee=z[U],Q=lt(ee,this),$.touch0&&$.touch0[2]===ee.identifier?$.touch0[0]=Q:$.touch1&&$.touch1[2]===ee.identifier&&($.touch1[0]=Q);if(ee=$.that.__zoom,$.touch1){var be=$.touch0[0],le=$.touch0[1],we=$.touch1[0],xe=$.touch1[1],me=(me=we[0]-be[0])*me+(me=we[1]-be[1])*me,W=(W=xe[0]-le[0])*W+(W=xe[1]-le[1])*W;ee=_(ee,Math.sqrt(me/W)),Q=[(be[0]+we[0])/2,(be[1]+we[1])/2],se=[(le[0]+xe[0])/2,(le[1]+xe[1])/2]}else if($.touch0)Q=$.touch0[0],se=$.touch0[1];else return;$.zoom("touch",t(v(ee,Q,se),$.extent,s))}}function G(C,...L){if(this.__zooming){var $=O(this,L).event(C),z=C.changedTouches,q=z.length,U,ee;for(Ll(C),p&&clearTimeout(p),p=setTimeout(function(){p=null},h),U=0;U<q;++U)ee=z[U],$.touch0&&$.touch0[2]===ee.identifier?delete $.touch0:$.touch1&&$.touch1[2]===ee.identifier&&delete $.touch1;if($.touch1&&!$.touch0&&($.touch0=$.touch1,delete $.touch1),$.touch0)$.touch0[1]=this.__zoom.invert($.touch0[0]);else if($.end(),$.taps===2&&(ee=lt(ee,this),Math.hypot(m[0]-ee[0],m[1]-ee[1])<w)){var Q=nt(this).on("dblclick.zoom");Q&&Q.apply(this,arguments)}}}return y.wheelDelta=function(C){return arguments.length?(o=typeof C=="function"?C:Es(+C),y):o},y.filter=function(C){return arguments.length?(e=typeof C=="function"?C:Es(!!C),y):e},y.touchable=function(C){return arguments.length?(r=typeof C=="function"?C:Es(!!C),y):r},y.extent=function(C){return arguments.length?(n=typeof C=="function"?C:Es([[+C[0][0],+C[0][1]],[+C[1][0],+C[1][1]]]),y):n},y.scaleExtent=function(C){return arguments.length?(i[0]=+C[0],i[1]=+C[1],y):[i[0],i[1]]},y.translateExtent=function(C){return arguments.length?(s[0][0]=+C[0][0],s[1][0]=+C[1][0],s[0][1]=+C[0][1],s[1][1]=+C[1][1],y):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},y.constrain=function(C){return arguments.length?(t=C,y):t},y.duration=function(C){return arguments.length?(l=+C,y):l},y.interpolate=function(C){return arguments.length?(u=C,y):u},y.on=function(){var C=d.on.apply(d,arguments);return C===d?y:C},y.clickDistance=function(C){return arguments.length?(g=(C=+C)*C,y):Math.sqrt(g)},y.tapDistance=function(C){return arguments.length?(w=+C,y):w},y}var ht={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:n,sourceHandle:t,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?t:o}", edge id: ${n}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},Co=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Fl=["Enter"," ","Escape"],jl={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:n,y:t})=>`Moved selected node ${e}. New position, x: ${n}, y: ${t}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},Nn;(function(e){e.Strict="strict",e.Loose="loose"})(Nn||(Nn={}));var un;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(un||(un={}));var qn;(function(e){e.Partial="partial",e.Full="full"})(qn||(qn={}));var Kl={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Zt;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Zt||(Zt={}));var _o;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(_o||(_o={}));var fe;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(fe||(fe={}));var jd={[fe.Left]:fe.Right,[fe.Right]:fe.Left,[fe.Top]:fe.Bottom,[fe.Bottom]:fe.Top},ql=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,nf=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),Ul=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var $r=(e,n=[0,0])=>{let{width:t,height:o}=kt(e),r=e.origin??n,i=t*r[0],s=o*r[1];return{x:e.position.x-i,y:e.position.y-s}},Yl=(e,n={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let t=!1,o=e.reduce((r,i)=>{let s=typeof i=="string",l=!n.nodeLookup&&!s?i:void 0;return n.nodeLookup&&(l=s?n.nodeLookup.get(i):Ul(i)?i:n.nodeLookup.get(i.id)),l?(t=!0,Ms(r,Os(l,n.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return t?Ds(o):{x:0,y:0,width:0,height:0}},To=(e,n={})=>{let t={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(n.filter===void 0||n.filter(r))&&(t=Ms(t,Os(r)),o=!0)}),o?Ds(t):{x:0,y:0,width:0,height:0}},Is=(e,n,[t,o,r]=[0,0,1],i=!1,s=!1)=>{let l=(n.x-t)/r,u=(n.y-o)/r,d=n.width/r,f=n.height/r,m=[];for(let p of e.values()){let{measured:h,selectable:b=!0,hidden:g=!1}=p;if(s&&!b||g)continue;let w=h.width??p.width??p.initialWidth??0,y=h.height??p.height??p.initialHeight??0,{x:_,y:v}=p.internals.positionAbsolute,S=lf(l,u,d,f,_,v,w,y),N=w*y,O=i&&S>0;(!p.internals.handleBounds||O||S>=N||p.dragging)&&m.push(p)}return m},of=(e,n)=>{let t=new Set;return e.forEach(o=>{t.add(o.id)}),n.filter(o=>t.has(o.source)||t.has(o.target))};function e0(e,n){let t=new Map,o=n?.nodes?new Set(n.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(n?.includeHiddenNodes){let{width:s,height:l}=kt(r);i=s>0&&l>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&t.set(r.id,r)}),t}async function rf({nodes:e,width:n,height:t,panZoom:o,minZoom:r,maxZoom:i},s){if(e.size===0)return!0;let l=e0(e,s),u=To(l),d=Vr(u,n,t,s?.minZoom??r,s?.maxZoom??i,s?.padding??.1);return await o.setViewport(d,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function Gl({nodeId:e,nextPosition:n,nodeLookup:t,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let s=t.get(e),l=s.parentId?t.get(s.parentId):void 0,{x:u,y:d}=l?l.internals.positionAbsolute:{x:0,y:0},f=s.origin??o,m=s.extent||r;if(s.extent==="parent"&&!s.expandParent)if(!l)i?.("005",ht.error005());else{let{width:h,height:b}=kt(l);h&&b&&(m=[[u,d],[u+h,d+b]])}else l&&Gn(s.extent)&&(m=[[s.extent[0][0]+u,s.extent[0][1]+d],[s.extent[1][0]+u,s.extent[1][1]+d]]);let p=Gn(m)?Un(n,m,s.measured):n;return(s.measured.width===void 0||s.measured.height===void 0)&&i?.("015",ht.error015()),{position:{x:p.x-u+(s.measured.width??0)*f[0],y:p.y-d+(s.measured.height??0)*f[1]},positionAbsolute:p}}async function sf({nodesToRemove:e=[],edgesToRemove:n=[],nodes:t,edges:o,onBeforeDelete:r}){let i=new Set(e.map(p=>p.id)),s=[];for(let p of t){if(p.deletable===!1)continue;let h=i.has(p.id),b=!h&&p.parentId&&s.find(g=>g.id===p.parentId);(h||b)&&s.push(p)}let l=new Set(n.map(p=>p.id)),u=o.filter(p=>p.deletable!==!1),f=of(s,u);for(let p of u)l.has(p.id)&&!f.find(b=>b.id===p.id)&&f.push(p);if(!r)return{edges:f,nodes:s};let m=await r({nodes:s,edges:f});return typeof m=="boolean"?m?{edges:f,nodes:s}:{edges:[],nodes:[]}:m}var Eo=(e,n=0,t=1)=>Math.min(Math.max(e,n),t),Un=(e={x:0,y:0},n,t)=>({x:Eo(e.x,n[0][0],n[1][0]-(t?.width??0)),y:Eo(e.y,n[0][1],n[1][1]-(t?.height??0))});function af(e,n,t){let{width:o,height:r}=kt(t),{x:i,y:s}=t.internals.positionAbsolute;return Un(e,[[i,s],[i+o,s+r]],n)}var Kd=(e,n,t)=>e<n?Eo(Math.abs(e-n),1,n)/n:e>t?-Eo(Math.abs(e-t),1,n)/n:0,As=(e,n,t=15,o=40)=>{let r=Kd(e.x,o,n.width-o)*t,i=Kd(e.y,o,n.height-o)*t;return[r,i]},Ms=(e,n)=>({x:Math.min(e.x,n.x),y:Math.min(e.y,n.y),x2:Math.max(e.x2,n.x2),y2:Math.max(e.y2,n.y2)}),Bl=({x:e,y:n,width:t,height:o})=>({x:e,y:n,x2:e+t,y2:n+o}),Ds=({x:e,y:n,x2:t,y2:o})=>({x:e,y:n,width:t-e,height:o-n}),Oo=(e,n=[0,0])=>{let{x:t,y:o}=Ul(e)?e.internals.positionAbsolute:$r(e,n);return{x:t,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},Os=(e,n=[0,0])=>{let{x:t,y:o}=Ul(e)?e.internals.positionAbsolute:$r(e,n);return{x:t,y:o,x2:t+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},Wl=(e,n)=>Ds(Ms(Bl(e),Bl(n))),lf=(e,n,t,o,r,i,s,l)=>{let u=Math.max(0,Math.min(e+t,r+s)-Math.max(e,r)),d=Math.max(0,Math.min(n+o,i+l)-Math.max(n,i));return Math.ceil(u*d)},Hr=(e,n)=>lf(e.x,e.y,e.width,e.height,n.x,n.y,n.width,n.height),Jl=e=>vt(e.width)&&vt(e.height)&&vt(e.x)&&vt(e.y),vt=e=>!isNaN(e)&&isFinite(e),Xl=(e,n)=>(t,o)=>{},Io=(e,n=[1,1])=>({x:n[0]*Math.round(e.x/n[0]),y:n[1]*Math.round(e.y/n[1])}),Ao=({x:e,y:n},[t,o,r],i=!1,s=[1,1])=>{let l={x:(e-t)/r,y:(n-o)/r};return i?Io(l,s):l},Yn=({x:e,y:n},[t,o,r])=>({x:e*r+t,y:n*r+o});function No(e,n){if(typeof e=="number")return Math.floor((n-n/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(t)}if(typeof e=="string"&&e.endsWith("%")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(n*t*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function t0(e,n,t){if(typeof e=="string"||typeof e=="number"){let o=No(e,t),r=No(e,n);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=No(e.top??e.y??0,t),r=No(e.bottom??e.y??0,t),i=No(e.left??e.x??0,n),s=No(e.right??e.x??0,n);return{top:o,right:s,bottom:r,left:i,x:i+s,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function n0(e,n,t,o,r,i){let{x:s,y:l}=Yn(e,[n,t,o]),{x:u,y:d}=Yn({x:e.x+e.width,y:e.y+e.height},[n,t,o]),f=r-u,m=i-d;return{left:Math.floor(s),top:Math.floor(l),right:Math.floor(f),bottom:Math.floor(m)}}var Vr=(e,n,t,o,r,i)=>{let s=t0(i,n,t),l=(n-s.x)/e.width,u=(t-s.y)/e.height,d=Math.min(l,u),f=Eo(d,o,r),m=e.x+e.width/2,p=e.y+e.height/2,h=n/2-m*f,b=t/2-p*f,g=n0(e,h,b,f,n,t),w={left:Math.min(g.left-s.left,0),top:Math.min(g.top-s.top,0),right:Math.min(g.right-s.right,0),bottom:Math.min(g.bottom-s.bottom,0)};return{x:h-w.left+w.right,y:b-w.top+w.bottom,zoom:f}},Mo=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function Gn(e){return e!=null&&e!=="parent"}function kt(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function Zl(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function Ql(e,n={width:0,height:0},t,o,r){let i={...e},s=o.get(t);if(s){let l=s.origin||r;i.x+=s.internals.positionAbsolute.x-(n.width??0)*l[0],i.y+=s.internals.positionAbsolute.y-(n.height??0)*l[1]}return i}function ec(e,n){if(e.size!==n.size)return!1;for(let t of e)if(!n.has(t))return!1;return!0}function cf(){let e,n;return{promise:new Promise((o,r)=>{e=o,n=r}),resolve:e,reject:n}}function uf(e){return{...jl,...e||{}}}function tc(e){return e===null?null:e?"valid":"invalid"}function Rr(e,{snapGrid:n=[0,0],snapToGrid:t=!1,transform:o,containerBounds:r}){let{x:i,y:s}=xt(e),l=Ao({x:i-(r?.left??0),y:s-(r?.top??0)},o),{x:u,y:d}=t?Io(l,n):l;return{xSnapped:u,ySnapped:d,...l}}var Ps=e=>({width:e.offsetWidth,height:e.offsetHeight}),nc=e=>e?.getRootNode?.()||window?.document,o0=["INPUT","SELECT","TEXTAREA"];function oc(e){let n=e.composedPath?.()?.[0]||e.target;return n?.nodeType!==1?!1:o0.includes(n.nodeName)||n.hasAttribute("contenteditable")||!!n.closest(".nokey")}var rc=e=>"clientX"in e,xt=(e,n)=>{let t=rc(e),o=t?e.clientX:e.touches?.[0].clientX,r=t?e.clientY:e.touches?.[0].clientY;return{x:o-(n?.left??0),y:r-(n?.top??0)}},qd=(e,n,t,o,r)=>{let i=n.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(s=>{let l=s.getBoundingClientRect();return{id:s.getAttribute("data-handleid"),type:e,nodeId:r,position:s.getAttribute("data-handlepos"),x:(l.left-t.left)/o,y:(l.top-t.top)/o,...Ps(s)}})};function Ls({sourceX:e,sourceY:n,targetX:t,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:s,targetControlY:l}){let u=e*.125+r*.375+s*.375+t*.125,d=n*.125+i*.375+l*.375+o*.125,f=Math.abs(u-e),m=Math.abs(d-n);return[u,d,f,m]}function Cs(e,n){return e>=0?.5*e:n*25*Math.sqrt(-e)}function Ud({pos:e,x1:n,y1:t,x2:o,y2:r,c:i}){switch(e){case fe.Left:return[n-Cs(n-o,i),t];case fe.Right:return[n+Cs(o-n,i),t];case fe.Top:return[n,t-Cs(t-r,i)];case fe.Bottom:return[n,t+Cs(r-t,i)]}}function Rs({sourceX:e,sourceY:n,sourcePosition:t=fe.Bottom,targetX:o,targetY:r,targetPosition:i=fe.Top,curvature:s=.25}){let[l,u]=Ud({pos:t,x1:e,y1:n,x2:o,y2:r,c:s}),[d,f]=Ud({pos:i,x1:o,y1:r,x2:e,y2:n,c:s}),[m,p,h,b]=Ls({sourceX:e,sourceY:n,targetX:o,targetY:r,sourceControlX:l,sourceControlY:u,targetControlX:d,targetControlY:f});return[`M${e},${n} C${l},${u} ${d},${f} ${o},${r}`,m,p,h,b]}function ic({sourceX:e,sourceY:n,targetX:t,targetY:o}){let r=Math.abs(t-e)/2,i=t<e?t+r:t-r,s=Math.abs(o-n)/2,l=o<n?o+s:o-s;return[i,l,r,s]}function df({sourceNode:e,targetNode:n,selected:t=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let s=r&&t?o+1e3:o,l=Math.max(e.parentId||r&&e.selected?e.internals.z:0,n.parentId||r&&n.selected?n.internals.z:0);return s+l}function ff({sourceNode:e,targetNode:n,width:t,height:o,transform:r}){let i=Ms(Os(e),Os(n));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let s={x:-r[0]/r[2],y:-r[1]/r[2],width:t/r[2],height:o/r[2]};return Hr(s,Ds(i))>0}var r0=({source:e,sourceHandle:n,target:t,targetHandle:o})=>`xy-edge__${e}${n||""}-${t}${o||""}`,i0=(e,n)=>n.some(t=>t.source===e.source&&t.target===e.target&&(t.sourceHandle===e.sourceHandle||!t.sourceHandle&&!e.sourceHandle)&&(t.targetHandle===e.targetHandle||!t.targetHandle&&!e.targetHandle)),pf=(e,n,t={})=>{if(!e.source||!e.target)return t.onError?.("006",ht.error006()),n;let o=t.getEdgeId||r0,r;return ql(e)?r={...e}:r={...e,id:o(e)},i0(r,n)?n:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,n.concat(r))};function $s({sourceX:e,sourceY:n,targetX:t,targetY:o}){let[r,i,s,l]=ic({sourceX:e,sourceY:n,targetX:t,targetY:o});return[`M ${e},${n}L ${t},${o}`,r,i,s,l]}var Yd={[fe.Left]:{x:-1,y:0},[fe.Right]:{x:1,y:0},[fe.Top]:{x:0,y:-1},[fe.Bottom]:{x:0,y:1}},s0=({source:e,sourcePosition:n=fe.Bottom,target:t})=>n===fe.Left||n===fe.Right?e.x<t.x?{x:1,y:0}:{x:-1,y:0}:e.y<t.y?{x:0,y:1}:{x:0,y:-1},Gd=(e,n)=>Math.sqrt(Math.pow(n.x-e.x,2)+Math.pow(n.y-e.y,2)),a0=(e,n,t)=>e.x===n.x&&n.x===t.x&&(n.y-e.y)*(t.y-n.y)>=0||e.y===n.y&&n.y===t.y&&(n.x-e.x)*(t.x-n.x)>=0;function l0({source:e,sourcePosition:n=fe.Bottom,target:t,targetPosition:o=fe.Top,center:r,offset:i,stepPosition:s}){let l=Yd[n],u=Yd[o],d={x:e.x+l.x*i,y:e.y+l.y*i},f={x:t.x+u.x*i,y:t.y+u.y*i},m=s0({source:d,sourcePosition:n,target:f}),p=m.x!==0?"x":"y",h=m[p],b=[],g,w,y={x:0,y:0},_={x:0,y:0},[,,v,S]=ic({sourceX:e.x,sourceY:e.y,targetX:t.x,targetY:t.y});if(l[p]*u[p]===-1){p==="x"?(g=r.x??d.x+(f.x-d.x)*s,w=r.y??(d.y+f.y)/2):(g=r.x??(d.x+f.x)/2,w=r.y??d.y+(f.y-d.y)*s);let A=[{x:g,y:d.y},{x:g,y:f.y}],V=[{x:d.x,y:w},{x:f.x,y:w}];l[p]===h?b=p==="x"?A:V:b=p==="x"?V:A}else{let A=[{x:d.x,y:f.y}],V=[{x:f.x,y:d.y}];if(p==="x"?b=l.x===h?V:A:b=l.y===h?A:V,n===o){let C=Math.abs(e[p]-t[p]);if(C<=i){let L=Math.min(i-1,i-C);l[p]===h?y[p]=(d[p]>e[p]?-1:1)*L:_[p]=(f[p]>t[p]?-1:1)*L}}if(n!==o){let C=p==="x"?"y":"x",L=l[p]===u[C],$=d[C]>f[C],z=d[C]<f[C];(l[p]===1&&(!L&&$||L&&z)||l[p]!==1&&(!L&&z||L&&$))&&(b=p==="x"?A:V)}let X={x:d.x+y.x,y:d.y+y.y},K={x:f.x+_.x,y:f.y+_.y},J=Math.max(Math.abs(X.x-b[0].x),Math.abs(K.x-b[0].x)),G=Math.max(Math.abs(X.y-b[0].y),Math.abs(K.y-b[0].y));J>=G?(g=(X.x+K.x)/2,w=b[0].y):(g=b[0].x,w=(X.y+K.y)/2)}let N={x:d.x+y.x,y:d.y+y.y},O={x:f.x+_.x,y:f.y+_.y},M=[];for(let A of[e,N,...b,O,t]){let[V,X]=M.slice(-2);X&&a0(V,X,A)&&M.pop(),M.push(A)}return[M,g,w,v,S]}function c0(e,n,t,o){let r=Math.min(Gd(e,n)/2,Gd(n,t)/2,o),{x:i,y:s}=n;if(e.x===i&&i===t.x||e.y===s&&s===t.y)return`L${i} ${s}`;if(e.y===s){let d=e.x<t.x?-1:1,f=e.y<t.y?1:-1;return`L ${i+r*d},${s}Q ${i},${s} ${i},${s+r*f}`}let l=e.x<t.x?1:-1,u=e.y<t.y?-1:1;return`L ${i},${s+r*u}Q ${i},${s} ${i+r*l},${s}`}function zr({sourceX:e,sourceY:n,sourcePosition:t=fe.Bottom,targetX:o,targetY:r,targetPosition:i=fe.Top,borderRadius:s=5,centerX:l,centerY:u,offset:d=20,stepPosition:f=.5}){let[m,p,h,b,g]=l0({source:{x:e,y:n},sourcePosition:t,target:{x:o,y:r},targetPosition:i,center:{x:l,y:u},offset:d,stepPosition:f}),w=`M${m[0].x} ${m[0].y}`;for(let y=1;y<m.length-1;y++)w+=c0(m[y-1],m[y],m[y+1],s);return w+=`L${m[m.length-1].x} ${m[m.length-1].y}`,[w,p,h,b,g]}function Wd(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function mf(e){let{sourceNode:n,targetNode:t}=e;if(!Wd(n)||!Wd(t))return null;let o=n.internals.handleBounds||Jd(n.handles),r=t.internals.handleBounds||Jd(t.handles),i=Xd(o?.source??[],e.sourceHandle),s=Xd(e.connectionMode===Nn.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!s)return e.onError?.("008",ht.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let l=i?.position||fe.Bottom,u=s?.position||fe.Top,d=_n(n,i,l),f=_n(t,s,u);return{sourceX:d.x,sourceY:d.y,targetX:f.x,targetY:f.y,sourcePosition:l,targetPosition:u}}function Jd(e){if(!e)return null;let n=[],t=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?n.push(o):o.type==="target"&&t.push(o);return{source:n,target:t}}function _n(e,n,t=fe.Left,o=!1){let r=(n?.x??0)+e.internals.positionAbsolute.x,i=(n?.y??0)+e.internals.positionAbsolute.y,{width:s,height:l}=n??kt(e);if(o)return{x:r+s/2,y:i+l/2};switch(n?.position??t){case fe.Top:return{x:r+s/2,y:i};case fe.Right:return{x:r+s,y:i+l/2};case fe.Bottom:return{x:r+s/2,y:i+l};case fe.Left:return{x:r,y:i+l/2}}}function Xd(e,n){return e&&(n?e.find(t=>t.id===n):e[0])||null}function Hs(e,n){return e?typeof e=="string"?e:`${n?`${n}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function hf(e,{id:n,defaultColor:t,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((s,l)=>([l.markerStart||o,l.markerEnd||r].forEach(u=>{if(u&&typeof u=="object"){let d=Hs(u,n);i.has(d)||(s.push({id:d,color:u.color||t,...u}),i.add(d))}}),s),[]).sort((s,l)=>s.id.localeCompare(l.id))}var gf=1e3,u0=10,sc={nodeOrigin:[0,0],nodeExtent:Co,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},d0={...sc,checkEquality:!0};function ac(e,n){let t={...e};for(let o in n)n[o]!==void 0&&(t[o]=n[o]);return t}function wf(e,n,t){let o=ac(sc,t);for(let r of e.values())if(r.parentId)cc(r,e,n,o);else{let i=$r(r,o.nodeOrigin),s=Gn(r.extent)?r.extent:o.nodeExtent,l=Un(i,s,kt(r));r.internals.positionAbsolute=l}}function f0(e,n){if(!e.handles)return e.measured?n?.internals.handleBounds:void 0;let t=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?t.push(i):r.type==="target"&&o.push(i)}return{source:t,target:o}}function lc(e){return e==="manual"}function Vs(e,n,t,o={}){let r=ac(d0,o),i={i:0},s=new Map(n),l=r?.elevateNodesOnSelect&&!lc(r.zIndexMode)?gf:0,u=e.length>0,d=!1;n.clear(),t.clear();for(let f of e){let m=s.get(f.id);if(r.checkEquality&&f===m?.internals.userNode)n.set(f.id,m);else{let p=$r(f,r.nodeOrigin),h=Gn(f.extent)?f.extent:r.nodeExtent,b=Un(p,h,kt(f));m={...r.defaults,...f,measured:{width:f.measured?.width,height:f.measured?.height},internals:{positionAbsolute:b,handleBounds:f0(f,m),z:bf(f,l,r.zIndexMode),userNode:f}},n.set(f.id,m)}(m.measured===void 0||m.measured.width===void 0||m.measured.height===void 0)&&!m.hidden&&(u=!1),f.parentId&&cc(m,n,t,o,i),d||(d=f.selected??!1)}return{nodesInitialized:u,hasSelectedNodes:d}}function p0(e,n){if(!e.parentId)return;let t=n.get(e.parentId);t?t.set(e.id,e):n.set(e.parentId,new Map([[e.id,e]]))}function cc(e,n,t,o,r){let{elevateNodesOnSelect:i,nodeOrigin:s,nodeExtent:l,zIndexMode:u}=ac(sc,o),d=e.parentId,f=n.get(d);if(!f){console.warn(`Parent node ${d} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}p0(e,t),r&&!f.parentId&&f.internals.rootParentIndex===void 0&&u==="auto"&&(f.internals.rootParentIndex=++r.i,f.internals.z=f.internals.z+r.i*u0),r&&f.internals.rootParentIndex!==void 0&&(r.i=f.internals.rootParentIndex);let m=i&&!lc(u)?gf:0,{x:p,y:h,z:b}=m0(e,f,s,l,m,u),{positionAbsolute:g}=e.internals,w=p!==g.x||h!==g.y;(w||b!==e.internals.z)&&n.set(e.id,{...e,internals:{...e.internals,positionAbsolute:w?{x:p,y:h}:g,z:b}})}function bf(e,n,t){let o=vt(e.zIndex)?e.zIndex:0;return lc(t)?o:o+(e.selected?n:0)}function m0(e,n,t,o,r,i){let{x:s,y:l}=n.internals.positionAbsolute,u=kt(e),d=$r(e,t),f=Gn(e.extent)?Un(d,e.extent,u):d,m=Un({x:s+f.x,y:l+f.y},o,u);e.extent==="parent"&&(m=af(m,u,n));let p=bf(e,r,i),h=n.internals.z??0;return{x:m.x,y:m.y,z:h>=p?h+1:p}}function zs(e,n,t,o=[0,0]){let r=[],i=new Map;for(let s of e){let l=n.get(s.parentId);if(!l)continue;let u=i.get(s.parentId)?.expandedRect??Oo(l),d=Wl(u,s.rect);i.set(s.parentId,{expandedRect:d,parent:l})}return i.size>0&&i.forEach(({expandedRect:s,parent:l},u)=>{let d=l.internals.positionAbsolute,f=kt(l),m=l.origin??o,p=s.x<d.x?Math.round(Math.abs(d.x-s.x)):0,h=s.y<d.y?Math.round(Math.abs(d.y-s.y)):0,b=Math.max(f.width,Math.round(s.width)),g=Math.max(f.height,Math.round(s.height)),w=(b-f.width)*m[0],y=(g-f.height)*m[1];(p>0||h>0||w||y)&&(r.push({id:u,type:"position",position:{x:l.position.x-p+w,y:l.position.y-h+y}}),t.get(u)?.forEach(_=>{e.some(v=>v.id===_.id)||r.push({id:_.id,type:"position",position:{x:_.position.x+p,y:_.position.y+h}})})),(f.width<s.width||f.height<s.height||p||h)&&r.push({id:u,type:"dimensions",setAttributes:!0,dimensions:{width:b+(p?m[0]*p-w:0),height:g+(h?m[1]*h-y:0)}})}),r}function yf(e,n,t,o,r,i,s){let l=o?.querySelector(".xyflow__viewport"),u=!1;if(!l)return{changes:[],updatedInternals:u};let d=[],f=window.getComputedStyle(l),{m22:m}=new window.DOMMatrixReadOnly(f.transform),p=[];for(let h of e.values()){let b=n.get(h.id);if(!b)continue;if(b.hidden){n.set(b.id,{...b,internals:{...b.internals,handleBounds:void 0}}),u=!0;continue}let g=Ps(h.nodeElement),w=b.measured.width!==g.width||b.measured.height!==g.height;if(!!(g.width&&g.height&&(w||!b.internals.handleBounds||h.force))){let _=h.nodeElement.getBoundingClientRect(),v=Gn(b.extent)?b.extent:i,{positionAbsolute:S}=b.internals;if(b.parentId&&b.extent==="parent"){let O=n.get(b.parentId);O&&(S=af(S,g,O))}else v&&(S=Un(S,v,g));let N={...b,measured:g,internals:{...b.internals,positionAbsolute:S,handleBounds:{source:qd("source",h.nodeElement,_,m,b.id),target:qd("target",h.nodeElement,_,m,b.id)}}};n.set(b.id,N),b.parentId&&cc(N,n,t,{nodeOrigin:r,zIndexMode:s}),u=!0,w&&(d.push({id:b.id,type:"dimensions",dimensions:g}),b.expandParent&&b.parentId&&p.push({id:b.id,parentId:b.parentId,rect:Oo(N,r)}))}}if(p.length>0){let h=zs(p,n,t,r);d.push(...h)}return{changes:d,updatedInternals:u}}async function vf({delta:e,panZoom:n,transform:t,translateExtent:o,width:r,height:i}){if(!n||!e.x&&!e.y)return!1;let s=await n.setViewportConstrained({x:t[0]+e.x,y:t[1]+e.y,zoom:t[2]},[[0,0],[r,i]],o);return!!s&&(s.x!==t[0]||s.y!==t[1]||s.k!==t[2])}function Zd(e,n,t,o,r,i){let s=r,l=o.get(s)||new Map;o.set(s,l.set(t,n)),s=`${r}-${e}`;let u=o.get(s)||new Map;if(o.set(s,u.set(t,n)),i){s=`${r}-${e}-${i}`;let d=o.get(s)||new Map;o.set(s,d.set(t,n))}}function uc(e,n,t){e.clear(),n.clear();for(let o of t){let{source:r,target:i,sourceHandle:s=null,targetHandle:l=null}=o,u={edgeId:o.id,source:r,target:i,sourceHandle:s,targetHandle:l},d=`${r}-${s}--${i}-${l}`,f=`${i}-${l}--${r}-${s}`;Zd("source",u,f,e,r,s),Zd("target",u,d,e,i,l),n.set(o.id,o)}}function xf(e,n){if(!e.parentId)return!1;let t=n.get(e.parentId);return t?t.selected?!0:xf(t,n):!1}function Qd(e,n,t){let o=e;do{if(o?.matches?.(n))return!0;if(o===t)return!1;o=o?.parentElement}while(o);return!1}function h0(e,n,t,o,r){let i=new Map;for(let[s,l]of e)if((r?l.id===o:l.selected||l.id===o)&&(r||!l.parentId||!xf(l,e))&&(l.draggable||n&&typeof l.draggable>"u")){let d=e.get(s);d&&i.set(s,{id:s,position:d.position||{x:0,y:0},distance:{x:t.x-d.internals.positionAbsolute.x,y:t.y-d.internals.positionAbsolute.y},extent:d.extent,parentId:d.parentId,origin:d.origin,expandParent:d.expandParent,internals:{positionAbsolute:d.internals.positionAbsolute||{x:0,y:0}},measured:{width:d.measured.width??0,height:d.measured.height??0}})}return i}function Hl({nodeId:e,dragItems:n,nodeLookup:t,dragging:o=!0}){let r=[];for(let[s,l]of n){let u=t.get(s)?.internals.userNode;u&&r.push({...u,position:l.position,dragging:o})}if(!e)return[r[0],r];let i=t.get(e)?.internals.userNode;return[i?{...i,position:n.get(e)?.position||i.position,dragging:o}:r[0],r]}function g0({dragItems:e,snapGrid:n,x:t,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:t-r.distance.x,y:o-r.distance.y},s=Io(i,n);return{x:s.x-i.x,y:s.y-i.y}}function kf({onNodeMouseDown:e,getStoreItems:n,onDragStart:t,onDrag:o,onDragStop:r}){let i={x:null,y:null},s=0,l=new Map,u=!1,d={x:0,y:0},f=null,m=!1,p=null,h=!1,b=!1,g=null;function w({noDragClassName:_,handleSelector:v,domNode:S,isSelectable:N,nodeId:O,nodeClickDistance:M=0}){p=nt(S);function A({x:J,y:G}){let{nodeLookup:C,nodeExtent:L,snapGrid:$,snapToGrid:z,nodeOrigin:q,onNodeDrag:U,onSelectionDrag:ee,onError:Q,updateNodePositions:se}=n();i={x:J,y:G};let be=!1,le=l.size>1,we=le&&L?Bl(To(l)):null,xe=le&&z?g0({dragItems:l,snapGrid:$,x:J,y:G}):null;for(let[me,W]of l){if(!C.has(me))continue;let ie={x:J-W.distance.x,y:G-W.distance.y};z&&(ie=xe?{x:Math.round(ie.x+xe.x),y:Math.round(ie.y+xe.y)}:Io(ie,$));let ge=null;if(le&&L&&!W.extent&&we){let{positionAbsolute:de}=W.internals,ke=de.x-we.x+L[0][0],Se=de.x+W.measured.width-we.x2+L[1][0],Ee=de.y-we.y+L[0][1],Re=de.y+W.measured.height-we.y2+L[1][1];ge=[[ke,Ee],[Se,Re]]}let{position:ye,positionAbsolute:ce}=Gl({nodeId:me,nextPosition:ie,nodeLookup:C,nodeExtent:ge||L,nodeOrigin:q,onError:Q});be=be||W.position.x!==ye.x||W.position.y!==ye.y,W.position=ye,W.internals.positionAbsolute=ce}if(b=b||be,!!be&&(se(l,!0),g&&(o||U||!O&&ee))){let[me,W]=Hl({nodeId:O,dragItems:l,nodeLookup:C});o?.(g,l,me,W),U?.(g,me,W),O||ee?.(g,W)}}async function V(){if(!f)return;let{transform:J,panBy:G,autoPanSpeed:C,autoPanOnNodeDrag:L}=n();if(!L){u=!1,cancelAnimationFrame(s);return}let[$,z]=As(d,f,C);($!==0||z!==0)&&(i.x=(i.x??0)-$/J[2],i.y=(i.y??0)-z/J[2],await G({x:$,y:z})&&A(i)),s=requestAnimationFrame(V)}function X(J){let{nodeLookup:G,multiSelectionActive:C,nodesDraggable:L,transform:$,snapGrid:z,snapToGrid:q,selectNodesOnDrag:U,onNodeDragStart:ee,onSelectionDragStart:Q,unselectNodesAndEdges:se}=n();m=!0;let be=!!O&&!C&&!G.get(O)?.selected;(!U||!N)&&!C&&O&&(G.get(O)?.selected||se()),N&&U&&O&&e?.(O);let le=Rr(J.sourceEvent,{transform:$,snapGrid:z,snapToGrid:q,containerBounds:f});if(i=le,l=h0(G,L,le,O,be),l.size>0&&(t||ee||!O&&Q)){let[we,xe]=Hl({nodeId:O,dragItems:l,nodeLookup:G});t?.(J.sourceEvent,l,we,xe),ee?.(J.sourceEvent,we,xe),O||Q?.(J.sourceEvent,xe)}}let K=ul().clickDistance(M).on("start",J=>{let{domNode:G,nodeDragThreshold:C,transform:L,snapGrid:$,snapToGrid:z}=n();f=G?.getBoundingClientRect()||null,h=!1,b=!1,g=J.sourceEvent,C===0&&X(J),i=Rr(J.sourceEvent,{transform:L,snapGrid:$,snapToGrid:z,containerBounds:f}),d=xt(J.sourceEvent,f)}).on("drag",J=>{let{autoPanOnNodeDrag:G,transform:C,snapGrid:L,snapToGrid:$,nodeDragThreshold:z,nodeLookup:q}=n(),U=Rr(J.sourceEvent,{transform:C,snapGrid:L,snapToGrid:$,containerBounds:f});if(g=J.sourceEvent,(J.sourceEvent.type==="touchmove"&&J.sourceEvent.touches.length>1||O&&!q.has(O))&&(h=!0),!h){if(!u&&G&&m&&(u=!0,V()),!m){let ee=xt(J.sourceEvent,f),Q=ee.x-d.x,se=ee.y-d.y;Math.sqrt(Q*Q+se*se)>z&&X(J)}(i.x!==U.xSnapped||i.y!==U.ySnapped)&&l&&m&&(d=xt(J.sourceEvent,f),A(U))}}).on("end",J=>{if(!m||h){h&&l.size>0&&n().updateNodePositions(l,!1);return}if(u=!1,m=!1,cancelAnimationFrame(s),l.size>0){let{nodeLookup:G,updateNodePositions:C,onNodeDragStop:L,onSelectionDragStop:$}=n();if(b&&(C(l,!1),b=!1),r||L||!O&&$){let[z,q]=Hl({nodeId:O,dragItems:l,nodeLookup:G,dragging:!1});r?.(J.sourceEvent,l,z,q),L?.(J.sourceEvent,z,q),O||$?.(J.sourceEvent,q)}}}).filter(J=>{let G=J.target;return!J.button&&(!_||!Qd(G,`.${_}`,S))&&(!v||Qd(G,v,S))});p.call(K)}function y(){p?.on(".drag",null)}return{update:w,destroy:y}}function w0(e,n,t){let o=[],r={x:e.x-t,y:e.y-t,width:t*2,height:t*2};for(let i of n.values())Hr(r,Oo(i))>0&&o.push(i);return o}var b0=250;function y0(e,n,t,o){let r=[],i=1/0,s=w0(e,t,n+b0);for(let l of s){let u=[...l.internals.handleBounds?.source??[],...l.internals.handleBounds?.target??[]];for(let d of u){if(o.nodeId===d.nodeId&&o.type===d.type&&o.id===d.id)continue;let{x:f,y:m}=_n(l,d,d.position,!0),p=Math.sqrt(Math.pow(f-e.x,2)+Math.pow(m-e.y,2));p>n||(p<i?(r=[{...d,x:f,y:m}],i=p):p===i&&r.push({...d,x:f,y:m}))}}if(!r.length)return null;if(r.length>1){let l=o.type==="source"?"target":"source";return r.find(u=>u.type===l)??r[0]}return r[0]}function Sf(e,n,t,o,r,i=!1){let s=o.get(e);if(!s)return null;let l=r==="strict"?s.internals.handleBounds?.[n]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],u=(t?l?.find(d=>d.id===t):l?.[0])??null;return u&&i?{...u,..._n(s,u,u.position,!0)}:u}function Nf(e,n){return e||(n?.classList.contains("target")?"target":n?.classList.contains("source")?"source":null)}function v0(e,n){let t=null;return n?t=!0:e&&!n&&(t=!1),t}var _f=()=>!0;function x0(e,{connectionMode:n,connectionRadius:t,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:s,domNode:l,nodeLookup:u,lib:d,autoPanOnConnect:f,flowId:m,panBy:p,cancelConnection:h,onConnectStart:b,onConnect:g,onConnectEnd:w,isValidConnection:y=_f,onReconnectEnd:_,updateConnection:v,getTransform:S,getFromHandle:N,autoPanSpeed:O,dragThreshold:M=1,handleDomNode:A}){let V=nc(e.target),X=0,K,{x:J,y:G}=xt(e),C=Nf(i,A),L=l?.getBoundingClientRect(),$=!1;if(!L||!C)return;let z=Sf(r,C,o,u,n);if(!z)return;let q=xt(e,L),U=!1,ee=null,Q=!1,se=null;function be(){if(!f||!L)return;let[ye,ce]=As(q,L,O);p({x:ye,y:ce}),X=requestAnimationFrame(be)}let le={...z,nodeId:r,type:C,position:z.position},we=u.get(r),me={inProgress:!0,isValid:null,from:_n(we,le,fe.Left,!0),fromHandle:le,fromPosition:le.position,fromNode:we,to:q,toHandle:null,toPosition:jd[le.position],toNode:null,pointer:q};function W(){$=!0,v(me),b?.(e,{nodeId:r,handleId:o,handleType:C})}M===0&&W();function ie(ye){if(!$){let{x:Re,y:ut}=xt(ye),dt=Re-J,gt=ut-G;if(!(dt*dt+gt*gt>M*M))return;W()}if(!N()||!le){ge(ye);return}let ce=S();q=xt(ye,L),K=y0(Ao(q,ce,!1,[1,1]),t,u,le),U||(be(),U=!0);let de=Ef(ye,{handle:K,connectionMode:n,fromNodeId:r,fromHandleId:o,fromType:s?"target":"source",isValidConnection:y,doc:V,lib:d,flowId:m,nodeLookup:u});se=de.handleDomNode,ee=de.connection,Q=v0(!!K,de.isValid);let ke=u.get(r),Se=ke?_n(ke,le,fe.Left,!0):me.from,Ee={...me,from:Se,isValid:Q,to:de.toHandle&&Q?Yn({x:de.toHandle.x,y:de.toHandle.y},ce):q,toHandle:de.toHandle,toPosition:Q&&de.toHandle?de.toHandle.position:jd[le.position],toNode:de.toHandle?u.get(de.toHandle.nodeId):null,pointer:q};v(Ee),me=Ee}function ge(ye){if(!("touches"in ye&&ye.touches.length>0)){if($){(K||se)&&ee&&Q&&g?.(ee);let{inProgress:ce,...de}=me,ke={...de,toPosition:me.toHandle?me.toPosition:null};w?.(ye,ke),i&&_?.(ye,ke)}h(),cancelAnimationFrame(X),U=!1,Q=!1,ee=null,se=null,V.removeEventListener("mousemove",ie),V.removeEventListener("mouseup",ge),V.removeEventListener("touchmove",ie),V.removeEventListener("touchend",ge)}}V.addEventListener("mousemove",ie),V.addEventListener("mouseup",ge),V.addEventListener("touchmove",ie),V.addEventListener("touchend",ge)}function Ef(e,{handle:n,connectionMode:t,fromNodeId:o,fromHandleId:r,fromType:i,doc:s,lib:l,flowId:u,isValidConnection:d=_f,nodeLookup:f}){let m=i==="target",p=n?s.querySelector(`.${l}-flow__handle[data-id="${u}-${n?.nodeId}-${n?.id}-${n?.type}"]`):null,{x:h,y:b}=xt(e),g=s.elementFromPoint(h,b),w=g?.classList.contains(`${l}-flow__handle`)?g:p,y={handleDomNode:w,isValid:!1,connection:null,toHandle:null};if(w){let _=Nf(void 0,w),v=w.getAttribute("data-nodeid"),S=w.getAttribute("data-handleid"),N=w.classList.contains("connectable"),O=w.classList.contains("connectableend");if(!v||!_)return y;let M={source:m?v:o,sourceHandle:m?S:r,target:m?o:v,targetHandle:m?r:S};y.connection=M;let V=N&&O&&(t===Nn.Strict?m&&_==="source"||!m&&_==="target":v!==o||S!==r);y.isValid=V&&d(M),y.toHandle=Sf(v,_,S,f,t,!0)}return y}var Bs={onPointerDown:x0,isValid:Ef};function Cf({domNode:e,panZoom:n,getTransform:t,getViewScale:o}){let r=nt(e);function i({translateExtent:l,width:u,height:d,zoomStep:f=1,pannable:m=!0,zoomable:p=!0,inversePan:h=!1}){let b=v=>{if(v.sourceEvent.type!=="wheel"||!n)return;let S=t(),N=v.sourceEvent.ctrlKey&&Mo()?10:1,O=-v.sourceEvent.deltaY*(v.sourceEvent.deltaMode===1?.05:v.sourceEvent.deltaMode?1:.002)*f,M=S[2]*Math.pow(2,O*N);n.scaleTo(M)},g=[0,0],w=v=>{(v.sourceEvent.type==="mousedown"||v.sourceEvent.type==="touchstart")&&(g=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY])},y=v=>{let S=t();if(v.sourceEvent.type!=="mousemove"&&v.sourceEvent.type!=="touchmove"||!n)return;let N=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY],O=[N[0]-g[0],N[1]-g[1]];g=N;let M=o()*Math.max(S[2],Math.log(S[2]))*(h?-1:1),A={x:S[0]-O[0]*M,y:S[1]-O[1]*M},V=[[0,0],[u,d]];n.setViewportConstrained({x:A.x,y:A.y,zoom:S[2]},V,l)},_=$l().on("start",w).on("zoom",m?y:null).on("zoom.wheel",p?b:null);r.call(_,{})}function s(){r.on("zoom",null)}return{update:i,destroy:s,pointer:lt}}var Fs=e=>({x:e.x,y:e.y,zoom:e.k}),Vl=({x:e,y:n,zoom:t})=>Lr.translate(e,n).scale(t),Sn=(e,n)=>e.target.closest(`.${n}`),Tf=(e,n)=>n===2&&Array.isArray(e)&&e.includes(2),k0=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,zl=(e,n=0,t=k0,o=()=>{})=>{let r=typeof n=="number"&&n>0;return r||o(),r?e.transition().duration(n).ease(t).on("end",o):e},Of=e=>{let n=e.ctrlKey&&Mo()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*n};function S0({zoomPanValues:e,noWheelClassName:n,d3Selection:t,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:s,onPanZoomStart:l,onPanZoom:u,onPanZoomEnd:d}){return f=>{if(Sn(f,n))return f.ctrlKey&&f.preventDefault(),!1;f.preventDefault(),f.stopImmediatePropagation();let m=t.property("__zoom").k||1;if(f.ctrlKey&&s){let w=lt(f),y=Of(f),_=m*Math.pow(2,y);o.scaleTo(t,_,w,f);return}let p=f.deltaMode===1?20:1,h=r===un.Vertical?0:f.deltaX*p,b=r===un.Horizontal?0:f.deltaY*p;!Mo()&&f.shiftKey&&r!==un.Vertical&&(h=f.deltaY*p,b=0),o.translateBy(t,-(h/m)*i,-(b/m)*i,{internal:!0});let g=Fs(t.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?u?.(f,g):(e.isPanScrolling=!0,l?.(f,g)),e.panScrollTimeout=setTimeout(()=>{d?.(f,g),e.isPanScrolling=!1},150)}}function N0({noWheelClassName:e,preventScrolling:n,d3ZoomHandler:t}){return function(o,r){let i=o.type==="wheel",s=!n&&i&&!o.ctrlKey,l=Sn(o,e);if(o.ctrlKey&&i&&l&&o.preventDefault(),s||l)return null;o.preventDefault(),t.call(this,o,r)}}function _0({zoomPanValues:e,onDraggingChange:n,onPanZoomStart:t}){return o=>{if(o.sourceEvent?.internal)return;let r=Fs(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&n(!0),t&&t?.(o.sourceEvent,r)}}function E0({zoomPanValues:e,panOnDrag:n,onPaneContextMenu:t,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(t&&Tf(n,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,Fs(i.transform))}}function C0({zoomPanValues:e,panOnDrag:n,panOnScroll:t,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&Tf(n,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&i(s.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let l=Fs(s.transform);e.prevViewport=l,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(s.sourceEvent,l)},t?150:0)}}}function T0({panActivationKeyPressed:e,zoomActivationKeyPressed:n,zoomOnScroll:t,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:s,userSelectionActive:l,noWheelClassName:u,noPanClassName:d,lib:f,connectionInProgress:m}){return p=>{let h=n||t,b=o&&p.ctrlKey,g=p.type==="wheel";if(p.button===1&&p.type==="mousedown"&&(Sn(p,`${f}-flow__node`)||Sn(p,`${f}-flow__edge`)||Sn(p,`${f}-flow__selection`)||Sn(p,`${f}-flow__nodesselection`)))return!0;if(!r&&!h&&!i&&!s&&!o||l||m&&!g||Sn(p,u)&&g||Sn(p,d)&&(!g||i&&g&&!n)||!o&&p.ctrlKey&&g)return!1;if(!o&&p.type==="touchstart"&&p.touches?.length>1)return p.preventDefault(),!1;if(!h&&!i&&!b&&g||!r&&(p.type==="mousedown"||p.type==="touchstart")||Array.isArray(r)&&!r.includes(p.button)&&p.type==="mousedown")return!1;let w=Array.isArray(r)&&r.includes(p.button)||!p.button||p.button<=1;return(!p.ctrlKey||g||e)&&w}}function If({domNode:e,minZoom:n,maxZoom:t,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:s,onPanZoomEnd:l,onDraggingChange:u}){let d={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},f=e.getBoundingClientRect(),m=[[0,0],[f.width,f.height]],p=typeof ResizeObserver<"u"?new ResizeObserver(G=>{let C=G[0];C?.contentRect&&(m=[[0,0],[C.contentRect.width,C.contentRect.height]])}):null;p?.observe(e);let h=$l().extent(()=>m).scaleExtent([n,t]).translateExtent(o),b=nt(e).call(h);S({x:r.x,y:r.y,zoom:Eo(r.zoom,n,t)},[[0,0],[f.width,f.height]],o);let g=b.on("wheel.zoom"),w=b.on("dblclick.zoom");h.wheelDelta(Of);async function y(G,C){return b?new Promise(L=>{h?.interpolate(C?.interpolate==="linear"?vo:xo).transform(zl(b,C?.duration,C?.ease,()=>L(!0)),G)}):!1}function _({noWheelClassName:G,noPanClassName:C,onPaneContextMenu:L,userSelectionActive:$,panOnScroll:z,panOnDrag:q,panOnScrollMode:U,panOnScrollSpeed:ee,preventScrolling:Q,zoomOnPinch:se,zoomOnScroll:be,zoomOnDoubleClick:le,panActivationKeyPressed:we=!1,zoomActivationKeyPressed:xe,lib:me,onTransformChange:W,connectionInProgress:ie,paneClickDistance:ge,selectionOnDrag:ye}){$&&!d.isZoomingOrPanning&&h.on("zoom",null);let ce=z&&!xe&&!$;h.clickDistance(ye?1/0:!vt(ge)||ge<0?0:ge);let de=ce?S0({zoomPanValues:d,noWheelClassName:G,d3Selection:b,d3Zoom:h,panOnScrollMode:U,panOnScrollSpeed:ee,zoomOnPinch:se,onPanZoomStart:s,onPanZoom:i,onPanZoomEnd:l}):N0({noWheelClassName:G,preventScrolling:Q,d3ZoomHandler:g});b.on("wheel.zoom",de,{passive:!1});let ke=_0({zoomPanValues:d,onDraggingChange:u,onPanZoomStart:s});h.on("start",ke);let Se=E0({zoomPanValues:d,panOnDrag:q,onPaneContextMenu:!!L,onPanZoom:i,onTransformChange:W});h.on("zoom",Se);let Ee=C0({zoomPanValues:d,panOnDrag:q,panOnScroll:z,onPaneContextMenu:L,onPanZoomEnd:l,onDraggingChange:u});h.on("end",Ee);let Re=T0({panActivationKeyPressed:we,zoomActivationKeyPressed:xe,panOnDrag:q,zoomOnScroll:be,panOnScroll:z,zoomOnDoubleClick:le,zoomOnPinch:se,userSelectionActive:$,noPanClassName:C,noWheelClassName:G,lib:me,connectionInProgress:ie});h.filter(Re),le?b.on("dblclick.zoom",w):b.on("dblclick.zoom",null)}function v(){h.on("zoom",null),p?.disconnect()}async function S(G,C,L){let $=Vl(G),z=h?.constrain()($,C,L);return z&&await y(z),z}async function N(G,C){let L=Vl(G);return await y(L,C),L}function O(G){if(b){let C=Vl(G),L=b.property("__zoom");(L.k!==G.zoom||L.x!==G.x||L.y!==G.y)&&h?.transform(b,C,null,{sync:!0})}}function M(){let G=b?Rl(b.node()):{x:0,y:0,k:1};return{x:G.x,y:G.y,zoom:G.k}}async function A(G,C){return b?new Promise(L=>{h?.interpolate(C?.interpolate==="linear"?vo:xo).scaleTo(zl(b,C?.duration,C?.ease,()=>L(!0)),G)}):!1}async function V(G,C){return b?new Promise(L=>{h?.interpolate(C?.interpolate==="linear"?vo:xo).scaleBy(zl(b,C?.duration,C?.ease,()=>L(!0)),G)}):!1}function X(G){h?.scaleExtent(G)}function K(G){h?.translateExtent(G)}function J(G){let C=!vt(G)||G<0?0:G;h?.clickDistance(C)}return{update:_,destroy:v,setViewport:N,setViewportConstrained:S,getViewport:M,scaleTo:A,scaleBy:V,setScaleExtent:X,setTranslateExtent:K,syncViewport:O,setClickDistance:J}}var En;(function(e){e.Line="line",e.Handle="handle"})(En||(En={}));function O0({width:e,prevWidth:n,height:t,prevHeight:o,affectsX:r,affectsY:i}){let s=e-n,l=t-o,u=[s>0?1:s<0?-1:0,l>0?1:l<0?-1:0];return s&&r&&(u[0]=u[0]*-1),l&&i&&(u[1]=u[1]*-1),u}function ef(e){let n=e.includes("right")||e.includes("left"),t=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:n,isVertical:t,affectsX:o,affectsY:r}}function xn(e,n){return Math.max(0,n-e)}function kn(e,n){return Math.max(0,e-n)}function Ts(e,n,t){return Math.max(0,n-e,e-t)}function tf(e,n){return e?!n:n}function I0(e,n,t,o,r,i,s,l){let{affectsX:u,affectsY:d}=n,{isHorizontal:f,isVertical:m}=n,p=f&&m,{xSnapped:h,ySnapped:b}=t,{minWidth:g,maxWidth:w,minHeight:y,maxHeight:_}=o,{x:v,y:S,width:N,height:O,aspectRatio:M}=e,A=Math.floor(f?h-e.pointerX:0),V=Math.floor(m?b-e.pointerY:0),X=N+(u?-A:A),K=O+(d?-V:V),J=-i[0]*N,G=-i[1]*O,C=Ts(X,g,w),L=Ts(K,y,_);if(s){let q=0,U=0;u&&A<0?q=xn(v+A+J,s[0][0]):!u&&A>0&&(q=kn(v+X+J,s[1][0])),d&&V<0?U=xn(S+V+G,s[0][1]):!d&&V>0&&(U=kn(S+K+G,s[1][1])),C=Math.max(C,q),L=Math.max(L,U)}if(l){let q=0,U=0;u&&A>0?q=kn(v+A,l[0][0]):!u&&A<0&&(q=xn(v+X,l[1][0])),d&&V>0?U=kn(S+V,l[0][1]):!d&&V<0&&(U=xn(S+K,l[1][1])),C=Math.max(C,q),L=Math.max(L,U)}if(r){if(f){let q=Ts(X/M,y,_)*M;if(C=Math.max(C,q),s){let U=0;!u&&!d||u&&!d&&p?U=kn(S+G+X/M,s[1][1])*M:U=xn(S+G+(u?A:-A)/M,s[0][1])*M,C=Math.max(C,U)}if(l){let U=0;!u&&!d||u&&!d&&p?U=xn(S+X/M,l[1][1])*M:U=kn(S+(u?A:-A)/M,l[0][1])*M,C=Math.max(C,U)}}if(m){let q=Ts(K*M,g,w)/M;if(L=Math.max(L,q),s){let U=0;!u&&!d||d&&!u&&p?U=kn(v+K*M+J,s[1][0])/M:U=xn(v+(d?V:-V)*M+J,s[0][0])/M,L=Math.max(L,U)}if(l){let U=0;!u&&!d||d&&!u&&p?U=xn(v+K*M,l[1][0])/M:U=kn(v+(d?V:-V)*M,l[0][0])/M,L=Math.max(L,U)}}}V=V+(V<0?L:-L),A=A+(A<0?C:-C),r&&(p?X>K*M?V=(tf(u,d)?-A:A)/M:A=(tf(u,d)?-V:V)*M:f?(V=A/M,d=u):(A=V*M,u=d));let $=u?v+A:v,z=d?S+V:S;return{width:N+(u?-A:A),height:O+(d?-V:V),x:i[0]*A*(u?-1:1)+$,y:i[1]*V*(d?-1:1)+z}}var Af={width:0,height:0,x:0,y:0},A0={...Af,pointerX:0,pointerY:0,aspectRatio:1};function M0(e,n,t){let o=n.position.x+e.position.x,r=n.position.y+e.position.y,i=e.measured.width??0,s=e.measured.height??0,l=t[0]*i,u=t[1]*s;return[[o-l,r-u],[o+i-l,r+s-u]]}function Mf({domNode:e,nodeId:n,getStoreItems:t,onChange:o,onEnd:r}){let i=nt(e),s={controlDirection:ef("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function l({controlPosition:d,boundaries:f,keepAspectRatio:m,resizeDirection:p,onResizeStart:h,onResize:b,onResizeEnd:g,shouldResize:w}){let y={...Af},_={...A0};s={boundaries:f,resizeDirection:p,keepAspectRatio:m,controlDirection:ef(d)};let v,S=null,N=[],O,M,A,V=ul().on("start",X=>{let{nodeLookup:K,transform:J,snapGrid:G,snapToGrid:C,nodeOrigin:L,paneDomNode:$}=t();if(v=K.get(n),!v)return;S=$?.getBoundingClientRect()??null;let{xSnapped:z,ySnapped:q}=Rr(X.sourceEvent,{transform:J,snapGrid:G,snapToGrid:C,containerBounds:S});y={width:v.measured.width??0,height:v.measured.height??0,x:v.position.x??0,y:v.position.y??0},_={...y,pointerX:z,pointerY:q,aspectRatio:y.width/y.height},O=void 0,M=Gn(v.extent)?v.extent:void 0,v.parentId&&(v.extent==="parent"||v.expandParent)&&(O=K.get(v.parentId)),O&&v.extent==="parent"&&(M=[[0,0],[O.measured.width,O.measured.height]]),N=[],A=void 0;for(let[U,ee]of K)if(ee.parentId===n&&(N.push({id:U,position:{...ee.position},extent:ee.extent}),ee.extent==="parent"||ee.expandParent)){let Q=M0(ee,v,ee.origin??L);A?A=[[Math.min(Q[0][0],A[0][0]),Math.min(Q[0][1],A[0][1])],[Math.max(Q[1][0],A[1][0]),Math.max(Q[1][1],A[1][1])]]:A=Q}h?.(X,{...y})}).on("drag",X=>{let{transform:K,snapGrid:J,snapToGrid:G,nodeOrigin:C}=t(),L=Rr(X.sourceEvent,{transform:K,snapGrid:J,snapToGrid:G,containerBounds:S}),$=[];if(!v)return;let{x:z,y:q,width:U,height:ee}=y,Q={},se=v.origin??C,{width:be,height:le,x:we,y:xe}=I0(_,s.controlDirection,L,s.boundaries,s.keepAspectRatio,se,M,A),me=be!==U,W=le!==ee,ie=we!==z&&me,ge=xe!==q&&W;if(!ie&&!ge&&!me&&!W)return;let ye={prevValues:{...y},startX:_.x,startY:_.y,childNodes:N.map(Se=>({...Se,position:{...Se.position}}))};if((ie||ge||se[0]===1||se[1]===1)&&(Q.x=ie?we:y.x,Q.y=ge?xe:y.y,y.x=Q.x,y.y=Q.y,N.length>0)){let Se=we-z,Ee=xe-q;for(let Re of N)Re.position={x:Re.position.x-Se+se[0]*(be-U),y:Re.position.y-Ee+se[1]*(le-ee)},$.push(Re)}if((me||W)&&(Q.width=me&&(!s.resizeDirection||s.resizeDirection==="horizontal")?be:y.width,Q.height=W&&(!s.resizeDirection||s.resizeDirection==="vertical")?le:y.height,y.width=Q.width,y.height=Q.height),O&&v.expandParent){let Se=se[0]*(Q.width??0);Q.x&&Q.x<Se&&(y.x=Se,_.x=_.x-(Q.x-Se));let Ee=se[1]*(Q.height??0);Q.y&&Q.y<Ee&&(y.y=Ee,_.y=_.y-(Q.y-Ee))}let ce=O0({width:y.width,prevWidth:U,height:y.height,prevHeight:ee,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),de={...y,direction:ce};if(w?.(X,de)===!1){y=ye.prevValues,_.x=ye.startX,_.y=ye.startY,N.forEach((Se,Ee)=>{Se.position=ye.childNodes[Ee].position});return}b?.(X,de),o(Q,$)}).on("end",X=>{g?.(X,{...y}),r?.({...y})});i.call(V)}function u(){i.on(".drag",null)}return{update:l,destroy:u}}var qf=Sa(require("react"),1),Uf=Sa(zf(),1);var Ff={},Bf=e=>{let n,t=new Set,o=(f,m)=>{let p=typeof f=="function"?f(n):f;if(!Object.is(p,n)){let h=n;n=m??(typeof p!="object"||p===null)?p:Object.assign({},n,p),t.forEach(b=>b(n,h))}},r=()=>n,u={setState:o,getState:r,getInitialState:()=>d,subscribe:f=>(t.add(f),()=>t.delete(f)),destroy:()=>{(Ff.env?Ff.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),t.clear()}},d=n=e(o,r,u);return u},jf=e=>e?Bf(e):Bf;var{useDebugValue:J0}=qf.default,{useSyncExternalStoreWithSelector:X0}=Uf.default,Z0=e=>e;function fc(e,n=Z0,t){let o=X0(e.subscribe,e.getState,e.getServerState||e.getInitialState,n,t);return J0(o),o}var Kf=(e,n)=>{let t=jf(e),o=(r,i=n)=>fc(t,r,i);return Object.assign(o,t),o},Yf=(e,n)=>e?Kf(e,n):Kf;function Ve(e,n){if(Object.is(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;if(e instanceof Map&&n instanceof Map){if(e.size!==n.size)return!1;for(let[o,r]of e)if(!Object.is(r,n.get(o)))return!1;return!0}if(e instanceof Set&&n instanceof Set){if(e.size!==n.size)return!1;for(let o of e)if(!n.has(o))return!1;return!0}let t=Object.keys(e);if(t.length!==Object.keys(n).length)return!1;for(let o of t)if(!Object.prototype.hasOwnProperty.call(n,o)||!Object.is(e[o],n[o]))return!1;return!0}var Q0=require("react-dom"),Ys=(0,B.createContext)(null),ev=Ys.Provider,vp=ht.error001("react");function Ae(e,n){let t=(0,B.useContext)(Ys);if(t===null)throw new Error(vp);return fc(t,e,n)}function Le(){let e=(0,B.useContext)(Ys);if(e===null)throw new Error(vp);return(0,B.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Gf={display:"none"},tv={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},xp="react-flow__node-desc",kp="react-flow__edge-desc",nv="react-flow__aria-live",ov=e=>e.ariaLiveMessage,rv=e=>e.ariaLabelConfig;function iv({rfId:e}){let n=Ae(ov);return(0,j.jsx)("div",{id:`${nv}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:tv,children:n})}function sv({rfId:e,disableKeyboardA11y:n}){let t=Ae(rv);return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("div",{id:`${xp}-${e}`,style:Gf,children:n?t["node.a11yDescription.default"]:t["node.a11yDescription.keyboardDisabled"]}),(0,j.jsx)("div",{id:`${kp}-${e}`,style:Gf,children:t["edge.a11yDescription.default"]}),!n&&(0,j.jsx)(iv,{rfId:e})]})}var Gs=(0,B.forwardRef)(({position:e="top-left",children:n,className:t,style:o,...r},i)=>{let s=`${e}`.split("-");return(0,j.jsx)("div",{className:je(["react-flow__panel",t,...s]),style:o,ref:i,...r,children:n})});Gs.displayName="Panel";var Wf="https://reactflow.dev?utm_source=attribution";function av({proOptions:e,position:n="bottom-right"}){return(0,B.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,j.jsx)(Gs,{position:n,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Wf}`,children:(0,j.jsx)("a",{href:Wf,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var lv=e=>{let n=[],t=[];for(let[,o]of e.nodeLookup)o.selected&&n.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&t.push(o);return{selectedNodes:n,selectedEdges:t}},Ks=e=>e.id;function cv(e,n){return Ve(e.selectedNodes.map(Ks),n.selectedNodes.map(Ks))&&Ve(e.selectedEdges.map(Ks),n.selectedEdges.map(Ks))}function uv({onSelectionChange:e}){let n=Le(),{selectedNodes:t,selectedEdges:o}=Ae(lv,cv);return(0,B.useEffect)(()=>{let r={nodes:t,edges:o};e?.(r),n.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[t,o,e]),null}var dv=e=>!!e.onSelectionChangeHandlers;function fv({onSelectionChange:e}){let n=Ae(dv);return e||n?(0,j.jsx)(uv,{onSelectionChange:e}):null}var Sp=[0,0],pv={x:0,y:0,zoom:1},mv=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Jf=[...mv,"rfId"],hv=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Xf={translateExtent:Co,nodeOrigin:Sp,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function gv(e){let{setNodes:n,setEdges:t,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:s,reset:l,setDefaultNodesAndEdges:u}=Ae(hv,Ve),d=Le();(0,B.useEffect)(()=>(u(e.defaultNodes,e.defaultEdges),()=>{f.current=Xf,l()}),[]);let f=(0,B.useRef)(Xf);return(0,B.useEffect)(()=>{for(let m of Jf){let p=e[m],h=f.current[m];p!==h&&(typeof e[m]>"u"||(m==="nodes"?n(p):m==="edges"?t(p):m==="minZoom"?o(p):m==="maxZoom"?r(p):m==="translateExtent"?i(p):m==="nodeExtent"?s(p):m==="ariaLabelConfig"?d.setState({ariaLabelConfig:uf(p)}):m==="fitView"?d.setState({fitViewQueued:p}):m==="fitViewOptions"?d.setState({fitViewOptions:p}):d.setState({[m]:p})))}f.current=e},Jf.map(m=>e[m])),null}function Zf(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function wv(e){let[n,t]=(0,B.useState)(e==="system"?null:e);return(0,B.useEffect)(()=>{if(e!=="system"){t(e);return}let o=Zf(),r=()=>t(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),n!==null?n:Zf()?.matches?"dark":"light"}var Qf=typeof document<"u"?document:null;function Br(e=null,n={target:Qf,actInsideInputWithModifier:!0}){let[t,o]=(0,B.useState)(!1),r=(0,B.useRef)(!1),i=(0,B.useRef)(new Set([])),[s,l]=(0,B.useMemo)(()=>{if(e!==null){let d=(Array.isArray(e)?e:[e]).filter(m=>typeof m=="string").map(m=>m.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),f=d.reduce((m,p)=>m.concat(...p),[]);return[d,f]}return[[],[]]},[e]);return(0,B.useEffect)(()=>{let u=n?.target??Qf,d=n?.actInsideInputWithModifier??!0;if(e!==null){let f=h=>{if(r.current=h.ctrlKey||h.metaKey||h.shiftKey||h.altKey,(!r.current||r.current&&!d)&&oc(h))return!1;let g=tp(h.code,l);if(i.current.add(h[g]),ep(s,i.current,!1)){let w=h.composedPath?.()?.[0]||h.target,y=w?.nodeName==="BUTTON"||w?.nodeName==="A";n.preventDefault!==!1&&(r.current||!y)&&h.preventDefault(),o(!0)}},m=h=>{let b=tp(h.code,l);ep(s,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(h[b]),h.key==="Meta"&&i.current.clear(),r.current=!1},p=()=>{i.current.clear(),o(!1)};return u?.addEventListener("keydown",f),u?.addEventListener("keyup",m),window.addEventListener("blur",p),window.addEventListener("contextmenu",p),()=>{u?.removeEventListener("keydown",f),u?.removeEventListener("keyup",m),window.removeEventListener("blur",p),window.removeEventListener("contextmenu",p)}}},[e,o]),t}function ep(e,n,t){return e.filter(o=>t||o.length===n.size).some(o=>o.every(r=>n.has(r)))}function tp(e,n){return n.includes(e)?"code":"key"}var bv=()=>{let e=Le();return(0,B.useMemo)(()=>({zoomIn:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1.2,n):!1},zoomOut:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1/1.2,n):!1},zoomTo:async(n,t)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(n,t):!1},getZoom:()=>e.getState().transform[2],setViewport:async(n,t)=>{let{transform:[o,r,i],panZoom:s}=e.getState();return s?(await s.setViewport({x:n.x??o,y:n.y??r,zoom:n.zoom??i},t),!0):!1},getViewport:()=>{let[n,t,o]=e.getState().transform;return{x:n,y:t,zoom:o}},setCenter:async(n,t,o)=>e.getState().setCenter(n,t,o),fitBounds:async(n,t)=>{let{width:o,height:r,minZoom:i,maxZoom:s,panZoom:l}=e.getState(),u=Vr(n,o,r,i,s,t?.padding??.1);return l?(await l.setViewport(u,{duration:t?.duration,ease:t?.ease,interpolate:t?.interpolate}),!0):!1},screenToFlowPosition:(n,t={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:s}=e.getState();if(!s)return n;let{x:l,y:u}=s.getBoundingClientRect(),d={x:n.x-l,y:n.y-u},f=t.snapGrid??r,m=t.snapToGrid??i;return Ao(d,o,m,f)},flowToScreenPosition:n=>{let{transform:t,domNode:o}=e.getState();if(!o)return n;let{x:r,y:i}=o.getBoundingClientRect(),s=Yn(n,t);return{x:s.x+r,y:s.y+i}}}),[])};function Np(e,n){let t=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let s=o.get(i.id);s?s.push(i):o.set(i.id,[i])}for(let i of n){let s=o.get(i.id);if(!s){t.push(i);continue}if(s[0].type==="remove")continue;if(s[0].type==="replace"){t.push({...s[0].item});continue}let l={...i};for(let u of s)yv(u,l);t.push(l)}return r.length&&r.forEach(i=>{i.index!==void 0?t.splice(i.index,0,{...i.item}):t.push({...i.item})}),t}function yv(e,n){switch(e.type){case"select":{n.selected=e.selected;break}case"position":{typeof e.position<"u"&&(n.position=e.position),typeof e.dragging<"u"&&(n.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(n.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(n.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(n.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(n.resizing=e.resizing);break}}}function _p(e,n){return Np(e,n)}function Ep(e,n){return Np(e,n)}function Wn(e,n){return{id:e,type:"select",selected:n}}function Po(e,n=new Set){let t=[];for(let[o,r]of e){let i=n.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&t.push(Wn(r.id,i))}return t}function np({items:e=[],lookup:n}){let t=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let s=n.get(i.id),l=s?.internals?.userNode??s;l!==void 0&&l!==i&&t.push({id:i.id,item:i,type:"replace"}),l===void 0&&t.push({item:i,type:"add",index:r})}for(let[r]of n)o.get(r)===void 0&&t.push({id:r,type:"remove"});return t}function op(e){return{id:e.id,type:"remove"}}var vv=Xl("React Flow","https://reactflow.dev/");function gc(e,n,t={}){return pf(e,n,{...t,onError:t.onError??vv})}var rp=e=>nf(e),xv=e=>ql(e);function Cp(e){return(0,B.forwardRef)(e)}var Tp=typeof window<"u"?B.useLayoutEffect:B.useEffect;function ip(e){let[n,t]=(0,B.useState)(BigInt(0)),[o]=(0,B.useState)(()=>kv(()=>t(r=>r+BigInt(1))));return Tp(()=>{let r=o.get();r.length&&(e(r),o.reset())},[n]),o}function kv(e){let n=[];return{get:()=>n,reset:()=>{n=[]},push:t=>{n.push(t),e()}}}var Op=(0,B.createContext)(null);function Sv({children:e}){let n=Le(),t=(0,B.useCallback)(l=>{let{nodes:u=[],setNodes:d,hasDefaultNodes:f,onNodesChange:m,nodeLookup:p,fitViewQueued:h,onNodesChangeMiddlewareMap:b}=n.getState(),g=u;for(let y of l)g=typeof y=="function"?y(g):y;let w=np({items:g,lookup:p});for(let y of b.values())w=y(w);f&&d(g),w.length>0?m?.(w):h&&window.requestAnimationFrame(()=>{let{fitViewQueued:y,nodes:_,setNodes:v}=n.getState();y&&v(_)})},[]),o=ip(t),r=(0,B.useCallback)(l=>{let{edges:u=[],setEdges:d,hasDefaultEdges:f,onEdgesChange:m,edgeLookup:p}=n.getState(),h=u;for(let b of l)h=typeof b=="function"?b(h):b;f?d(h):m&&m(np({items:h,lookup:p}))},[]),i=ip(r),s=(0,B.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,j.jsx)(Op.Provider,{value:s,children:e})}function Nv(){let e=(0,B.useContext)(Op);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var _v=e=>!!e.panZoom;function Fr(){let e=bv(),n=Le(),t=Nv(),o=Ae(_v),r=(0,B.useMemo)(()=>{let i=m=>n.getState().nodeLookup.get(m),s=m=>{t.nodeQueue.push(m)},l=m=>{t.edgeQueue.push(m)},u=m=>{let{nodeLookup:p,nodeOrigin:h}=n.getState(),b=rp(m)?m:p.get(m.id),g=b.parentId?Ql(b.position,b.measured,b.parentId,p,h):b.position,w={...b,position:g,width:b.measured?.width??b.width,height:b.measured?.height??b.height};return Oo(w,b.parentId?void 0:h)},d=(m,p,h={replace:!1})=>{s(b=>b.map(g=>{if(g.id===m){let w=typeof p=="function"?p(g):p;return h.replace&&rp(w)?w:{...g,...w}}return g}))},f=(m,p,h={replace:!1})=>{l(b=>b.map(g=>{if(g.id===m){let w=typeof p=="function"?p(g):p;return h.replace&&xv(w)?w:{...g,...w}}return g}))};return{getNodes:()=>n.getState().nodes.map(m=>({...m})),getNode:m=>i(m)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:m=[]}=n.getState();return m.map(p=>({...p}))},getEdge:m=>n.getState().edgeLookup.get(m),setNodes:s,setEdges:l,addNodes:m=>{let p=Array.isArray(m)?m:[m];t.nodeQueue.push(h=>[...h,...p])},addEdges:m=>{let p=Array.isArray(m)?m:[m];t.edgeQueue.push(h=>[...h,...p])},toObject:()=>{let{nodes:m=[],edges:p=[],transform:h}=n.getState(),[b,g,w]=h;return{nodes:m.map(y=>({...y})),edges:p.map(y=>({...y})),viewport:{x:b,y:g,zoom:w}}},deleteElements:async({nodes:m=[],edges:p=[]})=>{let{nodes:h,edges:b,onNodesDelete:g,onEdgesDelete:w,triggerNodeChanges:y,triggerEdgeChanges:_,onDelete:v,onBeforeDelete:S}=n.getState(),{nodes:N,edges:O}=await sf({nodesToRemove:m,edgesToRemove:p,nodes:h,edges:b,onBeforeDelete:S}),M=O.length>0,A=N.length>0;if(M){let V=O.map(op);w?.(O),_(V)}if(A){let V=N.map(op);g?.(N),y(V)}return(A||M)&&v?.({nodes:N,edges:O}),{deletedNodes:N,deletedEdges:O}},getIntersectingNodes:(m,p=!0,h)=>{let b=Jl(m),g=b?m:u(m),w=h!==void 0;if(!g)return[];let{nodeOrigin:y}=n.getState();return(h||n.getState().nodes).filter(_=>{let v=n.getState().nodeLookup.get(_.id);if(v&&!b&&(_.id===m.id||!v.internals.positionAbsolute))return!1;let S=Oo(w?_:v,y),N=Hr(S,g);return p&&N>0||N>=S.width*S.height||N>=g.width*g.height})},isNodeIntersecting:(m,p,h=!0)=>{let g=Jl(m)?m:u(m);if(!g)return!1;let w=Hr(g,p);return h&&w>0||w>=p.width*p.height||w>=g.width*g.height},updateNode:d,updateNodeData:(m,p,h={replace:!1})=>{d(m,b=>{let g=typeof p=="function"?p(b):p;return h.replace?{...b,data:g}:{...b,data:{...b.data,...g}}},h)},updateEdge:f,updateEdgeData:(m,p,h={replace:!1})=>{f(m,b=>{let g=typeof p=="function"?p(b):p;return h.replace?{...b,data:g}:{...b,data:{...b.data,...g}}},h)},getNodesBounds:m=>{let{nodeLookup:p,nodeOrigin:h}=n.getState();return Yl(m,{nodeLookup:p,nodeOrigin:h})},getHandleConnections:({type:m,id:p,nodeId:h})=>Array.from(n.getState().connectionLookup.get(`${h}-${m}${p?`-${p}`:""}`)?.values()??[]),getNodeConnections:({type:m,handleId:p,nodeId:h})=>Array.from(n.getState().connectionLookup.get(`${h}${m?p?`-${m}-${p}`:`-${m}`:""}`)?.values()??[]),fitView:async m=>{let p=n.getState().fitViewResolver??cf();return n.setState({fitViewQueued:!0,fitViewOptions:m,fitViewResolver:p}),t.nodeQueue.push(h=>[...h]),p.promise}}},[]);return(0,B.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var sp=e=>e.selected,Ev=typeof window<"u"?window:void 0;function Cv({deleteKeyCode:e,multiSelectionKeyCode:n}){let t=Le(),{deleteElements:o}=Fr(),r=Br(e,{actInsideInputWithModifier:!1}),i=Br(n,{target:Ev});(0,B.useEffect)(()=>{if(r){let{edges:s,nodes:l}=t.getState();o({nodes:l.filter(sp),edges:s.filter(sp)}),t.setState({nodesSelectionActive:!1})}},[r]),(0,B.useEffect)(()=>{t.setState({multiSelectionActive:i})},[i])}function Tv(e){let n=Le();(0,B.useEffect)(()=>{let t=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=Ps(e.current);(o.height===0||o.width===0)&&n.getState().onError?.("004",ht.error004()),n.setState({width:o.width||500,height:o.height||500})};if(e.current){t(),window.addEventListener("resize",t);let o=new ResizeObserver(()=>t());return o.observe(e.current),()=>{window.removeEventListener("resize",t),o.disconnect()}}},[])}var Ws={position:"absolute",width:"100%",height:"100%",top:0,left:0},Ov=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function Iv({onPaneContextMenu:e,zoomOnScroll:n=!0,zoomOnPinch:t=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:s=un.Free,zoomOnDoubleClick:l=!0,panOnDrag:u=!0,defaultViewport:d,translateExtent:f,minZoom:m,maxZoom:p,zoomActivationKeyCode:h,preventScrolling:b=!0,children:g,noWheelClassName:w,noPanClassName:y,onViewportChange:_,isControlledViewport:v,paneClickDistance:S,selectionOnDrag:N}){let O=Le(),M=(0,B.useRef)(null),{userSelectionActive:A,lib:V,connectionInProgress:X}=Ae(Ov,Ve),K=Br(h),J=(0,B.useRef)();Tv(M);let G=(0,B.useCallback)(C=>{_?.({x:C[0],y:C[1],zoom:C[2]}),v||O.setState({transform:C})},[_,v]);return(0,B.useEffect)(()=>{if(M.current){J.current=If({domNode:M.current,minZoom:m,maxZoom:p,translateExtent:f,viewport:d,onDraggingChange:z=>O.setState(q=>q.paneDragging===z?q:{paneDragging:z}),onPanZoomStart:(z,q)=>{let{onViewportChangeStart:U,onMoveStart:ee}=O.getState();ee?.(z,q),U?.(q)},onPanZoom:(z,q)=>{let{onViewportChange:U,onMove:ee}=O.getState();ee?.(z,q),U?.(q)},onPanZoomEnd:(z,q)=>{let{onViewportChangeEnd:U,onMoveEnd:ee}=O.getState();ee?.(z,q),U?.(q)}});let{x:C,y:L,zoom:$}=J.current.getViewport();return O.setState({panZoom:J.current,transform:[C,L,$],domNode:M.current.closest(".react-flow")}),()=>{J.current?.destroy()}}},[]),(0,B.useEffect)(()=>{J.current?.update({onPaneContextMenu:e,zoomOnScroll:n,zoomOnPinch:t,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:s,zoomOnDoubleClick:l,panOnDrag:u,zoomActivationKeyPressed:K,preventScrolling:b,noPanClassName:y,userSelectionActive:A,noWheelClassName:w,lib:V,onTransformChange:G,connectionInProgress:X,selectionOnDrag:N,paneClickDistance:S})},[e,n,t,o,r,i,s,l,u,K,b,y,A,w,V,G,X,N,S]),(0,j.jsx)("div",{className:"react-flow__renderer",ref:M,style:Ws,children:g})}var Av=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function Mv(){let{userSelectionActive:e,userSelectionRect:n}=Ae(Av,Ve);return e&&n?(0,j.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:n.width,height:n.height,transform:`translate(${n.x}px, ${n.y}px)`}}):null}var pc=(e,n)=>t=>{t.target===n.current&&e?.(t)},Dv=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function Pv({isSelecting:e,selectionKeyPressed:n,selectionMode:t=qn.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:s,onSelectionStart:l,onSelectionEnd:u,onPaneClick:d,onPaneContextMenu:f,onPaneScroll:m,onPaneMouseEnter:p,onPaneMouseMove:h,onPaneMouseLeave:b,children:g}){let w=(0,B.useRef)(0),y=Le(),{userSelectionActive:_,elementsSelectable:v,dragging:S,panBy:N,autoPanSpeed:O}=Ae(Dv,Ve),M=v&&(e||_),A=(0,B.useRef)(null),V=(0,B.useRef)(),X=(0,B.useRef)(new Set),K=(0,B.useRef)(new Set),J=(0,B.useRef)(!1),G=(0,B.useRef)(!1),C=(0,B.useRef)({x:0,y:0}),L=(0,B.useRef)(!1),$=W=>{if(G.current||J.current||y.getState().connection.inProgress){G.current=!1,J.current=!1;return}let{connectionClickStartHandle:ie,connection:ge,onClickConnectEnd:ye,resetSelectedElements:ce}=y.getState();if(ie){let de=structuredClone(ge);delete de.inProgress,de.toPosition=de.toHandle?de.toHandle.position:null,ye?.(W.nativeEvent,de),y.setState({connectionClickStartHandle:null})}d?.(W),ce(),y.setState({nodesSelectionActive:!1})},z=W=>{if(Array.isArray(o)&&o?.includes(2)){W.preventDefault();return}f?.(W)},q=m?W=>m(W):void 0,U=W=>{G.current&&(W.stopPropagation(),G.current=!1)},ee=W=>{if(W.pointerType==="touch"&&o!==!1&&!n)return;let{domNode:ie,transform:ge}=y.getState();if(V.current=ie?.getBoundingClientRect(),!V.current)return;let ye=W.target===A.current;if(!ye&&!!W.target.closest(".nokey")||!e||!(s&&ye||n)||W.button!==0||!W.isPrimary)return;W.target?.setPointerCapture?.(W.pointerId),G.current=!1;let{x:ke,y:Se}=xt(W.nativeEvent,V.current),Ee=Ao({x:ke,y:Se},ge);y.setState({userSelectionRect:{width:0,height:0,startX:Ee.x,startY:Ee.y,x:ke,y:Se}}),ye||(W.stopPropagation(),W.preventDefault())};function Q(W,ie){let{userSelectionRect:ge}=y.getState();if(!ge)return;let{transform:ye,nodeLookup:ce,edgeLookup:de,connectionLookup:ke,triggerNodeChanges:Se,triggerEdgeChanges:Ee,defaultEdgeOptions:Re}=y.getState(),ut={x:ge.startX,y:ge.startY},{x:dt,y:gt}=Yn(ut,ye),ot={startX:ut.x,startY:ut.y,x:W<dt?W:dt,y:ie<gt?ie:gt,width:Math.abs(W-dt),height:Math.abs(ie-gt)},St=X.current,wt=K.current;X.current=new Set(Is(ce,ot,ye,t===qn.Partial,!0).map(ze=>ze.id)),K.current=new Set;let Qt=Re?.selectable??!0;for(let ze of X.current){let ft=ke.get(ze);if(ft)for(let{edgeId:st}of ft.values()){let Nt=de.get(st);Nt&&(Nt.selectable??Qt)&&K.current.add(st)}}if(!ec(St,X.current)){let ze=Po(ce,X.current);Se(ze)}if(!ec(wt,K.current)){let ze=Po(de,K.current);Ee(ze)}y.setState({userSelectionRect:ot,userSelectionActive:!0,nodesSelectionActive:!1})}function se(){if(!r||!V.current)return;let[W,ie]=As(C.current,V.current,O);N({x:W,y:ie}).then(ge=>{if(!G.current||!ge){w.current=requestAnimationFrame(se);return}let{x:ye,y:ce}=C.current;Q(ye,ce),w.current=requestAnimationFrame(se)})}let be=()=>{cancelAnimationFrame(w.current),w.current=0,L.current=!1};(0,B.useEffect)(()=>()=>be(),[]);let le=W=>{let{userSelectionRect:ie,transform:ge,resetSelectedElements:ye}=y.getState();if(!V.current||!ie)return;let{x:ce,y:de}=xt(W.nativeEvent,V.current);C.current={x:ce,y:de};let ke=Yn({x:ie.startX,y:ie.startY},ge);if(!G.current){let Se=n?0:i;if(Math.hypot(ce-ke.x,de-ke.y)<=Se)return;ye(),l?.(W)}G.current=!0,L.current||(se(),L.current=!0),Q(ce,de)},we=W=>{if(!M){W.target===A.current&&y.getState().connection.inProgress&&(J.current=!0);return}W.button===0&&(W.target?.releasePointerCapture?.(W.pointerId),!_&&W.target===A.current&&y.getState().userSelectionRect&&$?.(W),y.setState({userSelectionActive:!1,userSelectionRect:null}),G.current&&(u?.(W),y.setState({nodesSelectionActive:X.current.size>0})),be())},xe=W=>{W.target?.releasePointerCapture?.(W.pointerId),be()},me=o===!0||Array.isArray(o)&&o.includes(0);return(0,j.jsxs)("div",{className:je(["react-flow__pane",{draggable:me,dragging:S,selection:e}]),onClick:M?void 0:pc($,A),onContextMenu:pc(z,A),onWheel:pc(q,A),onPointerEnter:M?void 0:p,onPointerMove:M?le:h,onPointerUp:we,onPointerCancel:M?xe:void 0,onPointerDownCapture:M?ee:void 0,onClickCapture:M?U:void 0,onPointerLeave:b,ref:A,style:Ws,children:[g,(0,j.jsx)(Mv,{})]})}function hc({id:e,store:n,unselect:t=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:s,nodeLookup:l,onError:u}=n.getState(),d=l.get(e);if(!d){u?.("012",ht.error012(e));return}n.setState({nodesSelectionActive:!1}),d.selected?(t||d.selected&&s)&&(i({nodes:[d],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function Ip({nodeRef:e,disabled:n=!1,noDragClassName:t,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:s}){let l=Le(),[u,d]=(0,B.useState)(!1),f=(0,B.useRef)();return(0,B.useEffect)(()=>{if(!n)return f.current=kf({getStoreItems:()=>l.getState(),onNodeMouseDown:m=>{hc({id:m,store:l,nodeRef:e})},onDragStart:()=>{d(!0)},onDragStop:()=>{d(!1)}}),()=>{f.current?.destroy(),f.current=void 0}},[n,l,e]),(0,B.useEffect)(()=>{n||!e.current||!f.current||f.current.update({noDragClassName:t,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:s})},[t,o,n,i,e,r,s]),u}var Lv=e=>n=>n.selected&&(n.draggable||e&&typeof n.draggable>"u");function Ap(){let e=Le();return(0,B.useCallback)(t=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:s,onError:l,updateNodePositions:u,nodeLookup:d,nodeOrigin:f}=e.getState(),m=new Map,p=Lv(s),h=r?i[0]:5,b=r?i[1]:5,g=t.direction.x*h*t.factor,w=t.direction.y*b*t.factor;for(let[,y]of d){if(!p(y))continue;let _={x:y.internals.positionAbsolute.x+g,y:y.internals.positionAbsolute.y+w};r&&(_=Io(_,i));let{position:v,positionAbsolute:S}=Gl({nodeId:y.id,nextPosition:_,nodeLookup:d,nodeExtent:o,nodeOrigin:f,onError:l});y.position=v,y.internals.positionAbsolute=S,m.set(y.id,y)}u(m)},[])}var wc=(0,B.createContext)(null),Rv=wc.Provider;wc.Consumer;var Mp=()=>(0,B.useContext)(wc),$v=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),Dp=(0,B.createContext)(null);function Hv({children:e}){let n=Ae($v,Ve);return(0,j.jsx)(Dp.Provider,{value:n,children:e})}function Vv(){let e=(0,B.useContext)(Dp);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var zv={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},Bv=(e,n,t)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:s}=o,{fromHandle:l,toHandle:u,isValid:d}=s;if(!l&&!r)return zv;let f=u?.nodeId===e&&u?.id===n&&u?.type===t;return{connectingFrom:l?.nodeId===e&&l?.id===n&&l?.type===t,connectingTo:f,clickConnecting:r?.nodeId===e&&r?.id===n&&r?.type===t,isPossibleEndHandle:i===Nn.Strict?l?.type!==t:e!==l?.nodeId||n!==l?.id,connectionInProcess:!!l,clickConnectionInProcess:!!r,valid:f&&d}};function Fv({type:e="source",position:n=fe.Top,isValidConnection:t,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:s,onConnect:l,children:u,className:d,onMouseDown:f,onTouchStart:m,...p},h){let b=s||null,g=e==="target",w=Le(),y=Mp(),{connectOnClick:_,noPanClassName:v,rfId:S}=Vv(),{connectingFrom:N,connectingTo:O,clickConnecting:M,isPossibleEndHandle:A,connectionInProcess:V,clickConnectionInProcess:X,valid:K}=Ae(Bv(y,b,e),Ve);y||w.getState().onError?.("010",ht.error010());let J=L=>{let{defaultEdgeOptions:$,onConnect:z,hasDefaultEdges:q}=w.getState(),U={...$,...L};if(q){let{edges:ee,setEdges:Q,onError:se}=w.getState();Q(gc(U,ee,{onError:se}))}z?.(U),l?.(U)},G=L=>{if(!y)return;let $=rc(L.nativeEvent);if(r&&($&&L.button===0||!$)){let z=w.getState();Bs.onPointerDown(L.nativeEvent,{handleDomNode:L.currentTarget,autoPanOnConnect:z.autoPanOnConnect,connectionMode:z.connectionMode,connectionRadius:z.connectionRadius,domNode:z.domNode,nodeLookup:z.nodeLookup,lib:z.lib,isTarget:g,handleId:b,nodeId:y,flowId:z.rfId,panBy:z.panBy,cancelConnection:z.cancelConnection,onConnectStart:z.onConnectStart,onConnectEnd:(...q)=>w.getState().onConnectEnd?.(...q),updateConnection:z.updateConnection,onConnect:J,isValidConnection:t||((...q)=>w.getState().isValidConnection?.(...q)??!0),getTransform:()=>w.getState().transform,getFromHandle:()=>w.getState().connection.fromHandle,autoPanSpeed:z.autoPanSpeed,dragThreshold:z.connectionDragThreshold})}$?f?.(L):m?.(L)},C=L=>{let{onClickConnectStart:$,onClickConnectEnd:z,connectionClickStartHandle:q,connectionMode:U,isValidConnection:ee,lib:Q,rfId:se,nodeLookup:be,connection:le}=w.getState();if(!y||!q&&!r)return;if(!q){$?.(L.nativeEvent,{nodeId:y,handleId:b,handleType:e}),w.setState({connectionClickStartHandle:{nodeId:y,type:e,id:b}});return}let we=nc(L.target),xe=t||ee,{connection:me,isValid:W}=Bs.isValid(L.nativeEvent,{handle:{nodeId:y,id:b,type:e},connectionMode:U,fromNodeId:q.nodeId,fromHandleId:q.id||null,fromType:q.type,isValidConnection:xe,flowId:se,doc:we,lib:Q,nodeLookup:be});W&&me&&J(me);let ie=structuredClone(le);delete ie.inProgress,ie.toPosition=ie.toHandle?ie.toHandle.position:null,z?.(L,ie),w.setState({connectionClickStartHandle:null})};return(0,j.jsx)("div",{"data-handleid":b,"data-nodeid":y,"data-handlepos":n,"data-id":`${S}-${y}-${b}-${e}`,className:je(["react-flow__handle",`react-flow__handle-${n}`,"nodrag",v,d,{source:!g,target:g,connectable:o,connectablestart:r,connectableend:i,clickconnecting:M,connectingfrom:N,connectingto:O,valid:K,connectionindicator:o&&(!V||A)&&(V||X?i:r)}]),onMouseDown:G,onTouchStart:G,onClick:_?C:void 0,ref:h,...p,children:u})}var Vt=(0,B.memo)(Cp(Fv));function jv({data:e,isConnectable:n,sourcePosition:t=fe.Bottom}){return(0,j.jsxs)(j.Fragment,{children:[e?.label,(0,j.jsx)(Vt,{type:"source",position:t,isConnectable:n})]})}function Kv({data:e,isConnectable:n,targetPosition:t=fe.Top,sourcePosition:o=fe.Bottom}){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vt,{type:"target",position:t,isConnectable:n}),e?.label,(0,j.jsx)(Vt,{type:"source",position:o,isConnectable:n})]})}function qv(){return null}function Uv({data:e,isConnectable:n,targetPosition:t=fe.Top}){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vt,{type:"target",position:t,isConnectable:n}),e?.label]})}var Us={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},ap={input:jv,default:Kv,output:Uv,group:qv};function Yv(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var Gv=e=>{let{width:n,height:t,x:o,y:r}=To(e.nodeLookup,{filter:i=>!!i.selected});return{width:vt(n)?n:null,height:vt(t)?t:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function Wv({onSelectionContextMenu:e,noPanClassName:n,disableKeyboardA11y:t}){let o=Le(),{width:r,height:i,transformString:s,userSelectionActive:l}=Ae(Gv,Ve),u=Ap(),d=(0,B.useRef)(null);(0,B.useEffect)(()=>{t||d.current?.focus({preventScroll:!0})},[t]);let f=!l&&r!==null&&i!==null;if(Ip({nodeRef:d,disabled:!f}),!f)return null;let m=e?h=>{let b=o.getState().nodes.filter(g=>g.selected);e(h,b)}:void 0,p=h=>{Object.prototype.hasOwnProperty.call(Us,h.key)&&(h.preventDefault(),u({direction:Us[h.key],factor:h.shiftKey?4:1}))};return(0,j.jsx)("div",{className:je(["react-flow__nodesselection","react-flow__container",n]),style:{transform:s},children:(0,j.jsx)("div",{ref:d,className:"react-flow__nodesselection-rect",onContextMenu:m,tabIndex:t?void 0:-1,onKeyDown:t?void 0:p,style:{width:r,height:i}})})}var lp=typeof window<"u"?window:void 0,Jv=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Pp({children:e,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,paneClickDistance:l,deleteKeyCode:u,selectionKeyCode:d,selectionOnDrag:f,selectionMode:m,onSelectionStart:p,onSelectionEnd:h,multiSelectionKeyCode:b,panActivationKeyCode:g,zoomActivationKeyCode:w,elementsSelectable:y,zoomOnScroll:_,zoomOnPinch:v,panOnScroll:S,panOnScrollSpeed:N,panOnScrollMode:O,zoomOnDoubleClick:M,panOnDrag:A,autoPanOnSelection:V,defaultViewport:X,translateExtent:K,minZoom:J,maxZoom:G,preventScrolling:C,onSelectionContextMenu:L,noWheelClassName:$,noPanClassName:z,disableKeyboardA11y:q,onViewportChange:U,isControlledViewport:ee}){let{nodesSelectionActive:Q,userSelectionActive:se}=Ae(Jv,Ve),be=Br(d,{target:lp}),le=Br(g,{target:lp}),we=le||A,xe=le||S,me=f&&we!==!0,W=be||se||me;return Cv({deleteKeyCode:u,multiSelectionKeyCode:b}),(0,j.jsx)(Iv,{onPaneContextMenu:i,elementsSelectable:y,zoomOnScroll:_,zoomOnPinch:v,panOnScroll:xe,panActivationKeyPressed:le,panOnScrollSpeed:N,panOnScrollMode:O,zoomOnDoubleClick:M,panOnDrag:!be&&we,defaultViewport:X,translateExtent:K,minZoom:J,maxZoom:G,zoomActivationKeyCode:w,preventScrolling:C,noWheelClassName:$,noPanClassName:z,onViewportChange:U,isControlledViewport:ee,paneClickDistance:l,selectionOnDrag:me,children:(0,j.jsxs)(Pv,{onSelectionStart:p,onSelectionEnd:h,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,panOnDrag:we,autoPanOnSelection:V,isSelecting:!!W,selectionMode:m,selectionKeyPressed:be,paneClickDistance:l,selectionOnDrag:me,children:[e,Q&&(0,j.jsx)(Wv,{onSelectionContextMenu:L,noPanClassName:z,disableKeyboardA11y:q})]})})}Pp.displayName="FlowRenderer";var Xv=(0,B.memo)(Pp),Zv=e=>n=>e?Is(n.nodeLookup,{x:0,y:0,width:n.width,height:n.height},n.transform,!0).map(t=>t.id):Array.from(n.nodeLookup.keys());function Qv(e){return Ae((0,B.useCallback)(Zv(e),[e]),Ve)}var ex=e=>e.updateNodeInternals;function tx(){let e=Ae(ex),[n]=(0,B.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(t=>{let o=new Map;t.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,B.useEffect)(()=>()=>{n?.disconnect()},[n]),n}function nx({node:e,nodeType:n,hasDimensions:t,resizeObserver:o}){let r=Le(),i=(0,B.useRef)(null),s=(0,B.useRef)(null),l=(0,B.useRef)(e.sourcePosition),u=(0,B.useRef)(e.targetPosition),d=(0,B.useRef)(n),f=t&&!!e.internals.handleBounds;return(0,B.useEffect)(()=>{i.current&&!e.hidden&&(!f||s.current!==i.current)&&(s.current&&o?.unobserve(s.current),o?.observe(i.current),s.current=i.current)},[f,e.hidden]),(0,B.useEffect)(()=>()=>{s.current&&(o?.unobserve(s.current),s.current=null)},[]),(0,B.useEffect)(()=>{if(i.current){let m=d.current!==n,p=l.current!==e.sourcePosition,h=u.current!==e.targetPosition;(m||p||h)&&(d.current=n,l.current=e.sourcePosition,u.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,n,e.sourcePosition,e.targetPosition]),i}function ox({id:e,onClick:n,onMouseEnter:t,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:s,nodesDraggable:l,elementsSelectable:u,nodesConnectable:d,nodesFocusable:f,resizeObserver:m,noDragClassName:p,noPanClassName:h,disableKeyboardA11y:b,rfId:g,nodeTypes:w,nodeClickDistance:y,onError:_}){let{node:v,internals:S,isParent:N}=Ae(W=>{let ie=W.nodeLookup.get(e),ge=W.parentLookup.has(e);return{node:ie,internals:ie.internals,isParent:ge}},Ve),O=v.type||"default",M=w?.[O]||ap[O];M===void 0&&(_?.("003",ht.error003(O)),O="default",M=w?.default||ap.default);let A=!!(v.draggable||l&&typeof v.draggable>"u"),V=!!(v.selectable||u&&typeof v.selectable>"u"),X=!!(v.connectable||d&&typeof v.connectable>"u"),K=!!(v.focusable||f&&typeof v.focusable>"u"),J=Le(),G=Zl(v),C=nx({node:v,nodeType:O,hasDimensions:G,resizeObserver:m}),L=Ip({nodeRef:C,disabled:v.hidden||!A,noDragClassName:p,handleSelector:v.dragHandle,nodeId:e,isSelectable:V,nodeClickDistance:y}),$=Ap();if(v.hidden)return null;let z=kt(v),q=Yv(v),U=V||A||n||t||o||r,ee=t?W=>t(W,{...S.userNode}):void 0,Q=o?W=>o(W,{...S.userNode}):void 0,se=r?W=>r(W,{...S.userNode}):void 0,be=i?W=>i(W,{...S.userNode}):void 0,le=s?W=>s(W,{...S.userNode}):void 0,we=W=>{let{selectNodesOnDrag:ie,nodeDragThreshold:ge}=J.getState();V&&(!ie||!A||ge>0)&&hc({id:e,store:J,nodeRef:C}),n&&n(W,{...S.userNode})},xe=W=>{if(!(oc(W.nativeEvent)||b)){if(Fl.includes(W.key)&&V){let ie=W.key==="Escape";hc({id:e,store:J,unselect:ie,nodeRef:C})}else if(A&&v.selected&&Object.prototype.hasOwnProperty.call(Us,W.key)){W.preventDefault();let{ariaLabelConfig:ie}=J.getState();J.setState({ariaLiveMessage:ie["node.a11yDescription.ariaLiveMessage"]({direction:W.key.replace("Arrow","").toLowerCase(),x:~~S.positionAbsolute.x,y:~~S.positionAbsolute.y})}),$({direction:Us[W.key],factor:W.shiftKey?4:1})}}},me=()=>{if(b||!C.current?.matches(":focus-visible"))return;let{transform:W,width:ie,height:ge,autoPanOnNodeFocus:ye,setCenter:ce}=J.getState();if(!ye)return;Is(new Map([[e,v]]),{x:0,y:0,width:ie,height:ge},W,!0).length>0||ce(v.position.x+z.width/2,v.position.y+z.height/2,{zoom:W[2]})};return(0,j.jsx)("div",{className:je(["react-flow__node",`react-flow__node-${O}`,{[h]:A},v.className,{selected:v.selected,selectable:V,parent:N,draggable:A,dragging:L}]),ref:C,style:{zIndex:S.z,transform:`translate(${S.positionAbsolute.x}px,${S.positionAbsolute.y}px)`,pointerEvents:U?"all":"none",visibility:G?"visible":"hidden",...v.style,...q},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:ee,onMouseMove:Q,onMouseLeave:se,onContextMenu:be,onClick:we,onDoubleClick:le,onKeyDown:K?xe:void 0,tabIndex:K?0:void 0,onFocus:K?me:void 0,role:v.ariaRole??(K?"group":void 0),"aria-roledescription":"node","aria-describedby":b?void 0:`${xp}-${g}`,"aria-label":v.ariaLabel,...v.domAttributes,children:(0,j.jsx)(Rv,{value:e,children:(0,j.jsx)(M,{id:e,data:v.data,type:O,positionAbsoluteX:S.positionAbsolute.x,positionAbsoluteY:S.positionAbsolute.y,selected:v.selected??!1,selectable:V,draggable:A,deletable:v.deletable??!0,isConnectable:X,sourcePosition:v.sourcePosition,targetPosition:v.targetPosition,dragging:L,dragHandle:v.dragHandle,zIndex:S.z,parentId:v.parentId,...z})})})}var rx=(0,B.memo)(ox),ix=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Lp(e){let{nodesConnectable:n,nodesFocusable:t,elementsSelectable:o,onError:r}=Ae(ix,Ve),i=Qv(e.onlyRenderVisibleElements),s=tx();return(0,j.jsx)("div",{className:"react-flow__nodes",style:Ws,children:i.map(l=>(0,j.jsx)(rx,{id:l,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:s,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:n,nodesFocusable:t,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},l))})}Lp.displayName="NodeRenderer";var sx=(0,B.memo)(Lp);function ax(e){return Ae((0,B.useCallback)(t=>{if(!e)return t.edges.map(r=>r.id);let o=[];if(t.width&&t.height)for(let r of t.edges){let i=t.nodeLookup.get(r.source),s=t.nodeLookup.get(r.target);i&&s&&ff({sourceNode:i,targetNode:s,width:t.width,height:t.height,transform:t.transform})&&o.push(r.id)}return o},[e]),Ve)}var lx=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e}};return(0,j.jsx)("polyline",{className:"arrow",style:t,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},cx=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e,fill:e}};return(0,j.jsx)("polyline",{className:"arrowclosed",style:t,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},cp={[_o.Arrow]:lx,[_o.ArrowClosed]:cx};function ux(e){let n=Le();return(0,B.useMemo)(()=>Object.prototype.hasOwnProperty.call(cp,e)?cp[e]:(n.getState().onError?.("009",ht.error009(e)),null),[e])}var dx=({id:e,type:n,color:t,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:s,orient:l="auto-start-reverse"})=>{let u=ux(n);return u?(0,j.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:l,refX:"0",refY:"0",children:(0,j.jsx)(u,{color:t,strokeWidth:s})}):null},Rp=({defaultColor:e,rfId:n})=>{let t=Ae(i=>i.edges),o=Ae(i=>i.defaultEdgeOptions),r=(0,B.useMemo)(()=>hf(t,{id:n,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[t,o,n,e]);return r.length?(0,j.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,j.jsx)("defs",{children:r.map(i=>(0,j.jsx)(dx,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};Rp.displayName="MarkerDefinitions";var fx=(0,B.memo)(Rp);function $p({x:e,y:n,label:t,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:s=[2,4],labelBgBorderRadius:l=2,children:u,className:d,...f}){let[m,p]=(0,B.useState)({x:1,y:0,width:0,height:0}),h=je(["react-flow__edge-textwrapper",d]),b=(0,B.useRef)(null);return(0,B.useEffect)(()=>{if(b.current){let g=b.current.getBBox();p({x:g.x,y:g.y,width:g.width,height:g.height})}},[t]),t?(0,j.jsxs)("g",{transform:`translate(${e-m.width/2} ${n-m.height/2})`,className:h,visibility:m.width?"visible":"hidden",...f,children:[r&&(0,j.jsx)("rect",{width:m.width+2*s[0],x:-s[0],y:-s[1],height:m.height+2*s[1],className:"react-flow__edge-textbg",style:i,rx:l,ry:l}),(0,j.jsx)("text",{className:"react-flow__edge-text",y:m.height/2,dy:"0.3em",ref:b,style:o,children:t}),u]}):null}$p.displayName="EdgeText";var px=(0,B.memo)($p);function Js({path:e,labelX:n,labelY:t,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:l,labelBgBorderRadius:u,interactionWidth:d=20,...f}){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("path",{...f,d:e,fill:"none",className:je(["react-flow__edge-path",f.className])}),d?(0,j.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:d,className:"react-flow__edge-interaction"}):null,o&&vt(n)&&vt(t)?(0,j.jsx)(px,{x:n,y:t,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:l,labelBgBorderRadius:u}):null]})}function up({pos:e,x1:n,y1:t,x2:o,y2:r}){return e===fe.Left||e===fe.Right?[.5*(n+o),t]:[n,.5*(t+r)]}function Hp({sourceX:e,sourceY:n,sourcePosition:t=fe.Bottom,targetX:o,targetY:r,targetPosition:i=fe.Top}){let[s,l]=up({pos:t,x1:e,y1:n,x2:o,y2:r}),[u,d]=up({pos:i,x1:o,y1:r,x2:e,y2:n}),[f,m,p,h]=Ls({sourceX:e,sourceY:n,targetX:o,targetY:r,sourceControlX:s,sourceControlY:l,targetControlX:u,targetControlY:d});return[`M${e},${n} C${s},${l} ${u},${d} ${o},${r}`,f,m,p,h]}function Vp(e){return(0,B.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,sourcePosition:s,targetPosition:l,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:b,markerEnd:g,markerStart:w,interactionWidth:y})=>{let[_,v,S]=Hp({sourceX:t,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:l}),N=e.isInternal?void 0:n;return(0,j.jsx)(Js,{id:N,path:_,labelX:v,labelY:S,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:b,markerEnd:g,markerStart:w,interactionWidth:y})})}var mx=Vp({isInternal:!1}),zp=Vp({isInternal:!0});mx.displayName="SimpleBezierEdge";zp.displayName="SimpleBezierEdgeInternal";function Bp(e){return(0,B.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,sourcePosition:h=fe.Bottom,targetPosition:b=fe.Top,markerEnd:g,markerStart:w,pathOptions:y,interactionWidth:_})=>{let[v,S,N]=zr({sourceX:t,sourceY:o,sourcePosition:h,targetX:r,targetY:i,targetPosition:b,borderRadius:y?.borderRadius,offset:y?.offset,stepPosition:y?.stepPosition}),O=e.isInternal?void 0:n;return(0,j.jsx)(Js,{id:O,path:v,labelX:S,labelY:N,label:s,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,markerEnd:g,markerStart:w,interactionWidth:_})})}var Fp=Bp({isInternal:!1}),jp=Bp({isInternal:!0});Fp.displayName="SmoothStepEdge";jp.displayName="SmoothStepEdgeInternal";function Kp(e){return(0,B.memo)(({id:n,...t})=>{let o=e.isInternal?void 0:n;return(0,j.jsx)(Fp,{...t,id:o,pathOptions:(0,B.useMemo)(()=>({borderRadius:0,offset:t.pathOptions?.offset}),[t.pathOptions?.offset])})})}var hx=Kp({isInternal:!1}),qp=Kp({isInternal:!0});hx.displayName="StepEdge";qp.displayName="StepEdgeInternal";function Up(e){return(0,B.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,markerEnd:h,markerStart:b,interactionWidth:g})=>{let[w,y,_]=$s({sourceX:t,sourceY:o,targetX:r,targetY:i}),v=e.isInternal?void 0:n;return(0,j.jsx)(Js,{id:v,path:w,labelX:y,labelY:_,label:s,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,markerEnd:h,markerStart:b,interactionWidth:g})})}var gx=Up({isInternal:!1}),Yp=Up({isInternal:!0});gx.displayName="StraightEdge";Yp.displayName="StraightEdgeInternal";function Gp(e){return(0,B.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,sourcePosition:s=fe.Bottom,targetPosition:l=fe.Top,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:b,markerEnd:g,markerStart:w,pathOptions:y,interactionWidth:_})=>{let[v,S,N]=Rs({sourceX:t,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:l,curvature:y?.curvature}),O=e.isInternal?void 0:n;return(0,j.jsx)(Js,{id:O,path:v,labelX:S,labelY:N,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:h,style:b,markerEnd:g,markerStart:w,interactionWidth:_})})}var wx=Gp({isInternal:!1}),Wp=Gp({isInternal:!0});wx.displayName="BezierEdge";Wp.displayName="BezierEdgeInternal";var dp={default:Wp,straight:Yp,step:qp,smoothstep:jp,simplebezier:zp},fp={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},bx=(e,n,t)=>t===fe.Left?e-n:t===fe.Right?e+n:e,yx=(e,n,t)=>t===fe.Top?e-n:t===fe.Bottom?e+n:e,pp="react-flow__edgeupdater";function mp({position:e,centerX:n,centerY:t,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:s,type:l}){return(0,j.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:s,className:je([pp,`${pp}-${l}`]),cx:bx(n,o,e),cy:yx(t,o,e),r:o,stroke:"transparent",fill:"transparent"})}function vx({isReconnectable:e,reconnectRadius:n,edge:t,sourceX:o,sourceY:r,targetX:i,targetY:s,sourcePosition:l,targetPosition:u,onReconnect:d,onReconnectStart:f,onReconnectEnd:m,setReconnecting:p,setUpdateHover:h}){let b=Le(),g=(S,N)=>{if(S.button!==0)return;let{autoPanOnConnect:O,domNode:M,connectionMode:A,connectionRadius:V,lib:X,onConnectStart:K,cancelConnection:J,nodeLookup:G,rfId:C,panBy:L,updateConnection:$}=b.getState(),z=N.type==="target",q=(Q,se)=>{p(!1),m?.(Q,t,N.type,se)},U=Q=>d?.(t,Q),ee=(Q,se)=>{p(!0),f?.(S,t,N.type),K?.(Q,se)};Bs.onPointerDown(S.nativeEvent,{autoPanOnConnect:O,connectionMode:A,connectionRadius:V,domNode:M,handleId:N.id,nodeId:N.nodeId,nodeLookup:G,isTarget:z,edgeUpdaterType:N.type,lib:X,flowId:C,cancelConnection:J,panBy:L,isValidConnection:(...Q)=>b.getState().isValidConnection?.(...Q)??!0,onConnect:U,onConnectStart:ee,onConnectEnd:(...Q)=>b.getState().onConnectEnd?.(...Q),onReconnectEnd:q,updateConnection:$,getTransform:()=>b.getState().transform,getFromHandle:()=>b.getState().connection.fromHandle,dragThreshold:b.getState().connectionDragThreshold,handleDomNode:S.currentTarget})},w=S=>g(S,{nodeId:t.target,id:t.targetHandle??null,type:"target"}),y=S=>g(S,{nodeId:t.source,id:t.sourceHandle??null,type:"source"}),_=()=>h(!0),v=()=>h(!1);return(0,j.jsxs)(j.Fragment,{children:[(e===!0||e==="source")&&(0,j.jsx)(mp,{position:l,centerX:o,centerY:r,radius:n,onMouseDown:w,onMouseEnter:_,onMouseOut:v,type:"source"}),(e===!0||e==="target")&&(0,j.jsx)(mp,{position:u,centerX:i,centerY:s,radius:n,onMouseDown:y,onMouseEnter:_,onMouseOut:v,type:"target"})]})}function xx({id:e,edgesFocusable:n,edgesReconnectable:t,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:s,onMouseEnter:l,onMouseMove:u,onMouseLeave:d,reconnectRadius:f,onReconnect:m,onReconnectStart:p,onReconnectEnd:h,rfId:b,edgeTypes:g,noPanClassName:w,onError:y,disableKeyboardA11y:_}){let v=Ae(ce=>ce.edgeLookup.get(e)),S=Ae(ce=>ce.defaultEdgeOptions);v=S?{...S,...v}:v;let N=v.type||"default",O=g?.[N]||dp[N];O===void 0&&(y?.("011",ht.error011(N)),N="default",O=g?.default||dp.default);let M=!!(v.focusable||n&&typeof v.focusable>"u"),A=typeof m<"u"&&(v.reconnectable||t&&typeof v.reconnectable>"u"),V=!!(v.selectable||o&&typeof v.selectable>"u"),X=(0,B.useRef)(null),[K,J]=(0,B.useState)(!1),[G,C]=(0,B.useState)(!1),L=Le(),{zIndex:$=v.zIndex,sourceX:z,sourceY:q,targetX:U,targetY:ee,sourcePosition:Q,targetPosition:se}=Ae((0,B.useCallback)(ce=>{let de=ce.nodeLookup.get(v.source),ke=ce.nodeLookup.get(v.target);if(!de||!ke)return fp;let Se=mf({id:e,sourceNode:de,targetNode:ke,sourceHandle:v.sourceHandle||null,targetHandle:v.targetHandle||null,connectionMode:ce.connectionMode,onError:y}),Ee=df({selected:v.selected,zIndex:v.zIndex,sourceNode:de,targetNode:ke,elevateOnSelect:ce.elevateEdgesOnSelect,zIndexMode:ce.zIndexMode});return{...Se||fp,zIndex:Ee}},[v.source,v.target,v.sourceHandle,v.targetHandle,v.selected,v.zIndex,y]),Ve),be=(0,B.useMemo)(()=>v.markerStart?`url('#${Hs(v.markerStart,b)}')`:void 0,[v.markerStart,b]),le=(0,B.useMemo)(()=>v.markerEnd?`url('#${Hs(v.markerEnd,b)}')`:void 0,[v.markerEnd,b]);if(v.hidden||z===null||q===null||U===null||ee===null)return null;let we=ce=>{let{addSelectedEdges:de,unselectNodesAndEdges:ke,multiSelectionActive:Se}=L.getState();V&&(L.setState({nodesSelectionActive:!1}),v.selected&&Se?(ke({nodes:[],edges:[v]}),X.current?.blur()):de([e])),r&&r(ce,v)},xe=i?ce=>{i(ce,{...v})}:void 0,me=s?ce=>{s(ce,{...v})}:void 0,W=l?ce=>{l(ce,{...v})}:void 0,ie=u?ce=>{u(ce,{...v})}:void 0,ge=d?ce=>{d(ce,{...v})}:void 0,ye=ce=>{if(!_&&Fl.includes(ce.key)&&V){let{unselectNodesAndEdges:de,addSelectedEdges:ke}=L.getState();ce.key==="Escape"?(X.current?.blur(),de({edges:[v]})):ke([e])}};return(0,j.jsx)("svg",{style:{zIndex:$},children:(0,j.jsxs)("g",{className:je(["react-flow__edge",`react-flow__edge-${N}`,v.className,w,{selected:v.selected,animated:v.animated,inactive:!V&&!r,updating:K,selectable:V}]),onClick:we,onDoubleClick:xe,onContextMenu:me,onMouseEnter:W,onMouseMove:ie,onMouseLeave:ge,onKeyDown:M?ye:void 0,tabIndex:M?0:void 0,role:v.ariaRole??(M?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":v.ariaLabel===null?void 0:v.ariaLabel||`Edge from ${v.source} to ${v.target}`,"aria-describedby":M?`${kp}-${b}`:void 0,ref:X,...v.domAttributes,children:[!G&&(0,j.jsx)(O,{id:e,source:v.source,target:v.target,type:v.type,selected:v.selected,animated:v.animated,selectable:V,deletable:v.deletable??!0,label:v.label,labelStyle:v.labelStyle,labelShowBg:v.labelShowBg,labelBgStyle:v.labelBgStyle,labelBgPadding:v.labelBgPadding,labelBgBorderRadius:v.labelBgBorderRadius,sourceX:z,sourceY:q,targetX:U,targetY:ee,sourcePosition:Q,targetPosition:se,data:v.data,style:v.style,sourceHandleId:v.sourceHandle,targetHandleId:v.targetHandle,markerStart:be,markerEnd:le,pathOptions:"pathOptions"in v?v.pathOptions:void 0,interactionWidth:v.interactionWidth}),A&&(0,j.jsx)(vx,{edge:v,isReconnectable:A,reconnectRadius:f,onReconnect:m,onReconnectStart:p,onReconnectEnd:h,sourceX:z,sourceY:q,targetX:U,targetY:ee,sourcePosition:Q,targetPosition:se,setUpdateHover:J,setReconnecting:C})]})})}var kx=(0,B.memo)(xx),Sx=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Jp({defaultMarkerColor:e,onlyRenderVisibleElements:n,rfId:t,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:s,onEdgeMouseEnter:l,onEdgeMouseMove:u,onEdgeMouseLeave:d,onEdgeClick:f,reconnectRadius:m,onEdgeDoubleClick:p,onReconnectStart:h,onReconnectEnd:b,disableKeyboardA11y:g}){let{edgesFocusable:w,edgesReconnectable:y,elementsSelectable:_,onError:v}=Ae(Sx,Ve),S=ax(n);return(0,j.jsxs)("div",{className:"react-flow__edges",children:[(0,j.jsx)(fx,{defaultColor:e,rfId:t}),S.map(N=>(0,j.jsx)(kx,{id:N,edgesFocusable:w,edgesReconnectable:y,elementsSelectable:_,noPanClassName:r,onReconnect:i,onContextMenu:s,onMouseEnter:l,onMouseMove:u,onMouseLeave:d,onClick:f,reconnectRadius:m,onDoubleClick:p,onReconnectStart:h,onReconnectEnd:b,rfId:t,onError:v,edgeTypes:o,disableKeyboardA11y:g},N))]})}Jp.displayName="EdgeRenderer";var Nx=(0,B.memo)(Jp),hp=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function _x({children:e}){let n=Le(),t=(0,B.useRef)(null),[o]=(0,B.useState)(()=>n.getState().transform);return Tp(()=>{let r=null,i=()=>{let s=n.getState().transform;r&&s[0]===r[0]&&s[1]===r[1]&&s[2]===r[2]||(r=s,t.current&&(t.current.style.transform=hp(s)))};return i(),n.subscribe(i)},[n]),(0,j.jsx)("div",{ref:t,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:hp(o)},children:e})}function Ex(e){let n=Fr(),t=(0,B.useRef)(!1);(0,B.useEffect)(()=>{!t.current&&n.viewportInitialized&&e&&(setTimeout(()=>e(n),1),t.current=!0)},[e,n.viewportInitialized])}var Cx=e=>e.panZoom?.syncViewport;function Tx(e){let n=Ae(Cx),t=Le();return(0,B.useEffect)(()=>{e&&(n?.(e),t.setState({transform:[e.x,e.y,e.zoom]}))},[e,n]),null}function gp(e){return e.connection.inProgress?{...e.connection,to:Ao(e.connection.to,e.transform)}:{...e.connection}}function Ox(e){return e?t=>{let o=gp(t);return e(o)}:gp}function Ix(e){let n=Ox(e);return Ae(n,Ve)}var Ax=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function Mx({containerStyle:e,style:n,type:t,component:o}){let{nodesConnectable:r,width:i,height:s,isValid:l,inProgress:u}=Ae(Ax,Ve);return!(i&&r&&u)?null:(0,j.jsx)("svg",{style:e,width:i,height:s,className:"react-flow__connectionline react-flow__container",children:(0,j.jsx)("g",{className:je(["react-flow__connection",tc(l)]),children:(0,j.jsx)(Xp,{style:n,type:t,CustomComponent:o,isValid:l})})})}var Xp=({style:e,type:n=Zt.Bezier,CustomComponent:t,isValid:o})=>{let{inProgress:r,from:i,fromNode:s,fromHandle:l,fromPosition:u,to:d,toNode:f,toHandle:m,toPosition:p,pointer:h}=Ix();if(!r)return;if(t)return(0,j.jsx)(t,{connectionLineType:n,connectionLineStyle:e,fromNode:s,fromHandle:l,fromX:i.x,fromY:i.y,toX:d.x,toY:d.y,fromPosition:u,toPosition:p,connectionStatus:tc(o),toNode:f,toHandle:m,pointer:h});let b="",g={sourceX:i.x,sourceY:i.y,sourcePosition:u,targetX:d.x,targetY:d.y,targetPosition:p};switch(n){case Zt.Bezier:[b]=Rs(g);break;case Zt.SimpleBezier:[b]=Hp(g);break;case Zt.Step:[b]=zr({...g,borderRadius:0});break;case Zt.SmoothStep:[b]=zr(g);break;default:[b]=$s(g)}return(0,j.jsx)("path",{d:b,fill:"none",className:"react-flow__connection-path",style:e})};Xp.displayName="ConnectionLine";var Dx={};function wp(e=Dx){let n=(0,B.useRef)(e),t=Le();(0,B.useEffect)(()=>{},[e])}function Px(){let e=Le(),n=(0,B.useRef)(!1);(0,B.useEffect)(()=>{},[])}function Zp({nodeTypes:e,edgeTypes:n,onInit:t,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:s,onNodeMouseEnter:l,onNodeMouseMove:u,onNodeMouseLeave:d,onNodeContextMenu:f,onSelectionContextMenu:m,onSelectionStart:p,onSelectionEnd:h,connectionLineType:b,connectionLineStyle:g,connectionLineComponent:w,connectionLineContainerStyle:y,selectionKeyCode:_,selectionOnDrag:v,selectionMode:S,multiSelectionKeyCode:N,panActivationKeyCode:O,zoomActivationKeyCode:M,deleteKeyCode:A,onlyRenderVisibleElements:V,elementsSelectable:X,defaultViewport:K,translateExtent:J,minZoom:G,maxZoom:C,preventScrolling:L,defaultMarkerColor:$,zoomOnScroll:z,zoomOnPinch:q,panOnScroll:U,panOnScrollSpeed:ee,panOnScrollMode:Q,zoomOnDoubleClick:se,panOnDrag:be,autoPanOnSelection:le,onPaneClick:we,onPaneMouseEnter:xe,onPaneMouseMove:me,onPaneMouseLeave:W,onPaneScroll:ie,onPaneContextMenu:ge,paneClickDistance:ye,nodeClickDistance:ce,onEdgeContextMenu:de,onEdgeMouseEnter:ke,onEdgeMouseMove:Se,onEdgeMouseLeave:Ee,reconnectRadius:Re,onReconnect:ut,onReconnectStart:dt,onReconnectEnd:gt,noDragClassName:ot,noWheelClassName:St,noPanClassName:wt,disableKeyboardA11y:Qt,nodeExtent:ze,rfId:ft,viewport:st,onViewportChange:Nt,nodesDraggable:Jn}){return wp(e),wp(n),Px(),Ex(t),Tx(st),(0,j.jsx)(Xv,{onPaneClick:we,onPaneMouseEnter:xe,onPaneMouseMove:me,onPaneMouseLeave:W,onPaneContextMenu:ge,onPaneScroll:ie,paneClickDistance:ye,deleteKeyCode:A,selectionKeyCode:_,selectionOnDrag:v,selectionMode:S,onSelectionStart:p,onSelectionEnd:h,multiSelectionKeyCode:N,panActivationKeyCode:O,zoomActivationKeyCode:M,elementsSelectable:X,zoomOnScroll:z,zoomOnPinch:q,zoomOnDoubleClick:se,panOnScroll:U,panOnScrollSpeed:ee,panOnScrollMode:Q,panOnDrag:be,autoPanOnSelection:le,defaultViewport:K,translateExtent:J,minZoom:G,maxZoom:C,onSelectionContextMenu:m,preventScrolling:L,noDragClassName:ot,noWheelClassName:St,noPanClassName:wt,disableKeyboardA11y:Qt,onViewportChange:Nt,isControlledViewport:!!st,children:(0,j.jsxs)(_x,{children:[(0,j.jsx)(Nx,{edgeTypes:n,onEdgeClick:r,onEdgeDoubleClick:s,onReconnect:ut,onReconnectStart:dt,onReconnectEnd:gt,onlyRenderVisibleElements:V,onEdgeContextMenu:de,onEdgeMouseEnter:ke,onEdgeMouseMove:Se,onEdgeMouseLeave:Ee,reconnectRadius:Re,defaultMarkerColor:$,noPanClassName:wt,disableKeyboardA11y:Qt,rfId:ft}),(0,j.jsx)(Mx,{style:g,type:b,component:w,containerStyle:y}),(0,j.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,j.jsx)(sx,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:l,onNodeMouseMove:u,onNodeMouseLeave:d,onNodeContextMenu:f,nodeClickDistance:ce,onlyRenderVisibleElements:V,noPanClassName:wt,noDragClassName:ot,disableKeyboardA11y:Qt,nodeExtent:ze,rfId:ft,nodesDraggable:Jn}),(0,j.jsx)("div",{className:"react-flow__viewport-portal"})]})})}Zp.displayName="GraphView";var Lx=(0,B.memo)(Zp),Rx=Xl("React Flow","https://reactflow.dev/"),bp=({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:l,minZoom:u=.5,maxZoom:d=2,nodeOrigin:f,nodeExtent:m,zIndexMode:p="basic"}={})=>{let h=new Map,b=new Map,g=new Map,w=new Map,y=o??n??[],_=t??e??[],v=f??[0,0],S=m??Co;uc(g,w,y);let{nodesInitialized:N}=Vs(_,h,b,{nodeOrigin:v,nodeExtent:S,zIndexMode:p}),O=[0,0,1];if(s&&r&&i){let M=To(h,{filter:K=>!!((K.width||K.initialWidth)&&(K.height||K.initialHeight))}),{x:A,y:V,zoom:X}=Vr(M,r,i,u,d,l?.padding??.1);O=[A,V,X]}return{rfId:"1",width:r??0,height:i??0,transform:O,nodes:_,nodesInitialized:N,nodeLookup:h,parentLookup:b,edges:y,edgeLookup:w,connectionLookup:g,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:t!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:u,maxZoom:d,translateExtent:Co,nodeExtent:S,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:Nn.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:v,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:s??!1,fitViewOptions:l,fitViewResolver:null,connection:{...Kl},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:Rx,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:jl,zIndexMode:p,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},$x=({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:l,minZoom:u,maxZoom:d,nodeOrigin:f,nodeExtent:m,zIndexMode:p})=>Yf((h,b)=>{async function g(){let{nodeLookup:w,panZoom:y,fitViewOptions:_,fitViewResolver:v,width:S,height:N,minZoom:O,maxZoom:M}=b();y&&(await rf({nodes:w,width:S,height:N,panZoom:y,minZoom:O,maxZoom:M},_),v?.resolve(!0),h({fitViewResolver:null}))}return{...bp({nodes:e,edges:n,width:r,height:i,fitView:s,fitViewOptions:l,minZoom:u,maxZoom:d,nodeOrigin:f,nodeExtent:m,defaultNodes:t,defaultEdges:o,zIndexMode:p}),setNodes:w=>{let{nodeLookup:y,parentLookup:_,nodeOrigin:v,nodeExtent:S,elevateNodesOnSelect:N,fitViewQueued:O,zIndexMode:M,nodesSelectionActive:A}=b(),{nodesInitialized:V,hasSelectedNodes:X}=Vs(w,y,_,{nodeOrigin:v,nodeExtent:S,elevateNodesOnSelect:N,checkEquality:!0,zIndexMode:M}),K=A&&X;O&&V?(g(),h({nodes:w,nodesInitialized:V,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:K})):h({nodes:w,nodesInitialized:V,nodesSelectionActive:K})},setEdges:w=>{let{connectionLookup:y,edgeLookup:_}=b();uc(y,_,w),h({edges:w})},setDefaultNodesAndEdges:(w,y)=>{if(w){let{setNodes:_}=b();_(w),h({hasDefaultNodes:!0})}if(y){let{setEdges:_}=b();_(y),h({hasDefaultEdges:!0})}},updateNodeInternals:w=>{let{triggerNodeChanges:y,nodeLookup:_,parentLookup:v,domNode:S,nodeOrigin:N,nodeExtent:O,debug:M,fitViewQueued:A,zIndexMode:V}=b(),{changes:X,updatedInternals:K}=yf(w,_,v,S,N,O,V);K&&(wf(_,v,{nodeOrigin:N,nodeExtent:O,zIndexMode:V}),A?(g(),h({fitViewQueued:!1,fitViewOptions:void 0})):h({}),X?.length>0&&(M&&console.log("React Flow: trigger node changes",X),y?.(X)))},updateNodePositions:(w,y=!1)=>{let _=[],v=[],{nodeLookup:S,triggerNodeChanges:N,connection:O,updateConnection:M,onNodesChangeMiddlewareMap:A}=b();for(let[V,X]of w){let K=S.get(V),J=!!(K?.expandParent&&K?.parentId&&X?.position),G={id:V,type:"position",position:J?{x:Math.max(0,X.position.x),y:Math.max(0,X.position.y)}:X.position,dragging:y};if(K&&O.inProgress&&O.fromNode.id===K.id){let C=_n(K,O.fromHandle,fe.Left,!0);M({...O,from:C})}J&&K.parentId&&_.push({id:V,parentId:K.parentId,rect:{...X.internals.positionAbsolute,width:X.measured.width??0,height:X.measured.height??0}}),v.push(G)}if(_.length>0){let{parentLookup:V,nodeOrigin:X}=b(),K=zs(_,S,V,X);v.push(...K)}for(let V of A.values())v=V(v);N(v)},triggerNodeChanges:w=>{let{onNodesChange:y,setNodes:_,nodes:v,hasDefaultNodes:S,debug:N}=b();if(w?.length){if(S){let O=_p(w,v);_(O)}N&&console.log("React Flow: trigger node changes",w),y?.(w)}},triggerEdgeChanges:w=>{let{onEdgesChange:y,setEdges:_,edges:v,hasDefaultEdges:S,debug:N}=b();if(w?.length){if(S){let O=Ep(w,v);_(O)}N&&console.log("React Flow: trigger edge changes",w),y?.(w)}},addSelectedNodes:w=>{let{multiSelectionActive:y,edgeLookup:_,nodeLookup:v,triggerNodeChanges:S,triggerEdgeChanges:N}=b();if(y){let O=w.map(M=>Wn(M,!0));S(O);return}S(Po(v,new Set([...w]))),N(Po(_))},addSelectedEdges:w=>{let{multiSelectionActive:y,edgeLookup:_,nodeLookup:v,triggerNodeChanges:S,triggerEdgeChanges:N}=b();if(y){let O=w.map(M=>Wn(M,!0));N(O);return}N(Po(_,new Set([...w]))),S(Po(v,new Set))},unselectNodesAndEdges:({nodes:w,edges:y}={})=>{let{edges:_,nodes:v,nodeLookup:S,triggerNodeChanges:N,triggerEdgeChanges:O}=b(),M=w||v,A=y||_,V=[];for(let K of M)K.selected&&V.push(Wn(K.id,!1));let X=[];for(let K of A)K.selected&&X.push(Wn(K.id,!1));N(V),O(X)},setMinZoom:w=>{let{panZoom:y,maxZoom:_}=b();y?.setScaleExtent([w,_]),h({minZoom:w})},setMaxZoom:w=>{let{panZoom:y,minZoom:_}=b();y?.setScaleExtent([_,w]),h({maxZoom:w})},setTranslateExtent:w=>{b().panZoom?.setTranslateExtent(w),h({translateExtent:w})},resetSelectedElements:()=>{let{edges:w,nodes:y,triggerNodeChanges:_,triggerEdgeChanges:v,elementsSelectable:S}=b();if(!S)return;let N=y.reduce((M,A)=>A.selected?[...M,Wn(A.id,!1)]:M,[]),O=w.reduce((M,A)=>A.selected?[...M,Wn(A.id,!1)]:M,[]);_(N),v(O)},setNodeExtent:w=>{let{nodes:y,nodeLookup:_,parentLookup:v,nodeOrigin:S,elevateNodesOnSelect:N,nodeExtent:O,zIndexMode:M}=b();w[0][0]===O[0][0]&&w[0][1]===O[0][1]&&w[1][0]===O[1][0]&&w[1][1]===O[1][1]||(Vs(y,_,v,{nodeOrigin:S,nodeExtent:w,elevateNodesOnSelect:N,checkEquality:!1,zIndexMode:M}),h({nodeExtent:w}))},panBy:w=>{let{transform:y,width:_,height:v,panZoom:S,translateExtent:N}=b();return vf({delta:w,panZoom:S,transform:y,translateExtent:N,width:_,height:v})},setCenter:async(w,y,_)=>{let{width:v,height:S,maxZoom:N,panZoom:O}=b();if(!O)return!1;let M=typeof _?.zoom<"u"?_.zoom:N;return await O.setViewport({x:v/2-w*M,y:S/2-y*M,zoom:M},{duration:_?.duration,ease:_?.ease,interpolate:_?.interpolate}),!0},cancelConnection:()=>{h({connection:{...Kl}})},updateConnection:w=>{h({connection:w})},reset:()=>h({...bp()})}},Object.is);function bc({initialNodes:e,initialEdges:n,defaultNodes:t,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:s,initialMaxZoom:l,initialFitViewOptions:u,fitView:d,nodeOrigin:f,nodeExtent:m,zIndexMode:p,children:h}){let[b]=(0,B.useState)(()=>$x({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:d,minZoom:s,maxZoom:l,fitViewOptions:u,nodeOrigin:f,nodeExtent:m,zIndexMode:p}));return(0,j.jsx)(ev,{value:b,children:(0,j.jsx)(Sv,{children:(0,j.jsx)(Hv,{children:h})})})}function Hx({children:e,nodes:n,edges:t,defaultNodes:o,defaultEdges:r,width:i,height:s,fitView:l,fitViewOptions:u,minZoom:d,maxZoom:f,nodeOrigin:m,nodeExtent:p,zIndexMode:h}){return(0,B.useContext)(Ys)?(0,j.jsx)(j.Fragment,{children:e}):(0,j.jsx)(bc,{initialNodes:n,initialEdges:t,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:s,fitView:l,initialFitViewOptions:u,initialMinZoom:d,initialMaxZoom:f,nodeOrigin:m,nodeExtent:p,zIndexMode:h,children:e})}var Vx={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function zx({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:s,onNodeClick:l,onEdgeClick:u,onInit:d,onMove:f,onMoveStart:m,onMoveEnd:p,onConnect:h,onConnectStart:b,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:y,onNodeMouseEnter:_,onNodeMouseMove:v,onNodeMouseLeave:S,onNodeContextMenu:N,onNodeDoubleClick:O,onNodeDragStart:M,onNodeDrag:A,onNodeDragStop:V,onNodesDelete:X,onEdgesDelete:K,onDelete:J,onSelectionChange:G,onSelectionDragStart:C,onSelectionDrag:L,onSelectionDragStop:$,onSelectionContextMenu:z,onSelectionStart:q,onSelectionEnd:U,onBeforeDelete:ee,connectionMode:Q,connectionLineType:se=Zt.Bezier,connectionLineStyle:be,connectionLineComponent:le,connectionLineContainerStyle:we,deleteKeyCode:xe="Backspace",selectionKeyCode:me="Shift",selectionOnDrag:W=!1,selectionMode:ie=qn.Full,panActivationKeyCode:ge="Space",multiSelectionKeyCode:ye=Mo()?"Meta":"Control",zoomActivationKeyCode:ce=Mo()?"Meta":"Control",snapToGrid:de,snapGrid:ke,onlyRenderVisibleElements:Se=!1,selectNodesOnDrag:Ee,nodesDraggable:Re,autoPanOnNodeFocus:ut,nodesConnectable:dt,nodesFocusable:gt,nodeOrigin:ot=Sp,edgesFocusable:St,edgesReconnectable:wt,elementsSelectable:Qt=!0,defaultViewport:ze=pv,minZoom:ft=.5,maxZoom:st=2,translateExtent:Nt=Co,preventScrolling:Jn=!0,nodeExtent:Ro,defaultMarkerColor:Ur="#b1b1b7",zoomOnScroll:$o=!0,zoomOnPinch:Tn=!0,panOnScroll:Ho=!1,panOnScrollSpeed:Vo=.5,panOnScrollMode:Be=un.Free,zoomOnDoubleClick:la=!0,panOnDrag:Yr=!0,onPaneClick:Gr,onPaneMouseEnter:Wr,onPaneMouseMove:Jr,onPaneMouseLeave:zo,onPaneScroll:Bo,onPaneContextMenu:Xn,paneClickDistance:ca=1,nodeClickDistance:Xr=0,children:Zr,onReconnect:Pe,onReconnectStart:Zn,onReconnectEnd:Qr,onEdgeContextMenu:ei,onEdgeDoubleClick:ua,onEdgeMouseEnter:Fo,onEdgeMouseMove:Ge,onEdgeMouseLeave:bt,reconnectRadius:ti=10,onNodesChange:$e,onEdgesChange:jo,noDragClassName:ni="nodrag",noWheelClassName:Ko="nowheel",noPanClassName:qo="nopan",fitView:Qn,fitViewOptions:eo,connectOnClick:Uo,attributionPosition:Yo,proOptions:Go,defaultEdgeOptions:da,elevateNodesOnSelect:Wo=!0,elevateEdgesOnSelect:fa=!1,disableKeyboardA11y:_t=!1,autoPanOnConnect:On,autoPanOnNodeDrag:oi,autoPanOnSelection:ri=!0,autoPanSpeed:ii,connectionRadius:si,isValidConnection:Jo,onError:He,style:ai,id:In,nodeDragThreshold:li,connectionDragThreshold:An,viewport:Bt,onViewportChange:rt,width:Mn,height:Qe,colorMode:Ce="light",debug:pa,onScroll:ci,ariaLabelConfig:ma,zIndexMode:Dn="basic",...ha},ui){let Xo=In||"1",De=wv(Ce),I=(0,B.useCallback)(Zo=>{Zo.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),ci?.(Zo)},[ci]);return(0,j.jsx)("div",{"data-testid":"rf__wrapper",...ha,onScroll:I,style:{...ai,...Vx},ref:ui,className:je(["react-flow",r,De]),id:In,role:"application",children:(0,j.jsxs)(Hx,{nodes:e,edges:n,width:Mn,height:Qe,fitView:Qn,fitViewOptions:eo,minZoom:ft,maxZoom:st,nodeOrigin:ot,nodeExtent:Ro,zIndexMode:Dn,children:[(0,j.jsx)(gv,{nodes:e,edges:n,defaultNodes:t,defaultEdges:o,onConnect:h,onConnectStart:b,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:y,nodesDraggable:Re,autoPanOnNodeFocus:ut,nodesConnectable:dt,nodesFocusable:gt,edgesFocusable:St,edgesReconnectable:wt,elementsSelectable:Qt,elevateNodesOnSelect:Wo,elevateEdgesOnSelect:fa,minZoom:ft,maxZoom:st,nodeExtent:Ro,onNodesChange:$e,onEdgesChange:jo,snapToGrid:de,snapGrid:ke,connectionMode:Q,translateExtent:Nt,connectOnClick:Uo,defaultEdgeOptions:da,fitView:Qn,fitViewOptions:eo,onNodesDelete:X,onEdgesDelete:K,onDelete:J,onNodeDragStart:M,onNodeDrag:A,onNodeDragStop:V,onSelectionDrag:L,onSelectionDragStart:C,onSelectionDragStop:$,onMove:f,onMoveStart:m,onMoveEnd:p,noPanClassName:qo,nodeOrigin:ot,rfId:Xo,autoPanOnConnect:On,autoPanOnNodeDrag:oi,autoPanSpeed:ii,onError:He,connectionRadius:si,isValidConnection:Jo,selectNodesOnDrag:Ee,nodeDragThreshold:li,connectionDragThreshold:An,onBeforeDelete:ee,debug:pa,ariaLabelConfig:ma,zIndexMode:Dn}),(0,j.jsx)(Lx,{onInit:d,onNodeClick:l,onEdgeClick:u,onNodeMouseEnter:_,onNodeMouseMove:v,onNodeMouseLeave:S,onNodeContextMenu:N,onNodeDoubleClick:O,nodeTypes:i,edgeTypes:s,connectionLineType:se,connectionLineStyle:be,connectionLineComponent:le,connectionLineContainerStyle:we,selectionKeyCode:me,selectionOnDrag:W,selectionMode:ie,deleteKeyCode:xe,multiSelectionKeyCode:ye,panActivationKeyCode:ge,zoomActivationKeyCode:ce,onlyRenderVisibleElements:Se,defaultViewport:ze,translateExtent:Nt,minZoom:ft,maxZoom:st,preventScrolling:Jn,zoomOnScroll:$o,zoomOnPinch:Tn,zoomOnDoubleClick:la,panOnScroll:Ho,panOnScrollSpeed:Vo,panOnScrollMode:Be,panOnDrag:Yr,autoPanOnSelection:ri,onPaneClick:Gr,onPaneMouseEnter:Wr,onPaneMouseMove:Jr,onPaneMouseLeave:zo,onPaneScroll:Bo,onPaneContextMenu:Xn,paneClickDistance:ca,nodeClickDistance:Xr,onSelectionContextMenu:z,onSelectionStart:q,onSelectionEnd:U,onReconnect:Pe,onReconnectStart:Zn,onReconnectEnd:Qr,onEdgeContextMenu:ei,onEdgeDoubleClick:ua,onEdgeMouseEnter:Fo,onEdgeMouseMove:Ge,onEdgeMouseLeave:bt,reconnectRadius:ti,defaultMarkerColor:Ur,noDragClassName:ni,noWheelClassName:Ko,noPanClassName:qo,rfId:Xo,disableKeyboardA11y:_t,nodeExtent:Ro,viewport:Bt,onViewportChange:rt,nodesDraggable:Re}),(0,j.jsx)(fv,{onSelectionChange:G}),Zr,(0,j.jsx)(av,{proOptions:Go,position:Yo}),(0,j.jsx)(sv,{rfId:Xo,disableKeyboardA11y:_t})]})})}var Qp=Cp(zx);function em(){let e=Le();return(0,B.useCallback)(n=>{let{domNode:t,updateNodeInternals:o}=e.getState(),r=Array.isArray(n)?n:[n],i=new Map;r.forEach(s=>{let l=t?.querySelector(`.react-flow__node[data-id="${s}"]`);l&&i.set(s,{id:s,nodeElement:l,force:!0})}),requestAnimationFrame(()=>o(i,{triggerFitView:!1}))},[])}function tm(e){let[n,t]=(0,B.useState)(e),o=(0,B.useCallback)(r=>t(i=>_p(r,i)),[]);return[n,t,o]}function nm(e){let[n,t]=(0,B.useState)(e),o=(0,B.useCallback)(r=>t(i=>Ep(r,i)),[]);return[n,t,o]}var UT=ht.error014();function Bx({dimensions:e,lineWidth:n,variant:t,className:o}){return(0,j.jsx)("path",{strokeWidth:n,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:je(["react-flow__background-pattern",t,o])})}function Fx({radius:e,className:n}){return(0,j.jsx)("circle",{cx:e,cy:e,r:e,className:je(["react-flow__background-pattern","dots",n])})}var Cn;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(Cn||(Cn={}));var jx={[Cn.Dots]:1,[Cn.Lines]:1,[Cn.Cross]:6},Kx=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function om({id:e,variant:n=Cn.Dots,gap:t=20,size:o,lineWidth:r=1,offset:i=0,color:s,bgColor:l,style:u,className:d,patternClassName:f}){let m=(0,B.useRef)(null),{transform:p,patternId:h}=Ae(Kx,Ve),b=o||jx[n],g=n===Cn.Dots,w=n===Cn.Cross,y=Array.isArray(t)?t:[t,t],_=[y[0]*p[2]||1,y[1]*p[2]||1],v=b*p[2],S=Array.isArray(i)?i:[i,i],N=w?[v,v]:_,O=[S[0]*p[2]+N[0]/2,S[1]*p[2]+N[1]/2],M=`${h}${e||""}`;return(0,j.jsxs)("svg",{className:je(["react-flow__background",d]),style:{...u,...Ws,"--xy-background-color-props":l,"--xy-background-pattern-color-props":s},ref:m,"data-testid":"rf__background",children:[(0,j.jsx)("pattern",{id:M,x:p[0]%_[0],y:p[1]%_[1],width:_[0],height:_[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${O[0]},-${O[1]})`,children:g?(0,j.jsx)(Fx,{radius:v/2,className:f}):(0,j.jsx)(Bx,{dimensions:N,lineWidth:r,variant:n,className:f})}),(0,j.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${M})`})]})}om.displayName="Background";var rm=(0,B.memo)(om);function qx(){return(0,j.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,j.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function Ux(){return(0,j.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,j.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function Yx(){return(0,j.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,j.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function Gx(){return(0,j.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,j.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function Wx(){return(0,j.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,j.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function qs({children:e,className:n,...t}){return(0,j.jsx)("button",{type:"button",className:je(["react-flow__controls-button",n]),...t,children:e})}var Jx=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function im({style:e,showZoom:n=!0,showFitView:t=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:s,onFitView:l,onInteractiveChange:u,className:d,children:f,position:m="bottom-left",orientation:p="vertical","aria-label":h}){let b=Le(),{isInteractive:g,minZoomReached:w,maxZoomReached:y,ariaLabelConfig:_}=Ae(Jx,Ve),{zoomIn:v,zoomOut:S,fitView:N}=Fr(),O=()=>{v(),i?.()},M=()=>{S(),s?.()},A=()=>{N(r),l?.()},V=()=>{b.setState({nodesDraggable:!g,nodesConnectable:!g,elementsSelectable:!g}),u?.(!g)};return(0,j.jsxs)(Gs,{className:je(["react-flow__controls",p==="horizontal"?"horizontal":"vertical",d]),position:m,style:e,"data-testid":"rf__controls","aria-label":h??_["controls.ariaLabel"],children:[n&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(qs,{onClick:O,className:"react-flow__controls-zoomin",title:_["controls.zoomIn.ariaLabel"],"aria-label":_["controls.zoomIn.ariaLabel"],disabled:y,children:(0,j.jsx)(qx,{})}),(0,j.jsx)(qs,{onClick:M,className:"react-flow__controls-zoomout",title:_["controls.zoomOut.ariaLabel"],"aria-label":_["controls.zoomOut.ariaLabel"],disabled:w,children:(0,j.jsx)(Ux,{})})]}),t&&(0,j.jsx)(qs,{className:"react-flow__controls-fitview",onClick:A,title:_["controls.fitView.ariaLabel"],"aria-label":_["controls.fitView.ariaLabel"],children:(0,j.jsx)(Yx,{})}),o&&(0,j.jsx)(qs,{className:"react-flow__controls-interactive",onClick:V,title:_["controls.interactive.ariaLabel"],"aria-label":_["controls.interactive.ariaLabel"],children:g?(0,j.jsx)(Wx,{}):(0,j.jsx)(Gx,{})}),f]})}im.displayName="Controls";var sm=(0,B.memo)(im);function Xx({id:e,x:n,y:t,width:o,height:r,style:i,color:s,strokeColor:l,strokeWidth:u,className:d,borderRadius:f,shapeRendering:m,selected:p,onClick:h}){let{background:b,backgroundColor:g}=i||{},w=s||b||g;return(0,j.jsx)("rect",{className:je(["react-flow__minimap-node",{selected:p},d]),x:n,y:t,rx:f,ry:f,width:o,height:r,style:{fill:w,stroke:l,strokeWidth:u},shapeRendering:m,onClick:h?y=>h(y,e):void 0})}var Zx=(0,B.memo)(Xx),Qx=e=>e.nodes.map(n=>n.id),mc=e=>e instanceof Function?e:()=>e;function ek({nodeStrokeColor:e,nodeColor:n,nodeClassName:t="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=Zx,onClick:s}){let l=Ae(Qx,Ve),u=mc(n),d=mc(e),f=mc(t),m=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,j.jsx)(j.Fragment,{children:l.map(p=>(0,j.jsx)(nk,{id:p,nodeColorFunc:u,nodeStrokeColorFunc:d,nodeClassNameFunc:f,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:s,shapeRendering:m},p))})}function tk({id:e,nodeColorFunc:n,nodeStrokeColorFunc:t,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:s,NodeComponent:l,onClick:u}){let{node:d,x:f,y:m,width:p,height:h}=Ae(b=>{let g=b.nodeLookup.get(e);if(!g)return{node:void 0,x:0,y:0,width:0,height:0};let w=g.internals.userNode,{x:y,y:_}=g.internals.positionAbsolute,{width:v,height:S}=kt(w);return{node:w,x:y,y:_,width:v,height:S}},Ve);return!d||d.hidden||!Zl(d)?null:(0,j.jsx)(l,{x:f,y:m,width:p,height:h,style:d.style,selected:!!d.selected,className:o(d),color:n(d),borderRadius:r,strokeColor:t(d),strokeWidth:i,shapeRendering:s,onClick:u,id:d.id})}var nk=(0,B.memo)(tk),ok=(0,B.memo)(ek),rk=200,ik=150,sk=e=>!e.hidden,ak=e=>{let n={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},t=!1;for(let o of e.nodeLookup.values())if(!o.hidden){t=!0;break}return{viewBB:n,boundingRect:t?Wl(To(e.nodeLookup,{filter:sk}),n):n,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},yp=(e,n)=>e.x===n.x&&e.y===n.y&&e.width===n.width&&e.height===n.height,lk=(e,n)=>yp(e.viewBB,n.viewBB)&&yp(e.boundingRect,n.boundingRect)&&e.rfId===n.rfId&&e.panZoom===n.panZoom&&e.translateExtent===n.translateExtent&&e.flowWidth===n.flowWidth&&e.flowHeight===n.flowHeight&&e.ariaLabelConfig===n.ariaLabelConfig,ck="react-flow__minimap-desc";function am({style:e,className:n,nodeStrokeColor:t,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:s,nodeComponent:l,bgColor:u,maskColor:d,maskStrokeColor:f,maskStrokeWidth:m,position:p="bottom-right",onClick:h,onNodeClick:b,pannable:g=!1,zoomable:w=!1,ariaLabel:y,inversePan:_,zoomStep:v=1,offsetScale:S=5}){let N=Le(),O=(0,B.useRef)(null),{boundingRect:M,panZoom:A,viewBB:V,rfId:X,translateExtent:K,flowWidth:J,flowHeight:G,ariaLabelConfig:C}=Ae(ak,lk),L=e?.width??rk,$=e?.height??ik,z=M.width/L,q=M.height/$,U=Math.max(z,q),ee=U*L,Q=U*$,se=S*U,be=M.x-(ee-M.width)/2-se,le=M.y-(Q-M.height)/2-se,we=ee+se*2,xe=Q+se*2,me=`${ck}-${X}`,W=(0,B.useRef)(0),ie=(0,B.useRef)();W.current=U,(0,B.useEffect)(()=>{let ke=N.getState().panZoom;if(O.current&&ke)return ie.current=Cf({domNode:O.current,panZoom:ke,getTransform:()=>N.getState().transform,getViewScale:()=>W.current}),()=>{ie.current?.destroy()}},[A]),(0,B.useEffect)(()=>{ie.current?.update({translateExtent:K,width:J,height:G,inversePan:_,pannable:g,zoomStep:v,zoomable:w})},[g,w,_,v,K,J,G]);let ge=h?ke=>{let[Se,Ee]=ie.current?.pointer(ke)||[0,0];h(ke,{x:Se,y:Ee})}:void 0,ye=(0,B.useCallback)((ke,Se)=>{let Ee=N.getState().nodeLookup.get(Se).internals.userNode;b?.(ke,Ee)},[b]),ce=b?ye:void 0,de=y??C["minimap.ariaLabel"];return(0,j.jsx)(Gs,{position:p,style:{...e,"--xy-minimap-background-color-props":typeof u=="string"?u:void 0,"--xy-minimap-mask-background-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-color-props":typeof f=="string"?f:void 0,"--xy-minimap-mask-stroke-width-props":typeof m=="number"?m*U:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof t=="string"?t:void 0,"--xy-minimap-node-stroke-width-props":typeof s=="number"?s:void 0},className:je(["react-flow__minimap",n]),"data-testid":"rf__minimap",children:(0,j.jsxs)("svg",{width:L,height:$,viewBox:`${be} ${le} ${we} ${xe}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":me,ref:O,onClick:ge,children:[de&&(0,j.jsx)("title",{id:me,children:de}),(0,j.jsx)(ok,{onClick:ce,nodeColor:o,nodeStrokeColor:t,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:s,nodeComponent:l}),(0,j.jsx)("path",{className:"react-flow__minimap-mask",d:`M${be-se},${le-se}h${we+se*2}v${xe+se*2}h${-we-se*2}z
        M${V.x},${V.y}h${V.width}v${V.height}h${-V.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}am.displayName="MiniMap";var YT=(0,B.memo)(am),uk=e=>n=>e?`${Math.max(1/n.transform[2],1)}`:void 0,dk={[En.Line]:"right",[En.Handle]:"bottom-right"};function fk({nodeId:e,position:n,variant:t=En.Handle,className:o,style:r=void 0,children:i,color:s,minWidth:l=10,minHeight:u=10,maxWidth:d=Number.MAX_VALUE,maxHeight:f=Number.MAX_VALUE,keepAspectRatio:m=!1,resizeDirection:p,autoScale:h=!0,shouldResize:b,onResizeStart:g,onResize:w,onResizeEnd:y}){let _=Mp(),v=typeof e=="string"?e:_,S=Le(),N=(0,B.useRef)(null),O=t===En.Handle,M=Ae((0,B.useCallback)(uk(O&&h),[O,h]),Ve),A=(0,B.useRef)(null),V=n??dk[t];(0,B.useEffect)(()=>{if(!(!N.current||!v))return A.current||(A.current=Mf({domNode:N.current,nodeId:v,getStoreItems:()=>{let{nodeLookup:K,transform:J,snapGrid:G,snapToGrid:C,nodeOrigin:L,domNode:$}=S.getState();return{nodeLookup:K,transform:J,snapGrid:G,snapToGrid:C,nodeOrigin:L,paneDomNode:$}},onChange:(K,J)=>{let{triggerNodeChanges:G,nodeLookup:C,parentLookup:L,nodeOrigin:$}=S.getState(),z=[],q={x:K.x,y:K.y},U=C.get(v);if(U&&U.expandParent&&U.parentId){let ee=U.origin??$,Q=K.width??U.measured.width??0,se=K.height??U.measured.height??0,be={id:U.id,parentId:U.parentId,rect:{width:Q,height:se,...Ql({x:K.x??U.position.x,y:K.y??U.position.y},{width:Q,height:se},U.parentId,C,ee)}},le=zs([be],C,L,$);z.push(...le),q.x=K.x?Math.max(ee[0]*Q,K.x):void 0,q.y=K.y?Math.max(ee[1]*se,K.y):void 0}if(q.x!==void 0&&q.y!==void 0){let ee={id:v,type:"position",position:{...q}};z.push(ee)}if(K.width!==void 0&&K.height!==void 0){let Q={id:v,type:"dimensions",resizing:!0,setAttributes:p?p==="horizontal"?"width":"height":!0,dimensions:{width:K.width,height:K.height}};z.push(Q)}for(let ee of J){let Q={...ee,type:"position"};z.push(Q)}G(z)},onEnd:({width:K,height:J})=>{let G={id:v,type:"dimensions",resizing:!1,dimensions:{width:K,height:J}};S.getState().triggerNodeChanges([G])}})),A.current.update({controlPosition:V,boundaries:{minWidth:l,minHeight:u,maxWidth:d,maxHeight:f},keepAspectRatio:m,resizeDirection:p,onResizeStart:g,onResize:w,onResizeEnd:y,shouldResize:b}),()=>{A.current?.destroy()}},[V,l,u,d,f,m,g,w,y,b]);let X=V.split("-");return(0,j.jsx)("div",{className:je(["react-flow__resize-control","nodrag",...X,t,o]),ref:N,style:{...r,scale:M,...s&&{[O?"backgroundColor":"borderColor"]:s}},children:i})}var GT=(0,B.memo)(fk);var lm=`/* this gets exported as style.css and can be used for the default theming */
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
`;var cm=`/* DSH Workflow Canvas \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

.workflow-canvas {
  --wfc-border: var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.08));
  --wfc-border-strong: var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.16));
  --wfc-surface: var(--dsw-alias-bg-layer-1, #171a21);
  --wfc-surface-2: var(--dsw-alias-bg-layer-2, #1f232c);
  --wfc-base: var(--dsw-alias-bg-base, #111418);
  --wfc-text: var(--dsw-alias-label-primary, #e8eaf0);
  --wfc-muted: var(--dsw-alias-label-secondary, #9aa3b2);
  --wfc-accent: var(--dsw-alias-button-info-fill, #4d7cff);
  --wfc-success: var(--dsw-alias-state-success-primary, #3aa675);
  --wfc-warn: var(--dsw-alias-state-warn-primary, #d99a2b);
  --wfc-danger: var(--dsw-alias-state-error-primary, #e5604d);
  height: 100%;
  min-height: 0;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  container-type: inline-size;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--wfc-base);
  color: var(--wfc-text);
  font-size: 13px;
  line-height: 1.45;
}

.workflow-canvas *,
.workflow-canvas *::before,
.workflow-canvas *::after {
  box-sizing: border-box;
}

.wfc-toolbar {
  flex: none;
  min-height: 48px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  row-gap: 6px;
  padding: 8px 12px;
  background: var(--wfc-surface);
  border-bottom: 1px solid var(--wfc-border);
}

.wfc-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 650;
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.wfc-brand-mark {
  width: 22px;
  height: 22px;
  display: grid;
  place-items: center;
  border-radius: 7px;
  background: var(--wfc-accent);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}

.wfc-brand-sub {
  color: var(--wfc-muted);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding-left: 2px;
}

.wfc-name {
  width: min(260px, 28vw);
  min-width: 120px;
  padding: 6px 9px;
  border-radius: 7px;
  border: 1px solid var(--wfc-border);
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font: inherit;
  font-weight: 550;
  outline: none;
}

.wfc-name:focus {
  border-color: var(--wfc-accent);
}

.wfc-app-select {
  width: min(190px, 20vw);
  min-width: 110px;
  padding: 6px 8px;
  border-radius: 7px;
  border: 1px solid var(--wfc-border);
  background: var(--wfc-surface);
  color: var(--wfc-text);
  font: inherit;
  font-size: 12px;
  outline: none;
}

.wfc-app-select:focus {
  border-color: var(--wfc-accent);
}

.wfc-app-select:disabled {
  opacity: 0.6;
}

.wfc-toolbar-spacer {
  flex: 1;
}

.wfc-history {
  display: flex;
  flex: none;
  gap: 7px;
}

.wfc-toolbar-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  min-width: 0;
}

@container (max-width: 1100px) {
  .wfc-toolbar-actions {
    flex: 1 1 100%;
  }
}

.wfc-status {
  color: var(--wfc-muted);
  font-size: 11px;
  white-space: nowrap;
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wfc-btn {
  appearance: none;
  border: 1px solid var(--wfc-border-strong);
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  border-radius: 7px;
  padding: 5px 9px;
  font: inherit;
  font-size: 12px;
  line-height: 1.2;
  cursor: pointer;
  white-space: nowrap;
}

.wfc-btn.is-icon {
  padding: 4px 8px;
  font-size: 15px;
  line-height: 1.1;
}

.wfc-btn:hover:not(:disabled) {
  border-color: var(--wfc-accent);
}

.wfc-btn:disabled {
  opacity: 0.5;
  cursor: default;
}

.wfc-btn.is-danger {
  color: var(--wfc-danger);
}

.wfc-btn.is-danger:hover:not(:disabled) {
  border-color: var(--wfc-danger);
}

.wfc-btn.is-primary {
  background: var(--dsw-alias-button-primary-fill, #e8eaf0);
  border-color: transparent;
  color: var(--dsw-alias-label-primary-foreground, #111418);
  font-weight: 600;
  padding-inline: 16px;
}

.wfc-btn.is-primary:hover:not(:disabled) {
  background: var(--dsw-alias-button-primary-hover, #d5d8de);
  border-color: transparent;
}

.wfc-btn.is-ghost {
  border-color: transparent;
  background: transparent;
  color: var(--wfc-muted);
  padding: 3px 6px;
}

.wfc-main {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 176px minmax(0, 1fr) 308px;
}

@container (max-width: 940px) {
  .wfc-main {
    grid-template-columns: 148px minmax(0, 1fr) 252px;
  }

  .wfc-brand-sub {
    display: none;
  }

  .wfc-palette {
    padding: 10px 7px;
  }

  .wfc-palette-item {
    gap: 6px;
    padding: 6px 7px;
  }
}

.wfc-palette {
  min-height: 0;
  overflow: auto;
  padding: 12px 10px;
  background: var(--wfc-surface);
  border-right: 1px solid var(--wfc-border);
}

.wfc-section-title {
  margin: 2px 4px 9px;
  color: var(--wfc-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.wfc-palette-item {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 8px;
  padding: 8px 9px;
  border: 1px solid var(--wfc-border);
  border-radius: 9px;
  background: var(--wfc-surface-2);
  cursor: grab;
  user-select: none;
}

.wfc-palette-item:hover {
  border-color: var(--wfc-border-strong);
}

.wfc-palette-item:focus-visible {
  outline: 2px solid var(--wfc-accent);
  outline-offset: 1px;
}

.wfc-palette-item:active {
  cursor: grabbing;
}

.wfc-palette-glyph {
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

.wfc-palette-start .wfc-palette-glyph {
  background: var(--wfc-success);
}

.wfc-palette-llm .wfc-palette-glyph {
  background: var(--wfc-accent);
}

.wfc-palette-template-transform .wfc-palette-glyph {
  background: var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff);
  font-size: 8px;
}

.wfc-palette-if-else .wfc-palette-glyph {
  background: var(--wfc-warn);
  font-size: 9px;
}

.wfc-palette-variable-assigner .wfc-palette-glyph {
  background: var(--wfc-success);
  font-size: 8px;
}

.wfc-palette-code .wfc-palette-glyph {
  background: var(--wfc-accent);
  font-size: 8px;
}

.wfc-palette-http .wfc-palette-glyph {
  background: var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff);
  font-size: 8px;
}

.wfc-palette-agent .wfc-palette-glyph {
  background: var(--wfc-accent);
  font-size: 8px;
}

.wfc-palette-knowledge-retrieval .wfc-palette-glyph {
  background: var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff);
  font-size: 8px;
}

.wfc-palette-end .wfc-palette-glyph {
  background: var(--dsw-alias-state-idle-primary, #8b93a7);
}

.wfc-palette-answer .wfc-palette-glyph {
  background: var(--wfc-success);
  font-size: 8px;
}

.wfc-palette-section-title {
  margin-top: 12px;
  font-size: 10px;
  opacity: 0.85;
}

.wfc-palette-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.wfc-palette-text strong {
  font-size: 12px;
  font-weight: 600;
}

.wfc-palette-text small {
  color: var(--wfc-muted);
  font-size: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wfc-palette-hint {
  margin: 14px 4px 0;
  color: var(--wfc-muted);
  font-size: 11px;
  line-height: 1.6;
}

.wfc-canvas {
  position: relative;
  min-width: 0;
  min-height: 0;
  height: 100%;
  background: var(--wfc-base);
}

.wfc-canvas .react-flow {
  width: 100%;
  height: 100%;
}

.wfc-canvas .react-flow__pane {
  cursor: grab;
}

.wfc-canvas .react-flow__edge-path {
  stroke: var(--wfc-border-strong);
  stroke-width: 1.6;
}

.wfc-canvas .react-flow__edge.selected .react-flow__edge-path {
  stroke: var(--wfc-accent);
}

.wfc-canvas .react-flow__connection-path {
  stroke: var(--wfc-accent);
  stroke-width: 1.6;
}

.wfc-canvas .react-flow__controls {
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--wfc-border);
}

.wfc-canvas .react-flow__controls-button {
  background: var(--wfc-surface);
  color: var(--wfc-text);
  border-bottom: 1px solid var(--wfc-border);
  fill: currentColor;
}

.wfc-canvas .react-flow__controls-button:hover {
  background: var(--wfc-surface-2);
}

.wfc-canvas .react-flow__controls-button svg {
  fill: currentColor;
}

.wfc-canvas .react-flow__minimap {
  background: var(--wfc-surface);
  border: 1px solid var(--wfc-border);
  border-radius: 8px;
  overflow: hidden;
}

.wfc-canvas .react-flow__attribution {
  background: transparent;
  font-size: 9px;
  opacity: 0.65;
}

.wfc-canvas .react-flow__attribution a {
  color: var(--wfc-muted);
}

.wfc-node {
  width: 220px;
  padding: 9px 10px 10px;
  border: 1px solid var(--wfc-border-strong);
  border-radius: 12px;
  background: var(--wfc-surface);
  color: var(--wfc-text);
  box-shadow: 0 5px 16px rgba(0, 0, 0, 0.18);
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}

.wfc-node.is-selected {
  border-color: var(--wfc-accent);
  box-shadow: 0 0 0 1px var(--wfc-accent), 0 6px 18px rgba(0, 0, 0, 0.22);
}

.wfc-node.is-running {
  border-color: var(--wfc-accent);
  box-shadow: 0 0 0 2px rgba(77, 124, 255, 0.28), 0 6px 18px rgba(0, 0, 0, 0.22);
}

.wfc-node.is-done {
  border-color: var(--wfc-success);
}

.wfc-node.is-error {
  border-color: var(--wfc-danger);
  box-shadow: 0 0 0 2px rgba(229, 96, 77, 0.22), 0 6px 18px rgba(0, 0, 0, 0.22);
}

.wfc-node-runmark {
  flex: none;
  width: 14px;
  height: 14px;
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: #fff;
  font-size: 9px;
  font-weight: 700;
  line-height: 1;
}

.wfc-node-runmark.is-running {
  width: 12px;
  height: 12px;
  border: 2px solid var(--wfc-accent);
  border-top-color: transparent;
  animation: wfc-spin 0.8s linear infinite;
}

.wfc-node-runmark.is-done {
  background: var(--wfc-success);
}

.wfc-node-runmark.is-error {
  background: var(--wfc-danger);
}

@keyframes wfc-spin {
  to {
    transform: rotate(360deg);
  }
}

.wfc-node-head {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 6px;
}

.wfc-node-badge {
  flex: none;
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--node-accent, var(--wfc-accent));
  color: #fff;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.wfc-node-title {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wfc-node-body {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: var(--wfc-muted);
  font-size: 11px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
  min-height: 16px;
}

.wfc-branch-labels {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  margin-top: 4px;
}

.wfc-branch-label {
  font-size: 9px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.02em;
}

.wfc-branch-label.is-true {
  color: var(--wfc-success);
}

.wfc-branch-label.is-false {
  color: var(--wfc-danger);
}

.wfc-class-branches {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 4px;
  margin-right: -10px;
}

.wfc-class-branch {
  position: relative;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  min-height: 14px;
}

.wfc-class-branch > .wfc-branch-label {
  max-width: 190px;
  padding-right: 16px;
  overflow: hidden;
  color: var(--node-accent, var(--wfc-accent));
  text-overflow: ellipsis;
  white-space: nowrap;
}

.workflow-canvas .react-flow__handle.wfc-handle-class {
  top: 50%;
  right: -4px;
  transform: translateY(-50%);
}

.workflow-canvas .react-flow__handle.wfc-handle {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--wfc-surface);
  border: 2px solid var(--node-accent, var(--wfc-accent));
}

.workflow-canvas .react-flow__handle.wfc-handle:hover {
  background: var(--node-accent, var(--wfc-accent));
}

.workflow-canvas .react-flow__handle.wfc-handle-true {
  top: calc(100% - 34px);
}

.workflow-canvas .react-flow__handle.wfc-handle-false {
  top: calc(100% - 16px);
}

.wfc-inspector {
  min-height: 0;
  overflow: auto;
  padding: 12px;
  background: var(--wfc-surface);
  border-left: 1px solid var(--wfc-border);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wfc-inspector-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.wfc-inspector-head-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  flex-wrap: wrap;
  margin-left: auto;
}

.wfc-inspector-head .wfc-btn-run-to {
  padding: 3px 8px;
  font-size: 11px;
  white-space: nowrap;
}

.wfc-kind-pill {
  display: inline-flex;
  align-items: center;
  padding: 2px 7px;
  border-radius: 5px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #fff;
}

.wfc-kind-start {
  background: var(--wfc-success);
}

.wfc-kind-llm {
  background: var(--wfc-accent);
}

.wfc-kind-end {
  background: var(--dsw-alias-state-idle-primary, #8b93a7);
}

.wfc-kind-answer {
  background: var(--wfc-success);
}

.wfc-kind-knowledge-retrieval {
  background: var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff);
}

.wfc-link-danger {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--wfc-danger);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
  padding: 2px 4px;
}

.wfc-link-danger:hover {
  text-decoration: underline;
}

.wfc-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.wfc-field > span {
  color: var(--wfc-muted);
  font-size: 11px;
  font-weight: 550;
}

.wfc-field > small {
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 1.5;
}

.wfc-field input,
.wfc-field textarea,
.wfc-field select {
  width: 100%;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  padding: 7px 9px;
  font: inherit;
  font-size: 12px;
  line-height: 1.5;
  outline: none;
  resize: vertical;
}

.wfc-field select {
  resize: none;
  padding-right: 4px;
}

.wfc-field textarea {
  min-height: 68px;
}

.wfc-field textarea.wfc-code-input {
  min-height: 200px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px;
  line-height: 1.55;
  tab-size: 2;
  white-space: pre;
  overflow: auto;
}

.wfc-msg-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.wfc-msg {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 8px;
  background: var(--wfc-surface-2);
}

.wfc-msg-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.wfc-field .wfc-msg-role {
  width: auto;
  min-width: 84px;
  padding: 4px 8px;
  font-size: 11px;
}

.wfc-msg-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 2px;
}

.wfc-btn.wfc-msg-action {
  padding: 2px 5px;
  font-size: 11px;
  line-height: 1.3;
}

.wfc-btn.wfc-msg-mode {
  margin-right: auto;
  padding: 2px 7px;
  font-size: 11px;
  line-height: 1.3;
}

.wfc-field .wfc-msg textarea {
  min-height: 56px;
}

.wfc-msg-add {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.wfc-msg-add .wfc-btn {
  font-size: 11px;
}

.wfc-jinja2 {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 4px;
  padding: 8px;
  border: 1px dashed var(--wfc-border-strong);
  border-radius: 8px;
  background: var(--wfc-surface-2);
}

.wfc-jinja2-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.wfc-jinja2-head > strong {
  color: var(--wfc-text);
  font-size: 12px;
  font-weight: 600;
}

.wfc-jinja2-head .wfc-btn {
  padding: 2px 6px;
  font-size: 11px;
  line-height: 1.3;
}

.wfc-jinja2 > small {
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 1.5;
}

.wfc-jinja2-row {
  display: grid;
  grid-template-columns: minmax(70px, 0.7fr) minmax(0, 1.6fr) auto;
  align-items: center;
  gap: 4px;
}

.wfc-field .wfc-jinja2-row input {
  min-width: 0;
  padding: 4px 6px;
  font-size: 11px;
}

.wfc-btn.wfc-jinja2-remove {
  padding: 2px 5px;
  font-size: 11px;
  line-height: 1.3;
}

.wfc-jinja2-empty {
  color: var(--wfc-muted);
  font-size: 11px;
  line-height: 1.5;
}

.wfc-context-editor {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 8px;
  background: var(--wfc-surface-2);
}

.wfc-context-editor > small {
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 1.5;
}

.wfc-context-editor > small.wfc-context-warn {
  color: var(--dsw-alias-state-warning-primary, #e0a458);
}

.wfc-context-editor .wfc-msg-add .wfc-btn {
  font-size: 11px;
}

.wfc-output-editor {
  gap: 6px;
}

.wfc-output-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.wfc-output-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface-2);
}

.wfc-output-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 104px;
  gap: 4px;
  align-items: center;
}

.wfc-field .wfc-output-head > input,
.wfc-field .wfc-output-head > select,
.wfc-field .wfc-output-item > input {
  min-width: 0;
  padding: 4px 6px;
  font-size: 11px;
}

.wfc-output-actions {
  display: flex;
  justify-content: flex-end;
  gap: 2px;
}

.wfc-output-actions .wfc-btn {
  padding: 1px 5px;
  font-size: 10px;
    line-height: 1.3;
}

.wfc-output-empty {
  margin: 0;
  color: var(--wfc-muted);
  font-size: 11px;
  line-height: 1.5;
}

.wfc-output-editor > small {
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 1.5;
}

.wfc-classifier-editor,
.wfc-extractor-editor {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wfc-classifier-editor > .wfc-inspector-hint,
.wfc-extractor-editor > .wfc-inspector-hint {
  margin: 0;
}

.wfc-classifier-list,
.wfc-extractor-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.wfc-classifier-item,
.wfc-extractor-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 7px;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface-2);
}

.wfc-classifier-head,
.wfc-extractor-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.wfc-classifier-head > strong,
.wfc-extractor-head > strong {
  color: var(--wfc-muted);
  font-size: 10px;
  font-weight: 600;
}

.wfc-classifier-actions,
.wfc-extractor-actions {
  display: flex;
  align-items: center;
  gap: 2px;
}

.wfc-classifier-actions .wfc-btn,
.wfc-extractor-actions .wfc-btn {
  padding: 1px 5px;
  font-size: 10px;
  line-height: 1.3;
}

.wfc-classifier-field,
.wfc-extractor-field {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.wfc-classifier-field > span,
.wfc-extractor-field > span {
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-field .wfc-classifier-field > input,
.wfc-field .wfc-classifier-field > textarea,
.wfc-field .wfc-extractor-field > input,
.wfc-field .wfc-extractor-field > textarea,
.wfc-field .wfc-extractor-field > select {
  min-height: 0;
  padding: 4px 6px;
  font-size: 11px;
}

.wfc-field .wfc-classifier-field > textarea,
.wfc-field .wfc-extractor-field > textarea {
  min-height: 44px;
}

.wfc-extractor-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 128px;
  gap: 5px;
}

.wfc-extractor-field > small {
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 1.5;
}

.wfc-aggregator-editor {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wfc-aggregator-editor > .wfc-inspector-hint {
  margin: 0;
}

.wfc-aggregator-groups {
  gap: 8px;
}

.wfc-aggregator-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 7px;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface-2);
}

.wfc-aggregator-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  color: var(--wfc-muted);
  font-size: 11px;
  font-weight: 550;
}

.wfc-aggregator-group-head .wfc-btn {
  padding: 1px 5px;
  font-size: 10px;
  line-height: 1.3;
}

.wfc-field .wfc-aggregator-group > input {
  min-width: 0;
  padding: 4px 6px;
  font-size: 11px;
}

.wfc-agg-var-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.wfc-agg-var-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.wfc-field .wfc-agg-var-row > input {
  flex: 1;
  min-width: 0;
  padding: 4px 6px;
  font-size: 11px;
}

.wfc-agg-var-actions {
  display: flex;
  flex-shrink: 0;
  gap: 1px;
}

.wfc-agg-var-actions .wfc-btn {
  padding: 1px 4px;
  font-size: 10px;
  line-height: 1.3;
}

.wfc-document-editor {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wfc-document-editor > .wfc-inspector-hint {
  margin: 0;
}

.wfc-list-editor {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wfc-list-editor > .wfc-inspector-hint {
  margin: 0;
}

.wfc-list-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.wfc-list-conditions {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.wfc-list-condition {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 4px;
  padding: 6px;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface-2);
}

.wfc-field.wfc-list-cond-field {
  flex: 1 1 105px;
  min-width: 96px;
  gap: 2px;
}

.wfc-field.wfc-list-cond-field > span {
  font-size: 10px;
}

.wfc-field.wfc-list-cond-field input,
.wfc-field.wfc-list-cond-field select {
  min-width: 0;
  padding: 4px 6px;
  font-size: 11px;
}

.wfc-list-cond-remove {
  flex: 0 0 auto;
  padding: 2px 6px;
  font-size: 10px;
}

.wfc-list-order-fields {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 5px;
  align-items: end;
}

.wfc-list-hint {
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 1.5;
}

.wfc-tool-catalog {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface-2);
}

.wfc-tool-catalog > span {
  color: var(--wfc-muted);
  font-size: 10px;
  font-weight: 600;
}

.wfc-tool-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.wfc-tool-chip {
  padding: 3px 7px;
  border: 1px solid var(--wfc-border);
  border-radius: 999px;
  background: var(--wfc-surface);
  color: var(--wfc-text);
  font-size: 10px;
  line-height: 1.4;
  cursor: pointer;
}

.wfc-tool-chip:hover {
  border-color: var(--wfc-accent, var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff));
}

.wfc-tool-chip.is-active {
  border-color: var(--wfc-accent, var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff));
  background: var(--wfc-accent-soft, rgba(77, 124, 255, 0.12));
}

.wfc-tool-catalog > small {
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 1.5;
}

.wfc-iteration-child-bar {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 8px;
  background: var(--wfc-surface-2);
  margin-bottom: 4px;
}

.wfc-iteration-child-bar .wfc-btn {
  align-self: flex-start;
}

.wfc-iteration-child-bar .wfc-inspector-hint {
  margin: 0;
}

.wfc-iteration-editor {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.wfc-iteration-editor > .wfc-inspector-hint {
  margin: 0;
}

.wfc-iteration-body-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.wfc-iteration-body-row {
  display: flex;
  align-items: flex-start;
  gap: 4px;
  padding: 5px 6px;
  border: 1px solid var(--wfc-border);
  border-radius: 6px;
  background: var(--wfc-surface-2);
}

.wfc-iteration-step-index {
  flex: 0 0 auto;
  min-width: 13px;
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 22px;
  text-align: center;
}

.wfc-iteration-step-tag {
  flex: 0 0 auto;
  padding: 0 3px;
  border-radius: 3px;
  background: var(--wfc-accent);
  color: #fff;
  font-size: 8px;
  font-weight: 700;
  line-height: 16px;
  margin-top: 3px;
}

.wfc-iteration-step-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11px;
  line-height: 22px;
}

.wfc-iteration-step-actions {
  flex: 0 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 2px;
  max-width: 58%;
}

.wfc-iteration-step-btn {
  padding: 1px 4px;
  border: 1px solid var(--wfc-border);
  border-radius: 4px;
  background: var(--wfc-surface);
  color: var(--wfc-text);
  font-size: 9px;
  line-height: 1.6;
  cursor: pointer;
}

.wfc-iteration-step-btn:disabled {
  opacity: 0.35;
  cursor: default;
}

.wfc-iteration-step-btn.is-danger {
  color: var(--wfc-danger);
}

.wfc-iteration-add {
  width: 100%;
}

.wfc-iteration-output-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 6px;
  align-items: end;
}

.wfc-iteration-output-row > .wfc-field {
  margin: 0;
}

.wfc-branch-chip.is-iteration {
  color: var(--wfc-accent);
}

.wfc-branch-chip.is-loop {
  color: var(--wfc-warn);
}

.wfc-loop-editor {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.wfc-loop-editor > .wfc-inspector-hint {
  margin: 0;
}

.wfc-loop-variables {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.wfc-loop-variable {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 6px;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface-2);
}

.wfc-loop-variable-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-loop-variable-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(105px, 1fr));
  gap: 5px;
  align-items: end;
}

.wfc-loop-variable-grid > .wfc-field {
  margin: 0;
  min-width: 0;
}

.wfc-loop-variable-grid > .wfc-field > span {
  font-size: 10px;
}

.wfc-loop-variable-grid input,
.wfc-loop-variable-grid select {
  min-width: 0;
  padding: 4px 6px;
  font-size: 11px;
}

.wfc-loop-variable-value {
  grid-column: 1 / -1;
}

.wfc-loop-editor > .wfc-field > small {
  display: block;
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 1.5;
}

.wfc-classifier-classes > small,
.wfc-extractor-params > small {
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 1.5;
}

.wfc-check {
  flex-direction: row;
  align-items: center;
  gap: 7px;
}

.wfc-field.wfc-check > input[type="checkbox"] {
  width: auto;
  margin: 0;
  padding: 0;
}

.wfc-field.wfc-check > span {
  color: var(--wfc-text);
  font-size: 12px;
  font-weight: 500;
}

.wfc-schema-tabs {
  display: flex;
  gap: 4px;
}

.wfc-btn.is-ghost.is-active {
  border-color: var(--wfc-accent);
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
}

.wfc-schema-editor {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.wfc-schema-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 8px;
  background: var(--wfc-surface-2);
}

.wfc-schema-row-main {
  display: flex;
  align-items: center;
  gap: 6px;
}

.wfc-field .wfc-schema-row-main > input {
  flex: 1;
  min-width: 0;
}

.wfc-field .wfc-schema-row-main > select {
  width: 92px;
  flex: none;
  padding: 7px 4px;
}

.wfc-btn.wfc-schema-remove {
  flex: none;
}

.wfc-schema-row-sub {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.wfc-schema-required {
  display: flex;
  align-items: center;
  flex: none;
  gap: 4px;
  color: var(--wfc-muted);
  font-size: 11px;
  white-space: nowrap;
}

.wfc-field .wfc-schema-required input[type="checkbox"] {
  width: auto;
  margin: 0;
  padding: 0;
}

.wfc-field .wfc-schema-row-sub > input.wfc-schema-desc {
  flex: 1;
  min-width: 120px;
}

.wfc-field .wfc-schema-enum {
  width: 100%;
}

.wfc-schema-error {
  margin: 0;
  color: var(--wfc-danger);
  font-size: 10px;
  line-height: 1.5;
  word-break: break-word;
}

.wfc-schema-unsupported {
  margin: 0;
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 1.5;
}

.wfc-field input:focus,
.wfc-field textarea:focus,
.wfc-field select:focus {
  border-color: var(--wfc-accent);
}

.wfc-node-id {
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 1.5;
  word-break: break-all;
}

.wfc-node-id code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  color: var(--wfc-text);
}

.wfc-condition {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 8px;
  background: var(--wfc-surface-2);
  margin-bottom: 8px;
}

.wfc-condition-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  color: var(--wfc-muted);
  font-size: 11px;
  font-weight: 600;
}

.wfc-model-note {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 8px 10px;
  border: 1px solid var(--wfc-border);
  border-radius: 8px;
  background: var(--wfc-surface-2);
}

.wfc-model-note > span {
  color: var(--wfc-muted);
  font-size: 11px;
}

.wfc-model-note > strong {
  font-size: 12px;
  font-weight: 600;
  word-break: break-word;
}

.wfc-model-note > small {
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-inspector-empty,
.wfc-inspector-hint {
  margin: 4px 0;
  color: var(--wfc-muted);
  font-size: 12px;
  line-height: 1.7;
}

.wfc-vars {
  flex: none;
  border: 1px solid var(--wfc-border);
  border-radius: 8px;
  background: var(--wfc-surface-2);
  overflow: hidden;
}

.wfc-vars > summary {
  padding: 7px 9px;
  color: var(--wfc-text);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  list-style: none;
}

.wfc-vars > summary::-webkit-details-marker {
  display: none;
}

.wfc-vars > summary::before {
  content: '\u25B8';
  display: inline-block;
  margin-right: 5px;
  color: var(--wfc-muted);
  transition: transform 0.12s ease;
}

.wfc-vars[open] > summary::before {
  transform: rotate(90deg);
}

.wfc-vars[open] > summary {
  border-bottom: 1px solid var(--wfc-border);
}

.wfc-vars-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
  max-height: 220px;
  overflow: auto;
  padding: 6px;
}

.wfc-var-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1px;
  width: 100%;
  padding: 5px 6px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--wfc-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.wfc-var-item:hover {
  background: var(--wfc-surface);
  border-color: var(--wfc-border);
}

.wfc-var-item code {
  color: var(--wfc-accent);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  word-break: break-all;
}

.wfc-var-item span {
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-banner {
  padding: 7px 10px;
  border-radius: 7px;
  border: 1px solid var(--wfc-border-strong);
  background: var(--wfc-surface-2);
  font-size: 12px;
  line-height: 1.5;
  word-break: break-word;
}

.wfc-banner.is-warning {
  margin: 8px 12px 0;
  border-color: var(--wfc-warn);
  color: var(--wfc-warn);
}

.wfc-banner.is-error {
  border-color: var(--wfc-danger);
  color: var(--wfc-danger);
  margin-bottom: 8px;
}

.wfc-run {
  flex: none;
  height: 196px;
  min-height: 120px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 14px 10px;
  background: var(--wfc-surface);
  border-top: 1px solid var(--wfc-border);
}

.wfc-run-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--wfc-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.wfc-run-head-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  text-transform: none;
  letter-spacing: 0;
  font-weight: 500;
}

.wfc-run-status {
  color: var(--wfc-muted);
  font-size: 11px;
}

.wfc-run-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding-right: 2px;
}

.wfc-run-empty {
  color: var(--wfc-muted);
  font-size: 12px;
  padding: 8px 2px;
}

.wfc-history-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.wfc-history-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 5px 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 6px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font: inherit;
  font-size: 11px;
  text-align: left;
  cursor: pointer;
}

.wfc-history-item:hover {
  border-color: var(--wfc-border-strong);
}

.wfc-history-item.is-active {
  border-color: var(--wfc-accent);
}

.wfc-history-status {
  flex: none;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 600;
}

.wfc-history-status.is-success {
  color: var(--wfc-success);
  background: rgba(58, 166, 117, 0.12);
}

.wfc-history-status.is-error {
  color: var(--wfc-danger);
  background: rgba(229, 96, 77, 0.12);
}

.wfc-history-time,
.wfc-history-ms {
  flex: none;
  color: var(--wfc-muted);
  font-variant-numeric: tabular-nums;
}

.wfc-history-preview {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wfc-run-output-label {
  margin-bottom: 4px;
  color: var(--wfc-muted);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.wfc-preview-note {
  margin-bottom: 5px;
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-run-output {
  margin-bottom: 8px;
  padding: 8px 10px;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface-2);
  font-size: 12px;
  line-height: 1.65;
  white-space: pre-wrap;
  word-break: break-word;
}

.wfc-run-citations {
  margin-bottom: 8px;
  padding: 7px 10px;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font-size: 11px;
  line-height: 1.55;
  word-break: break-word;
}

.wfc-run-citations > span {
  display: block;
  margin-bottom: 2px;
  color: var(--wfc-muted);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.wfc-run-outputs {
  margin-bottom: 8px;
}

.wfc-run-outputs pre {
  margin: 0;
  padding: 8px 10px;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
}

.wfc-run-live {
  min-height: 34px;
}

.wfc-run-reasoning {
  margin-bottom: 8px;
  padding: 8px 10px;
  border: 1px dashed var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface);
  color: var(--wfc-muted);
  font-size: 11.5px;
  line-height: 1.55;
}

.wfc-run-reasoning-label {
  margin-bottom: 4px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.wfc-run-reasoning pre {
  margin: 0;
  max-height: 180px;
  overflow: auto;
  white-space: pre-wrap;
  word-break: break-word;
  font: inherit;
}

.wfc-run-waiting {
  color: var(--wfc-muted);
}

.wfc-caret {
  display: inline-block;
  width: 7px;
  height: 13px;
  margin-left: 2px;
  vertical-align: -2px;
  background: var(--wfc-text);
  animation: wfc-blink 1s steps(2, start) infinite;
}

@keyframes wfc-blink {
  to {
    visibility: hidden;
  }
}

.wfc-run-live-node {
  text-transform: none;
  letter-spacing: 0;
  color: var(--wfc-muted);
}

.wfc-live-nodes {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 2px;
}

.wfc-live-node {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 4px 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 6px;
  background: var(--wfc-surface-2);
  font-size: 11px;
}

.wfc-live-state {
  margin-left: auto;
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-live-node.is-running .wfc-live-state {
  color: var(--wfc-accent);
}

.wfc-live-node.is-running .wfc-step-dot {
  animation: wfc-pulse 1s ease-in-out infinite;
}

@keyframes wfc-pulse {
  50% {
    opacity: 0.35;
  }
}

.wfc-steps {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.wfc-step {
  border: 1px solid var(--wfc-border);
  border-radius: 6px;
  background: var(--wfc-surface-2);
}

.wfc-step > summary {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 8px;
  cursor: pointer;
  font-size: 11px;
  color: var(--wfc-text);
  list-style: none;
}

.wfc-step > summary::-webkit-details-marker {
  display: none;
}

.wfc-step-dot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--wfc-muted);
}

.wfc-step-start {
  background: var(--wfc-success);
}

.wfc-step-llm {
  background: var(--wfc-accent);
}

.wfc-step-end {
  background: var(--dsw-alias-state-idle-primary, #8b93a7);
}

.wfc-step-meta {
  margin-left: auto;
  color: var(--wfc-muted);
  font-size: 10px;
  white-space: nowrap;
}

.wfc-branch-chip {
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

.wfc-branch-chip.is-true {
  color: var(--wfc-success);
}

.wfc-branch-chip.is-false {
  color: var(--wfc-danger);
}

.wfc-branch-chip.is-route {
  color: var(--dsw-alias-state-success-primary, #3aa675);
}

.wfc-step-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 4px 8px 8px;
  border-top: 1px solid var(--wfc-border);
}

.wfc-step-body > div > span {
  display: block;
  margin-bottom: 2px;
  color: var(--wfc-muted);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.wfc-step-body pre {
  margin: 0;
  padding: 5px 7px;
  border-radius: 5px;
  background: var(--wfc-base);
  color: var(--wfc-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
}

.wfc-usage {
  margin-top: 6px;
  color: var(--wfc-muted);
  font-size: 10px;
}

@media (max-width: 1000px) {
  .wfc-main {
    grid-template-columns: 150px minmax(0, 1fr) 250px;
  }

  .wfc-brand-sub {
    display: none;
  }
}

.wfc-monitor-backdrop {
  position: absolute;
  inset: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  background: rgba(4, 6, 10, 0.68);
  backdrop-filter: blur(2px);
}

.wfc-monitor {
  width: min(900px, 96%);
  max-height: 90%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--wfc-border-strong);
  border-radius: 14px;
  background: var(--wfc-surface);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
}

.wfc-monitor-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 16px;
  border-bottom: 1px solid var(--wfc-border);
}

.wfc-monitor-titles {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.wfc-monitor-titles strong {
  font-size: 14px;
  font-weight: 650;
}

.wfc-monitor-titles span {
  color: var(--wfc-muted);
  font-size: 11px;
}

.wfc-monitor-head-actions {
  display: flex;
  flex: none;
  gap: 7px;
}

.wfc-monitor-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px 18px;
}

.wfc-monitor-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 10px;
}

.wfc-monitor-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding: 10px 12px;
  border: 1px solid var(--wfc-border);
  border-radius: 10px;
  background: var(--wfc-surface-2);
}

.wfc-monitor-card > span {
  color: var(--wfc-muted);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.wfc-monitor-card > strong {
  font-size: 20px;
  font-weight: 700;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}

.wfc-monitor-card > small {
  color: var(--wfc-muted);
  font-size: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wfc-monitor-section-title {
  margin-top: 4px;
  color: var(--wfc-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.wfc-monitor-apps,
.wfc-monitor-recent {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.wfc-monitor-app-row {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) 52px 62px 74px 78px minmax(0, 1.2fr);
  gap: 8px;
  align-items: center;
  padding: 5px 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 6px;
  background: var(--wfc-surface-2);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}

.wfc-monitor-app-row.is-head {
  padding-top: 0;
  padding-bottom: 0;
  border-color: transparent;
  background: transparent;
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-monitor-app-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
}

.wfc-monitor-recent-row {
  display: grid;
  grid-template-columns: auto minmax(0, 0.9fr) auto minmax(0, 1.8fr);
  gap: 8px;
  align-items: center;
  padding: 5px 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 6px;
  background: var(--wfc-surface-2);
  font-size: 11px;
}

.wfc-monitor-recent-app {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
}

.wfc-monitor-recent-time {
  color: var(--wfc-muted);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.wfc-monitor-recent-preview {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--wfc-muted);
}

.wfc-single {
  width: min(560px, 92%);
  max-height: 90%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--wfc-border-strong);
  border-radius: 14px;
  background: var(--wfc-surface);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
}

.wfc-single-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px 16px;
  overflow: auto;
}

.wfc-single-body textarea {
  padding: 6px 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font: inherit;
  font-size: 12px;
  line-height: 1.5;
  resize: vertical;
  outline: none;
}

.wfc-single-body textarea:focus {
  border-color: var(--wfc-accent);
}

.wfc-single-actions {
  display: flex;
  justify-content: flex-end;
}

@container (max-width: 760px) {
  .wfc-monitor {
    width: 98%;
  }

  .wfc-monitor-app-row {
    grid-template-columns: minmax(0, 1.4fr) 40px 56px 64px 64px minmax(0, 1fr);
    gap: 6px;
  }
}

.wfc-kb {
  width: min(1000px, 96%);
  max-height: 90%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--wfc-border-strong);
  border-radius: 14px;
  background: var(--wfc-surface);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
}

.wfc-kb-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px 18px;
  overflow: hidden;
}

.wfc-kb-layout {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 230px minmax(0, 1fr);
  gap: 14px;
}

.wfc-kb-side {
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 12px;
  border-right: 1px solid var(--wfc-border);
}

.wfc-kb-create {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.wfc-kb-create input,
.wfc-kb-form input,
.wfc-kb-form textarea,
.wfc-kb-query input {
  padding: 6px 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font: inherit;
  font-size: 12px;
  outline: none;
}

.wfc-kb-create input:focus,
.wfc-kb-form input:focus,
.wfc-kb-form textarea:focus,
.wfc-kb-query input:focus {
  border-color: var(--wfc-accent);
}

.wfc-kb-list {
  flex: 1;
  min-height: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.wfc-kb-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  width: 100%;
  padding: 7px 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.wfc-kb-item:hover {
  border-color: var(--wfc-border-strong);
}

.wfc-kb-item.is-active {
  border-color: var(--wfc-accent);
}

.wfc-kb-item-name {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 600;
}

.wfc-kb-item-meta {
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-kb-main {
  min-height: 0;
  overflow: auto;
  padding-right: 2px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.wfc-kb-detail-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.wfc-kb-detail-titles {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.wfc-kb-detail-titles strong {
  font-size: 14px;
}

.wfc-kb-detail-titles span,
.wfc-kb-detail-titles small {
  color: var(--wfc-muted);
  font-size: 11px;
}

.wfc-kb-section-title {
  margin-top: 4px;
  color: var(--wfc-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.wfc-kb-docs {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.wfc-kb-doc {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 6px;
  background: var(--wfc-surface-2);
}

.wfc-kb-doc-info {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.wfc-kb-doc-info strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11px;
}

.wfc-kb-doc-info small {
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-kb-form {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.wfc-kb-form-tools {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.wfc-kb-form-tools > span {
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-kb-form textarea {
  resize: vertical;
  line-height: 1.5;
}

.wfc-kb-form .wfc-btn {
  align-self: flex-start;
}

.wfc-kb-query {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
}

.wfc-kb-query > input {
  flex: 1;
  min-width: 170px;
}

.wfc-kb-topk {
  display: flex;
  align-items: center;
  gap: 5px;
  color: var(--wfc-muted);
  font-size: 11px;
}

.wfc-kb-topk input {
  width: 58px;
}

.wfc-kb-results {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 2px;
}

.wfc-kb-result-meta {
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-kb-hit {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 8px 10px;
  border: 1px solid var(--wfc-border);
  border-radius: 8px;
  background: var(--wfc-surface-2);
}

.wfc-kb-hit-head {
  display: flex;
  align-items: center;
  gap: 7px;
}

.wfc-kb-hit-rank {
  color: var(--wfc-accent);
  font-size: 11px;
  font-weight: 700;
}

.wfc-kb-hit-head strong {
  font-size: 12px;
}

.wfc-kb-hit-meta {
  margin-left: auto;
  color: var(--wfc-muted);
  font-size: 10px;
  white-space: nowrap;
}

.wfc-kb-hit-text {
  color: var(--wfc-text);
  font-size: 11px;
  line-height: 1.65;
  white-space: pre-wrap;
  word-break: break-word;
}

@container (max-width: 820px) {
  .wfc-kb {
    width: 98%;
  }

  .wfc-kb-layout {
    grid-template-columns: 190px minmax(0, 1fr);
  }
}

/* Error handling: retry / default-value / fail-branch */
.workflow-canvas .react-flow__handle.wfc-handle-error {
  border-color: var(--dsw-alias-state-warning-primary, #e59a3a);
}

.workflow-canvas .react-flow__handle.wfc-handle-error:hover {
  background: var(--dsw-alias-state-warning-primary, #e59a3a);
}

.wfc-fail-branch-label {
  position: absolute;
  left: 50%;
  bottom: -19px;
  transform: translateX(-50%);
  color: var(--dsw-alias-state-warning-primary, #e59a3a);
  font-size: 9px;
  font-weight: 700;
  line-height: 1.2;
  pointer-events: none;
}

.wfc-error-editor {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--wfc-border);
}

.wfc-error-title {
  color: var(--wfc-text);
  font-size: 12px;
  font-weight: 700;
}

.wfc-error-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.wfc-error-grid .wfc-field {
  min-width: 0;
}

.wfc-error-defaults {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 8px;
  background: var(--wfc-surface-2);
}

.wfc-error-subtitle {
  color: var(--wfc-text);
  font-size: 11px;
  font-weight: 650;
}

.wfc-error-default-row {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.wfc-error-default-row > input,
.wfc-error-default-row > select {
  min-width: 0;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface);
  color: var(--wfc-text);
  padding: 6px 8px;
  font: inherit;
  font-size: 11px;
  line-height: 1.4;
  outline: none;
  flex: 1;
}

.wfc-error-default-row > select {
  flex: none;
  width: 92px;
  padding-right: 2px;
}

.wfc-error-default-key {
  flex: none;
  min-width: 64px;
  color: var(--wfc-text);
  font-size: 11px;
  font-weight: 650;
}

.wfc-error-default-type {
  flex: none;
  color: var(--wfc-muted);
  font-size: 9px;
}

.wfc-btn.wfc-error-default-remove {
  flex: none;
  padding: 4px 6px;
  font-size: 10px;
}

.wfc-live-node.is-error {
  border-color: var(--wfc-danger);
}

.wfc-live-node.is-error .wfc-live-state {
  color: var(--wfc-danger);
}

.wfc-branch-chip.is-fallback-default {
  color: var(--dsw-alias-state-warning-primary, #e59a3a);
}

.wfc-branch-chip.is-fallback-fail {
  color: #e59a3a;
}

.wfc-branch-chip.is-retry {
  color: var(--wfc-muted);
}

.wfc-schema-ai {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* LLM model variables / environment variables */
.wfc-model-source {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.wfc-env-modal {
  width: min(760px, 96%);
}

.wfc-env-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 225px minmax(0, 1fr);
  gap: 14px;
  padding: 14px 16px 18px;
  overflow: auto;
}

.wfc-env-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.wfc-env-list .wfc-btn {
  width: 100%;
  margin-top: 4px;
}

.wfc-env-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 8px 9px;
  border: 1px solid var(--wfc-border);
  border-radius: 8px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  text-align: left;
  cursor: pointer;
  font: inherit;
}

.wfc-env-item strong {
  max-width: 100%;
  font-size: 12px;
  font-weight: 650;
  overflow-wrap: anywhere;
}

.wfc-env-item small {
  max-width: 100%;
  color: var(--wfc-muted);
  font-size: 10px;
  overflow-wrap: anywhere;
}

.wfc-env-item.is-active {
  border-color: var(--wfc-accent);
  box-shadow: 0 0 0 1px var(--wfc-accent);
}

.wfc-env-form {
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-width: 0;
}

.wfc-env-danger-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 2px;
  padding-top: 10px;
  border-top: 1px solid var(--wfc-border);
}

.wfc-env-danger-row .wfc-inspector-hint {
  flex: 1;
  margin: 0;
}

@media (max-width: 720px) {
  .wfc-env-body {
    grid-template-columns: 1fr;
  }
}
`;var um=["start","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent","tool","iteration","loop","loop-end","question-classifier","parameter-extractor","variable-aggregator","document-extractor","list-operator","knowledge-retrieval"],yc=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],dm=["system","user","assistant"];var fm=["string","number","boolean","array[string]","array[number]","array[object]","array[boolean]"];var pm=["string","number","boolean","file"],jr=["contains","not contains","start with","end with","is","is not","empty","not empty","in","not in"],Xs=["=","\u2260","<",">","\u2265","\u2264"],QT=[...jr,...Xs],Zs=["name","type","extension","mime_type","url","related_id","transfer_method","size"],mm=["name","extension","mime_type","url","related_id"],vc=["type","transfer_method"],xc=["any","string","number","integer","secret","boolean","object","file","array","array[string]","array[number]","array[object]","array[boolean]","array[file]","array[any]"],hm=50,kc=20,gm=["llm","http","code","agent","tool"],Qs=["llm","template-transform","variable-assigner","code","http","agent","tool","parameter-extractor","variable-aggregator","document-extractor","list-operator","knowledge-retrieval"],Sc=[...Qs,"loop-end"],wm=["string","number","boolean","object","array[string]","array[number]","array[object]","array[boolean]"],Nc=100,bm=["terminated","continue-on-error","remove-abnormal-output"];var _c=100,ym=["string","number","boolean","object","array[string]","array[number]","array[boolean]","array[object]","array[file]"],zt={maxRetries:3,retryIntervalMs:1e3,backoffMultiplier:2,backoffMaxIntervalMs:1e4},vm=["string","number","integer","boolean","object","file","array[string]","array[number]","array[object]","array[boolean]","array[file]"],xm=["GET","POST","PUT","PATCH","DELETE","HEAD"],hk="0.2.0";function ea(e){if(Array.isArray(e.promptMessages)&&e.promptMessages.length>0)return e.promptMessages.map(o=>({role:o.role,text:o.text,...o.editionType?{editionType:o.editionType}:{},...o.jinja2Text!==void 0?{jinja2Text:o.jinja2Text}:{}}));let n=[];typeof e.systemPrompt=="string"&&e.systemPrompt.trim()!==""&&n.push({role:"system",text:e.systemPrompt});let t=typeof e.prompt=="string"&&e.prompt.trim()!==""?e.prompt:"{{input}}";return n.push({role:"user",text:t}),n}function km(e){if(typeof e!="string"||e.trim()==="")return[];try{let n=JSON.parse(e);if(n===null||typeof n!="object"||Array.isArray(n))return[];let t=n.properties;return t===null||typeof t!="object"||Array.isArray(t)?[]:Object.keys(t).slice(0,50)}catch{return[]}}function Sm(){return{version:hk,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u8F93\u51FA"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}function Ec(e){return e==="llm"||e==="agent"||e==="tool"?[{key:"text",type:"string",value:""}]:e==="http"?[{key:"text",type:"string",value:""},{key:"status",type:"number",value:"0"},{key:"headers",type:"object",value:"{}"}]:[]}var a=require("react/jsx-runtime"),Kr="workflowCanvas",Tc="workflow-canvas",Em="application/workflow-canvas-node",Cm=JSON.stringify({type:"object",properties:{result:{type:"string",description:"Model result"}},required:["result"],additionalProperties:!1},null,2),Tm=gm,gk=ym.filter(e=>e!=="array[file]");function ta(e,n,t,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(t,Math.max(n,Math.round(r)))}function Om(e,n,t,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(t,Math.max(n,r))}var wk=/^[A-Za-z_][A-Za-z0-9_]*$/;function dn(e,n,t="MODEL_VAR"){let o=e.replace(/[^A-Za-z0-9_]/g,"_").trim().slice(0,80);o===""&&(o=t),/^[0-9]/.test(o)&&(o=`_${o}`.slice(0,80)),(o===""||!wk.test(o))&&(o=t);let r=o,i=2;for(;n.has(r);)r=`${o}_${i}`,i+=1;return r}function Im({value:e,onChange:n,ariaLabel:t,placeholder:o}){let r=e.join(`
`),[i,s]=(0,H.useState)(r),l=(0,H.useRef)(r);return(0,H.useEffect)(()=>{r!==l.current&&(l.current=r,s(r))},[r]),(0,a.jsx)("textarea",{value:i,onChange:d=>s(d.target.value),onBlur:()=>{let d=Array.from(new Set(i.split(/[\n,，]/).map(m=>m.trim()).filter(m=>m!==""))).slice(0,50),f=d.join(`
`);s(f),f!==l.current&&(l.current=f,n(d))},rows:2,"aria-label":t,placeholder:o,spellCheck:!1})}function Oc(e,n=""){return e==="string"?jr:e==="number"?Xs:e==="boolean"?["is","is not"]:vc.includes(n)?["in","not in"]:n==="size"?Xs:mm.includes(n)||n===""?jr:jr}function Cc(e){let n=e==="file"?"name":"";return{key:n,operator:Oc(e,n)[0],value:e==="boolean"?"false":""}}function bk(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var yk=/\{\{\s*#\s*context\s*#\s*\}\}/;function vk(e,n,t){let o=/(\{\{[\s\S]*?\}\}|\{%[\s\S]*?%\}|\{#[\s\S]*?#\})/g,r=new RegExp(`\\b${bk(n)}\\b`,"g");return e.replace(o,i=>i.replace(r,t))}var Pm=(0,H.createContext)({}),Ic={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.modelVars":"\u6A21\u578B\u53D8\u91CF","toolbar.modelVarsTitle":"\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\uFF08LLM \u7C7B\u578B\uFF09","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.duplicate":"\u590D\u5236","toolbar.duplicateConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5C06\u590D\u5236\u5DF2\u4FDD\u5B58\u7248\u672C\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.tool":"\u5DE5\u5177","palette.iteration":"\u8FED\u4EE3","palette.loop":"\u5FAA\u73AF","palette.loopEnd":"\u8DF3\u51FA\u5FAA\u73AF","palette.questionClassifier":"\u95EE\u9898\u5206\u7C7B\u5668","palette.parameterExtractor":"\u53C2\u6570\u63D0\u53D6\u5668","palette.aggregator":"\u53D8\u91CF\u805A\u5408\u5668","palette.documentExtractor":"\u6587\u6863\u63D0\u53D6\u5668","palette.listOperator":"\u5217\u8868\u64CD\u4F5C\u7B26","palette.end":"\u8F93\u51FA","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.questionClassifierDesc":"\u7528 LLM \u5C06\u8F93\u5165\u5206\u5230\u9884\u8BBE\u7C7B\u522B","palette.parameterExtractorDesc":"\u4ECE\u8F93\u5165\u4E2D\u63D0\u53D6\u7ED3\u6784\u5316\u53C2\u6570","palette.aggregatorDesc":"\u6309\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u7528\u53D8\u91CF\uFF0C\u5408\u5E76\u5206\u652F\u7ED3\u679C","palette.documentExtractorDesc":"\u4ECE\u672C\u5730\u6587\u672C/PDF/Office \u6587\u6863\u63D0\u53D6\u6587\u672C","palette.listOperatorDesc":"\u8FC7\u6EE4\u3001\u63D0\u53D6\u3001\u6392\u5E8F\u6216\u622A\u53D6\u6570\u7EC4","palette.endDesc":"\u5C06\u5DE5\u4F5C\u6D41\u7ED3\u679C\u8FD4\u56DE\u7ED9\u8C03\u7528\u8005","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u70B9\u51FB\u6216\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","palette.clickHint":"\u70B9\u51FB\u6DFB\u52A0\u6216\u62D6\u62FD\u5230\u753B\u5E03","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.promptMessages":"\u63D0\u793A\u6D88\u606F","inspector.promptMessagesHint":"\u6BCF\u6761\u6D88\u606F\u90FD\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u7CFB\u7EDF\u6D88\u606F\u901A\u5E38\u653E\u5728\u6700\u524D\u9762\u3002","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"\u5207\u6362\u6B64\u6D88\u606F\u7684\u6A21\u677F\u6A21\u5F0F\uFF08\u666E\u901A\u6587\u672C / Jinja2\uFF09","inspector.jinja2ModeHint":"Jinja2 \u6A21\u677F\uFF08Nunjucks \u65B9\u8A00\uFF09\u4F7F\u7528\u6620\u5C04\u7684\u8F93\u5165\u53D8\u91CF\uFF1B\u5F00\u542F\u540E\u672C\u6D88\u606F\u6539\u7528 Jinja2 \u6E32\u67D3\u3002","inspector.jinja2Placeholder":"\u4F8B\u5982\uFF1A{% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 \u8F93\u5165\u53D8\u91CF","inspector.jinja2VarsHint":"\u628A\u5DE5\u4F5C\u6D41\u4E2D\u7684\u503C\u6620\u5C04\u4E3A Jinja2 \u53D8\u91CF\uFF0C\u6A21\u677F\u7528 {{ name }} \u5F15\u7528\u3002\u503C\u9700\u662F\u5355\u4E2A\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09\uFF1BJSON \u6570\u7EC4/\u5BF9\u8C61\u4F1A\u81EA\u52A8\u89E3\u6790\u3002\u6A21\u677F\u53EA\u80FD\u770B\u5230\u8FD9\u4E9B\u6620\u5C04\u53D8\u91CF\uFF08\u4E0D\u76F4\u63A5\u63D0\u4F9B input/nodes/vars\uFF09\uFF1B\u91CD\u547D\u540D\u53D8\u91CF\u4F1A\u540C\u6B65\u66FF\u6362\u6A21\u677F\u4E2D\u7684\u53D8\u91CF\u540D\u3002","inspector.jinja2VarName":"\u53D8\u91CF\u540D","inspector.jinja2VarValue":"\u5F15\u7528","inspector.jinja2VarNamePlaceholder":"\u4F8B\u5982 items","inspector.jinja2VarValuePlaceholder":"\u4F8B\u5982 {{input}}","inspector.jinja2AddVar":"+ \u6DFB\u52A0\u8F93\u5165\u53D8\u91CF","inspector.jinja2RemoveVar":"\u5220\u9664","inspector.jinja2NoVars":"\u5C1A\u672A\u6620\u5C04\u8F93\u5165\u53D8\u91CF\uFF1B\u6A21\u677F\u53EA\u80FD\u4F7F\u7528\u5E38\u91CF\u3002","inspector.context":"\u4E0A\u4E0B\u6587","inspector.contextEnabled":"\u542F\u7528\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextVariable":"\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextPlaceholder":"\u4F8B\u5982 {{#nodes.knowledge_1.result#}}","inspector.contextHint":"\u9009\u62E9\u4E00\u4E2A\u4E0A\u6E38\u53D8\u91CF\u4F5C\u4E3A\u4E0A\u4E0B\u6587\uFF08\u5982\u77E5\u8BC6\u68C0\u7D22\u7684 result/text\uFF09\uFF1B\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u7684 {{#context#}} \u4F1A\u88AB\u66FF\u6362\u4E3A\u8BE5\u503C\u3002Jinja2 \u6D88\u606F\u4E0D\u4F1A\u81EA\u52A8\u66FF\u6362\uFF0C\u8BF7\u5728\u8F93\u5165\u53D8\u91CF\u4E2D\u663E\u5F0F\u6620\u5C04\u3002","inspector.contextInsert":"\u5728\u6700\u540E\u4E00\u6761\u666E\u901A\u7528\u6237\u6D88\u606F\u4E2D\u63D2\u5165 {{#context#}}","inspector.contextNotUsed":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u6CA1\u6709 {{#context#}}\uFF1B\u4E0A\u4E0B\u6587\u4E0D\u4F1A\u8FDB\u5165\u63D0\u793A\u8BCD\uFF0C\u5F15\u7528\u6765\u6E90\u4ECD\u4F1A\u8F93\u51FA\u3002","inspector.contextPlaceholderDisabled":"\u63D0\u793A\u8BCD\u5305\u542B {{#context#}}\uFF0C\u4F46\u4E0A\u4E0B\u6587\u672A\u542F\u7528\uFF1B\u6E32\u67D3\u65F6\u4F1A\u66FF\u6362\u4E3A\u7A7A\u6587\u672C\u3002","inspector.contextMissingVariable":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u672A\u586B\u5199\u53D8\u91CF\uFF1B\u5C06\u6309\u7A7A\u4E0A\u4E0B\u6587\u6E32\u67D3\u3002","inspector.contextCitationsHint":"\u82E5\u4E0A\u4E0B\u6587\u5F15\u7528\u77E5\u8BC6\u68C0\u7D22\u8282\u70B9\uFF0C\u5176 sources \u4F1A\u5199\u5165 LLM \u7684 citations \u5B57\u6BB5\uFF0C\u5E76\u5728\u8FD0\u884C\u7ED3\u679C\u4E2D\u663E\u793A\u5F15\u7528\u6765\u6E90\u3002","inspector.vision":"\u89C6\u89C9\uFF08\u56FE\u7247\u8F93\u5165\uFF09","inspector.visionEnabled":"\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF08\u89C6\u89C9\uFF09","inspector.visionPaths":"\u672C\u5730\u56FE\u7247\u8DEF\u5F84\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09","inspector.visionPlaceholder":"\u4F8B\u5982 C:\\images\\chart.png","inspector.visionHint":"\u8FD0\u884C\u65F6\u8BFB\u53D6\u672C\u5730\u56FE\u7247\u5E76\u4F5C\u4E3A DSH \u56FE\u7247\u5185\u5BB9\u53D1\u9001\uFF1B\u652F\u6301 PNG/JPEG/WebP/GIF\uFF0C\u6700\u591A 8 \u5F20\u3002Dify \u6587\u4EF6\u53D8\u91CF\u4E0D\u8FC1\u79FB\uFF0C\u8FD9\u91CC\u4F7F\u7528\u672C\u5730\u8DEF\u5F84\uFF1B\u6587\u672C\u6A21\u578B\u4F1A\u7531 DSH \u81EA\u52A8\u964D\u7EA7\u4E3A\u5360\u4F4D\u6587\u672C\u3002","inspector.visionEmpty":"\u5DF2\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF0C\u4F46\u672A\u586B\u5199\u56FE\u7247\u8DEF\u5F84\uFF1B\u672C\u6B21\u8FD0\u884C\u4E0D\u4F1A\u53D1\u9001\u56FE\u7247\u3002","inspector.visionDetail":"\u56FE\u7247\u7EC6\u8282","inspector.visionDetailHigh":"\u9AD8","inspector.visionDetailLow":"\u4F4E","inspector.visionDetailHint":"Dify \u517C\u5BB9\u5B57\u6BB5\uFF1B\u5F53\u524D DSH \u7531\u9644\u4EF6\u670D\u52A1\u81EA\u52A8\u5904\u7406\u8BF7\u6C42\u5C3A\u5BF8\uFF0C\u4E0D\u6539\u53D8\u8FD0\u884C\u65F6\u884C\u4E3A\u3002","inspector.messageRole":"\u6D88\u606F\u89D2\u8272","inspector.roleSystem":"\u7CFB\u7EDF","inspector.roleUser":"\u7528\u6237","inspector.roleAssistant":"\u52A9\u624B","inspector.addMessage":"+ \u6DFB\u52A0\u6D88\u606F","inspector.addSystem":"+ \u7CFB\u7EDF","inspector.addUser":"+ \u7528\u6237","inspector.addAssistant":"+ \u52A9\u624B","inspector.moveMessageUp":"\u4E0A\u79FB","inspector.moveMessageDown":"\u4E0B\u79FB","inspector.removeMessage":"\u5220\u9664","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u8F93\u51FA\u300D\u8282\u70B9\u5C06\u914D\u7F6E\u7684\u53D8\u91CF\u5199\u5165\u7ED3\u679C outputs\uFF1B\u672A\u914D\u7F6E\u53D8\u91CF\u65F6\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.outputs":"\u8F93\u51FA\u53D8\u91CF","inspector.outputsHint":"\u914D\u7F6E\u540E\u8FD0\u884C\u7ED3\u679C\u7684 outputs \u4F1A\u5305\u542B\u8FD9\u4E9B\u952E\uFF1B\u53D8\u91CF\u540D\u5FC5\u987B\u5728\u6574\u4E2A\u5DE5\u4F5C\u6D41\u5185\u552F\u4E00\u3002\u7559\u7A7A\u65F6\u4FDD\u6301\u65E7\u7248\u884C\u4E3A\uFF0C\u76F4\u63A5\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.outputVariableName":"\u53D8\u91CF\u540D","inspector.outputVariableValue":"\u6570\u636E\u6765\u6E90","inspector.outputVariableType":"\u7C7B\u578B","inspector.outputAddVariable":"+ \u6DFB\u52A0\u8F93\u51FA\u53D8\u91CF","inspector.outputRemoveVariable":"\u5220\u9664","inspector.outputMoveUp":"\u4E0A\u79FB","inspector.outputMoveDown":"\u4E0B\u79FB","inspector.outputEmpty":"\u5C1A\u672A\u914D\u7F6E\u8F93\u51FA\u53D8\u91CF\uFF1B\u8FD0\u884C\u65F6\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.classifierHint":"\u8FD0\u884C\u65F6\u8C03\u7528\u6A21\u578B\uFF0C\u4ECE\u4E0B\u5217\u5206\u7C7B\u4E2D\u9009\u62E9\u4E00\u4E2A\u5E76\u53EA\u8D70\u8BE5\u5206\u7C7B\u7684\u51FA\u7EBF\u3002\u4E0B\u6E38\u8F93\u5165\u4E3A class_name\uFF1B\u53EF\u7528\u53D8\u91CF\uFF1Aclass_name\u3001class_label\u3001class_id\u3001usage\u3002\u6BCF\u4E2A\u5206\u7C7B\u90FD\u8981\u8FDE\u63A5\u4E00\u6761\u51FA\u7EBF\uFF0C\u672A\u8FDE\u63A5\u65F6\u547D\u4E2D\u4F1A\u62A5\u9519\u3002","inspector.classifierQuery":"\u8F93\u5165\u53D8\u91CF","inspector.classifierQueryHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.classifierInstruction":"\u5206\u7C7B\u6307\u4EE4\uFF08\u53EF\u9009\uFF09","inspector.classifierInstructionHint":"\u8865\u5145\u5224\u65AD\u89C4\u5219\uFF0C\u53EF\u5F15\u7528\u53D8\u91CF\uFF1B\u4F1A\u968F\u5206\u7C7B\u5217\u8868\u4E00\u8D77\u4EA4\u7ED9\u6A21\u578B\u3002","inspector.classifierClasses":"\u5206\u7C7B","inspector.classifierClassesHint":"\u7C7B\u522B\u63CF\u8FF0\u7528\u4E8E\u63D0\u793A\u6A21\u578B\u5E76\u4F5C\u4E3A class_name \u8F93\u51FA\uFF1B\u5206\u652F\u6807\u7B7E\u7528\u4E8E\u754C\u9762\u548C class_label \u8F93\u51FA\u3002\u6BCF\u4E2A\u5206\u7C7B\u7684 id \u662F\u4E00\u6761\u51FA\u7EBF\uFF0C\u5220\u9664\u5206\u7C7B\u4F1A\u540C\u65F6\u5220\u9664\u5176\u8FDE\u7EBF\u3002","inspector.classifierClassLabel":"\u5206\u652F\u6807\u7B7E","inspector.classifierClassLabelPlaceholder":"\u4F8B\u5982\uFF1A\u6570\u5B66","inspector.classifierClassName":"\u7C7B\u522B\u63CF\u8FF0","inspector.classifierClassNamePlaceholder":"\u63CF\u8FF0\u8BE5\u5206\u7C7B\u9002\u7528\u7684\u8F93\u5165\uFF0C\u4F8B\u5982\uFF1A\u6570\u5B66\u8BA1\u7B97\u6216\u903B\u8F91\u95EE\u9898","inspector.classifierAddClass":"+ \u6DFB\u52A0\u5206\u7C7B","inspector.classifierRemoveClass":"\u5220\u9664","inspector.classifierMoveUp":"\u4E0A\u79FB","inspector.classifierMoveDown":"\u4E0B\u79FB","inspector.classifierDefaultLabel":"\u5206\u7C7B","inspector.classifierModelHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u8BBE\u7F6E\u6A21\u578B\u3001\u6E29\u5EA6\u3001\u6700\u5927 Token \u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.extractorHint":"\u8C03\u7528\u6A21\u578B\u4ECE\u8F93\u5165\u4E2D\u63D0\u53D6\u53C2\u6570\u3002\u6BCF\u4E2A\u53C2\u6570\u4F5C\u4E3A\u8F93\u51FA\u5B57\u6BB5\uFF1B\u4E0B\u6E38\u8F93\u5165\u4E3A\u5168\u90E8\u53C2\u6570\u7684 JSON\u3002\u53EF\u7528\u53D8\u91CF\uFF1A\u5404\u53C2\u6570\u540D\u3001__is_success\u3001__reason\u3001__usage\uFF1B\u6210\u529F\u65F6 __is_success \u4E3A 1\u3002","inspector.extractorQuery":"\u8F93\u5165\u53D8\u91CF","inspector.extractorQueryHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.extractorInstruction":"\u6307\u4EE4\uFF08\u53EF\u9009\uFF09","inspector.extractorInstructionHint":"\u8865\u5145\u63D0\u53D6\u89C4\u5219\uFF0C\u53EF\u5F15\u7528\u53D8\u91CF\u3002","inspector.extractorParameters":"\u63D0\u53D6\u53C2\u6570","inspector.extractorParametersHint":"\u540D\u79F0\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u6700\u957F 30 \u5B57\u7B26\uFF1B\u63CF\u8FF0\u4F1A\u968F Schema \u53D1\u7ED9\u6A21\u578B\uFF1B\u5FC5\u586B\u7528\u4E8E\u6A21\u578B\u63D0\u793A\u4E0E\u7ED3\u679C\u6821\u9A8C\u3002","inspector.extractorAddParameter":"+ \u6DFB\u52A0\u63D0\u53D6\u53C2\u6570","inspector.extractorRemoveParameter":"\u5220\u9664","inspector.extractorMoveUp":"\u4E0A\u79FB","inspector.extractorMoveDown":"\u4E0B\u79FB","inspector.extractorParameterName":"\u540D\u79F0","inspector.extractorParameterType":"\u7C7B\u578B","inspector.extractorParameterDescription":"\u63CF\u8FF0","inspector.extractorParameterRequired":"\u5FC5\u586B","inspector.extractorParameterOptions":"\u679A\u4E3E\u9009\u9879\uFF08\u9017\u53F7\u5206\u9694\uFF0C\u53EF\u9009\uFF09","inspector.extractorParameterOptionsHint":"\u4EC5\u5B57\u7B26\u4E32\u7C7B\u578B\u4F7F\u7528\uFF1B\u586B\u5199\u540E\u4F5C\u4E3A\u6A21\u578B\u679A\u4E3E\u7EA6\u675F\u4E0E\u7ED3\u679C\u6821\u9A8C\uFF0C\u5BFC\u51FA\u4E3A select \u7C7B\u578B\u3002","inspector.extractorParameterDescriptionPlaceholder":"\u63CF\u8FF0\u8981\u63D0\u53D6\u7684\u53C2\u6570\uFF0C\u4F8B\u5982\uFF1A\u7528\u6237\u59D3\u540D","inspector.extractorParameterDefaultDescription":"\u8BF7\u63CF\u8FF0\u8981\u63D0\u53D6\u7684\u53C2\u6570","inspector.extractorEmpty":"\u5C1A\u672A\u914D\u7F6E\u63D0\u53D6\u53C2\u6570\uFF1B\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u540E\u624D\u80FD\u4FDD\u5B58\u548C\u8FD0\u884C\u3002","inspector.extractorModelHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u8BBE\u7F6E\u6A21\u578B\u3001\u6E29\u5EA6\u3001\u6700\u5927 Token \u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.aggregatorHint":"\u6309\u53D8\u91CF\u5217\u8868\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u5DF2\u6267\u884C\u7684\u53D8\u91CF\uFF0C\u672A\u6267\u884C\u5206\u652F\u7684\u53D8\u91CF\u4F1A\u88AB\u8DF3\u8FC7\u3002\u672A\u5206\u7EC4\u65F6\u8F93\u51FA output\uFF1B\u5F00\u542F\u805A\u5408\u5206\u7EC4\u540E\u8F93\u51FA <\u5206\u7EC4\u540D>.output\uFF0C\u4E3B\u8F93\u51FA\u53D6\u7B2C\u4E00\u4E2A\u547D\u4E2D\u5206\u7EC4\u7684\u503C\u3002\u82E5\u6CA1\u6709\u4EFB\u4F55\u5019\u9009\u53D8\u91CF\u53EF\u7528\uFF0C\u8282\u70B9\u6210\u529F\u4F46\u8F93\u51FA\u4E3A\u7A7A\uFF08\u4E0D\u5199\u5165 output \u5B57\u6BB5\uFF09\u3002","inspector.aggregatorOutputType":"\u8F93\u51FA\u7C7B\u578B\uFF08\u63D0\u793A\uFF09","inspector.aggregatorOutputTypeHint":"\u7528\u4E8E DSL \u4E0E\u7F16\u8F91\u5668\u63D0\u793A\uFF1B\u8FD0\u884C\u65F6\u4FDD\u7559\u6240\u9009\u53D8\u91CF\u7684\u503C\u3002","inspector.aggregatorVariables":"\u53D8\u91CF\uFF08\u6309\u4F18\u5148\u7EA7\u6392\u5E8F\uFF09","inspector.aggregatorVariablesHint":"\u6BCF\u9879\u5FC5\u987B\u662F\u5355\u4E2A\u5F15\u7528\uFF1B\u6309\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u89E3\u6790\u7684\u5F15\u7528\u3002\u53EF\u7528\u53D8\u91CF\u4F1A\u5728\u4E0B\u65B9\u5217\u51FA\u3002","inspector.aggregatorVariablePlaceholder":"\u4F8B\u5982\uFF1A{{#nodes.tpl_a.text#}}","inspector.aggregatorAddVariable":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.aggregatorRemoveVariable":"\u5220\u9664","inspector.aggregatorMoveUp":"\u4E0A\u79FB","inspector.aggregatorMoveDown":"\u4E0B\u79FB","inspector.aggregatorEmpty":"\u5C1A\u672A\u6DFB\u52A0\u53D8\u91CF\uFF1B\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u540E\u624D\u80FD\u4FDD\u5B58\u548C\u8FD0\u884C\u3002","inspector.aggregatorGroupEnabled":"\u542F\u7528\u805A\u5408\u5206\u7EC4","inspector.aggregatorGroupEnabledHint":"\u5F00\u542F\u540E\u53EF\u540C\u65F6\u805A\u5408\u591A\u7EC4\u53D8\u91CF\uFF1B\u6BCF\u7EC4\u5355\u72EC\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u7528\u8F93\u5165\u3002\u4E0B\u6E38\u5F15\u7528 {{#nodes.<id>.<\u5206\u7EC4\u540D>.output#}}\u3002","inspector.aggregatorGroups":"\u5206\u7EC4","inspector.aggregatorAddGroup":"+ \u6DFB\u52A0\u5206\u7EC4","inspector.aggregatorGroupName":"\u5206\u7EC4\u540D","inspector.aggregatorGroupRemove":"\u5220\u9664\u5206\u7EC4","inspector.aggregatorGroupHint":"\u5206\u7EC4\u540D\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u6700\u957F 30 \u5B57\u7B26\u4E14\u552F\u4E00\uFF1B\u4FEE\u6539\u5206\u7EC4\u540D\u4E0D\u4F1A\u81EA\u52A8\u66F4\u65B0\u4E0B\u6E38\u5F15\u7528\u3002","inspector.documentHint":"\u8BFB\u53D6\u672C\u5730\u6587\u4EF6\u5E76\u63D0\u53D6\u6587\u672C\u3002\u8F93\u5165\u53EF\u89E3\u6790\u4E3A\u5355\u4E2A\u8DEF\u5F84\u6216 JSON \u5B57\u7B26\u4E32\u6570\u7EC4\uFF1BPDF/DOCX/XLSX/PPTX \u7531 DSH \u672C\u5730 Python \u8F85\u52A9\u63D0\u53D6\uFF0C\u6587\u672C\u7C7B\u683C\u5F0F\u5728 Node \u5185\u5904\u7406\u3002\u5355\u6587\u4EF6\u4E0A\u9650 20 MB\uFF1B\u8F93\u5165\u4E3A\u7A7A\u65F6\u8282\u70B9\u6210\u529F\u8FD4\u56DE\u7A7A\u6587\u672C\u3002","inspector.documentSource":"\u8F93\u5165\u53D8\u91CF\uFF08\u672C\u5730\u8DEF\u5F84\u6216 JSON \u6570\u7EC4\uFF09","inspector.documentSourceHint":'\u652F\u6301\u6A21\u677F\uFF0C\u5982 {{input}} \u6216 {{#nodes.start.input#}}\u3002\u7ED3\u679C\u53EF\u4E3A\u5355\u4E2A\u672C\u5730\u8DEF\u5F84\uFF0C\u6216 JSON \u5B57\u7B26\u4E32\u6570\u7EC4\uFF08\u4F8B\u5982 ["C:/docs/a.pdf","C:/docs/b.docx"]\uFF09\uFF1B\u76F8\u5BF9\u8DEF\u5F84\u6309 Host \u8FDB\u7A0B\u5DE5\u4F5C\u76EE\u5F55\u89E3\u6790\u3002',"inspector.documentFormatsHint":"\u652F\u6301 txt/md/html/xml/log/ini/toml/\u4EE3\u7801\u6587\u672C\uFF0C\u4EE5\u53CA json\u3001yaml/yml\u3001csv/tsv\uFF1B\u53E6\u6709 pdf\uFF08pypdf\uFF09\u3001docx\uFF08python-docx\uFF09\u3001xlsx\uFF08openpyxl\uFF09\u3001pptx\uFF08python-pptx\uFF09\u3002\u4E0D\u652F\u6301 doc/xls/ppt/\u56FE\u7247/\u97F3\u89C6\u9891\u3002","inspector.listHint":"\u8F93\u5165\u9700\u89E3\u6790\u4E3A JSON \u6570\u7EC4\u6587\u672C\u3002\u6309 \u8FC7\u6EE4 \u2192 \u53D6\u7B2C N \u9879 \u2192 \u6392\u5E8F \u2192 \u53D6\u524D N \u9879 \u7684\u987A\u5E8F\u5904\u7406\uFF1B\u7A7A\u6570\u7EC4\u4F1A\u8DF3\u8FC7\u5168\u90E8\u64CD\u4F5C\u3002\u5143\u7D20\u7C7B\u578B\u51B3\u5B9A\u4E25\u683C\u6821\u9A8C\u4E0E\u53EF\u7528\u8FD0\u7B97\u7B26\u3002","inspector.listSource":"\u8F93\u5165\u53D8\u91CF\uFF08JSON \u6570\u7EC4\uFF09","inspector.listSourceHint":"\u652F\u6301\u6A21\u677F\uFF0C\u5982 {{input}} \u6216 {{#nodes.<id>.result#}}\uFF1B\u89E3\u6790\u7ED3\u679C\u5FC5\u987B\u662F JSON \u6570\u7EC4\u6587\u672C\u3002","inspector.listItemType":"\u5143\u7D20\u7C7B\u578B","inspector.listItemTypeHint":"\u8FD0\u884C\u65F6\u6309\u8BE5\u7C7B\u578B\u4E25\u683C\u6821\u9A8C\u6570\u7EC4\u5143\u7D20\uFF0C\u4E0D\u5339\u914D\u8FD4\u56DE LIST_SOURCE_TYPE_MISMATCH\u3002","inspector.listFilter":"\u8FC7\u6EE4\u6761\u4EF6","inspector.listFilterEnabled":"\u542F\u7528\u8FC7\u6EE4","inspector.listFilterAdd":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.listFilterRemove":"\u5220\u9664","inspector.listFilterKey":"\u6587\u4EF6\u5B57\u6BB5","inspector.listFilterOperator":"\u8FD0\u7B97\u7B26","inspector.listFilterValue":"\u6BD4\u8F83\u503C","inspector.listFilterEmpty":"\u542F\u7528\u8FC7\u6EE4\u4F46\u672A\u914D\u7F6E\u6761\u4EF6\u65F6\uFF0C\u7ED3\u679C\u4E3A\u7A7A\u6570\u7EC4\uFF08\u4E0E\u53C2\u8003\u5B9E\u73B0\u4E00\u81F4\uFF09\u3002","inspector.listConditionValuePlaceholder":"\u6BD4\u8F83\u503C\uFF08\u652F\u6301\u53D8\u91CF\uFF09","inspector.listFileListPlaceholder":'\u5217\u8868\u503C\uFF0C\u5982 ["image"] \u6216 image,document',"inspector.listExtract":"\u53D6\u7B2C N \u9879","inspector.listExtractEnabled":"\u542F\u7528\u53D6\u7B2C N \u9879","inspector.listExtractSerial":"\u5E8F\u53F7\uFF081 \u8D77\uFF0C\u652F\u6301\u6A21\u677F\uFF09","inspector.listExtractHint":"\u5728\u8FC7\u6EE4\u4E4B\u540E\u3001\u6392\u5E8F/\u622A\u53D6\u4E4B\u524D\u53D6\u5355\u9879\uFF1B\u8D8A\u754C\u6216\u975E\u6CD5\u5E8F\u53F7\u8FD4\u56DE LIST_INVALID_INDEX\u3002","inspector.listOrder":"\u6392\u5E8F","inspector.listOrderEnabled":"\u542F\u7528\u6392\u5E8F","inspector.listOrderDirection":"\u65B9\u5411","inspector.listOrderAsc":"\u5347\u5E8F","inspector.listOrderDesc":"\u964D\u5E8F","inspector.listOrderKey":"\u6587\u4EF6\u5B57\u6BB5","inspector.listOrderHint":"\u5B57\u7B26\u4E32\u6309 Unicode \u7801\u70B9\uFF0C\u6570\u5B57/\u5E03\u5C14\u6309\u503C\uFF1B\u6587\u4EF6\u6570\u7EC4\u6309\u9009\u5B9A\u5B57\u6BB5\u3002","inspector.listLimit":"\u53D6\u524D N \u9879","inspector.listLimitEnabled":"\u542F\u7528\u53D6\u524D N \u9879","inspector.listLimitSize":"\u6570\u91CF","inspector.listLimitHint":"0 \u8FD4\u56DE\u7A7A\u6570\u7EC4\uFF1B\u8D1F\u503C\u4E0D\u9650\u5236\u3002","inspector.listOutputHint":"\u8F93\u51FA\uFF1Aresult\uFF08JSON \u6570\u7EC4\u6587\u672C\uFF0C\u7B49\u4E8E\u4E3B\u8F93\u51FA\uFF09\u3001first_record\u3001last_record\u3001count\u3002\u7A7A\u6570\u7EC4\u7684 first_record/last_record \u4E3A\u7A7A\u5B57\u7B26\u4E32\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","inspector.runSingle":"\u4EC5\u8FD0\u884C\u8282\u70B9","inspector.runSingleHint":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF0C\u4E0D\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF1B\u624B\u52A8\u63D0\u4F9B\u8F93\u5165\uFF0C\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.singleOutput":"\u4EC5\u8FD0\u884C\u8282\u70B9","run.singleHint":"\u4EC5\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF08\u672A\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","single.title":"\u4EC5\u8FD0\u884C\u8282\u70B9","single.desc":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF1B\u4E0D\u4F1A\u8FD0\u884C\u4E0A\u6E38\u6216\u4E0B\u6E38\u8282\u70B9\u3002","single.input":"\u8F93\u5165\uFF08\u4F5C\u4E3A\u8BE5\u8282\u70B9\u7684 input\uFF09","single.note":"\u4E0A\u6E38\u8282\u70B9\u8F93\u51FA\u4E0E\u53D8\u91CF\u4E0A\u4E0B\u6587\u4E3A\u7A7A\uFF1B\u5F15\u7528\u4E0A\u6E38\u8282\u70B9\u6216\u53D8\u91CF\u7684\u6A21\u677F\u53EF\u80FD\u62A5\u9519\u3002","single.run":"\u8FD0\u884C","single.cancel":"\u53D6\u6D88","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","kb.pickFile":"\u8BFB\u53D6\u6587\u672C\u6587\u4EF6","kb.pickFileHint":"\u652F\u6301 .txt / .md / .json / .csv / .log\uFF08\u2264300,000 \u5B57\u7B26\uFF09","kb.fileEmpty":"\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A","kb.fileTooLarge":"\u6587\u4EF6\u8D85\u8FC7 300,000 \u5B57\u7B26\u4E0A\u9650","kb.fileReadFailed":"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.reasoning":"\u63A8\u7406\u8FC7\u7A0B","run.citations":"\u5F15\u7528\u6765\u6E90","run.classBranch":"\u5206\u7C7B","run.extractFailed":"\u63D0\u53D6\u6821\u9A8C\u672A\u901A\u8FC7","run.outputs":"\u8F93\u51FA\u53D8\u91CF","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.nodeError":"\u5F02\u5E38","run.retrying":"\u91CD\u8BD5\u4E2D","run.retries":"\u91CD\u8BD5","run.fallbackDefault":"\u9ED8\u8BA4\u503C","run.fallbackFailBranch":"\u5F02\u5E38\u5206\u652F","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.runningSingle":"\u6B63\u5728\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.ranSingle":"\u5DF2\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","run.iterationItem":"\u8FED\u4EE3","run.loopItem":"\u5FAA\u73AF","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","palette.toolDesc":"\u901A\u8FC7 DSH Agent \u5DE5\u5177\u5FAA\u73AF\u5B8C\u6210\u5DE5\u5177\u4EFB\u52A1","palette.iterationDesc":"\u5BF9\u6570\u7EC4\u7684\u6BCF\u4E2A\u5143\u7D20\u6267\u884C\u987A\u5E8F\u6B65\u9AA4","palette.loopDesc":"\u6309\u4E0A\u9650\u5FAA\u73AF\u6267\u884C\u5B50\u6B65\u9AA4\uFF0C\u652F\u6301\u5FAA\u73AF\u53D8\u91CF\u4E0E\u8DF3\u51FA\u6761\u4EF6","palette.section.knowledge":"\u77E5\u8BC6\u5E93","palette.knowledge":"\u77E5\u8BC6\u68C0\u7D22","palette.knowledgeDesc":"\u4ECE\u672C\u5730\u77E5\u8BC6\u5E93\u68C0\u7D22\u76F8\u5173\u6587\u6863\u5757","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.modelVariableMode":"\u4F7F\u7528\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\u6A21\u578B\uFF08\u5171\u4EAB\uFF09","inspector.modelVariable":"\u6A21\u578B\u53D8\u91CF","inspector.modelVariableMissingOption":"\u7F3A\u5C11\u53D8\u91CF","inspector.modelVariableMissingHint":"\u5F15\u7528\u7684\u6A21\u578B\u53D8\u91CF\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5728\u300C\u6A21\u578B\u53D8\u91CF\u300D\u9762\u677F\u4E2D\u521B\u5EFA\u6216\u91CD\u65B0\u9009\u62E9\u3002","inspector.modelVariableBound":"\u751F\u6548\u6A21\u578B\uFF1A","inspector.modelVariableParamsOverride":"\u53C2\u6570\u6765\u81EA\u53D8\u91CF","inspector.modelVariableParamsOverrideHint":"\u8BE5\u6A21\u578B\u53D8\u91CF\u5DF2\u914D\u7F6E completion \u53C2\u6570\uFF0C\u8282\u70B9\u7EA7\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\u5C06\u88AB\u5FFD\u7565\u3002","inspector.modelVariableHint":"\u6A21\u578B\u53D8\u91CF\u7531\u591A\u4E2A LLM \u8282\u70B9\u5171\u4EAB\uFF1B\u4FEE\u6539\u540E\u6240\u6709\u5F15\u7528\u8282\u70B9\u4F1A\u4E00\u8D77\u66F4\u65B0\u3002\u672A\u914D\u7F6E completion \u53C2\u6570\u65F6\uFF0C\u8282\u70B9\u7684\u6E29\u5EA6/Token/\u63A8\u7406\u5F3A\u5EA6\u4ECD\u4F5C\u4E3A\u56DE\u9000\u3002","inspector.manageModelVariables":"\u7BA1\u7406\u6A21\u578B\u53D8\u91CF","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","inspector.separateReasoning":"\u542F\u7528 <think> \u63A8\u7406\u6807\u7B7E\u5206\u79BB","inspector.separateReasoningHint":"\u5F00\u542F\u540E\uFF0C<think>\u2026</think> \u5185\u5BB9\u4ECE text \u79FB\u5165 reasoning_content\uFF1BDSH \u539F\u751F reasoning \u59CB\u7EC8\u5355\u72EC\u8F93\u51FA\u3002","inspector.llmParamsHint":"DSH LLM \u670D\u52A1\u5F53\u524D\u652F\u6301 temperature\u3001max_tokens\u3001reasoning_effort\uFF1Btop_p\u3001\u9891\u7387\u60E9\u7F5A\u3001\u5B58\u5728\u60E9\u7F5A\u3001stop \u76EE\u524D\u4E0D\u53EF\u7528\u3002","inspector.structuredOutput":"\u542F\u7528\u7ED3\u6784\u5316\u8F93\u51FA","inspector.structuredOutputHint":"DSH \u5F53\u524D\u6CA1\u6709\u539F\u751F response_format\uFF1A\u542F\u7528\u540E\u4F1A\u628A JSON Schema \u52A0\u5165\u63D0\u793A\u8BCD\uFF0C\u5E76\u5BF9\u6A21\u578B\u8F93\u51FA\u505A JSON \u89E3\u6790\u4E0E Schema \u6821\u9A8C\uFF1B\u4E0D\u7B26\u5408\u65F6\u8282\u70B9\u5931\u8D25\u3002","inspector.schemaFields":"\u5B57\u6BB5","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI \u751F\u6210","inspector.schemaAiHint":"\u7528\u81EA\u7136\u8BED\u8A00\u63CF\u8FF0\u9700\u8981\u8F93\u51FA\u7684\u5B57\u6BB5\u3001\u7C7B\u578B\u548C\u5FC5\u586B\u9879\uFF0C\u7531\u5F53\u524D LLM \u8282\u70B9\u6A21\u578B\uFF08\u672A\u6307\u5B9A\u5219\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF09\u751F\u6210 JSON Schema\uFF1B\u751F\u6210\u7ED3\u679C\u4F1A\u66FF\u6362\u5F53\u524D Schema\u3002","inspector.schemaAiPlaceholder":"\u4F8B\u5982\uFF1A\u63D0\u53D6\u4EA7\u54C1\u8BC4\u8BBA\u7684\u60C5\u611F\uFF08positive/negative/neutral\uFF09\u3001\u7F6E\u4FE1\u5EA6 0\u20131 \u548C\u7B80\u77ED\u6458\u8981\u3002","inspector.schemaAiDescription":"Schema \u9700\u6C42\u63CF\u8FF0","inspector.schemaAiGenerate":"\u751F\u6210 JSON Schema","inspector.schemaAiGenerating":"\u751F\u6210\u4E2D\u2026","inspector.schemaAiDescriptionRequired":"\u8BF7\u5148\u63CF\u8FF0\u60F3\u8981\u8F93\u51FA\u7684\u5B57\u6BB5","inspector.schemaAiResultHint":"\u751F\u6210\u540E\u4F1A\u81EA\u52A8\u5207\u6362\u5230 JSON Schema \u9875\uFF0C\u53EF\u7EE7\u7EED\u4FEE\u6539\uFF1B\u4E5F\u53EF\u4EE5\u5207\u56DE\u300C\u5B57\u6BB5\u300D\u9875\u8C03\u6574\u9876\u5C42\u5B57\u6BB5\u3002","inspector.schemaAddField":"+ \u6DFB\u52A0\u5B57\u6BB5","inspector.schemaRemoveField":"\u5220\u9664","inspector.schemaFieldName":"\u5B57\u6BB5\u540D","inspector.schemaFieldType":"\u7C7B\u578B","inspector.schemaFieldDescription":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","inspector.schemaFieldRequired":"\u5FC5\u586B","inspector.schemaFieldEnumValues":"\u679A\u4E3E\u503C\uFF08\u9017\u53F7\u5206\u9694\uFF09","inspector.schemaEmpty":"\u5C1A\u672A\u914D\u7F6E Schema","inspector.schemaInvalidPrefix":"Schema \u4E0D\u5408\u6CD5\uFF1A","inspector.schemaMustObject":"Schema \u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61","inspector.schemaFieldsUnsupported":"\u5F53\u524D Schema \u65E0\u6CD5\u7528\u5B57\u6BB5\u7F16\u8F91\u5668\u5C55\u793A\uFF08\u6839\u9700\u4E3A object \u4E14 properties \u4E3A\u5BF9\u8C61\uFF09\uFF0C\u8BF7\u5728 JSON Schema \u4E2D\u7F16\u8F91\u3002","inspector.structuredOutputResultHint":"\u8FD0\u884C\u6210\u529F\u540E\uFF0C\u6821\u9A8C\u540E\u7684 JSON \u4F5C\u4E3A text \u4E0E structured_output \u5B57\u6BB5\u8F93\u51FA\uFF1B\u9876\u5C42\u5B57\u6BB5\u53EF\u7528 {{#nodes.<id>.structured_output.<field>#}} \u5F15\u7528\u3002","inspector.errorHandling":"\u5F02\u5E38\u5904\u7406","inspector.errorHandlingHint":"\u91CD\u8BD5\u8017\u5C3D\u540E\u6309\u7B56\u7565\u7EE7\u7EED\uFF1B\u5F02\u5E38\u5206\u652F\u9700\u8981\u4ECE\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002","inspector.retryOnFailure":"\u5931\u8D25\u65F6\u91CD\u8BD5","inspector.retryMax":"\u6700\u5927\u91CD\u8BD5\u6B21\u6570\uFF081\u201310\uFF09","inspector.retryInterval":"\u91CD\u8BD5\u95F4\u9694\uFF08\u6BEB\u79D2\uFF0C100\u20135000\uFF09","inspector.retryBackoff":"\u6307\u6570\u9000\u907F","inspector.retryBackoffHint":"\u5F00\u542F\u540E\u6BCF\u6B21\u91CD\u8BD5\u7684\u7B49\u5F85\u65F6\u95F4\u6309\u9000\u907F\u4E58\u6570\u9012\u589E\uFF0C\u5E76\u53D7\u6700\u5927\u95F4\u9694\u9650\u5236\uFF1B\u5173\u95ED\u65F6\u4F7F\u7528\u56FA\u5B9A\u95F4\u9694\u3002","inspector.retryMultiplier":"\u9000\u907F\u4E58\u6570\uFF081\u201310\uFF09","inspector.retryMaxInterval":"\u6700\u5927\u9000\u907F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09","inspector.retryHint":"\u4EC5\u7F51\u7EDC\u3001\u6A21\u578B\u670D\u52A1\u3001\u8D85\u65F6\u4E0E 5xx \u7B49\u77AC\u65F6\u5931\u8D25\u4F1A\u81EA\u52A8\u91CD\u8BD5\uFF1B\u53D6\u6D88\u548C\u786E\u5B9A\u6027\u914D\u7F6E\u9519\u8BEF\u4E0D\u91CD\u8BD5\u3002","inspector.errorStrategy":"\u5F02\u5E38\u5904\u7406\u7B56\u7565","inspector.errorStrategyNone":"\u4E2D\u65AD\u8FD0\u884C\uFF08\u9ED8\u8BA4\uFF09","inspector.errorStrategyDefault":"\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED","inspector.errorStrategyFailBranch":"\u8D70\u5F02\u5E38\u5206\u652F","inspector.defaultValues":"\u5931\u8D25\u65F6\u7684\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValuesHint":"\u4EC5\u7B56\u7565\u4E3A\u300C\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED\u300D\u65F6\u751F\u6548\uFF1Btext \u4F5C\u4E3A\u4E0B\u4E00\u8282\u70B9\u7684\u8F93\u5165\uFF0C\u5176\u5B83\u5B57\u6BB5\u901A\u8FC7 {{#nodes.<id>.<\u5B57\u6BB5>#}} \u5F15\u7528\u3002","inspector.defaultValueAdd":"+ \u6DFB\u52A0\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValueRemove":"\u5220\u9664","inspector.defaultValueKey":"\u8F93\u51FA\u5B57\u6BB5","inspector.defaultValueType":"\u7C7B\u578B","inspector.defaultValueValue":"\u9ED8\u8BA4\u503C","inspector.defaultValueKeyPlaceholder":"\u5B57\u6BB5\u540D","inspector.failBranchHint":"\u8BF7\u628A\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002\u53D1\u751F\u5931\u8D25\u65F6\uFF0C\u8BE5\u8282\u70B9\u4F1A\u8F93\u51FA error_message\uFF08\u9519\u8BEF\u4FE1\u606F\uFF09\u548C error_type\uFF08\u9519\u8BEF\u4EE3\u7801\uFF09\uFF0C\u5E76\u6CBF\u5F02\u5E38\u5206\u652F\u7EE7\u7EED\u3002","inspector.defaultValueErrorsHint":"\u5931\u8D25\u65F6\u8FD8\u4F1A\u81EA\u52A8\u8F93\u51FA error_message \u4E0E error_type\uFF1B\u9ED8\u8BA4\u503C\u7684\u7C7B\u578B\u4FE1\u606F\u4F1A\u4FDD\u7559\u5728 Dify DSL \u4E2D\u3002","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002","inspector.toolBridgeHint":"DSH \u4E0D\u63D0\u4F9B\u6309\u540D\u79F0\u76F4\u63A5\u6267\u884C\u5DE5\u5177\u7684\u63D2\u4EF6 API\u3002\u5DE5\u5177\u8282\u70B9\u901A\u8FC7 DSH Agent \u7684\u5DE5\u5177\u5FAA\u73AF\u5B8C\u6210\u4EFB\u52A1\uFF1A\u8C03\u7528\u4ECD\u7ECF\u8FC7\u6743\u9650\u3001\u5BA1\u6279\u4E0E\u6C99\u7BB1\uFF1BDify \u7684\u5DE5\u5177\u5E02\u573A\u3001provider/tool_name \u4E0E\u53C2\u6570 Schema \u65E0\u6CD5\u8FC1\u79FB\u3002","inspector.toolHints":"\u5DE5\u5177\u63D0\u793A\uFF08\u53EF\u9009\uFF09","inspector.toolHintsHint":"\u586B\u5165\u5E0C\u671B Agent \u4F18\u5148\u5C1D\u8BD5\u7684\u5DE5\u5177\u540D\uFF08\u9017\u53F7\u6216\u6362\u884C\u5206\u9694\uFF09\u3002\u4EC5\u4F5C\u4E3A\u4EFB\u52A1\u63D0\u793A\uFF0C\u4E0D\u6784\u6210\u5F3A\u5236\u9650\u5236\uFF1B\u5B9E\u9645\u53EF\u7528\u5DE5\u5177\u7531\u6240\u9009 preset \u51B3\u5B9A\u3002","inspector.toolCatalog":"\u5F53\u524D\u5BBF\u4E3B\u4F5C\u7528\u57DF\u53EF\u89C1\u5DE5\u5177\uFF08\u53EA\u8BFB\uFF09","inspector.toolCatalogHint":"\u8FD9\u91CC\u8BFB\u53D6\u7684\u662F\u63D2\u4EF6\u4F5C\u7528\u57DF\u901A\u8FC7 ctx.tools.getAll() \u53EF\u5217\u51FA\u7684\u6761\u76EE\uFF0C\u53EF\u80FD\u4E0D\u542B preset \u8FD0\u884C\u65F6\u6CE8\u5165\u7684\u5185\u7F6E\u5DE5\u5177\uFF1B\u5B9E\u9645\u53EF\u7528\u4EE5\u6240\u9009 preset \u4E3A\u51C6\u3002\u70B9\u51FB\u5DE5\u5177\u540D\u52A0\u5165\u63D0\u793A\uFF0C\u4E0D\u4EE3\u8868\u6388\u6743\u6216\u5F3A\u5236\u9650\u5B9A\u3002","inspector.toolCatalogEmpty":"\u672A\u8BFB\u53D6\u5230\u5BBF\u4E3B\u5DE5\u5177\u6E05\u5355\uFF1BAgent \u4ECD\u53EF\u4F7F\u7528\u5176 preset \u63D0\u4F9B\u7684\u5DE5\u5177\u3002","inspector.toolModelNote":"\u5DE5\u5177\u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.toolHint":"\u5DE5\u5177\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF0C\u7531 Agent \u51B3\u5B9A\u662F\u5426\u4EE5\u53CA\u5982\u4F55\u8C03\u7528\u5DE5\u5177\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\uFF0C\u76F4\u5230\u5728\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u6216\u5728\u8D85\u65F6\u524D\u53D6\u6D88\u3002DSH \u4FA7\u6CA1\u6709 Dify \u7684 provider/\u5DE5\u5177\u53C2\u6570\u7ED1\u5B9A\u3002","inspector.toolOutputHint":"\u8F93\u51FA\uFF1Atext\uFF08\u4E3B\u8F93\u51FA\uFF09\u3001sessionId\u3001provider\u3001model\u3001steps\u3001toolCalls\u3001turnEndReason\uFF0C\u4EE5\u53CA\u53EF\u7528\u65F6\u7684 inputTokens/outputTokens/totalTokens\u3002","inspector.iterationInput":"\u8FED\u4EE3\u8F93\u5165\uFF08JSON \u6570\u7EC4\uFF09","inspector.iterationInputHint":"\u652F\u6301\u6A21\u677F\uFF08\u9ED8\u8BA4 {{input}}\uFF09\uFF1B\u89E3\u6790\u7ED3\u679C\u5FC5\u987B\u662F JSON \u6570\u7EC4\uFF0C\u7A7A\u8F93\u5165\u6309\u7A7A\u6570\u7EC4\u5904\u7406\uFF0C\u6700\u591A 1000 \u9879\u3002","inspector.iterationParallel":"\u5E76\u884C\u6267\u884C","inspector.iterationParallelHint":"\u5F00\u542F\u540E\u6309\u6700\u5927\u5E76\u53D1\u6570\u540C\u65F6\u6267\u884C\u591A\u9879\uFF1B\u8F93\u51FA\u4ECD\u6309\u8F93\u5165\u987A\u5E8F\u6392\u5217\u3002","inspector.iterationParallelNums":"\u6700\u5927\u5E76\u53D1\u6570\uFF081\u2013100\uFF09","inspector.iterationErrorMode":"\u5355\u9879\u5931\u8D25\u5904\u7406","inspector.iterationErrorModeHint":"\u53EA\u5F71\u54CD\u5355\u8F6E\u5B50\u6B65\u9AA4\u5931\u8D25\uFF1B\u53D6\u6D88\u59CB\u7EC8\u7EC8\u6B62\u8FD0\u884C\u3002\u7EE7\u7EED\u6A21\u5F0F\u4EE5 null \u5360\u4F4D\uFF0C\u79FB\u9664\u6A21\u5F0F\u5219\u7701\u7565\u8BE5\u8F6E\u8F93\u51FA\u3002","inspector.iterationErrorTerminated":"\u7EC8\u6B62\u6574\u4E2A\u8FED\u4EE3\uFF08terminated\uFF09","inspector.iterationErrorContinue":"\u7EE7\u7EED\uFF0C\u5931\u8D25\u9879\u8F93\u51FA null\uFF08continue-on-error\uFF09","inspector.iterationErrorRemove":"\u7EE7\u7EED\uFF0C\u79FB\u9664\u5931\u8D25\u9879\u8F93\u51FA\uFF08remove-abnormal-output\uFF09","inspector.iterationFlatten":"\u62CD\u5E73\u6570\u7EC4\u8F93\u51FA","inspector.iterationFlattenHint":"\u5F53\u6BCF\u4E00\u8F6E\u8F93\u51FA\u90FD\u662F JSON \u6570\u7EC4\u65F6\uFF0C\u5C06\u7ED3\u679C\u62CD\u5E73\u4E3A\u4E00\u7EF4\u6570\u7EC4\uFF1B\u5426\u5219\u4FDD\u7559\u6BCF\u8F6E\u5B57\u7B26\u4E32\u6216 null\u3002","inspector.iterationBody":"\u8FED\u4EE3\u4F53\uFF08\u987A\u5E8F\u6B65\u9AA4\uFF09","inspector.iterationBodyHint":"\u5B50\u6B65\u9AA4\u6309\u987A\u5E8F\u6267\u884C\uFF0C\u6BCF\u4E00\u6B65\u7684\u8F93\u51FA\u6210\u4E3A\u4E0B\u4E00\u6B65\u8F93\u5165\u3002\u5F53\u524D\u4EC5\u652F\u6301\u987A\u5E8F\u666E\u901A\u8282\u70B9\uFF0C\u4E0D\u652F\u6301\u6761\u4EF6\u5206\u652F\u3001\u95EE\u9898\u5206\u7C7B\u5668\u3001\u5D4C\u5957\u8FED\u4EE3\u6216\u663E\u5F0F\u5B50\u6D41\u7A0B\u8FDE\u7EBF\u3002","inspector.iterationAddStep":"\u6DFB\u52A0\u6B65\u9AA4\u2026","inspector.iterationNoBody":"\u8FD8\u6CA1\u6709\u5B50\u6B65\u9AA4\uFF1B\u8BF7\u5148\u6DFB\u52A0\u81F3\u5C11\u4E00\u4E2A\u6B65\u9AA4\u3002","inspector.iterationEditStep":"\u7F16\u8F91","inspector.iterationMoveUp":"\u4E0A\u79FB","inspector.iterationMoveDown":"\u4E0B\u79FB","inspector.iterationRemoveStep":"\u79FB\u9664","inspector.iterationOutput":"\u8F93\u51FA\u914D\u7F6E","inspector.iterationOutputHint":"\u6BCF\u8F6E\u53D6\u6240\u9009\u5B50\u8282\u70B9\u5B57\u6BB5\uFF1B\u8FED\u4EE3\u8F93\u51FA\u4E3A\u6570\u7EC4 JSON\uFF0C\u6B65\u9AA4\u5B57\u6BB5\u542B output\u3001iteration_length\u3001failed\u3001succeeded\uFF0C\u6709\u6A21\u578B\u7528\u91CF\u65F6\u8FD8\u542B inputTokens/outputTokens/totalTokens\u3002","inspector.iterationOutputNode":"\u8F93\u51FA\u8282\u70B9","inspector.iterationOutputField":"\u8F93\u51FA\u5B57\u6BB5","inspector.iterationOutputFieldHint":"\u9ED8\u8BA4 text\uFF1B\u4E5F\u53EF\u586B\u5B50\u8282\u70B9\u7684\u5176\u5B83\u5B57\u6BB5\u540D\uFF08\u5982 structured_output\uFF09\u3002","inspector.iterationItemHint":"\u5B50\u6B65\u9AA4\u53EF\u7528\u53D8\u91CF\uFF1A{{#nodes.<\u8FED\u4EE3ID>.item#}} \u5F53\u524D\u9879\u3001{{#nodes.<\u8FED\u4EE3ID>.index#}} 0 \u8D77\u59CB\u7D22\u5F15\uFF1B\u7B2C\u4E00\u6B65\u7684 {{input}} \u4E5F\u662F\u5F53\u524D\u9879\u3002","inspector.iterationBack":"\u8FD4\u56DE\u8FED\u4EE3","inspector.iterationChildHint":"\u6B63\u5728\u7F16\u8F91\u8FED\u4EE3\u5B50\u6B65\u9AA4\uFF1B\u5B50\u6B65\u9AA4\u968F\u8FED\u4EE3\u8282\u70B9\u4E00\u8D77\u4FDD\u5B58\uFF0C\u53EF\u5F15\u7528\u5F53\u524D\u9879\u7684 item/index\u3002","inspector.loopBack":"\u8FD4\u56DE\u5FAA\u73AF","inspector.loopChildHint":"\u6B63\u5728\u7F16\u8F91\u5FAA\u73AF\u5B50\u6B65\u9AA4\uFF1B\u5B50\u6B65\u9AA4\u968F\u5FAA\u73AF\u8282\u70B9\u4E00\u8D77\u4FDD\u5B58\uFF0C\u53EF\u5F15\u7528\u5F53\u524D\u5FAA\u73AF\u53D8\u91CF\u4E0E loop_round\u3002","inspector.loopCount":"\u6700\u5927\u5FAA\u73AF\u6B21\u6570\uFF081\u2013100\uFF09","inspector.loopCountHint":"\u6700\u591A\u6267\u884C\u7684\u8F6E\u6570\uFF1B\u8FBE\u5230\u4E0A\u9650\u65F6\u4EE5 loop_completed \u7ED3\u675F\uFF0C\u53EF\u901A\u8FC7\u7EC8\u6B62\u6761\u4EF6\u6216\u201C\u8DF3\u51FA\u5FAA\u73AF\u201D\u6B65\u9AA4\u63D0\u524D\u7ED3\u675F\u3002","inspector.loopVariables":"\u5FAA\u73AF\u53D8\u91CF","inspector.loopVariablesHint":"\u53D8\u91CF\u540D\u9700\u4E3A\u5B57\u6BCD/\u6570\u5B57/\u4E0B\u5212\u7EBF\u4E14\u552F\u4E00\u3002\u5E38\u91CF\u6309\u7C7B\u578B\u6821\u9A8C\uFF08\u6570\u5B57/\u5E03\u5C14/\u5BF9\u8C61/\u6570\u7EC4\u8BF7\u586B JSON \u6587\u672C\uFF09\uFF1B\u53D8\u91CF\u6A21\u5F0F\u521D\u503C\u5FC5\u987B\u662F\u5355\u4E2A\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09\u3002","inspector.loopVariableName":"\u53D8\u91CF\u540D","inspector.loopVariableType":"\u7C7B\u578B","inspector.loopVariableMode":"\u53D6\u503C\u65B9\u5F0F","inspector.loopVariableValue":"\u521D\u503C","inspector.loopVariableValueConstant":"\u5E38\u91CF","inspector.loopVariableValueVariable":"\u53D8\u91CF\u5F15\u7528","inspector.loopVariableValueHint":"\u5E38\u91CF\uFF1A\u6570\u5B57/\u5E03\u5C14\u6216 JSON\uFF1B\u53D8\u91CF\u5F15\u7528\uFF1A\u5982 {{input}}\u3001{{#nodes.start_1.text#}}","inspector.loopVariableAdd":"+ \u6DFB\u52A0\u5FAA\u73AF\u53D8\u91CF","inspector.loopVariableRemove":"\u5220\u9664\u53D8\u91CF","inspector.loopVariableUpdateHint":"\u5FAA\u73AF\u4F53\u5185\u901A\u8FC7 variable-assigner \u4EE5\u540C\u540D\u53D8\u91CF\u5199\u5165\u65B0\u503C\uFF08\u5982 n = ...\uFF09\u5373\u53EF\u66F4\u65B0\u5FAA\u73AF\u53D8\u91CF\uFF1B\u540C\u8F6E\u540E\u7EED\u6B65\u9AA4\u7ACB\u5373\u53EF\u89C1\uFF0C\u4E0B\u4E00\u8F6E\u7EE7\u7EED\u4F7F\u7528\u3002","inspector.loopBreak":"\u5FAA\u73AF\u7EC8\u6B62\u6761\u4EF6","inspector.loopBreakHint":"\u6BCF\u8F6E\u7ED3\u675F\u540E\u68C0\u67E5\uFF1B\u6309\u903B\u8F91\u5173\u7CFB\u6EE1\u8DB3\u65F6\u7ACB\u5373\u7ED3\u675F\u5FAA\u73AF\u3002\u53EF\u7528\u5FAA\u73AF\u53D8\u91CF\u3001\u5B50\u6B65\u9AA4\u8F93\u51FA\u6216\u5916\u5C42\u5F15\u7528\uFF1B\u9996\u8F6E\u5F00\u59CB\u524D\u4E0D\u9884\u68C0\u3002","inspector.loopBreakAdd":"+ \u6DFB\u52A0\u7EC8\u6B62\u6761\u4EF6","inspector.loopBody":"\u5FAA\u73AF\u4F53\uFF08\u987A\u5E8F\u6B65\u9AA4\uFF09","inspector.loopBodyHint":"\u5B50\u6B65\u9AA4\u6BCF\u8F6E\u6309\u987A\u5E8F\u6267\u884C\uFF1B\u52A0\u5165\u201C\u8DF3\u51FA\u5FAA\u73AF\u201D\u540E\uFF0C\u4F1A\u5728\u8BE5\u6B65\u9AA4\u7ED3\u675F\u65F6\u9000\u51FA\u5FAA\u73AF\uFF0C\u540E\u7EED\u6B65\u9AA4\u4E0D\u6267\u884C\u3002\u5F53\u524D\u4EC5\u652F\u6301\u7EBF\u6027\u666E\u901A\u8282\u70B9\uFF08\u542B loop-end\uFF09\uFF0C\u4E0D\u652F\u6301\u6761\u4EF6\u5206\u652F\u3001\u5D4C\u5957\u5FAA\u73AF/\u8FED\u4EE3\u6216\u663E\u5F0F\u5B50\u6D41\u7A0B\u8FDE\u7EBF\u3002","inspector.loopNoBody":"\u8FD8\u6CA1\u6709\u5B50\u6B65\u9AA4\uFF1B\u8BF7\u5148\u6DFB\u52A0\u81F3\u5C11\u4E00\u4E2A\u6B65\u9AA4\u3002","inspector.loopEndHint":"\u8FD9\u662F\u4E00\u4E2A\u201C\u8DF3\u51FA\u5FAA\u73AF\u201D\u6B65\u9AA4\uFF1A\u6267\u884C\u5230\u5B83\u65F6\u7ED3\u675F\u5F53\u524D\u8F6E\u5E76\u8DF3\u51FA\u5FAA\u73AF\u3002\u53EA\u6709\u5FAA\u73AF\u4F53\u5185\u53EF\u4EE5\u4F7F\u7528\uFF1B\u5B83\u4E0D\u4EA7\u751F\u65B0\u8F93\u51FA\uFF0C\u540E\u7EED\u6B65\u9AA4\u4E0D\u4F1A\u6267\u884C\u3002","inspector.loopOutputHint":"\u5FAA\u73AF\u8F93\u51FA\uFF1A\u6700\u7EC8\u5FAA\u73AF\u53D8\u91CF\u4E0E loop_round\uFF081 \u57FA\uFF09\u7EC4\u6210 JSON \u4E3B\u8F93\u51FA\uFF1B\u6B65\u9AA4\u5B57\u6BB5\u542B\u5404\u53D8\u91CF\u3001loop_round\u3001loop_count\u3001completed_reason\u3001output\uFF0C\u4EE5\u53CA\u53EF\u7528\u65F6\u7684 token \u5B57\u6BB5\u3002","inspector.loopItemHint":"\u5B50\u6B65\u9AA4\u53D8\u91CF\uFF1A{{#nodes.LOOPID.<\u53D8\u91CF\u540D>#}} \u53D6\u5FAA\u73AF\u53D8\u91CF\uFF0C{{#nodes.LOOPID.loop_round#}} \u5F53\u524D\u8F6E\u6B21\uFF081 \u57FA\uFF09\u3001{{#nodes.LOOPID.loop_index#}} \u5F53\u524D\u8F6E\uFF080 \u57FA\uFF09\u3002","env.title":"\u6A21\u578B\u53D8\u91CF\uFF08\u73AF\u5883\u53D8\u91CF LLM \u7C7B\u578B\uFF09","env.subtitle":"\u591A\u4E2A LLM \u8282\u70B9\u53EF\u5F15\u7528\u540C\u4E00\u4E2A\u53D8\u91CF\uFF1B\u4FEE\u6539\u53D8\u91CF\u540E\u5F15\u7528\u8282\u70B9\u5171\u4EAB\u65B0\u6A21\u578B\u3002\u5F53\u524D\u4EC5\u652F\u6301 LLM \u7C7B\u578B\u3002","env.empty":"\u8FD8\u6CA1\u6709\u6A21\u578B\u53D8\u91CF","env.new":"+ \u65B0\u5EFA\u6A21\u578B\u53D8\u91CF","env.name":"\u53D8\u91CF\u540D","env.namePlaceholder":"\u4F8B\u5982 SHARED_MODEL","env.nameHint":"\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF1B\u6539\u540D\u4F1A\u81EA\u52A8\u540C\u6B65\u5F15\u7528\u5B83\u7684\u8282\u70B9\u3002","env.model":"\u6A21\u578B\uFF08provider / model\uFF09","env.modelPlaceholder":"\u9009\u62E9 DSH \u6A21\u578B","env.modelMissing":"\u8BF7\u9009\u62E9 provider/model\uFF08\u5F53\u524D\u4E3A\u7A7A\uFF09","env.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","env.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","env.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","env.completionHint":"\u4EFB\u586B\u4E00\u4E2A\u53C2\u6570\u5373\u8986\u76D6\u5F15\u7528\u8282\u70B9\u7684\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\uFF1B\u5168\u90E8\u7559\u7A7A\u5219\u4F7F\u7528\u5404\u8282\u70B9\u81EA\u5DF1\u7684\u53C2\u6570\u3002","env.description":"\u8BF4\u660E\uFF08\u53EF\u9009\uFF09","env.delete":"\u5220\u9664\u53D8\u91CF","env.deleteHint":"\u5220\u9664\u4F1A\u628A\u5F15\u7528\u8BE5\u53D8\u91CF\u7684 LLM \u8282\u70B9\u5207\u56DE\u8282\u70B9\u6A21\u578B\uFF08\u4E0D\u518D\u5F15\u7528\u53D8\u91CF\uFF09\u3002","env.close":"\u5173\u95ED","inspector.knowledgeBase":"\u77E5\u8BC6\u5E93","inspector.knowledgeNone":"\u672A\u9009\u62E9\u77E5\u8BC6\u5E93","inspector.knowledgeBaseHint":"\u9009\u62E9\u672C\u5730\u77E5\u8BC6\u5E93\uFF1B\u9700\u5148\u5728\u300C\u77E5\u8BC6\u5E93\u300D\u9762\u677F\u521B\u5EFA\u5E76\u6DFB\u52A0\u6587\u6863\u3002","inspector.knowledgeManage":"\u7BA1\u7406\u77E5\u8BC6\u5E93","inspector.knowledgeQuery":"\u67E5\u8BE2\u6A21\u677F","inspector.knowledgeQueryHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.knowledgeTopK":"Top K\uFF081\u201310\uFF09","inspector.knowledgeThreshold":"\u5F97\u5206\u9608\u503C\uFF08\u53EF\u9009\uFF09","inspector.knowledgeHint":"\u6309 [n] \u6807\u9898 (chunk, score) \u4E0E\u6B63\u6587\u683C\u5F0F\u5316\u68C0\u7D22\u7ED3\u679C\u4F5C\u4E3A\u8F93\u51FA\u6587\u672C\uFF1B\u65E0\u547D\u4E2D\u65F6\u8F93\u51FA\u4E3A\u7A7A\u3002\u4E5F\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 sources / count \u5B57\u6BB5\u3002"},xk={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.modelVars":"Model variables","toolbar.modelVarsTitle":"Workflow environment variables (LLM)","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.duplicate":"Duplicate","toolbar.duplicateConfirm":"There are unsaved changes; the saved version will be duplicated. Continue?","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.tool":"Tool","palette.iteration":"Iteration","palette.loop":"Loop","palette.loopEnd":"Break loop","palette.questionClassifier":"Question Classifier","palette.parameterExtractor":"Parameter Extractor","palette.aggregator":"Variable Aggregator","palette.documentExtractor":"Document Extractor","palette.listOperator":"List Operator","palette.end":"Output","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.questionClassifierDesc":"Classify input into preset categories with an LLM","palette.parameterExtractorDesc":"Extract structured parameters from input","palette.aggregatorDesc":"Pick the first available variable to merge branches","palette.documentExtractorDesc":"Extract text from local text/PDF/Office documents","palette.listOperatorDesc":"Filter, extract, sort or limit arrays","palette.endDesc":"Return workflow results to the caller","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Click or drag a node onto the canvas, then connect handles. Select a node to edit it on the right.","palette.clickHint":"Click to add or drag onto the canvas","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.promptMessages":"Prompt messages","inspector.promptMessagesHint":"Each message supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; system messages usually come first.","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"Switch this message between plain text and Jinja2","inspector.jinja2ModeHint":"Jinja2 templates (Nunjucks dialect) use mapped input variables; when enabled this message is rendered as Jinja2.","inspector.jinja2Placeholder":"e.g. {% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 input variables","inspector.jinja2VarsHint":"Map workflow values to Jinja2 variables; use {{ name }} in the template. Each value must be a single reference (like {{input}} or {{#nodes.<id>.<field>#}}); JSON arrays/objects are parsed automatically. The template only sees these mapped variables (input/nodes/vars are not implicitly available); renaming a variable rewrites its name in templates.","inspector.jinja2VarName":"Variable name","inspector.jinja2VarValue":"Reference","inspector.jinja2VarNamePlaceholder":"e.g. items","inspector.jinja2VarValuePlaceholder":"e.g. {{input}}","inspector.jinja2AddVar":"+ Add input variable","inspector.jinja2RemoveVar":"Remove","inspector.jinja2NoVars":"No input variables mapped yet; the template can only use constants.","inspector.context":"Context","inspector.contextEnabled":"Enable context variable","inspector.contextVariable":"Context variable","inspector.contextPlaceholder":"e.g. {{#nodes.knowledge_1.result#}}","inspector.contextHint":"Choose one upstream variable as context (such as a knowledge-retrieval result/text). {{#context#}} in normal prompt messages is replaced with its value. Jinja2 messages are not substituted automatically; map it explicitly as an input variable.","inspector.contextInsert":"Insert {{#context#}} into the last plain user message","inspector.contextNotUsed":"Context is enabled, but no plain prompt message contains {{#context#}}; it will not enter the prompt, although citations are still emitted.","inspector.contextPlaceholderDisabled":"The prompt contains {{#context#}}, but context is disabled; it will render as empty text.","inspector.contextMissingVariable":"Context is enabled but no variable is selected; it will render as empty context.","inspector.contextCitationsHint":"When context references a knowledge-retrieval node, its sources become the LLM citations field and are shown in the run result.","inspector.vision":"Vision (image input)","inspector.visionEnabled":"Enable image input (vision)","inspector.visionPaths":"Local image paths (one per line)","inspector.visionPlaceholder":"e.g. C:\\images\\chart.png","inspector.visionHint":"Local images are read at run time and sent as DSH image content; PNG/JPEG/WebP/GIF, up to 8 images. Dify file variables are not migrated; this uses local paths. Text-only models receive DSH text placeholders.","inspector.visionEmpty":"Vision is enabled, but no image paths are configured; this run sends no images.","inspector.visionDetail":"Image detail","inspector.visionDetailHigh":"High","inspector.visionDetailLow":"Low","inspector.visionDetailHint":"Dify-compatible field; DSH currently sizes request images through its attachment service, so this does not change runtime behavior.","inspector.messageRole":"Message role","inspector.roleSystem":"System","inspector.roleUser":"User","inspector.roleAssistant":"Assistant","inspector.addMessage":"+ Add message","inspector.addSystem":"+ System","inspector.addUser":"+ User","inspector.addAssistant":"+ Assistant","inspector.moveMessageUp":"Move up","inspector.moveMessageDown":"Move down","inspector.removeMessage":"Remove","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The Output node writes configured variables into result.outputs; without variables it passes through the upstream text.","inspector.outputs":"Output variables","inspector.outputsHint":"Configured variables are exposed in result.outputs; names must be unique across the workflow. Leave empty to keep the legacy pass-through behavior.","inspector.outputVariableName":"Variable name","inspector.outputVariableValue":"Source","inspector.outputVariableType":"Type","inspector.outputAddVariable":"+ Add output variable","inspector.outputRemoveVariable":"Remove","inspector.outputMoveUp":"Move up","inspector.outputMoveDown":"Move down","inspector.outputEmpty":"No output variables configured; the upstream text is passed through.","inspector.classifierHint":"Runs the model and follows exactly one selected class branch. Downstream input is class_name; available variables: class_name, class_label, class_id, usage. Connect an outgoing edge for every class; a missing edge fails the run when that class is selected.","inspector.classifierQuery":"Input variable","inspector.classifierQueryHint":"Supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; defaults to {{input}}.","inspector.classifierInstruction":"Classification instruction (optional)","inspector.classifierInstructionHint":"Additional rules for the model; variable references are supported and included with the class list.","inspector.classifierClasses":"Classes","inspector.classifierClassesHint":"Category descriptions are shown to the model and returned as class_name. Branch labels appear in the editor/handles and are returned as class_label. Each class id is an outgoing handle; deleting a class removes its edges.","inspector.classifierClassLabel":"Branch label","inspector.classifierClassLabelPlaceholder":"e.g. Math","inspector.classifierClassName":"Category description","inspector.classifierClassNamePlaceholder":"Describe the inputs that belong here, e.g. math or logic questions","inspector.classifierAddClass":"+ Add class","inspector.classifierRemoveClass":"Remove","inspector.classifierMoveUp":"Move up","inspector.classifierMoveDown":"Move down","inspector.classifierDefaultLabel":"Class","inspector.classifierModelHint":"Leave empty to use the DSH default model; model, temperature, max tokens and reasoning effort can be overridden.","inspector.extractorHint":"Uses a model to extract parameters from the input. Each parameter becomes an output field; downstream input is the JSON of all parameters. Available variables: each parameter name, __is_success, __reason, __usage; __is_success is 1 on success.","inspector.extractorQuery":"Input variable","inspector.extractorQueryHint":"Supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; defaults to {{input}}.","inspector.extractorInstruction":"Instruction (optional)","inspector.extractorInstructionHint":"Additional extraction rules; variable references are supported.","inspector.extractorParameters":"Parameters to extract","inspector.extractorParametersHint":"Names start with a letter or underscore and are at most 30 characters. Descriptions are sent to the model in the schema; Required is used for prompting and result validation.","inspector.extractorAddParameter":"+ Add parameter","inspector.extractorRemoveParameter":"Remove","inspector.extractorMoveUp":"Move up","inspector.extractorMoveDown":"Move down","inspector.extractorParameterName":"Name","inspector.extractorParameterType":"Type","inspector.extractorParameterDescription":"Description","inspector.extractorParameterRequired":"Required","inspector.extractorParameterOptions":"Enum options (comma separated, optional)","inspector.extractorParameterOptionsHint":"String parameters only; used as an enum constraint for the model and result validation, exported as the select type.","inspector.extractorParameterDescriptionPlaceholder":"Describe the parameter, e.g. user name","inspector.extractorParameterDefaultDescription":"Describe the parameter to extract","inspector.extractorEmpty":"No parameters configured; add at least one before saving or running.","inspector.extractorModelHint":"Leave empty to use the DSH default model; model, temperature, max tokens and reasoning effort can be overridden.","inspector.aggregatorHint":"Selects the first executed variable in list order; references to unexecuted branches are skipped. Without grouping the output is output; with grouping enabled the outputs are <group>.output and the primary output is the first matched group. If no candidate is available, the node succeeds with an empty output and no output field.","inspector.aggregatorOutputType":"Output type (hint)","inspector.aggregatorOutputTypeHint":"Used for DSL and editor hints; the selected value is preserved at run time.","inspector.aggregatorVariables":"Variables (in priority order)","inspector.aggregatorVariablesHint":"Each entry must be a single reference; the first resolvable reference is selected. Available variables are listed below.","inspector.aggregatorVariablePlaceholder":"e.g. {{#nodes.tpl_a.text#}}","inspector.aggregatorAddVariable":"+ Add variable","inspector.aggregatorRemoveVariable":"Remove","inspector.aggregatorMoveUp":"Move up","inspector.aggregatorMoveDown":"Move down","inspector.aggregatorEmpty":"No variables configured; add at least one before saving or running.","inspector.aggregatorGroupEnabled":"Enable grouping","inspector.aggregatorGroupEnabledHint":"When enabled, multiple groups can be aggregated; each group picks its first available input. Downstream references use {{#nodes.<id>.<group>.output#}}.","inspector.aggregatorGroups":"Groups","inspector.aggregatorAddGroup":"+ Add group","inspector.aggregatorGroupName":"Group name","inspector.aggregatorGroupRemove":"Remove group","inspector.aggregatorGroupHint":"Group names start with a letter or underscore, are unique and at most 30 characters; renaming a group does not update downstream references.","inspector.documentHint":"Reads local files and extracts text. The input may resolve to one path or a JSON array of paths. PDF/DOCX/XLSX/PPTX use the DSH-bundled Python helper; text-like formats are handled in Node. Each file is capped at 20 MB; an empty input succeeds with empty text.","inspector.documentSource":"Input (local path or JSON array)","inspector.documentSourceHint":'Supports templates such as {{input}} or {{#nodes.start.input#}}. The value may be one local path or a JSON string array (for example ["C:/docs/a.pdf","C:/docs/b.docx"]). Relative paths resolve from the Host process working directory.',"inspector.documentFormatsHint":"Supports txt/md/html/xml/log/ini/toml/code text, json, yaml/yml and csv/tsv; plus pdf (pypdf), docx (python-docx), xlsx (openpyxl) and pptx (python-pptx). doc/xls/ppt, images and audio/video are not supported.","inspector.listHint":"The input must resolve to JSON array text. Operations run in the order filter \u2192 extract Nth \u2192 sort \u2192 take first N; an empty array skips all operations. The item type controls strict validation and which operators are available.","inspector.listSource":"Input (JSON array)","inspector.listSourceHint":"Supports templates such as {{input}} or {{#nodes.<id>.result#}}; the resolved value must be JSON array text.","inspector.listItemType":"Item type","inspector.listItemTypeHint":"Elements are strictly validated against this type at run time; mismatches return LIST_SOURCE_TYPE_MISMATCH.","inspector.listFilter":"Filter conditions","inspector.listFilterEnabled":"Enable filter","inspector.listFilterAdd":"+ Add condition","inspector.listFilterRemove":"Remove","inspector.listFilterKey":"File field","inspector.listFilterOperator":"Operator","inspector.listFilterValue":"Value","inspector.listFilterEmpty":"With filtering enabled and no conditions, the result is empty (same as the reference implementation).","inspector.listConditionValuePlaceholder":"Value (variables supported)","inspector.listFileListPlaceholder":'List value, e.g. ["image"] or image,document',"inspector.listExtract":"Extract item","inspector.listExtractEnabled":"Enable extract Nth","inspector.listExtractSerial":"Index (1-based, variables supported)","inspector.listExtractHint":"Runs after filtering and before sorting/limiting; out-of-range or invalid indexes return LIST_INVALID_INDEX.","inspector.listOrder":"Sort","inspector.listOrderEnabled":"Enable sort","inspector.listOrderDirection":"Direction","inspector.listOrderAsc":"Ascending","inspector.listOrderDesc":"Descending","inspector.listOrderKey":"File field","inspector.listOrderHint":"Strings sort by Unicode code point; numbers and booleans by value; file arrays by the selected field.","inspector.listLimit":"Take first N","inspector.listLimitEnabled":"Enable top N","inspector.listLimitSize":"Count","inspector.listLimitHint":"0 returns an empty array; a negative value disables the limit.","inspector.listOutputHint":"Outputs: result (JSON array text, same as primary output), first_record, last_record, count. For an empty array first_record/last_record are empty strings.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","inspector.runSingle":"Run node only","inspector.runSingleHint":"Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.singleOutput":"Node only","run.singleHint":"Executed only this node (no upstream/downstream; no run-history entry)","single.title":"Run node only","single.desc":"Only the selected node runs; upstream and downstream nodes are skipped.","single.input":"Input (passed as this node's input)","single.note":"Upstream outputs and variables are empty; templates referencing them may fail.","single.run":"Run","single.cancel":"Cancel","run.stop":"Stop run","run.cancelled":"Run cancelled","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","kb.pickFile":"Read text file","kb.pickFileHint":"Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)","kb.fileEmpty":"The file is empty.","kb.fileTooLarge":"The file exceeds the 300,000 character limit.","kb.fileReadFailed":"Failed to read the file.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.reasoning":"Reasoning","run.citations":"Citations","run.classBranch":"Class","run.extractFailed":"Extraction validation failed","run.outputs":"Output variables","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.nodeError":"error","run.retrying":"retrying","run.retries":"retries","run.fallbackDefault":"default value","run.fallbackFailBranch":"fail branch","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.runningTo":"Running to","status.runningSingle":"Running node only","status.done":"Run finished","status.ranTo":"Stopped at","status.ranSingle":"Ran node only","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","run.iterationItem":"Iteration","run.loopItem":"Loop","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","palette.toolDesc":"Complete a tool task through a DSH agent tool loop","palette.iterationDesc":"Run ordered steps for each array item","palette.loopDesc":"Repeat ordered steps up to a limit with loop variables and break conditions","palette.section.knowledge":"Knowledge","palette.knowledge":"Knowledge retrieval","palette.knowledgeDesc":"Retrieve relevant chunks from a local knowledge base","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.modelVariableMode":"Use a workflow model variable (shared)","inspector.modelVariable":"Model variable","inspector.modelVariableMissingOption":"missing variable","inspector.modelVariableMissingHint":"The referenced model variable does not exist; create it in the Model variables panel or choose another one.","inspector.modelVariableBound":"Effective model:","inspector.modelVariableParamsOverride":"parameters from variable","inspector.modelVariableParamsOverrideHint":"This model variable sets completion parameters; node temperature, max tokens and reasoning effort are ignored.","inspector.modelVariableHint":"Model variables are shared by LLM nodes; changing one updates every node that references it. If the variable has no completion parameters, node temperature, max tokens and reasoning effort remain the fallback.","inspector.manageModelVariables":"Manage model variables","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.maxTokens":"Max output tokens (optional)","inspector.separateReasoning":"Separate <think> reasoning tags","inspector.separateReasoningHint":"When enabled, <think>\u2026</think> content moves from text into reasoning_content; native DSH reasoning is always streamed separately.","inspector.llmParamsHint":"The DSH LLM service currently accepts temperature, max_tokens and reasoning_effort; top_p, frequency penalty, presence penalty and stop are not available yet.","inspector.structuredOutput":"Enable structured output","inspector.structuredOutputHint":"DSH has no native response_format: when enabled, the JSON Schema is added to the prompt and the model output is parsed and validated. A non-conforming answer fails the node.","inspector.schemaFields":"Fields","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI generate","inspector.schemaAiHint":"Describe the fields, types and required fields in natural language. The current LLM node model (or the DSH default) generates a JSON Schema; the result replaces the current Schema.","inspector.schemaAiPlaceholder":"e.g. Extract the review sentiment (positive/negative/neutral), a confidence score 0\u20131, and a short summary.","inspector.schemaAiDescription":"Schema description","inspector.schemaAiGenerate":"Generate JSON Schema","inspector.schemaAiGenerating":"Generating\u2026","inspector.schemaAiDescriptionRequired":"Describe the fields you want first.","inspector.schemaAiResultHint":"After generation the editor switches to the JSON Schema tab; you can keep editing there or switch back to Fields for top-level changes.","inspector.schemaAddField":"+ Add field","inspector.schemaRemoveField":"Remove","inspector.schemaFieldName":"Field name","inspector.schemaFieldType":"Type","inspector.schemaFieldDescription":"Description (optional)","inspector.schemaFieldRequired":"Required","inspector.schemaFieldEnumValues":"Enum values (comma-separated)","inspector.schemaEmpty":"Schema is empty","inspector.schemaInvalidPrefix":"Invalid schema: ","inspector.schemaMustObject":"Schema must be a JSON object","inspector.schemaFieldsUnsupported":"This schema cannot be shown in the field editor (root must be object with object properties); edit it in JSON Schema.","inspector.structuredOutputResultHint":"On success the validated JSON is output as text and structured_output; top-level fields are available as {{#nodes.<id>.structured_output.<field>#}}.","inspector.errorHandling":"Error handling","inspector.errorHandlingHint":'After retries are exhausted, continue with the configured strategy; a fail branch needs an edge from the "error" outlet below the node.',"inspector.retryOnFailure":"Retry on failure","inspector.retryMax":"Max retries (1\u201310)","inspector.retryInterval":"Retry interval (ms, 100\u20135000)","inspector.retryBackoff":"Exponential backoff","inspector.retryBackoffHint":"When enabled, the wait grows by the backoff multiplier and is capped by the max interval; otherwise a fixed interval is used.","inspector.retryMultiplier":"Backoff multiplier (1\u201310)","inspector.retryMaxInterval":"Max backoff interval (ms)","inspector.retryHint":"Only transient failures such as networks, model services, timeouts and 5xx responses are retried; cancellations and deterministic configuration errors are not.","inspector.errorStrategy":"Fallback strategy","inspector.errorStrategyNone":"Stop the run (default)","inspector.errorStrategyDefault":"Continue with default values","inspector.errorStrategyFailBranch":"Take the fail branch","inspector.defaultValues":"Default outputs on failure","inspector.defaultValuesHint":'Only used with "Continue with default values"; text becomes the next node input, other fields are referenced as {{#nodes.<id>.<field>#}}.',"inspector.defaultValueAdd":"+ Add default output","inspector.defaultValueRemove":"Remove","inspector.defaultValueKey":"Output field","inspector.defaultValueType":"Type","inspector.defaultValueValue":"Default value","inspector.defaultValueKeyPlaceholder":"Field name","inspector.failBranchHint":'Connect the "error" outlet below the node to an error handler. On failure the node exposes error_message and error_type, then continues along the fail branch.',"inspector.defaultValueErrorsHint":"On failure error_message and error_type are always added; default value types are preserved in Dify DSL.","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.","inspector.toolBridgeHint":"DSH exposes no plugin API that executes a tool by name. The Tool node completes a task through a DSH agent tool loop: calls still pass through permissions, approval and the sandbox. Dify tool marketplaces, provider/tool_name selections and parameter schemas cannot be migrated.","inspector.toolHints":"Tool hints (optional)","inspector.toolHintsHint":"Tool names the agent should try first (comma or newline separated). This is task guidance only, not an enforced limit; the selected preset decides which tools are available.","inspector.toolCatalog":"Tools visible to the host scope (read-only)","inspector.toolCatalogHint":"Lists entries returned by ctx.tools.getAll() in the plugin scope; preset-injected built-in tools may be absent. Actual availability follows the selected preset. Clicking adds a hint only; it grants nothing and does not restrict the agent.","inspector.toolCatalogEmpty":"No host tool catalog was read; the agent can still use the tools provided by its preset.","inspector.toolModelNote":"Tool nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.toolHint":"Creates a real DSH agent session and lets the agent decide whether and how to call tools. Tool calls that need approval stay paused until approved in that session or the timeout expires. Dify provider/tool parameter bindings have no DSH equivalent.","inspector.toolOutputHint":"Outputs: text (primary), sessionId, provider, model, steps, toolCalls, turnEndReason, plus inputTokens/outputTokens/totalTokens when available.","inspector.iterationInput":"Iteration input (JSON array)","inspector.iterationInputHint":"Template supporting variables (default {{input}}). It must resolve to a JSON array; empty input means an empty array, up to 1000 items.","inspector.iterationParallel":"Run in parallel","inspector.iterationParallelHint":"Executes multiple items concurrently up to the limit; outputs stay in input order.","inspector.iterationParallelNums":"Maximum parallelism (1\u2013100)","inspector.iterationErrorMode":"Item failure handling","inspector.iterationErrorModeHint":"Applies only to a single item failure; cancellation always stops the run. Continue modes store null for the failed item; remove mode omits its output.","inspector.iterationErrorTerminated":"Stop the iteration (terminated)","inspector.iterationErrorContinue":"Continue with null for the failed item (continue-on-error)","inspector.iterationErrorRemove":"Continue and omit the failed output (remove-abnormal-output)","inspector.iterationFlatten":"Flatten array outputs","inspector.iterationFlattenHint":"When every item output is a JSON array, flatten all elements into one array; otherwise keep per-item strings or null.","inspector.iterationBody":"Body (ordered steps)","inspector.iterationBodyHint":"Steps run in order and each step output becomes the next input. Only linear regular nodes are supported; branches, question classifiers, nested iterations and explicit body edges are not supported yet.","inspector.iterationAddStep":"Add step\u2026","inspector.iterationNoBody":"No body steps yet; add at least one step.","inspector.iterationEditStep":"Edit","inspector.iterationMoveUp":"Up","inspector.iterationMoveDown":"Down","inspector.iterationRemoveStep":"Remove","inspector.iterationOutput":"Output","inspector.iterationOutputHint":"Each round reads the selected field from the selected child; the iteration output is a JSON array and step fields include output, iteration_length, failed and succeeded, plus inputTokens/outputTokens/totalTokens when model usage is present.","inspector.iterationOutputNode":"Output node","inspector.iterationOutputField":"Output field","inspector.iterationOutputFieldHint":"Defaults to text; other child field names (such as structured_output) are allowed.","inspector.iterationItemHint":"Child variables: {{#nodes.<iteration-id>.item#}} current item and {{#nodes.<iteration-id>.index#}} 0-based index; the first step also receives the item as {{input}}.","inspector.iterationBack":"Back to iteration","inspector.iterationChildHint":"Editing an iteration child step; it is saved with its iteration node and can reference the current item/index.","inspector.loopBack":"Back to loop","inspector.loopChildHint":"Editing a loop child step; it is saved with its loop node and can reference the current loop variables and loop_round.","inspector.loopCount":"Maximum loop count (1\u2013100)","inspector.loopCountHint":"Maximum rounds to run. Reaching the limit ends with loop_completed; a break condition or a Break loop step can stop it earlier.","inspector.loopVariables":"Loop variables","inspector.loopVariablesHint":"Names must be unique identifiers (letters, digits, underscore). Constants are validated by type (number/boolean/object/array use JSON text); variable mode requires a single reference such as {{input}} or {{#nodes.<id>.<field>#}}.","inspector.loopVariableName":"Name","inspector.loopVariableType":"Type","inspector.loopVariableMode":"Mode","inspector.loopVariableValue":"Initial value","inspector.loopVariableValueConstant":"Constant","inspector.loopVariableValueVariable":"Variable reference","inspector.loopVariableValueHint":"Constant: number/boolean or JSON; variable reference: e.g. {{input}} or {{#nodes.start_1.text#}}","inspector.loopVariableAdd":"+ Add loop variable","inspector.loopVariableRemove":"Remove variable","inspector.loopVariableUpdateHint":"Inside the loop, a variable-assigner that targets the same variable name updates the loop variable; later steps in the same round see it immediately and the next round continues with it.","inspector.loopBreak":"Loop termination conditions","inspector.loopBreakHint":"Checked after each round; matching the logic stops the loop. Loop variables, child outputs and outer references are available. No pre-round check is performed.","inspector.loopBreakAdd":"+ Add termination condition","inspector.loopBody":"Loop body (ordered steps)","inspector.loopBodyHint":"Steps run in order each round. A Break loop step exits the loop when reached; later steps are skipped. Only linear regular nodes (including loop-end) are supported; branches, nested containers and explicit body edges are not.","inspector.loopNoBody":"No body steps yet; add at least one step.","inspector.loopEndHint":"A Break loop step ends the current round and exits the loop when reached. It is only valid inside a loop and produces no new output; later steps do not run.","inspector.loopOutputHint":"The loop output is a JSON object of final loop variables plus loop_round (1-based). Step fields include each variable, loop_round, loop_count, completed_reason and output, plus token fields when available.","inspector.loopItemHint":"Child variables: {{#nodes.LOOPID.<name>#}} reads a loop variable; {{#nodes.LOOPID.loop_round#}} is the current 1-based round and {{#nodes.LOOPID.loop_index#}} the 0-based round.","env.title":"Model variables (LLM environment variables)","env.subtitle":"Several LLM nodes can reference the same variable; editing it updates all referencing nodes. Only the LLM type is supported for now.","env.empty":"No model variables yet","env.new":"+ New model variable","env.name":"Variable name","env.namePlaceholder":"e.g. SHARED_MODEL","env.nameHint":"Start with a letter or underscore; use letters, digits and underscores only. Renaming updates referencing nodes automatically.","env.model":"Model (provider / model)","env.modelPlaceholder":"Choose a DSH model","env.modelMissing":"Choose a provider/model (currently empty)","env.temperature":"Temperature (optional, 0\u20132)","env.maxTokens":"Max output tokens (optional)","env.reasoningEffort":"Reasoning effort (optional)","env.completionHint":"Setting any parameter overrides the referencing nodes\u2019 temperature/max tokens/reasoning effort; leave all empty to use each node\u2019s own parameters.","env.description":"Description (optional)","env.delete":"Delete variable","env.deleteHint":"Deleting switches referencing LLM nodes back to node-level model selection.","env.close":"Close","inspector.knowledgeBase":"Knowledge base","inspector.knowledgeNone":"No knowledge base selected","inspector.knowledgeBaseHint":"Select a local knowledge base; create one and add documents in the Knowledge panel first.","inspector.knowledgeManage":"Manage knowledge bases","inspector.knowledgeQuery":"Query template","inspector.knowledgeQueryHint":"Supports variables; defaults to {{input}}.","inspector.knowledgeTopK":"Top K (1\u201310)","inspector.knowledgeThreshold":"Score threshold (optional)","inspector.knowledgeHint":'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.'},Lm={llm:"palette.llm","template-transform":"palette.template","variable-assigner":"palette.assigner",code:"palette.code",http:"palette.http",agent:"palette.agent",tool:"palette.tool","parameter-extractor":"palette.parameterExtractor","variable-aggregator":"palette.aggregator","document-extractor":"palette.documentExtractor","list-operator":"palette.listOperator","knowledge-retrieval":"palette.knowledge"},kk={terminated:"inspector.iterationErrorTerminated","continue-on-error":"inspector.iterationErrorContinue","remove-abnormal-output":"inspector.iterationErrorRemove"},Sk={...Lm,"loop-end":"palette.loopEnd"},We=class extends Error{constructor(t,o){super(t);Na(this,"code");this.name="StudioApiError",this.code=o}};function Rm(e){let n=`/workflow-canvas/${e}`;if(typeof document>"u")return n;try{let t=new URL(document.baseURI);return t.protocol!=="http:"&&t.protocol!=="https:"?n:(t.pathname.endsWith("/")||(t.pathname+="/"),t.search="",t.hash="",new URL(`workflow-canvas/${e}`,t).pathname)}catch{return n}}async function Ke(e,n={},t=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),t);try{let i;try{i=await fetch(Rm(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:o.signal,credentials:"same-origin"})}catch(u){throw o.signal.aborted?new We("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new We(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${u instanceof Error?u.message:String(u)}`,"CONNECTION")}let s;try{s=await i.json()}catch{throw new We(`HTTP ${i.status}`,"PARSE")}let l=s!==null&&typeof s=="object"?s:{};if(!i.ok||l.ok===!1){let u=l.error!==null&&typeof l.error=="object"?l.error:{},d=typeof u.message=="string"?u.message:`HTTP ${i.status}`,f=typeof u.code=="string"?u.code:void 0;throw new We(d,f)}if(!("value"in l))throw new We("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return l.value}finally{clearTimeout(r)}}async function Nk(e,n,t,o=6e5,r){let i=new AbortController,s=setTimeout(()=>i.abort(),o),l=()=>i.abort();r&&(r.aborted?i.abort():r.addEventListener("abort",l,{once:!0}));try{let u;try{u=await fetch(Rm(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:i.signal,credentials:"same-origin"})}catch(b){throw r?.aborted?new We("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new We("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new We(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${b instanceof Error?b.message:String(b)}`,"CONNECTION")}if(!u.ok){let b=`HTTP ${u.status}`,g;try{let w=await u.json();typeof w.error?.message=="string"&&(b=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new We(b,g)}if(!(u.headers.get("content-type")??"").includes("ndjson")){let b="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",g;try{let w=await u.json();typeof w.error?.message=="string"&&(b=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new We(b,g??"PARSE")}if(!u.body)throw new We("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let f=u.body.getReader(),m=new TextDecoder,p="",h=b=>{let g=b.trim();if(g==="")return;let w;try{w=JSON.parse(g)}catch{throw new We("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(w!==null&&typeof w=="object"&&w.type==="run-error"){let y=w.error;throw new We(typeof y?.message=="string"?y.message:"\u8FD0\u884C\u5931\u8D25",typeof y?.code=="string"?y.code:"RUN_ERROR")}t(w)};for(;;){let{value:b,done:g}=await f.read();if(g)break;p+=m.decode(b,{stream:!0});let w=p.indexOf(`
`);for(;w>=0;){let y=p.slice(0,w);p=p.slice(w+1),h(y),w=p.indexOf(`
`)}}p+=m.decode(),p.trim()!==""&&h(p)}catch(u){throw r?.aborted?new We("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new We("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):u}finally{clearTimeout(s),r?.removeEventListener("abort",l)}}function na(e){try{let n=new Date(e);return Number.isNaN(n.getTime())?e:n.toDateString()===new Date().toDateString()?n.toLocaleTimeString():n.toLocaleString()}catch{return e}}function oa(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function Am(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function ra(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function Mm(e){let t=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return t.length>140?`${t.slice(0,140)}\u2026`:t}var _k={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)",tool:"var(--dsw-alias-state-warn-primary, #d99a2b)",iteration:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",loop:"var(--dsw-alias-state-warn-primary, #d99a2b)","loop-end":"var(--dsw-alias-state-error-primary, #e5604d)","question-classifier":"var(--dsw-alias-state-success-primary, #3aa675)","parameter-extractor":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-aggregator":"var(--dsw-alias-state-success-primary, #3aa675)","document-extractor":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","list-operator":"var(--dsw-alias-button-info-fill, #4d7cff)","knowledge-retrieval":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},Ac={start:"START",end:"OUT",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT",tool:"TOOL",iteration:"ITER",loop:"LOOP","loop-end":"BREAK","question-classifier":"QC","parameter-extractor":"PE","variable-aggregator":"AGG","document-extractor":"DOC","list-operator":"LIST","knowledge-retrieval":"KB"};function Dm(e,n,t,o="output"){let r=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,i;if(e==="start")i={kind:e,title:t.start,input:t.input};else if(e==="llm")i={kind:e,title:t.llm,promptMessages:[{role:"user",text:"{{input}}"}]};else if(e==="template-transform")i={kind:e,title:t.template,template:"{{input}}"};else if(e==="if-else")i={kind:e,title:t.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]};else if(e==="variable-assigner")i={kind:e,title:t.assigner,assignments:[{name:"var1",value:"{{input}}"}]};else if(e==="code")i={kind:e,title:t.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`};else if(e==="http")i={kind:e,title:t.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4};else if(e==="agent"||e==="tool")i={kind:e,title:e==="agent"?t.agent:t.tool,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4,...e==="tool"?{allowedTools:[]}:{}};else if(e==="iteration")i={kind:e,title:t.iteration,iteratorSource:"{{input}}",bodyOrder:[],outputNodeId:"",outputField:"text",isParallel:!1,parallelNums:10,errorHandleMode:"terminated",flattenOutput:!0};else if(e==="loop")i={kind:e,title:t.loop,loopCount:10,loopVariables:[],breakConditions:[],breakLogic:"and",bodyOrder:[]};else if(e==="loop-end")i={kind:e,title:t.loopEnd};else if(e==="question-classifier"){let s=t.classLabel;i={kind:e,title:t.classifier,query:"{{input}}",instruction:"",classes:[{id:"class-1",name:`${s} 1`,label:`${s} 1`},{id:"class-2",name:`${s} 2`,label:`${s} 2`}]}}else e==="parameter-extractor"?i={kind:e,title:t.extractor,query:"{{input}}",instruction:"",parameters:[]}:e==="variable-aggregator"?i={kind:e,title:t.aggregator,outputType:"any",variables:[]}:e==="document-extractor"?i={kind:e,title:t.documentExtractor,documentSource:"{{input}}"}:e==="list-operator"?i={kind:e,title:t.listOperator,listSource:"{{input}}",listItemType:"string",listFilter:{enabled:!1,conditions:[]},listExtract:{enabled:!1,serial:"1"},listOrder:{enabled:!1,key:"",direction:"asc"},listLimit:{enabled:!1,size:10}}:e==="answer"?i={kind:e,title:t.answer,answer:"{{input}}"}:e==="knowledge-retrieval"?i={kind:e,title:t.knowledge,knowledgeBaseId:"",query:"{{input}}",topK:3,scoreThreshold:0}:e==="end"?i={kind:e,title:t.end,outputs:[{name:o,value:"{{input}}",type:"string"}]}:i={kind:e,title:t.end};return{id:r,type:e,position:n,data:i}}function Ek(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end"){let o=e.outputs??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="question-classifier")return(e.classes??[]).map(r=>r.label||r.name).join(" / ")||"\u2014";if(e.kind==="parameter-extractor"){let o=e.parameters??[];return o.length>0?o.map(r=>`${r.name}: ${r.type}`).join(" \xB7 "):"\u2014"}if(e.kind==="variable-aggregator")return e.advancedSettings?.groupEnabled===!0?e.advancedSettings.groups.map(o=>o.groupName).join(" / ")||"\u2014":(e.variables??[]).join(" | ")||"\u2014";if(e.kind==="document-extractor")return e.documentSource?.trim()||"{{input}}";if(e.kind==="list-operator"){let o=[e.listSource?.trim()||"{{input}}"];return e.listFilter?.enabled&&o.push(`filter ${e.listFilter.conditions.length}`),e.listExtract?.enabled&&o.push(`#${e.listExtract.serial}`),e.listOrder?.enabled&&o.push(e.listOrder.direction==="desc"?"sort \u2193":"sort \u2191"),e.listLimit?.enabled&&o.push(`top ${e.listLimit.size}`),o.join(" \xB7 ")}if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],i=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(i=>i.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent"||e.kind==="tool"){let o=e.kind==="tool"?"\u5DE5\u5177 \xB7 Agent \u6865\u63A5":"Agent",r=e.kind==="tool"?e.allowedTools??[]:[],i=r.length>0?`
\u63D0\u793A\u5DE5\u5177\uFF1A${r.slice(0,4).join("\u3001")}${r.length>4?" \u7B49":""}`:"";return`${o} \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}${i}`}if(e.kind==="iteration"){let o=e.bodyOrder?.length??0,r=e.isParallel?`\u5E76\u884C ${e.parallelNums??10}`:"\u4E32\u884C";return`\u8FED\u4EE3 \xB7 ${o} \u6B65 \xB7 ${r}
${e.iteratorSource?.trim()||"{{input}}"}`}if(e.kind==="loop"){let o=e.loopVariables??[],r=e.breakConditions??[];return`\u5FAA\u73AF \xB7 \u6700\u591A ${e.loopCount??10} \u8F6E \xB7 ${o.length} \u53D8\u91CF \xB7 ${r.length} \u6761\u4EF6
${o.map(i=>`${i.label}=${i.valueType==="variable"?i.value:i.value||"\u2014"}`).join(" \xB7 ")||"\u65E0\u5FAA\u73AF\u53D8\u91CF"}`}if(e.kind==="loop-end")return"\u8DF3\u51FA\u5F53\u524D\u5FAA\u73AF";if(e.kind==="llm"){let r=[...ea(e)].reverse().find(l=>l.role==="user"),i=r?r.editionType==="jinja2"?`Jinja2 \xB7 ${(r.jinja2Text??"").trim()||"\u2014"}`:r.text.trim()||"{{input}}":"{{input}}",s=e.provider&&e.model?`${e.provider} / ${e.model}`:"";return s?`${s}
${i}`:i}if(e.kind==="knowledge-retrieval")return`\u77E5\u8BC6\u68C0\u7D22${e.knowledgeBaseId?"":"\uFF08\u672A\u9009\u62E9\u77E5\u8BC6\u5E93\uFF09"}
${e.query?.trim()||"{{input}}"}
Top K ${e.topK??3}`;let n=e.provider&&e.model?`${e.provider} / ${e.model}`:"",t=e.prompt?.trim()||"{{input}}";return n?`${n}
${t}`:t}var Ck=["string","number","integer","boolean","object","array","enum"];function qr(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Tk(e){if(Array.isArray(e.enum))return"enum";let n=e.type;return n==="number"||n==="integer"||n==="boolean"||n==="object"||n==="array"?n:n==="enum"?"enum":"string"}function aa(e){return e.map(n=>typeof n=="string"?n:JSON.stringify(n)).join(", ")}function Ok(e){return e.split(",").map(n=>n.trim()).filter(n=>n!=="").map(n=>{try{return JSON.parse(n)}catch{return n}})}function Ik(e){if(e.trim()==="")return{error:"empty"};let n;try{n=JSON.parse(e)}catch{return{error:"invalid"}}if(!qr(n)||n.type!=="object")return{error:"invalid"};let t=n.properties===void 0?{}:n.properties;if(!qr(t))return{error:"invalid"};let o=new Set(Array.isArray(n.required)?n.required.filter(i=>typeof i=="string"):[]),r=[];for(let[i,s]of Object.entries(t)){if(!qr(s))return{error:"invalid"};let l=Tk(s);r.push({name:i,type:l,description:typeof s.description=="string"?s.description:"",required:o.has(i),enumText:l==="enum"&&Array.isArray(s.enum)?aa(s.enum):"",raw:s})}return{root:n,fields:r}}function Ak(e,n){let t={},o=[];for(let i of n)i.name!==""&&(t[i.name]=i.raw,i.required&&o.push(i.name));let r={...e,type:"object",properties:t,required:o};return JSON.stringify(r,null,2)}function Mk(e,n){let t={...e};return n==="enum"?(delete t.type,delete t.properties,delete t.items,t.enum=Array.isArray(t.enum)&&t.enum.length>0?t.enum:["value"],t):(delete t.enum,t.type=n,n==="object"?(qr(t.properties)||(t.properties={}),delete t.items):n==="array"?(qr(t.items)||(t.items={type:"string"}),delete t.properties):(delete t.properties,delete t.items),t)}function Dk({field:e,allNames:n,index:t,onRename:o,onTypeChange:r,onRequiredChange:i,onDescriptionChange:s,onEnumChange:l,onRemove:u,t:d}){let[f,m]=(0,H.useState)(e.name),[p,h]=(0,H.useState)(e.description),[b,g]=(0,H.useState)(e.enumText);(0,H.useEffect)(()=>{m(e.name)},[e.name]),(0,H.useEffect)(()=>{h(e.description)},[e.description]),(0,H.useEffect)(()=>{g(e.enumText)},[e.enumText]);let w=()=>{let S=f.trim();if(S===e.name){m(e.name);return}if(S===""||n.some(N=>N===S)){m(e.name);return}o(t,S)},y=()=>{let S=p.trim();S!==e.description&&s(t,S)},_=()=>{let S=Ok(b);if(S.length===0){g(e.enumText);return}aa(S)!==e.enumText&&l(t,S)},v=S=>N=>{N.key==="Enter"&&(N.preventDefault(),S())};return(0,a.jsxs)("div",{className:"wfc-schema-row",children:[(0,a.jsxs)("div",{className:"wfc-schema-row-main",children:[(0,a.jsx)("input",{value:f,onChange:S=>m(S.target.value),onBlur:w,onKeyDown:v(w),placeholder:d("inspector.schemaFieldName"),"aria-label":d("inspector.schemaFieldName"),spellCheck:!1}),(0,a.jsx)("select",{value:e.type,onChange:S=>r(t,S.target.value),"aria-label":d("inspector.schemaFieldType"),children:Ck.map(S=>(0,a.jsx)("option",{value:S,children:S},S))}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-schema-remove",onClick:()=>u(t),title:d("inspector.schemaRemoveField"),children:d("inspector.schemaRemoveField")})]}),(0,a.jsxs)("div",{className:"wfc-schema-row-sub",children:[(0,a.jsxs)("label",{className:"wfc-schema-required",children:[(0,a.jsx)("input",{type:"checkbox",checked:e.required,onChange:S=>i(t,S.target.checked)}),(0,a.jsx)("span",{children:d("inspector.schemaFieldRequired")})]}),(0,a.jsx)("input",{className:"wfc-schema-desc",value:p,onChange:S=>h(S.target.value),onBlur:y,onKeyDown:v(y),placeholder:d("inspector.schemaFieldDescription"),"aria-label":d("inspector.schemaFieldDescription"),spellCheck:!1})]}),e.type==="enum"&&(0,a.jsx)("input",{className:"wfc-schema-enum",value:b,onChange:S=>g(S.target.value),onBlur:_,onKeyDown:v(_),placeholder:d("inspector.schemaFieldEnumValues"),"aria-label":d("inspector.schemaFieldEnumValues"),spellCheck:!1})]})}function Pk({schemaText:e,onChange:n,t}){let o=(0,H.useMemo)(()=>Ik(e),[e]);if(o.error==="empty")return(0,a.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaEmpty")});if(o.error!==void 0||!o.root||!o.fields)return(0,a.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaFieldsUnsupported")});let r=o.root,i=o.fields,s=i.map(g=>g.name),l=g=>{n(Ak(r,g))},u=()=>{let g=i.length+1,w=`field${g}`;for(;s.includes(w);)g+=1,w=`field${g}`;l([...i,{name:w,type:"string",description:"",required:!1,enumText:"",raw:{type:"string"}}])},d=(g,w)=>{l(i.map((y,_)=>_===g?{...y,name:w}:y))},f=(g,w)=>{l(i.map((y,_)=>{if(_!==g)return y;let v=Mk(y.raw,w);return{...y,type:w,raw:v,enumText:w==="enum"?aa(Array.isArray(v.enum)?v.enum:[]):""}}))},m=(g,w)=>{l(i.map((y,_)=>_===g?{...y,required:w}:y))},p=(g,w)=>{l(i.map((y,_)=>{if(_!==g)return y;let v={...y.raw};return w===""?delete v.description:v.description=w,{...y,description:w,raw:v}}))},h=(g,w)=>{l(i.map((y,_)=>{if(_!==g)return y;let v={...y.raw,enum:w};return{...y,raw:v,enumText:aa(w)}}))},b=g=>{l(i.filter((w,y)=>y!==g))};return(0,a.jsxs)("div",{className:"wfc-schema-editor",children:[i.map((g,w)=>(0,a.jsx)(Dk,{field:g,allNames:s,index:w,onRename:d,onTypeChange:f,onRequiredChange:m,onDescriptionChange:p,onEnumChange:h,onRemove:b,t},g.name)),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:u,children:t("inspector.schemaAddField")})})]})}function ia(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"};if(e==="fail-branch")return{stroke:"var(--dsw-alias-state-warning-primary, #e59a3a)",strokeDasharray:"6 4"}}function sa(e,n,t,o){return{name:e,nodes:n.map(r=>({id:String(r.id),type:r.data.kind,position:{x:r.position?.x??0,y:r.position?.y??0},data:JSON.parse(JSON.stringify(r.data??{})),...r.containerId?{containerId:String(r.containerId)}:{}})),edges:t.map(r=>({id:String(r.id),source:String(r.source),target:String(r.target),sourceHandle:typeof r.sourceHandle=="string"?r.sourceHandle:null,targetHandle:typeof r.targetHandle=="string"?r.targetHandle:null})),environmentVariables:JSON.parse(JSON.stringify(o??[]))}}function Lo(e){return JSON.stringify(e)}function Ye({id:e,data:n,selected:t}){let o=n,i=(0,H.useContext)(Pm)[e],s=em(),l=o.kind==="question-classifier"?(o.classes??[]).map(m=>m.id).join("|"):"";(0,H.useEffect)(()=>{s(e)},[l,e,s]);let u=_k[o.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",d=Ac[o.kind]??"NODE",f=Ek(o);return(0,a.jsxs)("div",{className:`wfc-node wfc-node-${o.kind}${t?" is-selected":""}${i?` is-${i}`:""}`,style:{"--node-accent":u},children:[o.kind!=="start"&&(0,a.jsx)(Vt,{type:"target",position:fe.Left,id:"in",className:"wfc-handle"}),(0,a.jsxs)("div",{className:"wfc-node-head",children:[(0,a.jsx)("span",{className:"wfc-node-badge",children:d}),(0,a.jsx)("span",{className:"wfc-node-title",children:o.title}),i&&(0,a.jsx)("span",{className:`wfc-node-runmark is-${i}`,"aria-hidden":"true",children:i==="done"?"\u2713":i==="error"?"!":""})]}),(0,a.jsx)("div",{className:"wfc-node-body",children:f}),o.kind==="if-else"&&(0,a.jsxs)("div",{className:"wfc-branch-labels","aria-hidden":"true",children:[(0,a.jsx)("span",{className:"wfc-branch-label is-true",children:"true"}),(0,a.jsx)("span",{className:"wfc-branch-label is-false",children:"false"})]}),o.kind==="question-classifier"&&(0,a.jsx)("div",{className:"wfc-class-branches",children:(o.classes??[]).map((m,p)=>(0,a.jsxs)("div",{className:"wfc-class-branch",children:[(0,a.jsx)("span",{className:"wfc-branch-label",children:m.label||`CLASS ${p+1}`}),(0,a.jsx)(Vt,{type:"source",position:fe.Right,id:m.id,className:"wfc-handle wfc-handle-class"})]},m.id))}),o.kind==="if-else"?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(Vt,{type:"source",position:fe.Right,id:"true",className:"wfc-handle wfc-handle-true"}),(0,a.jsx)(Vt,{type:"source",position:fe.Right,id:"false",className:"wfc-handle wfc-handle-false"})]}):o.kind==="question-classifier"?null:o.kind!=="end"&&o.kind!=="answer"?(0,a.jsx)(Vt,{type:"source",position:fe.Right,id:"out",className:"wfc-handle"}):null,o.errorStrategy==="fail-branch"&&o.kind!=="end"&&o.kind!=="answer"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(Vt,{type:"source",position:fe.Bottom,id:"fail-branch",className:"wfc-handle wfc-handle-error"}),(0,a.jsx)("span",{className:"wfc-fail-branch-label","aria-hidden":"true",children:"error"})]})]})}var $m={start:Ye,llm:Ye,end:Ye,answer:Ye,"template-transform":Ye,"if-else":Ye,"variable-assigner":Ye,code:Ye,http:Ye,agent:Ye,tool:Ye,iteration:Ye,loop:Ye,"loop-end":Ye,"question-classifier":Ye,"parameter-extractor":Ye,"variable-aggregator":Ye,"document-extractor":Ye,"list-operator":Ye,"knowledge-retrieval":Ye};function Lk(e){let[n,t]=(0,H.useState)(0);return(0,H.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>t(o=>o+1))},[e]),n}function Hm({locale:e}){let n=Lk(e),t=(0,H.useCallback)(c=>{try{let x=e.bind(Kr)(c);if(typeof x=="string")return x}catch{}return c in Ic?Ic[c]:c},[e,n]),[o,r]=(0,H.useState)(""),[i,s]=(0,H.useState)([]),[l,u]=(0,H.useState)("default"),[d,f,m]=tm([]),[p,h,b]=nm([]),[g,w]=(0,H.useState)([]),[y,_]=(0,H.useState)(null),[v,S]=(0,H.useState)(!1),[N,O]=(0,H.useState)(null),[M,A]=(0,H.useState)(!1),[V,X]=(0,H.useState)(null),[K,J]=(0,H.useState)(null),[G,C]=(0,H.useState)([]),[L,$]=(0,H.useState)([]),[z,q]=(0,H.useState)("fields"),[U,ee]=(0,H.useState)(""),[Q,se]=(0,H.useState)(!1),[be,le]=(0,H.useState)(null),we=(0,H.useRef)(y),[xe,me]=(0,H.useState)(null),[W,ie]=(0,H.useState)(null),[ge,ye]=(0,H.useState)(null),[ce,de]=(0,H.useState)(null),[ke,Se]=(0,H.useState)([]),[Ee,Re]=(0,H.useState)(!1),[ut,dt]=(0,H.useState)(!1),[gt,ot]=(0,H.useState)(null),[St,wt]=(0,H.useState)(null),[Qt,ze]=(0,H.useState)({}),[ft,st]=(0,H.useState)(!1),[Nt,Jn]=(0,H.useState)(""),[Ro,Ur]=(0,H.useState)(!1),[$o,Tn]=(0,H.useState)(null),[Ho,Vo]=(0,H.useState)(!1),[Be,la]=(0,H.useState)(null),[Yr,Gr]=(0,H.useState)(!1),[Wr,Jr]=(0,H.useState)(null),[zo,Bo]=(0,H.useState)(!1),[Xn,ca]=(0,H.useState)([]),[Xr,Zr]=(0,H.useState)(null),[Pe,Zn]=(0,H.useState)(null),[Qr,ei]=(0,H.useState)(!1),[ua,Fo]=(0,H.useState)(!1),[Ge,bt]=(0,H.useState)(null),[ti,$e]=(0,H.useState)(null),[jo,ni]=(0,H.useState)(""),[Ko,qo]=(0,H.useState)(""),[Qn,eo]=(0,H.useState)(""),[Uo,Yo]=(0,H.useState)(""),[Go,da]=(0,H.useState)(""),[Wo,fa]=(0,H.useState)(3),[_t,On]=(0,H.useState)(null),[oi,ri]=(0,H.useState)([]),ii=(0,H.useRef)(null),si=(0,H.useRef)(null),[Jo,He]=(0,H.useState)(""),{fitView:ai,screenToFlowPosition:In}=Fr(),li=(0,H.useRef)(null),An=(0,H.useRef)(null),Bt=(0,H.useRef)({past:[],future:[],current:null}),rt=(0,H.useRef)(null),[,Mn]=(0,H.useState)(0),Qe=(0,H.useCallback)(c=>{let x=c.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(x);let k=(c.workflow?.graph?.nodes??[]).map(T=>({id:T.id,type:T.type,position:T.position,data:{...T.data},...T.containerId?{containerId:T.containerId}:{}})),E=(c.workflow?.graph?.edges??[]).map(T=>({id:T.id,source:T.source,target:T.target,sourceHandle:T.sourceHandle??"out",targetHandle:T.targetHandle??"in",...ia(T.sourceHandle)?{style:ia(T.sourceHandle)}:{}})),P=JSON.parse(JSON.stringify(c.workflow?.environmentVariables??[]));f(k),h(E),w(P),rt.current!==null&&(window.clearTimeout(rt.current),rt.current=null),Bt.current={past:[],future:[],current:sa(x,k,E,P)},Mn(T=>T+1),_(null),ye(null),de(null),Re(!1),ot(null),wt(null),ze({}),ie(null),window.setTimeout(()=>{try{ai({padding:.25,duration:200})}catch{}},80)},[ai,h,f]);(0,H.useEffect)(()=>{let c=!0;return O("load"),He(t("status.loading")),Ke("bootstrap",{},6e4).then(x=>{if(!c)return;Qe(x.workflow);let k=x.apps??[{id:x.activeId??x.appId??"default",name:x.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:x.savedAt}];s(k),u(x.activeId??x.appId??k[0]?.id??"default"),X(x.savedAt),J(x.model),C(x.models??[]),$(x.tools??[]),me(x.warning??null),A(!1),S(!0),He("")}).catch(x=>{c&&(Qe(Sm()),s([{id:"default",name:t("toolbar.untitled"),createdAt:null,updatedAt:null}]),u("default"),C([]),S(!0),ie(x instanceof Error?x.message:String(x)),He(""))}).finally(()=>{c&&O(null)}),()=>{c=!1}},[]);let Ce=(0,H.useCallback)(()=>A(!0),[]),pa=(0,H.useCallback)(c=>{m(c),c.some(x=>x?.type==="position"||x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Ce()},[Ce,m]),ci=(0,H.useCallback)(c=>{b(c),c.some(x=>x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Ce()},[Ce,b]),ma=(0,H.useCallback)(c=>{let x=ia(c.sourceHandle);h(k=>gc({...c,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:c.sourceHandle??"out",targetHandle:c.targetHandle??"in",...x?{style:x}:{}},k)),Ce()},[Ce,h]),Dn=(0,H.useCallback)((c,x)=>{let k=new Set;for(let T of d){let R=T.data;for(let D of R.outputs??[])k.add(D.name)}let E=dn("output",k,"output"),P=Dm(c,x,{start:t("palette.start"),llm:t("palette.llm"),end:t("palette.end"),answer:t("palette.answer"),template:t("palette.template"),ifElse:t("palette.ifElse"),assigner:t("palette.assigner"),code:t("palette.code"),http:t("palette.http"),agent:t("palette.agent"),tool:t("palette.tool"),iteration:t("palette.iteration"),loop:t("palette.loop"),loopEnd:t("palette.loopEnd"),classifier:t("palette.questionClassifier"),extractor:t("palette.parameterExtractor"),aggregator:t("palette.aggregator"),documentExtractor:t("palette.documentExtractor"),listOperator:t("palette.listOperator"),classLabel:t("inspector.classifierDefaultLabel"),knowledge:t("palette.knowledge"),input:t("run.defaultInput")},E);f(T=>[...T,P]),_(P.id),Ce()},[Ce,d,f,t]),ha=(0,H.useCallback)(c=>{c.preventDefault();let x=c.dataTransfer.getData(Em);if(!um.includes(x))return;let k=In({x:c.clientX,y:c.clientY});Dn(x,{x:k.x-100,y:k.y-36})},[Dn,In]),ui=(0,H.useCallback)(c=>{let k=document.querySelector(".wfc-canvas")?.getBoundingClientRect(),E=k?In({x:k.left+k.width/2,y:k.top+k.height/2}):{x:240,y:200};Dn(c,{x:E.x-110+Math.round((Math.random()-.5)*40),y:E.y-40+Math.round((Math.random()-.5)*30)})},[Dn,In]),Xo=(0,H.useCallback)(c=>{c.preventDefault(),c.dataTransfer.dropEffect="move"},[]),De=(0,H.useMemo)(()=>y===null?null:d.find(c=>c.id===y)??null,[d,y]),I=De?De.data:null,Zo=(0,H.useMemo)(()=>De?.containerId?d.find(c=>c.id===De.containerId)??null:null,[d,De]),fn=Zo?Zo.data:null,zm=(0,H.useMemo)(()=>d.filter(c=>!c.containerId),[d]),Ze=(I?.kind==="llm"||I?.kind==="question-classifier"||I?.kind==="parameter-extractor")&&I.modelSelector?.[0]==="env"?g.find(c=>c.name===I.modelSelector[1]):void 0,Bm=(0,H.useCallback)(async c=>{try{await navigator.clipboard.writeText(c),He(`${t("inspector.copied")}${c}`)}catch{ie(t("inspector.copyFailed"))}},[t]),di=(0,H.useMemo)(()=>{if(!I)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","tool","iteration","loop","question-classifier","parameter-extractor","variable-aggregator","document-extractor","list-operator","answer","end","knowledge-retrieval"].includes(I.kind))return[];let x=De?.containerId,k=[{ref:"{{input}}",label:t("inspector.varInput")}];I.kind==="llm"&&I.context?.enabled&&k.push({ref:"{{#context#}}",label:t("inspector.context")});for(let E of d){if(E.id===y||E.containerId&&(!x||E.containerId!==x))continue;let P=E.data;if(P.kind==="end"||P.kind==="answer")continue;let T=P.title||String(E.id);if(k.push({ref:`{{#nodes.${E.id}.text#}}`,label:`${T} \xB7 text`}),P.kind==="start"&&k.push({ref:`{{#nodes.${E.id}.input#}}`,label:`${T} \xB7 input`}),P.kind==="if-else"&&k.push({ref:`{{#nodes.${E.id}.result#}}`,label:`${T} \xB7 result`}),P.kind==="question-classifier")for(let R of["class_name","class_label","class_id","usage"])k.push({ref:`{{#nodes.${E.id}.${R}#}}`,label:`${T} \xB7 ${R}`});if(P.kind==="parameter-extractor"){for(let R of P.parameters??[])k.push({ref:`{{#nodes.${E.id}.${R.name}#}}`,label:`${T} \xB7 ${R.name}`});for(let R of["__is_success","__reason","__usage"])k.push({ref:`{{#nodes.${E.id}.${R}#}}`,label:`${T} \xB7 ${R}`})}if(P.kind==="variable-aggregator")if(P.advancedSettings?.groupEnabled===!0)for(let R of P.advancedSettings.groups)k.push({ref:`{{#nodes.${E.id}.${R.groupName}.output#}}`,label:`${T} \xB7 ${R.groupName}.output`});else k.push({ref:`{{#nodes.${E.id}.output#}}`,label:`${T} \xB7 output`});if(P.kind==="document-extractor")for(let R of["count","filenames","extractor"])k.push({ref:`{{#nodes.${E.id}.${R}#}}`,label:`${T} \xB7 ${R}`});if(P.kind==="list-operator")for(let R of["result","first_record","last_record","count"])k.push({ref:`{{#nodes.${E.id}.${R}#}}`,label:`${T} \xB7 ${R}`});if(P.kind==="tool")for(let R of["sessionId","provider","model","steps","toolCalls","turnEndReason","preset","inputTokens","outputTokens","totalTokens"])k.push({ref:`{{#nodes.${E.id}.${R}#}}`,label:`${T} \xB7 ${R}`});if(P.kind==="iteration")for(let R of["output","iteration_length","failed","succeeded"])k.push({ref:`{{#nodes.${E.id}.${R}#}}`,label:`${T} \xB7 ${R}`});if(P.kind==="loop"){for(let R of P.loopVariables??[])k.push({ref:`{{#nodes.${E.id}.${R.label}#}}`,label:`${T} \xB7 ${R.label}`});for(let R of["loop_round","loop_count","completed_reason","output"])k.push({ref:`{{#nodes.${E.id}.${R}#}}`,label:`${T} \xB7 ${R}`})}if(P.kind==="http"&&k.push({ref:`{{#nodes.${E.id}.status#}}`,label:`${T} \xB7 status`}),P.kind==="llm"&&k.push({ref:`{{#nodes.${E.id}.reasoning_content#}}`,label:`${T} \xB7 reasoning_content`}),P.kind==="llm"&&P.context?.enabled&&k.push({ref:`{{#nodes.${E.id}.citations#}}`,label:`${T} \xB7 citations`}),P.kind==="llm"&&P.structuredOutputEnabled===!0){k.push({ref:`{{#nodes.${E.id}.structured_output#}}`,label:`${T} \xB7 structured_output`});for(let R of km(P.structuredOutputSchema))k.push({ref:`{{#nodes.${E.id}.structured_output.${R}#}}`,label:`${T} \xB7 structured_output.${R}`})}if(Tm.includes(P.kind)&&P.errorStrategy&&(k.push({ref:`{{#nodes.${E.id}.error_type#}}`,label:`${T} \xB7 error_type`}),k.push({ref:`{{#nodes.${E.id}.error_message#}}`,label:`${T} \xB7 error_message`})),P.kind==="knowledge-retrieval"&&(k.push({ref:`{{#nodes.${E.id}.result#}}`,label:`${T} \xB7 result`}),k.push({ref:`{{#nodes.${E.id}.count#}}`,label:`${T} \xB7 count`}),k.push({ref:`{{#nodes.${E.id}.sources#}}`,label:`${T} \xB7 sources`})),P.kind==="variable-assigner")for(let R of P.assignments??[])k.push({ref:`{{#vars.${R.name}#}}`,label:`${t("inspector.varPrefix")} ${R.name}`})}if(x){let E=fn?.title||x;if(fn?.kind==="loop"){for(let P of fn.loopVariables??[])k.push({ref:`{{#nodes.${x}.${P.label}#}}`,label:`${E} \xB7 ${P.label}`});k.push({ref:`{{#nodes.${x}.loop_round#}}`,label:`${E} \xB7 loop_round`}),k.push({ref:`{{#nodes.${x}.loop_index#}}`,label:`${E} \xB7 loop_index`})}else k.push({ref:`{{#nodes.${x}.item#}}`,label:`${E} \xB7 item`}),k.push({ref:`{{#nodes.${x}.index#}}`,label:`${E} \xB7 index`})}return k.filter((E,P,T)=>T.findIndex(R=>R.ref===E.ref)===P)},[d,I,y,fn,De,t]),Mc=ce?[...ce.nodes].reverse().find(c=>c.status==="running")??null:null,Dc=ce?ce.nodes.map(c=>ce.tokens[c.nodeId]??"").join(""):"",Pc=ce?ce.nodes.map(c=>ce.reasoning[c.nodeId]??"").join(""):"",Lc=()=>{if(!I)return null;let c=I.provider&&I.model?`${I.provider}\0${I.model}`:"",x=new Map;for(let E of G){let P=x.get(E.provider)??[];P.push(E),x.set(E.provider,P)}let k=G.some(E=>E.provider===I.provider&&E.model===I.model);return(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.model")}),(0,a.jsxs)("select",{value:c,onChange:E=>{let P=E.target.value;if(P===""){oe({provider:void 0,model:void 0});return}let[T,...R]=P.split("\0");oe({provider:T,model:R.join("\0")})},children:[(0,a.jsx)("option",{value:"",children:t("inspector.modelDefaultOption")}),I.provider&&I.model&&!k&&(0,a.jsxs)("option",{value:c,children:[I.provider," / ",I.model]}),Array.from(x.entries()).map(([E,P])=>(0,a.jsx)("optgroup",{label:E,children:P.map(T=>(0,a.jsx)("option",{value:`${T.provider}\0${T.model}`,children:T.name&&T.name!==T.model?`${T.name} (${T.model})`:T.model},`${T.provider}\0${T.model}`))},E))]}),(0,a.jsx)("small",{children:t("inspector.modelOverrideHint")})]})},oe=(0,H.useCallback)(c=>{y!==null&&(f(x=>x.map(k=>k.id===y?{...k,data:{...k.data,...c}}:k)),Ce())},[Ce,y,f]),Rc=(0,H.useCallback)(c=>{oe({promptMessages:c,systemPrompt:void 0,prompt:void 0})},[oe]),ga=(0,H.useCallback)(()=>{Ur(!0),Tn(c=>c!==null&&g.some(x=>x.id===c)?c:g[0]?.id??null)},[g]),$c=(0,H.useCallback)(()=>{Ur(!1),Tn(null)},[]),Fm=(0,H.useCallback)((c,x)=>{w(k=>k.map(E=>E.id===c?{...E,...x}:E)),Ce()},[Ce]),Hc=(0,H.useCallback)((c,x)=>{w(k=>k.map(E=>E.id!==c?E:{...E,value:{...x(E.value),mode:"chat"}})),Ce()},[Ce]),wa=(c,x)=>{Hc(c,k=>{let E={...k.completionParams??{},...x};for(let P of Object.keys(E))E[P]===void 0&&delete E[P];return{...k,completionParams:Object.keys(E).length>0?E:void 0}})},jm=(0,H.useCallback)(()=>{let c=K?{provider:K.provider,model:K.model}:G[0]?{provider:G[0].provider,model:G[0].model}:{provider:"",model:""},x=new Set(g.map(E=>E.name)),k={id:`env-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,name:dn("MODEL_VAR",x),valueType:"llm",value:{provider:c.provider,model:c.model,mode:"chat"}};w(E=>[...E,k]),Tn(k.id),Ce()},[g,Ce,K,G]),Km=(0,H.useCallback)(c=>{let x=g.find(k=>k.id===c);x&&(w(k=>k.filter(E=>E.id!==c)),f(k=>k.map(E=>{let P=E.data;return(P.kind==="llm"||P.kind==="question-classifier"||P.kind==="parameter-extractor")&&P.modelSelector?.[0]==="env"&&P.modelSelector[1]===x.name?{...E,data:{...E.data,modelSelector:void 0}}:E})),Tn(k=>k===c?g.find(E=>E.id!==c)?.id??null:k),Ce())},[g,Ce,f]),qm=(0,H.useCallback)((c,x)=>{let k=g.find(T=>T.id===c);if(!k)return;let E=new Set(g.filter(T=>T.id!==c).map(T=>T.name)),P=dn(x,E,k.name);P!==k.name&&(w(T=>T.map(R=>R.id===c?{...R,name:P}:R)),f(T=>T.map(R=>{let D=R.data;return(D.kind==="llm"||D.kind==="question-classifier"||D.kind==="parameter-extractor")&&D.modelSelector?.[0]==="env"&&D.modelSelector[1]===k.name?{...R,data:{...R.data,modelSelector:["env",P]}}:R})),Ce())},[g,Ce,f]),ba=()=>{if(!I||I.kind!=="llm"&&I.kind!=="question-classifier"&&I.kind!=="parameter-extractor")return null;let c=I.modelSelector?.[0]==="env",x=I.modelSelector?.[1]??"",k=Ze;return(0,a.jsxs)("div",{className:"wfc-model-source",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:c,onChange:E=>{if(E.target.checked){let P=g[0];if(!P){ga();return}oe({modelSelector:["env",P.name]})}else oe({modelSelector:void 0})}}),(0,a.jsx)("span",{children:t("inspector.modelVariableMode")})]}),c?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.modelVariable")}),(0,a.jsxs)("select",{value:x,onChange:E=>{let P=E.target.value;oe({modelSelector:P===""?void 0:["env",P]})},children:[x!==""&&!k&&(0,a.jsxs)("option",{value:x,children:[t("inspector.modelVariableMissingOption"),": ",x]}),g.map(E=>(0,a.jsxs)("option",{value:E.name,children:[E.name," \xB7 ",E.value.provider," / ",E.value.model]},E.id))]})]}),k?(0,a.jsxs)("p",{className:"wfc-inspector-hint",children:[t("inspector.modelVariableBound")," ",(0,a.jsxs)("code",{children:[k.value.provider," / ",k.value.model]}),k.value.completionParams?` \xB7 ${t("inspector.modelVariableParamsOverride")}`:""]}):(0,a.jsx)("p",{className:"wfc-schema-error",children:t("inspector.modelVariableMissingHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableHint")}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:ga,children:t("inspector.manageModelVariables")})})]}):Lc()]})},Um=()=>{if(!I||I.kind!=="llm")return null;let c=I.context?.enabled===!0,x=I.context?.variable??"",k=ea(I),E=k.some(T=>T.editionType!=="jinja2"&&yk.test(T.text)),P=()=>{if(E)return;let T=k.map(D=>({...D})),R=-1;for(let D=T.length-1;D>=0;D-=1)if(T[D].role==="user"&&T[D].editionType!=="jinja2"){R=D;break}if(R>=0){let D=T[R];T[R]={...D,text:`${D.text}${D.text.trim()===""?"":`
`}{{#context#}}`}}else T.push({role:"user",text:"{{#context#}}"});Rc(T)};return(0,a.jsxs)("div",{className:"wfc-context-editor",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:c,onChange:T=>oe({context:{enabled:T.target.checked,...x.trim()!==""?{variable:x}:{}}})}),(0,a.jsx)("span",{children:t("inspector.contextEnabled")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.contextVariable")}),(0,a.jsx)("input",{value:x,onChange:T=>oe({context:{enabled:c,...T.target.value!==""?{variable:T.target.value}:{}}}),placeholder:t("inspector.contextPlaceholder"),spellCheck:!1})]}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:P,disabled:E,children:t("inspector.contextInsert")})}),(0,a.jsx)("small",{children:t("inspector.contextHint")}),(0,a.jsx)("small",{children:t("inspector.contextCitationsHint")}),c&&x.trim()===""&&(0,a.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextMissingVariable")}),c&&!E&&(0,a.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextNotUsed")}),!c&&E&&(0,a.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextPlaceholderDisabled")})]})},ya=()=>{if(!I||I.kind!=="llm"&&I.kind!=="question-classifier"&&I.kind!=="parameter-extractor")return null;let c=I.vision?.enabled===!0,x=I.vision?.imagePaths??[],k=I.vision?.detail??"high",E=T=>{let R=T.enabled??c,D=T.imagePaths??x,F=T.detail??k;if(!R&&D.length===0){oe({vision:void 0});return}oe({vision:{enabled:R,...D.length>0?{imagePaths:D}:{},detail:F}})},P=T=>{let R=new Set,D=[];for(let F of T.split(/\r?\n/)){let Y=F.trim();if(!(Y===""||R.has(Y))&&(R.add(Y),D.push(Y),D.length>=8))break}return D};return(0,a.jsxs)("div",{className:"wfc-context-editor wfc-vision-editor",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:c,onChange:T=>E({enabled:T.target.checked})}),(0,a.jsx)("span",{children:t("inspector.visionEnabled")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.visionPaths")}),(0,a.jsx)("textarea",{rows:3,value:x.join(`
`),onChange:T=>E({imagePaths:P(T.target.value)}),placeholder:t("inspector.visionPlaceholder"),spellCheck:!1})]}),c&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.visionDetail")}),(0,a.jsxs)("select",{value:k,onChange:T=>E({detail:T.target.value==="low"?"low":"high"}),children:[(0,a.jsx)("option",{value:"high",children:t("inspector.visionDetailHigh")}),(0,a.jsx)("option",{value:"low",children:t("inspector.visionDetailLow")})]})]}),(0,a.jsx)("small",{children:t("inspector.visionHint")}),c&&(0,a.jsx)("small",{children:t("inspector.visionDetailHint")}),c&&x.length===0&&(0,a.jsx)("small",{className:"wfc-context-warn",children:t("inspector.visionEmpty")})]})},Ym=()=>{if(!I||I.kind!=="end")return null;let c=I.outputs??[],x=D=>{let F=new Set;for(let Y of d){if(Y.id===y)continue;let ue=Y.data;for(let ve of ue.outputs??[])F.add(ve.name)}for(let[Y,ue]of c.entries())Y!==D&&F.add(ue.name);return F},k=D=>{oe({outputs:D.length>0?D:void 0})},E=()=>{let D=dn("output",x(),"output");k([...c,{name:D,value:"{{input}}",type:"string"}])},P=(D,F)=>{k(c.map((Y,ue)=>ue===D?{...Y,...F}:Y))},T=(D,F)=>{let Y=c[D];if(!Y)return;let ue=dn(F,x(D),Y.name);ue!==Y.name&&P(D,{name:ue})},R=(D,F)=>{let Y=D+F;if(Y<0||Y>=c.length)return;let ue=[...c],[ve]=ue.splice(D,1);ue.splice(Y,0,ve),k(ue)};return(0,a.jsxs)("div",{className:"wfc-field wfc-output-editor",children:[(0,a.jsx)("span",{children:t("inspector.outputs")}),c.length===0?(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.outputEmpty")}):(0,a.jsx)("div",{className:"wfc-output-list",children:c.map((D,F)=>(0,a.jsxs)("div",{className:"wfc-output-item",children:[(0,a.jsxs)("div",{className:"wfc-output-head",children:[(0,a.jsx)("input",{value:D.name,onChange:Y=>T(F,Y.target.value),"aria-label":t("inspector.outputVariableName"),placeholder:t("inspector.outputVariableName"),spellCheck:!1}),(0,a.jsx)("select",{value:D.type,onChange:Y=>P(F,{type:Y.target.value}),"aria-label":t("inspector.outputVariableType"),children:vm.map(Y=>(0,a.jsx)("option",{value:Y,children:Y},Y))})]}),(0,a.jsx)("input",{value:D.value,onChange:Y=>P(F,{value:Y.target.value}),placeholder:"{{input}}","aria-label":t("inspector.outputVariableValue"),spellCheck:!1}),(0,a.jsxs)("span",{className:"wfc-output-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>R(F,-1),disabled:F===0,"aria-label":t("inspector.outputMoveUp"),title:t("inspector.outputMoveUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>R(F,1),disabled:F===c.length-1,"aria-label":t("inspector.outputMoveDown"),title:t("inspector.outputMoveDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>k(c.filter((Y,ue)=>ue!==F)),title:t("inspector.outputRemoveVariable"),children:t("inspector.outputRemoveVariable")})]})]},F))}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:E,children:t("inspector.outputAddVariable")})}),(0,a.jsx)("small",{children:t("inspector.outputsHint")})]})},Gm=()=>{if(!I||I.kind!=="question-classifier")return null;let c=I.classes??[],x=D=>`${t("inspector.classifierDefaultLabel")} ${D}`,k=D=>{oe({classes:D})},E=(D,F)=>{k(c.map((Y,ue)=>ue===D?{...Y,...F}:Y))},P=()=>{if(c.length>=20)return;let D=new Set(c.map(qe=>qe.id)),F=c.length+1;for(;D.has(`class-${F}`);)F+=1;let Y=new Set(c.map(qe=>qe.label)),ue=F;for(;Y.has(x(ue));)ue+=1;let ve=x(ue);k([...c,{id:`class-${F}`,name:ve,label:ve}])},T=D=>{if(c.length<=1)return;let F=c[D];F&&(k(c.filter((Y,ue)=>ue!==D)),y!==null&&h(Y=>Y.filter(ue=>!(ue.source===y&&ue.sourceHandle===F.id))),Ce())},R=(D,F)=>{let Y=D+F;if(Y<0||Y>=c.length)return;let ue=[...c],[ve]=ue.splice(D,1);ue.splice(Y,0,ve),k(ue)};return(0,a.jsxs)("div",{className:"wfc-classifier-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.classifierHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.classifierQuery")}),(0,a.jsx)("input",{value:I.query??"{{input}}",onChange:D=>oe({query:D.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.classifierQueryHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.classifierInstruction")}),(0,a.jsx)("textarea",{value:I.instruction??"",onChange:D=>oe({instruction:D.target.value}),rows:3,placeholder:t("inspector.classifierInstructionHint")}),(0,a.jsx)("small",{children:t("inspector.classifierInstructionHint")})]}),(0,a.jsxs)("div",{className:"wfc-field wfc-classifier-classes",children:[(0,a.jsx)("span",{children:t("inspector.classifierClasses")}),(0,a.jsx)("div",{className:"wfc-classifier-list",children:c.map((D,F)=>(0,a.jsxs)("div",{className:"wfc-classifier-item",children:[(0,a.jsxs)("div",{className:"wfc-classifier-head",children:[(0,a.jsxs)("strong",{children:[t("inspector.classifierDefaultLabel")," ",F+1]}),(0,a.jsxs)("span",{className:"wfc-classifier-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>R(F,-1),disabled:F===0,"aria-label":t("inspector.classifierMoveUp"),title:t("inspector.classifierMoveUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>R(F,1),disabled:F===c.length-1,"aria-label":t("inspector.classifierMoveDown"),title:t("inspector.classifierMoveDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>T(F),disabled:c.length<=1,title:t("inspector.classifierRemoveClass"),children:t("inspector.classifierRemoveClass")})]})]}),(0,a.jsxs)("label",{className:"wfc-classifier-field",children:[(0,a.jsx)("span",{children:t("inspector.classifierClassLabel")}),(0,a.jsx)("input",{value:D.label,onChange:Y=>E(F,{label:Y.target.value}),placeholder:t("inspector.classifierClassLabelPlaceholder"),spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-classifier-field",children:[(0,a.jsx)("span",{children:t("inspector.classifierClassName")}),(0,a.jsx)("textarea",{value:D.name,onChange:Y=>E(F,{name:Y.target.value}),rows:2,placeholder:t("inspector.classifierClassNamePlaceholder")})]})]},D.id))}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:P,disabled:c.length>=20,children:t("inspector.classifierAddClass")})}),(0,a.jsx)("small",{children:t("inspector.classifierClassesHint")})]}),ya(),ba(),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.temperature")}),(0,a.jsx)("input",{type:"number",min:0,max:2,step:.1,value:I.temperature??"",onChange:D=>oe({temperature:D.target.value===""?void 0:Number(D.target.value)}),disabled:Ze?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,a.jsx)("input",{value:I.reasoningEffort??"",onChange:D=>oe({reasoningEffort:D.target.value===""?void 0:D.target.value}),disabled:Ze?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.maxTokens")}),(0,a.jsx)("input",{type:"number",min:1,step:1,value:I.maxTokens??"",onChange:D=>{let F=D.target.value;if(F===""){oe({maxTokens:void 0});return}let Y=Number(F);oe({maxTokens:Number.isFinite(Y)?Y:void 0})},disabled:Ze?.value.completionParams!==void 0,placeholder:"\u2014"})]}),Ze?.value.completionParams!==void 0&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.classifierModelHint")})]})},Wm=()=>{if(!I||I.kind!=="parameter-extractor")return null;let c=I.parameters??[],x=R=>{oe({parameters:R})},k=(R,D)=>{x(c.map((F,Y)=>Y===R?{...F,...D}:F))},E=()=>{if(c.length>=30)return;let R=new Set(c.map(F=>F.name)),D=dn("param",R,"param");x([...c,{name:D,type:"string",description:t("inspector.extractorParameterDefaultDescription"),required:!1}])},P=R=>{c.length<=1||x(c.filter((D,F)=>F!==R))},T=(R,D)=>{let F=R+D;if(F<0||F>=c.length)return;let Y=[...c],[ue]=Y.splice(R,1);Y.splice(F,0,ue),x(Y)};return(0,a.jsxs)("div",{className:"wfc-extractor-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.extractorHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorQuery")}),(0,a.jsx)("input",{value:I.query??"{{input}}",onChange:R=>oe({query:R.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.extractorQueryHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorInstruction")}),(0,a.jsx)("textarea",{value:I.instruction??"",onChange:R=>oe({instruction:R.target.value}),rows:3,placeholder:t("inspector.extractorInstructionHint")}),(0,a.jsx)("small",{children:t("inspector.extractorInstructionHint")})]}),(0,a.jsxs)("div",{className:"wfc-field wfc-extractor-params",children:[(0,a.jsx)("span",{children:t("inspector.extractorParameters")}),c.length===0?(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.extractorEmpty")}):(0,a.jsx)("div",{className:"wfc-extractor-list",children:c.map((R,D)=>(0,a.jsxs)("div",{className:"wfc-extractor-item",children:[(0,a.jsxs)("div",{className:"wfc-extractor-head",children:[(0,a.jsxs)("strong",{children:[t("inspector.extractorParameters")," ",D+1]}),(0,a.jsxs)("span",{className:"wfc-extractor-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>T(D,-1),disabled:D===0,"aria-label":t("inspector.extractorMoveUp"),title:t("inspector.extractorMoveUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>T(D,1),disabled:D===c.length-1,"aria-label":t("inspector.extractorMoveDown"),title:t("inspector.extractorMoveDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>P(D),disabled:c.length<=1,title:t("inspector.extractorRemoveParameter"),children:t("inspector.extractorRemoveParameter")})]})]}),(0,a.jsxs)("div",{className:"wfc-extractor-row",children:[(0,a.jsxs)("label",{className:"wfc-extractor-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorParameterName")}),(0,a.jsx)("input",{value:R.name,onChange:F=>k(D,{name:F.target.value}),maxLength:30,placeholder:"param",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-extractor-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorParameterType")}),(0,a.jsx)("select",{value:R.type,onChange:F=>{let Y=F.target.value;k(D,{type:Y,...Y==="string"?{}:{options:void 0}})},"aria-label":t("inspector.extractorParameterType"),children:fm.map(F=>(0,a.jsx)("option",{value:F,children:F},F))})]})]}),(0,a.jsxs)("label",{className:"wfc-extractor-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorParameterDescription")}),(0,a.jsx)("textarea",{value:R.description,onChange:F=>k(D,{description:F.target.value}),rows:2,placeholder:t("inspector.extractorParameterDescriptionPlaceholder")})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:R.required===!0,onChange:F=>k(D,{required:F.target.checked})}),(0,a.jsx)("span",{children:t("inspector.extractorParameterRequired")})]}),R.type==="string"&&(0,a.jsxs)("label",{className:"wfc-extractor-field",children:[(0,a.jsx)("span",{children:t("inspector.extractorParameterOptions")}),(0,a.jsx)(Im,{value:R.options??[],onChange:F=>k(D,{options:F.length>0?F:void 0}),ariaLabel:t("inspector.extractorParameterOptions"),placeholder:t("inspector.extractorParameterOptions")}),(0,a.jsx)("small",{children:t("inspector.extractorParameterOptionsHint")})]})]},D))}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:E,disabled:c.length>=30,children:t("inspector.extractorAddParameter")})}),(0,a.jsx)("small",{children:t("inspector.extractorParametersHint")})]}),ya(),ba(),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.temperature")}),(0,a.jsx)("input",{type:"number",min:0,max:2,step:.1,value:I.temperature??"",onChange:R=>oe({temperature:R.target.value===""?void 0:Number(R.target.value)}),disabled:Ze?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,a.jsx)("input",{value:I.reasoningEffort??"",onChange:R=>oe({reasoningEffort:R.target.value===""?void 0:R.target.value}),disabled:Ze?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.maxTokens")}),(0,a.jsx)("input",{type:"number",min:1,step:1,value:I.maxTokens??"",onChange:R=>{let D=R.target.value;if(D===""){oe({maxTokens:void 0});return}let F=Number(D);oe({maxTokens:Number.isFinite(F)?F:void 0})},disabled:Ze?.value.completionParams!==void 0,placeholder:"\u2014"})]}),Ze?.value.completionParams!==void 0&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.extractorModelHint")})]})},Jm=()=>{if(!I||I.kind!=="variable-aggregator")return null;let c=I.advancedSettings,x=c?.groupEnabled===!0,k=c?.groups??[],E=I.variables??[],P=`wfc-agg-refs-${y??"none"}`,T=di,R=ne=>{oe({variables:ne})},D=ne=>{oe({advancedSettings:{groupEnabled:x,groups:ne}})},F=(ne,he)=>{D(k.map((Z,te)=>te===ne?{...Z,...he}:Z))},Y=()=>{if(k.length>=kc)return;let ne=new Set(k.map(ae=>ae.groupName)),he=k.length+1;for(;ne.has(`Group${he}`);)he+=1;let Z=new Set(k.map(ae=>ae.groupId)),te=`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`;for(;Z.has(te);)te=`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`;D([...k,{groupId:te,groupName:`Group${he}`,outputType:"any",variables:[]}])},ue=ne=>{k.length<=1||D(k.filter((he,Z)=>Z!==ne))},ve=ne=>{if(ne){let he=k;he.length===0&&(he=[{groupId:`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,groupName:"Group1",outputType:I.outputType??"any",variables:[...E]}]),oe({advancedSettings:{groupEnabled:!0,groups:he}})}else{let he=k[0];oe({advancedSettings:{groupEnabled:!1,groups:k},...he!==void 0?{variables:[...he.variables],outputType:he.outputType}:{}})}},qe=(ne,he,Z)=>(0,a.jsxs)("div",{className:"wfc-agg-var-list",children:[ne.map((te,ae)=>(0,a.jsxs)("div",{className:"wfc-agg-var-row",children:[(0,a.jsx)("input",{list:P,value:te,onChange:re=>he(ne.map((Ne,yi)=>yi===ae?re.target.value:Ne)),placeholder:t("inspector.aggregatorVariablePlaceholder"),"aria-label":`${Z} ${ae+1}`,spellCheck:!1}),(0,a.jsxs)("span",{className:"wfc-agg-var-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>{if(ae===0)return;let re=[...ne],[Ne]=re.splice(ae,1);re.splice(ae-1,0,Ne),he(re)},disabled:ae===0,"aria-label":t("inspector.aggregatorMoveUp"),title:t("inspector.aggregatorMoveUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>{if(ae>=ne.length-1)return;let re=[...ne],[Ne]=re.splice(ae,1);re.splice(ae+1,0,Ne),he(re)},disabled:ae===ne.length-1,"aria-label":t("inspector.aggregatorMoveDown"),title:t("inspector.aggregatorMoveDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>he(ne.filter((re,Ne)=>Ne!==ae)),disabled:ne.length<=1,"aria-label":t("inspector.aggregatorRemoveVariable"),title:t("inspector.aggregatorRemoveVariable"),children:t("inspector.aggregatorRemoveVariable")})]})]},ae)),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>he([...ne,""]),disabled:ne.length>=hm,children:t("inspector.aggregatorAddVariable")})})]});return(0,a.jsxs)("div",{className:"wfc-aggregator-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.aggregatorHint")}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:x,onChange:ne=>ve(ne.target.checked)}),(0,a.jsx)("span",{children:t("inspector.aggregatorGroupEnabled")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.aggregatorGroupEnabledHint")}),x?(0,a.jsxs)("div",{className:"wfc-field wfc-aggregator-groups",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorGroups")}),k.length===0&&(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),k.map((ne,he)=>(0,a.jsxs)("div",{className:"wfc-aggregator-group",children:[(0,a.jsxs)("div",{className:"wfc-aggregator-group-head",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorGroupName")}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ue(he),disabled:k.length<=1,children:t("inspector.aggregatorGroupRemove")})]}),(0,a.jsx)("input",{value:ne.groupName,onChange:Z=>F(he,{groupName:Z.target.value}),maxLength:30,placeholder:"Group1","aria-label":t("inspector.aggregatorGroupName"),spellCheck:!1}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorOutputType")}),(0,a.jsx)("select",{value:ne.outputType,onChange:Z=>F(he,{outputType:Z.target.value}),children:xc.map(Z=>(0,a.jsx)("option",{value:Z,children:Z},Z))})]}),(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorVariables")}),ne.variables.length===0&&(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),qe(ne.variables,Z=>F(he,{variables:Z}),`${t("inspector.aggregatorVariables")} ${ne.groupName}`)]})]},ne.groupId)),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:Y,disabled:k.length>=kc,children:t("inspector.aggregatorAddGroup")})}),(0,a.jsx)("small",{children:t("inspector.aggregatorGroupHint")})]}):(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorOutputType")}),(0,a.jsx)("select",{value:I.outputType??"any",onChange:ne=>oe({outputType:ne.target.value}),children:xc.map(ne=>(0,a.jsx)("option",{value:ne,children:ne},ne))}),(0,a.jsx)("small",{children:t("inspector.aggregatorOutputTypeHint")})]}),(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.aggregatorVariables")}),E.length===0&&(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),qe(E,R,t("inspector.aggregatorVariables")),(0,a.jsx)("small",{children:t("inspector.aggregatorVariablesHint")})]})]}),(0,a.jsx)("datalist",{id:P,children:T.map(ne=>(0,a.jsx)("option",{value:ne.ref,children:ne.label},ne.ref))})]})},Xm=()=>!I||I.kind!=="document-extractor"?null:(0,a.jsxs)("div",{className:"wfc-document-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.documentHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.documentSource")}),(0,a.jsx)("textarea",{value:I.documentSource??"{{input}}",onChange:c=>oe({documentSource:c.target.value}),rows:4,placeholder:"{{input}}",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.documentSourceHint")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.documentFormatsHint")})]}),Zm=()=>{if(!I||I.kind!=="list-operator")return null;let c=I.listItemType??"string",x=I.listFilter??{enabled:!1,conditions:[]},k=I.listExtract??{enabled:!1,serial:"1"},E=I.listOrder??{enabled:!1,key:"",direction:"asc"},P=I.listLimit??{enabled:!1,size:10},T=x.conditions??[],R=Z=>oe({listFilter:Z}),D=Z=>oe({listOrder:Z}),F=(Z,te)=>{R({...x,conditions:T.map((ae,re)=>re===Z?{...ae,...te}:ae)})},Y=(Z,te)=>{let ae=T[Z];if(!ae)return;let re=Oc("file",te);F(Z,{key:te,...re.includes(ae.operator)?{}:{operator:re[0]}})},ue=Z=>{let te=Z==="file"?Zs.includes(E.key)?E.key:"name":"";oe({listItemType:Z,listFilter:{enabled:x.enabled,conditions:[Cc(Z)]},listOrder:{...E,key:te}})},ve=Z=>{R({enabled:Z,conditions:Z&&T.length===0?[Cc(c)]:T})},qe=()=>{R({...x,conditions:[...T,Cc(c)]})},ne=Z=>{R({...x,conditions:T.filter((te,ae)=>ae!==Z)})},he=Z=>c==="file"&&vc.includes(Z.key)?t("inspector.listFileListPlaceholder"):c==="number"||c==="file"&&Z.key==="size"?"3":t("inspector.listConditionValuePlaceholder");return(0,a.jsxs)("div",{className:"wfc-list-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.listHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listSource")}),(0,a.jsx)("input",{value:I.listSource??"{{input}}",onChange:Z=>oe({listSource:Z.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.listSourceHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listItemType")}),(0,a.jsx)("select",{value:c,onChange:Z=>ue(Z.target.value),children:pm.map(Z=>(0,a.jsx)("option",{value:Z,children:Z},Z))}),(0,a.jsx)("small",{children:t("inspector.listItemTypeHint")})]}),(0,a.jsxs)("div",{className:"wfc-list-section",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:x.enabled===!0,onChange:Z=>ve(Z.target.checked)}),(0,a.jsx)("span",{children:t("inspector.listFilterEnabled")})]}),x.enabled&&(0,a.jsxs)(a.Fragment,{children:[T.length===0&&(0,a.jsx)("p",{className:"wfc-output-empty",children:t("inspector.listFilterEmpty")}),(0,a.jsx)("div",{className:"wfc-list-conditions",children:T.map((Z,te)=>{let ae=Oc(c,Z.key);return(0,a.jsxs)("div",{className:"wfc-list-condition",children:[c==="file"&&(0,a.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,a.jsx)("span",{children:t("inspector.listFilterKey")}),(0,a.jsx)("select",{value:Z.key||"name",onChange:re=>Y(te,re.target.value),children:Zs.map(re=>(0,a.jsx)("option",{value:re,children:re},re))})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,a.jsx)("span",{children:t("inspector.listFilterOperator")}),(0,a.jsx)("select",{value:Z.operator,onChange:re=>F(te,{operator:re.target.value}),children:ae.map(re=>(0,a.jsx)("option",{value:re,children:re},re))})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,a.jsx)("span",{children:t("inspector.listFilterValue")}),c==="boolean"?(0,a.jsxs)("select",{value:Z.value,onChange:re=>F(te,{value:re.target.value}),children:[(0,a.jsx)("option",{value:"true",children:"true"}),(0,a.jsx)("option",{value:"false",children:"false"}),Z.value!=="true"&&Z.value!=="false"&&(0,a.jsx)("option",{value:Z.value,children:Z.value||"\uFF08\u7A7A\uFF09"})]}):(0,a.jsx)("input",{value:Z.value,onChange:re=>F(te,{value:re.target.value}),placeholder:he(Z),spellCheck:!1})]}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action wfc-list-cond-remove",onClick:()=>ne(te),title:t("inspector.listFilterRemove"),children:t("inspector.listFilterRemove")})]},te)})}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:qe,children:t("inspector.listFilterAdd")})})]})]}),(0,a.jsxs)("div",{className:"wfc-list-section",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:k.enabled===!0,onChange:Z=>oe({listExtract:{...k,enabled:Z.target.checked}})}),(0,a.jsx)("span",{children:t("inspector.listExtractEnabled")})]}),k.enabled&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listExtractSerial")}),(0,a.jsx)("input",{value:k.serial,onChange:Z=>oe({listExtract:{...k,serial:Z.target.value}}),placeholder:"1",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.listExtractHint")})]})]}),(0,a.jsxs)("div",{className:"wfc-list-section",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:E.enabled===!0,onChange:Z=>D({...E,enabled:Z.target.checked})}),(0,a.jsx)("span",{children:t("inspector.listOrderEnabled")})]}),E.enabled&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-list-order-fields",children:[c==="file"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listOrderKey")}),(0,a.jsx)("select",{value:E.key||"name",onChange:Z=>D({...E,key:Z.target.value}),children:Zs.map(Z=>(0,a.jsx)("option",{value:Z,children:Z},Z))})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listOrderDirection")}),(0,a.jsxs)("select",{value:E.direction,onChange:Z=>D({...E,direction:Z.target.value==="desc"?"desc":"asc"}),children:[(0,a.jsx)("option",{value:"asc",children:t("inspector.listOrderAsc")}),(0,a.jsx)("option",{value:"desc",children:t("inspector.listOrderDesc")})]})]})]}),(0,a.jsx)("small",{className:"wfc-list-hint",children:t("inspector.listOrderHint")})]})]}),(0,a.jsxs)("div",{className:"wfc-list-section",children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:P.enabled===!0,onChange:Z=>oe({listLimit:{...P,enabled:Z.target.checked}})}),(0,a.jsx)("span",{children:t("inspector.listLimitEnabled")})]}),P.enabled&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.listLimitSize")}),(0,a.jsx)("input",{type:"number",min:-1,max:1e5,step:1,value:P.size,onChange:Z=>{let te=Z.target.value,ae=te===""?10:Number(te);oe({listLimit:{...P,size:Number.isFinite(ae)?Math.floor(ae):10}})}}),(0,a.jsx)("small",{children:t("inspector.listLimitHint")})]})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.listOutputHint")})]})},Qm=()=>{if(!I||I.kind!=="iteration")return null;let c=De?.id??"",k=(I.bodyOrder??[]).map(T=>d.find(R=>R.id===T)),E=I.errorHandleMode??"terminated",P=t("inspector.iterationItemHint").replace(/<[^>]+>/g,c);return(0,a.jsxs)("div",{className:"wfc-iteration-editor",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationInputHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.iterationInput")}),(0,a.jsx)("textarea",{value:I.iteratorSource??"{{input}}",onChange:T=>oe({iteratorSource:T.target.value}),rows:2,placeholder:"{{input}}",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:I.isParallel===!0,onChange:T=>oe({isParallel:T.target.checked})}),(0,a.jsx)("span",{children:t("inspector.iterationParallel")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationParallelHint")}),I.isParallel===!0&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.iterationParallelNums")}),(0,a.jsx)("input",{type:"number",min:1,max:_c,step:1,value:I.parallelNums??10,onChange:T=>oe({parallelNums:Math.min(_c,Math.max(1,Math.floor(Number(T.target.value)||1)))})})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.iterationErrorMode")}),(0,a.jsx)("select",{value:E,onChange:T=>oe({errorHandleMode:T.target.value}),children:bm.map(T=>(0,a.jsx)("option",{value:T,children:t(kk[T])},T))}),(0,a.jsx)("small",{children:t("inspector.iterationErrorModeHint")})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:I.flattenOutput!==!1,onChange:T=>oe({flattenOutput:T.target.checked})}),(0,a.jsx)("span",{children:t("inspector.iterationFlatten")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationFlattenHint")}),(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.iterationBody")}),(0,a.jsxs)("div",{className:"wfc-iteration-body-list",children:[k.length===0&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationNoBody")}),k.map((T,R)=>{if(!T)return null;let D=T.data;return(0,a.jsxs)("div",{className:"wfc-iteration-body-row",children:[(0,a.jsx)("span",{className:"wfc-iteration-step-index",children:R+1}),(0,a.jsx)("span",{className:"wfc-iteration-step-tag",children:Ac[D.kind]}),(0,a.jsx)("span",{className:"wfc-iteration-step-title",title:D.title,children:D.title}),(0,a.jsxs)("span",{className:"wfc-iteration-step-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>mi(c,String(T.id),-1),disabled:R===0,title:t("inspector.iterationMoveUp"),"aria-label":t("inspector.iterationMoveUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>mi(c,String(T.id),1),disabled:R===k.length-1,title:t("inspector.iterationMoveDown"),"aria-label":t("inspector.iterationMoveDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>_(String(T.id)),children:t("inspector.iterationEditStep")}),(0,a.jsx)("button",{type:"button",className:"wfc-iteration-step-btn is-danger",onClick:()=>zc(c,String(T.id)),children:t("inspector.iterationRemoveStep")})]})]},T.id)})]}),(0,a.jsxs)("select",{className:"wfc-iteration-add",value:"",onChange:T=>{let R=T.target.value;R&&Vc(c,R)},children:[(0,a.jsx)("option",{value:"",children:t("inspector.iterationAddStep")}),Qs.map(T=>(0,a.jsx)("option",{value:T,children:t(Lm[T])},T))]}),(0,a.jsx)("small",{children:t("inspector.iterationBodyHint")})]}),(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.iterationOutput")}),(0,a.jsxs)("div",{className:"wfc-iteration-output-row",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.iterationOutputNode")}),(0,a.jsxs)("select",{value:I.outputNodeId??"",onChange:T=>oe({outputNodeId:T.target.value}),disabled:k.length===0,children:[(0,a.jsx)("option",{value:"",children:"\u2014"}),k.map(T=>{if(!T)return null;let R=T.data;return(0,a.jsx)("option",{value:String(T.id),children:R.title},T.id)})]})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.iterationOutputField")}),(0,a.jsx)("input",{value:I.outputField??"text",onChange:T=>oe({outputField:T.target.value}),placeholder:"text",spellCheck:!1})]})]}),(0,a.jsx)("small",{children:t("inspector.iterationOutputFieldHint")}),(0,a.jsx)("small",{children:t("inspector.iterationOutputHint")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:P})]})},eh=()=>{if(!I||I.kind!=="loop")return null;let c=De?.id??"",x=I.loopCount??10,k=I.loopVariables??[],E=I.breakConditions??[],P=I.breakLogic??"and",R=(I.bodyOrder??[]).map(te=>d.find(ae=>ae.id===te)),D=te=>oe({loopVariables:te}),F=te=>oe({breakConditions:te}),Y=(te,ae)=>{D(k.map((re,Ne)=>Ne===te?{...re,...ae}:re))},ue=(te,ae)=>{let re=k[te];if(!re)return;let Ne=re.value;re.valueType==="constant"&&(ae==="number"?Ne=/^-?(?:\d+\.?\d*|\.\d+)$/.test(Ne.trim())?Ne:"0":ae==="boolean"?Ne=Ne.trim().toLowerCase()==="true"?"true":"false":ae==="object"?Ne=Ne.trim().startsWith("{")?Ne:"{}":ae.startsWith("array[")?Ne=Ne.trim().startsWith("[")?Ne:"[]":ae==="string"&&["0","true","false","{}","[]"].includes(Ne.trim())&&(Ne="")),Y(te,{varType:ae,value:Ne})},ve=(te,ae)=>{let re=k[te];if(!re)return;let Ne=re.value,yi=/^\{\{\s*(?:input|#[^{}]+#)\s*\}\}$/.test(Ne.trim());ae==="variable"&&!yi&&(Ne="{{input}}"),ae==="constant"&&yi&&(Ne=""),Y(te,{valueType:ae,value:Ne})},qe=()=>{if(k.length>=20)return;let te=new Set(k.map(Ne=>Ne.label)),ae=k.length+1,re=`var${ae}`;for(;te.has(re);)ae+=1,re=`var${ae}`;D([...k,{label:re,varType:"string",valueType:"constant",value:""}])},ne=(te,ae)=>{F(E.map((re,Ne)=>Ne===te?{...re,...ae}:re))},he=()=>{if(E.length>=20)return;let te=k[0]?.label;F([...E,{left:te?`{{#nodes.${c}.${te}#}}`:`{{#nodes.${c}.loop_round#}}`,operator:"gte",right:"2"}])},Z=t("inspector.loopItemHint").split("LOOPID").join(c);return(0,a.jsxs)("div",{className:"wfc-loop-editor",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.loopCount")}),(0,a.jsx)("input",{type:"number",min:1,max:Nc,step:1,value:x,onChange:te=>oe({loopCount:Math.min(Nc,Math.max(1,Math.floor(Number(te.target.value)||1)))})}),(0,a.jsx)("small",{children:t("inspector.loopCountHint")})]}),(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.loopVariables")}),(0,a.jsx)("div",{className:"wfc-loop-variables",children:k.map((te,ae)=>(0,a.jsxs)("div",{className:"wfc-loop-variable",children:[(0,a.jsxs)("div",{className:"wfc-loop-variable-head",children:[(0,a.jsxs)("span",{children:["#",ae+1]}),(0,a.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>D(k.filter((re,Ne)=>Ne!==ae)),children:t("inspector.loopVariableRemove")})]}),(0,a.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.loopVariableName")}),(0,a.jsx)("input",{value:te.label,onChange:re=>Y(ae,{label:re.target.value}),spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.loopVariableType")}),(0,a.jsx)("select",{value:te.varType,onChange:re=>ue(ae,re.target.value),children:wm.map(re=>(0,a.jsx)("option",{value:re,children:re},re))})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.loopVariableMode")}),(0,a.jsxs)("select",{value:te.valueType,onChange:re=>ve(ae,re.target.value),children:[(0,a.jsx)("option",{value:"constant",children:t("inspector.loopVariableValueConstant")}),(0,a.jsx)("option",{value:"variable",children:t("inspector.loopVariableValueVariable")})]})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-loop-variable-value",children:[(0,a.jsx)("span",{children:t("inspector.loopVariableValue")}),(0,a.jsx)("input",{value:te.value,onChange:re=>Y(ae,{value:re.target.value}),placeholder:te.valueType==="variable"?"{{input}}":te.varType.startsWith("array[")?"[]":te.varType==="object"?"{}":te.varType==="boolean"?"false":te.varType==="number"?"0":"",spellCheck:!1})]})]})]},`${ae}-${te.label}`))}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:qe,disabled:k.length>=20,children:t("inspector.loopVariableAdd")}),(0,a.jsx)("small",{children:t("inspector.loopVariablesHint")}),(0,a.jsx)("small",{children:t("inspector.loopVariableUpdateHint")})]}),(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.loopBreak")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.logic")}),(0,a.jsxs)("select",{value:P,onChange:te=>oe({breakLogic:te.target.value==="or"?"or":"and"}),children:[(0,a.jsx)("option",{value:"and",children:t("inspector.logicAnd")}),(0,a.jsx)("option",{value:"or",children:t("inspector.logicOr")})]})]}),E.map((te,ae)=>(0,a.jsxs)("div",{className:"wfc-condition",children:[(0,a.jsxs)("div",{className:"wfc-condition-head",children:[(0,a.jsxs)("span",{children:[t("inspector.condition")," ",ae+1]}),(0,a.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>F(E.filter((re,Ne)=>Ne!==ae)),children:t("inspector.remove")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.conditionLeft")}),(0,a.jsx)("input",{value:te.left,onChange:re=>ne(ae,{left:re.target.value}),placeholder:"{{#nodes.loop_1.n#}}",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.conditionOperator")}),(0,a.jsx)("select",{value:te.operator,onChange:re=>ne(ae,{operator:re.target.value}),children:yc.map(re=>(0,a.jsx)("option",{value:re,children:t(`operator.${re}`)},re))})]}),te.operator!=="isEmpty"&&te.operator!=="isNotEmpty"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.conditionRight")}),(0,a.jsx)("input",{value:te.right,onChange:re=>ne(ae,{right:re.target.value}),placeholder:"value",spellCheck:!1})]})]},ae)),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:he,disabled:E.length>=20,children:t("inspector.loopBreakAdd")}),(0,a.jsx)("small",{children:t("inspector.loopBreakHint")})]}),(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.loopBody")}),(0,a.jsxs)("div",{className:"wfc-iteration-body-list",children:[R.length===0&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.loopNoBody")}),R.map((te,ae)=>{if(!te)return null;let re=te.data;return(0,a.jsxs)("div",{className:"wfc-iteration-body-row",children:[(0,a.jsx)("span",{className:"wfc-iteration-step-index",children:ae+1}),(0,a.jsx)("span",{className:"wfc-iteration-step-tag",children:Ac[re.kind]}),(0,a.jsx)("span",{className:"wfc-iteration-step-title",title:re.title,children:re.title}),(0,a.jsxs)("span",{className:"wfc-iteration-step-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>mi(c,String(te.id),-1),disabled:ae===0,title:t("inspector.iterationMoveUp"),"aria-label":t("inspector.iterationMoveUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>mi(c,String(te.id),1),disabled:ae===R.length-1,title:t("inspector.iterationMoveDown"),"aria-label":t("inspector.iterationMoveDown"),children:"\u2193"}),re.kind!=="loop-end"&&(0,a.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>_(String(te.id)),children:t("inspector.iterationEditStep")}),(0,a.jsx)("button",{type:"button",className:"wfc-iteration-step-btn is-danger",onClick:()=>zc(c,String(te.id)),children:t("inspector.iterationRemoveStep")})]})]},te.id)})]}),(0,a.jsxs)("select",{className:"wfc-iteration-add",value:"",onChange:te=>{let ae=te.target.value;ae&&Vc(c,ae)},children:[(0,a.jsx)("option",{value:"",children:t("inspector.iterationAddStep")}),Sc.map(te=>(0,a.jsx)("option",{value:te,children:t(Sk[te])},te))]}),(0,a.jsx)("small",{children:t("inspector.loopBodyHint")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.loopOutputHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:Z})]})},th=c=>t(c==="system"?"inspector.roleSystem":c==="assistant"?"inspector.roleAssistant":"inspector.roleUser"),nh=()=>{if(!I||I.kind!=="llm")return null;let c=ea(I),x=I.jinja2Variables??[],k=c.some(ne=>ne.editionType==="jinja2"),E=ne=>Rc(ne),P=ne=>{oe({jinja2Variables:ne.length>0?ne:void 0})},T=ne=>{E([...c,{role:ne,text:""}])},R=(ne,he)=>{E(c.map((Z,te)=>te===ne?{...Z,...he}:Z))},D=ne=>{c.length<=1||E(c.filter((he,Z)=>Z!==ne))},F=(ne,he)=>{let Z=ne+he;if(Z<0||Z>=c.length)return;let te=[...c],[ae]=te.splice(ne,1);te.splice(Z,0,ae),E(te)},Y=()=>{let ne=new Set(x.map(he=>he.name));P([...x,{name:dn("var",ne,"var"),value:"{{input}}"}])},ue=(ne,he)=>{P(x.map((Z,te)=>te===ne?{...Z,value:he}:Z))},ve=ne=>{P(x.filter((he,Z)=>Z!==ne))},qe=(ne,he)=>{let Z=x[ne];if(!Z)return;let te=new Set(x.filter((re,Ne)=>Ne!==ne).map(re=>re.name)),ae=dn(he,te,Z.name);ae!==Z.name&&oe({promptMessages:c.map(re=>re.editionType!=="jinja2"||re.jinja2Text===void 0?re:{...re,jinja2Text:vk(re.jinja2Text,Z.name,ae)}),jinja2Variables:x.map((re,Ne)=>Ne===ne?{...re,name:ae}:re),systemPrompt:void 0,prompt:void 0})};return(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.promptMessages")}),(0,a.jsx)("div",{className:"wfc-msg-list",children:c.map((ne,he)=>{let Z=ne.editionType==="jinja2";return(0,a.jsxs)("div",{className:"wfc-msg",children:[(0,a.jsxs)("div",{className:"wfc-msg-head",children:[(0,a.jsx)("select",{className:"wfc-msg-role",value:ne.role,"aria-label":t("inspector.messageRole"),onChange:te=>R(he,{role:te.target.value}),children:dm.map(te=>(0,a.jsx)("option",{value:te,children:th(te)},te))}),(0,a.jsx)("button",{type:"button",className:`wfc-btn is-ghost wfc-msg-mode${Z?" is-active":""}`,"aria-pressed":Z,title:t("inspector.jinja2ToggleTitle"),onClick:()=>R(he,Z?{editionType:"text"}:{editionType:"jinja2",jinja2Text:ne.jinja2Text??ne.text}),children:t("inspector.jinja2")}),(0,a.jsxs)("span",{className:"wfc-msg-actions",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>F(he,-1),disabled:he===0,"aria-label":t("inspector.moveMessageUp"),title:t("inspector.moveMessageUp"),children:"\u2191"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>F(he,1),disabled:he===c.length-1,"aria-label":t("inspector.moveMessageDown"),title:t("inspector.moveMessageDown"),children:"\u2193"}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>D(he),disabled:c.length<=1,title:t("inspector.removeMessage"),children:t("inspector.removeMessage")})]})]}),(0,a.jsx)("textarea",{value:Z?ne.jinja2Text??"":ne.text,onChange:te=>R(he,Z?{jinja2Text:te.target.value}:{text:te.target.value}),rows:ne.role==="system"?3:4,placeholder:Z?t("inspector.jinja2Placeholder"):ne.role==="assistant"?t("inspector.roleAssistant"):"{{input}}",spellCheck:!1})]},he)})}),(0,a.jsxs)("div",{className:"wfc-msg-add",children:[(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>T("system"),children:t("inspector.addSystem")}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>T("user"),children:t("inspector.addUser")}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>T("assistant"),children:t("inspector.addAssistant")})]}),(0,a.jsx)("small",{children:t("inspector.promptMessagesHint")}),k&&(0,a.jsxs)("div",{className:"wfc-jinja2",children:[(0,a.jsxs)("div",{className:"wfc-jinja2-head",children:[(0,a.jsx)("strong",{children:t("inspector.jinja2Vars")}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:Y,children:t("inspector.jinja2AddVar")})]}),(0,a.jsx)("small",{children:t("inspector.jinja2ModeHint")}),(0,a.jsx)("small",{children:t("inspector.jinja2VarsHint")}),x.length===0?(0,a.jsx)("div",{className:"wfc-jinja2-empty",children:t("inspector.jinja2NoVars")}):x.map((ne,he)=>(0,a.jsxs)("div",{className:"wfc-jinja2-row",children:[(0,a.jsx)("input",{value:ne.name,onChange:Z=>qe(he,Z.target.value),placeholder:t("inspector.jinja2VarNamePlaceholder"),"aria-label":t("inspector.jinja2VarName"),spellCheck:!1}),(0,a.jsx)("input",{value:ne.value,onChange:Z=>ue(he,Z.target.value),placeholder:t("inspector.jinja2VarValuePlaceholder"),"aria-label":t("inspector.jinja2VarValue"),spellCheck:!1}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-jinja2-remove",onClick:()=>ve(he),title:t("inspector.jinja2RemoveVar"),children:t("inspector.jinja2RemoveVar")})]},he))]})]})},oh=async()=>{if(!I||I.kind!=="llm"||y===null)return;let c=U.trim();if(c===""){le(t("inspector.schemaAiDescriptionRequired"));return}let x=y,k=I,E=k.modelSelector?.[0]==="env"?k.modelSelector[1]:void 0,P=E?g.find(ve=>ve.name===E):void 0;if(E&&!P){le(t("inspector.modelVariableMissingHint"));return}let T=P?.value.completionParams,R=P?.value.provider??k.provider,D=P?.value.model??k.model,F=T?T.reasoningEffort:k.reasoningEffort,Y=T?T.temperature:k.temperature,ue=T?T.maxTokens:k.maxTokens;se(!0),le(null);try{let ve=await Ke("generate-schema",{description:c,...R?{provider:R}:{},...D?{model:D}:{},...F?{reasoningEffort:F}:{},...typeof Y=="number"?{temperature:Y}:{},...typeof ue=="number"?{maxTokens:ue}:{}},18e4);if(typeof ve.schema!="string"||ve.schema.trim()==="")throw new We("AI \u672A\u8FD4\u56DE JSON Schema","LLM_SCHEMA_GENERATION_FAILED");f(qe=>qe.map(ne=>ne.id===x?{...ne,data:{...ne.data,structuredOutputSchema:ve.schema}}:ne)),Ce(),we.current===x&&(q("json"),le(null))}catch(ve){we.current===x&&le(Te(ve))}finally{we.current===x&&se(!1)}},rh=()=>{if(!I||I.kind!=="llm")return null;let c=I.structuredOutputEnabled===!0,x=I.structuredOutputSchema??"",k=null;if(x.trim()==="")k=t("inspector.schemaEmpty");else try{let E=JSON.parse(x);(E===null||typeof E!="object"||Array.isArray(E))&&(k=t("inspector.schemaMustObject"))}catch(E){k=`${t("inspector.schemaInvalidPrefix")}${E instanceof Error?E.message:String(E)}`}return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:c,onChange:E=>{let P=E.target.checked;oe({structuredOutputEnabled:P?!0:void 0,...P&&x.trim()===""?{structuredOutputSchema:Cm}:{}}),P&&q("fields")}}),(0,a.jsx)("span",{children:t("inspector.structuredOutput")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputHint")}),c&&(0,a.jsxs)("div",{className:"wfc-field",children:[(0,a.jsxs)("div",{className:"wfc-schema-tabs",role:"tablist","aria-label":t("inspector.structuredOutput"),children:[(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":z==="fields",className:`wfc-btn is-ghost ${z==="fields"?"is-active":""}`,onClick:()=>q("fields"),children:t("inspector.schemaFields")}),(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":z==="json",className:`wfc-btn is-ghost ${z==="json"?"is-active":""}`,onClick:()=>q("json"),children:t("inspector.schemaJson")}),(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":z==="ai",className:`wfc-btn is-ghost ${z==="ai"?"is-active":""}`,onClick:()=>q("ai"),children:t("inspector.schemaAi")})]}),z==="fields"?(0,a.jsx)(Pk,{schemaText:x,onChange:E=>oe({structuredOutputSchema:E}),t}):z==="json"?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("textarea",{className:"wfc-code-input",value:x,onChange:E=>oe({structuredOutputSchema:E.target.value}),rows:12,spellCheck:!1,placeholder:Cm}),k!==null&&(0,a.jsx)("p",{className:"wfc-schema-error",children:k})]}):(0,a.jsxs)("div",{className:"wfc-schema-ai",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiHint")}),(0,a.jsx)("textarea",{value:U,onChange:E=>ee(E.target.value),rows:4,placeholder:t("inspector.schemaAiPlaceholder"),"aria-label":t("inspector.schemaAiDescription")}),be!==null&&(0,a.jsx)("p",{className:"wfc-schema-error",children:be}),(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn",disabled:Q||U.trim()==="",onClick:()=>{oh()},children:t(Q?"inspector.schemaAiGenerating":"inspector.schemaAiGenerate")})}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiResultHint")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputResultHint")})]})]})},ih=c=>{if(!I||y===null)return;let x=()=>{h(k=>k.filter(E=>!(E.source===y&&E.sourceHandle==="fail-branch")))};if(c==="none"){x(),oe({errorStrategy:void 0,defaultValues:void 0});return}if(c==="default-value"){x();let k=I.defaultValues,E=k&&k.length>0?k:Ec(I.kind);oe({errorStrategy:"default-value",defaultValues:E});return}oe({errorStrategy:"fail-branch",defaultValues:void 0})},Qo=c=>{if(!I)return;let x=I.retryConfig??{enabled:!1,maxRetries:zt.maxRetries,retryIntervalMs:zt.retryIntervalMs};oe({retryConfig:{...x,...c}})},sh=()=>{if(!I||!Tm.includes(I.kind))return null;let c=I.retryConfig,x=c?.enabled===!0,k=c?.exponentialBackoff,E=I.errorStrategy??"none",P=I.defaultValues,T=P&&P.length>0?P:E==="default-value"?Ec(I.kind):[],R=Y=>oe({defaultValues:Y}),D=(Y,ue)=>{R(T.map((ve,qe)=>qe===Y?{...ve,...ue}:ve))},F=Y=>{Qo({exponentialBackoff:{enabled:k?.enabled??!0,multiplier:k?.multiplier??zt.backoffMultiplier,maxIntervalMs:k?.maxIntervalMs??zt.backoffMaxIntervalMs,...Y}})};return(0,a.jsxs)("div",{className:"wfc-error-editor",children:[(0,a.jsx)("div",{className:"wfc-error-title",children:t("inspector.errorHandling")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryHint")}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:x,onChange:Y=>{let ue=Y.target.checked;Qo(ue?{enabled:!0,maxRetries:c?.maxRetries??zt.maxRetries,retryIntervalMs:c?.retryIntervalMs??zt.retryIntervalMs,...k?{exponentialBackoff:k}:{}}:{enabled:!1})}}),(0,a.jsx)("span",{children:t("inspector.retryOnFailure")})]}),x&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-error-grid",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.retryMax")}),(0,a.jsx)("input",{type:"number",min:1,max:10,step:1,value:c?.maxRetries??zt.maxRetries,onChange:Y=>Qo({maxRetries:ta(Y.target.value,1,10,c?.maxRetries??zt.maxRetries)})})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.retryInterval")}),(0,a.jsx)("input",{type:"number",min:100,max:5e3,step:100,value:c?.retryIntervalMs??zt.retryIntervalMs,onChange:Y=>Qo({retryIntervalMs:ta(Y.target.value,100,5e3,c?.retryIntervalMs??zt.retryIntervalMs)})})]})]}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:k?.enabled===!0,onChange:Y=>F({enabled:Y.target.checked})}),(0,a.jsx)("span",{children:t("inspector.retryBackoff")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryBackoffHint")}),k?.enabled===!0&&(0,a.jsxs)("div",{className:"wfc-error-grid",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.retryMultiplier")}),(0,a.jsx)("input",{type:"number",min:1,max:10,step:.1,value:k.multiplier,onChange:Y=>F({multiplier:Om(Y.target.value,1,10,k.multiplier)})})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.retryMaxInterval")}),(0,a.jsx)("input",{type:"number",min:100,max:6e5,step:100,value:k.maxIntervalMs,onChange:Y=>F({maxIntervalMs:ta(Y.target.value,100,6e5,k.maxIntervalMs)})})]})]})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.errorStrategy")}),(0,a.jsxs)("select",{value:E,onChange:Y=>ih(Y.target.value),children:[(0,a.jsx)("option",{value:"none",children:t("inspector.errorStrategyNone")}),(0,a.jsx)("option",{value:"default-value",children:t("inspector.errorStrategyDefault")}),(0,a.jsx)("option",{value:"fail-branch",children:t("inspector.errorStrategyFailBranch")})]})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.errorHandlingHint")}),E==="fail-branch"&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.failBranchHint")}),E==="default-value"&&(0,a.jsxs)("div",{className:"wfc-error-defaults",children:[(0,a.jsx)("div",{className:"wfc-error-subtitle",children:t("inspector.defaultValues")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValuesHint")}),T.map((Y,ue)=>(0,a.jsxs)("div",{className:"wfc-error-default-row",children:[I.kind==="code"?(0,a.jsx)("input",{value:Y.key,placeholder:t("inspector.defaultValueKeyPlaceholder"),"aria-label":t("inspector.defaultValueKey"),onChange:ve=>D(ue,{key:ve.target.value.slice(0,80)})}):(0,a.jsx)("span",{className:"wfc-error-default-key",children:Y.key}),I.kind==="code"?(0,a.jsx)("select",{value:Y.type,"aria-label":t("inspector.defaultValueType"),onChange:ve=>D(ue,{type:ve.target.value}),children:gk.map(ve=>(0,a.jsx)("option",{value:ve,children:ve},ve))}):(0,a.jsx)("span",{className:"wfc-error-default-type",children:Y.type}),(0,a.jsx)("input",{value:Y.value,"aria-label":`${t("inspector.defaultValueValue")} ${Y.key}`,onChange:ve=>D(ue,{value:ve.target.value.slice(0,2e4)})}),I.kind==="code"&&(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-error-default-remove",onClick:()=>R(T.filter((ve,qe)=>qe!==ue)),children:t("inspector.defaultValueRemove")})]},`${Y.key}-${ue}`)),I.kind==="code"&&(0,a.jsx)("div",{className:"wfc-msg-add",children:(0,a.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>R([...T,{key:"",type:"string",value:""}]),children:t("inspector.defaultValueAdd")})}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValueErrorsHint")})]})]})},ah=()=>{if(!Ro)return null;let c=$o!==null&&g.some(T=>T.id===$o)?$o:g[0]?.id??null,x=c!==null?g.find(T=>T.id===c)??null:null,k=x&&x.value.provider&&x.value.model?`${x.value.provider}\0${x.value.model}`:"",E=new Map;for(let T of G){let R=E.get(T.provider)??[];R.push(T),E.set(T.provider,R)}let P=x?G.some(T=>T.provider===x.value.provider&&T.model===x.value.model):!1;return(0,a.jsx)("div",{className:"wfc-monitor-backdrop wfc-env-backdrop",role:"presentation",onClick:$c,children:(0,a.jsxs)("div",{className:"wfc-monitor wfc-env-modal",role:"dialog","aria-modal":"true","aria-label":t("env.title"),onClick:T=>T.stopPropagation(),children:[(0,a.jsxs)("div",{className:"wfc-monitor-head",children:[(0,a.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,a.jsx)("strong",{children:t("env.title")}),(0,a.jsx)("span",{children:t("env.subtitle")})]}),(0,a.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:$c,children:t("env.close")})})]}),(0,a.jsxs)("div",{className:"wfc-env-body",children:[(0,a.jsxs)("aside",{className:"wfc-env-list",children:[g.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")}):g.map(T=>(0,a.jsxs)("button",{type:"button",className:`wfc-env-item${c===T.id?" is-active":""}`,onClick:()=>Tn(T.id),children:[(0,a.jsx)("strong",{children:T.name}),(0,a.jsxs)("small",{children:[T.value.provider," / ",T.value.model]})]},T.id)),(0,a.jsx)("button",{type:"button",className:"wfc-btn",onClick:jm,children:t("env.new")})]}),(0,a.jsx)("div",{className:"wfc-env-form",children:x?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.name")}),(0,a.jsx)("input",{value:x.name,onChange:T=>qm(x.id,T.target.value),placeholder:t("env.namePlaceholder"),spellCheck:!1}),(0,a.jsx)("small",{children:t("env.nameHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.model")}),(0,a.jsxs)("select",{value:k,onChange:T=>{let R=T.target.value;if(R==="")return;let[D,...F]=R.split("\0");Hc(x.id,Y=>({...Y,provider:D,model:F.join("\0")}))},children:[k===""&&(0,a.jsx)("option",{value:"",children:t("env.modelPlaceholder")}),x.value.provider&&x.value.model&&!P&&(0,a.jsxs)("option",{value:k,children:[x.value.provider," / ",x.value.model]}),Array.from(E.entries()).map(([T,R])=>(0,a.jsx)("optgroup",{label:T,children:R.map(D=>(0,a.jsx)("option",{value:`${D.provider}\0${D.model}`,children:D.name&&D.name!==D.model?`${D.name} (${D.model})`:D.model},`${D.provider}\0${D.model}`))},T))]}),k===""&&(0,a.jsx)("small",{className:"wfc-schema-error",children:t("env.modelMissing")})]}),(0,a.jsxs)("div",{className:"wfc-error-grid",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.temperature")}),(0,a.jsx)("input",{type:"number",min:0,max:2,step:.1,value:x.value.completionParams?.temperature??"",onChange:T=>{let R=T.target.value;wa(x.id,{temperature:R===""?void 0:Om(R,0,2,x.value.completionParams?.temperature??0)})},placeholder:"\u2014"})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.maxTokens")}),(0,a.jsx)("input",{type:"number",min:1,step:1,value:x.value.completionParams?.maxTokens??"",onChange:T=>{let R=T.target.value;wa(x.id,{maxTokens:R===""?void 0:ta(R,1,1e6,x.value.completionParams?.maxTokens??1)})},placeholder:"\u2014"})]})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.reasoningEffort")}),(0,a.jsx)("input",{value:x.value.completionParams?.reasoningEffort??"",onChange:T=>{let R=T.target.value;wa(x.id,{reasoningEffort:R.trim()===""?void 0:R.slice(0,100)})},placeholder:"off / low / high / max",spellCheck:!1})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("env.completionHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("env.description")}),(0,a.jsx)("input",{value:x.description??"",onChange:T=>Fm(x.id,{description:T.target.value.slice(0,500)}),maxLength:500})]}),(0,a.jsxs)("div",{className:"wfc-env-danger-row",children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("env.deleteHint")}),(0,a.jsx)("button",{type:"button",className:"wfc-btn is-danger",onClick:()=>Km(x.id),children:t("env.delete")})]})]}):(0,a.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")})})]})]})})},er=(0,H.useCallback)(c=>{y!==null&&(f(x=>x.map(k=>{if(k.id!==y)return k;let E=k.data;return{...k,data:{...k.data,conditions:c([...E.conditions??[]])}}})),Ce())},[Ce,y,f]),fi=(0,H.useCallback)(c=>{y!==null&&(f(x=>x.map(k=>{if(k.id!==y)return k;let E=k.data;return{...k,data:{...k.data,assignments:c([...E.assignments??[]])}}})),Ce())},[Ce,y,f]),pi=(0,H.useCallback)(c=>{y!==null&&(f(x=>x.map(k=>{if(k.id!==y)return k;let E=k.data;return{...k,data:{...k.data,headers:c([...E.headers??[]])}}})),Ce())},[Ce,y,f]),tr=(0,H.useCallback)((c,x)=>{let k=new Set(c);for(let E of d)E.containerId&&k.has(String(E.containerId))&&k.add(String(E.id));k.size!==0&&(f(E=>E.filter(P=>!k.has(String(P.id))).map(P=>{let T=P.data;if(T.kind!=="iteration"&&T.kind!=="loop")return P;let R=(T.bodyOrder??[]).filter(F=>!k.has(F));if(T.kind==="loop")return{...P,data:{...T,bodyOrder:R}};let D=T.outputNodeId??"";return(k.has(D)||!R.includes(D))&&(D=R[R.length-1]??""),{...P,data:{...T,bodyOrder:R,outputNodeId:D}}})),h(E=>E.filter(P=>!k.has(String(P.source))&&!k.has(String(P.target)))),_(E=>E!==null&&k.has(E)?x??null:E),Ce())},[Ce,d,h,f]),lh=(0,H.useCallback)(()=>{y!==null&&tr([y],De?.containerId??null)},[tr,y,De]),Vc=(0,H.useCallback)((c,x)=>{let k=d.find(Y=>Y.id===c),E=k?k.data:null;if(!k||!E||E.kind!=="iteration"&&E.kind!=="loop"||!(E.kind==="loop"?Sc:Qs).includes(x))return;let T=new Set;for(let Y of d){let ue=Y.data;for(let ve of ue.outputs??[])T.add(ve.name)}let R=dn("output",T,"output"),F={...Dm(x,{x:0,y:0},{start:t("palette.start"),llm:t("palette.llm"),end:t("palette.end"),answer:t("palette.answer"),template:t("palette.template"),ifElse:t("palette.ifElse"),assigner:t("palette.assigner"),code:t("palette.code"),http:t("palette.http"),agent:t("palette.agent"),tool:t("palette.tool"),iteration:t("palette.iteration"),loop:t("palette.loop"),loopEnd:t("palette.loopEnd"),classifier:t("palette.questionClassifier"),extractor:t("palette.parameterExtractor"),aggregator:t("palette.aggregator"),documentExtractor:t("palette.documentExtractor"),listOperator:t("palette.listOperator"),classLabel:t("inspector.classifierDefaultLabel"),knowledge:t("palette.knowledge"),input:t("run.defaultInput")},R),containerId:c};f(Y=>[...Y.map(ue=>{if(ue.id!==c)return ue;let ve=ue.data;if(ve.kind!=="iteration"&&ve.kind!=="loop")return ue;let qe=ve.bodyOrder??[],ne={...ve,bodyOrder:[...qe,F.id]};if(ve.kind==="iteration"){let he=ve.outputNodeId??"";ne.outputNodeId=he!==""&&qe.includes(he)?he:F.id}return{...ue,data:ne}}),F]),Ce()},[Ce,d,f,t]),mi=(0,H.useCallback)((c,x,k)=>{f(E=>E.map(P=>{if(P.id!==c)return P;let T=P.data;if(T.kind!=="iteration"&&T.kind!=="loop")return P;let R=[...T.bodyOrder??[]],D=R.indexOf(x),F=D+k;if(D<0||F<0||F>=R.length)return P;let[Y]=R.splice(D,1);return R.splice(F,0,Y),{...P,data:{...T,bodyOrder:R}}})),Ce()},[Ce,f]),zc=(0,H.useCallback)((c,x)=>{tr([x],c)},[tr]),to=(0,H.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:d.map(c=>({id:String(c.id),type:c.data.kind,position:{x:c.position?.x??0,y:c.position?.y??0},data:{...c.data},...c.containerId?{containerId:String(c.containerId)}:{}})),edges:p.map(c=>({id:String(c.id),source:String(c.source),target:String(c.target),sourceHandle:typeof c.sourceHandle=="string"?c.sourceHandle:null,targetHandle:typeof c.targetHandle=="string"?c.targetHandle:null}))},environmentVariables:JSON.parse(JSON.stringify(g??[]))}}),[p,g,o,d]),Te=(0,H.useCallback)(c=>c instanceof We?c.code?`${c.message}\uFF08${c.code}\uFF09`:c.message:c instanceof Error?c.message:String(c),[]),ch=(0,H.useCallback)(async()=>{if(N===null){O("save"),ie(null);try{let c=await Ke("save",{workflow:to(),id:l},6e4);X(c.savedAt),s(c.apps),u(c.id),A(!1),He(t("status.saved"))}catch(c){ie(Te(c))}finally{O(null)}}},[N,l,Te,t,to]),uh=(0,H.useCallback)(async()=>{if(N===null&&!(M&&!window.confirm(t("run.confirmReload")))){O("load"),ie(null),He(t("status.loading"));try{let c=await Ke("bootstrap",{},6e4);Qe(c.workflow),c.apps&&s(c.apps),(c.activeId??c.appId)&&u(c.activeId??c.appId??"default"),X(c.savedAt),J(c.model),C(c.models??[]),$(c.tools??[]),me(c.warning??null),A(!1),He("")}catch(c){ie(Te(c)),He("")}finally{O(null)}}},[Qe,N,M,Te,t]),hi=(0,H.useCallback)(async()=>{try{let x=(await Ke("run-history",{id:l,limit:20},3e4)).runs??[];Se(x),x.length===0&&Re(!1)}catch{}},[l]);(0,H.useEffect)(()=>{if(!v)return;let c=!0;return Ke("run-history",{id:l,limit:20},3e4).then(x=>{if(!c)return;let k=x.runs??[];Se(k),k.length===0&&Re(!1)}).catch(()=>{c&&Se([])}),()=>{c=!1}},[l,v]),(0,H.useEffect)(()=>{we.current=y,ee(""),le(null),se(!1)},[y]),(0,H.useEffect)(()=>()=>{An.current?.abort()},[]);let no=(0,H.useCallback)(async(c,x)=>{if(N!==null)return;let k=new AbortController;An.current=k,O("run"),ie(null),ye(null),de(null),Re(!1),ot(null),wt(c??null),ze({});let E=c?.kind==="single"?"Single":"To";He(c?`${t(`status.running${E}`)}\u300C${c.title}\u300D`:t("status.running"));try{let P=to(),T=P.workflow.graph.nodes.find(D=>D.type==="start"),R={result:null};if(await Nk("run-stream",{workflow:P,id:l,input:x??T?.data.input??"",...c?c.kind==="single"?{onlyNodeId:c.nodeId}:{stopAtNodeId:c.nodeId}:{}},D=>{if(D.type==="run-start")de({startedAt:D.at,nodes:[],tokens:{},reasoning:{},retries:{}}),ze({});else if(D.type==="node-start")ze(F=>({...F,[D.nodeId]:"running"})),de(F=>{let Y=F??{startedAt:Date.now(),nodes:[],tokens:{},reasoning:{},retries:{}};return{...Y,nodes:[...Y.nodes,{nodeId:D.nodeId,nodeType:D.nodeType,title:D.title,index:D.index,status:"running"}]}});else if(D.type==="node-token")de(F=>F&&{...F,tokens:{...F.tokens,[D.nodeId]:(F.tokens[D.nodeId]??"")+D.delta}});else if(D.type==="node-reasoning")de(F=>F&&{...F,reasoning:{...F.reasoning,[D.nodeId]:(F.reasoning[D.nodeId]??"")+D.delta}});else if(D.type==="node-retry")ze(F=>({...F,[D.nodeId]:"running"})),de(F=>F&&{...F,tokens:{...F.tokens,[D.nodeId]:""},reasoning:{...F.reasoning,[D.nodeId]:""},retries:{...F.retries??{},[D.nodeId]:{attempt:D.attempt,maxRetries:D.maxRetries,message:D.error.message}}});else if(D.type==="node-end"){let F=D.step.fallback==="fail-branch";ze(Y=>({...Y,[D.nodeId]:F?"error":"done"})),de(Y=>{if(!Y)return Y;let ue={...Y.tokens};return D.step.fallback==="fail-branch"?ue[D.nodeId]="":D.step.fallback==="default-value"&&(ue[D.nodeId]=D.step.output),{...Y,...D.step.fallback?{reasoning:{...Y.reasoning,[D.nodeId]:""}}:{},tokens:ue,nodes:Y.nodes.map(ve=>ve.nodeId===D.nodeId?{...ve,status:F?"error":"done"}:ve)}})}else D.type==="run-end"&&(R.result=D.result,ze(F=>{let Y={...F};for(let ue of Object.keys(Y))Y[ue]==="running"&&(Y[ue]="done");return Y}),ye(D.result))},6e5,k.signal),!R.result)throw new We("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");He(c?`${t(`status.ran${E}`)}\u300C${c.title}\u300D`:t("status.done")),de(null)}catch(P){ie(k.signal.aborted?t("run.cancelled"):Te(P)),He(""),de(null),ze(T=>{let R={...T};for(let D of Object.keys(R))R[D]==="running"&&(R[D]="error");return R})}finally{An.current===k&&(An.current=null),O(null),c||(k.signal.aborted?window.setTimeout(()=>{hi()},800):hi())}},[N,l,Te,hi,t,to]),dh=(0,H.useCallback)(()=>{no()},[no]),fh=(0,H.useCallback)(()=>{!De||!I||N!==null||no({nodeId:De.id,title:I.title||De.id,kind:"to"})},[N,no,I,De]),ph=(0,H.useCallback)(()=>{if(!De||!I||N!==null)return;let c=d.find(k=>k.data.kind==="start"),x=c?c.data:null;Jn(x?.input??""),st(!0)},[N,d,I,De]),Bc=(0,H.useCallback)(()=>st(!1),[]),mh=(0,H.useCallback)(()=>{!De||!I||(st(!1),no({nodeId:De.id,title:I.title||De.id,kind:"single"},Nt))},[no,I,De,Nt]);(0,H.useEffect)(()=>{if(!ft)return;let c=x=>{x.key==="Escape"&&st(!1)};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[ft]);let Fc=(0,H.useCallback)(()=>{An.current?.abort()},[]),va=(0,H.useCallback)(async()=>{Gr(!0),Jr(null);try{let c=await Ke("monitor",{limit:20},3e4);la(c)}catch(c){Jr(Te(c))}finally{Gr(!1)}},[Te]),hh=(0,H.useCallback)(()=>{Vo(!0),va()},[va]),jc=(0,H.useCallback)(()=>{Vo(!1)},[]);(0,H.useEffect)(()=>{if(!Ho)return;let c=x=>{x.key==="Escape"&&Vo(!1)};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[Ho]);let gi=(0,H.useCallback)(async c=>{Fo(!0),$e(null);try{let x=await Ke("knowledge-get",{id:c},3e4);Zn(x.base)}catch(x){$e(Te(x)),Zn(null)}finally{Fo(!1)}},[Te]),Et=(0,H.useCallback)(async c=>{ei(!0),$e(null);try{let k=(await Ke("knowledge-list",{},3e4)).bases??[];ca(k),ri(k);let E=c&&k.some(P=>P.id===c)?c:k[0]?.id??null;Zr(E),On(null),E?await gi(E):(Zn(null),Fo(!1))}catch(x){$e(Te(x))}finally{ei(!1)}},[Te,gi]);(0,H.useEffect)(()=>{if(!v||!y||I?.kind!=="knowledge-retrieval")return;let c=!0;return Ke("knowledge-list",{},3e4).then(x=>{c&&ri(x.bases??[])}).catch(()=>{}),()=>{c=!1}},[v,y,I?.kind]);let Kc=(0,H.useCallback)(()=>{Bo(!0),$e(null),On(null),Et()},[Et]),qc=(0,H.useCallback)(()=>Bo(!1),[]),gh=(0,H.useCallback)(c=>{Zr(c),On(null),$e(null),gi(c)},[gi]);(0,H.useEffect)(()=>{if(!zo)return;let c=x=>{x.key==="Escape"&&Bo(!1)};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[zo]);let wh=(0,H.useCallback)(async()=>{if(Ge)return;let c=jo.trim();if(c===""){$e(t("kb.nameRequired"));return}bt("create"),$e(null);try{let x=await Ke("knowledge-create",{name:c,description:Ko.trim()},3e4);ni(""),qo(""),await Et(x.base.id)}catch(x){$e(Te(x))}finally{bt(null)}},[Te,Ge,Ko,jo,Et,t]),bh=(0,H.useCallback)(async()=>{if(!(!Pe||Ge)&&window.confirm(t("kb.kbDeleteConfirm"))){bt("delete-kb"),$e(null);try{await Ke("knowledge-delete",{id:Pe.id},3e4),Zn(null),On(null),await Et()}catch(c){$e(Te(c))}finally{bt(null)}}},[Te,Ge,Pe,Et,t]),yh=(0,H.useCallback)(async()=>{if(!Pe||Ge)return;let c=Uo.trim();if(c===""){$e(t("kb.textRequired"));return}bt("add-doc"),$e(null);try{await Ke("knowledge-add-doc",{kbId:Pe.id,title:Qn.trim(),text:c},6e4),eo(""),Yo(""),await Et(Pe.id)}catch(x){$e(Te(x))}finally{bt(null)}},[Te,Ge,Pe,Uo,Qn,Et,t]),vh=(0,H.useCallback)(async c=>{let x=c.target.files?.[0];if(c.target.value="",!!x){$e(null);try{let k=await x.text();if(k.trim()===""){$e(t("kb.fileEmpty"));return}if(k.length>3e5){$e(t("kb.fileTooLarge"));return}eo(E=>E.trim()!==""?E:x.name.replace(/\.[^.]+$/,"").slice(0,120)),Yo(k)}catch{$e(t("kb.fileReadFailed"))}}},[t]),xh=(0,H.useCallback)(async c=>{if(!(!Pe||Ge)&&window.confirm(t("kb.docDeleteConfirm"))){bt("delete-doc"),$e(null);try{await Ke("knowledge-delete-doc",{kbId:Pe.id,docId:c},3e4),await Et(Pe.id)}catch(x){$e(Te(x))}finally{bt(null)}}},[Te,Ge,Pe,Et,t]),kh=(0,H.useCallback)(async()=>{if(!Pe||Ge)return;let c=Go.trim();if(c===""){$e(t("kb.queryRequired"));return}bt("query"),$e(null);try{let x=Math.min(10,Math.max(1,Math.round(Number(Wo)||3))),k=await Ke("knowledge-query",{kbId:Pe.id,query:c,topK:x},6e4);On(k.result)}catch(x){$e(Te(x))}finally{bt(null)}},[Te,Ge,Pe,Go,Wo,t]);(0,H.useEffect)(()=>{_t&&ii.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[_t]);let Sh=(0,H.useCallback)(c=>{if(Re(!1),de(null),wt(null),ze({}),ot(c.id),He(`${t("run.historyView")} \xB7 ${na(c.startedAt)}`),c.status==="success"&&c.result)ye(c.result),ie(null);else{ye(null);let x=c.error?.message??t("run.historyFailed");ie(c.error?.code?`${x}\uFF08${c.error.code}\uFF09`:x)}},[t]),Nh=(0,H.useCallback)(async()=>{if(!ut&&window.confirm(t("run.clearHistoryConfirm"))){dt(!0);try{let c=await Ke("run-history",{id:l,limit:20,clear:!0},3e4);Se(c.runs??[]),Re(!1),ot(null)}catch(c){ie(Te(c))}finally{dt(!1)}}},[l,Te,ut,t]),_h=(0,H.useCallback)(async c=>{let x=c.target.value;if(!(x===l||N!==null)&&!(M&&!window.confirm(t("toolbar.switchConfirm")))){O("load"),ie(null),He(t("status.loading"));try{let k=await Ke("bootstrap",{id:x},6e4);Qe(k.workflow),s(k.apps??i),u(k.activeId??x),X(k.savedAt),J(k.model),C(k.models??[]),$(k.tools??[]),me(k.warning??null),A(!1),He("")}catch(k){ie(Te(k)),He("")}finally{O(null)}}},[i,Qe,N,l,M,Te,t]),Eh=(0,H.useCallback)(async()=>{if(N===null&&!(M&&!window.confirm(t("toolbar.switchConfirm")))){O("load"),ie(null);try{let c=await Ke("create",{name:t("toolbar.untitled")},6e4);Qe(c.workflow),s(c.apps),u(c.id),X(c.savedAt),me(null),A(!1),He("")}catch(c){ie(Te(c))}finally{O(null)}}},[Qe,N,M,Te,t]),Ch=(0,H.useCallback)(async()=>{if(N===null&&!(M&&!window.confirm(t("toolbar.duplicateConfirm")))){O("load"),ie(null);try{let c=await Ke("duplicate",{id:l},6e4);Qe(c.workflow),s(c.apps),u(c.id),X(c.savedAt),me(null),A(!1),He("")}catch(c){ie(Te(c))}finally{O(null)}}},[Qe,N,l,M,Te,t]),Th=(0,H.useCallback)(async()=>{if(N===null&&window.confirm(t("toolbar.deleteConfirm"))){O("load"),ie(null);try{let c=await Ke("delete",{id:l},6e4);Qe(c.workflow),s(c.apps),u(c.activeId),X(c.savedAt),me(c.warning??null),A(!1),He("")}catch(c){ie(Te(c))}finally{O(null)}}},[Qe,N,l,Te,t]),Oh=(0,H.useCallback)(async c=>{let x=c.target.files?.[0];if(c.target.value="",!(!x||N!==null)&&!(M&&!window.confirm(t("toolbar.importConfirm")))){O("load"),ie(null);try{let k=await x.text(),E;try{E=el(k)}catch(T){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${T instanceof Error?T.message:String(T)}`)}let P=await Ke("import-dsl",{dsl:E},6e4);Qe(P.workflow),s(T=>T.map(R=>R.id===l?{...R,name:P.workflow.app.name}:R)),me(P.warnings&&P.warnings.length>0?P.warnings.join("\uFF1B"):null),A(!0),He(t("toolbar.imported"))}catch(k){ie(Te(k)),He("")}finally{O(null)}}},[Qe,N,l,M,Te,t]),Ih=(0,H.useCallback)(async()=>{if(N===null){O("save"),ie(null);try{let c=await Ke("export-dsl",{workflow:to(),saveToFile:!0},6e4);me(c.warnings&&c.warnings.length>0?c.warnings.join("\uFF1B"):null),He(c.path?`${t("toolbar.exported")} \u2192 ${c.path}`:t("toolbar.exported"))}catch(c){ie(Te(c)),He("")}finally{O(null)}}},[N,Te,t,to]);(0,H.useEffect)(()=>{if(!v)return;let c=sa(o,d,p,g),x=Bt.current;if(!(x.current&&Lo(c)===Lo(x.current)))return rt.current!==null&&window.clearTimeout(rt.current),rt.current=window.setTimeout(()=>{rt.current=null;let k=sa(o,d,p,g),E=Bt.current;if(!E.current){E.current=k,Mn(P=>P+1);return}Lo(k)!==Lo(E.current)&&(E.past=[...E.past.slice(-49),E.current],E.future=[],E.current=k,Mn(P=>P+1))},350),()=>{rt.current!==null&&(window.clearTimeout(rt.current),rt.current=null)}},[g,o,d,p,v]);let wi=(0,H.useCallback)(()=>{rt.current!==null&&(window.clearTimeout(rt.current),rt.current=null);let c=sa(o,d,p,g),x=Bt.current;if(!x.current){x.current=c;return}Lo(c)!==Lo(x.current)&&(x.past=[...x.past.slice(-49),x.current],x.future=[],x.current=c)},[g,o,d,p]),bi=(0,H.useCallback)(c=>{r(c.name),f(c.nodes.map(x=>({id:x.id,type:x.type,position:{x:x.position.x,y:x.position.y},data:JSON.parse(JSON.stringify(x.data??{})),...x.containerId?{containerId:x.containerId}:{}}))),h(c.edges.map(x=>{let k=ia(x.sourceHandle);return{...x,...k?{style:k}:{}}})),w(JSON.parse(JSON.stringify(c.environmentVariables??[]))),_(null),A(!0),ie(null)},[h,f]),xa=(0,H.useCallback)(()=>{if(N!==null)return;wi();let c=Bt.current;if(c.past.length===0)return;let x=c.past[c.past.length-1];c.past=c.past.slice(0,-1),c.current&&(c.future=[c.current,...c.future].slice(0,50)),c.current=x,bi(x),Mn(k=>k+1)},[bi,N,wi]),ka=(0,H.useCallback)(()=>{if(N!==null)return;wi();let c=Bt.current;if(c.future.length===0)return;let x=c.future[0];c.future=c.future.slice(1),c.current&&(c.past=[...c.past.slice(-49),c.current]),c.current=x,bi(x),Mn(k=>k+1)},[bi,N,wi]);(0,H.useEffect)(()=>{let c=x=>{if(!v||N!==null)return;let k=x.target,E=k?.tagName?.toLowerCase();if(E==="input"||E==="textarea"||E==="select"||k?.isContentEditable===!0||!(x.ctrlKey||x.metaKey))return;let P=x.key.toLowerCase();P==="z"&&!x.shiftKey?(x.preventDefault(),xa()):(P==="z"&&x.shiftKey||P==="y")&&(x.preventDefault(),ka())};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[N,v,ka,xa]);let Uc=V?`${t("toolbar.saved")} ${(()=>{try{return new Date(V).toLocaleTimeString()}catch{return""}})()}`:"",Ah=[{key:"basic",title:t("palette.section.basic"),items:[{kind:"start",label:t("palette.start"),desc:t("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:t("palette.end"),desc:t("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:t("palette.answer"),desc:t("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:t("palette.section.model"),items:[{kind:"llm",label:t("palette.llm"),desc:t("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:t("palette.agent"),desc:t("palette.agentDesc"),glyph:"AG"},{kind:"tool",label:t("palette.tool"),desc:t("palette.toolDesc"),glyph:"TOOL"},{kind:"question-classifier",label:t("palette.questionClassifier"),desc:t("palette.questionClassifierDesc"),glyph:"QC"}]},{key:"logic",title:t("palette.section.logic"),items:[{kind:"template-transform",label:t("palette.template"),desc:t("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:t("palette.ifElse"),desc:t("palette.ifElseDesc"),glyph:"IF"},{kind:"iteration",label:t("palette.iteration"),desc:t("palette.iterationDesc"),glyph:"ITER"},{kind:"loop",label:t("palette.loop"),desc:t("palette.loopDesc"),glyph:"LOOP"},{kind:"variable-assigner",label:t("palette.assigner"),desc:t("palette.assignerDesc"),glyph:"VAR"},{kind:"variable-aggregator",label:t("palette.aggregator"),desc:t("palette.aggregatorDesc"),glyph:"AGG"},{kind:"document-extractor",label:t("palette.documentExtractor"),desc:t("palette.documentExtractorDesc"),glyph:"DOC"},{kind:"list-operator",label:t("palette.listOperator"),desc:t("palette.listOperatorDesc"),glyph:"LIST"},{kind:"parameter-extractor",label:t("palette.parameterExtractor"),desc:t("palette.parameterExtractorDesc"),glyph:"PE"}]},{key:"knowledge",title:t("palette.section.knowledge"),items:[{kind:"knowledge-retrieval",label:t("palette.knowledge"),desc:t("palette.knowledgeDesc"),glyph:"KB"}]},{key:"code",title:t("palette.section.code"),items:[{kind:"code",label:t("palette.code"),desc:t("palette.codeDesc"),glyph:"</>"},{kind:"http",label:t("palette.http"),desc:t("palette.httpDesc"),glyph:"HTTP"}]}];return(0,a.jsxs)("div",{className:"workflow-canvas",children:[(0,a.jsxs)("header",{className:"wfc-toolbar",children:[(0,a.jsxs)("div",{className:"wfc-brand",children:[(0,a.jsx)("span",{className:"wfc-brand-mark","aria-hidden":"true",children:"W"}),(0,a.jsx)("span",{children:t("brand")}),(0,a.jsx)("span",{className:"wfc-brand-sub",children:t("brandSub")})]}),(0,a.jsxs)("select",{className:"wfc-app-select",value:l,onChange:_h,disabled:N!==null||i.length===0,"aria-label":t("toolbar.apps"),title:t("toolbar.apps"),children:[i.length===0&&(0,a.jsx)("option",{value:l,children:t("toolbar.loading")}),i.map(c=>(0,a.jsx)("option",{value:c.id,children:c.name},c.id))]}),(0,a.jsx)("input",{className:"wfc-name",value:o,onChange:c=>{r(c.target.value),Ce()},placeholder:t("toolbar.untitled"),"aria-label":t("toolbar.untitled"),spellCheck:!1}),(0,a.jsx)("span",{className:"wfc-toolbar-spacer"}),(0,a.jsx)("span",{className:"wfc-status",title:Uc||void 0,children:N==="load"?t("toolbar.loading"):M?t("toolbar.dirty"):Uc||t("toolbar.default")}),(0,a.jsx)("input",{ref:li,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:Oh}),(0,a.jsxs)("div",{className:"wfc-history",children:[(0,a.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:xa,disabled:N!==null||!v||Bt.current.past.length===0,title:`${t("toolbar.undo")} (Ctrl+Z)`,"aria-label":t("toolbar.undo"),children:(0,a.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,a.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:ka,disabled:N!==null||!v||Bt.current.future.length===0,title:`${t("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":t("toolbar.redo"),children:(0,a.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,a.jsxs)("div",{className:"wfc-toolbar-actions",children:[(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>li.current?.click(),disabled:N!==null||!v,children:t("toolbar.import")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:Ih,disabled:N!==null||!v,children:t("toolbar.export")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:Eh,disabled:N!==null||!v,children:t("toolbar.new")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:Ch,disabled:N!==null||!v,children:t("toolbar.duplicate")}),(0,a.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Th,disabled:N!==null||!v,children:t("toolbar.delete")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:uh,disabled:N!==null,children:t("toolbar.reload")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:ch,disabled:N!==null||!v,children:t("toolbar.save")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:hh,disabled:N!==null||!v,children:t("toolbar.monitor")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:Kc,disabled:N!==null||!v,children:t("toolbar.knowledge")}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:ga,disabled:N!==null||!v,title:t("toolbar.modelVarsTitle"),children:t("toolbar.modelVars")}),N==="run"?(0,a.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Fc,children:t("toolbar.stop")}):(0,a.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:dh,disabled:N!==null||!v,children:t("toolbar.run")})]})]}),xe&&(0,a.jsx)("div",{className:"wfc-banner is-warning",role:"status",children:xe}),(0,a.jsxs)("div",{className:"wfc-main",children:[(0,a.jsxs)("aside",{className:"wfc-palette","aria-label":t("palette.title"),children:[(0,a.jsx)("div",{className:"wfc-section-title",children:t("palette.title")}),Ah.map(c=>(0,a.jsxs)(H.default.Fragment,{children:[(0,a.jsx)("div",{className:"wfc-section-title wfc-palette-section-title",children:c.title}),c.items.map(x=>(0,a.jsxs)("div",{className:`wfc-palette-item wfc-palette-${x.kind}`,draggable:!0,role:"button",tabIndex:0,onDragStart:k=>{k.dataTransfer.setData(Em,x.kind),k.dataTransfer.effectAllowed="move"},onClick:()=>ui(x.kind),onKeyDown:k=>{(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),ui(x.kind))},title:`${x.desc} \xB7 ${t("palette.clickHint")}`,children:[(0,a.jsx)("span",{className:"wfc-palette-glyph","aria-hidden":"true",children:x.glyph}),(0,a.jsxs)("span",{className:"wfc-palette-text",children:[(0,a.jsx)("strong",{children:x.label}),(0,a.jsx)("small",{children:x.desc})]})]},x.kind))]},c.key)),(0,a.jsx)("p",{className:"wfc-palette-hint",children:t("palette.hint")})]}),(0,a.jsx)("div",{className:"wfc-canvas",onDragOver:Xo,onDrop:ha,"data-testid":"workflow-canvas-canvas",children:(0,a.jsx)(Pm.Provider,{value:Qt,children:(0,a.jsxs)(Qp,{nodes:zm,edges:p,nodeTypes:$m,onNodesChange:pa,onEdgesChange:ci,onConnect:ma,onNodeClick:(c,x)=>_(x.id),onPaneClick:()=>_(null),onNodesDelete:c=>{tr(c.map(x=>String(x.id)),null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,a.jsx)(rm,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,a.jsx)(sm,{showInteractive:!1})]})})}),(0,a.jsxs)("aside",{className:"wfc-inspector","aria-label":t("inspector.title"),children:[(0,a.jsx)("div",{className:"wfc-section-title",children:t("inspector.title")}),De&&I?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-inspector-head",children:[(0,a.jsx)("span",{className:`wfc-kind-pill wfc-kind-${I.kind}`,children:I.kind.toUpperCase()}),(0,a.jsxs)("span",{className:"wfc-inspector-head-actions",children:[!De.containerId&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:fh,disabled:N!==null||!v,title:t("inspector.runToHint"),children:["\u25B6 ",t("inspector.runTo")]}),(0,a.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:ph,disabled:N!==null||!v,title:t("inspector.runSingleHint"),children:["\u25B6 ",t("inspector.runSingle")]})]}),(0,a.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:lh,children:t("inspector.delete")})]})]}),De.containerId&&(0,a.jsxs)("div",{className:"wfc-iteration-child-bar",children:[(0,a.jsxs)("button",{className:"wfc-btn",type:"button",onClick:()=>_(De.containerId??null),children:["\u2190 ",t(fn?.kind==="loop"?"inspector.loopBack":"inspector.iterationBack"),fn?.title?`\u300C${fn.title}\u300D`:""]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t(fn?.kind==="loop"?"inspector.loopChildHint":"inspector.iterationChildHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.titleField")}),(0,a.jsx)("input",{value:I.title,onChange:c=>oe({title:c.target.value}),maxLength:200})]}),(0,a.jsxs)("div",{className:"wfc-node-id",children:[t("inspector.nodeId"),": ",(0,a.jsx)("code",{children:De.id})]}),I.kind==="start"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.input")}),(0,a.jsx)("textarea",{value:I.input??"",onChange:c=>oe({input:c.target.value}),rows:5,placeholder:t("run.defaultInput")})]}),I.kind==="llm"&&(0,a.jsxs)(a.Fragment,{children:[nh(),Um(),ya(),ba(),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.temperature")}),(0,a.jsx)("input",{type:"number",min:0,max:2,step:.1,value:I.temperature??"",onChange:c=>oe({temperature:c.target.value===""?void 0:Number(c.target.value)}),disabled:Ze?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,a.jsx)("input",{value:I.reasoningEffort??"",onChange:c=>oe({reasoningEffort:c.target.value===""?void 0:c.target.value}),disabled:Ze?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.maxTokens")}),(0,a.jsx)("input",{type:"number",min:1,step:1,value:I.maxTokens??"",onChange:c=>{let x=c.target.value;if(x===""){oe({maxTokens:void 0});return}let k=Number(x);oe({maxTokens:Number.isFinite(k)?k:void 0})},disabled:Ze?.value.completionParams!==void 0,placeholder:"\u2014"})]}),Ze?.value.completionParams!==void 0&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,a.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,a.jsx)("input",{type:"checkbox",checked:I.separateReasoning===!0,onChange:c=>oe({separateReasoning:c.target.checked?!0:void 0})}),(0,a.jsx)("span",{children:t("inspector.separateReasoning")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.separateReasoningHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.llmParamsHint")}),rh(),(0,a.jsxs)("div",{className:"wfc-model-note",children:[(0,a.jsx)("span",{children:t("inspector.model")}),(0,a.jsx)("strong",{children:Ze?`${Ze.value.provider} / ${Ze.value.model}`:I.provider&&I.model?`${I.provider} / ${I.model}`:K?`${K.provider} / ${K.model}${K.reasoningEffort?` \xB7 ${K.reasoningEffort}`:""}`:t("inspector.modelNone")}),!Ze&&!I.provider&&K&&(0,a.jsx)("small",{children:t("inspector.modelDefault")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),I.kind==="question-classifier"&&Gm(),I.kind==="parameter-extractor"&&Wm(),I.kind==="variable-aggregator"&&Jm(),I.kind==="document-extractor"&&Xm(),I.kind==="list-operator"&&Zm(),I.kind==="iteration"&&Qm(),I.kind==="loop"&&eh(),I.kind==="loop-end"&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.loopEndHint")}),I.kind==="template-transform"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.template")}),(0,a.jsx)("textarea",{value:I.template??"",onChange:c=>oe({template:c.target.value}),rows:8,placeholder:"{{input}}"}),(0,a.jsx)("small",{children:t("inspector.templateHint")})]}),I.kind==="if-else"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.ifElseHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.logic")}),(0,a.jsxs)("select",{value:I.logic??"and",onChange:c=>oe({logic:c.target.value==="or"?"or":"and"}),children:[(0,a.jsx)("option",{value:"and",children:t("inspector.logicAnd")}),(0,a.jsx)("option",{value:"or",children:t("inspector.logicOr")})]})]}),(I.conditions??[]).map((c,x)=>(0,a.jsxs)("div",{className:"wfc-condition",children:[(0,a.jsxs)("div",{className:"wfc-condition-head",children:[(0,a.jsxs)("span",{children:[t("inspector.condition")," ",x+1]}),(0,a.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>er(k=>k.filter((E,P)=>P!==x)),children:t("inspector.remove")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.conditionLeft")}),(0,a.jsx)("input",{value:c.left,onChange:k=>er(E=>E.map((P,T)=>T===x?{...P,left:k.target.value}:P)),placeholder:"{{input}}"})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.conditionOperator")}),(0,a.jsx)("select",{value:c.operator,onChange:k=>er(E=>E.map((P,T)=>T===x?{...P,operator:k.target.value}:P)),children:yc.map(k=>(0,a.jsx)("option",{value:k,children:t(`operator.${k}`)},k))})]}),c.operator!=="isEmpty"&&c.operator!=="isNotEmpty"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.conditionRight")}),(0,a.jsx)("input",{value:c.right,onChange:k=>er(E=>E.map((P,T)=>T===x?{...P,right:k.target.value}:P)),placeholder:"value"})]})]},x)),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>er(c=>[...c,{left:"{{input}}",operator:"contains",right:""}]),children:t("inspector.addCondition")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),I.kind==="variable-assigner"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.assignerHint")}),(I.assignments??[]).map((c,x)=>(0,a.jsxs)("div",{className:"wfc-condition",children:[(0,a.jsxs)("div",{className:"wfc-condition-head",children:[(0,a.jsxs)("span",{children:[t("inspector.assignments")," ",x+1]}),(0,a.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>fi(k=>k.filter((E,P)=>P!==x)),children:t("inspector.remove")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.assignmentName")}),(0,a.jsx)("input",{value:c.name,onChange:k=>fi(E=>E.map((P,T)=>T===x?{...P,name:k.target.value}:P)),spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.assignmentValue")}),(0,a.jsx)("input",{value:c.value,onChange:k=>fi(E=>E.map((P,T)=>T===x?{...P,value:k.target.value}:P)),placeholder:"{{input}}"})]})]},x)),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>fi(c=>[...c,{name:`var${c.length+1}`,value:"{{input}}"}]),children:t("inspector.addAssignment")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),(I.kind==="agent"||I.kind==="tool")&&(0,a.jsxs)(a.Fragment,{children:[I.kind==="tool"&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolBridgeHint")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.agentTask")}),(0,a.jsx)("textarea",{value:I.prompt??"",onChange:c=>oe({prompt:c.target.value}),rows:6,placeholder:"{{input}}"}),(0,a.jsx)("small",{children:t("inspector.agentTaskHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.systemPrompt")}),(0,a.jsx)("textarea",{value:I.systemPrompt??"",onChange:c=>oe({systemPrompt:c.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.agentPreset")}),(0,a.jsx)("input",{value:I.presetId??"",onChange:c=>oe({presetId:c.target.value}),placeholder:"standard",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.agentPresetHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.agentCwd")}),(0,a.jsx)("input",{value:I.cwd??"",onChange:c=>oe({cwd:c.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,a.jsx)("small",{children:t("inspector.agentCwdHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.agentTimeout")}),(0,a.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:I.timeoutMs??18e4,onChange:c=>oe({timeoutMs:Number(c.target.value)||void 0})})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.agentMaxSteps")}),(0,a.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:I.maxSteps??"",onChange:c=>oe({maxSteps:c.target.value===""?void 0:Number(c.target.value)}),placeholder:"\u2014"})]}),Lc(),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,a.jsx)("input",{value:I.reasoningEffort??"",onChange:c=>oe({reasoningEffort:c.target.value===""?void 0:c.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,a.jsxs)("div",{className:"wfc-model-note",children:[(0,a.jsx)("span",{children:t("inspector.model")}),(0,a.jsx)("strong",{children:I.provider&&I.model?`${I.provider} / ${I.model}`:K?`${K.provider} / ${K.model}${K.reasoningEffort?` \xB7 ${K.reasoningEffort}`:""}`:t("inspector.modelNone")}),(0,a.jsx)("small",{children:t(I.kind==="tool"?"inspector.toolModelNote":"inspector.agentModelNote")})]}),I.kind==="tool"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.toolHints")}),(0,a.jsx)(Im,{value:I.allowedTools??[],onChange:c=>oe({allowedTools:c}),ariaLabel:t("inspector.toolHints"),placeholder:"pwsh, read"}),(0,a.jsx)("small",{children:t("inspector.toolHintsHint")})]}),L.length>0?(0,a.jsxs)("div",{className:"wfc-tool-catalog",children:[(0,a.jsx)("span",{children:t("inspector.toolCatalog")}),(0,a.jsx)("div",{className:"wfc-tool-chips",children:L.slice(0,24).map(c=>{let x=(I.allowedTools??[]).includes(c.name);return(0,a.jsxs)("button",{type:"button",className:`wfc-tool-chip${x?" is-active":""}`,"aria-pressed":x,title:c.description||c.name,onClick:()=>{let k=I.allowedTools??[];oe({allowedTools:x?k.filter(E=>E!==c.name):[...k,c.name].slice(0,50)})},children:[x?"\u2713 ":"+ ",c.name]},c.name)})}),L.length>24&&(0,a.jsxs)("small",{children:["+",L.length-24]}),(0,a.jsx)("small",{children:t("inspector.toolCatalogHint")})]}):(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolCatalogEmpty")})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t(I.kind==="tool"?"inspector.toolHint":"inspector.agentHint")}),I.kind==="tool"&&(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolOutputHint")}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),I.kind==="code"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.language")}),(0,a.jsxs)("select",{value:I.language??"python",onChange:c=>oe({language:c.target.value==="javascript"?"javascript":"python"}),children:[(0,a.jsx)("option",{value:"python",children:"Python"}),(0,a.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.code")}),(0,a.jsx)("textarea",{className:"wfc-code-input",value:I.code??"",onChange:c=>oe({code:c.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.codeHint")})]}),I.kind==="http"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.method")}),(0,a.jsx)("select",{value:I.method??"GET",onChange:c=>oe({method:c.target.value}),children:xm.map(c=>(0,a.jsx)("option",{value:c,children:c},c))})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.url")}),(0,a.jsx)("input",{value:I.url??"",onChange:c=>oe({url:c.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(I.headers??[]).map((c,x)=>(0,a.jsxs)("div",{className:"wfc-condition",children:[(0,a.jsxs)("div",{className:"wfc-condition-head",children:[(0,a.jsxs)("span",{children:[t("inspector.headers")," ",x+1]}),(0,a.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>pi(k=>k.filter((E,P)=>P!==x)),children:t("inspector.remove")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.headerName")}),(0,a.jsx)("input",{value:c.name,onChange:k=>pi(E=>E.map((P,T)=>T===x?{...P,name:k.target.value}:P)),placeholder:"Authorization",spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.headerValue")}),(0,a.jsx)("input",{value:c.value,onChange:k=>pi(E=>E.map((P,T)=>T===x?{...P,value:k.target.value}:P)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},x)),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>pi(c=>[...c,{name:"",value:""}]),children:t("inspector.addHeader")}),(I.method??"GET")!=="GET"&&(I.method??"GET")!=="HEAD"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.body")}),(0,a.jsx)("textarea",{value:I.body??"",onChange:c=>oe({body:c.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.timeout")}),(0,a.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:I.timeoutMs??3e4,onChange:c=>oe({timeoutMs:Number(c.target.value)||void 0})})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.httpHint")})]}),di.length>0&&(0,a.jsxs)("details",{className:"wfc-vars",children:[(0,a.jsxs)("summary",{children:[t("inspector.vars")," (",di.length,")"]}),(0,a.jsx)("div",{className:"wfc-vars-list",children:di.map((c,x)=>(0,a.jsxs)("button",{className:"wfc-var-item",type:"button",onClick:()=>Bm(c.ref),title:t("inspector.copyVar"),children:[(0,a.jsx)("code",{children:c.ref}),(0,a.jsx)("span",{children:c.label})]},`${c.ref}-${x}`))})]}),I.kind==="knowledge-retrieval"&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.knowledgeBase")}),(0,a.jsxs)("select",{value:I.knowledgeBaseId??"",onChange:c=>oe({knowledgeBaseId:c.target.value===""?void 0:c.target.value}),children:[(0,a.jsx)("option",{value:"",children:t("inspector.knowledgeNone")}),I.knowledgeBaseId&&!oi.some(c=>c.id===I.knowledgeBaseId)&&(0,a.jsx)("option",{value:I.knowledgeBaseId,children:I.knowledgeBaseId}),oi.map(c=>(0,a.jsxs)("option",{value:c.id,children:[c.name," (",c.documentCount," docs \xB7 ",c.chunkCount," ",t("kb.chunks"),")"]},c.id))]}),(0,a.jsx)("small",{children:t("inspector.knowledgeBaseHint")})]}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:Kc,children:t("inspector.knowledgeManage")}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.knowledgeQuery")}),(0,a.jsx)("textarea",{value:I.query??"",onChange:c=>oe({query:c.target.value}),rows:4,placeholder:"{{input}}"}),(0,a.jsx)("small",{children:t("inspector.knowledgeQueryHint")})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.knowledgeTopK")}),(0,a.jsx)("input",{type:"number",min:1,max:10,step:1,value:I.topK??3,onChange:c=>oe({topK:c.target.value===""?void 0:Number(c.target.value)})})]}),(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.knowledgeThreshold")}),(0,a.jsx)("input",{type:"number",min:0,step:.1,value:I.scoreThreshold??0,onChange:c=>oe({scoreThreshold:c.target.value===""?void 0:Number(c.target.value)}),placeholder:"0"})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.knowledgeHint")})]}),I.kind==="answer"&&(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("inspector.answer")}),(0,a.jsx)("textarea",{value:I.answer??"",onChange:c=>oe({answer:c.target.value}),rows:6,placeholder:"{{input}}"}),(0,a.jsx)("small",{children:t("inspector.answerHint")})]}),I.kind==="end"&&Ym(),sh()]}):(0,a.jsx)("p",{className:"wfc-inspector-empty",children:t("inspector.empty")})]})]}),(0,a.jsxs)("footer",{className:"wfc-run",children:[(0,a.jsxs)("div",{className:"wfc-run-head",children:[(0,a.jsx)("span",{children:t(Ee?"run.historyTitle":"run.title")}),(0,a.jsxs)("span",{className:"wfc-run-head-actions",children:[Jo&&!Ee&&(0,a.jsx)("span",{className:"wfc-run-status",children:Jo}),N==="run"&&!Ee&&(0,a.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Fc,children:t("run.stop")}),ke.length>0&&(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Ee||hi(),Re(c=>!c)},disabled:N!==null,children:Ee?t("run.backToResult"):`${t("run.history")} (${ke.length})`}),Ee&&ke.length>0&&(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Nh()},disabled:ut,children:t("run.clearHistory")}),!Ee&&ge&&(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{ye(null),He(""),ot(null),wt(null),ze({})},children:t("run.clear")})]})]}),(0,a.jsxs)("div",{className:"wfc-run-scroll",children:[W&&!Ee&&(0,a.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:W}),Ee?ke.length>0?(0,a.jsx)("div",{className:"wfc-history-list",children:ke.map(c=>(0,a.jsxs)("button",{type:"button",className:`wfc-history-item${gt===c.id?" is-active":""}`,onClick:()=>Sh(c),title:Mm(c),children:[(0,a.jsx)("span",{className:`wfc-history-status is-${c.status}`,children:c.status==="success"?t("run.historySuccess"):t("run.historyFailed")}),(0,a.jsx)("span",{className:"wfc-history-time",children:na(c.startedAt)}),(0,a.jsxs)("span",{className:"wfc-history-ms",children:[c.ms," ms",c.source==="stream"?` \xB7 ${t("run.historyStream")}`:""]}),(0,a.jsx)("span",{className:"wfc-history-preview",children:Mm(c)||t("run.empty")})]},c.id))}):(0,a.jsx)("div",{className:"wfc-run-empty",children:t("run.historyEmpty")}):ge?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("div",{className:"wfc-run-output-label",children:St?`${t(St.kind==="single"?"run.singleOutput":"run.previewOutput")} \xB7 ${St.title}`:t("run.output")}),St&&(0,a.jsx)("div",{className:"wfc-preview-note",children:t(St.kind==="single"?"run.singleHint":"run.previewHint")}),(0,a.jsx)("div",{className:"wfc-run-output",children:ge.output||t("run.empty")}),ge.outputs&&Object.keys(ge.outputs).length>0&&(0,a.jsxs)("div",{className:"wfc-run-outputs",children:[(0,a.jsx)("div",{className:"wfc-run-output-label",children:t("run.outputs")}),(0,a.jsx)("pre",{children:JSON.stringify(ge.outputs,null,2)})]}),(()=>{let c=Array.from(new Set(ge.steps.map(x=>x.fields?.citations?.trim()??"").filter(x=>x!=="")));return c.length>0?(0,a.jsxs)("div",{className:"wfc-run-citations",children:[(0,a.jsx)("span",{children:t("run.citations")}),(0,a.jsx)("div",{children:c.join(" \xB7 ")})]}):null})(),(0,a.jsx)("div",{className:"wfc-steps",children:ge.steps.map((c,x)=>(0,a.jsxs)("details",{className:"wfc-step",children:[(0,a.jsxs)("summary",{children:[(0,a.jsx)("span",{className:`wfc-step-dot wfc-step-${c.nodeType}`}),(0,a.jsx)("span",{children:c.title}),(0,a.jsxs)("span",{className:"wfc-step-meta",children:[c.branch&&(0,a.jsx)("span",{className:`wfc-branch-chip is-${c.branch}`,children:c.branch==="true"?t("run.branchTrue"):t("run.branchFalse")}),c.route&&(0,a.jsx)("span",{className:"wfc-branch-chip is-route",title:t("run.classBranch"),children:c.route}),c.iterationId&&typeof c.iterationIndex=="number"&&(0,a.jsxs)("span",{className:"wfc-branch-chip is-iteration",children:[t("run.iterationItem")," ",c.iterationIndex+1,typeof c.iterationLength=="number"?`/${c.iterationLength}`:""]}),c.loopId&&typeof c.loopIndex=="number"&&(0,a.jsxs)("span",{className:"wfc-branch-chip is-loop",children:[t("run.loopItem")," ",c.loopIndex+1,typeof c.loopLength=="number"?`/${c.loopLength}`:""]}),c.nodeType==="parameter-extractor"&&c.fields?.__is_success==="0"&&(0,a.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",title:c.fields.__reason??"",children:t("run.extractFailed")}),c.fallback==="default-value"&&(0,a.jsx)("span",{className:"wfc-branch-chip is-fallback-default",children:t("run.fallbackDefault")}),c.fallback==="fail-branch"&&(0,a.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",children:t("run.fallbackFailBranch")}),(c.retries??0)>0&&(0,a.jsxs)("span",{className:"wfc-branch-chip is-retry",children:[t("run.retries")," ",c.retries]}),c.provider&&c.model?`${c.provider}/${c.model} \xB7 `:"",c.ms," ms"]})]}),(0,a.jsxs)("div",{className:"wfc-step-body",children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{children:"input"}),(0,a.jsx)("pre",{children:c.input||"\u2014"})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{children:"output"}),(0,a.jsx)("pre",{children:c.output||"\u2014"})]}),c.fields?.citations&&(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{children:t("run.citations")}),(0,a.jsx)("pre",{children:c.fields.citations})]}),c.fields&&Object.entries(c.fields).some(([k,E])=>k!=="citations"&&!(k==="reasoning_content"&&E===""))&&(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{children:"fields"}),(0,a.jsx)("pre",{children:Object.entries(c.fields).filter(([k,E])=>k!=="citations"&&!(k==="reasoning_content"&&E==="")).map(([k,E])=>`${k}=${E}`).join(`
`)})]})]})]},`${c.nodeId}-${x}`))}),ge.variables&&Object.keys(ge.variables).length>0&&(0,a.jsxs)("div",{className:"wfc-usage",children:[t("run.variables"),": ",Object.entries(ge.variables).map(([c,x])=>`${c}=${x}`).join(" \xB7 ")]}),ge.usage&&(0,a.jsxs)("div",{className:"wfc-usage",children:["tokens: ",ge.usage.inputTokens??0," in / ",ge.usage.outputTokens??0," out"]})]}):ce?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-run-output-label",children:[t("run.live"),Mc&&(0,a.jsxs)("span",{className:"wfc-run-live-node",children:[" \xB7 ",Mc.title]})]}),Pc&&(0,a.jsxs)("div",{className:"wfc-run-reasoning","aria-live":"polite",children:[(0,a.jsx)("div",{className:"wfc-run-reasoning-label",children:t("run.reasoning")}),(0,a.jsx)("pre",{children:Pc})]}),(0,a.jsx)("div",{className:"wfc-run-output wfc-run-live","aria-live":"polite",children:Dc?(0,a.jsxs)(a.Fragment,{children:[Dc,(0,a.jsx)("span",{className:"wfc-caret","aria-hidden":"true"})]}):(0,a.jsx)("span",{className:"wfc-run-waiting",children:t("run.liveWaiting")})}),(0,a.jsx)("div",{className:"wfc-live-nodes",children:ce.nodes.map(c=>{let x=ce.retries?.[c.nodeId];return(0,a.jsxs)("div",{className:`wfc-live-node is-${c.status}`,title:c.status==="running"&&x?x.message:void 0,children:[(0,a.jsx)("span",{className:`wfc-step-dot wfc-step-${c.nodeType}`}),(0,a.jsx)("span",{children:c.title}),(0,a.jsx)("span",{className:"wfc-live-state",children:c.status==="running"?x?`${t("run.retrying")} ${x.attempt}/${x.maxRetries}`:t("run.nodeRunning"):c.status==="error"?t("run.nodeError"):t("run.nodeDone")})]},`${c.nodeId}-${c.index}`)})})]}):(0,a.jsx)("div",{className:"wfc-run-empty",children:W?"":Jo||t("run.hint")})]})]}),ah(),Ho&&(0,a.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:jc,children:(0,a.jsxs)("div",{className:"wfc-monitor",role:"dialog","aria-modal":"true","aria-label":t("monitor.title"),onClick:c=>c.stopPropagation(),children:[(0,a.jsxs)("div",{className:"wfc-monitor-head",children:[(0,a.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,a.jsx)("strong",{children:t("monitor.title")}),(0,a.jsxs)("span",{children:[t("monitor.subtitle")," \xB7 ",t("monitor.retention")]})]}),(0,a.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{va()},disabled:Yr,children:t("monitor.refresh")}),(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:jc,children:t("monitor.close")})]})]}),(0,a.jsxs)("div",{className:"wfc-monitor-scroll",children:[Wr&&(0,a.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:`${t("monitor.error")}\uFF1A${Wr}`}),Yr&&!Be?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("monitor.loading")}):Be?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-monitor-cards",children:[(0,a.jsxs)("div",{className:"wfc-monitor-card",children:[(0,a.jsx)("span",{children:t("monitor.totalRuns")}),(0,a.jsx)("strong",{children:Be.totals.runs}),(0,a.jsxs)("small",{children:[t("monitor.success")," ",Be.totals.success," \xB7 ",t("monitor.failed")," ",Be.totals.error," \xB7 ",t("monitor.cancelled")," ",Be.totals.cancelled]})]}),(0,a.jsxs)("div",{className:"wfc-monitor-card",children:[(0,a.jsx)("span",{children:t("monitor.successRate")}),(0,a.jsx)("strong",{children:Am(Be.totals.successRate)}),(0,a.jsxs)("small",{children:[Be.totals.appsWithRuns," / ",Be.totals.apps," ",t("monitor.appsWithRuns")]})]}),(0,a.jsxs)("div",{className:"wfc-monitor-card",children:[(0,a.jsx)("span",{children:t("monitor.avgDuration")}),(0,a.jsx)("strong",{children:Be.totals.avgMs===null?"\u2014":oa(Be.totals.avgMs)}),(0,a.jsxs)("small",{children:[t("monitor.totalDuration")," ",oa(Be.totals.totalMs)]})]}),(0,a.jsxs)("div",{className:"wfc-monitor-card",children:[(0,a.jsx)("span",{children:t("monitor.totalTokens")}),(0,a.jsx)("strong",{children:ra(Be.totals.totalTokens)}),(0,a.jsxs)("small",{children:[t("monitor.inputTokens")," ",ra(Be.totals.inputTokens)," \xB7 ",t("monitor.outputTokens")," ",ra(Be.totals.outputTokens)]})]})]}),(0,a.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.byWorkflow")," (",Be.apps.length,")"]}),(0,a.jsxs)("div",{className:"wfc-monitor-apps",children:[(0,a.jsxs)("div",{className:"wfc-monitor-app-row is-head",children:[(0,a.jsx)("span",{children:t("monitor.appColumn")}),(0,a.jsx)("span",{children:t("monitor.runs")}),(0,a.jsx)("span",{children:t("monitor.rate")}),(0,a.jsx)("span",{children:t("monitor.avg")}),(0,a.jsx)("span",{children:t("monitor.tokens")}),(0,a.jsx)("span",{children:t("monitor.lastRun")})]}),Be.apps.map(c=>(0,a.jsxs)("div",{className:"wfc-monitor-app-row",title:c.appId,children:[(0,a.jsx)("span",{className:"wfc-monitor-app-name",children:c.appName}),(0,a.jsx)("span",{children:c.runs}),(0,a.jsx)("span",{children:Am(c.successRate)}),(0,a.jsx)("span",{children:c.avgMs===null?"\u2014":oa(c.avgMs)}),(0,a.jsx)("span",{children:ra(c.totalTokens)}),(0,a.jsx)("span",{children:c.lastRunAt?na(c.lastRunAt):"\u2014"})]},c.appId))]}),(0,a.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.recentRuns")," (",Be.recent.length,")"]}),Be.recent.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")}):(0,a.jsx)("div",{className:"wfc-monitor-recent",children:Be.recent.map(c=>(0,a.jsxs)("div",{className:"wfc-monitor-recent-row",children:[(0,a.jsx)("span",{className:`wfc-history-status is-${c.status}`,children:c.status==="success"?t("monitor.success"):c.cancelled?t("monitor.cancelled"):t("monitor.failed")}),(0,a.jsx)("span",{className:"wfc-monitor-recent-app",children:c.appName}),(0,a.jsxs)("span",{className:"wfc-monitor-recent-time",children:[na(c.startedAt)," \xB7 ",oa(c.ms)]}),(0,a.jsx)("span",{className:"wfc-monitor-recent-preview",title:c.preview||void 0,children:c.preview||t("monitor.empty")})]},`${c.appId}-${c.id}`))})]}):(0,a.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")})]})]})}),zo&&(0,a.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:qc,children:(0,a.jsxs)("div",{className:"wfc-kb",role:"dialog","aria-modal":"true","aria-label":t("kb.title"),onClick:c=>c.stopPropagation(),children:[(0,a.jsxs)("div",{className:"wfc-monitor-head",children:[(0,a.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,a.jsx)("strong",{children:t("kb.title")}),(0,a.jsx)("span",{children:t("kb.subtitle")})]}),(0,a.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{Et(Xr??void 0)},disabled:Qr||Ge!==null,children:t("kb.refresh")}),(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:qc,children:t("kb.close")})]})]}),(0,a.jsxs)("div",{className:"wfc-kb-body",children:[ti&&(0,a.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:ti}),(0,a.jsxs)("div",{className:"wfc-kb-layout",children:[(0,a.jsxs)("aside",{className:"wfc-kb-side",children:[(0,a.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.title")," (",Xn.length,")"]}),(0,a.jsxs)("div",{className:"wfc-kb-create",children:[(0,a.jsx)("input",{value:jo,onChange:c=>ni(c.target.value),placeholder:t("kb.name"),"aria-label":t("kb.name")}),(0,a.jsx)("input",{value:Ko,onChange:c=>qo(c.target.value),placeholder:t("kb.description"),"aria-label":t("kb.description")}),(0,a.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{wh()},disabled:Ge!==null,children:t("kb.create")})]}),(0,a.jsx)("div",{className:"wfc-kb-list",children:Qr&&Xn.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):Xn.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.empty")}):Xn.map(c=>(0,a.jsxs)("button",{type:"button",className:`wfc-kb-item${c.id===Xr?" is-active":""}`,onClick:()=>gh(c.id),title:c.description||c.name,children:[(0,a.jsx)("span",{className:"wfc-kb-item-name",children:c.name}),(0,a.jsxs)("span",{className:"wfc-kb-item-meta",children:[c.documentCount," docs \xB7 ",c.chunkCount," ",t("kb.chunks")]})]},c.id))})]}),(0,a.jsx)("section",{className:"wfc-kb-main",children:ua&&!Pe?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):Pe?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:"wfc-kb-detail-head",children:[(0,a.jsxs)("div",{className:"wfc-kb-detail-titles",children:[(0,a.jsx)("strong",{children:Pe.name}),Pe.description&&(0,a.jsx)("span",{children:Pe.description}),(0,a.jsxs)("small",{children:[Pe.documentCount," docs \xB7 ",Pe.chunkCount," ",t("kb.chunks")]})]}),(0,a.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:()=>{bh()},disabled:Ge!==null,children:t("kb.kbDelete")})]}),(0,a.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.documents")," (",Pe.documents.length,")"]}),(0,a.jsx)("div",{className:"wfc-kb-docs",children:Pe.documents.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.noDocs")}):Pe.documents.map(c=>(0,a.jsxs)("div",{className:"wfc-kb-doc",children:[(0,a.jsxs)("div",{className:"wfc-kb-doc-info",children:[(0,a.jsx)("strong",{children:c.title}),(0,a.jsxs)("small",{children:[c.chars," chars \xB7 ",c.chunks," ",t("kb.chunks")]})]}),(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{xh(c.id)},disabled:Ge!==null,children:t("kb.docDelete")})]},c.id))}),(0,a.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.addDoc")}),(0,a.jsxs)("div",{className:"wfc-kb-form",children:[(0,a.jsxs)("div",{className:"wfc-kb-form-tools",children:[(0,a.jsx)("input",{ref:si,type:"file",accept:".txt,.md,.markdown,.json,.csv,.log",style:{display:"none"},onChange:c=>{vh(c)}}),(0,a.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>si.current?.click(),disabled:Ge!==null,children:t("kb.pickFile")}),(0,a.jsx)("span",{children:t("kb.pickFileHint")})]}),(0,a.jsx)("input",{value:Qn,onChange:c=>eo(c.target.value),placeholder:t("kb.docTitlePlaceholder"),"aria-label":t("kb.docTitle")}),(0,a.jsx)("textarea",{value:Uo,onChange:c=>Yo(c.target.value),placeholder:t("kb.docTextPlaceholder"),"aria-label":t("kb.docText"),rows:5}),(0,a.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{yh()},disabled:Ge!==null,children:t("kb.docAdd")})]}),(0,a.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.testTitle")}),(0,a.jsxs)("div",{className:"wfc-kb-query",children:[(0,a.jsx)("input",{value:Go,onChange:c=>da(c.target.value),placeholder:t("kb.queryPlaceholder"),"aria-label":t("kb.query")}),(0,a.jsxs)("label",{className:"wfc-kb-topk",children:[(0,a.jsx)("span",{children:t("kb.topK")}),(0,a.jsx)("input",{type:"number",min:1,max:10,value:Wo,onChange:c=>fa(Number(c.target.value)||3),"aria-label":t("kb.topK")})]}),(0,a.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{kh()},disabled:Ge!==null,children:t(Ge==="query"?"kb.searching":"kb.search")})]}),_t&&(0,a.jsxs)("div",{className:"wfc-kb-results",ref:ii,children:[(0,a.jsxs)("div",{className:"wfc-kb-result-meta",children:[_t.totalChunks," ",t("kb.totalChunks")," \xB7 Top ",_t.topK," \xB7 ",_t.tookMs," ms"]}),_t.hits.length===0?(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.noHits")}):_t.hits.map((c,x)=>(0,a.jsxs)("div",{className:"wfc-kb-hit",children:[(0,a.jsxs)("div",{className:"wfc-kb-hit-head",children:[(0,a.jsxs)("span",{className:"wfc-kb-hit-rank",children:["#",x+1]}),(0,a.jsx)("strong",{children:c.title}),(0,a.jsxs)("span",{className:"wfc-kb-hit-meta",children:["chunk ",c.chunkIndex+1," \xB7 ",t("kb.score")," ",c.score.toFixed(3)]})]}),(0,a.jsx)("div",{className:"wfc-kb-hit-text",children:c.text})]},`${c.documentId}-${c.chunkIndex}-${x}`))]})]}):(0,a.jsx)("div",{className:"wfc-run-empty",children:t("kb.selectHint")})})]})]})]})}),ft&&De&&I&&(0,a.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Bc,children:(0,a.jsxs)("div",{className:"wfc-single",role:"dialog","aria-modal":"true","aria-label":t("single.title"),onClick:c=>c.stopPropagation(),children:[(0,a.jsxs)("div",{className:"wfc-monitor-head",children:[(0,a.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,a.jsxs)("strong",{children:[t("single.title")," \xB7 ",I.title]}),(0,a.jsx)("span",{children:t("single.desc")})]}),(0,a.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,a.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Bc,children:t("single.cancel")})})]}),(0,a.jsxs)("div",{className:"wfc-single-body",children:[(0,a.jsxs)("label",{className:"wfc-field",children:[(0,a.jsx)("span",{children:t("single.input")}),(0,a.jsx)("textarea",{value:Nt,onChange:c=>Jn(c.target.value),rows:5,placeholder:"{{input}}"})]}),(0,a.jsx)("p",{className:"wfc-inspector-hint",children:t("single.note")}),(0,a.jsx)("div",{className:"wfc-single-actions",children:(0,a.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:mh,disabled:N!==null,children:t("single.run")})})]})]})})]})}function Vm(){return(0,a.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,a.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,a.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,a.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,a.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Rk=["slots","locale"];function $k(e){let n=e.locale;e.effect(()=>n.register(Kr,{zh:Ic,en:xk}),"workflow-canvas: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-workflow-canvas",r.textContent=`${lm}
${cm}`,document.head.appendChild(r),()=>{r.remove()}},"workflow-canvas: styles");let t=n.bind(Kr),o=()=>(0,a.jsx)(bc,{children:(0,a.jsx)(Hm,{locale:n})});e.slots.inject("main",()=>e.slots.register({name:"main",key:Tc,locale:Kr},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Tc,order:20,locale:Kr,label:()=>t("panel")},Vm))}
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
