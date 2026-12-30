var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-workflow-canvas", factory: (require) => {
"use strict";var Qg=Object.create;var vr=Object.defineProperty;var Zg=Object.getOwnPropertyDescriptor;var eb=Object.getOwnPropertyNames;var tb=Object.getPrototypeOf,nb=Object.prototype.hasOwnProperty;var ob=(e,n,t)=>n in e?vr(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var Vi=(e,n)=>()=>(n||e((n={exports:{}}).exports,n),n.exports),rb=(e,n)=>{for(var t in n)vr(e,t,{get:n[t],enumerable:!0})},$u=(e,n,t,o)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of eb(n))!nb.call(e,r)&&r!==t&&vr(e,r,{get:()=>n[r],enumerable:!(o=Zg(n,r))||o.enumerable});return e};var Wa=(e,n,t)=>(t=e!=null?Qg(tb(e)):{},$u(n||!e||!e.__esModule?vr(t,"default",{value:e,enumerable:!0}):t,e)),ib=e=>$u(vr({},"__esModule",{value:!0}),e);var Ka=(e,n,t)=>ob(e,typeof n!="symbol"?n+"":n,t);var Sf=Vi(kf=>{"use strict";var Ko=require("react");function Z0(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ex=typeof Object.is=="function"?Object.is:Z0,tx=Ko.useState,nx=Ko.useEffect,ox=Ko.useLayoutEffect,rx=Ko.useDebugValue;function ix(e,n){var t=n(),o=tx({inst:{value:t,getSnapshot:n}}),r=o[0].inst,i=o[1];return ox(function(){r.value=t,r.getSnapshot=n,Pc(r)&&i({inst:r})},[e,t,n]),nx(function(){return Pc(r)&&i({inst:r}),e(function(){Pc(r)&&i({inst:r})})},[e]),rx(t),t}function Pc(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!ex(e,t)}catch{return!0}}function sx(e,n){return n()}var ax=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?sx:ix;kf.useSyncExternalStore=Ko.useSyncExternalStore!==void 0?Ko.useSyncExternalStore:ax});var _f=Vi((cO,Nf)=>{"use strict";Nf.exports=Sf()});var Cf=Vi(Ef=>{"use strict";var la=require("react"),lx=_f();function cx(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ux=typeof Object.is=="function"?Object.is:cx,dx=lx.useSyncExternalStore,px=la.useRef,fx=la.useEffect,mx=la.useMemo,hx=la.useDebugValue;Ef.useSyncExternalStoreWithSelector=function(e,n,t,o,r){var i=px(null);if(i.current===null){var a={hasValue:!1,value:null};i.current=a}else a=i.current;i=mx(function(){function u(g){if(!d){if(d=!0,f=g,g=o(g),r!==void 0&&a.hasValue){var w=a.value;if(r(w,g))return m=w}return m=g}if(w=m,ux(f,g))return w;var h=o(g);return r!==void 0&&r(w,h)?(f=g,w):(f=g,m=h)}var d=!1,f,m,p=t===void 0?null:t;return[function(){return u(n())},p===null?void 0:function(){return u(p())}]},[n,t,o,r]);var l=dx(e,i[0],i[1]);return fx(function(){a.hasValue=!0,a.value=l},[l]),hx(l),l}});var If=Vi((dO,Tf)=>{"use strict";Tf.exports=Cf()});var SN={};rb(SN,{PANEL_ID:()=>hu,StudioIcon:()=>qh,StudioNodeView:()=>je,StudioPage:()=>Uh,apply:()=>kN,inject:()=>xN,nodeTypes:()=>jh});module.exports=ib(SN);var H=Wa(require("react"),1);var Fi=Symbol.for("yaml.alias"),zi=Symbol.for("yaml.document"),Rt=Symbol.for("yaml.map"),Ya=Symbol.for("yaml.pair"),xt=Symbol.for("yaml.scalar"),fn=Symbol.for("yaml.seq"),at=Symbol.for("yaml.node.type"),$t=e=>!!e&&typeof e=="object"&&e[at]===Fi,Xt=e=>!!e&&typeof e=="object"&&e[at]===zi,Ht=e=>!!e&&typeof e=="object"&&e[at]===Rt,Oe=e=>!!e&&typeof e=="object"&&e[at]===Ya,Te=e=>!!e&&typeof e=="object"&&e[at]===xt,Lt=e=>!!e&&typeof e=="object"&&e[at]===fn;function He(e){if(e&&typeof e=="object")switch(e[at]){case Rt:case fn:return!0}return!1}function De(e){if(e&&typeof e=="object")switch(e[at]){case Fi:case Rt:case xt:case fn:return!0}return!1}var Bi=e=>(Te(e)||He(e))&&!!e.anchor;var ht=Symbol("break visit"),Hu=Symbol("skip children"),Qt=Symbol("remove node");function Zt(e,n){let t=Lu(n);Xt(e)?wo(null,e.contents,t,Object.freeze([e]))===Qt&&(e.contents=null):wo(null,e,t,Object.freeze([]))}Zt.BREAK=ht;Zt.SKIP=Hu;Zt.REMOVE=Qt;function wo(e,n,t,o){let r=Vu(e,n,t,o);if(De(r)||Oe(r))return Fu(e,o,r),wo(e,r,t,o);if(typeof r!="symbol"){if(He(n)){o=Object.freeze(o.concat(n));for(let i=0;i<n.items.length;++i){let a=wo(i,n.items[i],t,o);if(typeof a=="number")i=a-1;else{if(a===ht)return ht;a===Qt&&(n.items.splice(i,1),i-=1)}}}else if(Oe(n)){o=Object.freeze(o.concat(n));let i=wo("key",n.key,t,o);if(i===ht)return ht;i===Qt&&(n.key=null);let a=wo("value",n.value,t,o);if(a===ht)return ht;a===Qt&&(n.value=null)}}return r}async function ji(e,n){let t=Lu(n);Xt(e)?await yo(null,e.contents,t,Object.freeze([e]))===Qt&&(e.contents=null):await yo(null,e,t,Object.freeze([]))}ji.BREAK=ht;ji.SKIP=Hu;ji.REMOVE=Qt;async function yo(e,n,t,o){let r=await Vu(e,n,t,o);if(De(r)||Oe(r))return Fu(e,o,r),yo(e,r,t,o);if(typeof r!="symbol"){if(He(n)){o=Object.freeze(o.concat(n));for(let i=0;i<n.items.length;++i){let a=await yo(i,n.items[i],t,o);if(typeof a=="number")i=a-1;else{if(a===ht)return ht;a===Qt&&(n.items.splice(i,1),i-=1)}}}else if(Oe(n)){o=Object.freeze(o.concat(n));let i=await yo("key",n.key,t,o);if(i===ht)return ht;i===Qt&&(n.key=null);let a=await yo("value",n.value,t,o);if(a===ht)return ht;a===Qt&&(n.value=null)}}return r}function Lu(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function Vu(e,n,t,o){if(typeof t=="function")return t(e,n,o);if(Ht(n))return t.Map?.(e,n,o);if(Lt(n))return t.Seq?.(e,n,o);if(Oe(n))return t.Pair?.(e,n,o);if(Te(n))return t.Scalar?.(e,n,o);if($t(n))return t.Alias?.(e,n,o)}function Fu(e,n,t){let o=n[n.length-1];if(He(o))o.items[e]=t;else if(Oe(o))e==="key"?o.key=t:o.value=t;else if(Xt(o))o.contents=t;else{let r=$t(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var sb={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},ab=e=>e.replace(/[!,[\]{}]/g,n=>sb[n]),en=class e{constructor(n,t){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,n),this.tags=Object.assign({},e.defaultTags,t)}clone(){let n=new e(this.yaml,this.tags);return n.docStart=this.docStart,n}atDocument(){let n=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return n}add(n,t){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=n.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(t(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[i,a]=o;return this.tags[i]=a,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return t(0,"%YAML directive should contain exactly one part"),!1;let[i]=o;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let a=/^\d+\.\d+$/.test(i);return t(6,`Unsupported YAML version ${i}`,a),!1}}default:return t(0,`Unknown directive ${r}`,!0),!1}}tagName(n,t){if(n==="!")return"!";if(n[0]!=="!")return t(`Not a valid tag: ${n}`),null;if(n[1]==="<"){let a=n.slice(2,-1);return a==="!"||a==="!!"?(t(`Verbatim tags aren't resolved, so ${n} is invalid.`),null):(n[n.length-1]!==">"&&t("Verbatim tags must end with a >"),a)}let[,o,r]=n.match(/^(.*!)([^!]*)$/s);r||t(`The ${n} tag has no suffix`);let i=this.tags[o];if(i)try{return i+decodeURIComponent(r)}catch(a){return t(String(a)),null}return o==="!"?n:(t(`Could not resolve tag: ${n}`),null)}tagString(n){for(let[t,o]of Object.entries(this.tags))if(n.startsWith(o))return t+ab(n.substring(o.length));return n[0]==="!"?n:`!<${n}>`}toString(n){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(n&&o.length>0&&De(n.contents)){let i={};Zt(n.contents,(a,l)=>{De(l)&&l.tag&&(i[l.tag]=!0)}),r=Object.keys(i)}else r=[];for(let[i,a]of o)i==="!!"&&a==="tag:yaml.org,2002:"||(!n||r.some(l=>l.startsWith(a)))&&t.push(`%TAG ${i} ${a}`);return t.join(`
`)}};en.defaultYaml={explicit:!1,version:"1.2"};en.defaultTags={"!!":"tag:yaml.org,2002:"};function Ui(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(t)}return!0}function Ja(e){let n=new Set;return Zt(e,{Value(t,o){o.anchor&&n.add(o.anchor)}}),n}function Ga(e,n){for(let t=1;;++t){let o=`${e}${t}`;if(!n.has(o))return o}}function zu(e,n){let t=[],o=new Map,r=null;return{onAnchor:i=>{t.push(i),r??(r=Ja(e));let a=Ga(n,r);return r.add(a),a},setAnchors:()=>{for(let i of t){let a=o.get(i);if(typeof a=="object"&&a.anchor&&(Te(a.node)||He(a.node)))a.node.anchor=a.anchor;else{let l=new Error("Failed to resolve repeated object (this should not happen)");throw l.source=i,l}}},sourceObjects:o}}function Tn(e,n,t,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,i=o.length;r<i;++r){let a=o[r],l=Tn(e,o,String(r),a);l===void 0?delete o[r]:l!==a&&(o[r]=l)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let i=o.get(r),a=Tn(e,o,r,i);a===void 0?o.delete(r):a!==i&&o.set(r,a)}else if(o instanceof Set)for(let r of Array.from(o)){let i=Tn(e,o,r,r);i===void 0?o.delete(r):i!==r&&(o.delete(r),o.add(i))}else for(let[r,i]of Object.entries(o)){let a=Tn(e,o,r,i);a===void 0?delete o[r]:a!==i&&(o[r]=a)}return e.call(n,t,o)}function et(e,n,t){if(Array.isArray(e))return e.map((o,r)=>et(o,String(r),t));if(e&&typeof e.toJSON=="function"){if(!t||!Bi(e))return e.toJSON(n,t);let o={aliasCount:0,count:1,res:void 0};t.anchors.set(e,o),t.onCreate=i=>{o.res=i,delete t.onCreate};let r=e.toJSON(n,t);return t.onCreate&&t.onCreate(r),r}return typeof e=="bigint"&&!t?.keep?Number(e):e}var In=class{constructor(n){Object.defineProperty(this,at,{value:n})}clone(){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(n.range=this.range.slice()),n}toJS(n,{mapAsMap:t,maxAliasCount:o,onAnchor:r,reviver:i}={}){if(!Xt(n))throw new TypeError("A document argument is required");let a={anchors:new Map,doc:n,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},l=et(this,"",a);if(typeof r=="function")for(let{count:u,res:d}of a.anchors.values())r(d,u);return typeof i=="function"?Tn(i,{"":l},"",l):l}};var mn=class extends In{constructor(n){super(Fi),this.source=n,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(n,t){if(t?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;t?.aliasResolveCache?o=t.aliasResolveCache:(o=[],Zt(n,{Node:(i,a)=>{($t(a)||Bi(a))&&o.push(a)}}),t&&(t.aliasResolveCache=o));let r;for(let i of o){if(i===this)break;i.anchor===this.source&&(r=i)}if(r&&t){let{anchors:i,doc:a,maxAliasCount:l}=t,u=i.get(r);if(u||(et(r,null,t),u=i.get(r)),u?.res===void 0){let d="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(d)}if(l>=0&&(u.count+=1,u.aliasCount===0&&(u.aliasCount=qi(a,r,i)),u.count*u.aliasCount>l)){let d="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(d)}}return r}toJSON(n,t){if(!t)return{source:this.source};let o=this.resolve(t.doc,t);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return t.anchors.get(o).res}toString(n,t,o){let r=`*${this.source}`;if(n){if(Ui(this.source),n.options.verifyAliasOrder&&!n.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(n.implicitKey)return`${r} `}return r}};function qi(e,n,t){if($t(n)){let o=n.resolve(e),r=t&&o&&t.get(o);return r?r.count*r.aliasCount:0}else if(He(n)){let o=0;for(let r of n.items){let i=qi(e,r,t);i>o&&(o=i)}return o}else if(Oe(n)){let o=qi(e,n.key,t),r=qi(e,n.value,t);return Math.max(o,r)}return 1}var Wi=e=>!e||typeof e!="function"&&typeof e!="object",be=class extends In{constructor(n){super(xt),this.value=n}toJSON(n,t){return t?.keep?this.value:et(this.value,n,t)}toString(){return String(this.value)}};be.BLOCK_FOLDED="BLOCK_FOLDED";be.BLOCK_LITERAL="BLOCK_LITERAL";be.PLAIN="PLAIN";be.QUOTE_DOUBLE="QUOTE_DOUBLE";be.QUOTE_SINGLE="QUOTE_SINGLE";var lb="tag:yaml.org,2002:";function cb(e,n,t){if(n){let o=t.filter(i=>i.tag===n),r=o.find(i=>!i.format)??o[0];if(!r)throw new Error(`Tag ${n} not found`);return r}return t.find(o=>o.identify?.(e)&&!o.format)}function hn(e,n,t){if(Xt(e)&&(e=e.contents),De(e))return e;if(Oe(e)){let m=t.schema[Rt].createNode?.(t.schema,null,t);return m.items.push(e),m}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:i,schema:a,sourceObjects:l}=t,u;if(o&&e&&typeof e=="object"){if(u=l.get(e),u)return u.anchor??(u.anchor=r(e)),new mn(u.anchor);u={anchor:null,node:null},l.set(e,u)}n?.startsWith("!!")&&(n=lb+n.slice(2));let d=cb(e,n,a.tags);if(!d){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let m=new be(e);return u&&(u.node=m),m}d=e instanceof Map?a[Rt]:Symbol.iterator in Object(e)?a[fn]:a[Rt]}i&&(i(d),delete t.onTagObj);let f=d?.createNode?d.createNode(t.schema,e,t):typeof d?.nodeClass?.from=="function"?d.nodeClass.from(t.schema,e,t):new be(e);return n?f.tag=n:d.default||(f.tag=d.tag),u&&(u.node=f),f}function xr(e,n,t){let o=t;for(let r=n.length-1;r>=0;--r){let i=n[r];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let a=[];a[i]=o,o=a}else o=new Map([[i,o]])}return hn(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var xo=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,vo=class extends In{constructor(n,t){super(n),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(n){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return n&&(t.schema=n),t.items=t.items.map(o=>De(o)||Oe(o)?o.clone(n):o),this.range&&(t.range=this.range.slice()),t}addIn(n,t){if(xo(n))this.add(t);else{let[o,...r]=n,i=this.get(o,!0);if(He(i))i.addIn(r,t);else if(i===void 0&&this.schema)this.set(o,xr(this.schema,r,t));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(n){let[t,...o]=n;if(o.length===0)return this.delete(t);let r=this.get(t,!0);if(He(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${t}. Remaining path: ${o}`)}getIn(n,t){let[o,...r]=n,i=this.get(o,!0);return r.length===0?!t&&Te(i)?i.value:i:He(i)?i.getIn(r,t):void 0}hasAllNullValues(n){return this.items.every(t=>{if(!Oe(t))return!1;let o=t.value;return o==null||n&&Te(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(n){let[t,...o]=n;if(o.length===0)return this.has(t);let r=this.get(t,!0);return He(r)?r.hasIn(o):!1}setIn(n,t){let[o,...r]=n;if(r.length===0)this.set(o,t);else{let i=this.get(o,!0);if(He(i))i.setIn(r,t);else if(i===void 0&&this.schema)this.set(o,xr(this.schema,r,t));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var Bu=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function Ct(e,n){return/^\n+$/.test(e)?e.substring(1):n?e.replace(/^(?! *$)/gm,n):e}var tn=(e,n,t)=>e.endsWith(`
`)?Ct(t,n):t.includes(`
`)?`
`+Ct(t,n):(e.endsWith(" ")?"":" ")+t;var Xa="flow",Ki="block",kr="quoted";function Sr(e,n,t="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:i=20,onFold:a,onOverflow:l}={}){if(!r||r<0)return e;r<i&&(i=0);let u=Math.max(1+i,1+r-n.length);if(e.length<=u)return e;let d=[],f={},m=r-n.length;typeof o=="number"&&(o>r-Math.max(2,i)?d.push(0):m=r-o);let p,g,w=!1,h=-1,b=-1,y=-1;t===Ki&&(h=ju(e,h,n.length),h!==-1&&(m=h+u));for(let v;v=e[h+=1];){if(t===kr&&v==="\\"){switch(b=h,e[h+1]){case"x":h+=3;break;case"u":h+=5;break;case"U":h+=9;break;default:h+=1}y=h}if(v===`
`)t===Ki&&(h=ju(e,h,n.length)),m=h+n.length+u,p=void 0;else{if(v===" "&&g&&g!==" "&&g!==`
`&&g!=="	"){let N=e[h+1];N&&N!==" "&&N!==`
`&&N!=="	"&&(p=h)}if(h>=m)if(p)d.push(p),m=p+u,p=void 0;else if(t===kr){for(;g===" "||g==="	";)g=v,v=e[h+=1],w=!0;let N=h>y+1?h-2:b-1;if(f[N])return e;d.push(N),f[N]=!0,m=N+u,p=void 0}else w=!0}g=v}if(w&&l&&l(),d.length===0)return e;a&&a();let C=e.slice(0,d[0]);for(let v=0;v<d.length;++v){let N=d[v],E=d[v+1]||e.length;N===0?C=`
${n}${e.slice(0,E)}`:(t===kr&&f[N]&&(C+=`${e[N]}\\`),C+=`
${n}${e.slice(N+1,E)}`)}return C}function ju(e,n,t){let o=n,r=n+1,i=e[r];for(;i===" "||i==="	";)if(n<r+t)i=e[++n];else{do i=e[++n];while(i&&i!==`
`);o=n,r=n+1,i=e[r]}return o}var Ji=(e,n)=>({indentAtStart:n?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),Gi=e=>/^(%|---|\.\.\.)/m.test(e);function ub(e,n,t){if(!n||n<0)return!1;let o=n-t,r=e.length;if(r<=o)return!1;for(let i=0,a=0;i<r;++i)if(e[i]===`
`){if(i-a>o)return!0;if(a=i+1,r-a<=o)return!1}return!0}function Nr(e,n){let t=JSON.stringify(e);if(n.options.doubleQuotedAsJSON)return t;let{implicitKey:o}=n,r=n.options.doubleQuotedMinMultiLineLength,i=n.indent||(Gi(e)?"  ":""),a="",l=0;for(let u=0,d=t[u];d;d=t[++u])if(d===" "&&t[u+1]==="\\"&&t[u+2]==="n"&&(a+=t.slice(l,u)+"\\ ",u+=1,l=u,d="\\"),d==="\\")switch(t[u+1]){case"u":{a+=t.slice(l,u);let f=t.substr(u+2,4);switch(f){case"0000":a+="\\0";break;case"0007":a+="\\a";break;case"000b":a+="\\v";break;case"001b":a+="\\e";break;case"0085":a+="\\N";break;case"00a0":a+="\\_";break;case"2028":a+="\\L";break;case"2029":a+="\\P";break;default:f.substr(0,2)==="00"?a+="\\x"+f.substr(2):a+=t.substr(u,6)}u+=5,l=u+1}break;case"n":if(o||t[u+2]==='"'||t.length<r)u+=1;else{for(a+=t.slice(l,u)+`

`;t[u+2]==="\\"&&t[u+3]==="n"&&t[u+4]!=='"';)a+=`
`,u+=2;a+=i,t[u+2]===" "&&(a+="\\"),u+=1,l=u+1}break;default:u+=1}return a=l?a+t.slice(l):t,o?a:Sr(a,i,kr,Ji(n,!1))}function Qa(e,n){if(n.options.singleQuote===!1||n.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return Nr(e,n);let t=n.indent||(Gi(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${t}`)+"'";return n.implicitKey?o:Sr(o,t,Xa,Ji(n,!1))}function ko(e,n){let{singleQuote:t}=n.options,o;if(t===!1)o=Nr;else{let r=e.includes('"'),i=e.includes("'");r&&!i?o=Qa:i&&!r?o=Nr:o=t?Qa:Nr}return o(e,n)}var Za;try{Za=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{Za=/\n+(?!\n|$)/g}function Yi({comment:e,type:n,value:t},o,r,i){let{blockQuote:a,commentString:l,lineWidth:u}=o.options;if(!a||/\n[\t ]+$/.test(t))return ko(t,o);let d=o.indent||(o.forceBlockIndent||Gi(t)?"  ":""),f=a==="literal"?!0:a==="folded"||n===be.BLOCK_FOLDED?!1:n===be.BLOCK_LITERAL?!0:!ub(t,u,d.length);if(!t)return f?`|
`:`>
`;let m,p;for(p=t.length;p>0;--p){let E=t[p-1];if(E!==`
`&&E!=="	"&&E!==" ")break}let g=t.substring(p),w=g.indexOf(`
`);w===-1?m="-":t===g||w!==g.length-1?(m="+",i&&i()):m="",g&&(t=t.slice(0,-g.length),g[g.length-1]===`
`&&(g=g.slice(0,-1)),g=g.replace(Za,`$&${d}`));let h=!1,b,y=-1;for(b=0;b<t.length;++b){let E=t[b];if(E===" ")h=!0;else if(E===`
`)y=b;else break}let C=t.substring(0,y<b?y+1:b);C&&(t=t.substring(C.length),C=C.replace(/\n+/g,`$&${d}`));let N=(h?d?"2":"1":"")+m;if(e&&(N+=" "+l(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!f){let E=t.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${d}`),O=!1,R=Ji(o,!0);a!=="folded"&&n!==be.BLOCK_FOLDED&&(R.onOverflow=()=>{O=!0});let D=Sr(`${C}${E}${g}`,d,Ki,R);if(!O)return`>${N}
${d}${D}`}return t=t.replace(/\n+/g,`$&${d}`),`|${N}
${d}${C}${t}${g}`}function db(e,n,t,o){let{type:r,value:i}=e,{actualString:a,implicitKey:l,indent:u,indentStep:d,inFlow:f}=n;if(l&&i.includes(`
`)||f&&/[[\]{},]/.test(i))return ko(i,n);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return l||f||!i.includes(`
`)?ko(i,n):Yi(e,n,t,o);if(!l&&!f&&r!==be.PLAIN&&i.includes(`
`))return Yi(e,n,t,o);if(Gi(i)){if(u==="")return n.forceBlockIndent=!0,Yi(e,n,t,o);if(l&&u===d)return ko(i,n)}let m=i.replace(/\n+/g,`$&
${u}`);if(a){let p=h=>h.default&&h.tag!=="tag:yaml.org,2002:str"&&h.test?.test(m),{compat:g,tags:w}=n.doc.schema;if(w.some(p)||g?.some(p))return ko(i,n)}return l?m:Sr(m,u,Xa,Ji(n,!1))}function Yn(e,n,t,o){let{implicitKey:r,inFlow:i}=n,a=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:l}=e;l!==be.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(a.value)&&(l=be.QUOTE_DOUBLE);let u=f=>{switch(f){case be.BLOCK_FOLDED:case be.BLOCK_LITERAL:return r||i?ko(a.value,n):Yi(a,n,t,o);case be.QUOTE_DOUBLE:return Nr(a.value,n);case be.QUOTE_SINGLE:return Qa(a.value,n);case be.PLAIN:return db(a,n,t,o);default:return null}},d=u(l);if(d===null){let{defaultKeyType:f,defaultStringType:m}=n.options,p=r&&f||m;if(d=u(p),d===null)throw new Error(`Unsupported default string type ${p}`)}return d}function Xi(e,n){let t=Object.assign({blockQuote:!0,commentString:Bu,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,n),o;switch(t.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:t.flowCollectionPadding?" ":"",indent:"",indentStep:typeof t.indent=="number"?" ".repeat(t.indent):"  ",inFlow:o,options:t}}function pb(e,n){if(n.tag){let r=e.filter(i=>i.tag===n.tag);if(r.length>0)return r.find(i=>i.format===n.format)??r[0]}let t,o;if(Te(n)){o=n.value;let r=e.filter(i=>i.identify?.(o));if(r.length>1){let i=r.filter(a=>a.test);i.length>0&&(r=i)}t=r.find(i=>i.format===n.format)??r.find(i=>!i.format)}else o=n,t=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!t){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return t}function fb(e,n,{anchors:t,doc:o}){if(!o.directives)return"";let r=[],i=(Te(e)||He(e))&&e.anchor;i&&Ui(i)&&(t.add(i),r.push(`&${i}`));let a=e.tag??(n.default?null:n.tag);return a&&r.push(o.directives.tagString(a)),r.join(" ")}function gn(e,n,t,o){if(Oe(e))return e.toString(n,t,o);if($t(e)){if(n.doc.directives)return e.toString(n);if(n.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");n.resolvedAliases?n.resolvedAliases.add(e):n.resolvedAliases=new Set([e]),e=e.resolve(n.doc)}let r,i=De(e)?e:n.doc.createNode(e,{onTagObj:u=>r=u});r??(r=pb(n.doc.schema.tags,i));let a=fb(i,r,n);a.length>0&&(n.indentAtStart=(n.indentAtStart??0)+a.length+1);let l=typeof r.stringify=="function"?r.stringify(i,n,t,o):Te(i)?Yn(i,n,t,o):i.toString(n,t,o);return a?Te(i)||l[0]==="{"||l[0]==="["?`${a} ${l}`:`${a}
${n.indent}${l}`:l}function Uu({key:e,value:n},t,o,r){let{allNullValues:i,doc:a,indent:l,indentStep:u,options:{commentString:d,indentSeq:f,simpleKeys:m}}=t,p=De(e)&&e.comment||null;if(m){if(p)throw new Error("With simple keys, key nodes cannot have comments");if(He(e)||!De(e)&&typeof e=="object"){let R="With simple keys, collection cannot be used as a key value";throw new Error(R)}}let g=!m&&(!e||p&&n==null&&!t.inFlow||He(e)||(Te(e)?e.type===be.BLOCK_FOLDED||e.type===be.BLOCK_LITERAL:typeof e=="object"));t=Object.assign({},t,{allNullValues:!1,implicitKey:!g&&(m||!i),indent:l+u});let w=!1,h=!1,b=gn(e,t,()=>w=!0,()=>h=!0);if(!g&&!t.inFlow&&b.length>1024){if(m)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");g=!0}if(t.inFlow){if(i||n==null)return w&&o&&o(),b===""?"?":g?`? ${b}`:b}else if(i&&!m||n==null&&g)return b=`? ${b}`,p&&!w?b+=tn(b,t.indent,d(p)):h&&r&&r(),b;w&&(p=null),g?(p&&(b+=tn(b,t.indent,d(p))),b=`? ${b}
${l}:`):(b=`${b}:`,p&&(b+=tn(b,t.indent,d(p))));let y,C,v;De(n)?(y=!!n.spaceBefore,C=n.commentBefore,v=n.comment):(y=!1,C=null,v=null,n&&typeof n=="object"&&(n=a.createNode(n))),t.implicitKey=!1,!g&&!p&&Te(n)&&(t.indentAtStart=b.length+1),h=!1,!f&&u.length>=2&&!t.inFlow&&!g&&Lt(n)&&!n.flow&&!n.tag&&!n.anchor&&(t.indent=t.indent.substring(2));let N=!1,E=gn(n,t,()=>N=!0,()=>h=!0),O=" ";if(p||y||C){if(O=y?`
`:"",C){let R=d(C);O+=`
${Ct(R,t.indent)}`}E===""&&!t.inFlow?O===`
`&&v&&(O=`

`):O+=`
${t.indent}`}else if(!g&&He(n)){let R=E[0],D=E.indexOf(`
`),z=D!==-1,oe=t.inFlow??n.flow??n.items.length===0;if(z||!oe){let K=!1;if(z&&(R==="&"||R==="!")){let te=E.indexOf(" ");R==="&"&&te!==-1&&te<D&&E[te+1]==="!"&&(te=E.indexOf(" ",te+1)),(te===-1||D<te)&&(K=!0)}K||(O=`
${t.indent}`)}}else(E===""||E[0]===`
`)&&(O="");return b+=O+E,t.inFlow?N&&o&&o():v&&!N?b+=tn(b,t.indent,d(v)):h&&r&&r(),b}function Qi(e,n){(e==="debug"||e==="warn")&&console.warn(n)}var Zi="<<",Vt={identify:e=>e===Zi||typeof e=="symbol"&&e.description===Zi,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new be(Symbol(Zi)),{addToJSMap:tl}),stringify:()=>Zi},qu=(e,n)=>(Vt.identify(n)||Te(n)&&(!n.type||n.type===be.PLAIN)&&Vt.identify(n.value))&&e?.doc.schema.tags.some(t=>t.tag===Vt.tag&&t.default);function tl(e,n,t){let o=Wu(e,t);if(Lt(o))for(let r of o.items)el(e,n,r);else if(Array.isArray(o))for(let r of o)el(e,n,r);else el(e,n,o)}function el(e,n,t){let o=Wu(e,t);if(!Ht(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[i,a]of r)n instanceof Map?n.has(i)||n.set(i,a):n instanceof Set?n.add(i):Object.prototype.hasOwnProperty.call(n,i)||Object.defineProperty(n,i,{value:a,writable:!0,enumerable:!0,configurable:!0});return n}function Wu(e,n){return e&&$t(n)?n.resolve(e.doc,e):n}function es(e,n,{key:t,value:o}){if(De(t)&&t.addToJSMap)t.addToJSMap(e,n,o);else if(qu(e,t))tl(e,n,o);else{let r=et(t,"",e);if(n instanceof Map)n.set(r,et(o,r,e));else if(n instanceof Set)n.add(r);else{let i=mb(t,r,e),a=et(o,i,e);i in n?Object.defineProperty(n,i,{value:a,writable:!0,enumerable:!0,configurable:!0}):n[i]=a}}return n}function mb(e,n,t){if(n===null)return"";if(typeof n!="object")return String(n);if(De(e)&&t?.doc){let o=Xi(t.doc,{});o.anchors=new Set;for(let i of t.anchors.keys())o.anchors.add(i.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!t.mapKeyWarned){let i=JSON.stringify(r);i.length>40&&(i=i.substring(0,36)+'..."'),Qi(t.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),t.mapKeyWarned=!0}return r}return JSON.stringify(n)}function So(e,n,t){let o=hn(e,void 0,t),r=hn(n,void 0,t);return new Ke(o,r)}var Ke=class e{constructor(n,t=null){Object.defineProperty(this,at,{value:Ya}),this.key=n,this.value=t}clone(n){let{key:t,value:o}=this;return De(t)&&(t=t.clone(n)),De(o)&&(o=o.clone(n)),new e(t,o)}toJSON(n,t){let o=t?.mapAsMap?new Map:{};return es(t,o,this)}toString(n,t,o){return n?.doc?Uu(this,n,t,o):JSON.stringify(this)}};function ns(e,n,t){return(n.inFlow??e.flow?gb:hb)(e,n,t)}function hb({comment:e,items:n},t,{blockItemPrefix:o,flowChars:r,itemIndent:i,onChompKeep:a,onComment:l}){let{indent:u,options:{commentString:d}}=t,f=Object.assign({},t,{indent:i,type:null}),m=!1,p=[];for(let w=0;w<n.length;++w){let h=n[w],b=null;if(De(h))!m&&h.spaceBefore&&p.push(""),ts(t,p,h.commentBefore,m),h.comment&&(b=h.comment);else if(Oe(h)){let C=De(h.key)?h.key:null;C&&(!m&&C.spaceBefore&&p.push(""),ts(t,p,C.commentBefore,m))}m=!1;let y=gn(h,f,()=>b=null,()=>m=!0);b&&(y+=tn(y,i,d(b))),m&&b&&(m=!1),p.push(o+y)}let g;if(p.length===0)g=r.start+r.end;else{g=p[0];for(let w=1;w<p.length;++w){let h=p[w];g+=h?`
${u}${h}`:`
`}}return e?(g+=`
`+Ct(d(e),u),l&&l()):m&&a&&a(),g}function gb({items:e},n,{flowChars:t,itemIndent:o}){let{indent:r,indentStep:i,flowCollectionPadding:a,options:{commentString:l}}=n;o+=i;let u=Object.assign({},n,{indent:o,inFlow:!0,type:null}),d=!1,f=0,m=[];for(let w=0;w<e.length;++w){let h=e[w],b=null;if(De(h))h.spaceBefore&&m.push(""),ts(n,m,h.commentBefore,!1),h.comment&&(b=h.comment);else if(Oe(h)){let C=De(h.key)?h.key:null;C&&(C.spaceBefore&&m.push(""),ts(n,m,C.commentBefore,!1),C.comment&&(d=!0));let v=De(h.value)?h.value:null;v?(v.comment&&(b=v.comment),v.commentBefore&&(d=!0)):h.value==null&&C?.comment&&(b=C.comment)}b&&(d=!0);let y=gn(h,u,()=>b=null);d||(d=m.length>f||y.includes(`
`)),w<e.length-1?y+=",":n.options.trailingComma&&(n.options.lineWidth>0&&(d||(d=m.reduce((C,v)=>C+v.length+2,2)+(y.length+2)>n.options.lineWidth)),d&&(y+=",")),b&&(y+=tn(y,o,l(b))),m.push(y),f=m.length}let{start:p,end:g}=t;if(m.length===0)return p+g;if(!d){let w=m.reduce((h,b)=>h+b.length+2,2);d=n.options.lineWidth>0&&w>n.options.lineWidth}if(d){let w=p;for(let h of m)w+=h?`
${i}${r}${h}`:`
`;return`${w}
${r}${g}`}else return`${p}${a}${m.join(" ")}${a}${g}`}function ts({indent:e,options:{commentString:n}},t,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let i=Ct(n(o),e);t.push(i.trimStart())}}function On(e,n){let t=Te(n)?n.value:n;for(let o of e)if(Oe(o)&&(o.key===n||o.key===t||Te(o.key)&&o.key.value===t))return o}var Je=class extends vo{static get tagName(){return"tag:yaml.org,2002:map"}constructor(n){super(Rt,n),this.items=[]}static from(n,t,o){let{keepUndefined:r,replacer:i}=o,a=new this(n),l=(u,d)=>{if(typeof i=="function")d=i.call(t,u,d);else if(Array.isArray(i)&&!i.includes(u))return;(d!==void 0||r)&&a.items.push(So(u,d,o))};if(t instanceof Map)for(let[u,d]of t)l(u,d);else if(t&&typeof t=="object")for(let u of Object.keys(t))l(u,t[u]);return typeof n.sortMapEntries=="function"&&a.items.sort(n.sortMapEntries),a}add(n,t){let o;Oe(n)?o=n:!n||typeof n!="object"||!("key"in n)?o=new Ke(n,n?.value):o=new Ke(n.key,n.value);let r=On(this.items,o.key),i=this.schema?.sortMapEntries;if(r){if(!t)throw new Error(`Key ${o.key} already set`);Te(r.value)&&Wi(o.value)?r.value.value=o.value:r.value=o.value}else if(i){let a=this.items.findIndex(l=>i(o,l)<0);a===-1?this.items.push(o):this.items.splice(a,0,o)}else this.items.push(o)}delete(n){let t=On(this.items,n);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(n,t){let r=On(this.items,n)?.value;return(!t&&Te(r)?r.value:r)??void 0}has(n){return!!On(this.items,n)}set(n,t){this.add(new Ke(n,t),!0)}toJSON(n,t,o){let r=o?new o:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(r);for(let i of this.items)es(t,r,i);return r}toString(n,t,o){if(!n)return JSON.stringify(this);for(let r of this.items)if(!Oe(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!n.allNullValues&&this.hasAllNullValues(!1)&&(n=Object.assign({},n,{allNullValues:!0})),ns(this,n,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:n.indent||"",onChompKeep:o,onComment:t})}};var Ft={collection:"map",default:!0,nodeClass:Je,tag:"tag:yaml.org,2002:map",resolve(e,n){return Ht(e)||n("Expected a mapping for this tag"),e},createNode:(e,n,t)=>Je.from(e,n,t)};var rt=class extends vo{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(n){super(fn,n),this.items=[]}add(n){this.items.push(n)}delete(n){let t=os(n);return typeof t!="number"?!1:this.items.splice(t,1).length>0}get(n,t){let o=os(n);if(typeof o!="number")return;let r=this.items[o];return!t&&Te(r)?r.value:r}has(n){let t=os(n);return typeof t=="number"&&t<this.items.length}set(n,t){let o=os(n);if(typeof o!="number")throw new Error(`Expected a valid index, not ${n}.`);let r=this.items[o];Te(r)&&Wi(t)?r.value=t:this.items[o]=t}toJSON(n,t){let o=[];t?.onCreate&&t.onCreate(o);let r=0;for(let i of this.items)o.push(et(i,String(r++),t));return o}toString(n,t,o){return n?ns(this,n,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(n.indent||"")+"  ",onChompKeep:o,onComment:t}):JSON.stringify(this)}static from(n,t,o){let{replacer:r}=o,i=new this(n);if(t&&Symbol.iterator in Object(t)){let a=0;for(let l of t){if(typeof r=="function"){let u=t instanceof Set?l:String(a++);l=r.call(t,u,l)}i.items.push(hn(l,void 0,o))}}return i}};function os(e){let n=Te(e)?e.value:e;return n&&typeof n=="string"&&(n=Number(n)),typeof n=="number"&&Number.isInteger(n)&&n>=0?n:null}var zt={collection:"seq",default:!0,nodeClass:rt,tag:"tag:yaml.org,2002:seq",resolve(e,n){return Lt(e)||n("Expected a sequence for this tag"),e},createNode:(e,n,t)=>rt.from(e,n,t)};var An={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,n,t,o){return n=Object.assign({actualString:!0},n),Yn(e,n,t,o)}};var Jn={identify:e=>e==null,createNode:()=>new be(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new be(null),stringify:({source:e},n)=>typeof e=="string"&&Jn.test.test(e)?e:n.options.nullStr};var _r={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new be(e[0]==="t"||e[0]==="T"),stringify({source:e,value:n},t){if(e&&_r.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(n===o)return e}return n?t.options.trueStr:t.options.falseStr}};function it({format:e,minFractionDigits:n,tag:t,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let i=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&n&&(!t||t==="tag:yaml.org,2002:float")&&/^-?\d/.test(i)&&!i.includes("e")){let a=i.indexOf(".");a<0&&(a=i.length,i+=".");let l=n-(i.length-a-1);for(;l-- >0;)i+="0"}return i}var rs={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:it},is={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():it(e)}},ss={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let n=new be(parseFloat(e)),t=e.indexOf(".");return t!==-1&&e[e.length-1]==="0"&&(n.minFractionDigits=e.length-t-1),n},stringify:it};var as=e=>typeof e=="bigint"||Number.isInteger(e),nl=(e,n,t,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(n),t);function Ku(e,n,t){let{value:o}=e;return as(o)&&o>=0?t+o.toString(n):it(e)}var ls={identify:e=>as(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,n,t)=>nl(e,2,8,t),stringify:e=>Ku(e,8,"0o")},cs={identify:as,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,n,t)=>nl(e,0,10,t),stringify:it},us={identify:e=>as(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,n,t)=>nl(e,2,16,t),stringify:e=>Ku(e,16,"0x")};var Yu=[Ft,zt,An,Jn,_r,ls,cs,us,rs,is,ss];function Ju(e){return typeof e=="bigint"||Number.isInteger(e)}var ds=({value:e})=>JSON.stringify(e),bb=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:ds},{identify:e=>e==null,createNode:()=>new be(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:ds},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:ds},{identify:Ju,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,n,{intAsBigInt:t})=>t?BigInt(e):parseInt(e,10),stringify:({value:e})=>Ju(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:ds}],wb={default:!0,tag:"",test:/^/,resolve(e,n){return n(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},Gu=[Ft,zt].concat(bb,wb);var Er={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,n){if(typeof atob=="function"){let t=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(t.length);for(let r=0;r<t.length;++r)o[r]=t.charCodeAt(r);return o}else return n("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:n,value:t},o,r,i){if(!t)return"";let a=t,l;if(typeof btoa=="function"){let u="";for(let d=0;d<a.length;++d)u+=String.fromCharCode(a[d]);l=btoa(u)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(n??(n=be.BLOCK_LITERAL),n!==be.QUOTE_DOUBLE){let u=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),d=Math.ceil(l.length/u),f=new Array(d);for(let m=0,p=0;m<d;++m,p+=u)f[m]=l.substr(p,u);l=f.join(n===be.BLOCK_LITERAL?`
`:" ")}return Yn({comment:e,type:n,value:l},o,r,i)}};function ol(e,n){if(Lt(e))for(let t=0;t<e.items.length;++t){let o=e.items[t];if(!Oe(o)){if(Ht(o)){o.items.length>1&&n("Each pair must have its own sequence indicator");let r=o.items[0]||new Ke(new be(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let i=r.value??r.key;i.comment=i.comment?`${o.comment}
${i.comment}`:o.comment}o=r}e.items[t]=Oe(o)?o:new Ke(o)}}else n("Expected a sequence for this tag");return e}function rl(e,n,t){let{replacer:o}=t,r=new rt(e);r.tag="tag:yaml.org,2002:pairs";let i=0;if(n&&Symbol.iterator in Object(n))for(let a of n){typeof o=="function"&&(a=o.call(n,String(i++),a));let l,u;if(Array.isArray(a))if(a.length===2)l=a[0],u=a[1];else throw new TypeError(`Expected [key, value] tuple: ${a}`);else if(a&&a instanceof Object){let d=Object.keys(a);if(d.length===1)l=d[0],u=a[l];else throw new TypeError(`Expected tuple with one key, not ${d.length} keys`)}else l=a;r.items.push(So(l,u,t))}return r}var Cr={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:ol,createNode:rl};var No=class e extends rt{constructor(){super(),this.add=Je.prototype.add.bind(this),this.delete=Je.prototype.delete.bind(this),this.get=Je.prototype.get.bind(this),this.has=Je.prototype.has.bind(this),this.set=Je.prototype.set.bind(this),this.tag=e.tag}toJSON(n,t){if(!t)return super.toJSON(n);let o=new Map;t?.onCreate&&t.onCreate(o);for(let r of this.items){let i,a;if(Oe(r)?(i=et(r.key,"",t),a=et(r.value,i,t)):i=et(r,"",t),o.has(i))throw new Error("Ordered maps must not include duplicate keys");o.set(i,a)}return o}static from(n,t,o){let r=rl(n,t,o),i=new this;return i.items=r.items,i}};No.tag="tag:yaml.org,2002:omap";var Tr={collection:"seq",identify:e=>e instanceof Map,nodeClass:No,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,n){let t=ol(e,n),o=[];for(let{key:r}of t.items)Te(r)&&(o.includes(r.value)?n(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new No,t)},createNode:(e,n,t)=>No.from(e,n,t)};function Xu({value:e,source:n},t){return n&&(e?il:sl).test.test(n)?n:e?t.options.trueStr:t.options.falseStr}var il={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new be(!0),stringify:Xu},sl={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new be(!1),stringify:Xu};var Qu={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:it},Zu={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():it(e)}},ed={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let n=new be(parseFloat(e.replace(/_/g,""))),t=e.indexOf(".");if(t!==-1){let o=e.substring(t+1).replace(/_/g,"");o[o.length-1]==="0"&&(n.minFractionDigits=o.length)}return n},stringify:it};var Ir=e=>typeof e=="bigint"||Number.isInteger(e);function ps(e,n,t,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(n+=1),e=e.substring(n).replace(/_/g,""),o){switch(t){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let a=BigInt(e);return r==="-"?BigInt(-1)*a:a}let i=parseInt(e,t);return r==="-"?-1*i:i}function al(e,n,t){let{value:o}=e;if(Ir(o)){let r=o.toString(n);return o<0?"-"+t+r.substr(1):t+r}return it(e)}var td={identify:Ir,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,n,t)=>ps(e,2,2,t),stringify:e=>al(e,2,"0b")},nd={identify:Ir,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,n,t)=>ps(e,1,8,t),stringify:e=>al(e,8,"0")},od={identify:Ir,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,n,t)=>ps(e,0,10,t),stringify:it},rd={identify:Ir,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,n,t)=>ps(e,2,16,t),stringify:e=>al(e,16,"0x")};var _o=class e extends Je{constructor(n){super(n),this.tag=e.tag}add(n){let t;Oe(n)?t=n:n&&typeof n=="object"&&"key"in n&&"value"in n&&n.value===null?t=new Ke(n.key,null):t=new Ke(n,null),On(this.items,t.key)||this.items.push(t)}get(n,t){let o=On(this.items,n);return!t&&Oe(o)?Te(o.key)?o.key.value:o.key:o}set(n,t){if(typeof t!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let o=On(this.items,n);o&&!t?this.items.splice(this.items.indexOf(o),1):!o&&t&&this.items.push(new Ke(n))}toJSON(n,t){return super.toJSON(n,t,Set)}toString(n,t,o){if(!n)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},n,{allNullValues:!0}),t,o);throw new Error("Set items must all have null values")}static from(n,t,o){let{replacer:r}=o,i=new this(n);if(t&&Symbol.iterator in Object(t))for(let a of t)typeof r=="function"&&(a=r.call(t,a,a)),i.items.push(So(a,null,o));return i}};_o.tag="tag:yaml.org,2002:set";var Or={collection:"map",identify:e=>e instanceof Set,nodeClass:_o,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,n,t)=>_o.from(e,n,t),resolve(e,n){if(Ht(e)){if(e.hasAllNullValues(!0))return Object.assign(new _o,e);n("Set items must all have null values")}else n("Expected a mapping for this tag");return e}};function ll(e,n){let t=e[0],o=t==="-"||t==="+"?e.substring(1):e,r=a=>n?BigInt(a):Number(a),i=o.replace(/_/g,"").split(":").reduce((a,l)=>a*r(60)+r(l),r(0));return t==="-"?r(-1)*i:i}function id(e){let{value:n}=e,t=a=>a;if(typeof n=="bigint")t=a=>BigInt(a);else if(isNaN(n)||!isFinite(n))return it(e);let o="";n<0&&(o="-",n*=t(-1));let r=t(60),i=[n%r];return n<60?i.unshift(0):(n=(n-i[0])/r,i.unshift(n%r),n>=60&&(n=(n-i[0])/r,i.unshift(n))),o+i.map(a=>String(a).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var fs={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,n,{intAsBigInt:t})=>ll(e,t),stringify:id},ms={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>ll(e,!1),stringify:id},Eo={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let n=e.match(Eo.test);if(!n)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,t,o,r,i,a,l]=n.map(Number),u=n[7]?Number((n[7]+"00").substr(1,3)):0,d=Date.UTC(t,o-1,r,i||0,a||0,l||0,u),f=n[8];if(f&&f!=="Z"){let m=ll(f,!1);Math.abs(m)<30&&(m*=60),d-=6e4*m}return new Date(d)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var cl=[Ft,zt,An,Jn,il,sl,td,nd,od,rd,Qu,Zu,ed,Er,Vt,Tr,Cr,Or,fs,ms,Eo];var sd=new Map([["core",Yu],["failsafe",[Ft,zt,An]],["json",Gu],["yaml11",cl],["yaml-1.1",cl]]),ad={binary:Er,bool:_r,float:ss,floatExp:is,floatNaN:rs,floatTime:ms,int:cs,intHex:us,intOct:ls,intTime:fs,map:Ft,merge:Vt,null:Jn,omap:Tr,pairs:Cr,seq:zt,set:Or,timestamp:Eo},ld={"tag:yaml.org,2002:binary":Er,"tag:yaml.org,2002:merge":Vt,"tag:yaml.org,2002:omap":Tr,"tag:yaml.org,2002:pairs":Cr,"tag:yaml.org,2002:set":Or,"tag:yaml.org,2002:timestamp":Eo};function hs(e,n,t){let o=sd.get(n);if(o&&!e)return t&&!o.includes(Vt)?o.concat(Vt):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let i=Array.from(sd.keys()).filter(a=>a!=="yaml11").map(a=>JSON.stringify(a)).join(", ");throw new Error(`Unknown schema "${n}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)r=r.concat(i);else typeof e=="function"&&(r=e(r.slice()));return t&&(r=r.concat(Vt)),r.reduce((i,a)=>{let l=typeof a=="string"?ad[a]:a;if(!l){let u=JSON.stringify(a),d=Object.keys(ad).map(f=>JSON.stringify(f)).join(", ");throw new Error(`Unknown custom tag ${u}; use one of ${d}`)}return i.includes(l)||i.push(l),i},[])}var yb=(e,n)=>e.key<n.key?-1:e.key>n.key?1:0,Ar=class e{constructor({compat:n,customTags:t,merge:o,resolveKnownTags:r,schema:i,sortMapEntries:a,toStringDefaults:l}){this.compat=Array.isArray(n)?hs(n,"compat"):n?hs(null,n):null,this.name=typeof i=="string"&&i||"core",this.knownTags=r?ld:{},this.tags=hs(t,this.name,o),this.toStringOptions=l??null,Object.defineProperty(this,Rt,{value:Ft}),Object.defineProperty(this,xt,{value:An}),Object.defineProperty(this,fn,{value:zt}),this.sortMapEntries=typeof a=="function"?a:a===!0?yb:null}clone(){let n=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return n.tags=this.tags.slice(),n}};function cd(e,n){let t=[],o=n.directives===!0;if(n.directives!==!1&&e.directives){let u=e.directives.toString(e);u?(t.push(u),o=!0):e.directives.docStart&&(o=!0)}o&&t.push("---");let r=Xi(e,n),{commentString:i}=r.options;if(e.commentBefore){t.length!==1&&t.unshift("");let u=i(e.commentBefore);t.unshift(Ct(u,""))}let a=!1,l=null;if(e.contents){if(De(e.contents)){if(e.contents.spaceBefore&&o&&t.push(""),e.contents.commentBefore){let f=i(e.contents.commentBefore);t.push(Ct(f,""))}r.forceBlockIndent=!!e.comment,l=e.contents.comment}let u=l?void 0:()=>a=!0,d=gn(e.contents,r,()=>l=null,u);l&&(d+=tn(d,"",i(l))),(d[0]==="|"||d[0]===">")&&t[t.length-1]==="---"?t[t.length-1]=`--- ${d}`:t.push(d)}else t.push(gn(e.contents,r));if(e.directives?.docEnd)if(e.comment){let u=i(e.comment);u.includes(`
`)?(t.push("..."),t.push(Ct(u,""))):t.push(`... ${u}`)}else t.push("...");else{let u=e.comment;u&&a&&(u=u.replace(/^\n+/,"")),u&&((!a||l)&&t[t.length-1]!==""&&t.push(""),t.push(Ct(i(u),"")))}return t.join(`
`)+`
`}var Mn=class e{constructor(n,t,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,at,{value:zi});let r=null;typeof t=="function"||Array.isArray(t)?r=t:o===void 0&&t&&(o=t,t=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=i;let{version:a}=i;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(a=this.directives.yaml.version)):this.directives=new en({version:a}),this.setSchema(a,o),this.contents=n===void 0?null:this.createNode(n,r,o)}clone(){let n=Object.create(e.prototype,{[at]:{value:zi}});return n.commentBefore=this.commentBefore,n.comment=this.comment,n.errors=this.errors.slice(),n.warnings=this.warnings.slice(),n.options=Object.assign({},this.options),this.directives&&(n.directives=this.directives.clone()),n.schema=this.schema.clone(),n.contents=De(this.contents)?this.contents.clone(n.schema):this.contents,this.range&&(n.range=this.range.slice()),n}add(n){Co(this.contents)&&this.contents.add(n)}addIn(n,t){Co(this.contents)&&this.contents.addIn(n,t)}createAlias(n,t){if(!n.anchor){let o=Ja(this);n.anchor=!t||o.has(t)?Ga(t||"a",o):t}return new mn(n.anchor)}createNode(n,t,o){let r;if(typeof t=="function")n=t.call({"":n},"",n),r=t;else if(Array.isArray(t)){let b=C=>typeof C=="number"||C instanceof String||C instanceof Number,y=t.filter(b).map(String);y.length>0&&(t=t.concat(y)),r=t}else o===void 0&&t&&(o=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:a,flow:l,keepUndefined:u,onTagObj:d,tag:f}=o??{},{onAnchor:m,setAnchors:p,sourceObjects:g}=zu(this,a||"a"),w={aliasDuplicateObjects:i??!0,keepUndefined:u??!1,onAnchor:m,onTagObj:d,replacer:r,schema:this.schema,sourceObjects:g},h=hn(n,f,w);return l&&He(h)&&(h.flow=!0),p(),h}createPair(n,t,o={}){let r=this.createNode(n,null,o),i=this.createNode(t,null,o);return new Ke(r,i)}delete(n){return Co(this.contents)?this.contents.delete(n):!1}deleteIn(n){return xo(n)?this.contents==null?!1:(this.contents=null,!0):Co(this.contents)?this.contents.deleteIn(n):!1}get(n,t){return He(this.contents)?this.contents.get(n,t):void 0}getIn(n,t){return xo(n)?!t&&Te(this.contents)?this.contents.value:this.contents:He(this.contents)?this.contents.getIn(n,t):void 0}has(n){return He(this.contents)?this.contents.has(n):!1}hasIn(n){return xo(n)?this.contents!==void 0:He(this.contents)?this.contents.hasIn(n):!1}set(n,t){this.contents==null?this.contents=xr(this.schema,[n],t):Co(this.contents)&&this.contents.set(n,t)}setIn(n,t){xo(n)?this.contents=t:this.contents==null?this.contents=xr(this.schema,Array.from(n),t):Co(this.contents)&&this.contents.setIn(n,t)}setSchema(n,t={}){typeof n=="number"&&(n=String(n));let o;switch(n){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new en({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=n:this.directives=new en({version:n}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(n);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(o)this.schema=new Ar(Object.assign(o,t));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:n,jsonArg:t,mapAsMap:o,maxAliasCount:r,onAnchor:i,reviver:a}={}){let l={anchors:new Map,doc:this,keep:!n,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},u=et(this.contents,t??"",l);if(typeof i=="function")for(let{count:d,res:f}of l.anchors.values())i(f,d);return typeof a=="function"?Tn(a,{"":u},"",u):u}toJSON(n,t){return this.toJS({json:!0,jsonArg:n,mapAsMap:!1,onAnchor:t})}toString(n={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in n&&(!Number.isInteger(n.indent)||Number(n.indent)<=0)){let t=JSON.stringify(n.indent);throw new Error(`"indent" option must be a positive integer, not ${t}`)}return cd(this,n)}};function Co(e){if(He(e))return!0;throw new Error("Expected a YAML collection as document contents")}var Mr=class extends Error{constructor(n,t,o,r){super(),this.name=n,this.code=o,this.message=r,this.pos=t}},Bt=class extends Mr{constructor(n,t,o){super("YAMLParseError",n,t,o)}},Dr=class extends Mr{constructor(n,t,o){super("YAMLWarning",n,t,o)}},ul=(e,n)=>t=>{if(t.pos[0]===-1)return;t.linePos=t.pos.map(l=>n.linePos(l));let{line:o,col:r}=t.linePos[0];t.message+=` at line ${o}, column ${r}`;let i=r-1,a=e.substring(n.lineStarts[o-1],n.lineStarts[o]).replace(/[\n\r]+$/,"");if(i>=60&&a.length>80){let l=Math.min(i-39,a.length-79);a="\u2026"+a.substring(l),i-=l-1}if(a.length>80&&(a=a.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(a.substring(0,i))){let l=e.substring(n.lineStarts[o-2],n.lineStarts[o-1]);l.length>80&&(l=l.substring(0,79)+`\u2026
`),a=l+a}if(/[^ ]/.test(a)){let l=1,u=t.linePos[1];u?.line===o&&u.col>r&&(l=Math.max(1,Math.min(u.col-r,80-i)));let d=" ".repeat(i)+"^".repeat(l);t.message+=`:

${a}
${d}
`}};function nn(e,{flow:n,indicator:t,next:o,offset:r,onError:i,parentIndent:a,startOnNewline:l}){let u=!1,d=l,f=l,m="",p="",g=!1,w=!1,h=null,b=null,y=null,C=null,v=null,N=null,E=null;for(let D of e)switch(w&&(D.type!=="space"&&D.type!=="newline"&&D.type!=="comma"&&i(D.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),w=!1),h&&(d&&D.type!=="comment"&&D.type!=="newline"&&i(h,"TAB_AS_INDENT","Tabs are not allowed as indentation"),h=null),D.type){case"space":!n&&(t!=="doc-start"||o?.type!=="flow-collection")&&D.source.includes("	")&&(h=D),f=!0;break;case"comment":{f||i(D,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let z=D.source.substring(1)||" ";m?m+=p+z:m=z,p="",d=!1;break}case"newline":d?m?m+=D.source:(!N||t!=="seq-item-ind")&&(u=!0):p+=D.source,d=!0,g=!0,(b||y)&&(C=D),f=!0;break;case"anchor":b&&i(D,"MULTIPLE_ANCHORS","A node can have at most one anchor"),D.source.endsWith(":")&&i(D.offset+D.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),b=D,E??(E=D.offset),d=!1,f=!1,w=!0;break;case"tag":{y&&i(D,"MULTIPLE_TAGS","A node can have at most one tag"),y=D,E??(E=D.offset),d=!1,f=!1,w=!0;break}case t:(b||y)&&i(D,"BAD_PROP_ORDER",`Anchors and tags must be after the ${D.source} indicator`),N&&i(D,"UNEXPECTED_TOKEN",`Unexpected ${D.source} in ${n??"collection"}`),N=D,d=t==="seq-item-ind"||t==="explicit-key-ind",f=!1;break;case"comma":if(n){v&&i(D,"UNEXPECTED_TOKEN",`Unexpected , in ${n}`),v=D,d=!1,f=!1;break}default:i(D,"UNEXPECTED_TOKEN",`Unexpected ${D.type} token`),d=!1,f=!1}let O=e[e.length-1],R=O?O.offset+O.source.length:r;return w&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&i(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),h&&(d&&h.indent<=a||o?.type==="block-map"||o?.type==="block-seq")&&i(h,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:v,found:N,spaceBefore:u,comment:m,hasNewline:g,anchor:b,tag:y,newlineAfterProp:C,end:R,start:E??R}}function Dn(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let n of e.end)if(n.type==="newline")return!0}return!1;case"flow-collection":for(let n of e.items){for(let t of n.start)if(t.type==="newline")return!0;if(n.sep){for(let t of n.sep)if(t.type==="newline")return!0}if(Dn(n.key)||Dn(n.value))return!0}return!1;default:return!0}}function Pr(e,n,t){if(n?.type==="flow-collection"){let o=n.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&Dn(n)&&t(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function gs(e,n,t){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(i,a)=>i===a||Te(i)&&Te(a)&&i.value===a.value;return n.some(i=>r(i.key,t))}var ud="All mapping items must start at the same column";function dd({composeNode:e,composeEmptyNode:n},t,o,r,i){let a=i?.nodeClass??Je,l=new a(t.schema);t.atRoot&&(t.atRoot=!1);let u=o.offset,d=null;for(let f of o.items){let{start:m,key:p,sep:g,value:w}=f,h=nn(m,{indicator:"explicit-key-ind",next:p??g?.[0],offset:u,onError:r,parentIndent:o.indent,startOnNewline:!0}),b=!h.found;if(b){if(p&&(p.type==="block-seq"?r(u,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in p&&p.indent!==o.indent&&r(u,"BAD_INDENT",ud)),!h.anchor&&!h.tag&&!g){d=h.end,h.comment&&(l.comment?l.comment+=`
`+h.comment:l.comment=h.comment);continue}(h.newlineAfterProp||Dn(p))&&r(p??m[m.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else h.found?.indent!==o.indent&&r(u,"BAD_INDENT",ud);t.atKey=!0;let y=h.end,C=p?e(t,p,h,r):n(t,y,m,null,h,r);t.schema.compat&&Pr(o.indent,p,r),t.atKey=!1,gs(t,l.items,C)&&r(y,"DUPLICATE_KEY","Map keys must be unique");let v=nn(g??[],{indicator:"map-value-ind",next:w,offset:C.range[2],onError:r,parentIndent:o.indent,startOnNewline:!p||p.type==="block-scalar"});if(u=v.end,v.found){b&&(w?.type==="block-map"&&!v.hasNewline&&r(u,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),t.options.strict&&h.start<v.found.offset-1024&&r(C.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let N=w?e(t,w,v,r):n(t,u,g,null,v,r);t.schema.compat&&Pr(o.indent,w,r),u=N.range[2];let E=new Ke(C,N);t.options.keepSourceTokens&&(E.srcToken=f),l.items.push(E)}else{b&&r(C.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),v.comment&&(C.comment?C.comment+=`
`+v.comment:C.comment=v.comment);let N=new Ke(C);t.options.keepSourceTokens&&(N.srcToken=f),l.items.push(N)}}return d&&d<u&&r(d,"IMPOSSIBLE","Map comment with trailing content"),l.range=[o.offset,u,d??u],l}function pd({composeNode:e,composeEmptyNode:n},t,o,r,i){let a=i?.nodeClass??rt,l=new a(t.schema);t.atRoot&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let u=o.offset,d=null;for(let{start:f,value:m}of o.items){let p=nn(f,{indicator:"seq-item-ind",next:m,offset:u,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!p.found)if(p.anchor||p.tag||m)m?.type==="block-seq"?r(p.end,"BAD_INDENT","All sequence items must start at the same column"):r(u,"MISSING_CHAR","Sequence item without - indicator");else{d=p.end,p.comment&&(l.comment=p.comment);continue}let g=m?e(t,m,p,r):n(t,p.end,f,null,p,r);t.schema.compat&&Pr(o.indent,m,r),u=g.range[2],l.items.push(g)}return l.range=[o.offset,u,d??u],l}function on(e,n,t,o){let r="";if(e){let i=!1,a="";for(let l of e){let{source:u,type:d}=l;switch(d){case"space":i=!0;break;case"comment":{t&&!i&&o(l,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let f=u.substring(1)||" ";r?r+=a+f:r=f,a="";break}case"newline":r&&(a+=u),i=!0;break;default:o(l,"UNEXPECTED_TOKEN",`Unexpected ${d} at node end`)}n+=u.length}}return{comment:r,offset:n}}var dl="Block collections are not allowed within flow collections",pl=e=>e&&(e.type==="block-map"||e.type==="block-seq");function fd({composeNode:e,composeEmptyNode:n},t,o,r,i){let a=o.start.source==="{",l=a?"flow map":"flow sequence",u=i?.nodeClass??(a?Je:rt),d=new u(t.schema);d.flow=!0;let f=t.atRoot;f&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let m=o.offset+o.start.source.length;for(let b=0;b<o.items.length;++b){let y=o.items[b],{start:C,key:v,sep:N,value:E}=y,O=nn(C,{flow:l,indicator:"explicit-key-ind",next:v??N?.[0],offset:m,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!O.found){if(!O.anchor&&!O.tag&&!N&&!E){b===0&&O.comma?r(O.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${l}`):b<o.items.length-1&&r(O.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${l}`),O.comment&&(d.comment?d.comment+=`
`+O.comment:d.comment=O.comment),m=O.end;continue}!a&&t.options.strict&&Dn(v)&&r(v,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(b===0)O.comma&&r(O.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${l}`);else if(O.comma||r(O.start,"MISSING_CHAR",`Missing , between ${l} items`),O.comment){let R="";e:for(let D of C)switch(D.type){case"comma":case"space":break;case"comment":R=D.source.substring(1);break e;default:break e}if(R){let D=d.items[d.items.length-1];Oe(D)&&(D=D.value??D.key),D.comment?D.comment+=`
`+R:D.comment=R,O.comment=O.comment.substring(R.length+1)}}if(!a&&!N&&!O.found){let R=E?e(t,E,O,r):n(t,O.end,N,null,O,r);d.items.push(R),m=R.range[2],pl(E)&&r(R.range,"BLOCK_IN_FLOW",dl)}else{t.atKey=!0;let R=O.end,D=v?e(t,v,O,r):n(t,R,C,null,O,r);pl(v)&&r(D.range,"BLOCK_IN_FLOW",dl),t.atKey=!1;let z=nn(N??[],{flow:l,indicator:"map-value-ind",next:E,offset:D.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(z.found){if(!a&&!O.found&&t.options.strict){if(N)for(let te of N){if(te===z.found)break;if(te.type==="newline"){r(te,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}O.start<z.found.offset-1024&&r(z.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else E&&("source"in E&&E.source?.[0]===":"?r(E,"MISSING_CHAR",`Missing space after : in ${l}`):r(z.start,"MISSING_CHAR",`Missing , or : between ${l} items`));let oe=E?e(t,E,z,r):z.found?n(t,z.end,N,null,z,r):null;oe?pl(E)&&r(oe.range,"BLOCK_IN_FLOW",dl):z.comment&&(D.comment?D.comment+=`
`+z.comment:D.comment=z.comment);let K=new Ke(D,oe);if(t.options.keepSourceTokens&&(K.srcToken=y),a){let te=d;gs(t,te.items,D)&&r(R,"DUPLICATE_KEY","Map keys must be unique"),te.items.push(K)}else{let te=new Je(t.schema);te.flow=!0,te.items.push(K);let Q=(oe??D).range;te.range=[D.range[0],Q[1],Q[2]],d.items.push(te)}m=oe?oe.range[2]:z.end}}let p=a?"}":"]",[g,...w]=o.end,h=m;if(g?.source===p)h=g.offset+g.source.length;else{let b=l[0].toUpperCase()+l.substring(1),y=f?`${b} must end with a ${p}`:`${b} in block collection must be sufficiently indented and end with a ${p}`;r(m,f?"MISSING_CHAR":"BAD_INDENT",y),g&&g.source.length!==1&&w.unshift(g)}if(w.length>0){let b=on(w,h,t.options.strict,r);b.comment&&(d.comment?d.comment+=`
`+b.comment:d.comment=b.comment),d.range=[o.offset,h,b.offset]}else d.range=[o.offset,h,h];return d}function fl(e,n,t,o,r,i){let a=t.type==="block-map"?dd(e,n,t,o,i):t.type==="block-seq"?pd(e,n,t,o,i):fd(e,n,t,o,i),l=a.constructor;return r==="!"||r===l.tagName?(a.tag=l.tagName,a):(r&&(a.tag=r),a)}function md(e,n,t,o,r){let i=o.tag,a=i?n.directives.tagName(i.source,p=>r(i,"TAG_RESOLVE_FAILED",p)):null;if(t.type==="block-seq"){let{anchor:p,newlineAfterProp:g}=o,w=p&&i?p.offset>i.offset?p:i:p??i;w&&(!g||g.offset<w.offset)&&r(w,"MISSING_CHAR","Missing newline after block sequence props")}let l=t.type==="block-map"?"map":t.type==="block-seq"?"seq":t.start.source==="{"?"map":"seq";if(!i||!a||a==="!"||a===Je.tagName&&l==="map"||a===rt.tagName&&l==="seq")return fl(e,n,t,r,a);let u=n.schema.tags.find(p=>p.tag===a&&p.collection===l);if(!u){let p=n.schema.knownTags[a];if(p?.collection===l)n.schema.tags.push(Object.assign({},p,{default:!1})),u=p;else return p?r(i,"BAD_COLLECTION_TYPE",`${p.tag} used for ${l} collection, but expects ${p.collection??"scalar"}`,!0):r(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${a}`,!0),fl(e,n,t,r,a)}let d=fl(e,n,t,r,a,u),f=u.resolve?.(d,p=>r(i,"TAG_RESOLVE_FAILED",p),n.options)??d,m=De(f)?f:new be(f);return m.range=d.range,m.tag=a,u?.format&&(m.format=u.format),m}function ml(e,n,t){let o=n.offset,r=vb(n,e.options.strict,t);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let i=r.mode===">"?be.BLOCK_FOLDED:be.BLOCK_LITERAL,a=n.source?xb(n.source):[],l=a.length;for(let h=a.length-1;h>=0;--h){let b=a[h][1];if(b===""||b==="\r")l=h;else break}if(l===0){let h=r.chomp==="+"&&a.length>0?`
`.repeat(Math.max(1,a.length-1)):"",b=o+r.length;return n.source&&(b+=n.source.length),{value:h,type:i,comment:r.comment,range:[o,b,b]}}let u=n.indent+r.indent,d=n.offset+r.length,f=0;for(let h=0;h<l;++h){let[b,y]=a[h];if(y===""||y==="\r")r.indent===0&&b.length>u&&(u=b.length);else{b.length<u&&t(d+b.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(u=b.length),f=h,u===0&&!e.atRoot&&t(d,"BAD_INDENT","Block scalar values in collections must be indented");break}d+=b.length+y.length+1}for(let h=a.length-1;h>=l;--h)a[h][0].length>u&&(l=h+1);let m="",p="",g=!1;for(let h=0;h<f;++h)m+=a[h][0].slice(u)+`
`;for(let h=f;h<l;++h){let[b,y]=a[h];d+=b.length+y.length+1;let C=y[y.length-1]==="\r";if(C&&(y=y.slice(0,-1)),y&&b.length<u){let N=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;t(d-y.length-(C?2:1),"BAD_INDENT",N),b=""}i===be.BLOCK_LITERAL?(m+=p+b.slice(u)+y,p=`
`):b.length>u||y[0]==="	"?(p===" "?p=`
`:!g&&p===`
`&&(p=`

`),m+=p+b.slice(u)+y,p=`
`,g=!0):y===""?p===`
`?m+=`
`:p=`
`:(m+=p+y,p=" ",g=!1)}switch(r.chomp){case"-":break;case"+":for(let h=l;h<a.length;++h)m+=`
`+a[h][0].slice(u);m[m.length-1]!==`
`&&(m+=`
`);break;default:m+=`
`}let w=o+r.length+n.source.length;return{value:m,type:i,comment:r.comment,range:[o,w,w]}}function vb({offset:e,props:n},t,o){if(n[0].type!=="block-scalar-header")return o(n[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=n[0],i=r[0],a=0,l="",u=-1;for(let p=1;p<r.length;++p){let g=r[p];if(!l&&(g==="-"||g==="+"))l=g;else{let w=Number(g);!a&&w?a=w:u===-1&&(u=e+p)}}u!==-1&&o(u,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let d=!1,f="",m=r.length;for(let p=1;p<n.length;++p){let g=n[p];switch(g.type){case"space":d=!0;case"newline":m+=g.source.length;break;case"comment":t&&!d&&o(g,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),m+=g.source.length,f=g.source.substring(1);break;case"error":o(g,"UNEXPECTED_TOKEN",g.message),m+=g.source.length;break;default:{let w=`Unexpected token in block scalar header: ${g.type}`;o(g,"UNEXPECTED_TOKEN",w);let h=g.source;h&&typeof h=="string"&&(m+=h.length)}}}return{mode:i,indent:a,chomp:l,comment:f,length:m}}function xb(e){let n=e.split(/\n( *)/),t=n[0],o=t.match(/^( *)/),i=[o?.[1]?[o[1],t.slice(o[1].length)]:["",t]];for(let a=1;a<n.length;a+=2)i.push([n[a],n[a+1]]);return i}function hl(e,n,t){let{offset:o,type:r,source:i,end:a}=e,l,u,d=(p,g,w)=>t(o+p,g,w);switch(r){case"scalar":l=be.PLAIN,u=kb(i,d);break;case"single-quoted-scalar":l=be.QUOTE_SINGLE,u=Sb(i,d);break;case"double-quoted-scalar":l=be.QUOTE_DOUBLE,u=Nb(i,d);break;default:return t(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+i.length,o+i.length]}}let f=o+i.length,m=on(a,f,n,t);return{value:u,type:l,comment:m.comment,range:[o,f,m.offset]}}function kb(e,n){let t="";switch(e[0]){case"	":t="a tab character";break;case",":t="flow indicator character ,";break;case"%":t="directive indicator character %";break;case"|":case">":{t=`block scalar indicator ${e[0]}`;break}case"@":case"`":{t=`reserved character ${e[0]}`;break}}return t&&n(0,"BAD_SCALAR_START",`Plain value cannot start with ${t}`),hd(e)}function Sb(e,n){return(e[e.length-1]!=="'"||e.length===1)&&n(e.length,"MISSING_CHAR","Missing closing 'quote"),hd(e.slice(1,-1)).replace(/''/g,"'")}function hd(e){let n=/(.*?)\r?\n/sy,t=n.exec(e);if(!t)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let i=t[1].replace(o,""),a=" ",l=n.lastIndex;for(;t=n.exec(e);){let d=t[1].replace(r,"");d===""?a===`
`?i+=a:a=`
`:(i+=a+d,a=" "),l=n.lastIndex}let u=/[ \t]*(.*)/sy;return u.lastIndex=l,t=u.exec(e),i+a+(t?.[1]??"")}function Nb(e,n){let t="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:i,offset:a}=_b(e,o);t+=i,o=a}else if(r==="\\"){let i=e[++o],a=Eb[i];if(a)t+=a;else if(i===`
`)for(i=e[o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="\r"&&e[o+1]===`
`)for(i=e[++o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="x"||i==="u"||i==="U"){let l=i==="x"?2:i==="u"?4:8;t+=Cb(e,o+1,l,n),o+=l}else{let l=e.substr(o-1,2);n(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${l}`),t+=l}}else if(r===" "||r==="	"){let i=o,a=e[o+1];for(;a===" "||a==="	";)a=e[++o+1];a!==`
`&&!(a==="\r"&&e[o+2]===`
`)&&(t+=o>i?e.slice(i,o+1):r)}else t+=r}return(e[e.length-1]!=='"'||e.length===1)&&n(e.length,"MISSING_CHAR",'Missing closing "quote'),t}function _b(e,n){let t="",o=e[n+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[n+2]!==`
`);)o===`
`&&(t+=`
`),n+=1,o=e[n+1];return t||(t=" "),{fold:t,offset:n}}var Eb={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function Cb(e,n,t,o){let r=e.substr(n,t),a=r.length===t&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(a)}catch{let l=e.substr(n-2,t+2);return o(n-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${l}`),l}}function gl(e,n,t,o){let{value:r,type:i,comment:a,range:l}=n.type==="block-scalar"?ml(e,n,o):hl(n,e.options.strict,o),u=t?e.directives.tagName(t.source,m=>o(t,"TAG_RESOLVE_FAILED",m)):null,d;e.options.stringKeys&&e.atKey?d=e.schema[xt]:u?d=Tb(e.schema,r,u,t,o):n.type==="scalar"?d=Ib(e,r,n,o):d=e.schema[xt];let f;try{let m=d.resolve(r,p=>o(t??n,"TAG_RESOLVE_FAILED",p),e.options);f=Te(m)?m:new be(m)}catch(m){let p=m instanceof Error?m.message:String(m);o(t??n,"TAG_RESOLVE_FAILED",p),f=new be(r)}return f.range=l,f.source=r,i&&(f.type=i),u&&(f.tag=u),d.format&&(f.format=d.format),a&&(f.comment=a),f}function Tb(e,n,t,o,r){if(t==="!")return e[xt];let i=[];for(let l of e.tags)if(!l.collection&&l.tag===t)if(l.default&&l.test)i.push(l);else return l;for(let l of i)if(l.test?.test(n))return l;let a=e.knownTags[t];return a&&!a.collection?(e.tags.push(Object.assign({},a,{default:!1,test:void 0})),a):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${t}`,t!=="tag:yaml.org,2002:str"),e[xt])}function Ib({atKey:e,directives:n,schema:t},o,r,i){let a=t.tags.find(l=>(l.default===!0||e&&l.default==="key")&&l.test?.test(o))||t[xt];if(t.compat){let l=t.compat.find(u=>u.default&&u.test?.test(o))??t[xt];if(a.tag!==l.tag){let u=n.tagString(a.tag),d=n.tagString(l.tag),f=`Value may be parsed as either ${u} or ${d}`;i(r,"TAG_RESOLVE_FAILED",f,!0)}}return a}function gd(e,n,t){if(n){t??(t=n.length);for(let o=t-1;o>=0;--o){let r=n[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=n[++o];r?.type==="space";)e+=r.source.length,r=n[++o];break}}return e}var Ob={composeNode:bl,composeEmptyNode:bs};function bl(e,n,t,o){let r=e.atKey,{spaceBefore:i,comment:a,anchor:l,tag:u}=t,d,f=!0;switch(n.type){case"alias":d=Ab(e,n,o),(l||u)&&o(n,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":d=gl(e,n,u,o),l&&(d.anchor=l.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{d=md(Ob,e,n,t,o),l&&(d.anchor=l.source.substring(1))}catch(m){let p=m instanceof Error?m.message:String(m);o(n,"RESOURCE_EXHAUSTION",p)}break;default:{let m=n.type==="error"?n.message:`Unsupported token (type: ${n.type})`;o(n,"UNEXPECTED_TOKEN",m),f=!1}}return d??(d=bs(e,n.offset,void 0,null,t,o)),l&&d.anchor===""&&o(l,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!Te(d)||typeof d.value!="string"||d.tag&&d.tag!=="tag:yaml.org,2002:str")&&o(u??n,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(d.spaceBefore=!0),a&&(n.type==="scalar"&&n.source===""?d.comment=a:d.commentBefore=a),e.options.keepSourceTokens&&f&&(d.srcToken=n),d}function bs(e,n,t,o,{spaceBefore:r,comment:i,anchor:a,tag:l,end:u},d){let f={type:"scalar",offset:gd(n,t,o),indent:-1,source:""},m=gl(e,f,l,d);return a&&(m.anchor=a.source.substring(1),m.anchor===""&&d(a,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(m.spaceBefore=!0),i&&(m.comment=i,m.range[2]=u),m}function Ab({options:e},{offset:n,source:t,end:o},r){let i=new mn(t.substring(1));i.source===""&&r(n,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&r(n+t.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let a=n+t.length,l=on(o,a,e.strict,r);return i.range=[n,a,l.offset],l.comment&&(i.comment=l.comment),i}function bd(e,n,{offset:t,start:o,value:r,end:i},a){let l=Object.assign({_directives:n},e),u=new Mn(void 0,l),d={atKey:!1,atRoot:!0,directives:u.directives,options:u.options,schema:u.schema},f=nn(o,{indicator:"doc-start",next:r??i?.[0],offset:t,onError:a,parentIndent:0,startOnNewline:!0});f.found&&(u.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!f.hasNewline&&a(f.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),u.contents=r?bl(d,r,f,a):bs(d,f.end,o,null,f,a);let m=u.contents.range[2],p=on(i,m,!1,a);return p.comment&&(u.comment=p.comment),u.range=[t,m,p.offset],u}function Rr(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:n,source:t}=e;return[n,n+(typeof t=="string"?t.length:1)]}function wd(e){let n="",t=!1,o=!1;for(let r=0;r<e.length;++r){let i=e[r];switch(i[0]){case"#":n+=(n===""?"":o?`

`:`
`)+(i.substring(1)||" "),t=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),t=!1;break;default:t||(o=!0),t=!1}}return{comment:n,afterEmptyLine:o}}var $r=class{constructor(n={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(t,o,r,i)=>{let a=Rr(t);i?this.warnings.push(new Dr(a,o,r)):this.errors.push(new Bt(a,o,r))},this.directives=new en({version:n.version||"1.2"}),this.options=n}decorate(n,t){let{comment:o,afterEmptyLine:r}=wd(this.prelude);if(o){let i=n.contents;if(t)n.comment=n.comment?`${n.comment}
${o}`:o;else if(r||n.directives.docStart||!i)n.commentBefore=o;else if(He(i)&&!i.flow&&i.items.length>0){let a=i.items[0];Oe(a)&&(a=a.key);let l=a.commentBefore;a.commentBefore=l?`${o}
${l}`:o}else{let a=i.commentBefore;i.commentBefore=a?`${o}
${a}`:o}}if(t){for(let i=0;i<this.errors.length;++i)n.errors.push(this.errors[i]);for(let i=0;i<this.warnings.length;++i)n.warnings.push(this.warnings[i])}else n.errors=this.errors,n.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:wd(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(n,t=!1,o=-1){for(let r of n)yield*this.next(r);yield*this.end(t,o)}*next(n){switch(n.type){case"directive":this.directives.add(n.source,(t,o,r)=>{let i=Rr(n);i[0]+=t,this.onError(i,"BAD_DIRECTIVE",o,r)}),this.prelude.push(n.source),this.atDirectives=!0;break;case"document":{let t=bd(this.options,this.directives,n,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(n,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(n.source);break;case"error":{let t=n.source?`${n.message}: ${JSON.stringify(n.source)}`:n.message,o=new Bt(Rr(n),"UNEXPECTED_TOKEN",t);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new Bt(Rr(n),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let t=on(n.end,n.offset+n.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new Bt(Rr(n),"UNEXPECTED_TOKEN",`Unsupported token ${n.type}`))}}*end(n=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(n){let o=Object.assign({_directives:this.directives},this.options),r=new Mn(void 0,o);this.atDirectives&&this.onError(t,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,t,t],this.decorate(r,!1),yield r}}};var wl=Symbol("break visit"),Mb=Symbol("skip children"),yd=Symbol("remove item");function Gn(e,n){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),vd(Object.freeze([]),e,n)}Gn.BREAK=wl;Gn.SKIP=Mb;Gn.REMOVE=yd;Gn.itemAtPath=(e,n)=>{let t=e;for(let[o,r]of n){let i=t?.[o];if(i&&"items"in i)t=i.items[r];else return}return t};Gn.parentCollection=(e,n)=>{let t=Gn.itemAtPath(e,n.slice(0,-1)),o=n[n.length-1][0],r=t?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function vd(e,n,t){let o=t(n,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let i=n[r];if(i&&"items"in i){for(let a=0;a<i.items.length;++a){let l=vd(Object.freeze(e.concat([[r,a]])),i.items[a],t);if(typeof l=="number")a=l-1;else{if(l===wl)return wl;l===yd&&(i.items.splice(a,1),a-=1)}}typeof o=="function"&&r==="key"&&(o=o(n,e))}}return typeof o=="function"?o(n,e):o}var yl="\uFEFF",vl="",xl="",ws="";function xd(e){switch(e){case yl:return"byte-order-mark";case vl:return"doc-mode";case xl:return"flow-error-end";case ws:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function jt(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var kd=new Set("0123456789ABCDEFabcdef"),Pb=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),ys=new Set(",[]{}"),Rb=new Set(` ,[]{}
\r	`),kl=e=>!e||Rb.has(e),Hr=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(n,t=!1){if(n){if(typeof n!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+n:n,this.lineEndPos=null}this.atEnd=!t;let o=this.next??"stream";for(;o&&(t||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let n=this.pos,t=this.buffer[n];for(;t===" "||t==="	";)t=this.buffer[++n];return!t||t==="#"||t===`
`?!0:t==="\r"?this.buffer[n+1]===`
`:!1}charAt(n){return this.buffer[this.pos+n]}continueScalar(n){let t=this.buffer[n];if(this.indentNext>0){let o=0;for(;t===" ";)t=this.buffer[++o+n];if(t==="\r"){let r=this.buffer[o+n+1];if(r===`
`||!r&&!this.atEnd)return n+o+1}return t===`
`||o>=this.indentNext||!t&&!this.atEnd?n+o:-1}if(t==="-"||t==="."){let o=this.buffer.substr(n,3);if((o==="---"||o==="...")&&jt(this.buffer[n+3]))return-1}return n}getLine(){let n=this.lineEndPos;return(typeof n!="number"||n!==-1&&n<this.pos)&&(n=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=n),n===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[n-1]==="\r"&&(n-=1),this.buffer.substring(this.pos,n))}hasChars(n){return this.pos+n<=this.buffer.length}setNext(n){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=n,null}peek(n){return this.buffer.substr(this.pos,n)}*parseNext(n){switch(n){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let n=this.getLine();if(n===null)return this.setNext("stream");if(n[0]===yl&&(yield*this.pushCount(1),n=n.substring(1)),n[0]==="%"){let t=n.length,o=n.indexOf("#");for(;o!==-1;){let i=n[o-1];if(i===" "||i==="	"){t=o-1;break}else o=n.indexOf("#",o+1)}for(;;){let i=n[t-1];if(i===" "||i==="	")t-=1;else break}let r=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(n.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let t=yield*this.pushSpaces(!0);return yield*this.pushCount(n.length-t),yield*this.pushNewline(),"stream"}return yield vl,yield*this.parseLineStart()}*parseLineStart(){let n=this.charAt(0);if(!n&&!this.atEnd)return this.setNext("line-start");if(n==="-"||n==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let t=this.peek(3);if((t==="---"||t==="...")&&jt(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,t==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!jt(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[n,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext("block-start");if((n==="-"||n==="?"||n===":")&&jt(t)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let n=this.getLine();if(n===null)return this.setNext("doc");let t=yield*this.pushIndicators();switch(n[t]){case"#":yield*this.pushCount(n.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(kl),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(n.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let n,t,o=-1;do n=yield*this.pushNewline(),n>0?(t=yield*this.pushSpaces(!1),this.indentValue=o=t):t=0,t+=yield*this.pushSpaces(!0);while(n+t>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&jt(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield xl,yield*this.parseLineStart();let i=0;for(;r[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(kl),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let a=this.charAt(1);if(this.flowKey||jt(a)||a===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let n=this.charAt(0),t=this.buffer.indexOf(n,this.pos+1);if(n==="'")for(;t!==-1&&this.buffer[t+1]==="'";)t=this.buffer.indexOf("'",t+2);else for(;t!==-1;){let i=0;for(;this.buffer[t-1-i]==="\\";)i+=1;if(i%2===0)break;t=this.buffer.indexOf('"',t+1)}let o=this.buffer.substring(0,t),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let i=this.continueScalar(r+1);if(i===-1)break;r=o.indexOf(`
`,i)}r!==-1&&(t=r-(o[r-1]==="\r"?2:1))}if(t===-1){if(!this.atEnd)return this.setNext("quoted-scalar");t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let n=this.pos;for(;;){let t=this.buffer[++n];if(t==="+")this.blockScalarKeep=!0;else if(t>"0"&&t<="9")this.blockScalarIndent=Number(t)-1;else if(t!=="-")break}return yield*this.pushUntil(t=>jt(t)||t==="#")}*parseBlockScalar(){let n=this.pos-1,t=0,o;e:for(let i=this.pos;o=this.buffer[i];++i)switch(o){case" ":t+=1;break;case`
`:n=i,t=0;break;case"\r":{let a=this.buffer[i+1];if(!a&&!this.atEnd)return this.setNext("block-scalar");if(a===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(t>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=t:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(n+1);if(i===-1)break;n=this.buffer.indexOf(`
`,i)}while(n!==-1);if(n===-1){if(!this.atEnd)return this.setNext("block-scalar");n=this.buffer.length}}let r=n+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];n=r-1}else if(!this.blockScalarKeep)do{let i=n-1,a=this.buffer[i];a==="\r"&&(a=this.buffer[--i]);let l=i;for(;a===" ";)a=this.buffer[--i];if(a===`
`&&i>=this.pos&&i+1+t>l)n=i;else break}while(!0);return yield ws,yield*this.pushToIndex(n+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let n=this.flowLevel>0,t=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let i=this.buffer[o+1];if(jt(i)||n&&ys.has(i))break;t=o}else if(jt(r)){let i=this.buffer[o+1];if(r==="\r"&&(i===`
`?(o+=1,r=`
`,i=this.buffer[o+1]):t=o),i==="#"||n&&ys.has(i))break;if(r===`
`){let a=this.continueScalar(o+1);if(a===-1)break;o=Math.max(o,a-2)}}else{if(n&&ys.has(r))break;t=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield ws,yield*this.pushToIndex(t+1,!0),n?"flow":"doc")}*pushCount(n){return n>0?(yield this.buffer.substr(this.pos,n),this.pos+=n,n):0}*pushToIndex(n,t){let o=this.buffer.slice(this.pos,n);return o?(yield o,this.pos+=o.length,o.length):(t&&(yield""),0)}*pushIndicators(){let n=0;e:for(;;){switch(this.charAt(0)){case"!":n+=yield*this.pushTag(),n+=yield*this.pushSpaces(!0);continue e;case"&":n+=yield*this.pushUntil(kl),n+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let t=this.flowLevel>0,o=this.charAt(1);if(jt(o)||t&&ys.has(o)){t?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,n+=yield*this.pushCount(1),n+=yield*this.pushSpaces(!0);continue e}}}break e}return n}*pushTag(){if(this.charAt(1)==="<"){let n=this.pos+2,t=this.buffer[n];for(;!jt(t)&&t!==">";)t=this.buffer[++n];return yield*this.pushToIndex(t===">"?n+1:n,!1)}else{let n=this.pos+1,t=this.buffer[n];for(;t;)if(Pb.has(t))t=this.buffer[++n];else if(t==="%"&&kd.has(this.buffer[n+1])&&kd.has(this.buffer[n+2]))t=this.buffer[n+=3];else break;return yield*this.pushToIndex(n,!1)}}*pushNewline(){let n=this.buffer[this.pos];return n===`
`?yield*this.pushCount(1):n==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(n){let t=this.pos-1,o;do o=this.buffer[++t];while(o===" "||n&&o==="	");let r=t-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=t),r}*pushUntil(n){let t=this.pos,o=this.buffer[t];for(;!n(o);)o=this.buffer[++t];return yield*this.pushToIndex(t,!1)}};var Lr=class{constructor(){this.lineStarts=[],this.addNewLine=n=>this.lineStarts.push(n),this.linePos=n=>{let t=0,o=this.lineStarts.length;for(;t<o;){let i=t+o>>1;this.lineStarts[i]<n?t=i+1:o=i}if(this.lineStarts[t]===n)return{line:t+1,col:1};if(t===0)return{line:0,col:n};let r=this.lineStarts[t-1];return{line:t,col:n-r+1}}}};function Pn(e,n){for(let t=0;t<e.length;++t)if(e[t].type===n)return!0;return!1}function Sd(e){for(let n=0;n<e.length;++n)switch(e[n].type){case"space":case"comment":case"newline":break;default:return n}return-1}function _d(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function vs(e){switch(e.type){case"document":return e.start;case"block-map":{let n=e.items[e.items.length-1];return n.sep??n.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function To(e){if(e.length===0)return[];let n=e.length;e:for(;--n>=0;)switch(e[n].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++n]?.type==="space";);return e.splice(n,e.length)}function xs(e,n){if(n.length<1e5)Array.prototype.push.apply(e,n);else for(let t=0;t<n.length;++t)e.push(n[t])}function Nd(e){if(e.start.type==="flow-seq-start")for(let n of e.items)n.sep&&!n.value&&!Pn(n.start,"explicit-key-ind")&&!Pn(n.sep,"map-value-ind")&&(n.key&&(n.value=n.key),delete n.key,_d(n.value)?n.value.end?xs(n.value.end,n.sep):n.value.end=n.sep:xs(n.start,n.sep),delete n.sep)}var Vr=class{constructor(n){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new Hr,this.onNewLine=n}*parse(n,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(n,t))yield*this.next(o);t||(yield*this.end())}*next(n){if(this.source=n,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=n.length;return}let t=xd(n);if(t)if(t==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=t,yield*this.step(),t){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+n.length);break;case"space":this.atNewLine&&n[0]===" "&&(this.indent+=n.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=n.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=n.length}else{let o=`Not a YAML token: ${n}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:n}),this.offset+=n.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let n=this.peek(1);if(this.type==="doc-end"&&n?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!n)return yield*this.stream();switch(n.type){case"document":return yield*this.document(n);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(n);case"block-scalar":return yield*this.blockScalar(n);case"block-map":return yield*this.blockMap(n);case"block-seq":return yield*this.blockSequence(n);case"flow-collection":return yield*this.flowCollection(n);case"doc-end":return yield*this.documentEnd(n)}yield*this.pop()}peek(n){return this.stack[this.stack.length-n]}*pop(n){let t=n??this.stack.pop();if(!t)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield t;else{let o=this.peek(1);switch(t.type==="block-scalar"?t.indent="indent"in o?o.indent:0:t.type==="flow-collection"&&o.type==="document"&&(t.indent=0),t.type==="flow-collection"&&Nd(t),o.type){case"document":o.value=t;break;case"block-scalar":o.props.push(t);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=t;else{Object.assign(r,{key:t,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:t}):r.value=t;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:t,sep:[]}):r.sep?r.value=t:Object.assign(r,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(t.type==="block-map"||t.type==="block-seq")){let r=t.items[t.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&Sd(r.start)===-1&&(t.indent===0||r.start.every(i=>i.type!=="comment"||i.indent<t.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let n={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&n.start.push(this.sourceToken),this.stack.push(n);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(n){if(n.value)return yield*this.lineEnd(n);switch(this.type){case"doc-start":{Sd(n.start)!==-1?(yield*this.pop(),yield*this.step()):n.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":n.start.push(this.sourceToken);return}let t=this.startBlockValue(n);t?this.stack.push(t):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(n){if(this.type==="map-value-ind"){let t=vs(this.peek(2)),o=To(t),r;n.end?(r=n.end,r.push(this.sourceToken),delete n.end):r=[this.sourceToken];let i={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:o,key:n,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(n)}*blockScalar(n){switch(this.type){case"space":case"comment":case"newline":n.props.push(this.sourceToken);return;case"scalar":if(n.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,t.value){let o="end"in t.value?t.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,n.indent)){let r=n.items[n.items.length-2]?.value?.end;if(Array.isArray(r)){xs(r,t.start),r.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=n.indent){let o=!this.onKeyLine&&this.indent===n.indent,r=o&&(t.sep||t.explicitKey)&&this.type!=="seq-item-ind",i=[];if(r&&t.sep&&!t.value){let a=[];for(let l=0;l<t.sep.length;++l){let u=t.sep[l];switch(u.type){case"newline":a.push(l);break;case"space":break;case"comment":u.indent>n.indent&&(a.length=0);break;default:a.length=0}}a.length>=2&&(i=t.sep.splice(a[1]))}switch(this.type){case"anchor":case"tag":r||t.value?(i.push(this.sourceToken),n.items.push({start:i}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"explicit-key-ind":!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):r||t.value?(i.push(this.sourceToken),n.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(t.explicitKey)if(t.sep)if(t.value)n.items.push({start:[],key:null,sep:[this.sourceToken]});else if(Pn(t.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(_d(t.key)&&!Pn(t.sep,"newline")){let a=To(t.start),l=t.key,u=t.sep;u.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:a,key:l,sep:u}]})}else i.length>0?t.sep=t.sep.concat(i,this.sourceToken):t.sep.push(this.sourceToken);else if(Pn(t.start,"newline"))Object.assign(t,{key:null,sep:[this.sourceToken]});else{let a=To(t.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:a,key:null,sep:[this.sourceToken]}]})}else t.sep?t.value||r?n.items.push({start:i,key:null,sep:[this.sourceToken]}):Pn(t.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let a=this.flowScalar(this.type);r||t.value?(n.items.push({start:i,key:a,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(a):(Object.assign(t,{key:a,sep:[]}),this.onKeyLine=!0);return}default:{let a=this.startBlockValue(n);if(a){if(a.type==="block-seq"){if(!t.explicitKey&&t.sep&&!Pn(t.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&n.items.push({start:i});this.stack.push(a);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(t.value){let o="end"in t.value?t.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,n.indent)){let r=n.items[n.items.length-2]?.value?.end;if(Array.isArray(r)){xs(r,t.start),r.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return;case"anchor":case"tag":if(t.value||this.indent<=n.indent)break;t.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==n.indent)break;t.value||Pn(t.start,"seq-item-ind")?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>n.indent){let o=this.startBlockValue(n);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(n){let t=n.items[n.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(n.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!t||t.sep?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case"map-value-ind":!t||t.value?n.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!t||t.value?n.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!t||t.value?n.items.push({start:[],key:r,sep:[]}):t.sep?this.stack.push(r):Object.assign(t,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":n.end.push(this.sourceToken);return}let o=this.startBlockValue(n);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===n.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=vs(o),i=To(r);Nd(n);let a=n.end.splice(1,n.end.length);a.push(this.sourceToken);let l={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:i,key:n,sep:a}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=l}else yield*this.lineEnd(n)}}flowScalar(n){if(this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}return{type:n,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(n){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let t=vs(n),o=To(t);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let t=vs(n),o=To(t);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(n,t){return this.type!=="comment"||this.indent<=t?!1:n.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(n){this.type!=="doc-mode"&&(n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(n){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function $b(e){let n=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||n&&new Lr||null,prettyErrors:n}}function Ed(e,n={}){let{lineCounter:t,prettyErrors:o}=$b(n),r=new Vr(t?.addNewLine),i=new $r(n),a=null;for(let l of i.compose(r.parse(e),!0,e.length))if(!a)a=l;else if(a.options.logLevel!=="silent"){a.errors.push(new Bt(l.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&t&&(a.errors.forEach(ul(e,t)),a.warnings.forEach(ul(e,t))),a}function Sl(e,n,t){let o;typeof n=="function"?o=n:t===void 0&&n&&typeof n=="object"&&(t=n);let r=Ed(e,t);if(!r)return null;if(r.warnings.forEach(i=>Qi(r.options.logLevel,i)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},t))}var W=require("react/jsx-runtime"),U=require("react");function Ye(e){if(typeof e=="string"||typeof e=="number")return""+e;let n="";if(Array.isArray(e))for(let t=0,o;t<e.length;t++)(o=Ye(e[t]))!==""&&(n+=(n&&" ")+o);else for(let t in e)e[t]&&(n+=(n&&" ")+t);return n}var Lb={value:()=>{}};function Xn(){for(var e=0,n=arguments.length,t={},o;e<n;++e){if(!(o=arguments[e]+"")||o in t||/[\s.]/.test(o))throw new Error("illegal type: "+o);t[o]=[]}return new ks(t)}function ks(e){this._=e}function Vb(e,n){return e.trim().split(/^|\s+/).map(function(t){var o="",r=t.indexOf(".");if(r>=0&&(o=t.slice(r+1),t=t.slice(0,r)),t&&!n.hasOwnProperty(t))throw new Error("unknown type: "+t);return{type:t,name:o}})}ks.prototype=Xn.prototype={constructor:ks,on:function(e,n){var t=this._,o=Vb(e+"",t),r,i=-1,a=o.length;if(arguments.length<2){for(;++i<a;)if((r=(e=o[i]).type)&&(r=Fb(t[r],e.name)))return r;return}if(n!=null&&typeof n!="function")throw new Error("invalid callback: "+n);for(;++i<a;)if(r=(e=o[i]).type)t[r]=Cd(t[r],e.name,n);else if(n==null)for(r in t)t[r]=Cd(t[r],e.name,null);return this},copy:function(){var e={},n=this._;for(var t in n)e[t]=n[t].slice();return new ks(e)},call:function(e,n){if((r=arguments.length-2)>0)for(var t=new Array(r),o=0,r,i;o<r;++o)t[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(n,t)},apply:function(e,n,t){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(n,t)}};function Fb(e,n){for(var t=0,o=e.length,r;t<o;++t)if((r=e[t]).name===n)return r.value}function Cd(e,n,t){for(var o=0,r=e.length;o<r;++o)if(e[o].name===n){e[o]=Lb,e=e.slice(0,o).concat(e.slice(o+1));break}return t!=null&&e.push({name:n,value:t}),e}var Nl="http://www.w3.org/1999/xhtml",Td={svg:"http://www.w3.org/2000/svg",xhtml:Nl,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function Fr(e){var n=e+="",t=n.indexOf(":");return t>=0&&(n=e.slice(0,t))!=="xmlns"&&(e=e.slice(t+1)),Td.hasOwnProperty(n)?{space:Td[n],local:e}:e}function zb(e){return function(){var n=this.ownerDocument,t=this.namespaceURI;return t===Nl&&n.documentElement.namespaceURI===Nl?n.createElement(e):n.createElementNS(t,e)}}function Bb(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Id(e){var n=Fr(e);return(n.local?Bb:zb)(n)}function jb(){}function Ns(e){return e==null?jb:function(){return this.querySelector(e)}}function Ub(e){typeof e!="function"&&(e=Ns(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],a=i.length,l=o[r]=new Array(a),u,d,f=0;f<a;++f)(u=i[f])&&(d=e.call(u,u.__data__,f,i))&&("__data__"in u&&(d.__data__=u.__data__),l[f]=d);return new kt(o,this._parents)}function qb(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Wb(){return[]}function El(e){return e==null?Wb:function(){return this.querySelectorAll(e)}}function Kb(e){return function(){return qb(e.apply(this,arguments))}}function Yb(e){typeof e=="function"?e=Kb(e):e=El(e);for(var n=this._groups,t=n.length,o=[],r=[],i=0;i<t;++i)for(var a=n[i],l=a.length,u,d=0;d<l;++d)(u=a[d])&&(o.push(e.call(u,u.__data__,d,a)),r.push(u));return new kt(o,r)}function Cl(e){return function(){return this.matches(e)}}function Od(e){return function(n){return n.matches(e)}}var Jb=Array.prototype.find;function Gb(e){return function(){return Jb.call(this.children,e)}}function Xb(){return this.firstElementChild}function Qb(e){return this.select(e==null?Xb:Gb(typeof e=="function"?e:Od(e)))}var Zb=Array.prototype.filter;function ew(){return Array.from(this.children)}function tw(e){return function(){return Zb.call(this.children,e)}}function nw(e){return this.selectAll(e==null?ew:tw(typeof e=="function"?e:Od(e)))}function ow(e){typeof e!="function"&&(e=Cl(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],a=i.length,l=o[r]=[],u,d=0;d<a;++d)(u=i[d])&&e.call(u,u.__data__,d,i)&&l.push(u);return new kt(o,this._parents)}function Ad(e){return new Array(e.length)}function rw(){return new kt(this._enter||this._groups.map(Ad),this._parents)}function Ss(e,n){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=n}Ss.prototype={constructor:Ss,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,n){return this._parent.insertBefore(e,n)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function iw(e){return function(){return e}}function sw(e,n,t,o,r,i){for(var a=0,l,u=n.length,d=i.length;a<d;++a)(l=n[a])?(l.__data__=i[a],o[a]=l):t[a]=new Ss(e,i[a]);for(;a<u;++a)(l=n[a])&&(r[a]=l)}function aw(e,n,t,o,r,i,a){var l,u,d=new Map,f=n.length,m=i.length,p=new Array(f),g;for(l=0;l<f;++l)(u=n[l])&&(p[l]=g=a.call(u,u.__data__,l,n)+"",d.has(g)?r[l]=u:d.set(g,u));for(l=0;l<m;++l)g=a.call(e,i[l],l,i)+"",(u=d.get(g))?(o[l]=u,u.__data__=i[l],d.delete(g)):t[l]=new Ss(e,i[l]);for(l=0;l<f;++l)(u=n[l])&&d.get(p[l])===u&&(r[l]=u)}function lw(e){return e.__data__}function cw(e,n){if(!arguments.length)return Array.from(this,lw);var t=n?aw:sw,o=this._parents,r=this._groups;typeof e!="function"&&(e=iw(e));for(var i=r.length,a=new Array(i),l=new Array(i),u=new Array(i),d=0;d<i;++d){var f=o[d],m=r[d],p=m.length,g=uw(e.call(f,f&&f.__data__,d,o)),w=g.length,h=l[d]=new Array(w),b=a[d]=new Array(w),y=u[d]=new Array(p);t(f,m,h,b,y,g,n);for(var C=0,v=0,N,E;C<w;++C)if(N=h[C]){for(C>=v&&(v=C+1);!(E=b[v])&&++v<w;);N._next=E||null}}return a=new kt(a,o),a._enter=l,a._exit=u,a}function uw(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function dw(){return new kt(this._exit||this._groups.map(Ad),this._parents)}function pw(e,n,t){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),n!=null&&(r=n(r),r&&(r=r.selection())),t==null?i.remove():t(i),o&&r?o.merge(r).order():r}function fw(e){for(var n=e.selection?e.selection():e,t=this._groups,o=n._groups,r=t.length,i=o.length,a=Math.min(r,i),l=new Array(r),u=0;u<a;++u)for(var d=t[u],f=o[u],m=d.length,p=l[u]=new Array(m),g,w=0;w<m;++w)(g=d[w]||f[w])&&(p[w]=g);for(;u<r;++u)l[u]=t[u];return new kt(l,this._parents)}function mw(){for(var e=this._groups,n=-1,t=e.length;++n<t;)for(var o=e[n],r=o.length-1,i=o[r],a;--r>=0;)(a=o[r])&&(i&&a.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(a,i),i=a);return this}function hw(e){e||(e=gw);function n(m,p){return m&&p?e(m.__data__,p.__data__):!m-!p}for(var t=this._groups,o=t.length,r=new Array(o),i=0;i<o;++i){for(var a=t[i],l=a.length,u=r[i]=new Array(l),d,f=0;f<l;++f)(d=a[f])&&(u[f]=d);u.sort(n)}return new kt(r,this._parents).order()}function gw(e,n){return e<n?-1:e>n?1:e>=n?0:NaN}function bw(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function ww(){return Array.from(this)}function yw(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var o=e[n],r=0,i=o.length;r<i;++r){var a=o[r];if(a)return a}return null}function vw(){let e=0;for(let n of this)++e;return e}function xw(){return!this.node()}function kw(e){for(var n=this._groups,t=0,o=n.length;t<o;++t)for(var r=n[t],i=0,a=r.length,l;i<a;++i)(l=r[i])&&e.call(l,l.__data__,i,r);return this}function Sw(e){return function(){this.removeAttribute(e)}}function Nw(e){return function(){this.removeAttributeNS(e.space,e.local)}}function _w(e,n){return function(){this.setAttribute(e,n)}}function Ew(e,n){return function(){this.setAttributeNS(e.space,e.local,n)}}function Cw(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttribute(e):this.setAttribute(e,t)}}function Tw(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,t)}}function Iw(e,n){var t=Fr(e);if(arguments.length<2){var o=this.node();return t.local?o.getAttributeNS(t.space,t.local):o.getAttribute(t)}return this.each((n==null?t.local?Nw:Sw:typeof n=="function"?t.local?Tw:Cw:t.local?Ew:_w)(t,n))}function Md(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function Ow(e){return function(){this.style.removeProperty(e)}}function Aw(e,n,t){return function(){this.style.setProperty(e,n,t)}}function Mw(e,n,t){return function(){var o=n.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,t)}}function Dw(e,n,t){return arguments.length>1?this.each((n==null?Ow:typeof n=="function"?Mw:Aw)(e,n,t??"")):Qn(this.node(),e)}function Qn(e,n){return e.style.getPropertyValue(n)||Md(e).getComputedStyle(e,null).getPropertyValue(n)}function Pw(e){return function(){delete this[e]}}function Rw(e,n){return function(){this[e]=n}}function $w(e,n){return function(){var t=n.apply(this,arguments);t==null?delete this[e]:this[e]=t}}function Hw(e,n){return arguments.length>1?this.each((n==null?Pw:typeof n=="function"?$w:Rw)(e,n)):this.node()[e]}function Dd(e){return e.trim().split(/^|\s+/)}function Tl(e){return e.classList||new Pd(e)}function Pd(e){this._node=e,this._names=Dd(e.getAttribute("class")||"")}Pd.prototype={add:function(e){var n=this._names.indexOf(e);n<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var n=this._names.indexOf(e);n>=0&&(this._names.splice(n,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Rd(e,n){for(var t=Tl(e),o=-1,r=n.length;++o<r;)t.add(n[o])}function $d(e,n){for(var t=Tl(e),o=-1,r=n.length;++o<r;)t.remove(n[o])}function Lw(e){return function(){Rd(this,e)}}function Vw(e){return function(){$d(this,e)}}function Fw(e,n){return function(){(n.apply(this,arguments)?Rd:$d)(this,e)}}function zw(e,n){var t=Dd(e+"");if(arguments.length<2){for(var o=Tl(this.node()),r=-1,i=t.length;++r<i;)if(!o.contains(t[r]))return!1;return!0}return this.each((typeof n=="function"?Fw:n?Lw:Vw)(t,n))}function Bw(){this.textContent=""}function jw(e){return function(){this.textContent=e}}function Uw(e){return function(){var n=e.apply(this,arguments);this.textContent=n??""}}function qw(e){return arguments.length?this.each(e==null?Bw:(typeof e=="function"?Uw:jw)(e)):this.node().textContent}function Ww(){this.innerHTML=""}function Kw(e){return function(){this.innerHTML=e}}function Yw(e){return function(){var n=e.apply(this,arguments);this.innerHTML=n??""}}function Jw(e){return arguments.length?this.each(e==null?Ww:(typeof e=="function"?Yw:Kw)(e)):this.node().innerHTML}function Gw(){this.nextSibling&&this.parentNode.appendChild(this)}function Xw(){return this.each(Gw)}function Qw(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Zw(){return this.each(Qw)}function ey(e){var n=typeof e=="function"?e:Id(e);return this.select(function(){return this.appendChild(n.apply(this,arguments))})}function ty(){return null}function ny(e,n){var t=typeof e=="function"?e:Id(e),o=n==null?ty:typeof n=="function"?n:Ns(n);return this.select(function(){return this.insertBefore(t.apply(this,arguments),o.apply(this,arguments)||null)})}function oy(){var e=this.parentNode;e&&e.removeChild(this)}function ry(){return this.each(oy)}function iy(){var e=this.cloneNode(!1),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function sy(){var e=this.cloneNode(!0),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function ay(e){return this.select(e?sy:iy)}function ly(e){return arguments.length?this.property("__data__",e):this.node().__data__}function cy(e){return function(n){e.call(this,n,this.__data__)}}function uy(e){return e.trim().split(/^|\s+/).map(function(n){var t="",o=n.indexOf(".");return o>=0&&(t=n.slice(o+1),n=n.slice(0,o)),{type:n,name:t}})}function dy(e){return function(){var n=this.__on;if(n){for(var t=0,o=-1,r=n.length,i;t<r;++t)i=n[t],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):n[++o]=i;++o?n.length=o:delete this.__on}}}function py(e,n,t){return function(){var o=this.__on,r,i=cy(n);if(o){for(var a=0,l=o.length;a<l;++a)if((r=o[a]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=t),r.value=n;return}}this.addEventListener(e.type,i,t),r={type:e.type,name:e.name,value:n,listener:i,options:t},o?o.push(r):this.__on=[r]}}function fy(e,n,t){var o=uy(e+""),r,i=o.length,a;if(arguments.length<2){var l=this.node().__on;if(l){for(var u=0,d=l.length,f;u<d;++u)for(r=0,f=l[u];r<i;++r)if((a=o[r]).type===f.type&&a.name===f.name)return f.value}return}for(l=n?py:dy,r=0;r<i;++r)this.each(l(o[r],n,t));return this}function Hd(e,n,t){var o=Md(e),r=o.CustomEvent;typeof r=="function"?r=new r(n,t):(r=o.document.createEvent("Event"),t?(r.initEvent(n,t.bubbles,t.cancelable),r.detail=t.detail):r.initEvent(n,!1,!1)),e.dispatchEvent(r)}function my(e,n){return function(){return Hd(this,e,n)}}function hy(e,n){return function(){return Hd(this,e,n.apply(this,arguments))}}function gy(e,n){return this.each((typeof n=="function"?hy:my)(e,n))}function*by(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var o=e[n],r=0,i=o.length,a;r<i;++r)(a=o[r])&&(yield a)}var Ld=[null];function kt(e,n){this._groups=e,this._parents=n}function Zn(){return new kt([[document.documentElement]],Ld)}function wy(){return this}kt.prototype=Zn.prototype={constructor:kt,select:Ub,selectAll:Yb,selectChild:Qb,selectChildren:nw,filter:ow,data:cw,enter:rw,exit:dw,join:pw,merge:fw,selection:wy,order:mw,sort:hw,call:bw,nodes:ww,node:yw,size:vw,empty:xw,each:kw,attr:Iw,style:Dw,property:Hw,classed:zw,text:qw,html:Jw,raise:Xw,lower:Zw,append:ey,insert:ny,remove:ry,clone:ay,datum:ly,on:fy,dispatch:gy,[Symbol.iterator]:by};function st(e){return typeof e=="string"?new kt([[document.querySelector(e)]],[document.documentElement]):new kt([[e]],Ld)}var yy=0;function vy(){return new _l}function _l(){this._="@"+(++yy).toString(36)}_l.prototype=vy.prototype={constructor:_l,get:function(e){for(var n=this._;!(n in e);)if(!(e=e.parentNode))return;return e[n]},set:function(e,n){return e[this._]=n},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function xy(e){let n;for(;n=e.sourceEvent;)e=n;return e}function gt(e,n){if(e=xy(e),n===void 0&&(n=e.currentTarget),n){var t=n.ownerSVGElement||n;if(t.createSVGPoint){var o=t.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(n.getScreenCTM().inverse()),[o.x,o.y]}if(n.getBoundingClientRect){var r=n.getBoundingClientRect();return[e.clientX-r.left-n.clientLeft,e.clientY-r.top-n.clientTop]}}return[e.pageX,e.pageY]}var ky={passive:!1},zr={capture:!0,passive:!1};function Il(e){e.stopImmediatePropagation()}function Io(e){e.preventDefault(),e.stopImmediatePropagation()}function Al(e){var n=e.document.documentElement,t=st(e).on("dragstart.drag",Io,zr);"onselectstart"in n?t.on("selectstart.drag",Io,zr):(n.__noselect=n.style.MozUserSelect,n.style.MozUserSelect="none")}function Ml(e,n){var t=e.document.documentElement,o=st(e).on("dragstart.drag",null);n&&(o.on("click.drag",Io,zr),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in t?o.on("selectstart.drag",null):(t.style.MozUserSelect=t.__noselect,delete t.__noselect)}var _s=e=>()=>e;function Ol(e,{sourceEvent:n,subject:t,target:o,identifier:r,active:i,x:a,y:l,dx:u,dy:d,dispatch:f}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},subject:{value:t,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:a,enumerable:!0,configurable:!0},y:{value:l,enumerable:!0,configurable:!0},dx:{value:u,enumerable:!0,configurable:!0},dy:{value:d,enumerable:!0,configurable:!0},_:{value:f}})}Ol.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function Sy(e){return!e.ctrlKey&&!e.button}function Ny(){return this.parentNode}function _y(e,n){return n??{x:e.x,y:e.y}}function Ey(){return navigator.maxTouchPoints||"ontouchstart"in this}function Dl(){var e=Sy,n=Ny,t=_y,o=Ey,r={},i=Xn("start","drag","end"),a=0,l,u,d,f,m=0;function p(N){N.on("mousedown.drag",g).filter(o).on("touchstart.drag",b).on("touchmove.drag",y,ky).on("touchend.drag touchcancel.drag",C).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function g(N,E){if(!(f||!e.call(this,N,E))){var O=v(this,n.call(this,N,E),N,E,"mouse");O&&(st(N.view).on("mousemove.drag",w,zr).on("mouseup.drag",h,zr),Al(N.view),Il(N),d=!1,l=N.clientX,u=N.clientY,O("start",N))}}function w(N){if(Io(N),!d){var E=N.clientX-l,O=N.clientY-u;d=E*E+O*O>m}r.mouse("drag",N)}function h(N){st(N.view).on("mousemove.drag mouseup.drag",null),Ml(N.view,d),Io(N),r.mouse("end",N)}function b(N,E){if(e.call(this,N,E)){var O=N.changedTouches,R=n.call(this,N,E),D=O.length,z,oe;for(z=0;z<D;++z)(oe=v(this,R,N,E,O[z].identifier,O[z]))&&(Il(N),oe("start",N,O[z]))}}function y(N){var E=N.changedTouches,O=E.length,R,D;for(R=0;R<O;++R)(D=r[E[R].identifier])&&(Io(N),D("drag",N,E[R]))}function C(N){var E=N.changedTouches,O=E.length,R,D;for(f&&clearTimeout(f),f=setTimeout(function(){f=null},500),R=0;R<O;++R)(D=r[E[R].identifier])&&(Il(N),D("end",N,E[R]))}function v(N,E,O,R,D,z){var oe=i.copy(),K=gt(z||O,E),te,Q,I;if((I=t.call(N,new Ol("beforestart",{sourceEvent:O,target:p,identifier:D,active:a,x:K[0],y:K[1],dx:0,dy:0,dispatch:oe}),R))!=null)return te=I.x-K[0]||0,Q=I.y-K[1]||0,function L(F,B,Y){var J=K,ie;switch(F){case"start":r[D]=L,ie=a++;break;case"end":delete r[D],--a;case"drag":K=gt(Y||B,E),ie=a;break}oe.call(F,N,new Ol(F,{sourceEvent:B,subject:I,target:p,identifier:D,active:ie,x:K[0]+te,y:K[1]+Q,dx:K[0]-J[0],dy:K[1]-J[1],dispatch:oe}),R)}}return p.filter=function(N){return arguments.length?(e=typeof N=="function"?N:_s(!!N),p):e},p.container=function(N){return arguments.length?(n=typeof N=="function"?N:_s(N),p):n},p.subject=function(N){return arguments.length?(t=typeof N=="function"?N:_s(N),p):t},p.touchable=function(N){return arguments.length?(o=typeof N=="function"?N:_s(!!N),p):o},p.on=function(){var N=i.on.apply(i,arguments);return N===i?p:N},p.clickDistance=function(N){return arguments.length?(m=(N=+N)*N,p):Math.sqrt(m)},p}function Do(e,n,t){e.prototype=n.prototype=t,t.constructor=e}function Ur(e,n){var t=Object.create(e.prototype);for(var o in n)t[o]=n[o];return t}function Rn(){}var oo=.7,Mo=1/oo,Oo="\\s*([+-]?\\d+)\\s*",Br="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",rn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Cy=/^#([0-9a-f]{3,8})$/,Ty=new RegExp(`^rgb\\(${Oo},${Oo},${Oo}\\)$`),Iy=new RegExp(`^rgb\\(${rn},${rn},${rn}\\)$`),Oy=new RegExp(`^rgba\\(${Oo},${Oo},${Oo},${Br}\\)$`),Ay=new RegExp(`^rgba\\(${rn},${rn},${rn},${Br}\\)$`),My=new RegExp(`^hsl\\(${Br},${rn},${rn}\\)$`),Dy=new RegExp(`^hsla\\(${Br},${rn},${rn},${Br}\\)$`),Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Do(Rn,wn,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Fd,formatHex:Fd,formatHex8:Py,formatHsl:Ry,formatRgb:zd,toString:zd});function Fd(){return this.rgb().formatHex()}function Py(){return this.rgb().formatHex8()}function Ry(){return Gd(this).formatHsl()}function zd(){return this.rgb().formatRgb()}function wn(e){var n,t;return e=(e+"").trim().toLowerCase(),(n=Cy.exec(e))?(t=n[1].length,n=parseInt(n[1],16),t===6?Bd(n):t===3?new tt(n>>8&15|n>>4&240,n>>4&15|n&240,(n&15)<<4|n&15,1):t===8?Es(n>>24&255,n>>16&255,n>>8&255,(n&255)/255):t===4?Es(n>>12&15|n>>8&240,n>>8&15|n>>4&240,n>>4&15|n&240,((n&15)<<4|n&15)/255):null):(n=Ty.exec(e))?new tt(n[1],n[2],n[3],1):(n=Iy.exec(e))?new tt(n[1]*255/100,n[2]*255/100,n[3]*255/100,1):(n=Oy.exec(e))?Es(n[1],n[2],n[3],n[4]):(n=Ay.exec(e))?Es(n[1]*255/100,n[2]*255/100,n[3]*255/100,n[4]):(n=My.exec(e))?qd(n[1],n[2]/100,n[3]/100,1):(n=Dy.exec(e))?qd(n[1],n[2]/100,n[3]/100,n[4]):Vd.hasOwnProperty(e)?Bd(Vd[e]):e==="transparent"?new tt(NaN,NaN,NaN,0):null}function Bd(e){return new tt(e>>16&255,e>>8&255,e&255,1)}function Es(e,n,t,o){return o<=0&&(e=n=t=NaN),new tt(e,n,t,o)}function Vl(e){return e instanceof Rn||(e=wn(e)),e?(e=e.rgb(),new tt(e.r,e.g,e.b,e.opacity)):new tt}function qr(e,n,t,o){return arguments.length===1?Vl(e):new tt(e,n,t,o??1)}function tt(e,n,t,o){this.r=+e,this.g=+n,this.b=+t,this.opacity=+o}Do(tt,qr,Ur(Rn,{brighter(e){return e=e==null?Mo:Math.pow(Mo,e),new tt(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?oo:Math.pow(oo,e),new tt(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new tt(to(this.r),to(this.g),to(this.b),Ts(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:jd,formatHex:jd,formatHex8:$y,formatRgb:Ud,toString:Ud}));function jd(){return`#${eo(this.r)}${eo(this.g)}${eo(this.b)}`}function $y(){return`#${eo(this.r)}${eo(this.g)}${eo(this.b)}${eo((isNaN(this.opacity)?1:this.opacity)*255)}`}function Ud(){let e=Ts(this.opacity);return`${e===1?"rgb(":"rgba("}${to(this.r)}, ${to(this.g)}, ${to(this.b)}${e===1?")":`, ${e})`}`}function Ts(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function to(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function eo(e){return e=to(e),(e<16?"0":"")+e.toString(16)}function qd(e,n,t,o){return o<=0?e=n=t=NaN:t<=0||t>=1?e=n=NaN:n<=0&&(e=NaN),new Ut(e,n,t,o)}function Gd(e){if(e instanceof Ut)return new Ut(e.h,e.s,e.l,e.opacity);if(e instanceof Rn||(e=wn(e)),!e)return new Ut;if(e instanceof Ut)return e;e=e.rgb();var n=e.r/255,t=e.g/255,o=e.b/255,r=Math.min(n,t,o),i=Math.max(n,t,o),a=NaN,l=i-r,u=(i+r)/2;return l?(n===i?a=(t-o)/l+(t<o)*6:t===i?a=(o-n)/l+2:a=(n-t)/l+4,l/=u<.5?i+r:2-i-r,a*=60):l=u>0&&u<1?0:a,new Ut(a,l,u,e.opacity)}function Os(e,n,t,o){return arguments.length===1?Gd(e):new Ut(e,n,t,o??1)}function Ut(e,n,t,o){this.h=+e,this.s=+n,this.l=+t,this.opacity=+o}Do(Ut,Os,Ur(Rn,{brighter(e){return e=e==null?Mo:Math.pow(Mo,e),new Ut(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?oo:Math.pow(oo,e),new Ut(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,n=isNaN(e)||isNaN(this.s)?0:this.s,t=this.l,o=t+(t<.5?t:1-t)*n,r=2*t-o;return new tt(Pl(e>=240?e-240:e+120,r,o),Pl(e,r,o),Pl(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new Ut(Wd(this.h),Cs(this.s),Cs(this.l),Ts(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Ts(this.opacity);return`${e===1?"hsl(":"hsla("}${Wd(this.h)}, ${Cs(this.s)*100}%, ${Cs(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Wd(e){return e=(e||0)%360,e<0?e+360:e}function Cs(e){return Math.max(0,Math.min(1,e||0))}function Pl(e,n,t){return(e<60?n+(t-n)*e/60:e<180?t:e<240?n+(t-n)*(240-e)/60:n)*255}var Xd=Math.PI/180,Qd=180/Math.PI,Is=18,Zd=.96422,ep=1,tp=.82521,np=4/29,Ao=6/29,op=3*Ao*Ao,Hy=Ao*Ao*Ao;function rp(e){if(e instanceof sn)return new sn(e.l,e.a,e.b,e.opacity);if(e instanceof bn)return sp(e);e instanceof tt||(e=Vl(e));var n=Ll(e.r),t=Ll(e.g),o=Ll(e.b),r=Rl((.2225045*n+.7168786*t+.0606169*o)/ep),i,a;return n===t&&t===o?i=a=r:(i=Rl((.4360747*n+.3850649*t+.1430804*o)/Zd),a=Rl((.0139322*n+.0971045*t+.7141733*o)/tp)),new sn(116*r-16,500*(i-r),200*(r-a),e.opacity)}function ip(e,n,t,o){return arguments.length===1?rp(e):new sn(e,n,t,o??1)}function sn(e,n,t,o){this.l=+e,this.a=+n,this.b=+t,this.opacity=+o}Do(sn,ip,Ur(Rn,{brighter(e){return new sn(this.l+Is*(e??1),this.a,this.b,this.opacity)},darker(e){return new sn(this.l-Is*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,n=isNaN(this.a)?e:e+this.a/500,t=isNaN(this.b)?e:e-this.b/200;return n=Zd*$l(n),e=ep*$l(e),t=tp*$l(t),new tt(Hl(3.1338561*n-1.6168667*e-.4906146*t),Hl(-.9787684*n+1.9161415*e+.033454*t),Hl(.0719453*n-.2289914*e+1.4052427*t),this.opacity)}}));function Rl(e){return e>Hy?Math.pow(e,1/3):e/op+np}function $l(e){return e>Ao?e*e*e:op*(e-np)}function Hl(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function Ll(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Ly(e){if(e instanceof bn)return new bn(e.h,e.c,e.l,e.opacity);if(e instanceof sn||(e=rp(e)),e.a===0&&e.b===0)return new bn(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var n=Math.atan2(e.b,e.a)*Qd;return new bn(n<0?n+360:n,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function As(e,n,t,o){return arguments.length===1?Ly(e):new bn(e,n,t,o??1)}function bn(e,n,t,o){this.h=+e,this.c=+n,this.l=+t,this.opacity=+o}function sp(e){if(isNaN(e.h))return new sn(e.l,0,0,e.opacity);var n=e.h*Xd;return new sn(e.l,Math.cos(n)*e.c,Math.sin(n)*e.c,e.opacity)}Do(bn,As,Ur(Rn,{brighter(e){return new bn(this.h,this.c,this.l+Is*(e??1),this.opacity)},darker(e){return new bn(this.h,this.c,this.l-Is*(e??1),this.opacity)},rgb(){return sp(this).rgb()}}));var ap=-.14861,Fl=1.78277,zl=-.29227,Ms=-.90649,jr=1.97294,Kd=jr*Ms,Yd=jr*Fl,Jd=Fl*zl-Ms*ap;function Vy(e){if(e instanceof no)return new no(e.h,e.s,e.l,e.opacity);e instanceof tt||(e=Vl(e));var n=e.r/255,t=e.g/255,o=e.b/255,r=(Jd*o+Kd*n-Yd*t)/(Jd+Kd-Yd),i=o-r,a=(jr*(t-r)-zl*i)/Ms,l=Math.sqrt(a*a+i*i)/(jr*r*(1-r)),u=l?Math.atan2(a,i)*Qd-120:NaN;return new no(u<0?u+360:u,l,r,e.opacity)}function Ds(e,n,t,o){return arguments.length===1?Vy(e):new no(e,n,t,o??1)}function no(e,n,t,o){this.h=+e,this.s=+n,this.l=+t,this.opacity=+o}Do(no,Ds,Ur(Rn,{brighter(e){return e=e==null?Mo:Math.pow(Mo,e),new no(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?oo:Math.pow(oo,e),new no(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Xd,n=+this.l,t=isNaN(this.s)?0:this.s*n*(1-n),o=Math.cos(e),r=Math.sin(e);return new tt(255*(n+t*(ap*o+Fl*r)),255*(n+t*(zl*o+Ms*r)),255*(n+t*(jr*o)),this.opacity)}}));function up(e,n,t,o,r){var i=e*e,a=i*e;return((1-3*e+3*i-a)*n+(4-6*i+3*a)*t+(1+3*e+3*i-3*a)*o+a*r)/6}function Fy(e){var n=e.length-1;return function(t){var o=t<=0?t=0:t>=1?(t=1,n-1):Math.floor(t*n),r=e[o],i=e[o+1],a=o>0?e[o-1]:2*r-i,l=o<n-1?e[o+2]:2*i-r;return up((t-o/n)*n,a,r,i,l)}}function zy(e){var n=e.length;return function(t){var o=Math.floor(((t%=1)<0?++t:t)*n),r=e[(o+n-1)%n],i=e[o%n],a=e[(o+1)%n],l=e[(o+2)%n];return up((t-o/n)*n,r,i,a,l)}}var Rs=e=>()=>e;function dp(e,n){return function(t){return e+t*n}}function By(e,n,t){return e=Math.pow(e,t),n=Math.pow(n,t)-e,t=1/t,function(o){return Math.pow(e+o*n,t)}}function ql(e,n){var t=n-e;return t?dp(e,t>180||t<-180?t-360*Math.round(t/360):t):Rs(isNaN(e)?n:e)}function jy(e){return(e=+e)==1?bt:function(n,t){return t-n?By(n,t,e):Rs(isNaN(n)?t:n)}}function bt(e,n){var t=n-e;return t?dp(e,t):Rs(isNaN(e)?n:e)}var Wr=(function e(n){var t=jy(n);function o(r,i){var a=t((r=qr(r)).r,(i=qr(i)).r),l=t(r.g,i.g),u=t(r.b,i.b),d=bt(r.opacity,i.opacity);return function(f){return r.r=a(f),r.g=l(f),r.b=u(f),r.opacity=d(f),r+""}}return o.gamma=e,o})(1);function pp(e){return function(n){var t=n.length,o=new Array(t),r=new Array(t),i=new Array(t),a,l;for(a=0;a<t;++a)l=qr(n[a]),o[a]=l.r||0,r[a]=l.g||0,i[a]=l.b||0;return o=e(o),r=e(r),i=e(i),l.opacity=1,function(u){return l.r=o(u),l.g=r(u),l.b=i(u),l+""}}}var mI=pp(Fy),hI=pp(zy);function Uy(e,n){n||(n=[]);var t=e?Math.min(n.length,e.length):0,o=n.slice(),r;return function(i){for(r=0;r<t;++r)o[r]=e[r]*(1-i)+n[r]*i;return o}}function qy(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Wy(e,n){var t=n?n.length:0,o=e?Math.min(t,e.length):0,r=new Array(o),i=new Array(t),a;for(a=0;a<o;++a)r[a]=Po(e[a],n[a]);for(;a<t;++a)i[a]=n[a];return function(l){for(a=0;a<o;++a)i[a]=r[a](l);return i}}function Ky(e,n){var t=new Date;return e=+e,n=+n,function(o){return t.setTime(e*(1-o)+n*o),t}}function qt(e,n){return e=+e,n=+n,function(t){return e*(1-t)+n*t}}function Yy(e,n){var t={},o={},r;(e===null||typeof e!="object")&&(e={}),(n===null||typeof n!="object")&&(n={});for(r in n)r in e?t[r]=Po(e[r],n[r]):o[r]=n[r];return function(i){for(r in t)o[r]=t[r](i);return o}}var jl=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Bl=new RegExp(jl.source,"g");function Jy(e){return function(){return e}}function Gy(e){return function(n){return e(n)+""}}function Wl(e,n){var t=jl.lastIndex=Bl.lastIndex=0,o,r,i,a=-1,l=[],u=[];for(e=e+"",n=n+"";(o=jl.exec(e))&&(r=Bl.exec(n));)(i=r.index)>t&&(i=n.slice(t,i),l[a]?l[a]+=i:l[++a]=i),(o=o[0])===(r=r[0])?l[a]?l[a]+=r:l[++a]=r:(l[++a]=null,u.push({i:a,x:qt(o,r)})),t=Bl.lastIndex;return t<n.length&&(i=n.slice(t),l[a]?l[a]+=i:l[++a]=i),l.length<2?u[0]?Gy(u[0].x):Jy(n):(n=u.length,function(d){for(var f=0,m;f<n;++f)l[(m=u[f]).i]=m.x(d);return l.join("")})}function Po(e,n){var t=typeof n,o;return n==null||t==="boolean"?Rs(n):(t==="number"?qt:t==="string"?(o=wn(n))?(n=o,Wr):Wl:n instanceof wn?Wr:n instanceof Date?Ky:qy(n)?Uy:Array.isArray(n)?Wy:typeof n.valueOf!="function"&&typeof n.toString!="function"||isNaN(n)?Yy:qt)(e,n)}var lp=180/Math.PI,Ul={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function fp(e,n,t,o,r,i){var a,l,u;return(a=Math.sqrt(e*e+n*n))&&(e/=a,n/=a),(u=e*t+n*o)&&(t-=e*u,o-=n*u),(l=Math.sqrt(t*t+o*o))&&(t/=l,o/=l,u/=l),e*o<n*t&&(e=-e,n=-n,u=-u,a=-a),{translateX:r,translateY:i,rotate:Math.atan2(n,e)*lp,skewX:Math.atan(u)*lp,scaleX:a,scaleY:l}}var Ps;function Xy(e){let n=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return n.isIdentity?Ul:fp(n.a,n.b,n.c,n.d,n.e,n.f)}function Qy(e){return e==null||(Ps||(Ps=document.createElementNS("http://www.w3.org/2000/svg","g")),Ps.setAttribute("transform",e),!(e=Ps.transform.baseVal.consolidate()))?Ul:(e=e.matrix,fp(e.a,e.b,e.c,e.d,e.e,e.f))}function mp(e,n,t,o){function r(d){return d.length?d.pop()+" ":""}function i(d,f,m,p,g,w){if(d!==m||f!==p){var h=g.push("translate(",null,n,null,t);w.push({i:h-4,x:qt(d,m)},{i:h-2,x:qt(f,p)})}else(m||p)&&g.push("translate("+m+n+p+t)}function a(d,f,m,p){d!==f?(d-f>180?f+=360:f-d>180&&(d+=360),p.push({i:m.push(r(m)+"rotate(",null,o)-2,x:qt(d,f)})):f&&m.push(r(m)+"rotate("+f+o)}function l(d,f,m,p){d!==f?p.push({i:m.push(r(m)+"skewX(",null,o)-2,x:qt(d,f)}):f&&m.push(r(m)+"skewX("+f+o)}function u(d,f,m,p,g,w){if(d!==m||f!==p){var h=g.push(r(g)+"scale(",null,",",null,")");w.push({i:h-4,x:qt(d,m)},{i:h-2,x:qt(f,p)})}else(m!==1||p!==1)&&g.push(r(g)+"scale("+m+","+p+")")}return function(d,f){var m=[],p=[];return d=e(d),f=e(f),i(d.translateX,d.translateY,f.translateX,f.translateY,m,p),a(d.rotate,f.rotate,m,p),l(d.skewX,f.skewX,m,p),u(d.scaleX,d.scaleY,f.scaleX,f.scaleY,m,p),d=f=null,function(g){for(var w=-1,h=p.length,b;++w<h;)m[(b=p[w]).i]=b.x(g);return m.join("")}}}var hp=mp(Xy,"px, ","px)","deg)"),gp=mp(Qy,", ",")",")"),Zy=1e-12;function cp(e){return((e=Math.exp(e))+1/e)/2}function ev(e){return((e=Math.exp(e))-1/e)/2}function tv(e){return((e=Math.exp(2*e))-1)/(e+1)}var Ro=(function e(n,t,o){function r(i,a){var l=i[0],u=i[1],d=i[2],f=a[0],m=a[1],p=a[2],g=f-l,w=m-u,h=g*g+w*w,b,y;if(h<Zy)y=Math.log(p/d)/n,b=function(R){return[l+R*g,u+R*w,d*Math.exp(n*R*y)]};else{var C=Math.sqrt(h),v=(p*p-d*d+o*h)/(2*d*t*C),N=(p*p-d*d-o*h)/(2*p*t*C),E=Math.log(Math.sqrt(v*v+1)-v),O=Math.log(Math.sqrt(N*N+1)-N);y=(O-E)/n,b=function(R){var D=R*y,z=cp(E),oe=d/(t*C)*(z*tv(n*D+E)-ev(E));return[l+oe*g,u+oe*w,d*z/cp(n*D+E)]}}return b.duration=Math.abs(y)*1e3*n/Math.SQRT2,b}return r.rho=function(i){var a=Math.max(.001,+i),l=a*a,u=l*l;return e(a,l,u)},r})(Math.SQRT2,2,4);function bp(e){return function(n,t){var o=e((n=Os(n)).h,(t=Os(t)).h),r=bt(n.s,t.s),i=bt(n.l,t.l),a=bt(n.opacity,t.opacity);return function(l){return n.h=o(l),n.s=r(l),n.l=i(l),n.opacity=a(l),n+""}}}var gI=bp(ql),bI=bp(bt);function wp(e){return function(n,t){var o=e((n=As(n)).h,(t=As(t)).h),r=bt(n.c,t.c),i=bt(n.l,t.l),a=bt(n.opacity,t.opacity);return function(l){return n.h=o(l),n.c=r(l),n.l=i(l),n.opacity=a(l),n+""}}}var wI=wp(ql),yI=wp(bt);function yp(e){return(function n(t){t=+t;function o(r,i){var a=e((r=Ds(r)).h,(i=Ds(i)).h),l=bt(r.s,i.s),u=bt(r.l,i.l),d=bt(r.opacity,i.opacity);return function(f){return r.h=a(f),r.s=l(f),r.l=u(Math.pow(f,t)),r.opacity=d(f),r+""}}return o.gamma=n,o})(1)}var vI=yp(ql),xI=yp(bt);var $o=0,Yr=0,Kr=0,xp=1e3,$s,Jr,Hs=0,ro=0,Vs=0,Gr=typeof performance=="object"&&performance.now?performance:Date,kp=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function Fs(){return ro||(kp(nv),ro=Gr.now()+Vs)}function nv(){ro=0}function Ls(){this._call=this._time=this._next=null}Ls.prototype=Yl.prototype={constructor:Ls,restart:function(e,n,t){if(typeof e!="function")throw new TypeError("callback is not a function");t=(t==null?Fs():+t)+(n==null?0:+n),!this._next&&Jr!==this&&(Jr?Jr._next=this:$s=this,Jr=this),this._call=e,this._time=t,Kl()},stop:function(){this._call&&(this._call=null,this._time=1/0,Kl())}};function Yl(e,n,t){var o=new Ls;return o.restart(e,n,t),o}function ov(){Fs(),++$o;for(var e=$s,n;e;)(n=ro-e._time)>=0&&e._call.call(void 0,n),e=e._next;--$o}function vp(){ro=(Hs=Gr.now())+Vs,$o=Yr=0;try{ov()}finally{$o=0,iv(),ro=0}}function rv(){var e=Gr.now(),n=e-Hs;n>xp&&(Vs-=n,Hs=e)}function iv(){for(var e,n=$s,t,o=1/0;n;)n._call?(o>n._time&&(o=n._time),e=n,n=n._next):(t=n._next,n._next=null,n=e?e._next=t:$s=t);Jr=e,Kl(o)}function Kl(e){if(!$o){Yr&&(Yr=clearTimeout(Yr));var n=e-ro;n>24?(e<1/0&&(Yr=setTimeout(vp,Math.ceil(e-Gr.now()-Vs)+1)),Kr&&(Kr=clearInterval(Kr))):(Kr||(Hs=Gr.now(),Kr=setInterval(rv,xp)),$o=1,kp(vp))}}function Jl(e,n,t){var o=new Ls;return n=n==null?0:+n,o.restart(r=>{o.stop(),e(r+n)},n,t),o}function Np(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Gl=3,NI=(function e(n){n=+n;function t(o){return Math.pow(o,n)}return t.exponent=e,t})(Gl),_I=(function e(n){n=+n;function t(o){return 1-Math.pow(1-o,n)}return t.exponent=e,t})(Gl),EI=(function e(n){n=+n;function t(o){return((o*=2)<=1?Math.pow(o,n):2-Math.pow(2-o,n))/2}return t.exponent=e,t})(Gl),sv=Math.PI,CI=sv/2;function zs(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Sp=4/11,TI=6/11,II=8/11,OI=3/4,AI=9/11,MI=10/11,DI=15/16,PI=21/22,RI=63/64,$I=1/Sp/Sp;var Xl=1.70158,HI=(function e(n){n=+n;function t(o){return(o=+o)*o*(n*(o-1)+o)}return t.overshoot=e,t})(Xl),LI=(function e(n){n=+n;function t(o){return--o*o*((o+1)*n+o)+1}return t.overshoot=e,t})(Xl),VI=(function e(n){n=+n;function t(o){return((o*=2)<1?o*o*((n+1)*o-n):(o-=2)*o*((n+1)*o+n)+2)/2}return t.overshoot=e,t})(Xl),Ho=2*Math.PI,Ql=1,Zl=.3,FI=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=Ho);function r(i){return n*zs(- --i)*Math.sin((o-i)/t)}return r.amplitude=function(i){return e(i,t*Ho)},r.period=function(i){return e(n,i)},r})(Ql,Zl),zI=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=Ho);function r(i){return 1-n*zs(i=+i)*Math.sin((i+o)/t)}return r.amplitude=function(i){return e(i,t*Ho)},r.period=function(i){return e(n,i)},r})(Ql,Zl),BI=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=Ho);function r(i){return((i=i*2-1)<0?n*zs(-i)*Math.sin((o-i)/t):2-n*zs(i)*Math.sin((o+i)/t))/2}return r.amplitude=function(i){return e(i,t*Ho)},r.period=function(i){return e(n,i)},r})(Ql,Zl);var av=Xn("start","end","cancel","interrupt"),lv=[],Cp=0,_p=1,ec=2,Bs=3,Ep=4,tc=5,js=6;function Us(e,n,t,o,r,i){var a=e.__transition;if(!a)e.__transition={};else if(t in a)return;cv(e,t,{name:n,index:o,group:r,on:av,tween:lv,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:Cp})}function nc(e,n){var t=Wt(e,n);if(t.state>Cp)throw new Error("too late; already scheduled");return t}function an(e,n){var t=Wt(e,n);if(t.state>Bs)throw new Error("too late; already running");return t}function Wt(e,n){var t=e.__transition;if(!t||!(t=t[n]))throw new Error("transition not found");return t}function cv(e,n,t){var o=e.__transition,r;o[n]=t,t.timer=Yl(i,0,t.time);function i(d){t.state=_p,t.timer.restart(a,t.delay,t.time),t.delay<=d&&a(d-t.delay)}function a(d){var f,m,p,g;if(t.state!==_p)return u();for(f in o)if(g=o[f],g.name===t.name){if(g.state===Bs)return Jl(a);g.state===Ep?(g.state=js,g.timer.stop(),g.on.call("interrupt",e,e.__data__,g.index,g.group),delete o[f]):+f<n&&(g.state=js,g.timer.stop(),g.on.call("cancel",e,e.__data__,g.index,g.group),delete o[f])}if(Jl(function(){t.state===Bs&&(t.state=Ep,t.timer.restart(l,t.delay,t.time),l(d))}),t.state=ec,t.on.call("start",e,e.__data__,t.index,t.group),t.state===ec){for(t.state=Bs,r=new Array(p=t.tween.length),f=0,m=-1;f<p;++f)(g=t.tween[f].value.call(e,e.__data__,t.index,t.group))&&(r[++m]=g);r.length=m+1}}function l(d){for(var f=d<t.duration?t.ease.call(null,d/t.duration):(t.timer.restart(u),t.state=tc,1),m=-1,p=r.length;++m<p;)r[m].call(e,f);t.state===tc&&(t.on.call("end",e,e.__data__,t.index,t.group),u())}function u(){t.state=js,t.timer.stop(),delete o[n];for(var d in o)return;delete e.__transition}}function Xr(e,n){var t=e.__transition,o,r,i=!0,a;if(t){n=n==null?null:n+"";for(a in t){if((o=t[a]).name!==n){i=!1;continue}r=o.state>ec&&o.state<tc,o.state=js,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete t[a]}i&&delete e.__transition}}function uv(e){return this.each(function(){Xr(this,e)})}function dv(e,n){var t,o;return function(){var r=an(this,e),i=r.tween;if(i!==t){o=t=i;for(var a=0,l=o.length;a<l;++a)if(o[a].name===n){o=o.slice(),o.splice(a,1);break}}r.tween=o}}function pv(e,n,t){var o,r;if(typeof t!="function")throw new Error;return function(){var i=an(this,e),a=i.tween;if(a!==o){r=(o=a).slice();for(var l={name:n,value:t},u=0,d=r.length;u<d;++u)if(r[u].name===n){r[u]=l;break}u===d&&r.push(l)}i.tween=r}}function fv(e,n){var t=this._id;if(e+="",arguments.length<2){for(var o=Wt(this.node(),t).tween,r=0,i=o.length,a;r<i;++r)if((a=o[r]).name===e)return a.value;return null}return this.each((n==null?dv:pv)(t,e,n))}function oc(e,n,t){var o=e._id;return e.each(function(){var r=an(this,o);(r.value||(r.value={}))[n]=t.apply(this,arguments)}),function(r){return Wt(r,o).value[n]}}function Tp(e,n){var t;return(typeof n=="number"?qt:n instanceof wn?Wr:(t=wn(n))?(n=t,Wr):Wl)(e,n)}function mv(e){return function(){this.removeAttribute(e)}}function hv(e){return function(){this.removeAttributeNS(e.space,e.local)}}function gv(e,n,t){var o,r=t+"",i;return function(){var a=this.getAttribute(e);return a===r?null:a===o?i:i=n(o=a,t)}}function bv(e,n,t){var o,r=t+"",i;return function(){var a=this.getAttributeNS(e.space,e.local);return a===r?null:a===o?i:i=n(o=a,t)}}function wv(e,n,t){var o,r,i;return function(){var a,l=t(this),u;return l==null?void this.removeAttribute(e):(a=this.getAttribute(e),u=l+"",a===u?null:a===o&&u===r?i:(r=u,i=n(o=a,l)))}}function yv(e,n,t){var o,r,i;return function(){var a,l=t(this),u;return l==null?void this.removeAttributeNS(e.space,e.local):(a=this.getAttributeNS(e.space,e.local),u=l+"",a===u?null:a===o&&u===r?i:(r=u,i=n(o=a,l)))}}function vv(e,n){var t=Fr(e),o=t==="transform"?gp:Tp;return this.attrTween(e,typeof n=="function"?(t.local?yv:wv)(t,o,oc(this,"attr."+e,n)):n==null?(t.local?hv:mv)(t):(t.local?bv:gv)(t,o,n))}function xv(e,n){return function(t){this.setAttribute(e,n.call(this,t))}}function kv(e,n){return function(t){this.setAttributeNS(e.space,e.local,n.call(this,t))}}function Sv(e,n){var t,o;function r(){var i=n.apply(this,arguments);return i!==o&&(t=(o=i)&&kv(e,i)),t}return r._value=n,r}function Nv(e,n){var t,o;function r(){var i=n.apply(this,arguments);return i!==o&&(t=(o=i)&&xv(e,i)),t}return r._value=n,r}function _v(e,n){var t="attr."+e;if(arguments.length<2)return(t=this.tween(t))&&t._value;if(n==null)return this.tween(t,null);if(typeof n!="function")throw new Error;var o=Fr(e);return this.tween(t,(o.local?Sv:Nv)(o,n))}function Ev(e,n){return function(){nc(this,e).delay=+n.apply(this,arguments)}}function Cv(e,n){return n=+n,function(){nc(this,e).delay=n}}function Tv(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?Ev:Cv)(n,e)):Wt(this.node(),n).delay}function Iv(e,n){return function(){an(this,e).duration=+n.apply(this,arguments)}}function Ov(e,n){return n=+n,function(){an(this,e).duration=n}}function Av(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?Iv:Ov)(n,e)):Wt(this.node(),n).duration}function Mv(e,n){if(typeof n!="function")throw new Error;return function(){an(this,e).ease=n}}function Dv(e){var n=this._id;return arguments.length?this.each(Mv(n,e)):Wt(this.node(),n).ease}function Pv(e,n){return function(){var t=n.apply(this,arguments);if(typeof t!="function")throw new Error;an(this,e).ease=t}}function Rv(e){if(typeof e!="function")throw new Error;return this.each(Pv(this._id,e))}function $v(e){typeof e!="function"&&(e=Cl(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],a=i.length,l=o[r]=[],u,d=0;d<a;++d)(u=i[d])&&e.call(u,u.__data__,d,i)&&l.push(u);return new vn(o,this._parents,this._name,this._id)}function Hv(e){if(e._id!==this._id)throw new Error;for(var n=this._groups,t=e._groups,o=n.length,r=t.length,i=Math.min(o,r),a=new Array(o),l=0;l<i;++l)for(var u=n[l],d=t[l],f=u.length,m=a[l]=new Array(f),p,g=0;g<f;++g)(p=u[g]||d[g])&&(m[g]=p);for(;l<o;++l)a[l]=n[l];return new vn(a,this._parents,this._name,this._id)}function Lv(e){return(e+"").trim().split(/^|\s+/).every(function(n){var t=n.indexOf(".");return t>=0&&(n=n.slice(0,t)),!n||n==="start"})}function Vv(e,n,t){var o,r,i=Lv(n)?nc:an;return function(){var a=i(this,e),l=a.on;l!==o&&(r=(o=l).copy()).on(n,t),a.on=r}}function Fv(e,n){var t=this._id;return arguments.length<2?Wt(this.node(),t).on.on(e):this.each(Vv(t,e,n))}function zv(e){return function(){var n=this.parentNode;for(var t in this.__transition)if(+t!==e)return;n&&n.removeChild(this)}}function Bv(){return this.on("end.remove",zv(this._id))}function jv(e){var n=this._name,t=this._id;typeof e!="function"&&(e=Ns(e));for(var o=this._groups,r=o.length,i=new Array(r),a=0;a<r;++a)for(var l=o[a],u=l.length,d=i[a]=new Array(u),f,m,p=0;p<u;++p)(f=l[p])&&(m=e.call(f,f.__data__,p,l))&&("__data__"in f&&(m.__data__=f.__data__),d[p]=m,Us(d[p],n,t,p,d,Wt(f,t)));return new vn(i,this._parents,n,t)}function Uv(e){var n=this._name,t=this._id;typeof e!="function"&&(e=El(e));for(var o=this._groups,r=o.length,i=[],a=[],l=0;l<r;++l)for(var u=o[l],d=u.length,f,m=0;m<d;++m)if(f=u[m]){for(var p=e.call(f,f.__data__,m,u),g,w=Wt(f,t),h=0,b=p.length;h<b;++h)(g=p[h])&&Us(g,n,t,h,p,w);i.push(p),a.push(f)}return new vn(i,a,n,t)}var qv=Zn.prototype.constructor;function Wv(){return new qv(this._groups,this._parents)}function Kv(e,n){var t,o,r;return function(){var i=Qn(this,e),a=(this.style.removeProperty(e),Qn(this,e));return i===a?null:i===t&&a===o?r:r=n(t=i,o=a)}}function Ip(e){return function(){this.style.removeProperty(e)}}function Yv(e,n,t){var o,r=t+"",i;return function(){var a=Qn(this,e);return a===r?null:a===o?i:i=n(o=a,t)}}function Jv(e,n,t){var o,r,i;return function(){var a=Qn(this,e),l=t(this),u=l+"";return l==null&&(u=l=(this.style.removeProperty(e),Qn(this,e))),a===u?null:a===o&&u===r?i:(r=u,i=n(o=a,l))}}function Gv(e,n){var t,o,r,i="style."+n,a="end."+i,l;return function(){var u=an(this,e),d=u.on,f=u.value[i]==null?l||(l=Ip(n)):void 0;(d!==t||r!==f)&&(o=(t=d).copy()).on(a,r=f),u.on=o}}function Xv(e,n,t){var o=(e+="")=="transform"?hp:Tp;return n==null?this.styleTween(e,Kv(e,o)).on("end.style."+e,Ip(e)):typeof n=="function"?this.styleTween(e,Jv(e,o,oc(this,"style."+e,n))).each(Gv(this._id,e)):this.styleTween(e,Yv(e,o,n),t).on("end.style."+e,null)}function Qv(e,n,t){return function(o){this.style.setProperty(e,n.call(this,o),t)}}function Zv(e,n,t){var o,r;function i(){var a=n.apply(this,arguments);return a!==r&&(o=(r=a)&&Qv(e,a,t)),o}return i._value=n,i}function e0(e,n,t){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(n==null)return this.tween(o,null);if(typeof n!="function")throw new Error;return this.tween(o,Zv(e,n,t??""))}function t0(e){return function(){this.textContent=e}}function n0(e){return function(){var n=e(this);this.textContent=n??""}}function o0(e){return this.tween("text",typeof e=="function"?n0(oc(this,"text",e)):t0(e==null?"":e+""))}function r0(e){return function(n){this.textContent=e.call(this,n)}}function i0(e){var n,t;function o(){var r=e.apply(this,arguments);return r!==t&&(n=(t=r)&&r0(r)),n}return o._value=e,o}function s0(e){var n="text";if(arguments.length<1)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;return this.tween(n,i0(e))}function a0(){for(var e=this._name,n=this._id,t=Op(),o=this._groups,r=o.length,i=0;i<r;++i)for(var a=o[i],l=a.length,u,d=0;d<l;++d)if(u=a[d]){var f=Wt(u,n);Us(u,e,t,d,a,{time:f.time+f.delay+f.duration,delay:0,duration:f.duration,ease:f.ease})}return new vn(o,this._parents,e,t)}function l0(){var e,n,t=this,o=t._id,r=t.size();return new Promise(function(i,a){var l={value:a},u={value:function(){--r===0&&i()}};t.each(function(){var d=an(this,o),f=d.on;f!==e&&(n=(e=f).copy(),n._.cancel.push(l),n._.interrupt.push(l),n._.end.push(u)),d.on=n}),r===0&&i()})}var c0=0;function vn(e,n,t,o){this._groups=e,this._parents=n,this._name=t,this._id=o}function u0(e){return Zn().transition(e)}function Op(){return++c0}var yn=Zn.prototype;vn.prototype=u0.prototype={constructor:vn,select:jv,selectAll:Uv,selectChild:yn.selectChild,selectChildren:yn.selectChildren,filter:$v,merge:Hv,selection:Wv,transition:a0,call:yn.call,nodes:yn.nodes,node:yn.node,size:yn.size,empty:yn.empty,each:yn.each,on:Fv,attr:vv,attrTween:_v,style:Xv,styleTween:e0,text:o0,textTween:s0,remove:Bv,tween:fv,delay:Tv,duration:Av,ease:Dv,easeVarying:Rv,end:l0,[Symbol.iterator]:yn[Symbol.iterator]};var d0={time:null,delay:0,duration:250,ease:Np};function p0(e,n){for(var t;!(t=e.__transition)||!(t=t[n]);)if(!(e=e.parentNode))throw new Error(`transition ${n} not found`);return t}function f0(e){var n,t;e instanceof vn?(n=e._id,e=e._name):(n=Op(),(t=d0).time=Fs(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var a=o[i],l=a.length,u,d=0;d<l;++d)(u=a[d])&&Us(u,e,n,d,a,t||p0(u,n));return new vn(o,this._parents,e,n)}Zn.prototype.interrupt=uv;Zn.prototype.transition=f0;var qs=e=>()=>e;function m0(e,{sourceEvent:n,target:t,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},target:{value:t,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function xn(e,n,t){this.k=e,this.x=n,this.y=t}xn.prototype={constructor:xn,scale:function(e){return e===1?this:new xn(this.k*e,this.x,this.y)},translate:function(e,n){return e===0&n===0?this:new xn(this.k,this.x+this.k*e,this.y+this.k*n)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Zr=new xn(1,0,0);ic.prototype=xn.prototype;function ic(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Zr;return e.__zoom}function rc(e){e.stopImmediatePropagation()}function Qr(e){e.preventDefault(),e.stopImmediatePropagation()}function h0(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function g0(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Ap(){return this.__zoom||Zr}function b0(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function w0(){return navigator.maxTouchPoints||"ontouchstart"in this}function y0(e,n,t){var o=e.invertX(n[0][0])-t[0][0],r=e.invertX(n[1][0])-t[1][0],i=e.invertY(n[0][1])-t[0][1],a=e.invertY(n[1][1])-t[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),a>i?(i+a)/2:Math.min(0,i)||Math.max(0,a))}function sc(){var e=h0,n=g0,t=y0,o=b0,r=w0,i=[0,1/0],a=[[-1/0,-1/0],[1/0,1/0]],l=250,u=Ro,d=Xn("start","zoom","end"),f,m,p,g=500,w=150,h=0,b=10;function y(I){I.property("__zoom",Ap).on("wheel.zoom",D,{passive:!1}).on("mousedown.zoom",z).on("dblclick.zoom",oe).filter(r).on("touchstart.zoom",K).on("touchmove.zoom",te).on("touchend.zoom touchcancel.zoom",Q).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}y.transform=function(I,L,F,B){var Y=I.selection?I.selection():I;Y.property("__zoom",Ap),I!==Y?E(I,L,F,B):Y.interrupt().each(function(){O(this,arguments).event(B).start().zoom(null,typeof L=="function"?L.apply(this,arguments):L).end()})},y.scaleBy=function(I,L,F,B){y.scaleTo(I,function(){var Y=this.__zoom.k,J=typeof L=="function"?L.apply(this,arguments):L;return Y*J},F,B)},y.scaleTo=function(I,L,F,B){y.transform(I,function(){var Y=n.apply(this,arguments),J=this.__zoom,ie=F==null?N(Y):typeof F=="function"?F.apply(this,arguments):F,re=J.invert(ie),ce=typeof L=="function"?L.apply(this,arguments):L;return t(v(C(J,ce),ie,re),Y,a)},F,B)},y.translateBy=function(I,L,F,B){y.transform(I,function(){return t(this.__zoom.translate(typeof L=="function"?L.apply(this,arguments):L,typeof F=="function"?F.apply(this,arguments):F),n.apply(this,arguments),a)},null,B)},y.translateTo=function(I,L,F,B,Y){y.transform(I,function(){var J=n.apply(this,arguments),ie=this.__zoom,re=B==null?N(J):typeof B=="function"?B.apply(this,arguments):B;return t(Zr.translate(re[0],re[1]).scale(ie.k).translate(typeof L=="function"?-L.apply(this,arguments):-L,typeof F=="function"?-F.apply(this,arguments):-F),J,a)},B,Y)};function C(I,L){return L=Math.max(i[0],Math.min(i[1],L)),L===I.k?I:new xn(L,I.x,I.y)}function v(I,L,F){var B=L[0]-F[0]*I.k,Y=L[1]-F[1]*I.k;return B===I.x&&Y===I.y?I:new xn(I.k,B,Y)}function N(I){return[(+I[0][0]+ +I[1][0])/2,(+I[0][1]+ +I[1][1])/2]}function E(I,L,F,B){I.on("start.zoom",function(){O(this,arguments).event(B).start()}).on("interrupt.zoom end.zoom",function(){O(this,arguments).event(B).end()}).tween("zoom",function(){var Y=this,J=arguments,ie=O(Y,J).event(B),re=n.apply(Y,J),ce=F==null?N(re):typeof F=="function"?F.apply(Y,J):F,Se=Math.max(re[1][0]-re[0][0],re[1][1]-re[0][1]),pe=Y.__zoom,ke=typeof L=="function"?L.apply(Y,J):L,_e=u(pe.invert(ce).concat(Se/pe.k),ke.invert(ce).concat(Se/ke.k));return function(we){if(we===1)we=ke;else{var ee=_e(we),ae=Se/ee[2];we=new xn(ae,ce[0]-ee[0]*ae,ce[1]-ee[1]*ae)}ie.zoom(null,we)}})}function O(I,L,F){return!F&&I.__zooming||new R(I,L)}function R(I,L){this.that=I,this.args=L,this.active=0,this.sourceEvent=null,this.extent=n.apply(I,L),this.taps=0}R.prototype={event:function(I){return I&&(this.sourceEvent=I),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(I,L){return this.mouse&&I!=="mouse"&&(this.mouse[1]=L.invert(this.mouse[0])),this.touch0&&I!=="touch"&&(this.touch0[1]=L.invert(this.touch0[0])),this.touch1&&I!=="touch"&&(this.touch1[1]=L.invert(this.touch1[0])),this.that.__zoom=L,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(I){var L=st(this.that).datum();d.call(I,this.that,new m0(I,{sourceEvent:this.sourceEvent,target:y,transform:this.that.__zoom,dispatch:d}),L)}};function D(I,...L){if(!e.apply(this,arguments))return;var F=O(this,L).event(I),B=this.__zoom,Y=Math.max(i[0],Math.min(i[1],B.k*Math.pow(2,o.apply(this,arguments)))),J=gt(I);if(F.wheel)(F.mouse[0][0]!==J[0]||F.mouse[0][1]!==J[1])&&(F.mouse[1]=B.invert(F.mouse[0]=J)),clearTimeout(F.wheel);else{if(B.k===Y)return;F.mouse=[J,B.invert(J)],Xr(this),F.start()}Qr(I),F.wheel=setTimeout(ie,w),F.zoom("mouse",t(v(C(B,Y),F.mouse[0],F.mouse[1]),F.extent,a));function ie(){F.wheel=null,F.end()}}function z(I,...L){if(p||!e.apply(this,arguments))return;var F=I.currentTarget,B=O(this,L,!0).event(I),Y=st(I.view).on("mousemove.zoom",ce,!0).on("mouseup.zoom",Se,!0),J=gt(I,F),ie=I.clientX,re=I.clientY;Al(I.view),rc(I),B.mouse=[J,this.__zoom.invert(J)],Xr(this),B.start();function ce(pe){if(Qr(pe),!B.moved){var ke=pe.clientX-ie,_e=pe.clientY-re;B.moved=ke*ke+_e*_e>h}B.event(pe).zoom("mouse",t(v(B.that.__zoom,B.mouse[0]=gt(pe,F),B.mouse[1]),B.extent,a))}function Se(pe){Y.on("mousemove.zoom mouseup.zoom",null),Ml(pe.view,B.moved),Qr(pe),B.event(pe).end()}}function oe(I,...L){if(e.apply(this,arguments)){var F=this.__zoom,B=gt(I.changedTouches?I.changedTouches[0]:I,this),Y=F.invert(B),J=F.k*(I.shiftKey?.5:2),ie=t(v(C(F,J),B,Y),n.apply(this,L),a);Qr(I),l>0?st(this).transition().duration(l).call(E,ie,B,I):st(this).call(y.transform,ie,B,I)}}function K(I,...L){if(e.apply(this,arguments)){var F=I.touches,B=F.length,Y=O(this,L,I.changedTouches.length===B).event(I),J,ie,re,ce;for(rc(I),ie=0;ie<B;++ie)re=F[ie],ce=gt(re,this),ce=[ce,this.__zoom.invert(ce),re.identifier],Y.touch0?!Y.touch1&&Y.touch0[2]!==ce[2]&&(Y.touch1=ce,Y.taps=0):(Y.touch0=ce,J=!0,Y.taps=1+!!f);f&&(f=clearTimeout(f)),J&&(Y.taps<2&&(m=ce[0],f=setTimeout(function(){f=null},g)),Xr(this),Y.start())}}function te(I,...L){if(this.__zooming){var F=O(this,L).event(I),B=I.changedTouches,Y=B.length,J,ie,re,ce;for(Qr(I),J=0;J<Y;++J)ie=B[J],re=gt(ie,this),F.touch0&&F.touch0[2]===ie.identifier?F.touch0[0]=re:F.touch1&&F.touch1[2]===ie.identifier&&(F.touch1[0]=re);if(ie=F.that.__zoom,F.touch1){var Se=F.touch0[0],pe=F.touch0[1],ke=F.touch1[0],_e=F.touch1[1],we=(we=ke[0]-Se[0])*we+(we=ke[1]-Se[1])*we,ee=(ee=_e[0]-pe[0])*ee+(ee=_e[1]-pe[1])*ee;ie=C(ie,Math.sqrt(we/ee)),re=[(Se[0]+ke[0])/2,(Se[1]+ke[1])/2],ce=[(pe[0]+_e[0])/2,(pe[1]+_e[1])/2]}else if(F.touch0)re=F.touch0[0],ce=F.touch0[1];else return;F.zoom("touch",t(v(ie,re,ce),F.extent,a))}}function Q(I,...L){if(this.__zooming){var F=O(this,L).event(I),B=I.changedTouches,Y=B.length,J,ie;for(rc(I),p&&clearTimeout(p),p=setTimeout(function(){p=null},g),J=0;J<Y;++J)ie=B[J],F.touch0&&F.touch0[2]===ie.identifier?delete F.touch0:F.touch1&&F.touch1[2]===ie.identifier&&delete F.touch1;if(F.touch1&&!F.touch0&&(F.touch0=F.touch1,delete F.touch1),F.touch0)F.touch0[1]=this.__zoom.invert(F.touch0[0]);else if(F.end(),F.taps===2&&(ie=gt(ie,this),Math.hypot(m[0]-ie[0],m[1]-ie[1])<b)){var re=st(this).on("dblclick.zoom");re&&re.apply(this,arguments)}}}return y.wheelDelta=function(I){return arguments.length?(o=typeof I=="function"?I:qs(+I),y):o},y.filter=function(I){return arguments.length?(e=typeof I=="function"?I:qs(!!I),y):e},y.touchable=function(I){return arguments.length?(r=typeof I=="function"?I:qs(!!I),y):r},y.extent=function(I){return arguments.length?(n=typeof I=="function"?I:qs([[+I[0][0],+I[0][1]],[+I[1][0],+I[1][1]]]),y):n},y.scaleExtent=function(I){return arguments.length?(i[0]=+I[0],i[1]=+I[1],y):[i[0],i[1]]},y.translateExtent=function(I){return arguments.length?(a[0][0]=+I[0][0],a[1][0]=+I[1][0],a[0][1]=+I[0][1],a[1][1]=+I[1][1],y):[[a[0][0],a[0][1]],[a[1][0],a[1][1]]]},y.constrain=function(I){return arguments.length?(t=I,y):t},y.duration=function(I){return arguments.length?(l=+I,y):l},y.interpolate=function(I){return arguments.length?(u=I,y):u},y.on=function(){var I=d.on.apply(d,arguments);return I===d?y:I},y.clickDistance=function(I){return arguments.length?(h=(I=+I)*I,y):Math.sqrt(h)},y.tapDistance=function(I){return arguments.length?(b=+I,y):b},y}var St={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:n,sourceHandle:t,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?t:o}", edge id: ${n}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},zo=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],dc=["Enter"," ","Escape"],pc={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:n,y:t})=>`Moved selected node ${e}. New position, x: ${n}, y: ${t}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},Vn;(function(e){e.Strict="strict",e.Loose="loose"})(Vn||(Vn={}));var kn;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(kn||(kn={}));var io;(function(e){e.Partial="partial",e.Full="full"})(io||(io={}));var fc={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},ln;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(ln||(ln={}));var Vo;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(Vo||(Vo={}));var ge;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(ge||(ge={}));var Mp={[ge.Left]:ge.Right,[ge.Right]:ge.Left,[ge.Top]:ge.Bottom,[ge.Bottom]:ge.Top},mc=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,qp=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),hc=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var ti=(e,n=[0,0])=>{let{width:t,height:o}=Ot(e),r=e.origin??n,i=t*r[0],a=o*r[1];return{x:e.position.x-i,y:e.position.y-a}},gc=(e,n={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let t=!1,o=e.reduce((r,i)=>{let a=typeof i=="string",l=!n.nodeLookup&&!a?i:void 0;return n.nodeLookup&&(l=a?n.nodeLookup.get(i):hc(i)?i:n.nodeLookup.get(i.id)),l?(t=!0,Xs(r,Ys(l,n.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return t?Qs(o):{x:0,y:0,width:0,height:0}},Bo=(e,n={})=>{let t={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(n.filter===void 0||n.filter(r))&&(t=Xs(t,Ys(r)),o=!0)}),o?Qs(t):{x:0,y:0,width:0,height:0}},Js=(e,n,[t,o,r]=[0,0,1],i=!1,a=!1)=>{let l=(n.x-t)/r,u=(n.y-o)/r,d=n.width/r,f=n.height/r,m=[];for(let p of e.values()){let{measured:g,selectable:w=!0,hidden:h=!1}=p;if(a&&!w||h)continue;let b=g.width??p.width??p.initialWidth??0,y=g.height??p.height??p.initialHeight??0,{x:C,y:v}=p.internals.positionAbsolute,N=Gp(l,u,d,f,C,v,b,y),E=b*y,O=i&&N>0;(!p.internals.handleBounds||O||N>=E||p.dragging)&&m.push(p)}return m},Wp=(e,n)=>{let t=new Set;return e.forEach(o=>{t.add(o.id)}),n.filter(o=>t.has(o.source)||t.has(o.target))};function v0(e,n){let t=new Map,o=n?.nodes?new Set(n.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(n?.includeHiddenNodes){let{width:a,height:l}=Ot(r);i=a>0&&l>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&t.set(r.id,r)}),t}async function Kp({nodes:e,width:n,height:t,panZoom:o,minZoom:r,maxZoom:i},a){if(e.size===0)return!0;let l=v0(e,a),u=Bo(l),d=oi(u,n,t,a?.minZoom??r,a?.maxZoom??i,a?.padding??.1);return await o.setViewport(d,{duration:a?.duration,ease:a?.ease,interpolate:a?.interpolate}),!0}function bc({nodeId:e,nextPosition:n,nodeLookup:t,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let a=t.get(e),l=a.parentId?t.get(a.parentId):void 0,{x:u,y:d}=l?l.internals.positionAbsolute:{x:0,y:0},f=a.origin??o,m=a.extent||r;if(a.extent==="parent"&&!a.expandParent)if(!l)i?.("005",St.error005());else{let{width:g,height:w}=Ot(l);g&&w&&(m=[[u,d],[u+g,d+w]])}else l&&lo(a.extent)&&(m=[[a.extent[0][0]+u,a.extent[0][1]+d],[a.extent[1][0]+u,a.extent[1][1]+d]]);let p=lo(m)?so(n,m,a.measured):n;return(a.measured.width===void 0||a.measured.height===void 0)&&i?.("015",St.error015()),{position:{x:p.x-u+(a.measured.width??0)*f[0],y:p.y-d+(a.measured.height??0)*f[1]},positionAbsolute:p}}async function Yp({nodesToRemove:e=[],edgesToRemove:n=[],nodes:t,edges:o,onBeforeDelete:r}){let i=new Set(e.map(p=>p.id)),a=[];for(let p of t){if(p.deletable===!1)continue;let g=i.has(p.id),w=!g&&p.parentId&&a.find(h=>h.id===p.parentId);(g||w)&&a.push(p)}let l=new Set(n.map(p=>p.id)),u=o.filter(p=>p.deletable!==!1),f=Wp(a,u);for(let p of u)l.has(p.id)&&!f.find(w=>w.id===p.id)&&f.push(p);if(!r)return{edges:f,nodes:a};let m=await r({nodes:a,edges:f});return typeof m=="boolean"?m?{edges:f,nodes:a}:{edges:[],nodes:[]}:m}var Fo=(e,n=0,t=1)=>Math.min(Math.max(e,n),t),so=(e={x:0,y:0},n,t)=>({x:Fo(e.x,n[0][0],n[1][0]-(t?.width??0)),y:Fo(e.y,n[0][1],n[1][1]-(t?.height??0))});function Jp(e,n,t){let{width:o,height:r}=Ot(t),{x:i,y:a}=t.internals.positionAbsolute;return so(e,[[i,a],[i+o,a+r]],n)}var Dp=(e,n,t)=>e<n?Fo(Math.abs(e-n),1,n)/n:e>t?-Fo(Math.abs(e-t),1,n)/n:0,Gs=(e,n,t=15,o=40)=>{let r=Dp(e.x,o,n.width-o)*t,i=Dp(e.y,o,n.height-o)*t;return[r,i]},Xs=(e,n)=>({x:Math.min(e.x,n.x),y:Math.min(e.y,n.y),x2:Math.max(e.x2,n.x2),y2:Math.max(e.y2,n.y2)}),uc=({x:e,y:n,width:t,height:o})=>({x:e,y:n,x2:e+t,y2:n+o}),Qs=({x:e,y:n,x2:t,y2:o})=>({x:e,y:n,width:t-e,height:o-n}),jo=(e,n=[0,0])=>{let{x:t,y:o}=hc(e)?e.internals.positionAbsolute:ti(e,n);return{x:t,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},Ys=(e,n=[0,0])=>{let{x:t,y:o}=hc(e)?e.internals.positionAbsolute:ti(e,n);return{x:t,y:o,x2:t+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},wc=(e,n)=>Qs(Xs(uc(e),uc(n))),Gp=(e,n,t,o,r,i,a,l)=>{let u=Math.max(0,Math.min(e+t,r+a)-Math.max(e,r)),d=Math.max(0,Math.min(n+o,i+l)-Math.max(n,i));return Math.ceil(u*d)},ni=(e,n)=>Gp(e.x,e.y,e.width,e.height,n.x,n.y,n.width,n.height),yc=e=>Tt(e.width)&&Tt(e.height)&&Tt(e.x)&&Tt(e.y),Tt=e=>!isNaN(e)&&isFinite(e),vc=(e,n)=>(t,o)=>{},Uo=(e,n=[1,1])=>({x:n[0]*Math.round(e.x/n[0]),y:n[1]*Math.round(e.y/n[1])}),qo=({x:e,y:n},[t,o,r],i=!1,a=[1,1])=>{let l={x:(e-t)/r,y:(n-o)/r};return i?Uo(l,a):l},ao=({x:e,y:n},[t,o,r])=>({x:e*r+t,y:n*r+o});function Lo(e,n){if(typeof e=="number")return Math.floor((n-n/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(t)}if(typeof e=="string"&&e.endsWith("%")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(n*t*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function x0(e,n,t){if(typeof e=="string"||typeof e=="number"){let o=Lo(e,t),r=Lo(e,n);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=Lo(e.top??e.y??0,t),r=Lo(e.bottom??e.y??0,t),i=Lo(e.left??e.x??0,n),a=Lo(e.right??e.x??0,n);return{top:o,right:a,bottom:r,left:i,x:i+a,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function k0(e,n,t,o,r,i){let{x:a,y:l}=ao(e,[n,t,o]),{x:u,y:d}=ao({x:e.x+e.width,y:e.y+e.height},[n,t,o]),f=r-u,m=i-d;return{left:Math.floor(a),top:Math.floor(l),right:Math.floor(f),bottom:Math.floor(m)}}var oi=(e,n,t,o,r,i)=>{let a=x0(i,n,t),l=(n-a.x)/e.width,u=(t-a.y)/e.height,d=Math.min(l,u),f=Fo(d,o,r),m=e.x+e.width/2,p=e.y+e.height/2,g=n/2-m*f,w=t/2-p*f,h=k0(e,g,w,f,n,t),b={left:Math.min(h.left-a.left,0),top:Math.min(h.top-a.top,0),right:Math.min(h.right-a.right,0),bottom:Math.min(h.bottom-a.bottom,0)};return{x:g-b.left+b.right,y:w-b.top+b.bottom,zoom:f}},Wo=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function lo(e){return e!=null&&e!=="parent"}function Ot(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function xc(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function kc(e,n={width:0,height:0},t,o,r){let i={...e},a=o.get(t);if(a){let l=a.origin||r;i.x+=a.internals.positionAbsolute.x-(n.width??0)*l[0],i.y+=a.internals.positionAbsolute.y-(n.height??0)*l[1]}return i}function Sc(e,n){if(e.size!==n.size)return!1;for(let t of e)if(!n.has(t))return!1;return!0}function Xp(){let e,n;return{promise:new Promise((o,r)=>{e=o,n=r}),resolve:e,reject:n}}function Qp(e){return{...pc,...e||{}}}function Nc(e){return e===null?null:e?"valid":"invalid"}function ei(e,{snapGrid:n=[0,0],snapToGrid:t=!1,transform:o,containerBounds:r}){let{x:i,y:a}=It(e),l=qo({x:i-(r?.left??0),y:a-(r?.top??0)},o),{x:u,y:d}=t?Uo(l,n):l;return{xSnapped:u,ySnapped:d,...l}}var Zs=e=>({width:e.offsetWidth,height:e.offsetHeight}),_c=e=>e?.getRootNode?.()||window?.document,S0=["INPUT","SELECT","TEXTAREA"];function Ec(e){let n=e.composedPath?.()?.[0]||e.target;return n?.nodeType!==1?!1:S0.includes(n.nodeName)||n.hasAttribute("contenteditable")||!!n.closest(".nokey")}var Cc=e=>"clientX"in e,It=(e,n)=>{let t=Cc(e),o=t?e.clientX:e.touches?.[0].clientX,r=t?e.clientY:e.touches?.[0].clientY;return{x:o-(n?.left??0),y:r-(n?.top??0)}},Pp=(e,n,t,o,r)=>{let i=n.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(a=>{let l=a.getBoundingClientRect();return{id:a.getAttribute("data-handleid"),type:e,nodeId:r,position:a.getAttribute("data-handlepos"),x:(l.left-t.left)/o,y:(l.top-t.top)/o,...Zs(a)}})};function ea({sourceX:e,sourceY:n,targetX:t,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:a,targetControlY:l}){let u=e*.125+r*.375+a*.375+t*.125,d=n*.125+i*.375+l*.375+o*.125,f=Math.abs(u-e),m=Math.abs(d-n);return[u,d,f,m]}function Ws(e,n){return e>=0?.5*e:n*25*Math.sqrt(-e)}function Rp({pos:e,x1:n,y1:t,x2:o,y2:r,c:i}){switch(e){case ge.Left:return[n-Ws(n-o,i),t];case ge.Right:return[n+Ws(o-n,i),t];case ge.Top:return[n,t-Ws(t-r,i)];case ge.Bottom:return[n,t+Ws(r-t,i)]}}function ta({sourceX:e,sourceY:n,sourcePosition:t=ge.Bottom,targetX:o,targetY:r,targetPosition:i=ge.Top,curvature:a=.25}){let[l,u]=Rp({pos:t,x1:e,y1:n,x2:o,y2:r,c:a}),[d,f]=Rp({pos:i,x1:o,y1:r,x2:e,y2:n,c:a}),[m,p,g,w]=ea({sourceX:e,sourceY:n,targetX:o,targetY:r,sourceControlX:l,sourceControlY:u,targetControlX:d,targetControlY:f});return[`M${e},${n} C${l},${u} ${d},${f} ${o},${r}`,m,p,g,w]}function Tc({sourceX:e,sourceY:n,targetX:t,targetY:o}){let r=Math.abs(t-e)/2,i=t<e?t+r:t-r,a=Math.abs(o-n)/2,l=o<n?o+a:o-a;return[i,l,r,a]}function Zp({sourceNode:e,targetNode:n,selected:t=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let a=r&&t?o+1e3:o,l=Math.max(e.parentId||r&&e.selected?e.internals.z:0,n.parentId||r&&n.selected?n.internals.z:0);return a+l}function ef({sourceNode:e,targetNode:n,width:t,height:o,transform:r}){let i=Xs(Ys(e),Ys(n));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let a={x:-r[0]/r[2],y:-r[1]/r[2],width:t/r[2],height:o/r[2]};return ni(a,Qs(i))>0}var N0=({source:e,sourceHandle:n,target:t,targetHandle:o})=>`xy-edge__${e}${n||""}-${t}${o||""}`,_0=(e,n)=>n.some(t=>t.source===e.source&&t.target===e.target&&(t.sourceHandle===e.sourceHandle||!t.sourceHandle&&!e.sourceHandle)&&(t.targetHandle===e.targetHandle||!t.targetHandle&&!e.targetHandle)),tf=(e,n,t={})=>{if(!e.source||!e.target)return t.onError?.("006",St.error006()),n;let o=t.getEdgeId||N0,r;return mc(e)?r={...e}:r={...e,id:o(e)},_0(r,n)?n:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,n.concat(r))};function na({sourceX:e,sourceY:n,targetX:t,targetY:o}){let[r,i,a,l]=Tc({sourceX:e,sourceY:n,targetX:t,targetY:o});return[`M ${e},${n}L ${t},${o}`,r,i,a,l]}var $p={[ge.Left]:{x:-1,y:0},[ge.Right]:{x:1,y:0},[ge.Top]:{x:0,y:-1},[ge.Bottom]:{x:0,y:1}},E0=({source:e,sourcePosition:n=ge.Bottom,target:t})=>n===ge.Left||n===ge.Right?e.x<t.x?{x:1,y:0}:{x:-1,y:0}:e.y<t.y?{x:0,y:1}:{x:0,y:-1},Hp=(e,n)=>Math.sqrt(Math.pow(n.x-e.x,2)+Math.pow(n.y-e.y,2)),C0=(e,n,t)=>e.x===n.x&&n.x===t.x&&(n.y-e.y)*(t.y-n.y)>=0||e.y===n.y&&n.y===t.y&&(n.x-e.x)*(t.x-n.x)>=0;function T0({source:e,sourcePosition:n=ge.Bottom,target:t,targetPosition:o=ge.Top,center:r,offset:i,stepPosition:a}){let l=$p[n],u=$p[o],d={x:e.x+l.x*i,y:e.y+l.y*i},f={x:t.x+u.x*i,y:t.y+u.y*i},m=E0({source:d,sourcePosition:n,target:f}),p=m.x!==0?"x":"y",g=m[p],w=[],h,b,y={x:0,y:0},C={x:0,y:0},[,,v,N]=Tc({sourceX:e.x,sourceY:e.y,targetX:t.x,targetY:t.y});if(l[p]*u[p]===-1){p==="x"?(h=r.x??d.x+(f.x-d.x)*a,b=r.y??(d.y+f.y)/2):(h=r.x??(d.x+f.x)/2,b=r.y??d.y+(f.y-d.y)*a);let D=[{x:h,y:d.y},{x:h,y:f.y}],z=[{x:d.x,y:b},{x:f.x,y:b}];l[p]===g?w=p==="x"?D:z:w=p==="x"?z:D}else{let D=[{x:d.x,y:f.y}],z=[{x:f.x,y:d.y}];if(p==="x"?w=l.x===g?z:D:w=l.y===g?D:z,n===o){let I=Math.abs(e[p]-t[p]);if(I<=i){let L=Math.min(i-1,i-I);l[p]===g?y[p]=(d[p]>e[p]?-1:1)*L:C[p]=(f[p]>t[p]?-1:1)*L}}if(n!==o){let I=p==="x"?"y":"x",L=l[p]===u[I],F=d[I]>f[I],B=d[I]<f[I];(l[p]===1&&(!L&&F||L&&B)||l[p]!==1&&(!L&&B||L&&F))&&(w=p==="x"?D:z)}let oe={x:d.x+y.x,y:d.y+y.y},K={x:f.x+C.x,y:f.y+C.y},te=Math.max(Math.abs(oe.x-w[0].x),Math.abs(K.x-w[0].x)),Q=Math.max(Math.abs(oe.y-w[0].y),Math.abs(K.y-w[0].y));te>=Q?(h=(oe.x+K.x)/2,b=w[0].y):(h=w[0].x,b=(oe.y+K.y)/2)}let E={x:d.x+y.x,y:d.y+y.y},O={x:f.x+C.x,y:f.y+C.y},R=[];for(let D of[e,E,...w,O,t]){let[z,oe]=R.slice(-2);oe&&C0(z,oe,D)&&R.pop(),R.push(D)}return[R,h,b,v,N]}function I0(e,n,t,o){let r=Math.min(Hp(e,n)/2,Hp(n,t)/2,o),{x:i,y:a}=n;if(e.x===i&&i===t.x||e.y===a&&a===t.y)return`L${i} ${a}`;if(e.y===a){let d=e.x<t.x?-1:1,f=e.y<t.y?1:-1;return`L ${i+r*d},${a}Q ${i},${a} ${i},${a+r*f}`}let l=e.x<t.x?1:-1,u=e.y<t.y?-1:1;return`L ${i},${a+r*u}Q ${i},${a} ${i+r*l},${a}`}function ri({sourceX:e,sourceY:n,sourcePosition:t=ge.Bottom,targetX:o,targetY:r,targetPosition:i=ge.Top,borderRadius:a=5,centerX:l,centerY:u,offset:d=20,stepPosition:f=.5}){let[m,p,g,w,h]=T0({source:{x:e,y:n},sourcePosition:t,target:{x:o,y:r},targetPosition:i,center:{x:l,y:u},offset:d,stepPosition:f}),b=`M${m[0].x} ${m[0].y}`;for(let y=1;y<m.length-1;y++)b+=I0(m[y-1],m[y],m[y+1],a);return b+=`L${m[m.length-1].x} ${m[m.length-1].y}`,[b,p,g,w,h]}function Lp(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function nf(e){let{sourceNode:n,targetNode:t}=e;if(!Lp(n)||!Lp(t))return null;let o=n.internals.handleBounds||Vp(n.handles),r=t.internals.handleBounds||Vp(t.handles),i=Fp(o?.source??[],e.sourceHandle),a=Fp(e.connectionMode===Vn.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!a)return e.onError?.("008",St.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let l=i?.position||ge.Bottom,u=a?.position||ge.Top,d=Fn(n,i,l),f=Fn(t,a,u);return{sourceX:d.x,sourceY:d.y,targetX:f.x,targetY:f.y,sourcePosition:l,targetPosition:u}}function Vp(e){if(!e)return null;let n=[],t=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?n.push(o):o.type==="target"&&t.push(o);return{source:n,target:t}}function Fn(e,n,t=ge.Left,o=!1){let r=(n?.x??0)+e.internals.positionAbsolute.x,i=(n?.y??0)+e.internals.positionAbsolute.y,{width:a,height:l}=n??Ot(e);if(o)return{x:r+a/2,y:i+l/2};switch(n?.position??t){case ge.Top:return{x:r+a/2,y:i};case ge.Right:return{x:r+a,y:i+l/2};case ge.Bottom:return{x:r+a/2,y:i+l};case ge.Left:return{x:r,y:i+l/2}}}function Fp(e,n){return e&&(n?e.find(t=>t.id===n):e[0])||null}function oa(e,n){return e?typeof e=="string"?e:`${n?`${n}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function of(e,{id:n,defaultColor:t,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((a,l)=>([l.markerStart||o,l.markerEnd||r].forEach(u=>{if(u&&typeof u=="object"){let d=oa(u,n);i.has(d)||(a.push({id:d,color:u.color||t,...u}),i.add(d))}}),a),[]).sort((a,l)=>a.id.localeCompare(l.id))}var rf=1e3,O0=10,Ic={nodeOrigin:[0,0],nodeExtent:zo,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},A0={...Ic,checkEquality:!0};function Oc(e,n){let t={...e};for(let o in n)n[o]!==void 0&&(t[o]=n[o]);return t}function sf(e,n,t){let o=Oc(Ic,t);for(let r of e.values())if(r.parentId)Mc(r,e,n,o);else{let i=ti(r,o.nodeOrigin),a=lo(r.extent)?r.extent:o.nodeExtent,l=so(i,a,Ot(r));r.internals.positionAbsolute=l}}function M0(e,n){if(!e.handles)return e.measured?n?.internals.handleBounds:void 0;let t=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?t.push(i):r.type==="target"&&o.push(i)}return{source:t,target:o}}function Ac(e){return e==="manual"}function ra(e,n,t,o={}){let r=Oc(A0,o),i={i:0},a=new Map(n),l=r?.elevateNodesOnSelect&&!Ac(r.zIndexMode)?rf:0,u=e.length>0,d=!1;n.clear(),t.clear();for(let f of e){let m=a.get(f.id);if(r.checkEquality&&f===m?.internals.userNode)n.set(f.id,m);else{let p=ti(f,r.nodeOrigin),g=lo(f.extent)?f.extent:r.nodeExtent,w=so(p,g,Ot(f));m={...r.defaults,...f,measured:{width:f.measured?.width,height:f.measured?.height},internals:{positionAbsolute:w,handleBounds:M0(f,m),z:af(f,l,r.zIndexMode),userNode:f}},n.set(f.id,m)}(m.measured===void 0||m.measured.width===void 0||m.measured.height===void 0)&&!m.hidden&&(u=!1),f.parentId&&Mc(m,n,t,o,i),d||(d=f.selected??!1)}return{nodesInitialized:u,hasSelectedNodes:d}}function D0(e,n){if(!e.parentId)return;let t=n.get(e.parentId);t?t.set(e.id,e):n.set(e.parentId,new Map([[e.id,e]]))}function Mc(e,n,t,o,r){let{elevateNodesOnSelect:i,nodeOrigin:a,nodeExtent:l,zIndexMode:u}=Oc(Ic,o),d=e.parentId,f=n.get(d);if(!f){console.warn(`Parent node ${d} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}D0(e,t),r&&!f.parentId&&f.internals.rootParentIndex===void 0&&u==="auto"&&(f.internals.rootParentIndex=++r.i,f.internals.z=f.internals.z+r.i*O0),r&&f.internals.rootParentIndex!==void 0&&(r.i=f.internals.rootParentIndex);let m=i&&!Ac(u)?rf:0,{x:p,y:g,z:w}=P0(e,f,a,l,m,u),{positionAbsolute:h}=e.internals,b=p!==h.x||g!==h.y;(b||w!==e.internals.z)&&n.set(e.id,{...e,internals:{...e.internals,positionAbsolute:b?{x:p,y:g}:h,z:w}})}function af(e,n,t){let o=Tt(e.zIndex)?e.zIndex:0;return Ac(t)?o:o+(e.selected?n:0)}function P0(e,n,t,o,r,i){let{x:a,y:l}=n.internals.positionAbsolute,u=Ot(e),d=ti(e,t),f=lo(e.extent)?so(d,e.extent,u):d,m=so({x:a+f.x,y:l+f.y},o,u);e.extent==="parent"&&(m=Jp(m,u,n));let p=af(e,r,i),g=n.internals.z??0;return{x:m.x,y:m.y,z:g>=p?g+1:p}}function ia(e,n,t,o=[0,0]){let r=[],i=new Map;for(let a of e){let l=n.get(a.parentId);if(!l)continue;let u=i.get(a.parentId)?.expandedRect??jo(l),d=wc(u,a.rect);i.set(a.parentId,{expandedRect:d,parent:l})}return i.size>0&&i.forEach(({expandedRect:a,parent:l},u)=>{let d=l.internals.positionAbsolute,f=Ot(l),m=l.origin??o,p=a.x<d.x?Math.round(Math.abs(d.x-a.x)):0,g=a.y<d.y?Math.round(Math.abs(d.y-a.y)):0,w=Math.max(f.width,Math.round(a.width)),h=Math.max(f.height,Math.round(a.height)),b=(w-f.width)*m[0],y=(h-f.height)*m[1];(p>0||g>0||b||y)&&(r.push({id:u,type:"position",position:{x:l.position.x-p+b,y:l.position.y-g+y}}),t.get(u)?.forEach(C=>{e.some(v=>v.id===C.id)||r.push({id:C.id,type:"position",position:{x:C.position.x+p,y:C.position.y+g}})})),(f.width<a.width||f.height<a.height||p||g)&&r.push({id:u,type:"dimensions",setAttributes:!0,dimensions:{width:w+(p?m[0]*p-b:0),height:h+(g?m[1]*g-y:0)}})}),r}function lf(e,n,t,o,r,i,a){let l=o?.querySelector(".xyflow__viewport"),u=!1;if(!l)return{changes:[],updatedInternals:u};let d=[],f=window.getComputedStyle(l),{m22:m}=new window.DOMMatrixReadOnly(f.transform),p=[];for(let g of e.values()){let w=n.get(g.id);if(!w)continue;if(w.hidden){n.set(w.id,{...w,internals:{...w.internals,handleBounds:void 0}}),u=!0;continue}let h=Zs(g.nodeElement),b=w.measured.width!==h.width||w.measured.height!==h.height;if(!!(h.width&&h.height&&(b||!w.internals.handleBounds||g.force))){let C=g.nodeElement.getBoundingClientRect(),v=lo(w.extent)?w.extent:i,{positionAbsolute:N}=w.internals;if(w.parentId&&w.extent==="parent"){let O=n.get(w.parentId);O&&(N=Jp(N,h,O))}else v&&(N=so(N,v,h));let E={...w,measured:h,internals:{...w.internals,positionAbsolute:N,handleBounds:{source:Pp("source",g.nodeElement,C,m,w.id),target:Pp("target",g.nodeElement,C,m,w.id)}}};n.set(w.id,E),w.parentId&&Mc(E,n,t,{nodeOrigin:r,zIndexMode:a}),u=!0,b&&(d.push({id:w.id,type:"dimensions",dimensions:h}),w.expandParent&&w.parentId&&p.push({id:w.id,parentId:w.parentId,rect:jo(E,r)}))}}if(p.length>0){let g=ia(p,n,t,r);d.push(...g)}return{changes:d,updatedInternals:u}}async function cf({delta:e,panZoom:n,transform:t,translateExtent:o,width:r,height:i}){if(!n||!e.x&&!e.y)return!1;let a=await n.setViewportConstrained({x:t[0]+e.x,y:t[1]+e.y,zoom:t[2]},[[0,0],[r,i]],o);return!!a&&(a.x!==t[0]||a.y!==t[1]||a.k!==t[2])}function zp(e,n,t,o,r,i){let a=r,l=o.get(a)||new Map;o.set(a,l.set(t,n)),a=`${r}-${e}`;let u=o.get(a)||new Map;if(o.set(a,u.set(t,n)),i){a=`${r}-${e}-${i}`;let d=o.get(a)||new Map;o.set(a,d.set(t,n))}}function Dc(e,n,t){e.clear(),n.clear();for(let o of t){let{source:r,target:i,sourceHandle:a=null,targetHandle:l=null}=o,u={edgeId:o.id,source:r,target:i,sourceHandle:a,targetHandle:l},d=`${r}-${a}--${i}-${l}`,f=`${i}-${l}--${r}-${a}`;zp("source",u,f,e,r,a),zp("target",u,d,e,i,l),n.set(o.id,o)}}function uf(e,n){if(!e.parentId)return!1;let t=n.get(e.parentId);return t?t.selected?!0:uf(t,n):!1}function Bp(e,n,t){let o=e;do{if(o?.matches?.(n))return!0;if(o===t)return!1;o=o?.parentElement}while(o);return!1}function R0(e,n,t,o,r){let i=new Map;for(let[a,l]of e)if((r?l.id===o:l.selected||l.id===o)&&(r||!l.parentId||!uf(l,e))&&(l.draggable||n&&typeof l.draggable>"u")){let d=e.get(a);d&&i.set(a,{id:a,position:d.position||{x:0,y:0},distance:{x:t.x-d.internals.positionAbsolute.x,y:t.y-d.internals.positionAbsolute.y},extent:d.extent,parentId:d.parentId,origin:d.origin,expandParent:d.expandParent,internals:{positionAbsolute:d.internals.positionAbsolute||{x:0,y:0}},measured:{width:d.measured.width??0,height:d.measured.height??0}})}return i}function ac({nodeId:e,dragItems:n,nodeLookup:t,dragging:o=!0}){let r=[];for(let[a,l]of n){let u=t.get(a)?.internals.userNode;u&&r.push({...u,position:l.position,dragging:o})}if(!e)return[r[0],r];let i=t.get(e)?.internals.userNode;return[i?{...i,position:n.get(e)?.position||i.position,dragging:o}:r[0],r]}function $0({dragItems:e,snapGrid:n,x:t,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:t-r.distance.x,y:o-r.distance.y},a=Uo(i,n);return{x:a.x-i.x,y:a.y-i.y}}function df({onNodeMouseDown:e,getStoreItems:n,onDragStart:t,onDrag:o,onDragStop:r}){let i={x:null,y:null},a=0,l=new Map,u=!1,d={x:0,y:0},f=null,m=!1,p=null,g=!1,w=!1,h=null;function b({noDragClassName:C,handleSelector:v,domNode:N,isSelectable:E,nodeId:O,nodeClickDistance:R=0}){p=st(N);function D({x:te,y:Q}){let{nodeLookup:I,nodeExtent:L,snapGrid:F,snapToGrid:B,nodeOrigin:Y,onNodeDrag:J,onSelectionDrag:ie,onError:re,updateNodePositions:ce}=n();i={x:te,y:Q};let Se=!1,pe=l.size>1,ke=pe&&L?uc(Bo(l)):null,_e=pe&&B?$0({dragItems:l,snapGrid:F,x:te,y:Q}):null;for(let[we,ee]of l){if(!I.has(we))continue;let ae={x:te-ee.distance.x,y:Q-ee.distance.y};B&&(ae=_e?{x:Math.round(ae.x+_e.x),y:Math.round(ae.y+_e.y)}:Uo(ae,F));let ye=null;if(pe&&L&&!ee.extent&&ke){let{positionAbsolute:de}=ee.internals,ve=de.x-ke.x+L[0][0],Ne=de.x+ee.measured.width-ke.x2+L[1][0],Ie=de.y-ke.y+L[0][1],Re=de.y+ee.measured.height-ke.y2+L[1][1];ye=[[ve,Ie],[Ne,Re]]}let{position:xe,positionAbsolute:fe}=bc({nodeId:we,nextPosition:ae,nodeLookup:I,nodeExtent:ye||L,nodeOrigin:Y,onError:re});Se=Se||ee.position.x!==xe.x||ee.position.y!==xe.y,ee.position=xe,ee.internals.positionAbsolute=fe}if(w=w||Se,!!Se&&(ce(l,!0),h&&(o||J||!O&&ie))){let[we,ee]=ac({nodeId:O,dragItems:l,nodeLookup:I});o?.(h,l,we,ee),J?.(h,we,ee),O||ie?.(h,ee)}}async function z(){if(!f)return;let{transform:te,panBy:Q,autoPanSpeed:I,autoPanOnNodeDrag:L}=n();if(!L){u=!1,cancelAnimationFrame(a);return}let[F,B]=Gs(d,f,I);(F!==0||B!==0)&&(i.x=(i.x??0)-F/te[2],i.y=(i.y??0)-B/te[2],await Q({x:F,y:B})&&D(i)),a=requestAnimationFrame(z)}function oe(te){let{nodeLookup:Q,multiSelectionActive:I,nodesDraggable:L,transform:F,snapGrid:B,snapToGrid:Y,selectNodesOnDrag:J,onNodeDragStart:ie,onSelectionDragStart:re,unselectNodesAndEdges:ce}=n();m=!0;let Se=!!O&&!I&&!Q.get(O)?.selected;(!J||!E)&&!I&&O&&(Q.get(O)?.selected||ce()),E&&J&&O&&e?.(O);let pe=ei(te.sourceEvent,{transform:F,snapGrid:B,snapToGrid:Y,containerBounds:f});if(i=pe,l=R0(Q,L,pe,O,Se),l.size>0&&(t||ie||!O&&re)){let[ke,_e]=ac({nodeId:O,dragItems:l,nodeLookup:Q});t?.(te.sourceEvent,l,ke,_e),ie?.(te.sourceEvent,ke,_e),O||re?.(te.sourceEvent,_e)}}let K=Dl().clickDistance(R).on("start",te=>{let{domNode:Q,nodeDragThreshold:I,transform:L,snapGrid:F,snapToGrid:B}=n();f=Q?.getBoundingClientRect()||null,g=!1,w=!1,h=te.sourceEvent,I===0&&oe(te),i=ei(te.sourceEvent,{transform:L,snapGrid:F,snapToGrid:B,containerBounds:f}),d=It(te.sourceEvent,f)}).on("drag",te=>{let{autoPanOnNodeDrag:Q,transform:I,snapGrid:L,snapToGrid:F,nodeDragThreshold:B,nodeLookup:Y}=n(),J=ei(te.sourceEvent,{transform:I,snapGrid:L,snapToGrid:F,containerBounds:f});if(h=te.sourceEvent,(te.sourceEvent.type==="touchmove"&&te.sourceEvent.touches.length>1||O&&!Y.has(O))&&(g=!0),!g){if(!u&&Q&&m&&(u=!0,z()),!m){let ie=It(te.sourceEvent,f),re=ie.x-d.x,ce=ie.y-d.y;Math.sqrt(re*re+ce*ce)>B&&oe(te)}(i.x!==J.xSnapped||i.y!==J.ySnapped)&&l&&m&&(d=It(te.sourceEvent,f),D(J))}}).on("end",te=>{if(!m||g){g&&l.size>0&&n().updateNodePositions(l,!1);return}if(u=!1,m=!1,cancelAnimationFrame(a),l.size>0){let{nodeLookup:Q,updateNodePositions:I,onNodeDragStop:L,onSelectionDragStop:F}=n();if(w&&(I(l,!1),w=!1),r||L||!O&&F){let[B,Y]=ac({nodeId:O,dragItems:l,nodeLookup:Q,dragging:!1});r?.(te.sourceEvent,l,B,Y),L?.(te.sourceEvent,B,Y),O||F?.(te.sourceEvent,Y)}}}).filter(te=>{let Q=te.target;return!te.button&&(!C||!Bp(Q,`.${C}`,N))&&(!v||Bp(Q,v,N))});p.call(K)}function y(){p?.on(".drag",null)}return{update:b,destroy:y}}function H0(e,n,t){let o=[],r={x:e.x-t,y:e.y-t,width:t*2,height:t*2};for(let i of n.values())ni(r,jo(i))>0&&o.push(i);return o}var L0=250;function V0(e,n,t,o){let r=[],i=1/0,a=H0(e,t,n+L0);for(let l of a){let u=[...l.internals.handleBounds?.source??[],...l.internals.handleBounds?.target??[]];for(let d of u){if(o.nodeId===d.nodeId&&o.type===d.type&&o.id===d.id)continue;let{x:f,y:m}=Fn(l,d,d.position,!0),p=Math.sqrt(Math.pow(f-e.x,2)+Math.pow(m-e.y,2));p>n||(p<i?(r=[{...d,x:f,y:m}],i=p):p===i&&r.push({...d,x:f,y:m}))}}if(!r.length)return null;if(r.length>1){let l=o.type==="source"?"target":"source";return r.find(u=>u.type===l)??r[0]}return r[0]}function pf(e,n,t,o,r,i=!1){let a=o.get(e);if(!a)return null;let l=r==="strict"?a.internals.handleBounds?.[n]:[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]],u=(t?l?.find(d=>d.id===t):l?.[0])??null;return u&&i?{...u,...Fn(a,u,u.position,!0)}:u}function ff(e,n){return e||(n?.classList.contains("target")?"target":n?.classList.contains("source")?"source":null)}function F0(e,n){let t=null;return n?t=!0:e&&!n&&(t=!1),t}var mf=()=>!0;function z0(e,{connectionMode:n,connectionRadius:t,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:a,domNode:l,nodeLookup:u,lib:d,autoPanOnConnect:f,flowId:m,panBy:p,cancelConnection:g,onConnectStart:w,onConnect:h,onConnectEnd:b,isValidConnection:y=mf,onReconnectEnd:C,updateConnection:v,getTransform:N,getFromHandle:E,autoPanSpeed:O,dragThreshold:R=1,handleDomNode:D}){let z=_c(e.target),oe=0,K,{x:te,y:Q}=It(e),I=ff(i,D),L=l?.getBoundingClientRect(),F=!1;if(!L||!I)return;let B=pf(r,I,o,u,n);if(!B)return;let Y=It(e,L),J=!1,ie=null,re=!1,ce=null;function Se(){if(!f||!L)return;let[xe,fe]=Gs(Y,L,O);p({x:xe,y:fe}),oe=requestAnimationFrame(Se)}let pe={...B,nodeId:r,type:I,position:B.position},ke=u.get(r),we={inProgress:!0,isValid:null,from:Fn(ke,pe,ge.Left,!0),fromHandle:pe,fromPosition:pe.position,fromNode:ke,to:Y,toHandle:null,toPosition:Mp[pe.position],toNode:null,pointer:Y};function ee(){F=!0,v(we),w?.(e,{nodeId:r,handleId:o,handleType:I})}R===0&&ee();function ae(xe){if(!F){let{x:Re,y:Nt}=It(xe),ct=Re-te,Xe=Nt-Q;if(!(ct*ct+Xe*Xe>R*R))return;ee()}if(!E()||!pe){ye(xe);return}let fe=N();Y=It(xe,L),K=V0(qo(Y,fe,!1,[1,1]),t,u,pe),J||(Se(),J=!0);let de=hf(xe,{handle:K,connectionMode:n,fromNodeId:r,fromHandleId:o,fromType:a?"target":"source",isValidConnection:y,doc:z,lib:d,flowId:m,nodeLookup:u});ce=de.handleDomNode,ie=de.connection,re=F0(!!K,de.isValid);let ve=u.get(r),Ne=ve?Fn(ve,pe,ge.Left,!0):we.from,Ie={...we,from:Ne,isValid:re,to:de.toHandle&&re?ao({x:de.toHandle.x,y:de.toHandle.y},fe):Y,toHandle:de.toHandle,toPosition:re&&de.toHandle?de.toHandle.position:Mp[pe.position],toNode:de.toHandle?u.get(de.toHandle.nodeId):null,pointer:Y};v(Ie),we=Ie}function ye(xe){if(!("touches"in xe&&xe.touches.length>0)){if(F){(K||ce)&&ie&&re&&h?.(ie);let{inProgress:fe,...de}=we,ve={...de,toPosition:we.toHandle?we.toPosition:null};b?.(xe,ve),i&&C?.(xe,ve)}g(),cancelAnimationFrame(oe),J=!1,re=!1,ie=null,ce=null,z.removeEventListener("mousemove",ae),z.removeEventListener("mouseup",ye),z.removeEventListener("touchmove",ae),z.removeEventListener("touchend",ye)}}z.addEventListener("mousemove",ae),z.addEventListener("mouseup",ye),z.addEventListener("touchmove",ae),z.addEventListener("touchend",ye)}function hf(e,{handle:n,connectionMode:t,fromNodeId:o,fromHandleId:r,fromType:i,doc:a,lib:l,flowId:u,isValidConnection:d=mf,nodeLookup:f}){let m=i==="target",p=n?a.querySelector(`.${l}-flow__handle[data-id="${u}-${n?.nodeId}-${n?.id}-${n?.type}"]`):null,{x:g,y:w}=It(e),h=a.elementFromPoint(g,w),b=h?.classList.contains(`${l}-flow__handle`)?h:p,y={handleDomNode:b,isValid:!1,connection:null,toHandle:null};if(b){let C=ff(void 0,b),v=b.getAttribute("data-nodeid"),N=b.getAttribute("data-handleid"),E=b.classList.contains("connectable"),O=b.classList.contains("connectableend");if(!v||!C)return y;let R={source:m?v:o,sourceHandle:m?N:r,target:m?o:v,targetHandle:m?r:N};y.connection=R;let z=E&&O&&(t===Vn.Strict?m&&C==="source"||!m&&C==="target":v!==o||N!==r);y.isValid=z&&d(R),y.toHandle=pf(v,C,N,f,t,!0)}return y}var sa={onPointerDown:z0,isValid:hf};function gf({domNode:e,panZoom:n,getTransform:t,getViewScale:o}){let r=st(e);function i({translateExtent:l,width:u,height:d,zoomStep:f=1,pannable:m=!0,zoomable:p=!0,inversePan:g=!1}){let w=v=>{if(v.sourceEvent.type!=="wheel"||!n)return;let N=t(),E=v.sourceEvent.ctrlKey&&Wo()?10:1,O=-v.sourceEvent.deltaY*(v.sourceEvent.deltaMode===1?.05:v.sourceEvent.deltaMode?1:.002)*f,R=N[2]*Math.pow(2,O*E);n.scaleTo(R)},h=[0,0],b=v=>{(v.sourceEvent.type==="mousedown"||v.sourceEvent.type==="touchstart")&&(h=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY])},y=v=>{let N=t();if(v.sourceEvent.type!=="mousemove"&&v.sourceEvent.type!=="touchmove"||!n)return;let E=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY],O=[E[0]-h[0],E[1]-h[1]];h=E;let R=o()*Math.max(N[2],Math.log(N[2]))*(g?-1:1),D={x:N[0]-O[0]*R,y:N[1]-O[1]*R},z=[[0,0],[u,d]];n.setViewportConstrained({x:D.x,y:D.y,zoom:N[2]},z,l)},C=sc().on("start",b).on("zoom",m?y:null).on("zoom.wheel",p?w:null);r.call(C,{})}function a(){r.on("zoom",null)}return{update:i,destroy:a,pointer:gt}}var aa=e=>({x:e.x,y:e.y,zoom:e.k}),lc=({x:e,y:n,zoom:t})=>Zr.translate(e,n).scale(t),Ln=(e,n)=>e.target.closest(`.${n}`),bf=(e,n)=>n===2&&Array.isArray(e)&&e.includes(2),B0=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,cc=(e,n=0,t=B0,o=()=>{})=>{let r=typeof n=="number"&&n>0;return r||o(),r?e.transition().duration(n).ease(t).on("end",o):e},wf=e=>{let n=e.ctrlKey&&Wo()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*n};function j0({zoomPanValues:e,noWheelClassName:n,d3Selection:t,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:a,onPanZoomStart:l,onPanZoom:u,onPanZoomEnd:d}){return f=>{if(Ln(f,n))return f.ctrlKey&&f.preventDefault(),!1;f.preventDefault(),f.stopImmediatePropagation();let m=t.property("__zoom").k||1;if(f.ctrlKey&&a){let b=gt(f),y=wf(f),C=m*Math.pow(2,y);o.scaleTo(t,C,b,f);return}let p=f.deltaMode===1?20:1,g=r===kn.Vertical?0:f.deltaX*p,w=r===kn.Horizontal?0:f.deltaY*p;!Wo()&&f.shiftKey&&r!==kn.Vertical&&(g=f.deltaY*p,w=0),o.translateBy(t,-(g/m)*i,-(w/m)*i,{internal:!0});let h=aa(t.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?u?.(f,h):(e.isPanScrolling=!0,l?.(f,h)),e.panScrollTimeout=setTimeout(()=>{d?.(f,h),e.isPanScrolling=!1},150)}}function U0({noWheelClassName:e,preventScrolling:n,d3ZoomHandler:t}){return function(o,r){let i=o.type==="wheel",a=!n&&i&&!o.ctrlKey,l=Ln(o,e);if(o.ctrlKey&&i&&l&&o.preventDefault(),a||l)return null;o.preventDefault(),t.call(this,o,r)}}function q0({zoomPanValues:e,onDraggingChange:n,onPanZoomStart:t}){return o=>{if(o.sourceEvent?.internal)return;let r=aa(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&n(!0),t&&t?.(o.sourceEvent,r)}}function W0({zoomPanValues:e,panOnDrag:n,onPaneContextMenu:t,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(t&&bf(n,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,aa(i.transform))}}function K0({zoomPanValues:e,panOnDrag:n,panOnScroll:t,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return a=>{if(!a.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&bf(n,e.mouseButton??0)&&!e.usedRightMouseButton&&a.sourceEvent&&i(a.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let l=aa(a.transform);e.prevViewport=l,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(a.sourceEvent,l)},t?150:0)}}}function Y0({panActivationKeyPressed:e,zoomActivationKeyPressed:n,zoomOnScroll:t,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:a,userSelectionActive:l,noWheelClassName:u,noPanClassName:d,lib:f,connectionInProgress:m}){return p=>{let g=n||t,w=o&&p.ctrlKey,h=p.type==="wheel";if(p.button===1&&p.type==="mousedown"&&(Ln(p,`${f}-flow__node`)||Ln(p,`${f}-flow__edge`)||Ln(p,`${f}-flow__selection`)||Ln(p,`${f}-flow__nodesselection`)))return!0;if(!r&&!g&&!i&&!a&&!o||l||m&&!h||Ln(p,u)&&h||Ln(p,d)&&(!h||i&&h&&!n)||!o&&p.ctrlKey&&h)return!1;if(!o&&p.type==="touchstart"&&p.touches?.length>1)return p.preventDefault(),!1;if(!g&&!i&&!w&&h||!r&&(p.type==="mousedown"||p.type==="touchstart")||Array.isArray(r)&&!r.includes(p.button)&&p.type==="mousedown")return!1;let b=Array.isArray(r)&&r.includes(p.button)||!p.button||p.button<=1;return(!p.ctrlKey||h||e)&&b}}function yf({domNode:e,minZoom:n,maxZoom:t,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:a,onPanZoomEnd:l,onDraggingChange:u}){let d={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},f=e.getBoundingClientRect(),m=[[0,0],[f.width,f.height]],p=typeof ResizeObserver<"u"?new ResizeObserver(Q=>{let I=Q[0];I?.contentRect&&(m=[[0,0],[I.contentRect.width,I.contentRect.height]])}):null;p?.observe(e);let g=sc().extent(()=>m).scaleExtent([n,t]).translateExtent(o),w=st(e).call(g);N({x:r.x,y:r.y,zoom:Fo(r.zoom,n,t)},[[0,0],[f.width,f.height]],o);let h=w.on("wheel.zoom"),b=w.on("dblclick.zoom");g.wheelDelta(wf);async function y(Q,I){return w?new Promise(L=>{g?.interpolate(I?.interpolate==="linear"?Po:Ro).transform(cc(w,I?.duration,I?.ease,()=>L(!0)),Q)}):!1}function C({noWheelClassName:Q,noPanClassName:I,onPaneContextMenu:L,userSelectionActive:F,panOnScroll:B,panOnDrag:Y,panOnScrollMode:J,panOnScrollSpeed:ie,preventScrolling:re,zoomOnPinch:ce,zoomOnScroll:Se,zoomOnDoubleClick:pe,panActivationKeyPressed:ke=!1,zoomActivationKeyPressed:_e,lib:we,onTransformChange:ee,connectionInProgress:ae,paneClickDistance:ye,selectionOnDrag:xe}){F&&!d.isZoomingOrPanning&&g.on("zoom",null);let fe=B&&!_e&&!F;g.clickDistance(xe?1/0:!Tt(ye)||ye<0?0:ye);let de=fe?j0({zoomPanValues:d,noWheelClassName:Q,d3Selection:w,d3Zoom:g,panOnScrollMode:J,panOnScrollSpeed:ie,zoomOnPinch:ce,onPanZoomStart:a,onPanZoom:i,onPanZoomEnd:l}):U0({noWheelClassName:Q,preventScrolling:re,d3ZoomHandler:h});w.on("wheel.zoom",de,{passive:!1});let ve=q0({zoomPanValues:d,onDraggingChange:u,onPanZoomStart:a});g.on("start",ve);let Ne=W0({zoomPanValues:d,panOnDrag:Y,onPaneContextMenu:!!L,onPanZoom:i,onTransformChange:ee});g.on("zoom",Ne);let Ie=K0({zoomPanValues:d,panOnDrag:Y,panOnScroll:B,onPaneContextMenu:L,onPanZoomEnd:l,onDraggingChange:u});g.on("end",Ie);let Re=Y0({panActivationKeyPressed:ke,zoomActivationKeyPressed:_e,panOnDrag:Y,zoomOnScroll:Se,panOnScroll:B,zoomOnDoubleClick:pe,zoomOnPinch:ce,userSelectionActive:F,noPanClassName:I,noWheelClassName:Q,lib:we,connectionInProgress:ae});g.filter(Re),pe?w.on("dblclick.zoom",b):w.on("dblclick.zoom",null)}function v(){g.on("zoom",null),p?.disconnect()}async function N(Q,I,L){let F=lc(Q),B=g?.constrain()(F,I,L);return B&&await y(B),B}async function E(Q,I){let L=lc(Q);return await y(L,I),L}function O(Q){if(w){let I=lc(Q),L=w.property("__zoom");(L.k!==Q.zoom||L.x!==Q.x||L.y!==Q.y)&&g?.transform(w,I,null,{sync:!0})}}function R(){let Q=w?ic(w.node()):{x:0,y:0,k:1};return{x:Q.x,y:Q.y,zoom:Q.k}}async function D(Q,I){return w?new Promise(L=>{g?.interpolate(I?.interpolate==="linear"?Po:Ro).scaleTo(cc(w,I?.duration,I?.ease,()=>L(!0)),Q)}):!1}async function z(Q,I){return w?new Promise(L=>{g?.interpolate(I?.interpolate==="linear"?Po:Ro).scaleBy(cc(w,I?.duration,I?.ease,()=>L(!0)),Q)}):!1}function oe(Q){g?.scaleExtent(Q)}function K(Q){g?.translateExtent(Q)}function te(Q){let I=!Tt(Q)||Q<0?0:Q;g?.clickDistance(I)}return{update:C,destroy:v,setViewport:E,setViewportConstrained:N,getViewport:R,scaleTo:D,scaleBy:z,setScaleExtent:oe,setTranslateExtent:K,syncViewport:O,setClickDistance:te}}var zn;(function(e){e.Line="line",e.Handle="handle"})(zn||(zn={}));function J0({width:e,prevWidth:n,height:t,prevHeight:o,affectsX:r,affectsY:i}){let a=e-n,l=t-o,u=[a>0?1:a<0?-1:0,l>0?1:l<0?-1:0];return a&&r&&(u[0]=u[0]*-1),l&&i&&(u[1]=u[1]*-1),u}function jp(e){let n=e.includes("right")||e.includes("left"),t=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:n,isVertical:t,affectsX:o,affectsY:r}}function $n(e,n){return Math.max(0,n-e)}function Hn(e,n){return Math.max(0,e-n)}function Ks(e,n,t){return Math.max(0,n-e,e-t)}function Up(e,n){return e?!n:n}function G0(e,n,t,o,r,i,a,l){let{affectsX:u,affectsY:d}=n,{isHorizontal:f,isVertical:m}=n,p=f&&m,{xSnapped:g,ySnapped:w}=t,{minWidth:h,maxWidth:b,minHeight:y,maxHeight:C}=o,{x:v,y:N,width:E,height:O,aspectRatio:R}=e,D=Math.floor(f?g-e.pointerX:0),z=Math.floor(m?w-e.pointerY:0),oe=E+(u?-D:D),K=O+(d?-z:z),te=-i[0]*E,Q=-i[1]*O,I=Ks(oe,h,b),L=Ks(K,y,C);if(a){let Y=0,J=0;u&&D<0?Y=$n(v+D+te,a[0][0]):!u&&D>0&&(Y=Hn(v+oe+te,a[1][0])),d&&z<0?J=$n(N+z+Q,a[0][1]):!d&&z>0&&(J=Hn(N+K+Q,a[1][1])),I=Math.max(I,Y),L=Math.max(L,J)}if(l){let Y=0,J=0;u&&D>0?Y=Hn(v+D,l[0][0]):!u&&D<0&&(Y=$n(v+oe,l[1][0])),d&&z>0?J=Hn(N+z,l[0][1]):!d&&z<0&&(J=$n(N+K,l[1][1])),I=Math.max(I,Y),L=Math.max(L,J)}if(r){if(f){let Y=Ks(oe/R,y,C)*R;if(I=Math.max(I,Y),a){let J=0;!u&&!d||u&&!d&&p?J=Hn(N+Q+oe/R,a[1][1])*R:J=$n(N+Q+(u?D:-D)/R,a[0][1])*R,I=Math.max(I,J)}if(l){let J=0;!u&&!d||u&&!d&&p?J=$n(N+oe/R,l[1][1])*R:J=Hn(N+(u?D:-D)/R,l[0][1])*R,I=Math.max(I,J)}}if(m){let Y=Ks(K*R,h,b)/R;if(L=Math.max(L,Y),a){let J=0;!u&&!d||d&&!u&&p?J=Hn(v+K*R+te,a[1][0])/R:J=$n(v+(d?z:-z)*R+te,a[0][0])/R,L=Math.max(L,J)}if(l){let J=0;!u&&!d||d&&!u&&p?J=$n(v+K*R,l[1][0])/R:J=Hn(v+(d?z:-z)*R,l[0][0])/R,L=Math.max(L,J)}}}z=z+(z<0?L:-L),D=D+(D<0?I:-I),r&&(p?oe>K*R?z=(Up(u,d)?-D:D)/R:D=(Up(u,d)?-z:z)*R:f?(z=D/R,d=u):(D=z*R,u=d));let F=u?v+D:v,B=d?N+z:N;return{width:E+(u?-D:D),height:O+(d?-z:z),x:i[0]*D*(u?-1:1)+F,y:i[1]*z*(d?-1:1)+B}}var vf={width:0,height:0,x:0,y:0},X0={...vf,pointerX:0,pointerY:0,aspectRatio:1};function Q0(e,n,t){let o=n.position.x+e.position.x,r=n.position.y+e.position.y,i=e.measured.width??0,a=e.measured.height??0,l=t[0]*i,u=t[1]*a;return[[o-l,r-u],[o+i-l,r+a-u]]}function xf({domNode:e,nodeId:n,getStoreItems:t,onChange:o,onEnd:r}){let i=st(e),a={controlDirection:jp("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function l({controlPosition:d,boundaries:f,keepAspectRatio:m,resizeDirection:p,onResizeStart:g,onResize:w,onResizeEnd:h,shouldResize:b}){let y={...vf},C={...X0};a={boundaries:f,resizeDirection:p,keepAspectRatio:m,controlDirection:jp(d)};let v,N=null,E=[],O,R,D,z=Dl().on("start",oe=>{let{nodeLookup:K,transform:te,snapGrid:Q,snapToGrid:I,nodeOrigin:L,paneDomNode:F}=t();if(v=K.get(n),!v)return;N=F?.getBoundingClientRect()??null;let{xSnapped:B,ySnapped:Y}=ei(oe.sourceEvent,{transform:te,snapGrid:Q,snapToGrid:I,containerBounds:N});y={width:v.measured.width??0,height:v.measured.height??0,x:v.position.x??0,y:v.position.y??0},C={...y,pointerX:B,pointerY:Y,aspectRatio:y.width/y.height},O=void 0,R=lo(v.extent)?v.extent:void 0,v.parentId&&(v.extent==="parent"||v.expandParent)&&(O=K.get(v.parentId)),O&&v.extent==="parent"&&(R=[[0,0],[O.measured.width,O.measured.height]]),E=[],D=void 0;for(let[J,ie]of K)if(ie.parentId===n&&(E.push({id:J,position:{...ie.position},extent:ie.extent}),ie.extent==="parent"||ie.expandParent)){let re=Q0(ie,v,ie.origin??L);D?D=[[Math.min(re[0][0],D[0][0]),Math.min(re[0][1],D[0][1])],[Math.max(re[1][0],D[1][0]),Math.max(re[1][1],D[1][1])]]:D=re}g?.(oe,{...y})}).on("drag",oe=>{let{transform:K,snapGrid:te,snapToGrid:Q,nodeOrigin:I}=t(),L=ei(oe.sourceEvent,{transform:K,snapGrid:te,snapToGrid:Q,containerBounds:N}),F=[];if(!v)return;let{x:B,y:Y,width:J,height:ie}=y,re={},ce=v.origin??I,{width:Se,height:pe,x:ke,y:_e}=G0(C,a.controlDirection,L,a.boundaries,a.keepAspectRatio,ce,R,D),we=Se!==J,ee=pe!==ie,ae=ke!==B&&we,ye=_e!==Y&&ee;if(!ae&&!ye&&!we&&!ee)return;let xe={prevValues:{...y},startX:C.x,startY:C.y,childNodes:E.map(Ne=>({...Ne,position:{...Ne.position}}))};if((ae||ye||ce[0]===1||ce[1]===1)&&(re.x=ae?ke:y.x,re.y=ye?_e:y.y,y.x=re.x,y.y=re.y,E.length>0)){let Ne=ke-B,Ie=_e-Y;for(let Re of E)Re.position={x:Re.position.x-Ne+ce[0]*(Se-J),y:Re.position.y-Ie+ce[1]*(pe-ie)},F.push(Re)}if((we||ee)&&(re.width=we&&(!a.resizeDirection||a.resizeDirection==="horizontal")?Se:y.width,re.height=ee&&(!a.resizeDirection||a.resizeDirection==="vertical")?pe:y.height,y.width=re.width,y.height=re.height),O&&v.expandParent){let Ne=ce[0]*(re.width??0);re.x&&re.x<Ne&&(y.x=Ne,C.x=C.x-(re.x-Ne));let Ie=ce[1]*(re.height??0);re.y&&re.y<Ie&&(y.y=Ie,C.y=C.y-(re.y-Ie))}let fe=J0({width:y.width,prevWidth:J,height:y.height,prevHeight:ie,affectsX:a.controlDirection.affectsX,affectsY:a.controlDirection.affectsY}),de={...y,direction:fe};if(b?.(oe,de)===!1){y=xe.prevValues,C.x=xe.startX,C.y=xe.startY,E.forEach((Ne,Ie)=>{Ne.position=xe.childNodes[Ie].position});return}w?.(oe,de),o(re,F)}).on("end",oe=>{h?.(oe,{...y}),r?.({...y})});i.call(z)}function u(){i.on(".drag",null)}return{update:l,destroy:u}}var Pf=Wa(require("react"),1),Rf=Wa(If(),1);var Af={},Of=e=>{let n,t=new Set,o=(f,m)=>{let p=typeof f=="function"?f(n):f;if(!Object.is(p,n)){let g=n;n=m??(typeof p!="object"||p===null)?p:Object.assign({},n,p),t.forEach(w=>w(n,g))}},r=()=>n,u={setState:o,getState:r,getInitialState:()=>d,subscribe:f=>(t.add(f),()=>t.delete(f)),destroy:()=>{(Af.env?Af.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),t.clear()}},d=n=e(o,r,u);return u},Mf=e=>e?Of(e):Of;var{useDebugValue:gx}=Pf.default,{useSyncExternalStoreWithSelector:bx}=Rf.default,wx=e=>e;function Rc(e,n=wx,t){let o=bx(e.subscribe,e.getState,e.getServerState||e.getInitialState,n,t);return gx(o),o}var Df=(e,n)=>{let t=Mf(e),o=(r,i=n)=>Rc(t,r,i);return Object.assign(o,t),o},$f=(e,n)=>e?Df(e,n):Df;function Ue(e,n){if(Object.is(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;if(e instanceof Map&&n instanceof Map){if(e.size!==n.size)return!1;for(let[o,r]of e)if(!Object.is(r,n.get(o)))return!1;return!0}if(e instanceof Set&&n instanceof Set){if(e.size!==n.size)return!1;for(let o of e)if(!n.has(o))return!1;return!0}let t=Object.keys(e);if(t.length!==Object.keys(n).length)return!1;for(let o of t)if(!Object.prototype.hasOwnProperty.call(n,o)||!Object.is(e[o],n[o]))return!1;return!0}var yx=require("react-dom"),pa=(0,U.createContext)(null),vx=pa.Provider,cm=St.error001("react");function $e(e,n){let t=(0,U.useContext)(pa);if(t===null)throw new Error(cm);return Rc(t,e,n)}function Fe(){let e=(0,U.useContext)(pa);if(e===null)throw new Error(cm);return(0,U.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Hf={display:"none"},xx={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},um="react-flow__node-desc",dm="react-flow__edge-desc",kx="react-flow__aria-live",Sx=e=>e.ariaLiveMessage,Nx=e=>e.ariaLabelConfig;function _x({rfId:e}){let n=$e(Sx);return(0,W.jsx)("div",{id:`${kx}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:xx,children:n})}function Ex({rfId:e,disableKeyboardA11y:n}){let t=$e(Nx);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)("div",{id:`${um}-${e}`,style:Hf,children:n?t["node.a11yDescription.default"]:t["node.a11yDescription.keyboardDisabled"]}),(0,W.jsx)("div",{id:`${dm}-${e}`,style:Hf,children:t["edge.a11yDescription.default"]}),!n&&(0,W.jsx)(_x,{rfId:e})]})}var fa=(0,U.forwardRef)(({position:e="top-left",children:n,className:t,style:o,...r},i)=>{let a=`${e}`.split("-");return(0,W.jsx)("div",{className:Ye(["react-flow__panel",t,...a]),style:o,ref:i,...r,children:n})});fa.displayName="Panel";var Lf="https://reactflow.dev?utm_source=attribution";function Cx({proOptions:e,position:n="bottom-right"}){return(0,U.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,W.jsx)(fa,{position:n,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Lf}`,children:(0,W.jsx)("a",{href:Lf,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var Tx=e=>{let n=[],t=[];for(let[,o]of e.nodeLookup)o.selected&&n.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&t.push(o);return{selectedNodes:n,selectedEdges:t}},ca=e=>e.id;function Ix(e,n){return Ue(e.selectedNodes.map(ca),n.selectedNodes.map(ca))&&Ue(e.selectedEdges.map(ca),n.selectedEdges.map(ca))}function Ox({onSelectionChange:e}){let n=Fe(),{selectedNodes:t,selectedEdges:o}=$e(Tx,Ix);return(0,U.useEffect)(()=>{let r={nodes:t,edges:o};e?.(r),n.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[t,o,e]),null}var Ax=e=>!!e.onSelectionChangeHandlers;function Mx({onSelectionChange:e}){let n=$e(Ax);return e||n?(0,W.jsx)(Ox,{onSelectionChange:e}):null}var pm=[0,0],Dx={x:0,y:0,zoom:1},Px=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Vf=[...Px,"rfId"],Rx=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Ff={translateExtent:zo,nodeOrigin:pm,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function $x(e){let{setNodes:n,setEdges:t,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:a,reset:l,setDefaultNodesAndEdges:u}=$e(Rx,Ue),d=Fe();(0,U.useEffect)(()=>(u(e.defaultNodes,e.defaultEdges),()=>{f.current=Ff,l()}),[]);let f=(0,U.useRef)(Ff);return(0,U.useEffect)(()=>{for(let m of Vf){let p=e[m],g=f.current[m];p!==g&&(typeof e[m]>"u"||(m==="nodes"?n(p):m==="edges"?t(p):m==="minZoom"?o(p):m==="maxZoom"?r(p):m==="translateExtent"?i(p):m==="nodeExtent"?a(p):m==="ariaLabelConfig"?d.setState({ariaLabelConfig:Qp(p)}):m==="fitView"?d.setState({fitViewQueued:p}):m==="fitViewOptions"?d.setState({fitViewOptions:p}):d.setState({[m]:p})))}f.current=e},Vf.map(m=>e[m])),null}function zf(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function Hx(e){let[n,t]=(0,U.useState)(e==="system"?null:e);return(0,U.useEffect)(()=>{if(e!=="system"){t(e);return}let o=zf(),r=()=>t(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),n!==null?n:zf()?.matches?"dark":"light"}var Bf=typeof document<"u"?document:null;function ii(e=null,n={target:Bf,actInsideInputWithModifier:!0}){let[t,o]=(0,U.useState)(!1),r=(0,U.useRef)(!1),i=(0,U.useRef)(new Set([])),[a,l]=(0,U.useMemo)(()=>{if(e!==null){let d=(Array.isArray(e)?e:[e]).filter(m=>typeof m=="string").map(m=>m.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),f=d.reduce((m,p)=>m.concat(...p),[]);return[d,f]}return[[],[]]},[e]);return(0,U.useEffect)(()=>{let u=n?.target??Bf,d=n?.actInsideInputWithModifier??!0;if(e!==null){let f=g=>{if(r.current=g.ctrlKey||g.metaKey||g.shiftKey||g.altKey,(!r.current||r.current&&!d)&&Ec(g))return!1;let h=Uf(g.code,l);if(i.current.add(g[h]),jf(a,i.current,!1)){let b=g.composedPath?.()?.[0]||g.target,y=b?.nodeName==="BUTTON"||b?.nodeName==="A";n.preventDefault!==!1&&(r.current||!y)&&g.preventDefault(),o(!0)}},m=g=>{let w=Uf(g.code,l);jf(a,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(g[w]),g.key==="Meta"&&i.current.clear(),r.current=!1},p=()=>{i.current.clear(),o(!1)};return u?.addEventListener("keydown",f),u?.addEventListener("keyup",m),window.addEventListener("blur",p),window.addEventListener("contextmenu",p),()=>{u?.removeEventListener("keydown",f),u?.removeEventListener("keyup",m),window.removeEventListener("blur",p),window.removeEventListener("contextmenu",p)}}},[e,o]),t}function jf(e,n,t){return e.filter(o=>t||o.length===n.size).some(o=>o.every(r=>n.has(r)))}function Uf(e,n){return n.includes(e)?"code":"key"}var Lx=()=>{let e=Fe();return(0,U.useMemo)(()=>({zoomIn:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1.2,n):!1},zoomOut:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1/1.2,n):!1},zoomTo:async(n,t)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(n,t):!1},getZoom:()=>e.getState().transform[2],setViewport:async(n,t)=>{let{transform:[o,r,i],panZoom:a}=e.getState();return a?(await a.setViewport({x:n.x??o,y:n.y??r,zoom:n.zoom??i},t),!0):!1},getViewport:()=>{let[n,t,o]=e.getState().transform;return{x:n,y:t,zoom:o}},setCenter:async(n,t,o)=>e.getState().setCenter(n,t,o),fitBounds:async(n,t)=>{let{width:o,height:r,minZoom:i,maxZoom:a,panZoom:l}=e.getState(),u=oi(n,o,r,i,a,t?.padding??.1);return l?(await l.setViewport(u,{duration:t?.duration,ease:t?.ease,interpolate:t?.interpolate}),!0):!1},screenToFlowPosition:(n,t={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:a}=e.getState();if(!a)return n;let{x:l,y:u}=a.getBoundingClientRect(),d={x:n.x-l,y:n.y-u},f=t.snapGrid??r,m=t.snapToGrid??i;return qo(d,o,m,f)},flowToScreenPosition:n=>{let{transform:t,domNode:o}=e.getState();if(!o)return n;let{x:r,y:i}=o.getBoundingClientRect(),a=ao(n,t);return{x:a.x+r,y:a.y+i}}}),[])};function fm(e,n){let t=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let a=o.get(i.id);a?a.push(i):o.set(i.id,[i])}for(let i of n){let a=o.get(i.id);if(!a){t.push(i);continue}if(a[0].type==="remove")continue;if(a[0].type==="replace"){t.push({...a[0].item});continue}let l={...i};for(let u of a)Vx(u,l);t.push(l)}return r.length&&r.forEach(i=>{i.index!==void 0?t.splice(i.index,0,{...i.item}):t.push({...i.item})}),t}function Vx(e,n){switch(e.type){case"select":{n.selected=e.selected;break}case"position":{typeof e.position<"u"&&(n.position=e.position),typeof e.dragging<"u"&&(n.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(n.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(n.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(n.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(n.resizing=e.resizing);break}}}function mm(e,n){return fm(e,n)}function hm(e,n){return fm(e,n)}function co(e,n){return{id:e,type:"select",selected:n}}function Yo(e,n=new Set){let t=[];for(let[o,r]of e){let i=n.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&t.push(co(r.id,i))}return t}function qf({items:e=[],lookup:n}){let t=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let a=n.get(i.id),l=a?.internals?.userNode??a;l!==void 0&&l!==i&&t.push({id:i.id,item:i,type:"replace"}),l===void 0&&t.push({item:i,type:"add",index:r})}for(let[r]of n)o.get(r)===void 0&&t.push({id:r,type:"remove"});return t}function Wf(e){return{id:e.id,type:"remove"}}var Fx=vc("React Flow","https://reactflow.dev/");function Vc(e,n,t={}){return tf(e,n,{...t,onError:t.onError??Fx})}var Kf=e=>qp(e),zx=e=>mc(e);function gm(e){return(0,U.forwardRef)(e)}var bm=typeof window<"u"?U.useLayoutEffect:U.useEffect;function Yf(e){let[n,t]=(0,U.useState)(BigInt(0)),[o]=(0,U.useState)(()=>Bx(()=>t(r=>r+BigInt(1))));return bm(()=>{let r=o.get();r.length&&(e(r),o.reset())},[n]),o}function Bx(e){let n=[];return{get:()=>n,reset:()=>{n=[]},push:t=>{n.push(t),e()}}}var wm=(0,U.createContext)(null);function jx({children:e}){let n=Fe(),t=(0,U.useCallback)(l=>{let{nodes:u=[],setNodes:d,hasDefaultNodes:f,onNodesChange:m,nodeLookup:p,fitViewQueued:g,onNodesChangeMiddlewareMap:w}=n.getState(),h=u;for(let y of l)h=typeof y=="function"?y(h):y;let b=qf({items:h,lookup:p});for(let y of w.values())b=y(b);f&&d(h),b.length>0?m?.(b):g&&window.requestAnimationFrame(()=>{let{fitViewQueued:y,nodes:C,setNodes:v}=n.getState();y&&v(C)})},[]),o=Yf(t),r=(0,U.useCallback)(l=>{let{edges:u=[],setEdges:d,hasDefaultEdges:f,onEdgesChange:m,edgeLookup:p}=n.getState(),g=u;for(let w of l)g=typeof w=="function"?w(g):w;f?d(g):m&&m(qf({items:g,lookup:p}))},[]),i=Yf(r),a=(0,U.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,W.jsx)(wm.Provider,{value:a,children:e})}function Ux(){let e=(0,U.useContext)(wm);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var qx=e=>!!e.panZoom;function si(){let e=Lx(),n=Fe(),t=Ux(),o=$e(qx),r=(0,U.useMemo)(()=>{let i=m=>n.getState().nodeLookup.get(m),a=m=>{t.nodeQueue.push(m)},l=m=>{t.edgeQueue.push(m)},u=m=>{let{nodeLookup:p,nodeOrigin:g}=n.getState(),w=Kf(m)?m:p.get(m.id),h=w.parentId?kc(w.position,w.measured,w.parentId,p,g):w.position,b={...w,position:h,width:w.measured?.width??w.width,height:w.measured?.height??w.height};return jo(b,w.parentId?void 0:g)},d=(m,p,g={replace:!1})=>{a(w=>w.map(h=>{if(h.id===m){let b=typeof p=="function"?p(h):p;return g.replace&&Kf(b)?b:{...h,...b}}return h}))},f=(m,p,g={replace:!1})=>{l(w=>w.map(h=>{if(h.id===m){let b=typeof p=="function"?p(h):p;return g.replace&&zx(b)?b:{...h,...b}}return h}))};return{getNodes:()=>n.getState().nodes.map(m=>({...m})),getNode:m=>i(m)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:m=[]}=n.getState();return m.map(p=>({...p}))},getEdge:m=>n.getState().edgeLookup.get(m),setNodes:a,setEdges:l,addNodes:m=>{let p=Array.isArray(m)?m:[m];t.nodeQueue.push(g=>[...g,...p])},addEdges:m=>{let p=Array.isArray(m)?m:[m];t.edgeQueue.push(g=>[...g,...p])},toObject:()=>{let{nodes:m=[],edges:p=[],transform:g}=n.getState(),[w,h,b]=g;return{nodes:m.map(y=>({...y})),edges:p.map(y=>({...y})),viewport:{x:w,y:h,zoom:b}}},deleteElements:async({nodes:m=[],edges:p=[]})=>{let{nodes:g,edges:w,onNodesDelete:h,onEdgesDelete:b,triggerNodeChanges:y,triggerEdgeChanges:C,onDelete:v,onBeforeDelete:N}=n.getState(),{nodes:E,edges:O}=await Yp({nodesToRemove:m,edgesToRemove:p,nodes:g,edges:w,onBeforeDelete:N}),R=O.length>0,D=E.length>0;if(R){let z=O.map(Wf);b?.(O),C(z)}if(D){let z=E.map(Wf);h?.(E),y(z)}return(D||R)&&v?.({nodes:E,edges:O}),{deletedNodes:E,deletedEdges:O}},getIntersectingNodes:(m,p=!0,g)=>{let w=yc(m),h=w?m:u(m),b=g!==void 0;if(!h)return[];let{nodeOrigin:y}=n.getState();return(g||n.getState().nodes).filter(C=>{let v=n.getState().nodeLookup.get(C.id);if(v&&!w&&(C.id===m.id||!v.internals.positionAbsolute))return!1;let N=jo(b?C:v,y),E=ni(N,h);return p&&E>0||E>=N.width*N.height||E>=h.width*h.height})},isNodeIntersecting:(m,p,g=!0)=>{let h=yc(m)?m:u(m);if(!h)return!1;let b=ni(h,p);return g&&b>0||b>=p.width*p.height||b>=h.width*h.height},updateNode:d,updateNodeData:(m,p,g={replace:!1})=>{d(m,w=>{let h=typeof p=="function"?p(w):p;return g.replace?{...w,data:h}:{...w,data:{...w.data,...h}}},g)},updateEdge:f,updateEdgeData:(m,p,g={replace:!1})=>{f(m,w=>{let h=typeof p=="function"?p(w):p;return g.replace?{...w,data:h}:{...w,data:{...w.data,...h}}},g)},getNodesBounds:m=>{let{nodeLookup:p,nodeOrigin:g}=n.getState();return gc(m,{nodeLookup:p,nodeOrigin:g})},getHandleConnections:({type:m,id:p,nodeId:g})=>Array.from(n.getState().connectionLookup.get(`${g}-${m}${p?`-${p}`:""}`)?.values()??[]),getNodeConnections:({type:m,handleId:p,nodeId:g})=>Array.from(n.getState().connectionLookup.get(`${g}${m?p?`-${m}-${p}`:`-${m}`:""}`)?.values()??[]),fitView:async m=>{let p=n.getState().fitViewResolver??Xp();return n.setState({fitViewQueued:!0,fitViewOptions:m,fitViewResolver:p}),t.nodeQueue.push(g=>[...g]),p.promise}}},[]);return(0,U.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var Jf=e=>e.selected,Wx=typeof window<"u"?window:void 0;function Kx({deleteKeyCode:e,multiSelectionKeyCode:n}){let t=Fe(),{deleteElements:o}=si(),r=ii(e,{actInsideInputWithModifier:!1}),i=ii(n,{target:Wx});(0,U.useEffect)(()=>{if(r){let{edges:a,nodes:l}=t.getState();o({nodes:l.filter(Jf),edges:a.filter(Jf)}),t.setState({nodesSelectionActive:!1})}},[r]),(0,U.useEffect)(()=>{t.setState({multiSelectionActive:i})},[i])}function Yx(e){let n=Fe();(0,U.useEffect)(()=>{let t=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=Zs(e.current);(o.height===0||o.width===0)&&n.getState().onError?.("004",St.error004()),n.setState({width:o.width||500,height:o.height||500})};if(e.current){t(),window.addEventListener("resize",t);let o=new ResizeObserver(()=>t());return o.observe(e.current),()=>{window.removeEventListener("resize",t),o.disconnect()}}},[])}var ma={position:"absolute",width:"100%",height:"100%",top:0,left:0},Jx=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function Gx({onPaneContextMenu:e,zoomOnScroll:n=!0,zoomOnPinch:t=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:a=kn.Free,zoomOnDoubleClick:l=!0,panOnDrag:u=!0,defaultViewport:d,translateExtent:f,minZoom:m,maxZoom:p,zoomActivationKeyCode:g,preventScrolling:w=!0,children:h,noWheelClassName:b,noPanClassName:y,onViewportChange:C,isControlledViewport:v,paneClickDistance:N,selectionOnDrag:E}){let O=Fe(),R=(0,U.useRef)(null),{userSelectionActive:D,lib:z,connectionInProgress:oe}=$e(Jx,Ue),K=ii(g),te=(0,U.useRef)();Yx(R);let Q=(0,U.useCallback)(I=>{C?.({x:I[0],y:I[1],zoom:I[2]}),v||O.setState({transform:I})},[C,v]);return(0,U.useEffect)(()=>{if(R.current){te.current=yf({domNode:R.current,minZoom:m,maxZoom:p,translateExtent:f,viewport:d,onDraggingChange:B=>O.setState(Y=>Y.paneDragging===B?Y:{paneDragging:B}),onPanZoomStart:(B,Y)=>{let{onViewportChangeStart:J,onMoveStart:ie}=O.getState();ie?.(B,Y),J?.(Y)},onPanZoom:(B,Y)=>{let{onViewportChange:J,onMove:ie}=O.getState();ie?.(B,Y),J?.(Y)},onPanZoomEnd:(B,Y)=>{let{onViewportChangeEnd:J,onMoveEnd:ie}=O.getState();ie?.(B,Y),J?.(Y)}});let{x:I,y:L,zoom:F}=te.current.getViewport();return O.setState({panZoom:te.current,transform:[I,L,F],domNode:R.current.closest(".react-flow")}),()=>{te.current?.destroy()}}},[]),(0,U.useEffect)(()=>{te.current?.update({onPaneContextMenu:e,zoomOnScroll:n,zoomOnPinch:t,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:a,zoomOnDoubleClick:l,panOnDrag:u,zoomActivationKeyPressed:K,preventScrolling:w,noPanClassName:y,userSelectionActive:D,noWheelClassName:b,lib:z,onTransformChange:Q,connectionInProgress:oe,selectionOnDrag:E,paneClickDistance:N})},[e,n,t,o,r,i,a,l,u,K,w,y,D,b,z,Q,oe,E,N]),(0,W.jsx)("div",{className:"react-flow__renderer",ref:R,style:ma,children:h})}var Xx=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function Qx(){let{userSelectionActive:e,userSelectionRect:n}=$e(Xx,Ue);return e&&n?(0,W.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:n.width,height:n.height,transform:`translate(${n.x}px, ${n.y}px)`}}):null}var $c=(e,n)=>t=>{t.target===n.current&&e?.(t)},Zx=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function ek({isSelecting:e,selectionKeyPressed:n,selectionMode:t=io.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:a,onSelectionStart:l,onSelectionEnd:u,onPaneClick:d,onPaneContextMenu:f,onPaneScroll:m,onPaneMouseEnter:p,onPaneMouseMove:g,onPaneMouseLeave:w,children:h}){let b=(0,U.useRef)(0),y=Fe(),{userSelectionActive:C,elementsSelectable:v,dragging:N,panBy:E,autoPanSpeed:O}=$e(Zx,Ue),R=v&&(e||C),D=(0,U.useRef)(null),z=(0,U.useRef)(),oe=(0,U.useRef)(new Set),K=(0,U.useRef)(new Set),te=(0,U.useRef)(!1),Q=(0,U.useRef)(!1),I=(0,U.useRef)({x:0,y:0}),L=(0,U.useRef)(!1),F=ee=>{if(Q.current||te.current||y.getState().connection.inProgress){Q.current=!1,te.current=!1;return}let{connectionClickStartHandle:ae,connection:ye,onClickConnectEnd:xe,resetSelectedElements:fe}=y.getState();if(ae){let de=structuredClone(ye);delete de.inProgress,de.toPosition=de.toHandle?de.toHandle.position:null,xe?.(ee.nativeEvent,de),y.setState({connectionClickStartHandle:null})}d?.(ee),fe(),y.setState({nodesSelectionActive:!1})},B=ee=>{if(Array.isArray(o)&&o?.includes(2)){ee.preventDefault();return}f?.(ee)},Y=m?ee=>m(ee):void 0,J=ee=>{Q.current&&(ee.stopPropagation(),Q.current=!1)},ie=ee=>{if(ee.pointerType==="touch"&&o!==!1&&!n)return;let{domNode:ae,transform:ye}=y.getState();if(z.current=ae?.getBoundingClientRect(),!z.current)return;let xe=ee.target===D.current;if(!xe&&!!ee.target.closest(".nokey")||!e||!(a&&xe||n)||ee.button!==0||!ee.isPrimary)return;ee.target?.setPointerCapture?.(ee.pointerId),Q.current=!1;let{x:ve,y:Ne}=It(ee.nativeEvent,z.current),Ie=qo({x:ve,y:Ne},ye);y.setState({userSelectionRect:{width:0,height:0,startX:Ie.x,startY:Ie.y,x:ve,y:Ne}}),xe||(ee.stopPropagation(),ee.preventDefault())};function re(ee,ae){let{userSelectionRect:ye}=y.getState();if(!ye)return;let{transform:xe,nodeLookup:fe,edgeLookup:de,connectionLookup:ve,triggerNodeChanges:Ne,triggerEdgeChanges:Ie,defaultEdgeOptions:Re}=y.getState(),Nt={x:ye.startX,y:ye.startY},{x:ct,y:Xe}=ao(Nt,xe),ut={startX:Nt.x,startY:Nt.y,x:ee<ct?ee:ct,y:ae<Xe?ae:Xe,width:Math.abs(ee-ct),height:Math.abs(ae-Xe)},Yt=oe.current,Jt=K.current;oe.current=new Set(Js(fe,ut,xe,t===io.Partial,!0).map(dt=>dt.id)),K.current=new Set;let _t=Re?.selectable??!0;for(let dt of oe.current){let pt=ve.get(dt);if(pt)for(let{edgeId:wt}of pt.values()){let yt=de.get(wt);yt&&(yt.selectable??_t)&&K.current.add(wt)}}if(!Sc(Yt,oe.current)){let dt=Yo(fe,oe.current);Ne(dt)}if(!Sc(Jt,K.current)){let dt=Yo(de,K.current);Ie(dt)}y.setState({userSelectionRect:ut,userSelectionActive:!0,nodesSelectionActive:!1})}function ce(){if(!r||!z.current)return;let[ee,ae]=Gs(I.current,z.current,O);E({x:ee,y:ae}).then(ye=>{if(!Q.current||!ye){b.current=requestAnimationFrame(ce);return}let{x:xe,y:fe}=I.current;re(xe,fe),b.current=requestAnimationFrame(ce)})}let Se=()=>{cancelAnimationFrame(b.current),b.current=0,L.current=!1};(0,U.useEffect)(()=>()=>Se(),[]);let pe=ee=>{let{userSelectionRect:ae,transform:ye,resetSelectedElements:xe}=y.getState();if(!z.current||!ae)return;let{x:fe,y:de}=It(ee.nativeEvent,z.current);I.current={x:fe,y:de};let ve=ao({x:ae.startX,y:ae.startY},ye);if(!Q.current){let Ne=n?0:i;if(Math.hypot(fe-ve.x,de-ve.y)<=Ne)return;xe(),l?.(ee)}Q.current=!0,L.current||(ce(),L.current=!0),re(fe,de)},ke=ee=>{if(!R){ee.target===D.current&&y.getState().connection.inProgress&&(te.current=!0);return}ee.button===0&&(ee.target?.releasePointerCapture?.(ee.pointerId),!C&&ee.target===D.current&&y.getState().userSelectionRect&&F?.(ee),y.setState({userSelectionActive:!1,userSelectionRect:null}),Q.current&&(u?.(ee),y.setState({nodesSelectionActive:oe.current.size>0})),Se())},_e=ee=>{ee.target?.releasePointerCapture?.(ee.pointerId),Se()},we=o===!0||Array.isArray(o)&&o.includes(0);return(0,W.jsxs)("div",{className:Ye(["react-flow__pane",{draggable:we,dragging:N,selection:e}]),onClick:R?void 0:$c(F,D),onContextMenu:$c(B,D),onWheel:$c(Y,D),onPointerEnter:R?void 0:p,onPointerMove:R?pe:g,onPointerUp:ke,onPointerCancel:R?_e:void 0,onPointerDownCapture:R?ie:void 0,onClickCapture:R?J:void 0,onPointerLeave:w,ref:D,style:ma,children:[h,(0,W.jsx)(Qx,{})]})}function Lc({id:e,store:n,unselect:t=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:a,nodeLookup:l,onError:u}=n.getState(),d=l.get(e);if(!d){u?.("012",St.error012(e));return}n.setState({nodesSelectionActive:!1}),d.selected?(t||d.selected&&a)&&(i({nodes:[d],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function ym({nodeRef:e,disabled:n=!1,noDragClassName:t,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:a}){let l=Fe(),[u,d]=(0,U.useState)(!1),f=(0,U.useRef)();return(0,U.useEffect)(()=>{if(!n)return f.current=df({getStoreItems:()=>l.getState(),onNodeMouseDown:m=>{Lc({id:m,store:l,nodeRef:e})},onDragStart:()=>{d(!0)},onDragStop:()=>{d(!1)}}),()=>{f.current?.destroy(),f.current=void 0}},[n,l,e]),(0,U.useEffect)(()=>{n||!e.current||!f.current||f.current.update({noDragClassName:t,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:a})},[t,o,n,i,e,r,a]),u}var tk=e=>n=>n.selected&&(n.draggable||e&&typeof n.draggable>"u");function vm(){let e=Fe();return(0,U.useCallback)(t=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:a,onError:l,updateNodePositions:u,nodeLookup:d,nodeOrigin:f}=e.getState(),m=new Map,p=tk(a),g=r?i[0]:5,w=r?i[1]:5,h=t.direction.x*g*t.factor,b=t.direction.y*w*t.factor;for(let[,y]of d){if(!p(y))continue;let C={x:y.internals.positionAbsolute.x+h,y:y.internals.positionAbsolute.y+b};r&&(C=Uo(C,i));let{position:v,positionAbsolute:N}=bc({nodeId:y.id,nextPosition:C,nodeLookup:d,nodeExtent:o,nodeOrigin:f,onError:l});y.position=v,y.internals.positionAbsolute=N,m.set(y.id,y)}u(m)},[])}var Fc=(0,U.createContext)(null),nk=Fc.Provider;Fc.Consumer;var xm=()=>(0,U.useContext)(Fc),ok=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),km=(0,U.createContext)(null);function rk({children:e}){let n=$e(ok,Ue);return(0,W.jsx)(km.Provider,{value:n,children:e})}function ik(){let e=(0,U.useContext)(km);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var sk={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},ak=(e,n,t)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:a}=o,{fromHandle:l,toHandle:u,isValid:d}=a;if(!l&&!r)return sk;let f=u?.nodeId===e&&u?.id===n&&u?.type===t;return{connectingFrom:l?.nodeId===e&&l?.id===n&&l?.type===t,connectingTo:f,clickConnecting:r?.nodeId===e&&r?.id===n&&r?.type===t,isPossibleEndHandle:i===Vn.Strict?l?.type!==t:e!==l?.nodeId||n!==l?.id,connectionInProcess:!!l,clickConnectionInProcess:!!r,valid:f&&d}};function lk({type:e="source",position:n=ge.Top,isValidConnection:t,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:a,onConnect:l,children:u,className:d,onMouseDown:f,onTouchStart:m,...p},g){let w=a||null,h=e==="target",b=Fe(),y=xm(),{connectOnClick:C,noPanClassName:v,rfId:N}=ik(),{connectingFrom:E,connectingTo:O,clickConnecting:R,isPossibleEndHandle:D,connectionInProcess:z,clickConnectionInProcess:oe,valid:K}=$e(ak(y,w,e),Ue);y||b.getState().onError?.("010",St.error010());let te=L=>{let{defaultEdgeOptions:F,onConnect:B,hasDefaultEdges:Y}=b.getState(),J={...F,...L};if(Y){let{edges:ie,setEdges:re,onError:ce}=b.getState();re(Vc(J,ie,{onError:ce}))}B?.(J),l?.(J)},Q=L=>{if(!y)return;let F=Cc(L.nativeEvent);if(r&&(F&&L.button===0||!F)){let B=b.getState();sa.onPointerDown(L.nativeEvent,{handleDomNode:L.currentTarget,autoPanOnConnect:B.autoPanOnConnect,connectionMode:B.connectionMode,connectionRadius:B.connectionRadius,domNode:B.domNode,nodeLookup:B.nodeLookup,lib:B.lib,isTarget:h,handleId:w,nodeId:y,flowId:B.rfId,panBy:B.panBy,cancelConnection:B.cancelConnection,onConnectStart:B.onConnectStart,onConnectEnd:(...Y)=>b.getState().onConnectEnd?.(...Y),updateConnection:B.updateConnection,onConnect:te,isValidConnection:t||((...Y)=>b.getState().isValidConnection?.(...Y)??!0),getTransform:()=>b.getState().transform,getFromHandle:()=>b.getState().connection.fromHandle,autoPanSpeed:B.autoPanSpeed,dragThreshold:B.connectionDragThreshold})}F?f?.(L):m?.(L)},I=L=>{let{onClickConnectStart:F,onClickConnectEnd:B,connectionClickStartHandle:Y,connectionMode:J,isValidConnection:ie,lib:re,rfId:ce,nodeLookup:Se,connection:pe}=b.getState();if(!y||!Y&&!r)return;if(!Y){F?.(L.nativeEvent,{nodeId:y,handleId:w,handleType:e}),b.setState({connectionClickStartHandle:{nodeId:y,type:e,id:w}});return}let ke=_c(L.target),_e=t||ie,{connection:we,isValid:ee}=sa.isValid(L.nativeEvent,{handle:{nodeId:y,id:w,type:e},connectionMode:J,fromNodeId:Y.nodeId,fromHandleId:Y.id||null,fromType:Y.type,isValidConnection:_e,flowId:ce,doc:ke,lib:re,nodeLookup:Se});ee&&we&&te(we);let ae=structuredClone(pe);delete ae.inProgress,ae.toPosition=ae.toHandle?ae.toHandle.position:null,B?.(L,ae),b.setState({connectionClickStartHandle:null})};return(0,W.jsx)("div",{"data-handleid":w,"data-nodeid":y,"data-handlepos":n,"data-id":`${N}-${y}-${w}-${e}`,className:Ye(["react-flow__handle",`react-flow__handle-${n}`,"nodrag",v,d,{source:!h,target:h,connectable:o,connectablestart:r,connectableend:i,clickconnecting:R,connectingfrom:E,connectingto:O,valid:K,connectionindicator:o&&(!z||D)&&(z||oe?i:r)}]),onMouseDown:Q,onTouchStart:Q,onClick:C?I:void 0,ref:g,...p,children:u})}var At=(0,U.memo)(gm(lk));function ck({data:e,isConnectable:n,sourcePosition:t=ge.Bottom}){return(0,W.jsxs)(W.Fragment,{children:[e?.label,(0,W.jsx)(At,{type:"source",position:t,isConnectable:n})]})}function uk({data:e,isConnectable:n,targetPosition:t=ge.Top,sourcePosition:o=ge.Bottom}){return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(At,{type:"target",position:t,isConnectable:n}),e?.label,(0,W.jsx)(At,{type:"source",position:o,isConnectable:n})]})}function dk(){return null}function pk({data:e,isConnectable:n,targetPosition:t=ge.Top}){return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(At,{type:"target",position:t,isConnectable:n}),e?.label]})}var da={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},Gf={input:ck,default:uk,output:pk,group:dk};function fk(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var mk=e=>{let{width:n,height:t,x:o,y:r}=Bo(e.nodeLookup,{filter:i=>!!i.selected});return{width:Tt(n)?n:null,height:Tt(t)?t:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function hk({onSelectionContextMenu:e,noPanClassName:n,disableKeyboardA11y:t}){let o=Fe(),{width:r,height:i,transformString:a,userSelectionActive:l}=$e(mk,Ue),u=vm(),d=(0,U.useRef)(null);(0,U.useEffect)(()=>{t||d.current?.focus({preventScroll:!0})},[t]);let f=!l&&r!==null&&i!==null;if(ym({nodeRef:d,disabled:!f}),!f)return null;let m=e?g=>{let w=o.getState().nodes.filter(h=>h.selected);e(g,w)}:void 0,p=g=>{Object.prototype.hasOwnProperty.call(da,g.key)&&(g.preventDefault(),u({direction:da[g.key],factor:g.shiftKey?4:1}))};return(0,W.jsx)("div",{className:Ye(["react-flow__nodesselection","react-flow__container",n]),style:{transform:a},children:(0,W.jsx)("div",{ref:d,className:"react-flow__nodesselection-rect",onContextMenu:m,tabIndex:t?void 0:-1,onKeyDown:t?void 0:p,style:{width:r,height:i}})})}var Xf=typeof window<"u"?window:void 0,gk=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Sm({children:e,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:a,paneClickDistance:l,deleteKeyCode:u,selectionKeyCode:d,selectionOnDrag:f,selectionMode:m,onSelectionStart:p,onSelectionEnd:g,multiSelectionKeyCode:w,panActivationKeyCode:h,zoomActivationKeyCode:b,elementsSelectable:y,zoomOnScroll:C,zoomOnPinch:v,panOnScroll:N,panOnScrollSpeed:E,panOnScrollMode:O,zoomOnDoubleClick:R,panOnDrag:D,autoPanOnSelection:z,defaultViewport:oe,translateExtent:K,minZoom:te,maxZoom:Q,preventScrolling:I,onSelectionContextMenu:L,noWheelClassName:F,noPanClassName:B,disableKeyboardA11y:Y,onViewportChange:J,isControlledViewport:ie}){let{nodesSelectionActive:re,userSelectionActive:ce}=$e(gk,Ue),Se=ii(d,{target:Xf}),pe=ii(h,{target:Xf}),ke=pe||D,_e=pe||N,we=f&&ke!==!0,ee=Se||ce||we;return Kx({deleteKeyCode:u,multiSelectionKeyCode:w}),(0,W.jsx)(Gx,{onPaneContextMenu:i,elementsSelectable:y,zoomOnScroll:C,zoomOnPinch:v,panOnScroll:_e,panActivationKeyPressed:pe,panOnScrollSpeed:E,panOnScrollMode:O,zoomOnDoubleClick:R,panOnDrag:!Se&&ke,defaultViewport:oe,translateExtent:K,minZoom:te,maxZoom:Q,zoomActivationKeyCode:b,preventScrolling:I,noWheelClassName:F,noPanClassName:B,onViewportChange:J,isControlledViewport:ie,paneClickDistance:l,selectionOnDrag:we,children:(0,W.jsxs)(ek,{onSelectionStart:p,onSelectionEnd:g,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:a,panOnDrag:ke,autoPanOnSelection:z,isSelecting:!!ee,selectionMode:m,selectionKeyPressed:Se,paneClickDistance:l,selectionOnDrag:we,children:[e,re&&(0,W.jsx)(hk,{onSelectionContextMenu:L,noPanClassName:B,disableKeyboardA11y:Y})]})})}Sm.displayName="FlowRenderer";var bk=(0,U.memo)(Sm),wk=e=>n=>e?Js(n.nodeLookup,{x:0,y:0,width:n.width,height:n.height},n.transform,!0).map(t=>t.id):Array.from(n.nodeLookup.keys());function yk(e){return $e((0,U.useCallback)(wk(e),[e]),Ue)}var vk=e=>e.updateNodeInternals;function xk(){let e=$e(vk),[n]=(0,U.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(t=>{let o=new Map;t.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,U.useEffect)(()=>()=>{n?.disconnect()},[n]),n}function kk({node:e,nodeType:n,hasDimensions:t,resizeObserver:o}){let r=Fe(),i=(0,U.useRef)(null),a=(0,U.useRef)(null),l=(0,U.useRef)(e.sourcePosition),u=(0,U.useRef)(e.targetPosition),d=(0,U.useRef)(n),f=t&&!!e.internals.handleBounds;return(0,U.useEffect)(()=>{i.current&&!e.hidden&&(!f||a.current!==i.current)&&(a.current&&o?.unobserve(a.current),o?.observe(i.current),a.current=i.current)},[f,e.hidden]),(0,U.useEffect)(()=>()=>{a.current&&(o?.unobserve(a.current),a.current=null)},[]),(0,U.useEffect)(()=>{if(i.current){let m=d.current!==n,p=l.current!==e.sourcePosition,g=u.current!==e.targetPosition;(m||p||g)&&(d.current=n,l.current=e.sourcePosition,u.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,n,e.sourcePosition,e.targetPosition]),i}function Sk({id:e,onClick:n,onMouseEnter:t,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:a,nodesDraggable:l,elementsSelectable:u,nodesConnectable:d,nodesFocusable:f,resizeObserver:m,noDragClassName:p,noPanClassName:g,disableKeyboardA11y:w,rfId:h,nodeTypes:b,nodeClickDistance:y,onError:C}){let{node:v,internals:N,isParent:E}=$e(ee=>{let ae=ee.nodeLookup.get(e),ye=ee.parentLookup.has(e);return{node:ae,internals:ae.internals,isParent:ye}},Ue),O=v.type||"default",R=b?.[O]||Gf[O];R===void 0&&(C?.("003",St.error003(O)),O="default",R=b?.default||Gf.default);let D=!!(v.draggable||l&&typeof v.draggable>"u"),z=!!(v.selectable||u&&typeof v.selectable>"u"),oe=!!(v.connectable||d&&typeof v.connectable>"u"),K=!!(v.focusable||f&&typeof v.focusable>"u"),te=Fe(),Q=xc(v),I=kk({node:v,nodeType:O,hasDimensions:Q,resizeObserver:m}),L=ym({nodeRef:I,disabled:v.hidden||!D,noDragClassName:p,handleSelector:v.dragHandle,nodeId:e,isSelectable:z,nodeClickDistance:y}),F=vm();if(v.hidden)return null;let B=Ot(v),Y=fk(v),J=z||D||n||t||o||r,ie=t?ee=>t(ee,{...N.userNode}):void 0,re=o?ee=>o(ee,{...N.userNode}):void 0,ce=r?ee=>r(ee,{...N.userNode}):void 0,Se=i?ee=>i(ee,{...N.userNode}):void 0,pe=a?ee=>a(ee,{...N.userNode}):void 0,ke=ee=>{let{selectNodesOnDrag:ae,nodeDragThreshold:ye}=te.getState();z&&(!ae||!D||ye>0)&&Lc({id:e,store:te,nodeRef:I}),n&&n(ee,{...N.userNode})},_e=ee=>{if(!(Ec(ee.nativeEvent)||w)){if(dc.includes(ee.key)&&z){let ae=ee.key==="Escape";Lc({id:e,store:te,unselect:ae,nodeRef:I})}else if(D&&v.selected&&Object.prototype.hasOwnProperty.call(da,ee.key)){ee.preventDefault();let{ariaLabelConfig:ae}=te.getState();te.setState({ariaLiveMessage:ae["node.a11yDescription.ariaLiveMessage"]({direction:ee.key.replace("Arrow","").toLowerCase(),x:~~N.positionAbsolute.x,y:~~N.positionAbsolute.y})}),F({direction:da[ee.key],factor:ee.shiftKey?4:1})}}},we=()=>{if(w||!I.current?.matches(":focus-visible"))return;let{transform:ee,width:ae,height:ye,autoPanOnNodeFocus:xe,setCenter:fe}=te.getState();if(!xe)return;Js(new Map([[e,v]]),{x:0,y:0,width:ae,height:ye},ee,!0).length>0||fe(v.position.x+B.width/2,v.position.y+B.height/2,{zoom:ee[2]})};return(0,W.jsx)("div",{className:Ye(["react-flow__node",`react-flow__node-${O}`,{[g]:D},v.className,{selected:v.selected,selectable:z,parent:E,draggable:D,dragging:L}]),ref:I,style:{zIndex:N.z,transform:`translate(${N.positionAbsolute.x}px,${N.positionAbsolute.y}px)`,pointerEvents:J?"all":"none",visibility:Q?"visible":"hidden",...v.style,...Y},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:ie,onMouseMove:re,onMouseLeave:ce,onContextMenu:Se,onClick:ke,onDoubleClick:pe,onKeyDown:K?_e:void 0,tabIndex:K?0:void 0,onFocus:K?we:void 0,role:v.ariaRole??(K?"group":void 0),"aria-roledescription":"node","aria-describedby":w?void 0:`${um}-${h}`,"aria-label":v.ariaLabel,...v.domAttributes,children:(0,W.jsx)(nk,{value:e,children:(0,W.jsx)(R,{id:e,data:v.data,type:O,positionAbsoluteX:N.positionAbsolute.x,positionAbsoluteY:N.positionAbsolute.y,selected:v.selected??!1,selectable:z,draggable:D,deletable:v.deletable??!0,isConnectable:oe,sourcePosition:v.sourcePosition,targetPosition:v.targetPosition,dragging:L,dragHandle:v.dragHandle,zIndex:N.z,parentId:v.parentId,...B})})})}var Nk=(0,U.memo)(Sk),_k=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Nm(e){let{nodesConnectable:n,nodesFocusable:t,elementsSelectable:o,onError:r}=$e(_k,Ue),i=yk(e.onlyRenderVisibleElements),a=xk();return(0,W.jsx)("div",{className:"react-flow__nodes",style:ma,children:i.map(l=>(0,W.jsx)(Nk,{id:l,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:a,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:n,nodesFocusable:t,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},l))})}Nm.displayName="NodeRenderer";var Ek=(0,U.memo)(Nm);function Ck(e){return $e((0,U.useCallback)(t=>{if(!e)return t.edges.map(r=>r.id);let o=[];if(t.width&&t.height)for(let r of t.edges){let i=t.nodeLookup.get(r.source),a=t.nodeLookup.get(r.target);i&&a&&ef({sourceNode:i,targetNode:a,width:t.width,height:t.height,transform:t.transform})&&o.push(r.id)}return o},[e]),Ue)}var Tk=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e}};return(0,W.jsx)("polyline",{className:"arrow",style:t,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},Ik=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e,fill:e}};return(0,W.jsx)("polyline",{className:"arrowclosed",style:t,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},Qf={[Vo.Arrow]:Tk,[Vo.ArrowClosed]:Ik};function Ok(e){let n=Fe();return(0,U.useMemo)(()=>Object.prototype.hasOwnProperty.call(Qf,e)?Qf[e]:(n.getState().onError?.("009",St.error009(e)),null),[e])}var Ak=({id:e,type:n,color:t,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:a,orient:l="auto-start-reverse"})=>{let u=Ok(n);return u?(0,W.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:l,refX:"0",refY:"0",children:(0,W.jsx)(u,{color:t,strokeWidth:a})}):null},_m=({defaultColor:e,rfId:n})=>{let t=$e(i=>i.edges),o=$e(i=>i.defaultEdgeOptions),r=(0,U.useMemo)(()=>of(t,{id:n,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[t,o,n,e]);return r.length?(0,W.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,W.jsx)("defs",{children:r.map(i=>(0,W.jsx)(Ak,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};_m.displayName="MarkerDefinitions";var Mk=(0,U.memo)(_m);function Em({x:e,y:n,label:t,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:a=[2,4],labelBgBorderRadius:l=2,children:u,className:d,...f}){let[m,p]=(0,U.useState)({x:1,y:0,width:0,height:0}),g=Ye(["react-flow__edge-textwrapper",d]),w=(0,U.useRef)(null);return(0,U.useEffect)(()=>{if(w.current){let h=w.current.getBBox();p({x:h.x,y:h.y,width:h.width,height:h.height})}},[t]),t?(0,W.jsxs)("g",{transform:`translate(${e-m.width/2} ${n-m.height/2})`,className:g,visibility:m.width?"visible":"hidden",...f,children:[r&&(0,W.jsx)("rect",{width:m.width+2*a[0],x:-a[0],y:-a[1],height:m.height+2*a[1],className:"react-flow__edge-textbg",style:i,rx:l,ry:l}),(0,W.jsx)("text",{className:"react-flow__edge-text",y:m.height/2,dy:"0.3em",ref:w,style:o,children:t}),u]}):null}Em.displayName="EdgeText";var Dk=(0,U.memo)(Em);function ha({path:e,labelX:n,labelY:t,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:a,labelBgPadding:l,labelBgBorderRadius:u,interactionWidth:d=20,...f}){return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)("path",{...f,d:e,fill:"none",className:Ye(["react-flow__edge-path",f.className])}),d?(0,W.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:d,className:"react-flow__edge-interaction"}):null,o&&Tt(n)&&Tt(t)?(0,W.jsx)(Dk,{x:n,y:t,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:a,labelBgPadding:l,labelBgBorderRadius:u}):null]})}function Zf({pos:e,x1:n,y1:t,x2:o,y2:r}){return e===ge.Left||e===ge.Right?[.5*(n+o),t]:[n,.5*(t+r)]}function Cm({sourceX:e,sourceY:n,sourcePosition:t=ge.Bottom,targetX:o,targetY:r,targetPosition:i=ge.Top}){let[a,l]=Zf({pos:t,x1:e,y1:n,x2:o,y2:r}),[u,d]=Zf({pos:i,x1:o,y1:r,x2:e,y2:n}),[f,m,p,g]=ea({sourceX:e,sourceY:n,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:u,targetControlY:d});return[`M${e},${n} C${a},${l} ${u},${d} ${o},${r}`,f,m,p,g]}function Tm(e){return(0,U.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,sourcePosition:a,targetPosition:l,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:g,style:w,markerEnd:h,markerStart:b,interactionWidth:y})=>{let[C,v,N]=Cm({sourceX:t,sourceY:o,sourcePosition:a,targetX:r,targetY:i,targetPosition:l}),E=e.isInternal?void 0:n;return(0,W.jsx)(ha,{id:E,path:C,labelX:v,labelY:N,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:g,style:w,markerEnd:h,markerStart:b,interactionWidth:y})})}var Pk=Tm({isInternal:!1}),Im=Tm({isInternal:!0});Pk.displayName="SimpleBezierEdge";Im.displayName="SimpleBezierEdgeInternal";function Om(e){return(0,U.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,label:a,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,sourcePosition:g=ge.Bottom,targetPosition:w=ge.Top,markerEnd:h,markerStart:b,pathOptions:y,interactionWidth:C})=>{let[v,N,E]=ri({sourceX:t,sourceY:o,sourcePosition:g,targetX:r,targetY:i,targetPosition:w,borderRadius:y?.borderRadius,offset:y?.offset,stepPosition:y?.stepPosition}),O=e.isInternal?void 0:n;return(0,W.jsx)(ha,{id:O,path:v,labelX:N,labelY:E,label:a,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,markerEnd:h,markerStart:b,interactionWidth:C})})}var Am=Om({isInternal:!1}),Mm=Om({isInternal:!0});Am.displayName="SmoothStepEdge";Mm.displayName="SmoothStepEdgeInternal";function Dm(e){return(0,U.memo)(({id:n,...t})=>{let o=e.isInternal?void 0:n;return(0,W.jsx)(Am,{...t,id:o,pathOptions:(0,U.useMemo)(()=>({borderRadius:0,offset:t.pathOptions?.offset}),[t.pathOptions?.offset])})})}var Rk=Dm({isInternal:!1}),Pm=Dm({isInternal:!0});Rk.displayName="StepEdge";Pm.displayName="StepEdgeInternal";function Rm(e){return(0,U.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,label:a,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,markerEnd:g,markerStart:w,interactionWidth:h})=>{let[b,y,C]=na({sourceX:t,sourceY:o,targetX:r,targetY:i}),v=e.isInternal?void 0:n;return(0,W.jsx)(ha,{id:v,path:b,labelX:y,labelY:C,label:a,labelStyle:l,labelShowBg:u,labelBgStyle:d,labelBgPadding:f,labelBgBorderRadius:m,style:p,markerEnd:g,markerStart:w,interactionWidth:h})})}var $k=Rm({isInternal:!1}),$m=Rm({isInternal:!0});$k.displayName="StraightEdge";$m.displayName="StraightEdgeInternal";function Hm(e){return(0,U.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,sourcePosition:a=ge.Bottom,targetPosition:l=ge.Top,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:g,style:w,markerEnd:h,markerStart:b,pathOptions:y,interactionWidth:C})=>{let[v,N,E]=ta({sourceX:t,sourceY:o,sourcePosition:a,targetX:r,targetY:i,targetPosition:l,curvature:y?.curvature}),O=e.isInternal?void 0:n;return(0,W.jsx)(ha,{id:O,path:v,labelX:N,labelY:E,label:u,labelStyle:d,labelShowBg:f,labelBgStyle:m,labelBgPadding:p,labelBgBorderRadius:g,style:w,markerEnd:h,markerStart:b,interactionWidth:C})})}var Hk=Hm({isInternal:!1}),Lm=Hm({isInternal:!0});Hk.displayName="BezierEdge";Lm.displayName="BezierEdgeInternal";var em={default:Lm,straight:$m,step:Pm,smoothstep:Mm,simplebezier:Im},tm={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},Lk=(e,n,t)=>t===ge.Left?e-n:t===ge.Right?e+n:e,Vk=(e,n,t)=>t===ge.Top?e-n:t===ge.Bottom?e+n:e,nm="react-flow__edgeupdater";function om({position:e,centerX:n,centerY:t,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:a,type:l}){return(0,W.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:a,className:Ye([nm,`${nm}-${l}`]),cx:Lk(n,o,e),cy:Vk(t,o,e),r:o,stroke:"transparent",fill:"transparent"})}function Fk({isReconnectable:e,reconnectRadius:n,edge:t,sourceX:o,sourceY:r,targetX:i,targetY:a,sourcePosition:l,targetPosition:u,onReconnect:d,onReconnectStart:f,onReconnectEnd:m,setReconnecting:p,setUpdateHover:g}){let w=Fe(),h=(N,E)=>{if(N.button!==0)return;let{autoPanOnConnect:O,domNode:R,connectionMode:D,connectionRadius:z,lib:oe,onConnectStart:K,cancelConnection:te,nodeLookup:Q,rfId:I,panBy:L,updateConnection:F}=w.getState(),B=E.type==="target",Y=(re,ce)=>{p(!1),m?.(re,t,E.type,ce)},J=re=>d?.(t,re),ie=(re,ce)=>{p(!0),f?.(N,t,E.type),K?.(re,ce)};sa.onPointerDown(N.nativeEvent,{autoPanOnConnect:O,connectionMode:D,connectionRadius:z,domNode:R,handleId:E.id,nodeId:E.nodeId,nodeLookup:Q,isTarget:B,edgeUpdaterType:E.type,lib:oe,flowId:I,cancelConnection:te,panBy:L,isValidConnection:(...re)=>w.getState().isValidConnection?.(...re)??!0,onConnect:J,onConnectStart:ie,onConnectEnd:(...re)=>w.getState().onConnectEnd?.(...re),onReconnectEnd:Y,updateConnection:F,getTransform:()=>w.getState().transform,getFromHandle:()=>w.getState().connection.fromHandle,dragThreshold:w.getState().connectionDragThreshold,handleDomNode:N.currentTarget})},b=N=>h(N,{nodeId:t.target,id:t.targetHandle??null,type:"target"}),y=N=>h(N,{nodeId:t.source,id:t.sourceHandle??null,type:"source"}),C=()=>g(!0),v=()=>g(!1);return(0,W.jsxs)(W.Fragment,{children:[(e===!0||e==="source")&&(0,W.jsx)(om,{position:l,centerX:o,centerY:r,radius:n,onMouseDown:b,onMouseEnter:C,onMouseOut:v,type:"source"}),(e===!0||e==="target")&&(0,W.jsx)(om,{position:u,centerX:i,centerY:a,radius:n,onMouseDown:y,onMouseEnter:C,onMouseOut:v,type:"target"})]})}function zk({id:e,edgesFocusable:n,edgesReconnectable:t,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:a,onMouseEnter:l,onMouseMove:u,onMouseLeave:d,reconnectRadius:f,onReconnect:m,onReconnectStart:p,onReconnectEnd:g,rfId:w,edgeTypes:h,noPanClassName:b,onError:y,disableKeyboardA11y:C}){let v=$e(fe=>fe.edgeLookup.get(e)),N=$e(fe=>fe.defaultEdgeOptions);v=N?{...N,...v}:v;let E=v.type||"default",O=h?.[E]||em[E];O===void 0&&(y?.("011",St.error011(E)),E="default",O=h?.default||em.default);let R=!!(v.focusable||n&&typeof v.focusable>"u"),D=typeof m<"u"&&(v.reconnectable||t&&typeof v.reconnectable>"u"),z=!!(v.selectable||o&&typeof v.selectable>"u"),oe=(0,U.useRef)(null),[K,te]=(0,U.useState)(!1),[Q,I]=(0,U.useState)(!1),L=Fe(),{zIndex:F=v.zIndex,sourceX:B,sourceY:Y,targetX:J,targetY:ie,sourcePosition:re,targetPosition:ce}=$e((0,U.useCallback)(fe=>{let de=fe.nodeLookup.get(v.source),ve=fe.nodeLookup.get(v.target);if(!de||!ve)return tm;let Ne=nf({id:e,sourceNode:de,targetNode:ve,sourceHandle:v.sourceHandle||null,targetHandle:v.targetHandle||null,connectionMode:fe.connectionMode,onError:y}),Ie=Zp({selected:v.selected,zIndex:v.zIndex,sourceNode:de,targetNode:ve,elevateOnSelect:fe.elevateEdgesOnSelect,zIndexMode:fe.zIndexMode});return{...Ne||tm,zIndex:Ie}},[v.source,v.target,v.sourceHandle,v.targetHandle,v.selected,v.zIndex,y]),Ue),Se=(0,U.useMemo)(()=>v.markerStart?`url('#${oa(v.markerStart,w)}')`:void 0,[v.markerStart,w]),pe=(0,U.useMemo)(()=>v.markerEnd?`url('#${oa(v.markerEnd,w)}')`:void 0,[v.markerEnd,w]);if(v.hidden||B===null||Y===null||J===null||ie===null)return null;let ke=fe=>{let{addSelectedEdges:de,unselectNodesAndEdges:ve,multiSelectionActive:Ne}=L.getState();z&&(L.setState({nodesSelectionActive:!1}),v.selected&&Ne?(ve({nodes:[],edges:[v]}),oe.current?.blur()):de([e])),r&&r(fe,v)},_e=i?fe=>{i(fe,{...v})}:void 0,we=a?fe=>{a(fe,{...v})}:void 0,ee=l?fe=>{l(fe,{...v})}:void 0,ae=u?fe=>{u(fe,{...v})}:void 0,ye=d?fe=>{d(fe,{...v})}:void 0,xe=fe=>{if(!C&&dc.includes(fe.key)&&z){let{unselectNodesAndEdges:de,addSelectedEdges:ve}=L.getState();fe.key==="Escape"?(oe.current?.blur(),de({edges:[v]})):ve([e])}};return(0,W.jsx)("svg",{style:{zIndex:F},children:(0,W.jsxs)("g",{className:Ye(["react-flow__edge",`react-flow__edge-${E}`,v.className,b,{selected:v.selected,animated:v.animated,inactive:!z&&!r,updating:K,selectable:z}]),onClick:ke,onDoubleClick:_e,onContextMenu:we,onMouseEnter:ee,onMouseMove:ae,onMouseLeave:ye,onKeyDown:R?xe:void 0,tabIndex:R?0:void 0,role:v.ariaRole??(R?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":v.ariaLabel===null?void 0:v.ariaLabel||`Edge from ${v.source} to ${v.target}`,"aria-describedby":R?`${dm}-${w}`:void 0,ref:oe,...v.domAttributes,children:[!Q&&(0,W.jsx)(O,{id:e,source:v.source,target:v.target,type:v.type,selected:v.selected,animated:v.animated,selectable:z,deletable:v.deletable??!0,label:v.label,labelStyle:v.labelStyle,labelShowBg:v.labelShowBg,labelBgStyle:v.labelBgStyle,labelBgPadding:v.labelBgPadding,labelBgBorderRadius:v.labelBgBorderRadius,sourceX:B,sourceY:Y,targetX:J,targetY:ie,sourcePosition:re,targetPosition:ce,data:v.data,style:v.style,sourceHandleId:v.sourceHandle,targetHandleId:v.targetHandle,markerStart:Se,markerEnd:pe,pathOptions:"pathOptions"in v?v.pathOptions:void 0,interactionWidth:v.interactionWidth}),D&&(0,W.jsx)(Fk,{edge:v,isReconnectable:D,reconnectRadius:f,onReconnect:m,onReconnectStart:p,onReconnectEnd:g,sourceX:B,sourceY:Y,targetX:J,targetY:ie,sourcePosition:re,targetPosition:ce,setUpdateHover:te,setReconnecting:I})]})})}var Bk=(0,U.memo)(zk),jk=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Vm({defaultMarkerColor:e,onlyRenderVisibleElements:n,rfId:t,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:a,onEdgeMouseEnter:l,onEdgeMouseMove:u,onEdgeMouseLeave:d,onEdgeClick:f,reconnectRadius:m,onEdgeDoubleClick:p,onReconnectStart:g,onReconnectEnd:w,disableKeyboardA11y:h}){let{edgesFocusable:b,edgesReconnectable:y,elementsSelectable:C,onError:v}=$e(jk,Ue),N=Ck(n);return(0,W.jsxs)("div",{className:"react-flow__edges",children:[(0,W.jsx)(Mk,{defaultColor:e,rfId:t}),N.map(E=>(0,W.jsx)(Bk,{id:E,edgesFocusable:b,edgesReconnectable:y,elementsSelectable:C,noPanClassName:r,onReconnect:i,onContextMenu:a,onMouseEnter:l,onMouseMove:u,onMouseLeave:d,onClick:f,reconnectRadius:m,onDoubleClick:p,onReconnectStart:g,onReconnectEnd:w,rfId:t,onError:v,edgeTypes:o,disableKeyboardA11y:h},E))]})}Vm.displayName="EdgeRenderer";var Uk=(0,U.memo)(Vm),rm=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function qk({children:e}){let n=Fe(),t=(0,U.useRef)(null),[o]=(0,U.useState)(()=>n.getState().transform);return bm(()=>{let r=null,i=()=>{let a=n.getState().transform;r&&a[0]===r[0]&&a[1]===r[1]&&a[2]===r[2]||(r=a,t.current&&(t.current.style.transform=rm(a)))};return i(),n.subscribe(i)},[n]),(0,W.jsx)("div",{ref:t,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:rm(o)},children:e})}function Wk(e){let n=si(),t=(0,U.useRef)(!1);(0,U.useEffect)(()=>{!t.current&&n.viewportInitialized&&e&&(setTimeout(()=>e(n),1),t.current=!0)},[e,n.viewportInitialized])}var Kk=e=>e.panZoom?.syncViewport;function Yk(e){let n=$e(Kk),t=Fe();return(0,U.useEffect)(()=>{e&&(n?.(e),t.setState({transform:[e.x,e.y,e.zoom]}))},[e,n]),null}function im(e){return e.connection.inProgress?{...e.connection,to:qo(e.connection.to,e.transform)}:{...e.connection}}function Jk(e){return e?t=>{let o=im(t);return e(o)}:im}function Gk(e){let n=Jk(e);return $e(n,Ue)}var Xk=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function Qk({containerStyle:e,style:n,type:t,component:o}){let{nodesConnectable:r,width:i,height:a,isValid:l,inProgress:u}=$e(Xk,Ue);return!(i&&r&&u)?null:(0,W.jsx)("svg",{style:e,width:i,height:a,className:"react-flow__connectionline react-flow__container",children:(0,W.jsx)("g",{className:Ye(["react-flow__connection",Nc(l)]),children:(0,W.jsx)(Fm,{style:n,type:t,CustomComponent:o,isValid:l})})})}var Fm=({style:e,type:n=ln.Bezier,CustomComponent:t,isValid:o})=>{let{inProgress:r,from:i,fromNode:a,fromHandle:l,fromPosition:u,to:d,toNode:f,toHandle:m,toPosition:p,pointer:g}=Gk();if(!r)return;if(t)return(0,W.jsx)(t,{connectionLineType:n,connectionLineStyle:e,fromNode:a,fromHandle:l,fromX:i.x,fromY:i.y,toX:d.x,toY:d.y,fromPosition:u,toPosition:p,connectionStatus:Nc(o),toNode:f,toHandle:m,pointer:g});let w="",h={sourceX:i.x,sourceY:i.y,sourcePosition:u,targetX:d.x,targetY:d.y,targetPosition:p};switch(n){case ln.Bezier:[w]=ta(h);break;case ln.SimpleBezier:[w]=Cm(h);break;case ln.Step:[w]=ri({...h,borderRadius:0});break;case ln.SmoothStep:[w]=ri(h);break;default:[w]=na(h)}return(0,W.jsx)("path",{d:w,fill:"none",className:"react-flow__connection-path",style:e})};Fm.displayName="ConnectionLine";var Zk={};function sm(e=Zk){let n=(0,U.useRef)(e),t=Fe();(0,U.useEffect)(()=>{},[e])}function eS(){let e=Fe(),n=(0,U.useRef)(!1);(0,U.useEffect)(()=>{},[])}function zm({nodeTypes:e,edgeTypes:n,onInit:t,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:a,onNodeMouseEnter:l,onNodeMouseMove:u,onNodeMouseLeave:d,onNodeContextMenu:f,onSelectionContextMenu:m,onSelectionStart:p,onSelectionEnd:g,connectionLineType:w,connectionLineStyle:h,connectionLineComponent:b,connectionLineContainerStyle:y,selectionKeyCode:C,selectionOnDrag:v,selectionMode:N,multiSelectionKeyCode:E,panActivationKeyCode:O,zoomActivationKeyCode:R,deleteKeyCode:D,onlyRenderVisibleElements:z,elementsSelectable:oe,defaultViewport:K,translateExtent:te,minZoom:Q,maxZoom:I,preventScrolling:L,defaultMarkerColor:F,zoomOnScroll:B,zoomOnPinch:Y,panOnScroll:J,panOnScrollSpeed:ie,panOnScrollMode:re,zoomOnDoubleClick:ce,panOnDrag:Se,autoPanOnSelection:pe,onPaneClick:ke,onPaneMouseEnter:_e,onPaneMouseMove:we,onPaneMouseLeave:ee,onPaneScroll:ae,onPaneContextMenu:ye,paneClickDistance:xe,nodeClickDistance:fe,onEdgeContextMenu:de,onEdgeMouseEnter:ve,onEdgeMouseMove:Ne,onEdgeMouseLeave:Ie,reconnectRadius:Re,onReconnect:Nt,onReconnectStart:ct,onReconnectEnd:Xe,noDragClassName:ut,noWheelClassName:Yt,noPanClassName:Jt,disableKeyboardA11y:_t,nodeExtent:dt,rfId:pt,viewport:wt,onViewportChange:yt,nodesDraggable:Nn}){return sm(e),sm(n),eS(),Wk(t),Yk(wt),(0,W.jsx)(bk,{onPaneClick:ke,onPaneMouseEnter:_e,onPaneMouseMove:we,onPaneMouseLeave:ee,onPaneContextMenu:ye,onPaneScroll:ae,paneClickDistance:xe,deleteKeyCode:D,selectionKeyCode:C,selectionOnDrag:v,selectionMode:N,onSelectionStart:p,onSelectionEnd:g,multiSelectionKeyCode:E,panActivationKeyCode:O,zoomActivationKeyCode:R,elementsSelectable:oe,zoomOnScroll:B,zoomOnPinch:Y,zoomOnDoubleClick:ce,panOnScroll:J,panOnScrollSpeed:ie,panOnScrollMode:re,panOnDrag:Se,autoPanOnSelection:pe,defaultViewport:K,translateExtent:te,minZoom:Q,maxZoom:I,onSelectionContextMenu:m,preventScrolling:L,noDragClassName:ut,noWheelClassName:Yt,noPanClassName:Jt,disableKeyboardA11y:_t,onViewportChange:yt,isControlledViewport:!!wt,children:(0,W.jsxs)(qk,{children:[(0,W.jsx)(Uk,{edgeTypes:n,onEdgeClick:r,onEdgeDoubleClick:a,onReconnect:Nt,onReconnectStart:ct,onReconnectEnd:Xe,onlyRenderVisibleElements:z,onEdgeContextMenu:de,onEdgeMouseEnter:ve,onEdgeMouseMove:Ne,onEdgeMouseLeave:Ie,reconnectRadius:Re,defaultMarkerColor:F,noPanClassName:Jt,disableKeyboardA11y:_t,rfId:pt}),(0,W.jsx)(Qk,{style:h,type:w,component:b,containerStyle:y}),(0,W.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,W.jsx)(Ek,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:l,onNodeMouseMove:u,onNodeMouseLeave:d,onNodeContextMenu:f,nodeClickDistance:fe,onlyRenderVisibleElements:z,noPanClassName:Jt,noDragClassName:ut,disableKeyboardA11y:_t,nodeExtent:dt,rfId:pt,nodesDraggable:Nn}),(0,W.jsx)("div",{className:"react-flow__viewport-portal"})]})})}zm.displayName="GraphView";var tS=(0,U.memo)(zm),nS=vc("React Flow","https://reactflow.dev/"),am=({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:a,fitViewOptions:l,minZoom:u=.5,maxZoom:d=2,nodeOrigin:f,nodeExtent:m,zIndexMode:p="basic"}={})=>{let g=new Map,w=new Map,h=new Map,b=new Map,y=o??n??[],C=t??e??[],v=f??[0,0],N=m??zo;Dc(h,b,y);let{nodesInitialized:E}=ra(C,g,w,{nodeOrigin:v,nodeExtent:N,zIndexMode:p}),O=[0,0,1];if(a&&r&&i){let R=Bo(g,{filter:K=>!!((K.width||K.initialWidth)&&(K.height||K.initialHeight))}),{x:D,y:z,zoom:oe}=oi(R,r,i,u,d,l?.padding??.1);O=[D,z,oe]}return{rfId:"1",width:r??0,height:i??0,transform:O,nodes:C,nodesInitialized:E,nodeLookup:g,parentLookup:w,edges:y,edgeLookup:b,connectionLookup:h,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:t!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:u,maxZoom:d,translateExtent:zo,nodeExtent:N,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:Vn.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:v,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:a??!1,fitViewOptions:l,fitViewResolver:null,connection:{...fc},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:nS,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:pc,zIndexMode:p,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},oS=({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:a,fitViewOptions:l,minZoom:u,maxZoom:d,nodeOrigin:f,nodeExtent:m,zIndexMode:p})=>$f((g,w)=>{async function h(){let{nodeLookup:b,panZoom:y,fitViewOptions:C,fitViewResolver:v,width:N,height:E,minZoom:O,maxZoom:R}=w();y&&(await Kp({nodes:b,width:N,height:E,panZoom:y,minZoom:O,maxZoom:R},C),v?.resolve(!0),g({fitViewResolver:null}))}return{...am({nodes:e,edges:n,width:r,height:i,fitView:a,fitViewOptions:l,minZoom:u,maxZoom:d,nodeOrigin:f,nodeExtent:m,defaultNodes:t,defaultEdges:o,zIndexMode:p}),setNodes:b=>{let{nodeLookup:y,parentLookup:C,nodeOrigin:v,nodeExtent:N,elevateNodesOnSelect:E,fitViewQueued:O,zIndexMode:R,nodesSelectionActive:D}=w(),{nodesInitialized:z,hasSelectedNodes:oe}=ra(b,y,C,{nodeOrigin:v,nodeExtent:N,elevateNodesOnSelect:E,checkEquality:!0,zIndexMode:R}),K=D&&oe;O&&z?(h(),g({nodes:b,nodesInitialized:z,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:K})):g({nodes:b,nodesInitialized:z,nodesSelectionActive:K})},setEdges:b=>{let{connectionLookup:y,edgeLookup:C}=w();Dc(y,C,b),g({edges:b})},setDefaultNodesAndEdges:(b,y)=>{if(b){let{setNodes:C}=w();C(b),g({hasDefaultNodes:!0})}if(y){let{setEdges:C}=w();C(y),g({hasDefaultEdges:!0})}},updateNodeInternals:b=>{let{triggerNodeChanges:y,nodeLookup:C,parentLookup:v,domNode:N,nodeOrigin:E,nodeExtent:O,debug:R,fitViewQueued:D,zIndexMode:z}=w(),{changes:oe,updatedInternals:K}=lf(b,C,v,N,E,O,z);K&&(sf(C,v,{nodeOrigin:E,nodeExtent:O,zIndexMode:z}),D?(h(),g({fitViewQueued:!1,fitViewOptions:void 0})):g({}),oe?.length>0&&(R&&console.log("React Flow: trigger node changes",oe),y?.(oe)))},updateNodePositions:(b,y=!1)=>{let C=[],v=[],{nodeLookup:N,triggerNodeChanges:E,connection:O,updateConnection:R,onNodesChangeMiddlewareMap:D}=w();for(let[z,oe]of b){let K=N.get(z),te=!!(K?.expandParent&&K?.parentId&&oe?.position),Q={id:z,type:"position",position:te?{x:Math.max(0,oe.position.x),y:Math.max(0,oe.position.y)}:oe.position,dragging:y};if(K&&O.inProgress&&O.fromNode.id===K.id){let I=Fn(K,O.fromHandle,ge.Left,!0);R({...O,from:I})}te&&K.parentId&&C.push({id:z,parentId:K.parentId,rect:{...oe.internals.positionAbsolute,width:oe.measured.width??0,height:oe.measured.height??0}}),v.push(Q)}if(C.length>0){let{parentLookup:z,nodeOrigin:oe}=w(),K=ia(C,N,z,oe);v.push(...K)}for(let z of D.values())v=z(v);E(v)},triggerNodeChanges:b=>{let{onNodesChange:y,setNodes:C,nodes:v,hasDefaultNodes:N,debug:E}=w();if(b?.length){if(N){let O=mm(b,v);C(O)}E&&console.log("React Flow: trigger node changes",b),y?.(b)}},triggerEdgeChanges:b=>{let{onEdgesChange:y,setEdges:C,edges:v,hasDefaultEdges:N,debug:E}=w();if(b?.length){if(N){let O=hm(b,v);C(O)}E&&console.log("React Flow: trigger edge changes",b),y?.(b)}},addSelectedNodes:b=>{let{multiSelectionActive:y,edgeLookup:C,nodeLookup:v,triggerNodeChanges:N,triggerEdgeChanges:E}=w();if(y){let O=b.map(R=>co(R,!0));N(O);return}N(Yo(v,new Set([...b]))),E(Yo(C))},addSelectedEdges:b=>{let{multiSelectionActive:y,edgeLookup:C,nodeLookup:v,triggerNodeChanges:N,triggerEdgeChanges:E}=w();if(y){let O=b.map(R=>co(R,!0));E(O);return}E(Yo(C,new Set([...b]))),N(Yo(v,new Set))},unselectNodesAndEdges:({nodes:b,edges:y}={})=>{let{edges:C,nodes:v,nodeLookup:N,triggerNodeChanges:E,triggerEdgeChanges:O}=w(),R=b||v,D=y||C,z=[];for(let K of R)K.selected&&z.push(co(K.id,!1));let oe=[];for(let K of D)K.selected&&oe.push(co(K.id,!1));E(z),O(oe)},setMinZoom:b=>{let{panZoom:y,maxZoom:C}=w();y?.setScaleExtent([b,C]),g({minZoom:b})},setMaxZoom:b=>{let{panZoom:y,minZoom:C}=w();y?.setScaleExtent([C,b]),g({maxZoom:b})},setTranslateExtent:b=>{w().panZoom?.setTranslateExtent(b),g({translateExtent:b})},resetSelectedElements:()=>{let{edges:b,nodes:y,triggerNodeChanges:C,triggerEdgeChanges:v,elementsSelectable:N}=w();if(!N)return;let E=y.reduce((R,D)=>D.selected?[...R,co(D.id,!1)]:R,[]),O=b.reduce((R,D)=>D.selected?[...R,co(D.id,!1)]:R,[]);C(E),v(O)},setNodeExtent:b=>{let{nodes:y,nodeLookup:C,parentLookup:v,nodeOrigin:N,elevateNodesOnSelect:E,nodeExtent:O,zIndexMode:R}=w();b[0][0]===O[0][0]&&b[0][1]===O[0][1]&&b[1][0]===O[1][0]&&b[1][1]===O[1][1]||(ra(y,C,v,{nodeOrigin:N,nodeExtent:b,elevateNodesOnSelect:E,checkEquality:!1,zIndexMode:R}),g({nodeExtent:b}))},panBy:b=>{let{transform:y,width:C,height:v,panZoom:N,translateExtent:E}=w();return cf({delta:b,panZoom:N,transform:y,translateExtent:E,width:C,height:v})},setCenter:async(b,y,C)=>{let{width:v,height:N,maxZoom:E,panZoom:O}=w();if(!O)return!1;let R=typeof C?.zoom<"u"?C.zoom:E;return await O.setViewport({x:v/2-b*R,y:N/2-y*R,zoom:R},{duration:C?.duration,ease:C?.ease,interpolate:C?.interpolate}),!0},cancelConnection:()=>{g({connection:{...fc}})},updateConnection:b=>{g({connection:b})},reset:()=>g({...am()})}},Object.is);function zc({initialNodes:e,initialEdges:n,defaultNodes:t,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:a,initialMaxZoom:l,initialFitViewOptions:u,fitView:d,nodeOrigin:f,nodeExtent:m,zIndexMode:p,children:g}){let[w]=(0,U.useState)(()=>oS({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:d,minZoom:a,maxZoom:l,fitViewOptions:u,nodeOrigin:f,nodeExtent:m,zIndexMode:p}));return(0,W.jsx)(vx,{value:w,children:(0,W.jsx)(jx,{children:(0,W.jsx)(rk,{children:g})})})}function rS({children:e,nodes:n,edges:t,defaultNodes:o,defaultEdges:r,width:i,height:a,fitView:l,fitViewOptions:u,minZoom:d,maxZoom:f,nodeOrigin:m,nodeExtent:p,zIndexMode:g}){return(0,U.useContext)(pa)?(0,W.jsx)(W.Fragment,{children:e}):(0,W.jsx)(zc,{initialNodes:n,initialEdges:t,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:a,fitView:l,initialFitViewOptions:u,initialMinZoom:d,initialMaxZoom:f,nodeOrigin:m,nodeExtent:p,zIndexMode:g,children:e})}var iS={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function sS({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:a,onNodeClick:l,onEdgeClick:u,onInit:d,onMove:f,onMoveStart:m,onMoveEnd:p,onConnect:g,onConnectStart:w,onConnectEnd:h,onClickConnectStart:b,onClickConnectEnd:y,onNodeMouseEnter:C,onNodeMouseMove:v,onNodeMouseLeave:N,onNodeContextMenu:E,onNodeDoubleClick:O,onNodeDragStart:R,onNodeDrag:D,onNodeDragStop:z,onNodesDelete:oe,onEdgesDelete:K,onDelete:te,onSelectionChange:Q,onSelectionDragStart:I,onSelectionDrag:L,onSelectionDragStop:F,onSelectionContextMenu:B,onSelectionStart:Y,onSelectionEnd:J,onBeforeDelete:ie,connectionMode:re,connectionLineType:ce=ln.Bezier,connectionLineStyle:Se,connectionLineComponent:pe,connectionLineContainerStyle:ke,deleteKeyCode:_e="Backspace",selectionKeyCode:we="Shift",selectionOnDrag:ee=!1,selectionMode:ae=io.Full,panActivationKeyCode:ye="Space",multiSelectionKeyCode:xe=Wo()?"Meta":"Control",zoomActivationKeyCode:fe=Wo()?"Meta":"Control",snapToGrid:de,snapGrid:ve,onlyRenderVisibleElements:Ne=!1,selectNodesOnDrag:Ie,nodesDraggable:Re,autoPanOnNodeFocus:Nt,nodesConnectable:ct,nodesFocusable:Xe,nodeOrigin:ut=pm,edgesFocusable:Yt,edgesReconnectable:Jt,elementsSelectable:_t=!0,defaultViewport:dt=Dx,minZoom:pt=.5,maxZoom:wt=2,translateExtent:yt=zo,preventScrolling:Nn=!0,nodeExtent:ft,defaultMarkerColor:Mt="#b1b1b7",zoomOnScroll:Go=!0,zoomOnPinch:mi=!0,panOnScroll:Aa=!1,panOnScrollSpeed:cn=.5,panOnScrollMode:jn=kn.Free,zoomOnDoubleClick:un=!0,panOnDrag:Ma=!0,onPaneClick:ot,onPaneMouseEnter:Xo,onPaneMouseMove:po,onPaneMouseLeave:Qo,onPaneScroll:hi,onPaneContextMenu:Da,paneClickDistance:gi=1,nodeClickDistance:Zo=0,children:Un,onReconnect:er,onReconnectStart:tr,onReconnectEnd:qe,onEdgeContextMenu:Pa,onEdgeDoubleClick:bi,onEdgeMouseEnter:wi,onEdgeMouseMove:yi,onEdgeMouseLeave:vi,reconnectRadius:nr=10,onNodesChange:or,onEdgesChange:fo,noDragClassName:Ra="nodrag",noWheelClassName:xi="nowheel",noPanClassName:rr="nopan",fitView:Le,fitViewOptions:qn,connectOnClick:ki,attributionPosition:Si,proOptions:$a,defaultEdgeOptions:ir,elevateNodesOnSelect:Qe=!0,elevateEdgesOnSelect:Et=!1,disableKeyboardA11y:sr=!1,autoPanOnConnect:Be,autoPanOnNodeDrag:ar,autoPanOnSelection:Ni=!0,autoPanSpeed:lr,connectionRadius:_i,isValidConnection:cr,onError:ur,style:dr,id:mo,nodeDragThreshold:pr,connectionDragThreshold:Ha,viewport:fr,onViewportChange:La,width:Gt,height:Wn,colorMode:Ei="light",debug:Ci,onScroll:mr,ariaLabelConfig:Ti,zIndexMode:ho="basic",...Ae},Ii){let _n=mo||"1",Oi=Hx(Ei),Kn=(0,U.useCallback)(Dt=>{Dt.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),mr?.(Dt)},[mr]);return(0,W.jsx)("div",{"data-testid":"rf__wrapper",...Ae,onScroll:Kn,style:{...dr,...iS},ref:Ii,className:Ye(["react-flow",r,Oi]),id:mo,role:"application",children:(0,W.jsxs)(rS,{nodes:e,edges:n,width:Gt,height:Wn,fitView:Le,fitViewOptions:qn,minZoom:pt,maxZoom:wt,nodeOrigin:ut,nodeExtent:ft,zIndexMode:ho,children:[(0,W.jsx)($x,{nodes:e,edges:n,defaultNodes:t,defaultEdges:o,onConnect:g,onConnectStart:w,onConnectEnd:h,onClickConnectStart:b,onClickConnectEnd:y,nodesDraggable:Re,autoPanOnNodeFocus:Nt,nodesConnectable:ct,nodesFocusable:Xe,edgesFocusable:Yt,edgesReconnectable:Jt,elementsSelectable:_t,elevateNodesOnSelect:Qe,elevateEdgesOnSelect:Et,minZoom:pt,maxZoom:wt,nodeExtent:ft,onNodesChange:or,onEdgesChange:fo,snapToGrid:de,snapGrid:ve,connectionMode:re,translateExtent:yt,connectOnClick:ki,defaultEdgeOptions:ir,fitView:Le,fitViewOptions:qn,onNodesDelete:oe,onEdgesDelete:K,onDelete:te,onNodeDragStart:R,onNodeDrag:D,onNodeDragStop:z,onSelectionDrag:L,onSelectionDragStart:I,onSelectionDragStop:F,onMove:f,onMoveStart:m,onMoveEnd:p,noPanClassName:rr,nodeOrigin:ut,rfId:_n,autoPanOnConnect:Be,autoPanOnNodeDrag:ar,autoPanSpeed:lr,onError:ur,connectionRadius:_i,isValidConnection:cr,selectNodesOnDrag:Ie,nodeDragThreshold:pr,connectionDragThreshold:Ha,onBeforeDelete:ie,debug:Ci,ariaLabelConfig:Ti,zIndexMode:ho}),(0,W.jsx)(tS,{onInit:d,onNodeClick:l,onEdgeClick:u,onNodeMouseEnter:C,onNodeMouseMove:v,onNodeMouseLeave:N,onNodeContextMenu:E,onNodeDoubleClick:O,nodeTypes:i,edgeTypes:a,connectionLineType:ce,connectionLineStyle:Se,connectionLineComponent:pe,connectionLineContainerStyle:ke,selectionKeyCode:we,selectionOnDrag:ee,selectionMode:ae,deleteKeyCode:_e,multiSelectionKeyCode:xe,panActivationKeyCode:ye,zoomActivationKeyCode:fe,onlyRenderVisibleElements:Ne,defaultViewport:dt,translateExtent:yt,minZoom:pt,maxZoom:wt,preventScrolling:Nn,zoomOnScroll:Go,zoomOnPinch:mi,zoomOnDoubleClick:un,panOnScroll:Aa,panOnScrollSpeed:cn,panOnScrollMode:jn,panOnDrag:Ma,autoPanOnSelection:Ni,onPaneClick:ot,onPaneMouseEnter:Xo,onPaneMouseMove:po,onPaneMouseLeave:Qo,onPaneScroll:hi,onPaneContextMenu:Da,paneClickDistance:gi,nodeClickDistance:Zo,onSelectionContextMenu:B,onSelectionStart:Y,onSelectionEnd:J,onReconnect:er,onReconnectStart:tr,onReconnectEnd:qe,onEdgeContextMenu:Pa,onEdgeDoubleClick:bi,onEdgeMouseEnter:wi,onEdgeMouseMove:yi,onEdgeMouseLeave:vi,reconnectRadius:nr,defaultMarkerColor:Mt,noDragClassName:Ra,noWheelClassName:xi,noPanClassName:rr,rfId:_n,disableKeyboardA11y:sr,nodeExtent:ft,viewport:fr,onViewportChange:La,nodesDraggable:Re}),(0,W.jsx)(Mx,{onSelectionChange:Q}),Un,(0,W.jsx)(Cx,{proOptions:$a,position:Si}),(0,W.jsx)(Ex,{rfId:_n,disableKeyboardA11y:sr})]})})}var Bm=gm(sS);function jm(){let e=Fe();return(0,U.useCallback)(n=>{let{domNode:t,updateNodeInternals:o}=e.getState(),r=Array.isArray(n)?n:[n],i=new Map;r.forEach(a=>{let l=t?.querySelector(`.react-flow__node[data-id="${a}"]`);l&&i.set(a,{id:a,nodeElement:l,force:!0})}),requestAnimationFrame(()=>o(i,{triggerFitView:!1}))},[])}function Um(e){let[n,t]=(0,U.useState)(e),o=(0,U.useCallback)(r=>t(i=>mm(r,i)),[]);return[n,t,o]}function qm(e){let[n,t]=(0,U.useState)(e),o=(0,U.useCallback)(r=>t(i=>hm(r,i)),[]);return[n,t,o]}var AO=St.error014();function aS({dimensions:e,lineWidth:n,variant:t,className:o}){return(0,W.jsx)("path",{strokeWidth:n,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:Ye(["react-flow__background-pattern",t,o])})}function lS({radius:e,className:n}){return(0,W.jsx)("circle",{cx:e,cy:e,r:e,className:Ye(["react-flow__background-pattern","dots",n])})}var Bn;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(Bn||(Bn={}));var cS={[Bn.Dots]:1,[Bn.Lines]:1,[Bn.Cross]:6},uS=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Wm({id:e,variant:n=Bn.Dots,gap:t=20,size:o,lineWidth:r=1,offset:i=0,color:a,bgColor:l,style:u,className:d,patternClassName:f}){let m=(0,U.useRef)(null),{transform:p,patternId:g}=$e(uS,Ue),w=o||cS[n],h=n===Bn.Dots,b=n===Bn.Cross,y=Array.isArray(t)?t:[t,t],C=[y[0]*p[2]||1,y[1]*p[2]||1],v=w*p[2],N=Array.isArray(i)?i:[i,i],E=b?[v,v]:C,O=[N[0]*p[2]+E[0]/2,N[1]*p[2]+E[1]/2],R=`${g}${e||""}`;return(0,W.jsxs)("svg",{className:Ye(["react-flow__background",d]),style:{...u,...ma,"--xy-background-color-props":l,"--xy-background-pattern-color-props":a},ref:m,"data-testid":"rf__background",children:[(0,W.jsx)("pattern",{id:R,x:p[0]%C[0],y:p[1]%C[1],width:C[0],height:C[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${O[0]},-${O[1]})`,children:h?(0,W.jsx)(lS,{radius:v/2,className:f}):(0,W.jsx)(aS,{dimensions:E,lineWidth:r,variant:n,className:f})}),(0,W.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${R})`})]})}Wm.displayName="Background";var Km=(0,U.memo)(Wm);function dS(){return(0,W.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,W.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function pS(){return(0,W.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,W.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function fS(){return(0,W.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,W.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function mS(){return(0,W.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,W.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function hS(){return(0,W.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,W.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function ua({children:e,className:n,...t}){return(0,W.jsx)("button",{type:"button",className:Ye(["react-flow__controls-button",n]),...t,children:e})}var gS=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Ym({style:e,showZoom:n=!0,showFitView:t=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:a,onFitView:l,onInteractiveChange:u,className:d,children:f,position:m="bottom-left",orientation:p="vertical","aria-label":g}){let w=Fe(),{isInteractive:h,minZoomReached:b,maxZoomReached:y,ariaLabelConfig:C}=$e(gS,Ue),{zoomIn:v,zoomOut:N,fitView:E}=si(),O=()=>{v(),i?.()},R=()=>{N(),a?.()},D=()=>{E(r),l?.()},z=()=>{w.setState({nodesDraggable:!h,nodesConnectable:!h,elementsSelectable:!h}),u?.(!h)};return(0,W.jsxs)(fa,{className:Ye(["react-flow__controls",p==="horizontal"?"horizontal":"vertical",d]),position:m,style:e,"data-testid":"rf__controls","aria-label":g??C["controls.ariaLabel"],children:[n&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(ua,{onClick:O,className:"react-flow__controls-zoomin",title:C["controls.zoomIn.ariaLabel"],"aria-label":C["controls.zoomIn.ariaLabel"],disabled:y,children:(0,W.jsx)(dS,{})}),(0,W.jsx)(ua,{onClick:R,className:"react-flow__controls-zoomout",title:C["controls.zoomOut.ariaLabel"],"aria-label":C["controls.zoomOut.ariaLabel"],disabled:b,children:(0,W.jsx)(pS,{})})]}),t&&(0,W.jsx)(ua,{className:"react-flow__controls-fitview",onClick:D,title:C["controls.fitView.ariaLabel"],"aria-label":C["controls.fitView.ariaLabel"],children:(0,W.jsx)(fS,{})}),o&&(0,W.jsx)(ua,{className:"react-flow__controls-interactive",onClick:z,title:C["controls.interactive.ariaLabel"],"aria-label":C["controls.interactive.ariaLabel"],children:h?(0,W.jsx)(hS,{}):(0,W.jsx)(mS,{})}),f]})}Ym.displayName="Controls";var Jm=(0,U.memo)(Ym);function bS({id:e,x:n,y:t,width:o,height:r,style:i,color:a,strokeColor:l,strokeWidth:u,className:d,borderRadius:f,shapeRendering:m,selected:p,onClick:g}){let{background:w,backgroundColor:h}=i||{},b=a||w||h;return(0,W.jsx)("rect",{className:Ye(["react-flow__minimap-node",{selected:p},d]),x:n,y:t,rx:f,ry:f,width:o,height:r,style:{fill:b,stroke:l,strokeWidth:u},shapeRendering:m,onClick:g?y=>g(y,e):void 0})}var wS=(0,U.memo)(bS),yS=e=>e.nodes.map(n=>n.id),Hc=e=>e instanceof Function?e:()=>e;function vS({nodeStrokeColor:e,nodeColor:n,nodeClassName:t="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=wS,onClick:a}){let l=$e(yS,Ue),u=Hc(n),d=Hc(e),f=Hc(t),m=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,W.jsx)(W.Fragment,{children:l.map(p=>(0,W.jsx)(kS,{id:p,nodeColorFunc:u,nodeStrokeColorFunc:d,nodeClassNameFunc:f,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:a,shapeRendering:m},p))})}function xS({id:e,nodeColorFunc:n,nodeStrokeColorFunc:t,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:a,NodeComponent:l,onClick:u}){let{node:d,x:f,y:m,width:p,height:g}=$e(w=>{let h=w.nodeLookup.get(e);if(!h)return{node:void 0,x:0,y:0,width:0,height:0};let b=h.internals.userNode,{x:y,y:C}=h.internals.positionAbsolute,{width:v,height:N}=Ot(b);return{node:b,x:y,y:C,width:v,height:N}},Ue);return!d||d.hidden||!xc(d)?null:(0,W.jsx)(l,{x:f,y:m,width:p,height:g,style:d.style,selected:!!d.selected,className:o(d),color:n(d),borderRadius:r,strokeColor:t(d),strokeWidth:i,shapeRendering:a,onClick:u,id:d.id})}var kS=(0,U.memo)(xS),SS=(0,U.memo)(vS),NS=200,_S=150,ES=e=>!e.hidden,CS=e=>{let n={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},t=!1;for(let o of e.nodeLookup.values())if(!o.hidden){t=!0;break}return{viewBB:n,boundingRect:t?wc(Bo(e.nodeLookup,{filter:ES}),n):n,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},lm=(e,n)=>e.x===n.x&&e.y===n.y&&e.width===n.width&&e.height===n.height,TS=(e,n)=>lm(e.viewBB,n.viewBB)&&lm(e.boundingRect,n.boundingRect)&&e.rfId===n.rfId&&e.panZoom===n.panZoom&&e.translateExtent===n.translateExtent&&e.flowWidth===n.flowWidth&&e.flowHeight===n.flowHeight&&e.ariaLabelConfig===n.ariaLabelConfig,IS="react-flow__minimap-desc";function Gm({style:e,className:n,nodeStrokeColor:t,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:a,nodeComponent:l,bgColor:u,maskColor:d,maskStrokeColor:f,maskStrokeWidth:m,position:p="bottom-right",onClick:g,onNodeClick:w,pannable:h=!1,zoomable:b=!1,ariaLabel:y,inversePan:C,zoomStep:v=1,offsetScale:N=5}){let E=Fe(),O=(0,U.useRef)(null),{boundingRect:R,panZoom:D,viewBB:z,rfId:oe,translateExtent:K,flowWidth:te,flowHeight:Q,ariaLabelConfig:I}=$e(CS,TS),L=e?.width??NS,F=e?.height??_S,B=R.width/L,Y=R.height/F,J=Math.max(B,Y),ie=J*L,re=J*F,ce=N*J,Se=R.x-(ie-R.width)/2-ce,pe=R.y-(re-R.height)/2-ce,ke=ie+ce*2,_e=re+ce*2,we=`${IS}-${oe}`,ee=(0,U.useRef)(0),ae=(0,U.useRef)();ee.current=J,(0,U.useEffect)(()=>{let ve=E.getState().panZoom;if(O.current&&ve)return ae.current=gf({domNode:O.current,panZoom:ve,getTransform:()=>E.getState().transform,getViewScale:()=>ee.current}),()=>{ae.current?.destroy()}},[D]),(0,U.useEffect)(()=>{ae.current?.update({translateExtent:K,width:te,height:Q,inversePan:C,pannable:h,zoomStep:v,zoomable:b})},[h,b,C,v,K,te,Q]);let ye=g?ve=>{let[Ne,Ie]=ae.current?.pointer(ve)||[0,0];g(ve,{x:Ne,y:Ie})}:void 0,xe=(0,U.useCallback)((ve,Ne)=>{let Ie=E.getState().nodeLookup.get(Ne).internals.userNode;w?.(ve,Ie)},[w]),fe=w?xe:void 0,de=y??I["minimap.ariaLabel"];return(0,W.jsx)(fa,{position:p,style:{...e,"--xy-minimap-background-color-props":typeof u=="string"?u:void 0,"--xy-minimap-mask-background-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-color-props":typeof f=="string"?f:void 0,"--xy-minimap-mask-stroke-width-props":typeof m=="number"?m*J:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof t=="string"?t:void 0,"--xy-minimap-node-stroke-width-props":typeof a=="number"?a:void 0},className:Ye(["react-flow__minimap",n]),"data-testid":"rf__minimap",children:(0,W.jsxs)("svg",{width:L,height:F,viewBox:`${Se} ${pe} ${ke} ${_e}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":we,ref:O,onClick:ye,children:[de&&(0,W.jsx)("title",{id:we,children:de}),(0,W.jsx)(SS,{onClick:fe,nodeColor:o,nodeStrokeColor:t,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:a,nodeComponent:l}),(0,W.jsx)("path",{className:"react-flow__minimap-mask",d:`M${Se-ce},${pe-ce}h${ke+ce*2}v${_e+ce*2}h${-ke-ce*2}z
        M${z.x},${z.y}h${z.width}v${z.height}h${-z.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}Gm.displayName="MiniMap";var MO=(0,U.memo)(Gm),OS=e=>n=>e?`${Math.max(1/n.transform[2],1)}`:void 0,AS={[zn.Line]:"right",[zn.Handle]:"bottom-right"};function MS({nodeId:e,position:n,variant:t=zn.Handle,className:o,style:r=void 0,children:i,color:a,minWidth:l=10,minHeight:u=10,maxWidth:d=Number.MAX_VALUE,maxHeight:f=Number.MAX_VALUE,keepAspectRatio:m=!1,resizeDirection:p,autoScale:g=!0,shouldResize:w,onResizeStart:h,onResize:b,onResizeEnd:y}){let C=xm(),v=typeof e=="string"?e:C,N=Fe(),E=(0,U.useRef)(null),O=t===zn.Handle,R=$e((0,U.useCallback)(OS(O&&g),[O,g]),Ue),D=(0,U.useRef)(null),z=n??AS[t];(0,U.useEffect)(()=>{if(!(!E.current||!v))return D.current||(D.current=xf({domNode:E.current,nodeId:v,getStoreItems:()=>{let{nodeLookup:K,transform:te,snapGrid:Q,snapToGrid:I,nodeOrigin:L,domNode:F}=N.getState();return{nodeLookup:K,transform:te,snapGrid:Q,snapToGrid:I,nodeOrigin:L,paneDomNode:F}},onChange:(K,te)=>{let{triggerNodeChanges:Q,nodeLookup:I,parentLookup:L,nodeOrigin:F}=N.getState(),B=[],Y={x:K.x,y:K.y},J=I.get(v);if(J&&J.expandParent&&J.parentId){let ie=J.origin??F,re=K.width??J.measured.width??0,ce=K.height??J.measured.height??0,Se={id:J.id,parentId:J.parentId,rect:{width:re,height:ce,...kc({x:K.x??J.position.x,y:K.y??J.position.y},{width:re,height:ce},J.parentId,I,ie)}},pe=ia([Se],I,L,F);B.push(...pe),Y.x=K.x?Math.max(ie[0]*re,K.x):void 0,Y.y=K.y?Math.max(ie[1]*ce,K.y):void 0}if(Y.x!==void 0&&Y.y!==void 0){let ie={id:v,type:"position",position:{...Y}};B.push(ie)}if(K.width!==void 0&&K.height!==void 0){let re={id:v,type:"dimensions",resizing:!0,setAttributes:p?p==="horizontal"?"width":"height":!0,dimensions:{width:K.width,height:K.height}};B.push(re)}for(let ie of te){let re={...ie,type:"position"};B.push(re)}Q(B)},onEnd:({width:K,height:te})=>{let Q={id:v,type:"dimensions",resizing:!1,dimensions:{width:K,height:te}};N.getState().triggerNodeChanges([Q])}})),D.current.update({controlPosition:z,boundaries:{minWidth:l,minHeight:u,maxWidth:d,maxHeight:f},keepAspectRatio:m,resizeDirection:p,onResizeStart:h,onResize:b,onResizeEnd:y,shouldResize:w}),()=>{D.current?.destroy()}},[z,l,u,d,f,m,h,b,y,w]);let oe=z.split("-");return(0,W.jsx)("div",{className:Ye(["react-flow__resize-control","nodrag",...oe,t,o]),ref:E,style:{...r,scale:R,...a&&{[O?"backgroundColor":"borderColor"]:a}},children:i})}var DO=(0,U.memo)(MS);var Xm=`/* this gets exported as style.css and can be used for the default theming */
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
`;var Qm=`/* DSH Workflow Canvas \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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

.wfc-node.is-waiting {
  border-color: var(--wfc-warn);
  box-shadow: 0 0 0 2px rgba(217, 154, 43, 0.25), 0 6px 18px rgba(0, 0, 0, 0.22);
}

.wfc-node-runmark.is-waiting {
  background: var(--wfc-warn);
}

.wfc-live-node.is-waiting .wfc-live-state {
  color: var(--wfc-warn);
}

.wfc-loop-variable-grid textarea {
  min-width: 0;
  padding: 5px 6px;
  font: inherit;
  font-size: 11px;
}

.wfc-run.is-human {
  height: 390px;
}

.wfc-human-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 10px;
  padding: 10px 12px;
  border: 1px solid var(--wfc-warn);
  border-radius: 8px;
  background: var(--wfc-surface-2);
}

.wfc-human-form-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.wfc-human-form-titles {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.wfc-human-form-titles strong {
  font-size: 12px;
  color: var(--wfc-text);
  word-break: break-word;
}

.wfc-human-form-meta {
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-human-form-snapshot {
  flex: none;
  padding: 2px 6px;
  border: 1px solid var(--wfc-border);
  border-radius: 999px;
  color: var(--wfc-muted);
  font-size: 9px;
  white-space: nowrap;
}

.wfc-human-form-hint {
  margin: 0;
  color: var(--wfc-muted);
  font-size: 11px;
  line-height: 1.5;
}

.wfc-human-form-content {
  margin: 0;
  padding: 8px 9px;
  max-height: 96px;
  overflow: auto;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface);
  color: var(--wfc-text);
  font: inherit;
  font-size: 12px;
  line-height: 1.55;
  white-space: pre-wrap;
  word-break: break-word;
}

.wfc-human-form-empty {
  color: var(--wfc-muted);
  font-size: 11px;
}

.wfc-human-form-fields {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 8px;
}

.wfc-human-form-fields > .wfc-field {
  margin: 0;
}

.wfc-human-form-fields > .wfc-field > span {
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-human-form-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.wfc-human-action.is-primary {
  border-color: var(--wfc-accent);
  background: var(--wfc-accent);
  color: #fff;
}

.wfc-human-action.is-accent {
  border-color: var(--wfc-warn);
  color: var(--wfc-warn);
}

.wfc-human-action.is-ghost {
  border-color: transparent;
  color: var(--wfc-muted);
}

.wfc-human-form-noaction {
  color: var(--wfc-danger);
  font-size: 11px;
}

.wfc-schedule-editor > small {
  margin-top: -4px;
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 1.5;
}

.wfc-schedule-enabled {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--wfc-text);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.wfc-schedule-enabled input {
  width: 15px;
  height: 15px;
  accent-color: var(--wfc-accent);
}

.wfc-schedule-checks {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.wfc-schedule-check {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 7px;
  border: 1px solid var(--wfc-border);
  border-radius: 6px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font-size: 11px;
  cursor: pointer;
}

.wfc-schedule-check input {
  width: 13px;
  height: 13px;
  margin: 0;
  accent-color: var(--wfc-accent);
}

.wfc-schedule-month-days {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));
}

.wfc-schedule-month-days .wfc-schedule-check {
  justify-content: center;
  padding: 3px 4px;
}

.wfc-schedule-preview {
  margin: 0;
  color: var(--wfc-muted);
  font-size: 11px;
  line-height: 1.5;
  word-break: break-word;
}

.wfc-schedule-preview code {
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
}

.wfc-schedule-error {
  margin: 0;
  padding: 6px 8px;
  border: 1px solid var(--wfc-danger);
  border-radius: 7px;
  color: var(--wfc-danger);
  font-size: 11px;
  line-height: 1.5;
}

.wfc-integration-fields {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  color: var(--wfc-muted);
  font-size: 10px;
  line-height: 1.5;
}

.wfc-integration-fields code {
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
}

.wfc-integration-endpoint {
  display: inline-block;
  align-self: flex-start;
  padding: 3px 6px;
  border-radius: 5px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  word-break: break-all;
}

.wfc-integration-request {
  margin: 0;
  padding: 7px 8px;
  max-height: 130px;
  overflow: auto;
  border: 1px solid var(--wfc-border);
  border-radius: 6px;
  background: var(--wfc-surface-2);
  color: var(--wfc-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  line-height: 1.45;
  white-space: pre;
}

.wfc-webhook-response {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 7px 8px;
  border: 1px solid var(--wfc-border);
  border-radius: 6px;
  background: var(--wfc-surface-2);
  color: var(--wfc-text);
  font-size: 10px;
}

.wfc-webhook-response strong {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 600;
}

.wfc-webhook-response pre {
  margin: 0;
  max-height: 150px;
  overflow: auto;
  color: var(--wfc-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  line-height: 1.45;
  white-space: pre-wrap;
  word-break: break-word;
}

@media (max-width: 720px) {
  .wfc-env-body {
    grid-template-columns: 1fr;
  }
}
`;var ga=["hourly","daily","weekly","monthly"],li=["sun","mon","tue","wed","thu","fri","sat"],Ge=class extends Error{constructor(n){super(n),this.name="ScheduleConfigError"}},RS="12:00 AM",$S="UTC";function th(){return{time:RS,weekdays:["sun"],onMinute:0,monthlyDays:[1]}}function ba(){return{mode:"visual",frequency:"daily",cronExpression:"",visualConfig:th(),timezone:$S}}var HS=/^(?:0?\d|1[0-2]):([0-5]\d) (AM|PM)$/;function nh(e){if(typeof e!="string")return null;let n=e.trim().match(HS);if(!n)return null;let t=Number.parseInt(e.trim().split(":")[0]??"",10);return t<1||t>12?null:`${t}:${n[1]} ${n[2]}`}function oh(e){if(typeof e!="string"||e.trim()==="")return!1;try{return new Intl.DateTimeFormat("en-US",{timeZone:e.trim()}),!0}catch{return!1}}function LS(e){let n=nh(e);if(!n)throw new Ge(`\u65F6\u95F4\u683C\u5F0F\u4E0D\u5408\u6CD5\uFF1A${e||"\uFF08\u7A7A\uFF09"}\uFF08\u9700\u4E3A 12 \u5C0F\u65F6\u5236\uFF0C\u5982 12:00 AM \u6216 2:30 PM\uFF09`);let[t,o,r]=n.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/).slice(1),i=Number.parseInt(t,10);return r==="AM"&&i===12&&(i=0),r==="PM"&&i!==12&&(i+=12),{hour:i,minute:Number.parseInt(o,10)}}function VS(e){return li.indexOf(e)}function FS(e,n){if(!ga.includes(e))throw new Ge(`\u4E0D\u652F\u6301\u7684\u8C03\u5EA6\u9891\u7387\uFF1A${String(e)}`);if(e==="hourly"){let l=n.onMinute;if(!Number.isInteger(l)||l<0||l>59)throw new Ge("\u6BCF\u5C0F\u65F6\u8C03\u5EA6\u7684\u5206\u949F\u6570\u5FC5\u987B\u4E3A 0\u201359 \u7684\u6574\u6570");return`${l} * * * *`}let{hour:t,minute:o}=LS(n.time);if(e==="daily")return`${o} ${t} * * *`;if(e==="weekly"){let l=[...new Set(n.weekdays.map(VS))].filter(u=>u>=0).sort((u,d)=>u-d);if(l.length===0)throw new Ge("\u6BCF\u5468\u8C03\u5EA6\u81F3\u5C11\u9700\u8981\u9009\u62E9\u4E00\u4E2A\u661F\u671F");return`${o} ${t} * * ${l.join(",")}`}let r=[],i=!1;for(let l of n.monthlyDays){if(l==="last"){i=!0;continue}if(!Number.isInteger(l)||l<1||l>31)throw new Ge("\u6BCF\u6708\u8C03\u5EA6\u7684\u65E5\u671F\u5FC5\u987B\u4E3A 1\u201331 \u6216 last");r.includes(l)||r.push(l)}if(r.sort((l,u)=>l-u),r.length===0&&!i)throw new Ge("\u6BCF\u6708\u8C03\u5EA6\u81F3\u5C11\u9700\u8981\u9009\u62E9\u4E00\u4E2A\u65E5\u671F");let a=[...r.map(String),...i?["L"]:[]].join(",");return`${o} ${t} ${a} * *`}var zS={"@yearly":"0 0 1 1 *","@annually":"0 0 1 1 *","@monthly":"0 0 1 * *","@weekly":"0 0 * * 0","@daily":"0 0 * * *","@midnight":"0 0 * * *","@hourly":"0 * * * *"};function rh(e){let n=e.trim().toLowerCase();if(n.startsWith("@")){let t=zS[n];if(!t)throw new Ge(`\u4E0D\u652F\u6301\u7684 Cron \u5B8F\uFF1A${e}`);return t}return e.trim()}function Uc(e){let n=e.mode==="cron"?rh(e.cronExpression):FS(e.frequency,e.visualConfig);return ih(n),n}var BS={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12},jS={sun:0,mon:1,tue:2,wed:3,thu:4,fri:5,sat:6};function Bc(e,n,t,o,r){let i=e.trim().toLowerCase(),a;if(o&&Object.prototype.hasOwnProperty.call(o,i))a=o[i];else{if(!/^\d+$/.test(i))throw new Ge(`Cron \u503C\u4E0D\u5408\u6CD5\uFF1A${e||"\uFF08\u7A7A\uFF09"}`);a=Number.parseInt(i,10)}if(r&&(a=r(a)),!Number.isFinite(a)||a<n||a>t)throw new Ge(`Cron \u503C\u8D85\u51FA\u8303\u56F4\uFF1A${e}`);return a}function ai(e,n,t,o,r,i=!1){let a=e.trim();if(a==="")throw new Ge("Cron \u5B57\u6BB5\u4E0D\u80FD\u4E3A\u7A7A");let l=new Set,u=!1,d=!1;for(let f of a.split(",")){let m=f.trim();if(m==="")throw new Ge("Cron \u5217\u8868\u5305\u542B\u7A7A\u9879");if(m.toLowerCase()==="l"){if(!i)throw new Ge("L \u53EA\u80FD\u7528\u4E8E\u6BCF\u6708\u7684\u65E5\u671F\u5B57\u6BB5");d=!0;continue}let[p,g,w]=m.split("/");if(w!==void 0)throw new Ge(`Cron \u9879\u4E0D\u5408\u6CD5\uFF1A${m}`);let h=1;if(g!==void 0){if(!/^\d+$/.test(g)||Number.parseInt(g,10)<1)throw new Ge(`Cron \u6B65\u957F\u4E0D\u5408\u6CD5\uFF1A${m}`);h=Number.parseInt(g,10)}let b=p.trim();if(b==="*"){g===void 0&&(u=!0);for(let C=n;C<=t;C+=h)l.add(r?r(C):C);continue}if(b.includes("-")){let[C,v,N]=b.split("-");if(N!==void 0)throw new Ge(`Cron \u8303\u56F4\u4E0D\u5408\u6CD5\uFF1A${m}`);let E=Bc(C,n,t,o),O=Bc(v,n,t,o);if(E>O)throw new Ge(`Cron \u8303\u56F4\u8D77\u70B9\u5927\u4E8E\u7EC8\u70B9\uFF1A${m}`);for(let R=E;R<=O;R+=h)l.add(r?r(R):R);continue}let y=Bc(b,n,t,o);if(g!==void 0)for(let C=y;C<=t;C+=h)l.add(r?r(C):C);else l.add(r?r(y):y)}return{values:l,any:u,last:d}}function US(e){return e===7?0:e}function ih(e){let n=e.trim().split(/\s+/);if(n.length!==5)throw new Ge("Cron \u8868\u8FBE\u5F0F\u5FC5\u987B\u4E3A 5 \u4E2A\u5B57\u6BB5\uFF08\u5206 \u65F6 \u65E5 \u6708 \u5468\uFF09");let t=ai(n[0],0,59),o=ai(n[1],0,23),r=ai(n[2],1,31,void 0,void 0,!0),i=ai(n[3],1,12,BS),a=ai(n[4],0,7,jS,US);return{minute:t.values,hour:o.values,day:r.values,dayLast:r.last,dayAny:r.any,month:i.values,weekday:a.values,weekdayAny:a.any}}var Zm=new Map;function qS(e){let n=Zm.get(e);if(n)return n;let t=new Intl.DateTimeFormat("en-US",{timeZone:e,calendar:"gregory",numberingSystem:"latn",hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"});return Zm.set(e,t),t}function jc(e,n){let t=qS(n).formatToParts(new Date(e)),o=i=>{let a=t.find(l=>l.type===i);return a?Number.parseInt(a.value,10):0},r=o("hour");return{year:o("year"),month:o("month"),day:o("day"),hour:r===24?0:r,minute:o("minute"),second:o("second")}}function eh(e){return Date.UTC(e.year,e.month-1,e.day,e.hour,e.minute,e.second)}function WS(e,n,t,o,r,i){let a=eh({year:e,month:n,day:t,hour:o,minute:r,second:0}),l=a;for(let d=0;d<3;d+=1){let f=jc(l,i),m=eh(f)-l,p=a-m;if(p===l)break;l=p}let u=jc(l,i);return u.year!==e||u.month!==n||u.day!==t||u.hour!==o||u.minute!==r?null:l}function KS(e,n,t,o){if(!e.month.has(t))return!1;let r=new Date(Date.UTC(n,t-1,o)).getUTCDay(),i=new Date(Date.UTC(n,t,0)).getUTCDate(),a=e.day.has(o)||e.dayLast&&o===i,l=e.weekday.has(r);return e.dayAny&&e.weekdayAny?!0:e.dayAny?l:e.weekdayAny?a:a||l}function YS(e,n,t,o){let r=new Date(Date.UTC(e,n-1,t+o));return{year:r.getUTCFullYear(),month:r.getUTCMonth()+1,day:r.getUTCDate()}}var JS=366*8+2;function qc(e,n,t,o=1){if(!oh(n))throw new Ge(`\u65F6\u533A\u4E0D\u5408\u6CD5\uFF1A${n||"\uFF08\u7A7A\uFF09"}`);let r=n.trim(),i=ih(rh(e)),a=[...i.hour].sort((m,p)=>m-p),l=[...i.minute].sort((m,p)=>m-p),u=jc(t,r),d={year:u.year,month:u.month,day:u.day},f=[];for(let m=0;m<=JS&&f.length<o;m+=1){let p=YS(d.year,d.month,d.day,m);if(KS(i,p.year,p.month,p.day)){let g=[];for(let w of a)for(let h of l){if(m===0){let y=w*60+h,C=u.hour*60+u.minute;if(y<C)continue}let b=WS(p.year,p.month,p.day,w,h,r);b!==null&&b>t&&g.push(b)}g.sort((w,h)=>w-h);for(let w of g){if(f.length>=o)break;let h=new Date(w).toISOString();f.includes(h)||f.push(h)}}}return f}var sh=/^[A-Za-z_][A-Za-z0-9_]*$/,lt=class extends Error{constructor(n){super(n),this.name="IntegrationSchemaError"}};function uo(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function ci(e){let n;if(e==null||typeof e=="string"&&e.trim()==="")return{schema:{},properties:{},required:[]};if(typeof e=="string")try{n=JSON.parse(e)}catch(i){throw new lt(`\u8F93\u51FA Schema \u4E0D\u662F\u5408\u6CD5 JSON\uFF1A${i instanceof Error?i.message:String(i)}`)}else n=e;if(!uo(n))throw new lt("\u8F93\u51FA Schema \u5FC5\u987B\u662F JSON \u5BF9\u8C61");if(n.type!==void 0&&n.type!=="object")throw new lt("\u8F93\u51FA Schema \u7684\u9876\u5C42 type \u5FC5\u987B\u4E3A object");let t=n.properties;if(t!==void 0&&!uo(t))throw new lt("\u8F93\u51FA Schema \u7684 properties \u5FC5\u987B\u662F\u5BF9\u8C61");let o={};if(uo(t)){let i=Object.entries(t);if(i.length>100)throw new lt("\u8F93\u51FA Schema \u5B57\u6BB5\u8FC7\u591A\uFF08\u4E0A\u9650 100\uFF09");for(let[a,l]of i){if(a.length>80||!sh.test(a))throw new lt(`\u8F93\u51FA Schema \u5B57\u6BB5\u540D\u4E0D\u5408\u6CD5\uFF1A${a||"\uFF08\u7A7A\uFF09"}`);if(!uo(l))throw new lt(`\u8F93\u51FA Schema \u5B57\u6BB5\u300C${a}\u300D\u5FC5\u987B\u662F JSON Schema \u5BF9\u8C61`);o[a]=l}}let r=[];if(n.required!==void 0){if(!Array.isArray(n.required)||n.required.some(i=>typeof i!="string"))throw new lt("\u8F93\u51FA Schema \u7684 required \u5FC5\u987B\u662F\u5B57\u7B26\u4E32\u6570\u7EC4");r=[...new Set(n.required)];for(let i of r)if(!Object.prototype.hasOwnProperty.call(o,i))throw new lt(`\u8F93\u51FA Schema \u7684 required \u5B57\u6BB5\u300C${i}\u300D\u4E0D\u5728 properties \u4E2D`)}return{schema:n,properties:o,required:r}}function Wc(e){try{return Object.keys(ci(e).properties)}catch{return[]}}function ah(e){if(e==null||typeof e=="string"&&e.trim()==="")return{};let n;if(typeof e=="string")try{n=JSON.parse(e)}catch(o){throw new lt(`\u4E8B\u4EF6\u53C2\u6570\u4E0D\u662F\u5408\u6CD5 JSON\uFF1A${o instanceof Error?o.message:String(o)}`)}else n=e;if(!uo(n))throw new lt("\u4E8B\u4EF6\u53C2\u6570\u5FC5\u987B\u662F JSON \u5BF9\u8C61");let t={};for(let[o,r]of Object.entries(n)){if(o.length>80||!sh.test(o))throw new lt(`\u4E8B\u4EF6\u53C2\u6570\u540D\u4E0D\u5408\u6CD5\uFF1A${o||"\uFF08\u7A7A\uFF09"}`);t[o]=r}return t}function lh(e){if(e.default!==void 0)return e.default;if(Array.isArray(e.enum)&&e.enum.length>0)return e.enum[0];let n=Array.isArray(e.type)?e.type.find(t=>t!=="null")??e.type[0]:e.type;if(n==="number"||n==="integer")return 1;if(n==="boolean")return!0;if(n==="object"){if(uo(e.properties)){let t={};for(let[o,r]of Object.entries(e.properties))uo(r)&&(t[o]=lh(r));return t}return{}}return n==="array"?[]:n==="null"?null:"\u793A\u4F8B\u503C"}function Kc(e,n){let t,o={};try{t=ci(e)}catch{return{message:"\u793A\u4F8B\u4E8B\u4EF6"}}try{o=ah(n)}catch{o={}}let r=Object.keys(t.properties);if(r.length===0)return{message:"\u793A\u4F8B\u4E8B\u4EF6"};let i={};for(let a of r)i[a]=Object.prototype.hasOwnProperty.call(o,a)?o[a]:lh(t.properties[a]);return i}var ch=["GET","POST","PUT","PATCH","DELETE","HEAD"],uh=["application/json","application/x-www-form-urlencoded","multipart/form-data","text/plain","application/octet-stream"],dh=["string","number","boolean"];var Jc=30,Gc=50,Xc=50,ph=200,fh=399;function GS(e){return e.replace(/-/g,"_")}function Qc(e){return e==="application/json"?["string","number","boolean","object","array[string]","array[number]","array[boolean]","array[object]"]:e==="application/x-www-form-urlencoded"?["string","number","boolean"]:e==="text/plain"?["string"]:e==="application/octet-stream"?["file"]:["string","number","boolean","file"]}function wa(e){let n=[],t=o=>{n.includes(o)||n.push(o)};for(let o of e.webhookHeaders??[])t(GS(o.name));for(let o of e.webhookParams??[])t(o.name);for(let o of e.webhookBody??[])t(o.name);for(let o of["_webhook_raw","trigger_type","trigger_source","triggered_at"])t(o);return n}function Yc(e){switch(e){case"string":return"\u793A\u4F8B\u503C";case"number":return 1;case"boolean":return!0;case"object":return{key:"value"};case"array[string]":return["\u793A\u4F8B\u503C"];case"array[number]":return[1];case"array[boolean]":return[!0];case"array[object]":return[{key:"value"}];case"file":return{filename:"sample.txt",contentType:"text/plain",size:16,base64:"56S65L6L5paH5pys"};default:return"\u793A\u4F8B\u503C"}}function Zc(e){let n=e.webhookMethod??"POST",t=e.webhookContentType??"application/json",o={};for(let l of e.webhookHeaders??[]){let u=l.name.toLowerCase();o[l.name]=u==="content-type"?t:u==="content-length"?"0":"sample-value"}let r={};for(let l of e.webhookParams??[])r[l.name]=Yc(l.type);let i=e.webhookBody??[],a;if(t==="text/plain")a="\u793A\u4F8B\u6587\u672C";else if(t==="application/octet-stream")a=i.find(u=>u.type==="file")?Yc("file"):"\u793A\u4F8B\u5B57\u8282";else{let l={};for(let u of i)l[u.name]=Yc(u.type);Object.keys(l).length===0&&(l.message="\u793A\u4F8B\u4E8B\u4EF6"),a=l}return{method:n,headers:o,query:r,body:a}}var mh=["start","trigger-schedule","trigger-integration","trigger-webhook","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent","tool","iteration","loop","loop-end","human-input","question-classifier","parameter-extractor","variable-aggregator","document-extractor","list-operator","knowledge-retrieval"],XS=["trigger-schedule","trigger-integration","trigger-webhook"];function QS(e){return XS.includes(e)}function hh(e){return e==="start"||QS(e)}var eu=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],gh=["system","user","assistant"],tu=20,bh=["string","number","boolean","array[string]","array[number]","array[object]","array[boolean]"],nu=30,wh=["string","number","boolean","file"],ui=["contains","not contains","start with","end with","is","is not","empty","not empty","in","not in"],ya=["=","\u2260","<",">","\u2265","\u2264"],eA=[...ui,...ya],va=["name","type","extension","mime_type","url","related_id","transfer_method","size"],yh=["name","extension","mime_type","url","related_id"],ou=["type","transfer_method"],ru=["any","string","number","integer","secret","boolean","object","file","array","array[string]","array[number]","array[object]","array[boolean]","array[file]","array[any]"],vh=50,iu=20,xh=["llm","http","code","agent","tool"],xa=["llm","template-transform","variable-assigner","code","http","agent","tool","parameter-extractor","variable-aggregator","document-extractor","list-operator","knowledge-retrieval"],su=[...xa,"loop-end"],kh=["string","number","boolean","object","array[string]","array[number]","array[object]","array[boolean]"],au=100,Sh=["paragraph","select","file","file-list"],lu=20,cu=10,uu=720,du=24,Nh=["default","primary","accent","ghost"],_h=["terminated","continue-on-error","remove-abnormal-output"];var pu=100,Eh=["string","number","boolean","object","array[string]","array[number]","array[boolean]","array[object]","array[file]"],Kt={maxRetries:3,retryIntervalMs:1e3,backoffMultiplier:2,backoffMaxIntervalMs:1e4},Ch=["string","number","integer","boolean","object","file","array[string]","array[number]","array[object]","array[boolean]","array[file]"],Th=["GET","POST","PUT","PATCH","DELETE","HEAD"],ZS="0.2.0";function ka(e){if(Array.isArray(e.promptMessages)&&e.promptMessages.length>0)return e.promptMessages.map(o=>({role:o.role,text:o.text,...o.editionType?{editionType:o.editionType}:{},...o.jinja2Text!==void 0?{jinja2Text:o.jinja2Text}:{}}));let n=[];typeof e.systemPrompt=="string"&&e.systemPrompt.trim()!==""&&n.push({role:"system",text:e.systemPrompt});let t=typeof e.prompt=="string"&&e.prompt.trim()!==""?e.prompt:"{{input}}";return n.push({role:"user",text:t}),n}function Ih(e){if(typeof e!="string"||e.trim()==="")return[];try{let n=JSON.parse(e);if(n===null||typeof n!="object"||Array.isArray(n))return[];let t=n.properties;return t===null||typeof t!="object"||Array.isArray(t)?[]:Object.keys(t).slice(0,50)}catch{return[]}}function Oh(){return{version:ZS,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u8F93\u51FA"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}function fu(e){return e==="llm"||e==="agent"||e==="tool"?[{key:"text",type:"string",value:""}]:e==="http"?[{key:"text",type:"string",value:""},{key:"status",type:"number",value:"0"},{key:"headers",type:"object",value:"{}"}]:[]}var s=require("react/jsx-runtime"),pi="workflowCanvas",hu="workflow-canvas",Ah="application/workflow-canvas-node",Mh=JSON.stringify({type:"object",properties:{result:{type:"string",description:"Model result"}},required:["result"],additionalProperties:!1},null,2),Dh=xh,eN=Eh.filter(e=>e!=="array[file]");function Sa(e,n,t,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(t,Math.max(n,Math.round(r)))}function Ph(e,n,t,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(t,Math.max(n,r))}var tN=/^[A-Za-z_][A-Za-z0-9_]*$/;function Sn(e,n,t="MODEL_VAR"){let o=e.replace(/[^A-Za-z0-9_]/g,"_").trim().slice(0,80);o===""&&(o=t),/^[0-9]/.test(o)&&(o=`_${o}`.slice(0,80)),(o===""||!tN.test(o))&&(o=t);let r=o,i=2;for(;n.has(r);)r=`${o}_${i}`,i+=1;return r}function Rh({value:e,onChange:n,ariaLabel:t,placeholder:o}){let r=e.join(`
`),[i,a]=(0,H.useState)(r),l=(0,H.useRef)(r);return(0,H.useEffect)(()=>{r!==l.current&&(l.current=r,a(r))},[r]),(0,s.jsx)("textarea",{value:i,onChange:d=>a(d.target.value),onBlur:()=>{let d=Array.from(new Set(i.split(/[\n,，]/).map(m=>m.trim()).filter(m=>m!==""))).slice(0,50),f=d.join(`
`);a(f),f!==l.current&&(l.current=f,n(d))},rows:2,"aria-label":t,placeholder:o,spellCheck:!1})}function gu(e,n=""){return e==="string"?ui:e==="number"?ya:e==="boolean"?["is","is not"]:ou.includes(n)?["in","not in"]:n==="size"?ya:yh.includes(n)||n===""?ui:ui}function mu(e){let n=e==="file"?"name":"";return{key:n,operator:gu(e,n)[0],value:e==="boolean"?"false":""}}function nN(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var oN=/\{\{\s*#\s*context\s*#\s*\}\}/;function rN(e,n,t){let o=/(\{\{[\s\S]*?\}\}|\{%[\s\S]*?%\}|\{#[\s\S]*?#\})/g,r=new RegExp(`\\b${nN(n)}\\b`,"g");return e.replace(o,i=>i.replace(r,t))}var Fh=(0,H.createContext)({}),bu={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.modelVars":"\u6A21\u578B\u53D8\u91CF","toolbar.modelVarsTitle":"\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\uFF08LLM \u7C7B\u578B\uFF09","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.duplicate":"\u590D\u5236","toolbar.duplicateConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5C06\u590D\u5236\u5DF2\u4FDD\u5B58\u7248\u672C\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.tool":"\u5DE5\u5177","palette.iteration":"\u8FED\u4EE3","palette.loop":"\u5FAA\u73AF","palette.loopEnd":"\u8DF3\u51FA\u5FAA\u73AF","palette.humanInput":"\u4EBA\u5DE5\u4ECB\u5165","palette.questionClassifier":"\u95EE\u9898\u5206\u7C7B\u5668","palette.parameterExtractor":"\u53C2\u6570\u63D0\u53D6\u5668","palette.aggregator":"\u53D8\u91CF\u805A\u5408\u5668","palette.documentExtractor":"\u6587\u6863\u63D0\u53D6\u5668","palette.listOperator":"\u5217\u8868\u64CD\u4F5C\u7B26","palette.end":"\u8F93\u51FA","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.questionClassifierDesc":"\u7528 LLM \u5C06\u8F93\u5165\u5206\u5230\u9884\u8BBE\u7C7B\u522B","palette.parameterExtractorDesc":"\u4ECE\u8F93\u5165\u4E2D\u63D0\u53D6\u7ED3\u6784\u5316\u53C2\u6570","palette.aggregatorDesc":"\u6309\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u7528\u53D8\u91CF\uFF0C\u5408\u5E76\u5206\u652F\u7ED3\u679C","palette.documentExtractorDesc":"\u4ECE\u672C\u5730\u6587\u672C/PDF/Office \u6587\u6863\u63D0\u53D6\u6587\u672C","palette.listOperatorDesc":"\u8FC7\u6EE4\u3001\u63D0\u53D6\u3001\u6392\u5E8F\u6216\u622A\u53D6\u6570\u7EC4","palette.endDesc":"\u5C06\u5DE5\u4F5C\u6D41\u7ED3\u679C\u8FD4\u56DE\u7ED9\u8C03\u7528\u8005","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u70B9\u51FB\u6216\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","palette.clickHint":"\u70B9\u51FB\u6DFB\u52A0\u6216\u62D6\u62FD\u5230\u753B\u5E03","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.promptMessages":"\u63D0\u793A\u6D88\u606F","inspector.promptMessagesHint":"\u6BCF\u6761\u6D88\u606F\u90FD\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u7CFB\u7EDF\u6D88\u606F\u901A\u5E38\u653E\u5728\u6700\u524D\u9762\u3002","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"\u5207\u6362\u6B64\u6D88\u606F\u7684\u6A21\u677F\u6A21\u5F0F\uFF08\u666E\u901A\u6587\u672C / Jinja2\uFF09","inspector.jinja2ModeHint":"Jinja2 \u6A21\u677F\uFF08Nunjucks \u65B9\u8A00\uFF09\u4F7F\u7528\u6620\u5C04\u7684\u8F93\u5165\u53D8\u91CF\uFF1B\u5F00\u542F\u540E\u672C\u6D88\u606F\u6539\u7528 Jinja2 \u6E32\u67D3\u3002","inspector.jinja2Placeholder":"\u4F8B\u5982\uFF1A{% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 \u8F93\u5165\u53D8\u91CF","inspector.jinja2VarsHint":"\u628A\u5DE5\u4F5C\u6D41\u4E2D\u7684\u503C\u6620\u5C04\u4E3A Jinja2 \u53D8\u91CF\uFF0C\u6A21\u677F\u7528 {{ name }} \u5F15\u7528\u3002\u503C\u9700\u662F\u5355\u4E2A\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09\uFF1BJSON \u6570\u7EC4/\u5BF9\u8C61\u4F1A\u81EA\u52A8\u89E3\u6790\u3002\u6A21\u677F\u53EA\u80FD\u770B\u5230\u8FD9\u4E9B\u6620\u5C04\u53D8\u91CF\uFF08\u4E0D\u76F4\u63A5\u63D0\u4F9B input/nodes/vars\uFF09\uFF1B\u91CD\u547D\u540D\u53D8\u91CF\u4F1A\u540C\u6B65\u66FF\u6362\u6A21\u677F\u4E2D\u7684\u53D8\u91CF\u540D\u3002","inspector.jinja2VarName":"\u53D8\u91CF\u540D","inspector.jinja2VarValue":"\u5F15\u7528","inspector.jinja2VarNamePlaceholder":"\u4F8B\u5982 items","inspector.jinja2VarValuePlaceholder":"\u4F8B\u5982 {{input}}","inspector.jinja2AddVar":"+ \u6DFB\u52A0\u8F93\u5165\u53D8\u91CF","inspector.jinja2RemoveVar":"\u5220\u9664","inspector.jinja2NoVars":"\u5C1A\u672A\u6620\u5C04\u8F93\u5165\u53D8\u91CF\uFF1B\u6A21\u677F\u53EA\u80FD\u4F7F\u7528\u5E38\u91CF\u3002","inspector.context":"\u4E0A\u4E0B\u6587","inspector.contextEnabled":"\u542F\u7528\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextVariable":"\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextPlaceholder":"\u4F8B\u5982 {{#nodes.knowledge_1.result#}}","inspector.contextHint":"\u9009\u62E9\u4E00\u4E2A\u4E0A\u6E38\u53D8\u91CF\u4F5C\u4E3A\u4E0A\u4E0B\u6587\uFF08\u5982\u77E5\u8BC6\u68C0\u7D22\u7684 result/text\uFF09\uFF1B\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u7684 {{#context#}} \u4F1A\u88AB\u66FF\u6362\u4E3A\u8BE5\u503C\u3002Jinja2 \u6D88\u606F\u4E0D\u4F1A\u81EA\u52A8\u66FF\u6362\uFF0C\u8BF7\u5728\u8F93\u5165\u53D8\u91CF\u4E2D\u663E\u5F0F\u6620\u5C04\u3002","inspector.contextInsert":"\u5728\u6700\u540E\u4E00\u6761\u666E\u901A\u7528\u6237\u6D88\u606F\u4E2D\u63D2\u5165 {{#context#}}","inspector.contextNotUsed":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u6CA1\u6709 {{#context#}}\uFF1B\u4E0A\u4E0B\u6587\u4E0D\u4F1A\u8FDB\u5165\u63D0\u793A\u8BCD\uFF0C\u5F15\u7528\u6765\u6E90\u4ECD\u4F1A\u8F93\u51FA\u3002","inspector.contextPlaceholderDisabled":"\u63D0\u793A\u8BCD\u5305\u542B {{#context#}}\uFF0C\u4F46\u4E0A\u4E0B\u6587\u672A\u542F\u7528\uFF1B\u6E32\u67D3\u65F6\u4F1A\u66FF\u6362\u4E3A\u7A7A\u6587\u672C\u3002","inspector.contextMissingVariable":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u672A\u586B\u5199\u53D8\u91CF\uFF1B\u5C06\u6309\u7A7A\u4E0A\u4E0B\u6587\u6E32\u67D3\u3002","inspector.contextCitationsHint":"\u82E5\u4E0A\u4E0B\u6587\u5F15\u7528\u77E5\u8BC6\u68C0\u7D22\u8282\u70B9\uFF0C\u5176 sources \u4F1A\u5199\u5165 LLM \u7684 citations \u5B57\u6BB5\uFF0C\u5E76\u5728\u8FD0\u884C\u7ED3\u679C\u4E2D\u663E\u793A\u5F15\u7528\u6765\u6E90\u3002","inspector.vision":"\u89C6\u89C9\uFF08\u56FE\u7247\u8F93\u5165\uFF09","inspector.visionEnabled":"\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF08\u89C6\u89C9\uFF09","inspector.visionPaths":"\u672C\u5730\u56FE\u7247\u8DEF\u5F84\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09","inspector.visionPlaceholder":"\u4F8B\u5982 C:\\images\\chart.png","inspector.visionHint":"\u8FD0\u884C\u65F6\u8BFB\u53D6\u672C\u5730\u56FE\u7247\u5E76\u4F5C\u4E3A DSH \u56FE\u7247\u5185\u5BB9\u53D1\u9001\uFF1B\u652F\u6301 PNG/JPEG/WebP/GIF\uFF0C\u6700\u591A 8 \u5F20\u3002Dify \u6587\u4EF6\u53D8\u91CF\u4E0D\u8FC1\u79FB\uFF0C\u8FD9\u91CC\u4F7F\u7528\u672C\u5730\u8DEF\u5F84\uFF1B\u6587\u672C\u6A21\u578B\u4F1A\u7531 DSH \u81EA\u52A8\u964D\u7EA7\u4E3A\u5360\u4F4D\u6587\u672C\u3002","inspector.visionEmpty":"\u5DF2\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF0C\u4F46\u672A\u586B\u5199\u56FE\u7247\u8DEF\u5F84\uFF1B\u672C\u6B21\u8FD0\u884C\u4E0D\u4F1A\u53D1\u9001\u56FE\u7247\u3002","inspector.visionDetail":"\u56FE\u7247\u7EC6\u8282","inspector.visionDetailHigh":"\u9AD8","inspector.visionDetailLow":"\u4F4E","inspector.visionDetailHint":"Dify \u517C\u5BB9\u5B57\u6BB5\uFF1B\u5F53\u524D DSH \u7531\u9644\u4EF6\u670D\u52A1\u81EA\u52A8\u5904\u7406\u8BF7\u6C42\u5C3A\u5BF8\uFF0C\u4E0D\u6539\u53D8\u8FD0\u884C\u65F6\u884C\u4E3A\u3002","inspector.messageRole":"\u6D88\u606F\u89D2\u8272","inspector.roleSystem":"\u7CFB\u7EDF","inspector.roleUser":"\u7528\u6237","inspector.roleAssistant":"\u52A9\u624B","inspector.addMessage":"+ \u6DFB\u52A0\u6D88\u606F","inspector.addSystem":"+ \u7CFB\u7EDF","inspector.addUser":"+ \u7528\u6237","inspector.addAssistant":"+ \u52A9\u624B","inspector.moveMessageUp":"\u4E0A\u79FB","inspector.moveMessageDown":"\u4E0B\u79FB","inspector.removeMessage":"\u5220\u9664","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u8F93\u51FA\u300D\u8282\u70B9\u5C06\u914D\u7F6E\u7684\u53D8\u91CF\u5199\u5165\u7ED3\u679C outputs\uFF1B\u672A\u914D\u7F6E\u53D8\u91CF\u65F6\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.outputs":"\u8F93\u51FA\u53D8\u91CF","inspector.outputsHint":"\u914D\u7F6E\u540E\u8FD0\u884C\u7ED3\u679C\u7684 outputs \u4F1A\u5305\u542B\u8FD9\u4E9B\u952E\uFF1B\u53D8\u91CF\u540D\u5FC5\u987B\u5728\u6574\u4E2A\u5DE5\u4F5C\u6D41\u5185\u552F\u4E00\u3002\u7559\u7A7A\u65F6\u4FDD\u6301\u65E7\u7248\u884C\u4E3A\uFF0C\u76F4\u63A5\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.outputVariableName":"\u53D8\u91CF\u540D","inspector.outputVariableValue":"\u6570\u636E\u6765\u6E90","inspector.outputVariableType":"\u7C7B\u578B","inspector.outputAddVariable":"+ \u6DFB\u52A0\u8F93\u51FA\u53D8\u91CF","inspector.outputRemoveVariable":"\u5220\u9664","inspector.outputMoveUp":"\u4E0A\u79FB","inspector.outputMoveDown":"\u4E0B\u79FB","inspector.outputEmpty":"\u5C1A\u672A\u914D\u7F6E\u8F93\u51FA\u53D8\u91CF\uFF1B\u8FD0\u884C\u65F6\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.classifierHint":"\u8FD0\u884C\u65F6\u8C03\u7528\u6A21\u578B\uFF0C\u4ECE\u4E0B\u5217\u5206\u7C7B\u4E2D\u9009\u62E9\u4E00\u4E2A\u5E76\u53EA\u8D70\u8BE5\u5206\u7C7B\u7684\u51FA\u7EBF\u3002\u4E0B\u6E38\u8F93\u5165\u4E3A class_name\uFF1B\u53EF\u7528\u53D8\u91CF\uFF1Aclass_name\u3001class_label\u3001class_id\u3001usage\u3002\u6BCF\u4E2A\u5206\u7C7B\u90FD\u8981\u8FDE\u63A5\u4E00\u6761\u51FA\u7EBF\uFF0C\u672A\u8FDE\u63A5\u65F6\u547D\u4E2D\u4F1A\u62A5\u9519\u3002","inspector.classifierQuery":"\u8F93\u5165\u53D8\u91CF","inspector.classifierQueryHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.classifierInstruction":"\u5206\u7C7B\u6307\u4EE4\uFF08\u53EF\u9009\uFF09","inspector.classifierInstructionHint":"\u8865\u5145\u5224\u65AD\u89C4\u5219\uFF0C\u53EF\u5F15\u7528\u53D8\u91CF\uFF1B\u4F1A\u968F\u5206\u7C7B\u5217\u8868\u4E00\u8D77\u4EA4\u7ED9\u6A21\u578B\u3002","inspector.classifierClasses":"\u5206\u7C7B","inspector.classifierClassesHint":"\u7C7B\u522B\u63CF\u8FF0\u7528\u4E8E\u63D0\u793A\u6A21\u578B\u5E76\u4F5C\u4E3A class_name \u8F93\u51FA\uFF1B\u5206\u652F\u6807\u7B7E\u7528\u4E8E\u754C\u9762\u548C class_label \u8F93\u51FA\u3002\u6BCF\u4E2A\u5206\u7C7B\u7684 id \u662F\u4E00\u6761\u51FA\u7EBF\uFF0C\u5220\u9664\u5206\u7C7B\u4F1A\u540C\u65F6\u5220\u9664\u5176\u8FDE\u7EBF\u3002","inspector.classifierClassLabel":"\u5206\u652F\u6807\u7B7E","inspector.classifierClassLabelPlaceholder":"\u4F8B\u5982\uFF1A\u6570\u5B66","inspector.classifierClassName":"\u7C7B\u522B\u63CF\u8FF0","inspector.classifierClassNamePlaceholder":"\u63CF\u8FF0\u8BE5\u5206\u7C7B\u9002\u7528\u7684\u8F93\u5165\uFF0C\u4F8B\u5982\uFF1A\u6570\u5B66\u8BA1\u7B97\u6216\u903B\u8F91\u95EE\u9898","inspector.classifierAddClass":"+ \u6DFB\u52A0\u5206\u7C7B","inspector.classifierRemoveClass":"\u5220\u9664","inspector.classifierMoveUp":"\u4E0A\u79FB","inspector.classifierMoveDown":"\u4E0B\u79FB","inspector.classifierDefaultLabel":"\u5206\u7C7B","inspector.classifierModelHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u8BBE\u7F6E\u6A21\u578B\u3001\u6E29\u5EA6\u3001\u6700\u5927 Token \u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.extractorHint":"\u8C03\u7528\u6A21\u578B\u4ECE\u8F93\u5165\u4E2D\u63D0\u53D6\u53C2\u6570\u3002\u6BCF\u4E2A\u53C2\u6570\u4F5C\u4E3A\u8F93\u51FA\u5B57\u6BB5\uFF1B\u4E0B\u6E38\u8F93\u5165\u4E3A\u5168\u90E8\u53C2\u6570\u7684 JSON\u3002\u53EF\u7528\u53D8\u91CF\uFF1A\u5404\u53C2\u6570\u540D\u3001__is_success\u3001__reason\u3001__usage\uFF1B\u6210\u529F\u65F6 __is_success \u4E3A 1\u3002","inspector.extractorQuery":"\u8F93\u5165\u53D8\u91CF","inspector.extractorQueryHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.extractorInstruction":"\u6307\u4EE4\uFF08\u53EF\u9009\uFF09","inspector.extractorInstructionHint":"\u8865\u5145\u63D0\u53D6\u89C4\u5219\uFF0C\u53EF\u5F15\u7528\u53D8\u91CF\u3002","inspector.extractorParameters":"\u63D0\u53D6\u53C2\u6570","inspector.extractorParametersHint":"\u540D\u79F0\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u6700\u957F 30 \u5B57\u7B26\uFF1B\u63CF\u8FF0\u4F1A\u968F Schema \u53D1\u7ED9\u6A21\u578B\uFF1B\u5FC5\u586B\u7528\u4E8E\u6A21\u578B\u63D0\u793A\u4E0E\u7ED3\u679C\u6821\u9A8C\u3002","inspector.extractorAddParameter":"+ \u6DFB\u52A0\u63D0\u53D6\u53C2\u6570","inspector.extractorRemoveParameter":"\u5220\u9664","inspector.extractorMoveUp":"\u4E0A\u79FB","inspector.extractorMoveDown":"\u4E0B\u79FB","inspector.extractorParameterName":"\u540D\u79F0","inspector.extractorParameterType":"\u7C7B\u578B","inspector.extractorParameterDescription":"\u63CF\u8FF0","inspector.extractorParameterRequired":"\u5FC5\u586B","inspector.extractorParameterOptions":"\u679A\u4E3E\u9009\u9879\uFF08\u9017\u53F7\u5206\u9694\uFF0C\u53EF\u9009\uFF09","inspector.extractorParameterOptionsHint":"\u4EC5\u5B57\u7B26\u4E32\u7C7B\u578B\u4F7F\u7528\uFF1B\u586B\u5199\u540E\u4F5C\u4E3A\u6A21\u578B\u679A\u4E3E\u7EA6\u675F\u4E0E\u7ED3\u679C\u6821\u9A8C\uFF0C\u5BFC\u51FA\u4E3A select \u7C7B\u578B\u3002","inspector.extractorParameterDescriptionPlaceholder":"\u63CF\u8FF0\u8981\u63D0\u53D6\u7684\u53C2\u6570\uFF0C\u4F8B\u5982\uFF1A\u7528\u6237\u59D3\u540D","inspector.extractorParameterDefaultDescription":"\u8BF7\u63CF\u8FF0\u8981\u63D0\u53D6\u7684\u53C2\u6570","inspector.extractorEmpty":"\u5C1A\u672A\u914D\u7F6E\u63D0\u53D6\u53C2\u6570\uFF1B\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u540E\u624D\u80FD\u4FDD\u5B58\u548C\u8FD0\u884C\u3002","inspector.extractorModelHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u8BBE\u7F6E\u6A21\u578B\u3001\u6E29\u5EA6\u3001\u6700\u5927 Token \u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.aggregatorHint":"\u6309\u53D8\u91CF\u5217\u8868\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u5DF2\u6267\u884C\u7684\u53D8\u91CF\uFF0C\u672A\u6267\u884C\u5206\u652F\u7684\u53D8\u91CF\u4F1A\u88AB\u8DF3\u8FC7\u3002\u672A\u5206\u7EC4\u65F6\u8F93\u51FA output\uFF1B\u5F00\u542F\u805A\u5408\u5206\u7EC4\u540E\u8F93\u51FA <\u5206\u7EC4\u540D>.output\uFF0C\u4E3B\u8F93\u51FA\u53D6\u7B2C\u4E00\u4E2A\u547D\u4E2D\u5206\u7EC4\u7684\u503C\u3002\u82E5\u6CA1\u6709\u4EFB\u4F55\u5019\u9009\u53D8\u91CF\u53EF\u7528\uFF0C\u8282\u70B9\u6210\u529F\u4F46\u8F93\u51FA\u4E3A\u7A7A\uFF08\u4E0D\u5199\u5165 output \u5B57\u6BB5\uFF09\u3002","inspector.aggregatorOutputType":"\u8F93\u51FA\u7C7B\u578B\uFF08\u63D0\u793A\uFF09","inspector.aggregatorOutputTypeHint":"\u7528\u4E8E DSL \u4E0E\u7F16\u8F91\u5668\u63D0\u793A\uFF1B\u8FD0\u884C\u65F6\u4FDD\u7559\u6240\u9009\u53D8\u91CF\u7684\u503C\u3002","inspector.aggregatorVariables":"\u53D8\u91CF\uFF08\u6309\u4F18\u5148\u7EA7\u6392\u5E8F\uFF09","inspector.aggregatorVariablesHint":"\u6BCF\u9879\u5FC5\u987B\u662F\u5355\u4E2A\u5F15\u7528\uFF1B\u6309\u987A\u5E8F\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u89E3\u6790\u7684\u5F15\u7528\u3002\u53EF\u7528\u53D8\u91CF\u4F1A\u5728\u4E0B\u65B9\u5217\u51FA\u3002","inspector.aggregatorVariablePlaceholder":"\u4F8B\u5982\uFF1A{{#nodes.tpl_a.text#}}","inspector.aggregatorAddVariable":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.aggregatorRemoveVariable":"\u5220\u9664","inspector.aggregatorMoveUp":"\u4E0A\u79FB","inspector.aggregatorMoveDown":"\u4E0B\u79FB","inspector.aggregatorEmpty":"\u5C1A\u672A\u6DFB\u52A0\u53D8\u91CF\uFF1B\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u540E\u624D\u80FD\u4FDD\u5B58\u548C\u8FD0\u884C\u3002","inspector.aggregatorGroupEnabled":"\u542F\u7528\u805A\u5408\u5206\u7EC4","inspector.aggregatorGroupEnabledHint":"\u5F00\u542F\u540E\u53EF\u540C\u65F6\u805A\u5408\u591A\u7EC4\u53D8\u91CF\uFF1B\u6BCF\u7EC4\u5355\u72EC\u9009\u62E9\u7B2C\u4E00\u4E2A\u53EF\u7528\u8F93\u5165\u3002\u4E0B\u6E38\u5F15\u7528 {{#nodes.<id>.<\u5206\u7EC4\u540D>.output#}}\u3002","inspector.aggregatorGroups":"\u5206\u7EC4","inspector.aggregatorAddGroup":"+ \u6DFB\u52A0\u5206\u7EC4","inspector.aggregatorGroupName":"\u5206\u7EC4\u540D","inspector.aggregatorGroupRemove":"\u5220\u9664\u5206\u7EC4","inspector.aggregatorGroupHint":"\u5206\u7EC4\u540D\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u6700\u957F 30 \u5B57\u7B26\u4E14\u552F\u4E00\uFF1B\u4FEE\u6539\u5206\u7EC4\u540D\u4E0D\u4F1A\u81EA\u52A8\u66F4\u65B0\u4E0B\u6E38\u5F15\u7528\u3002","inspector.documentHint":"\u8BFB\u53D6\u672C\u5730\u6587\u4EF6\u5E76\u63D0\u53D6\u6587\u672C\u3002\u8F93\u5165\u53EF\u89E3\u6790\u4E3A\u5355\u4E2A\u8DEF\u5F84\u6216 JSON \u5B57\u7B26\u4E32\u6570\u7EC4\uFF1BPDF/DOCX/XLSX/PPTX \u7531 DSH \u672C\u5730 Python \u8F85\u52A9\u63D0\u53D6\uFF0C\u6587\u672C\u7C7B\u683C\u5F0F\u5728 Node \u5185\u5904\u7406\u3002\u5355\u6587\u4EF6\u4E0A\u9650 20 MB\uFF1B\u8F93\u5165\u4E3A\u7A7A\u65F6\u8282\u70B9\u6210\u529F\u8FD4\u56DE\u7A7A\u6587\u672C\u3002","inspector.documentSource":"\u8F93\u5165\u53D8\u91CF\uFF08\u672C\u5730\u8DEF\u5F84\u6216 JSON \u6570\u7EC4\uFF09","inspector.documentSourceHint":'\u652F\u6301\u6A21\u677F\uFF0C\u5982 {{input}} \u6216 {{#nodes.start.input#}}\u3002\u7ED3\u679C\u53EF\u4E3A\u5355\u4E2A\u672C\u5730\u8DEF\u5F84\uFF0C\u6216 JSON \u5B57\u7B26\u4E32\u6570\u7EC4\uFF08\u4F8B\u5982 ["C:/docs/a.pdf","C:/docs/b.docx"]\uFF09\uFF1B\u76F8\u5BF9\u8DEF\u5F84\u6309 Host \u8FDB\u7A0B\u5DE5\u4F5C\u76EE\u5F55\u89E3\u6790\u3002',"inspector.documentFormatsHint":"\u652F\u6301 txt/md/html/xml/log/ini/toml/\u4EE3\u7801\u6587\u672C\uFF0C\u4EE5\u53CA json\u3001yaml/yml\u3001csv/tsv\uFF1B\u53E6\u6709 pdf\uFF08pypdf\uFF09\u3001docx\uFF08python-docx\uFF09\u3001xlsx\uFF08openpyxl\uFF09\u3001pptx\uFF08python-pptx\uFF09\u3002\u4E0D\u652F\u6301 doc/xls/ppt/\u56FE\u7247/\u97F3\u89C6\u9891\u3002","inspector.listHint":"\u8F93\u5165\u9700\u89E3\u6790\u4E3A JSON \u6570\u7EC4\u6587\u672C\u3002\u6309 \u8FC7\u6EE4 \u2192 \u53D6\u7B2C N \u9879 \u2192 \u6392\u5E8F \u2192 \u53D6\u524D N \u9879 \u7684\u987A\u5E8F\u5904\u7406\uFF1B\u7A7A\u6570\u7EC4\u4F1A\u8DF3\u8FC7\u5168\u90E8\u64CD\u4F5C\u3002\u5143\u7D20\u7C7B\u578B\u51B3\u5B9A\u4E25\u683C\u6821\u9A8C\u4E0E\u53EF\u7528\u8FD0\u7B97\u7B26\u3002","inspector.listSource":"\u8F93\u5165\u53D8\u91CF\uFF08JSON \u6570\u7EC4\uFF09","inspector.listSourceHint":"\u652F\u6301\u6A21\u677F\uFF0C\u5982 {{input}} \u6216 {{#nodes.<id>.result#}}\uFF1B\u89E3\u6790\u7ED3\u679C\u5FC5\u987B\u662F JSON \u6570\u7EC4\u6587\u672C\u3002","inspector.listItemType":"\u5143\u7D20\u7C7B\u578B","inspector.listItemTypeHint":"\u8FD0\u884C\u65F6\u6309\u8BE5\u7C7B\u578B\u4E25\u683C\u6821\u9A8C\u6570\u7EC4\u5143\u7D20\uFF0C\u4E0D\u5339\u914D\u8FD4\u56DE LIST_SOURCE_TYPE_MISMATCH\u3002","inspector.listFilter":"\u8FC7\u6EE4\u6761\u4EF6","inspector.listFilterEnabled":"\u542F\u7528\u8FC7\u6EE4","inspector.listFilterAdd":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.listFilterRemove":"\u5220\u9664","inspector.listFilterKey":"\u6587\u4EF6\u5B57\u6BB5","inspector.listFilterOperator":"\u8FD0\u7B97\u7B26","inspector.listFilterValue":"\u6BD4\u8F83\u503C","inspector.listFilterEmpty":"\u542F\u7528\u8FC7\u6EE4\u4F46\u672A\u914D\u7F6E\u6761\u4EF6\u65F6\uFF0C\u7ED3\u679C\u4E3A\u7A7A\u6570\u7EC4\uFF08\u4E0E\u53C2\u8003\u5B9E\u73B0\u4E00\u81F4\uFF09\u3002","inspector.listConditionValuePlaceholder":"\u6BD4\u8F83\u503C\uFF08\u652F\u6301\u53D8\u91CF\uFF09","inspector.listFileListPlaceholder":'\u5217\u8868\u503C\uFF0C\u5982 ["image"] \u6216 image,document',"inspector.listExtract":"\u53D6\u7B2C N \u9879","inspector.listExtractEnabled":"\u542F\u7528\u53D6\u7B2C N \u9879","inspector.listExtractSerial":"\u5E8F\u53F7\uFF081 \u8D77\uFF0C\u652F\u6301\u6A21\u677F\uFF09","inspector.listExtractHint":"\u5728\u8FC7\u6EE4\u4E4B\u540E\u3001\u6392\u5E8F/\u622A\u53D6\u4E4B\u524D\u53D6\u5355\u9879\uFF1B\u8D8A\u754C\u6216\u975E\u6CD5\u5E8F\u53F7\u8FD4\u56DE LIST_INVALID_INDEX\u3002","inspector.listOrder":"\u6392\u5E8F","inspector.listOrderEnabled":"\u542F\u7528\u6392\u5E8F","inspector.listOrderDirection":"\u65B9\u5411","inspector.listOrderAsc":"\u5347\u5E8F","inspector.listOrderDesc":"\u964D\u5E8F","inspector.listOrderKey":"\u6587\u4EF6\u5B57\u6BB5","inspector.listOrderHint":"\u5B57\u7B26\u4E32\u6309 Unicode \u7801\u70B9\uFF0C\u6570\u5B57/\u5E03\u5C14\u6309\u503C\uFF1B\u6587\u4EF6\u6570\u7EC4\u6309\u9009\u5B9A\u5B57\u6BB5\u3002","inspector.listLimit":"\u53D6\u524D N \u9879","inspector.listLimitEnabled":"\u542F\u7528\u53D6\u524D N \u9879","inspector.listLimitSize":"\u6570\u91CF","inspector.listLimitHint":"0 \u8FD4\u56DE\u7A7A\u6570\u7EC4\uFF1B\u8D1F\u503C\u4E0D\u9650\u5236\u3002","inspector.listOutputHint":"\u8F93\u51FA\uFF1Aresult\uFF08JSON \u6570\u7EC4\u6587\u672C\uFF0C\u7B49\u4E8E\u4E3B\u8F93\u51FA\uFF09\u3001first_record\u3001last_record\u3001count\u3002\u7A7A\u6570\u7EC4\u7684 first_record/last_record \u4E3A\u7A7A\u5B57\u7B26\u4E32\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","inspector.runSingle":"\u4EC5\u8FD0\u884C\u8282\u70B9","inspector.runSingleHint":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF0C\u4E0D\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF1B\u624B\u52A8\u63D0\u4F9B\u8F93\u5165\uFF0C\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.historySchedule":"\u5B9A\u65F6","run.historyWebhook":"Webhook","run.historyIntegration":"\u96C6\u6210","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.singleOutput":"\u4EC5\u8FD0\u884C\u8282\u70B9","run.singleHint":"\u4EC5\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF08\u672A\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","single.title":"\u4EC5\u8FD0\u884C\u8282\u70B9","single.desc":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF1B\u4E0D\u4F1A\u8FD0\u884C\u4E0A\u6E38\u6216\u4E0B\u6E38\u8282\u70B9\u3002","single.input":"\u8F93\u5165\uFF08\u4F5C\u4E3A\u8BE5\u8282\u70B9\u7684 input\uFF09","single.note":"\u4E0A\u6E38\u8282\u70B9\u8F93\u51FA\u4E0E\u53D8\u91CF\u4E0A\u4E0B\u6587\u4E3A\u7A7A\uFF1B\u5F15\u7528\u4E0A\u6E38\u8282\u70B9\u6216\u53D8\u91CF\u7684\u6A21\u677F\u53EF\u80FD\u62A5\u9519\u3002","single.run":"\u8FD0\u884C","single.cancel":"\u53D6\u6D88","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","run.awaitingHuman":"\u7B49\u5F85\u4EBA\u5DE5\u8F93\u5165","run.humanTitle":"\u5F85\u5904\u7406\u4EBA\u5DE5\u8F93\u5165","run.humanHint":"\u8BF7\u586B\u5199\u8868\u5355\u5E76\u9009\u62E9\u52A8\u4F5C\u7EE7\u7EED\uFF1B\u6062\u590D\u4F7F\u7528\u6682\u505C\u65F6\u7684\u5DE5\u4F5C\u6D41\u5FEB\u7167\u3002","run.humanExpires":"\u6709\u6548\u81F3","run.humanCancel":"\u653E\u5F03\u7B49\u5F85","run.humanCancelled":"\u5DF2\u653E\u5F03\u7B49\u5F85\uFF0C\u672C\u6B21\u8FD0\u884C\u672A\u5199\u5165\u5386\u53F2","run.humanNoActions":"\u8BE5\u8282\u70B9\u6CA1\u6709\u914D\u7F6E\u52A8\u4F5C\u6309\u94AE\uFF0C\u65E0\u6CD5\u63D0\u4EA4\u3002","run.humanNoFields":"\u8BE5\u8868\u5355\u65E0\u9700\u586B\u5199\u5B57\u6BB5\uFF0C\u8BF7\u9009\u62E9\u52A8\u4F5C\u3002","run.humanSelectPlaceholder":"\u8BF7\u9009\u62E9\u2026","run.humanFilePlaceholder":"\u672C\u5730\u6587\u4EF6\u8DEF\u5F84\uFF0C\u5982 C:\\docs\\a.pdf","run.humanFileListPlaceholder":'JSON \u8DEF\u5F84\u6570\u7EC4\uFF0C\u5982 ["C:\\\\docs\\\\a.pdf"]',"run.humanFieldInvalid":"\u8BF7\u68C0\u67E5\u8868\u5355\u5B57\u6BB5\u540E\u518D\u63D0\u4EA4","run.humanPending":"\u5F85\u5904\u7406\u4EBA\u5DE5\u8F93\u5165","run.nodeWaiting":"\u7B49\u5F85\u8F93\u5165","run.humanSnapshot":"\u6682\u505C\u5FEB\u7167","run.integrationFired":"\u96C6\u6210\u4E8B\u4EF6\u5DF2\u89E6\u53D1","run.webhookFired":"Webhook \u8BF7\u6C42\u5DF2\u5904\u7406","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","kb.pickFile":"\u8BFB\u53D6\u6587\u672C\u6587\u4EF6","kb.pickFileHint":"\u652F\u6301 .txt / .md / .json / .csv / .log\uFF08\u2264300,000 \u5B57\u7B26\uFF09","kb.fileEmpty":"\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A","kb.fileTooLarge":"\u6587\u4EF6\u8D85\u8FC7 300,000 \u5B57\u7B26\u4E0A\u9650","kb.fileReadFailed":"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.reasoning":"\u63A8\u7406\u8FC7\u7A0B","run.citations":"\u5F15\u7528\u6765\u6E90","run.classBranch":"\u5206\u7C7B","run.extractFailed":"\u63D0\u53D6\u6821\u9A8C\u672A\u901A\u8FC7","run.outputs":"\u8F93\u51FA\u53D8\u91CF","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.nodeError":"\u5F02\u5E38","run.retrying":"\u91CD\u8BD5\u4E2D","run.retries":"\u91CD\u8BD5","run.fallbackDefault":"\u9ED8\u8BA4\u503C","run.fallbackFailBranch":"\u5F02\u5E38\u5206\u652F","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.resumingHuman":"\u6B63\u5728\u6062\u590D\u4EBA\u5DE5\u8F93\u5165\u2026","status.integrationTesting":"\u6B63\u5728\u89E6\u53D1\u96C6\u6210\u4E8B\u4EF6\u2026","status.webhookTesting":"\u6B63\u5728\u53D1\u9001 Webhook \u8BF7\u6C42\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.runningSingle":"\u6B63\u5728\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.ranSingle":"\u5DF2\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.trigger":"\u89E6\u53D1\u5668","palette.triggerSchedule":"\u5B9A\u65F6\u89E6\u53D1\u5668","palette.triggerScheduleDesc":"\u6309 Cron \u6216\u53EF\u89C6\u5316\u8BA1\u5212\u81EA\u52A8\u8FD0\u884C\u5DE5\u4F5C\u6D41","palette.triggerIntegration":"\u96C6\u6210\u89E6\u53D1\u5668","palette.triggerIntegrationDesc":"\u63A5\u6536\u672C\u5730\u4E8B\u4EF6\u5E76\u6309\u8F93\u51FA Schema \u6CE8\u5165\u5DE5\u4F5C\u6D41","palette.triggerWebhook":"Webhook \u89E6\u53D1\u5668","palette.triggerWebhookDesc":"\u901A\u8FC7\u672C\u5730 Webhook \u5165\u53E3\u63A5\u6536 HTTP \u8BF7\u6C42","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","run.iterationItem":"\u8FED\u4EE3","run.loopItem":"\u5FAA\u73AF","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","palette.toolDesc":"\u901A\u8FC7 DSH Agent \u5DE5\u5177\u5FAA\u73AF\u5B8C\u6210\u5DE5\u5177\u4EFB\u52A1","palette.iterationDesc":"\u5BF9\u6570\u7EC4\u7684\u6BCF\u4E2A\u5143\u7D20\u6267\u884C\u987A\u5E8F\u6B65\u9AA4","palette.loopDesc":"\u6309\u4E0A\u9650\u5FAA\u73AF\u6267\u884C\u5B50\u6B65\u9AA4\uFF0C\u652F\u6301\u5FAA\u73AF\u53D8\u91CF\u4E0E\u8DF3\u51FA\u6761\u4EF6","palette.humanInputDesc":"\u6682\u505C\u5DE5\u4F5C\u6D41\uFF0C\u7B49\u5F85\u7528\u6237\u586B\u5199\u8868\u5355\u5E76\u9009\u62E9\u52A8\u4F5C","palette.section.knowledge":"\u77E5\u8BC6\u5E93","palette.knowledge":"\u77E5\u8BC6\u68C0\u7D22","palette.knowledgeDesc":"\u4ECE\u672C\u5730\u77E5\u8BC6\u5E93\u68C0\u7D22\u76F8\u5173\u6587\u6863\u5757","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.modelVariableMode":"\u4F7F\u7528\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\u6A21\u578B\uFF08\u5171\u4EAB\uFF09","inspector.modelVariable":"\u6A21\u578B\u53D8\u91CF","inspector.modelVariableMissingOption":"\u7F3A\u5C11\u53D8\u91CF","inspector.modelVariableMissingHint":"\u5F15\u7528\u7684\u6A21\u578B\u53D8\u91CF\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5728\u300C\u6A21\u578B\u53D8\u91CF\u300D\u9762\u677F\u4E2D\u521B\u5EFA\u6216\u91CD\u65B0\u9009\u62E9\u3002","inspector.modelVariableBound":"\u751F\u6548\u6A21\u578B\uFF1A","inspector.modelVariableParamsOverride":"\u53C2\u6570\u6765\u81EA\u53D8\u91CF","inspector.modelVariableParamsOverrideHint":"\u8BE5\u6A21\u578B\u53D8\u91CF\u5DF2\u914D\u7F6E completion \u53C2\u6570\uFF0C\u8282\u70B9\u7EA7\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\u5C06\u88AB\u5FFD\u7565\u3002","inspector.modelVariableHint":"\u6A21\u578B\u53D8\u91CF\u7531\u591A\u4E2A LLM \u8282\u70B9\u5171\u4EAB\uFF1B\u4FEE\u6539\u540E\u6240\u6709\u5F15\u7528\u8282\u70B9\u4F1A\u4E00\u8D77\u66F4\u65B0\u3002\u672A\u914D\u7F6E completion \u53C2\u6570\u65F6\uFF0C\u8282\u70B9\u7684\u6E29\u5EA6/Token/\u63A8\u7406\u5F3A\u5EA6\u4ECD\u4F5C\u4E3A\u56DE\u9000\u3002","inspector.manageModelVariables":"\u7BA1\u7406\u6A21\u578B\u53D8\u91CF","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","inspector.separateReasoning":"\u542F\u7528 <think> \u63A8\u7406\u6807\u7B7E\u5206\u79BB","inspector.separateReasoningHint":"\u5F00\u542F\u540E\uFF0C<think>\u2026</think> \u5185\u5BB9\u4ECE text \u79FB\u5165 reasoning_content\uFF1BDSH \u539F\u751F reasoning \u59CB\u7EC8\u5355\u72EC\u8F93\u51FA\u3002","inspector.llmParamsHint":"DSH LLM \u670D\u52A1\u5F53\u524D\u652F\u6301 temperature\u3001max_tokens\u3001reasoning_effort\uFF1Btop_p\u3001\u9891\u7387\u60E9\u7F5A\u3001\u5B58\u5728\u60E9\u7F5A\u3001stop \u76EE\u524D\u4E0D\u53EF\u7528\u3002","inspector.structuredOutput":"\u542F\u7528\u7ED3\u6784\u5316\u8F93\u51FA","inspector.structuredOutputHint":"DSH \u5F53\u524D\u6CA1\u6709\u539F\u751F response_format\uFF1A\u542F\u7528\u540E\u4F1A\u628A JSON Schema \u52A0\u5165\u63D0\u793A\u8BCD\uFF0C\u5E76\u5BF9\u6A21\u578B\u8F93\u51FA\u505A JSON \u89E3\u6790\u4E0E Schema \u6821\u9A8C\uFF1B\u4E0D\u7B26\u5408\u65F6\u8282\u70B9\u5931\u8D25\u3002","inspector.schemaFields":"\u5B57\u6BB5","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI \u751F\u6210","inspector.schemaAiHint":"\u7528\u81EA\u7136\u8BED\u8A00\u63CF\u8FF0\u9700\u8981\u8F93\u51FA\u7684\u5B57\u6BB5\u3001\u7C7B\u578B\u548C\u5FC5\u586B\u9879\uFF0C\u7531\u5F53\u524D LLM \u8282\u70B9\u6A21\u578B\uFF08\u672A\u6307\u5B9A\u5219\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF09\u751F\u6210 JSON Schema\uFF1B\u751F\u6210\u7ED3\u679C\u4F1A\u66FF\u6362\u5F53\u524D Schema\u3002","inspector.schemaAiPlaceholder":"\u4F8B\u5982\uFF1A\u63D0\u53D6\u4EA7\u54C1\u8BC4\u8BBA\u7684\u60C5\u611F\uFF08positive/negative/neutral\uFF09\u3001\u7F6E\u4FE1\u5EA6 0\u20131 \u548C\u7B80\u77ED\u6458\u8981\u3002","inspector.schemaAiDescription":"Schema \u9700\u6C42\u63CF\u8FF0","inspector.schemaAiGenerate":"\u751F\u6210 JSON Schema","inspector.schemaAiGenerating":"\u751F\u6210\u4E2D\u2026","inspector.schemaAiDescriptionRequired":"\u8BF7\u5148\u63CF\u8FF0\u60F3\u8981\u8F93\u51FA\u7684\u5B57\u6BB5","inspector.schemaAiResultHint":"\u751F\u6210\u540E\u4F1A\u81EA\u52A8\u5207\u6362\u5230 JSON Schema \u9875\uFF0C\u53EF\u7EE7\u7EED\u4FEE\u6539\uFF1B\u4E5F\u53EF\u4EE5\u5207\u56DE\u300C\u5B57\u6BB5\u300D\u9875\u8C03\u6574\u9876\u5C42\u5B57\u6BB5\u3002","inspector.schemaAddField":"+ \u6DFB\u52A0\u5B57\u6BB5","inspector.schemaRemoveField":"\u5220\u9664","inspector.schemaFieldName":"\u5B57\u6BB5\u540D","inspector.schemaFieldType":"\u7C7B\u578B","inspector.schemaFieldDescription":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","inspector.schemaFieldRequired":"\u5FC5\u586B","inspector.schemaFieldEnumValues":"\u679A\u4E3E\u503C\uFF08\u9017\u53F7\u5206\u9694\uFF09","inspector.schemaEmpty":"\u5C1A\u672A\u914D\u7F6E Schema","inspector.schemaInvalidPrefix":"Schema \u4E0D\u5408\u6CD5\uFF1A","inspector.schemaMustObject":"Schema \u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61","inspector.schemaFieldsUnsupported":"\u5F53\u524D Schema \u65E0\u6CD5\u7528\u5B57\u6BB5\u7F16\u8F91\u5668\u5C55\u793A\uFF08\u6839\u9700\u4E3A object \u4E14 properties \u4E3A\u5BF9\u8C61\uFF09\uFF0C\u8BF7\u5728 JSON Schema \u4E2D\u7F16\u8F91\u3002","inspector.structuredOutputResultHint":"\u8FD0\u884C\u6210\u529F\u540E\uFF0C\u6821\u9A8C\u540E\u7684 JSON \u4F5C\u4E3A text \u4E0E structured_output \u5B57\u6BB5\u8F93\u51FA\uFF1B\u9876\u5C42\u5B57\u6BB5\u53EF\u7528 {{#nodes.<id>.structured_output.<field>#}} \u5F15\u7528\u3002","inspector.errorHandling":"\u5F02\u5E38\u5904\u7406","inspector.errorHandlingHint":"\u91CD\u8BD5\u8017\u5C3D\u540E\u6309\u7B56\u7565\u7EE7\u7EED\uFF1B\u5F02\u5E38\u5206\u652F\u9700\u8981\u4ECE\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002","inspector.retryOnFailure":"\u5931\u8D25\u65F6\u91CD\u8BD5","inspector.retryMax":"\u6700\u5927\u91CD\u8BD5\u6B21\u6570\uFF081\u201310\uFF09","inspector.retryInterval":"\u91CD\u8BD5\u95F4\u9694\uFF08\u6BEB\u79D2\uFF0C100\u20135000\uFF09","inspector.retryBackoff":"\u6307\u6570\u9000\u907F","inspector.retryBackoffHint":"\u5F00\u542F\u540E\u6BCF\u6B21\u91CD\u8BD5\u7684\u7B49\u5F85\u65F6\u95F4\u6309\u9000\u907F\u4E58\u6570\u9012\u589E\uFF0C\u5E76\u53D7\u6700\u5927\u95F4\u9694\u9650\u5236\uFF1B\u5173\u95ED\u65F6\u4F7F\u7528\u56FA\u5B9A\u95F4\u9694\u3002","inspector.retryMultiplier":"\u9000\u907F\u4E58\u6570\uFF081\u201310\uFF09","inspector.retryMaxInterval":"\u6700\u5927\u9000\u907F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09","inspector.retryHint":"\u4EC5\u7F51\u7EDC\u3001\u6A21\u578B\u670D\u52A1\u3001\u8D85\u65F6\u4E0E 5xx \u7B49\u77AC\u65F6\u5931\u8D25\u4F1A\u81EA\u52A8\u91CD\u8BD5\uFF1B\u53D6\u6D88\u548C\u786E\u5B9A\u6027\u914D\u7F6E\u9519\u8BEF\u4E0D\u91CD\u8BD5\u3002","inspector.errorStrategy":"\u5F02\u5E38\u5904\u7406\u7B56\u7565","inspector.errorStrategyNone":"\u4E2D\u65AD\u8FD0\u884C\uFF08\u9ED8\u8BA4\uFF09","inspector.errorStrategyDefault":"\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED","inspector.errorStrategyFailBranch":"\u8D70\u5F02\u5E38\u5206\u652F","inspector.defaultValues":"\u5931\u8D25\u65F6\u7684\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValuesHint":"\u4EC5\u7B56\u7565\u4E3A\u300C\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED\u300D\u65F6\u751F\u6548\uFF1Btext \u4F5C\u4E3A\u4E0B\u4E00\u8282\u70B9\u7684\u8F93\u5165\uFF0C\u5176\u5B83\u5B57\u6BB5\u901A\u8FC7 {{#nodes.<id>.<\u5B57\u6BB5>#}} \u5F15\u7528\u3002","inspector.defaultValueAdd":"+ \u6DFB\u52A0\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValueRemove":"\u5220\u9664","inspector.defaultValueKey":"\u8F93\u51FA\u5B57\u6BB5","inspector.defaultValueType":"\u7C7B\u578B","inspector.defaultValueValue":"\u9ED8\u8BA4\u503C","inspector.defaultValueKeyPlaceholder":"\u5B57\u6BB5\u540D","inspector.failBranchHint":"\u8BF7\u628A\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002\u53D1\u751F\u5931\u8D25\u65F6\uFF0C\u8BE5\u8282\u70B9\u4F1A\u8F93\u51FA error_message\uFF08\u9519\u8BEF\u4FE1\u606F\uFF09\u548C error_type\uFF08\u9519\u8BEF\u4EE3\u7801\uFF09\uFF0C\u5E76\u6CBF\u5F02\u5E38\u5206\u652F\u7EE7\u7EED\u3002","inspector.defaultValueErrorsHint":"\u5931\u8D25\u65F6\u8FD8\u4F1A\u81EA\u52A8\u8F93\u51FA error_message \u4E0E error_type\uFF1B\u9ED8\u8BA4\u503C\u7684\u7C7B\u578B\u4FE1\u606F\u4F1A\u4FDD\u7559\u5728 Dify DSL \u4E2D\u3002","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002","inspector.toolBridgeHint":"DSH \u4E0D\u63D0\u4F9B\u6309\u540D\u79F0\u76F4\u63A5\u6267\u884C\u5DE5\u5177\u7684\u63D2\u4EF6 API\u3002\u5DE5\u5177\u8282\u70B9\u901A\u8FC7 DSH Agent \u7684\u5DE5\u5177\u5FAA\u73AF\u5B8C\u6210\u4EFB\u52A1\uFF1A\u8C03\u7528\u4ECD\u7ECF\u8FC7\u6743\u9650\u3001\u5BA1\u6279\u4E0E\u6C99\u7BB1\uFF1BDify \u7684\u5DE5\u5177\u5E02\u573A\u3001provider/tool_name \u4E0E\u53C2\u6570 Schema \u65E0\u6CD5\u8FC1\u79FB\u3002","inspector.toolHints":"\u5DE5\u5177\u63D0\u793A\uFF08\u53EF\u9009\uFF09","inspector.toolHintsHint":"\u586B\u5165\u5E0C\u671B Agent \u4F18\u5148\u5C1D\u8BD5\u7684\u5DE5\u5177\u540D\uFF08\u9017\u53F7\u6216\u6362\u884C\u5206\u9694\uFF09\u3002\u4EC5\u4F5C\u4E3A\u4EFB\u52A1\u63D0\u793A\uFF0C\u4E0D\u6784\u6210\u5F3A\u5236\u9650\u5236\uFF1B\u5B9E\u9645\u53EF\u7528\u5DE5\u5177\u7531\u6240\u9009 preset \u51B3\u5B9A\u3002","inspector.toolCatalog":"\u5F53\u524D\u5BBF\u4E3B\u4F5C\u7528\u57DF\u53EF\u89C1\u5DE5\u5177\uFF08\u53EA\u8BFB\uFF09","inspector.toolCatalogHint":"\u8FD9\u91CC\u8BFB\u53D6\u7684\u662F\u63D2\u4EF6\u4F5C\u7528\u57DF\u901A\u8FC7 ctx.tools.getAll() \u53EF\u5217\u51FA\u7684\u6761\u76EE\uFF0C\u53EF\u80FD\u4E0D\u542B preset \u8FD0\u884C\u65F6\u6CE8\u5165\u7684\u5185\u7F6E\u5DE5\u5177\uFF1B\u5B9E\u9645\u53EF\u7528\u4EE5\u6240\u9009 preset \u4E3A\u51C6\u3002\u70B9\u51FB\u5DE5\u5177\u540D\u52A0\u5165\u63D0\u793A\uFF0C\u4E0D\u4EE3\u8868\u6388\u6743\u6216\u5F3A\u5236\u9650\u5B9A\u3002","inspector.toolCatalogEmpty":"\u672A\u8BFB\u53D6\u5230\u5BBF\u4E3B\u5DE5\u5177\u6E05\u5355\uFF1BAgent \u4ECD\u53EF\u4F7F\u7528\u5176 preset \u63D0\u4F9B\u7684\u5DE5\u5177\u3002","inspector.toolModelNote":"\u5DE5\u5177\u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.toolHint":"\u5DE5\u5177\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF0C\u7531 Agent \u51B3\u5B9A\u662F\u5426\u4EE5\u53CA\u5982\u4F55\u8C03\u7528\u5DE5\u5177\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\uFF0C\u76F4\u5230\u5728\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u6216\u5728\u8D85\u65F6\u524D\u53D6\u6D88\u3002DSH \u4FA7\u6CA1\u6709 Dify \u7684 provider/\u5DE5\u5177\u53C2\u6570\u7ED1\u5B9A\u3002","inspector.toolOutputHint":"\u8F93\u51FA\uFF1Atext\uFF08\u4E3B\u8F93\u51FA\uFF09\u3001sessionId\u3001provider\u3001model\u3001steps\u3001toolCalls\u3001turnEndReason\uFF0C\u4EE5\u53CA\u53EF\u7528\u65F6\u7684 inputTokens/outputTokens/totalTokens\u3002","inspector.iterationInput":"\u8FED\u4EE3\u8F93\u5165\uFF08JSON \u6570\u7EC4\uFF09","inspector.iterationInputHint":"\u652F\u6301\u6A21\u677F\uFF08\u9ED8\u8BA4 {{input}}\uFF09\uFF1B\u89E3\u6790\u7ED3\u679C\u5FC5\u987B\u662F JSON \u6570\u7EC4\uFF0C\u7A7A\u8F93\u5165\u6309\u7A7A\u6570\u7EC4\u5904\u7406\uFF0C\u6700\u591A 1000 \u9879\u3002","inspector.iterationParallel":"\u5E76\u884C\u6267\u884C","inspector.iterationParallelHint":"\u5F00\u542F\u540E\u6309\u6700\u5927\u5E76\u53D1\u6570\u540C\u65F6\u6267\u884C\u591A\u9879\uFF1B\u8F93\u51FA\u4ECD\u6309\u8F93\u5165\u987A\u5E8F\u6392\u5217\u3002","inspector.iterationParallelNums":"\u6700\u5927\u5E76\u53D1\u6570\uFF081\u2013100\uFF09","inspector.iterationErrorMode":"\u5355\u9879\u5931\u8D25\u5904\u7406","inspector.iterationErrorModeHint":"\u53EA\u5F71\u54CD\u5355\u8F6E\u5B50\u6B65\u9AA4\u5931\u8D25\uFF1B\u53D6\u6D88\u59CB\u7EC8\u7EC8\u6B62\u8FD0\u884C\u3002\u7EE7\u7EED\u6A21\u5F0F\u4EE5 null \u5360\u4F4D\uFF0C\u79FB\u9664\u6A21\u5F0F\u5219\u7701\u7565\u8BE5\u8F6E\u8F93\u51FA\u3002","inspector.iterationErrorTerminated":"\u7EC8\u6B62\u6574\u4E2A\u8FED\u4EE3\uFF08terminated\uFF09","inspector.iterationErrorContinue":"\u7EE7\u7EED\uFF0C\u5931\u8D25\u9879\u8F93\u51FA null\uFF08continue-on-error\uFF09","inspector.iterationErrorRemove":"\u7EE7\u7EED\uFF0C\u79FB\u9664\u5931\u8D25\u9879\u8F93\u51FA\uFF08remove-abnormal-output\uFF09","inspector.iterationFlatten":"\u62CD\u5E73\u6570\u7EC4\u8F93\u51FA","inspector.iterationFlattenHint":"\u5F53\u6BCF\u4E00\u8F6E\u8F93\u51FA\u90FD\u662F JSON \u6570\u7EC4\u65F6\uFF0C\u5C06\u7ED3\u679C\u62CD\u5E73\u4E3A\u4E00\u7EF4\u6570\u7EC4\uFF1B\u5426\u5219\u4FDD\u7559\u6BCF\u8F6E\u5B57\u7B26\u4E32\u6216 null\u3002","inspector.iterationBody":"\u8FED\u4EE3\u4F53\uFF08\u987A\u5E8F\u6B65\u9AA4\uFF09","inspector.iterationBodyHint":"\u5B50\u6B65\u9AA4\u6309\u987A\u5E8F\u6267\u884C\uFF0C\u6BCF\u4E00\u6B65\u7684\u8F93\u51FA\u6210\u4E3A\u4E0B\u4E00\u6B65\u8F93\u5165\u3002\u5F53\u524D\u4EC5\u652F\u6301\u987A\u5E8F\u666E\u901A\u8282\u70B9\uFF0C\u4E0D\u652F\u6301\u6761\u4EF6\u5206\u652F\u3001\u95EE\u9898\u5206\u7C7B\u5668\u3001\u5D4C\u5957\u8FED\u4EE3\u6216\u663E\u5F0F\u5B50\u6D41\u7A0B\u8FDE\u7EBF\u3002","inspector.iterationAddStep":"\u6DFB\u52A0\u6B65\u9AA4\u2026","inspector.iterationNoBody":"\u8FD8\u6CA1\u6709\u5B50\u6B65\u9AA4\uFF1B\u8BF7\u5148\u6DFB\u52A0\u81F3\u5C11\u4E00\u4E2A\u6B65\u9AA4\u3002","inspector.iterationEditStep":"\u7F16\u8F91","inspector.iterationMoveUp":"\u4E0A\u79FB","inspector.iterationMoveDown":"\u4E0B\u79FB","inspector.iterationRemoveStep":"\u79FB\u9664","inspector.iterationOutput":"\u8F93\u51FA\u914D\u7F6E","inspector.iterationOutputHint":"\u6BCF\u8F6E\u53D6\u6240\u9009\u5B50\u8282\u70B9\u5B57\u6BB5\uFF1B\u8FED\u4EE3\u8F93\u51FA\u4E3A\u6570\u7EC4 JSON\uFF0C\u6B65\u9AA4\u5B57\u6BB5\u542B output\u3001iteration_length\u3001failed\u3001succeeded\uFF0C\u6709\u6A21\u578B\u7528\u91CF\u65F6\u8FD8\u542B inputTokens/outputTokens/totalTokens\u3002","inspector.iterationOutputNode":"\u8F93\u51FA\u8282\u70B9","inspector.iterationOutputField":"\u8F93\u51FA\u5B57\u6BB5","inspector.iterationOutputFieldHint":"\u9ED8\u8BA4 text\uFF1B\u4E5F\u53EF\u586B\u5B50\u8282\u70B9\u7684\u5176\u5B83\u5B57\u6BB5\u540D\uFF08\u5982 structured_output\uFF09\u3002","inspector.iterationItemHint":"\u5B50\u6B65\u9AA4\u53EF\u7528\u53D8\u91CF\uFF1A{{#nodes.<\u8FED\u4EE3ID>.item#}} \u5F53\u524D\u9879\u3001{{#nodes.<\u8FED\u4EE3ID>.index#}} 0 \u8D77\u59CB\u7D22\u5F15\uFF1B\u7B2C\u4E00\u6B65\u7684 {{input}} \u4E5F\u662F\u5F53\u524D\u9879\u3002","inspector.iterationBack":"\u8FD4\u56DE\u8FED\u4EE3","inspector.iterationChildHint":"\u6B63\u5728\u7F16\u8F91\u8FED\u4EE3\u5B50\u6B65\u9AA4\uFF1B\u5B50\u6B65\u9AA4\u968F\u8FED\u4EE3\u8282\u70B9\u4E00\u8D77\u4FDD\u5B58\uFF0C\u53EF\u5F15\u7528\u5F53\u524D\u9879\u7684 item/index\u3002","inspector.loopBack":"\u8FD4\u56DE\u5FAA\u73AF","inspector.loopChildHint":"\u6B63\u5728\u7F16\u8F91\u5FAA\u73AF\u5B50\u6B65\u9AA4\uFF1B\u5B50\u6B65\u9AA4\u968F\u5FAA\u73AF\u8282\u70B9\u4E00\u8D77\u4FDD\u5B58\uFF0C\u53EF\u5F15\u7528\u5F53\u524D\u5FAA\u73AF\u53D8\u91CF\u4E0E loop_round\u3002","inspector.loopCount":"\u6700\u5927\u5FAA\u73AF\u6B21\u6570\uFF081\u2013100\uFF09","inspector.loopCountHint":"\u6700\u591A\u6267\u884C\u7684\u8F6E\u6570\uFF1B\u8FBE\u5230\u4E0A\u9650\u65F6\u4EE5 loop_completed \u7ED3\u675F\uFF0C\u53EF\u901A\u8FC7\u7EC8\u6B62\u6761\u4EF6\u6216\u201C\u8DF3\u51FA\u5FAA\u73AF\u201D\u6B65\u9AA4\u63D0\u524D\u7ED3\u675F\u3002","inspector.loopVariables":"\u5FAA\u73AF\u53D8\u91CF","inspector.loopVariablesHint":"\u53D8\u91CF\u540D\u9700\u4E3A\u5B57\u6BCD/\u6570\u5B57/\u4E0B\u5212\u7EBF\u4E14\u552F\u4E00\u3002\u5E38\u91CF\u6309\u7C7B\u578B\u6821\u9A8C\uFF08\u6570\u5B57/\u5E03\u5C14/\u5BF9\u8C61/\u6570\u7EC4\u8BF7\u586B JSON \u6587\u672C\uFF09\uFF1B\u53D8\u91CF\u6A21\u5F0F\u521D\u503C\u5FC5\u987B\u662F\u5355\u4E2A\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09\u3002","inspector.loopVariableName":"\u53D8\u91CF\u540D","inspector.loopVariableType":"\u7C7B\u578B","inspector.loopVariableMode":"\u53D6\u503C\u65B9\u5F0F","inspector.loopVariableValue":"\u521D\u503C","inspector.loopVariableValueConstant":"\u5E38\u91CF","inspector.loopVariableValueVariable":"\u53D8\u91CF\u5F15\u7528","inspector.loopVariableValueHint":"\u5E38\u91CF\uFF1A\u6570\u5B57/\u5E03\u5C14\u6216 JSON\uFF1B\u53D8\u91CF\u5F15\u7528\uFF1A\u5982 {{input}}\u3001{{#nodes.start_1.text#}}","inspector.loopVariableAdd":"+ \u6DFB\u52A0\u5FAA\u73AF\u53D8\u91CF","inspector.loopVariableRemove":"\u5220\u9664\u53D8\u91CF","inspector.loopVariableUpdateHint":"\u5FAA\u73AF\u4F53\u5185\u901A\u8FC7 variable-assigner \u4EE5\u540C\u540D\u53D8\u91CF\u5199\u5165\u65B0\u503C\uFF08\u5982 n = ...\uFF09\u5373\u53EF\u66F4\u65B0\u5FAA\u73AF\u53D8\u91CF\uFF1B\u540C\u8F6E\u540E\u7EED\u6B65\u9AA4\u7ACB\u5373\u53EF\u89C1\uFF0C\u4E0B\u4E00\u8F6E\u7EE7\u7EED\u4F7F\u7528\u3002","inspector.loopBreak":"\u5FAA\u73AF\u7EC8\u6B62\u6761\u4EF6","inspector.loopBreakHint":"\u6BCF\u8F6E\u7ED3\u675F\u540E\u68C0\u67E5\uFF1B\u6309\u903B\u8F91\u5173\u7CFB\u6EE1\u8DB3\u65F6\u7ACB\u5373\u7ED3\u675F\u5FAA\u73AF\u3002\u53EF\u7528\u5FAA\u73AF\u53D8\u91CF\u3001\u5B50\u6B65\u9AA4\u8F93\u51FA\u6216\u5916\u5C42\u5F15\u7528\uFF1B\u9996\u8F6E\u5F00\u59CB\u524D\u4E0D\u9884\u68C0\u3002","inspector.loopBreakAdd":"+ \u6DFB\u52A0\u7EC8\u6B62\u6761\u4EF6","inspector.loopBody":"\u5FAA\u73AF\u4F53\uFF08\u987A\u5E8F\u6B65\u9AA4\uFF09","inspector.loopBodyHint":"\u5B50\u6B65\u9AA4\u6BCF\u8F6E\u6309\u987A\u5E8F\u6267\u884C\uFF1B\u52A0\u5165\u201C\u8DF3\u51FA\u5FAA\u73AF\u201D\u540E\uFF0C\u4F1A\u5728\u8BE5\u6B65\u9AA4\u7ED3\u675F\u65F6\u9000\u51FA\u5FAA\u73AF\uFF0C\u540E\u7EED\u6B65\u9AA4\u4E0D\u6267\u884C\u3002\u5F53\u524D\u4EC5\u652F\u6301\u7EBF\u6027\u666E\u901A\u8282\u70B9\uFF08\u542B loop-end\uFF09\uFF0C\u4E0D\u652F\u6301\u6761\u4EF6\u5206\u652F\u3001\u5D4C\u5957\u5FAA\u73AF/\u8FED\u4EE3\u6216\u663E\u5F0F\u5B50\u6D41\u7A0B\u8FDE\u7EBF\u3002","inspector.loopNoBody":"\u8FD8\u6CA1\u6709\u5B50\u6B65\u9AA4\uFF1B\u8BF7\u5148\u6DFB\u52A0\u81F3\u5C11\u4E00\u4E2A\u6B65\u9AA4\u3002","inspector.loopEndHint":"\u8FD9\u662F\u4E00\u4E2A\u201C\u8DF3\u51FA\u5FAA\u73AF\u201D\u6B65\u9AA4\uFF1A\u6267\u884C\u5230\u5B83\u65F6\u7ED3\u675F\u5F53\u524D\u8F6E\u5E76\u8DF3\u51FA\u5FAA\u73AF\u3002\u53EA\u6709\u5FAA\u73AF\u4F53\u5185\u53EF\u4EE5\u4F7F\u7528\uFF1B\u5B83\u4E0D\u4EA7\u751F\u65B0\u8F93\u51FA\uFF0C\u540E\u7EED\u6B65\u9AA4\u4E0D\u4F1A\u6267\u884C\u3002","inspector.loopOutputHint":"\u5FAA\u73AF\u8F93\u51FA\uFF1A\u6700\u7EC8\u5FAA\u73AF\u53D8\u91CF\u4E0E loop_round\uFF081 \u57FA\uFF09\u7EC4\u6210 JSON \u4E3B\u8F93\u51FA\uFF1B\u6B65\u9AA4\u5B57\u6BB5\u542B\u5404\u53D8\u91CF\u3001loop_round\u3001loop_count\u3001completed_reason\u3001output\uFF0C\u4EE5\u53CA\u53EF\u7528\u65F6\u7684 token \u5B57\u6BB5\u3002","inspector.loopItemHint":"\u5B50\u6B65\u9AA4\u53D8\u91CF\uFF1A{{#nodes.LOOPID.<\u53D8\u91CF\u540D>#}} \u53D6\u5FAA\u73AF\u53D8\u91CF\uFF0C{{#nodes.LOOPID.loop_round#}} \u5F53\u524D\u8F6E\u6B21\uFF081 \u57FA\uFF09\u3001{{#nodes.LOOPID.loop_index#}} \u5F53\u524D\u8F6E\uFF080 \u57FA\uFF09\u3002","inspector.humanFormContent":"\u8868\u5355\u8BF4\u660E","inspector.humanFormContentHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}} \u53CA {{#$output.<\u5B57\u6BB5\u540D>#}} \u5360\u4F4D\u7B26\uFF1B\u63D0\u4EA4\u503C\u4F1A\u66FF\u6362\u8F93\u51FA\u5360\u4F4D\u7B26\u5E76\u4F5C\u4E3A\u8282\u70B9\u4E3B\u8F93\u51FA\u3002","inspector.humanFields":"\u8868\u5355\u5B57\u6BB5","inspector.humanFieldsHint":"\u6240\u6709\u5B57\u6BB5\u5747\u4E3A\u5FC5\u586B\uFF1B\u5B57\u6BB5\u540D\u9700\u4E3A\u6807\u8BC6\u7B26\uFF08\u6700\u957F 30 \u5B57\u7B26\uFF09\u3002\u6587\u4EF6\u5B57\u6BB5\u586B\u5199\u672C\u5730\u8DEF\u5F84\uFF0C\u6587\u4EF6\u5217\u8868\u586B\u5199 JSON \u8DEF\u5F84\u6570\u7EC4\u3002","inspector.humanFieldName":"\u5B57\u6BB5\u540D","inspector.humanFieldType":"\u7C7B\u578B","inspector.humanFieldTypeParagraph":"\u6BB5\u843D","inspector.humanFieldTypeSelect":"\u5355\u9009","inspector.humanFieldTypeFile":"\u6587\u4EF6\u8DEF\u5F84","inspector.humanFieldTypeFileList":"\u6587\u4EF6\u8DEF\u5F84\u5217\u8868","inspector.humanFieldDefaultSource":"\u9ED8\u8BA4\u503C\u6765\u6E90","inspector.humanFieldDefaultConstant":"\u5E38\u91CF","inspector.humanFieldDefaultVariable":"\u53D8\u91CF\u5F15\u7528","inspector.humanFieldDefaultValue":"\u9ED8\u8BA4\u503C","inspector.humanFieldDefaultRef":"\u9ED8\u8BA4\u503C\u5F15\u7528","inspector.humanFieldOptions":"\u9009\u9879\uFF08\u6BCF\u884C\u4E00\u9879\uFF09","inspector.humanAddField":"+ \u6DFB\u52A0\u5B57\u6BB5","inspector.humanRemoveField":"\u5220\u9664\u5B57\u6BB5","inspector.humanActions":"\u52A8\u4F5C\u6309\u94AE","inspector.humanActionsHint":"\u81F3\u5C11\u4E00\u4E2A\u52A8\u4F5C\uFF1B\u52A8\u4F5C ID \u662F\u51FA\u7EBF\u53E5\u67C4\uFF0C\u6807\u9898\u663E\u793A\u5728\u8868\u5355\u6309\u94AE\u548C\u6B65\u9AA4\u4E2D\uFF1B\u6700\u591A 10 \u4E2A\u3002","inspector.humanActionId":"\u52A8\u4F5C ID","inspector.humanActionTitle":"\u6309\u94AE\u6807\u9898","inspector.humanDefaultActionTitle":"\u52A8\u4F5C","inspector.humanActionStyle":"\u6837\u5F0F","inspector.humanActionStyleDefault":"\u9ED8\u8BA4","inspector.humanActionStylePrimary":"\u4E3B\u8981","inspector.humanActionStyleAccent":"\u5F3A\u8C03","inspector.humanActionStyleGhost":"\u6B21\u8981","inspector.humanAddAction":"+ \u6DFB\u52A0\u52A8\u4F5C","inspector.humanRemoveAction":"\u5220\u9664\u52A8\u4F5C","inspector.humanTimeout":"\u7B49\u5F85\u8D85\u65F6\uFF081\u2013720\uFF09","inspector.humanTimeoutUnit":"\u5355\u4F4D","inspector.humanTimeoutUnitHour":"\u5C0F\u65F6","inspector.humanTimeoutUnitDay":"\u5929","inspector.humanTimeoutHint":"\u8D85\u65F6\u540E\u6682\u505C\u5931\u6548\u5E76\u9700\u8981\u91CD\u65B0\u8FD0\u884C\uFF1B\u8D85\u65F6\u4E0D\u4F1A\u81EA\u52A8\u6CBF\u5206\u652F\u7EE7\u7EED\u3002","inspector.humanInputHint":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9\u65F6\u6682\u505C\u5E76\u5C55\u793A\u672C\u5730\u8868\u5355\uFF1B\u63D0\u4EA4\u540E\u6CBF\u6240\u9009\u52A8\u4F5C\u5BF9\u5E94\u7684\u51FA\u7EBF\u7EE7\u7EED\u3002\u6062\u590D\u4F7F\u7528\u6682\u505C\u65F6\u7684\u5DE5\u4F5C\u6D41\u5FEB\u7167\u3002\u6587\u4EF6\u5B57\u6BB5\u53EA\u4FDD\u5B58\u672C\u5730\u8DEF\u5F84\u6587\u672C\uFF0C\u4E0D\u4E0A\u4F20\u6216\u590D\u5236\u6587\u4EF6\u3002","inspector.scheduleEnabled":"\u542F\u7528\u5B9A\u65F6\u89E6\u53D1\u5668","inspector.scheduleMode":"\u8BA1\u5212\u6A21\u5F0F","inspector.scheduleModeVisual":"\u53EF\u89C6\u5316","inspector.scheduleModeCron":"Cron \u8868\u8FBE\u5F0F","inspector.scheduleFrequency":"\u9891\u7387","inspector.scheduleFrequencyHourly":"\u6BCF\u5C0F\u65F6","inspector.scheduleFrequencyDaily":"\u6BCF\u5929","inspector.scheduleFrequencyWeekly":"\u6BCF\u5468","inspector.scheduleFrequencyMonthly":"\u6BCF\u6708","inspector.scheduleOnMinute":"\u6BCF\u5C0F\u65F6\u7B2C\u51E0\u5206\u949F\uFF080\u201359\uFF09","inspector.scheduleTime":"\u6267\u884C\u65F6\u95F4\uFF0812 \u5C0F\u65F6\u5236\uFF09","inspector.scheduleTimePlaceholder":"\u4F8B\u5982 12:00 AM \u6216 2:30 PM","inspector.scheduleWeekdays":"\u661F\u671F","inspector.scheduleWeekdaySun":"\u5468\u65E5","inspector.scheduleWeekdayMon":"\u5468\u4E00","inspector.scheduleWeekdayTue":"\u5468\u4E8C","inspector.scheduleWeekdayWed":"\u5468\u4E09","inspector.scheduleWeekdayThu":"\u5468\u56DB","inspector.scheduleWeekdayFri":"\u5468\u4E94","inspector.scheduleWeekdaySat":"\u5468\u516D","inspector.scheduleMonthlyDays":"\u6BCF\u6708\u65E5\u671F\uFF08\u9017\u53F7\u5206\u9694\uFF0C1\u201331 \u6216 last\uFF09","inspector.scheduleMonthlyDaysPlaceholder":"\u4F8B\u5982 1,15,last","inspector.scheduleCron":"Cron \u8868\u8FBE\u5F0F\uFF085 \u5B57\u6BB5\u6216 @ \u5B8F\uFF09","inspector.scheduleCronPlaceholder":"\u4F8B\u5982 0 9 * * 1-5 \u6216 @daily","inspector.scheduleCronHint":"\u652F\u6301 5 \u5B57\u6BB5\u6807\u51C6 Cron\uFF08\u5206 \u65F6 \u65E5 \u6708 \u5468\uFF09\u53CA @hourly/@daily/@weekly/@monthly/@yearly \u7B49\u5B8F\uFF1B\u79D2\u7EA7 6 \u5B57\u6BB5\u4E0D\u652F\u6301\u3002","inspector.scheduleTimezone":"\u65F6\u533A\uFF08IANA\uFF09","inspector.scheduleTimezonePlaceholder":"UTC\uFF1B\u4F8B\u5982 Asia/Shanghai","inspector.scheduleTimezoneHint":"\u6309 IANA \u65F6\u533A\u540D\u79F0\u89E3\u6790\u5E76\u6362\u7B97\u4E3A UTC\uFF1B\u65E0\u6548\u65F6\u533A\u65E0\u6CD5\u4FDD\u5B58\u3002","inspector.scheduleHint":"\u4FDD\u5B58\u540E\u7531\u540E\u53F0\u8C03\u5EA6\u5668\u6309\u8BA1\u5212\u8FD0\u884C\uFF1B\u89E6\u53D1\u5668\u8282\u70B9\u4E0E\u300C\u5F00\u59CB\u300D\u8282\u70B9\u4E92\u65A5\uFF0C\u4E00\u4E2A\u5DE5\u4F5C\u6D41\u6700\u591A\u4E00\u4E2A\u5B9A\u65F6\u89E6\u53D1\u5668\u3002\u8BA1\u5212\u8FD0\u884C\u4F7F\u7528\u7A7A\u8F93\u5165\uFF0C\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 {{#nodes.<ID>.scheduled_at#}}\u3001triggered_at\u3001trigger_source\u3002","inspector.scheduleNext":"\u4E0B\u6B21\u8FD0\u884C\uFF08\u6309\u5F53\u524D\u914D\u7F6E\u4F30\u7B97\uFF09","inspector.scheduleCompiled":"\u89E3\u6790\u540E\u7684 Cron","inspector.scheduleNextNone":"\u5F53\u524D\u914D\u7F6E\u6CA1\u6709\u53EF\u6267\u884C\u7684\u672A\u6765\u65F6\u95F4","inspector.scheduleInvalid":"\u5F53\u524D\u8BA1\u5212\u65E0\u6548","inspector.scheduleEnabledHint":"\u5173\u95ED\u540E\u4FDD\u7559\u5DF2\u4FDD\u5B58\u7684\u914D\u7F6E\uFF0C\u4F46\u4E0D\u4F1A\u81EA\u52A8\u8FD0\u884C\uFF1B\u91CD\u65B0\u542F\u7528\u5E76\u4FDD\u5B58\u540E\u4ECE\u4E0B\u4E00\u6B21\u8BA1\u5212\u5F00\u59CB\u3002","inspector.integrationEventName":"\u4E8B\u4EF6\u540D\u79F0","inspector.integrationEventNamePlaceholder":"\u4F8B\u5982 order.created","inspector.integrationEventLabel":"\u4E8B\u4EF6\u663E\u793A\u540D\uFF08\u53EF\u9009\uFF09","inspector.integrationProviderName":"\u63D0\u4F9B\u65B9\u540D\u79F0\uFF08\u53EF\u9009\uFF09","inspector.integrationOutputSchema":"\u8F93\u51FA Schema\uFF08JSON\uFF09","inspector.integrationOutputSchemaHint":"\u9876\u5C42\u5FC5\u987B\u4E3A object\u3002properties \u58F0\u660E\u4E8B\u4EF6\u5B57\u6BB5\uFF1B\u7559\u7A7A\u5219\u63A5\u53D7\u4EFB\u610F\u5BF9\u8C61\u5E76\u5C06\u6240\u6709\u952E\u4F5C\u4E3A\u8F93\u51FA\u5B57\u6BB5\u3002","inspector.integrationEventParameters":"\u4E8B\u4EF6\u53C2\u6570\u5E38\u91CF\uFF08JSON \u5BF9\u8C61\uFF0C\u53EF\u9009\uFF09","inspector.integrationEventParametersHint":"\u9759\u6001\u503C\u5148\u5408\u5E76\u8FDB\u4E8B\u4EF6\u5B57\u6BB5\uFF0C\u8BF7\u6C42\u8D1F\u8F7D\u7684\u540C\u540D\u952E\u8986\u76D6\uFF1B\u58F0\u660E\u4E86\u8F93\u51FA Schema \u65F6\u53EA\u6709 Schema \u4E2D\u7684\u53C2\u6570\u4F1A\u66B4\u9732\u4E3A\u5B57\u6BB5\uFF0CSchema \u4E3A\u7A7A\u65F6\u6240\u6709\u952E\u90FD\u4F5C\u4E3A\u5B57\u6BB5\u3002","inspector.integrationFields":"\u8F93\u51FA\u5B57\u6BB5","inspector.integrationNoFields":"\u672A\u58F0\u660E\u5B57\u6BB5\uFF08\u63A5\u53D7\u4EFB\u610F\u5BF9\u8C61\u8D1F\u8F7D\uFF0C\u5168\u90E8\u952E\u4F5C\u4E3A\u8F93\u51FA\uFF09","inspector.integrationEndpoint":"\u672C\u5730\u4E8B\u4EF6\u5165\u53E3","inspector.integrationEndpointHint":"Inspector \u7684\u300C\u6A21\u62DF\u4E8B\u4EF6\u300D\u4F1A\u4EE5 source:'integration' \u8C03\u7528\u540C\u4E00\u5165\u53E3\u5E76\u5199\u5165\u5386\u53F2\uFF1B\u5916\u90E8\u8C03\u7528\u53D7 DSH \u672C\u5730\u8BA4\u8BC1\u8FB9\u754C\u4FDD\u62A4\u3002","inspector.integrationTest":"\u6A21\u62DF\u4E8B\u4EF6","inspector.integrationTesting":"\u6B63\u5728\u89E6\u53D1\u2026","inspector.integrationHint":"\u4FDD\u5B58\u540E\u53EF\u901A\u8FC7\u672C\u5730\u4E8B\u4EF6\u5165\u53E3\u6216\u300C\u6A21\u62DF\u4E8B\u4EF6\u300D\u89E6\u53D1\u3002\u96C6\u6210\u89E6\u53D1\u5668\u4E0E\u300C\u5F00\u59CB\u300D\u8282\u70B9\u4E92\u65A5\uFF1BDify \u63D2\u4EF6\u8BA2\u9605/provider \u56DE\u8C03\u4E0D\u8FC1\u79FB\uFF0C\u4EC5\u4FDD\u7559 provider/\u8BA2\u9605\u5143\u6570\u636E\u7528\u4E8E DSL \u5F80\u8FD4\u3002","inspector.integrationMetadataHint":"\u5DF2\u4FDD\u7559 Dify \u63D2\u4EF6\u8BA2\u9605/provider \u5143\u6570\u636E\uFF08\u4EC5\u7528\u4E8E DSL \u5F80\u8FD4\uFF0C\u4E0D\u4F1A\u5728\u672C\u5730\u8C03\u7528 provider\uFF09\u3002","inspector.webhookHint":"Webhook \u89E6\u53D1\u5668\u6309\u8BF7\u6C42\u65B9\u6CD5\u3001Content-Type\u3001Header\u3001\u67E5\u8BE2\u53C2\u6570\u548C\u8BF7\u6C42\u4F53\u914D\u7F6E\u6821\u9A8C\u540E\u8FD0\u884C\u5DE5\u4F5C\u6D41\uFF1B\u5165\u53E3\u53D7 DSH \u672C\u5730\u8BA4\u8BC1\u8FB9\u754C\u4FDD\u62A4\u3002","inspector.webhookMethod":"\u8BF7\u6C42\u65B9\u6CD5","inspector.webhookContentType":"Content-Type","inspector.webhookStatusCode":"\u54CD\u5E94\u72B6\u6001\u7801","inspector.webhookStatusCodeHint":"\u81EA\u5B9A\u4E49\u54CD\u5E94\u7684 HTTP \u72B6\u6001\u7801\uFF08200\u2013399\uFF09\u3002","inspector.webhookResponseBody":"\u54CD\u5E94\u4F53","inspector.webhookResponseBodyHint":'\u7559\u7A7A\u8FD4\u56DE {"status":"success",...}\uFF1BJSON \u5BF9\u8C61/\u6570\u7EC4\u6587\u672C\u539F\u6837\u8FD4\u56DE\uFF1B\u5176\u4ED6\u6587\u672C\u5305\u88C5\u4E3A {"message":...}\u3002',"inspector.webhookAsyncMode":"\u5F02\u6B65\u54CD\u5E94\uFF08\u7ACB\u5373\u8FD4\u56DE\uFF09","inspector.webhookAsyncHint":"\u9ED8\u8BA4\u5F00\u542F\uFF1A\u5148\u8FD4\u56DE\u81EA\u5B9A\u4E49\u54CD\u5E94\uFF0C\u518D\u5728\u540E\u53F0\u8FD0\u884C\u5DE5\u4F5C\u6D41\uFF1B\u5173\u95ED\u65F6\u7B49\u5F85\u8FD0\u884C\u7ED3\u675F\u518D\u8FD4\u56DE\uFF08\u4FBF\u4E8E\u672C\u5730\u6D4B\u8BD5\uFF09\u3002","inspector.webhookHeaders":"\u8BF7\u6C42\u5934","inspector.webhookHeadersHint":'\u5FC5\u586B\u8BF7\u6C42\u5934\u7F3A\u5931\u4F1A\u8FD4\u56DE 400\u3002\u8F93\u51FA\u5B57\u6BB5\u540D\u4F1A\u628A "-" \u66FF\u6362\u4E3A "_"\uFF08\u4F8B\u5982 X-Token \u2192 X_Token\uFF09\u3002',"inspector.webhookParams":"\u67E5\u8BE2\u53C2\u6570","inspector.webhookParamsHint":"\u67E5\u8BE2\u53C2\u6570\u6309\u5B57\u7B26\u4E32\u4F20\u5165\u5E76\u8F6C\u6362\u4E3A string / number / boolean\u3002","inspector.webhookBody":"\u8BF7\u6C42\u4F53\u53C2\u6570","inspector.webhookBodyHint":"\u7C7B\u578B\u968F Content-Type \u53D8\u5316\uFF1B\u6587\u672C/\u4E8C\u8FDB\u5236\u6587\u4EF6\u53C2\u6570\u4EE5\u542B base64 \u7684 JSON \u5143\u6570\u636E\u4F5C\u4E3A\u8F93\u51FA\u503C\u3002","inspector.webhookName":"\u540D\u79F0","inspector.webhookType":"\u7C7B\u578B","inspector.webhookRequired":"\u5FC5\u586B","inspector.webhookAddHeader":"\u6DFB\u52A0\u8BF7\u6C42\u5934","inspector.webhookAddParam":"\u6DFB\u52A0\u67E5\u8BE2\u53C2\u6570","inspector.webhookAddBody":"\u6DFB\u52A0\u8BF7\u6C42\u4F53\u53C2\u6570","inspector.webhookRemove":"\u79FB\u9664","inspector.webhookOutputFields":"\u8F93\u51FA\u5B57\u6BB5","inspector.webhookOutputHint":"_webhook_raw \u4E3A\u539F\u59CB\u8BF7\u6C42 JSON\uFF1Btrigger_* \u4E3A\u4FDD\u7559\u5B57\u6BB5\u3002","inspector.webhookEndpoint":"\u672C\u5730 Webhook \u5730\u5740","inspector.webhookEndpointHint":"\u8BE5\u8DEF\u5F84\u7531\u5E94\u7528\u4E0E\u8282\u70B9\u751F\u6210\uFF0C\u9700\u5728 DSH \u672C\u5730 Web \u5730\u5740\u540E\u4F7F\u7528\u5E76\u643A\u5E26 DSH \u8BA4\u8BC1\uFF1B\u6CA1\u6709 Dify \u7684\u516C\u7F51 webhook_url\u3002","inspector.webhookRequestPreview":"\u6A21\u62DF\u8BF7\u6C42\u9884\u89C8","inspector.webhookTest":"\u6A21\u62DF\u8BF7\u6C42","inspector.webhookTesting":"\u6B63\u5728\u8BF7\u6C42\u2026","inspector.webhookTestResult":"Webhook \u54CD\u5E94","inspector.webhookNoResult":"\u5C1A\u672A\u53D1\u9001\u8BF7\u6C42\u3002","env.title":"\u6A21\u578B\u53D8\u91CF\uFF08\u73AF\u5883\u53D8\u91CF LLM \u7C7B\u578B\uFF09","env.subtitle":"\u591A\u4E2A LLM \u8282\u70B9\u53EF\u5F15\u7528\u540C\u4E00\u4E2A\u53D8\u91CF\uFF1B\u4FEE\u6539\u53D8\u91CF\u540E\u5F15\u7528\u8282\u70B9\u5171\u4EAB\u65B0\u6A21\u578B\u3002\u5F53\u524D\u4EC5\u652F\u6301 LLM \u7C7B\u578B\u3002","env.empty":"\u8FD8\u6CA1\u6709\u6A21\u578B\u53D8\u91CF","env.new":"+ \u65B0\u5EFA\u6A21\u578B\u53D8\u91CF","env.name":"\u53D8\u91CF\u540D","env.namePlaceholder":"\u4F8B\u5982 SHARED_MODEL","env.nameHint":"\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF1B\u6539\u540D\u4F1A\u81EA\u52A8\u540C\u6B65\u5F15\u7528\u5B83\u7684\u8282\u70B9\u3002","env.model":"\u6A21\u578B\uFF08provider / model\uFF09","env.modelPlaceholder":"\u9009\u62E9 DSH \u6A21\u578B","env.modelMissing":"\u8BF7\u9009\u62E9 provider/model\uFF08\u5F53\u524D\u4E3A\u7A7A\uFF09","env.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","env.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","env.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","env.completionHint":"\u4EFB\u586B\u4E00\u4E2A\u53C2\u6570\u5373\u8986\u76D6\u5F15\u7528\u8282\u70B9\u7684\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\uFF1B\u5168\u90E8\u7559\u7A7A\u5219\u4F7F\u7528\u5404\u8282\u70B9\u81EA\u5DF1\u7684\u53C2\u6570\u3002","env.description":"\u8BF4\u660E\uFF08\u53EF\u9009\uFF09","env.delete":"\u5220\u9664\u53D8\u91CF","env.deleteHint":"\u5220\u9664\u4F1A\u628A\u5F15\u7528\u8BE5\u53D8\u91CF\u7684 LLM \u8282\u70B9\u5207\u56DE\u8282\u70B9\u6A21\u578B\uFF08\u4E0D\u518D\u5F15\u7528\u53D8\u91CF\uFF09\u3002","env.close":"\u5173\u95ED","inspector.knowledgeBase":"\u77E5\u8BC6\u5E93","inspector.knowledgeNone":"\u672A\u9009\u62E9\u77E5\u8BC6\u5E93","inspector.knowledgeBaseHint":"\u9009\u62E9\u672C\u5730\u77E5\u8BC6\u5E93\uFF1B\u9700\u5148\u5728\u300C\u77E5\u8BC6\u5E93\u300D\u9762\u677F\u521B\u5EFA\u5E76\u6DFB\u52A0\u6587\u6863\u3002","inspector.knowledgeManage":"\u7BA1\u7406\u77E5\u8BC6\u5E93","inspector.knowledgeQuery":"\u67E5\u8BE2\u6A21\u677F","inspector.knowledgeQueryHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.knowledgeTopK":"Top K\uFF081\u201310\uFF09","inspector.knowledgeThreshold":"\u5F97\u5206\u9608\u503C\uFF08\u53EF\u9009\uFF09","inspector.knowledgeHint":"\u6309 [n] \u6807\u9898 (chunk, score) \u4E0E\u6B63\u6587\u683C\u5F0F\u5316\u68C0\u7D22\u7ED3\u679C\u4F5C\u4E3A\u8F93\u51FA\u6587\u672C\uFF1B\u65E0\u547D\u4E2D\u65F6\u8F93\u51FA\u4E3A\u7A7A\u3002\u4E5F\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 sources / count \u5B57\u6BB5\u3002"},iN={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.modelVars":"Model variables","toolbar.modelVarsTitle":"Workflow environment variables (LLM)","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.duplicate":"Duplicate","toolbar.duplicateConfirm":"There are unsaved changes; the saved version will be duplicated. Continue?","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.tool":"Tool","palette.iteration":"Iteration","palette.loop":"Loop","palette.loopEnd":"Break loop","palette.humanInput":"Human Input","palette.questionClassifier":"Question Classifier","palette.parameterExtractor":"Parameter Extractor","palette.aggregator":"Variable Aggregator","palette.documentExtractor":"Document Extractor","palette.listOperator":"List Operator","palette.end":"Output","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.questionClassifierDesc":"Classify input into preset categories with an LLM","palette.parameterExtractorDesc":"Extract structured parameters from input","palette.aggregatorDesc":"Pick the first available variable to merge branches","palette.documentExtractorDesc":"Extract text from local text/PDF/Office documents","palette.listOperatorDesc":"Filter, extract, sort or limit arrays","palette.endDesc":"Return workflow results to the caller","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Click or drag a node onto the canvas, then connect handles. Select a node to edit it on the right.","palette.clickHint":"Click to add or drag onto the canvas","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.promptMessages":"Prompt messages","inspector.promptMessagesHint":"Each message supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; system messages usually come first.","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"Switch this message between plain text and Jinja2","inspector.jinja2ModeHint":"Jinja2 templates (Nunjucks dialect) use mapped input variables; when enabled this message is rendered as Jinja2.","inspector.jinja2Placeholder":"e.g. {% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 input variables","inspector.jinja2VarsHint":"Map workflow values to Jinja2 variables; use {{ name }} in the template. Each value must be a single reference (like {{input}} or {{#nodes.<id>.<field>#}}); JSON arrays/objects are parsed automatically. The template only sees these mapped variables (input/nodes/vars are not implicitly available); renaming a variable rewrites its name in templates.","inspector.jinja2VarName":"Variable name","inspector.jinja2VarValue":"Reference","inspector.jinja2VarNamePlaceholder":"e.g. items","inspector.jinja2VarValuePlaceholder":"e.g. {{input}}","inspector.jinja2AddVar":"+ Add input variable","inspector.jinja2RemoveVar":"Remove","inspector.jinja2NoVars":"No input variables mapped yet; the template can only use constants.","inspector.context":"Context","inspector.contextEnabled":"Enable context variable","inspector.contextVariable":"Context variable","inspector.contextPlaceholder":"e.g. {{#nodes.knowledge_1.result#}}","inspector.contextHint":"Choose one upstream variable as context (such as a knowledge-retrieval result/text). {{#context#}} in normal prompt messages is replaced with its value. Jinja2 messages are not substituted automatically; map it explicitly as an input variable.","inspector.contextInsert":"Insert {{#context#}} into the last plain user message","inspector.contextNotUsed":"Context is enabled, but no plain prompt message contains {{#context#}}; it will not enter the prompt, although citations are still emitted.","inspector.contextPlaceholderDisabled":"The prompt contains {{#context#}}, but context is disabled; it will render as empty text.","inspector.contextMissingVariable":"Context is enabled but no variable is selected; it will render as empty context.","inspector.contextCitationsHint":"When context references a knowledge-retrieval node, its sources become the LLM citations field and are shown in the run result.","inspector.vision":"Vision (image input)","inspector.visionEnabled":"Enable image input (vision)","inspector.visionPaths":"Local image paths (one per line)","inspector.visionPlaceholder":"e.g. C:\\images\\chart.png","inspector.visionHint":"Local images are read at run time and sent as DSH image content; PNG/JPEG/WebP/GIF, up to 8 images. Dify file variables are not migrated; this uses local paths. Text-only models receive DSH text placeholders.","inspector.visionEmpty":"Vision is enabled, but no image paths are configured; this run sends no images.","inspector.visionDetail":"Image detail","inspector.visionDetailHigh":"High","inspector.visionDetailLow":"Low","inspector.visionDetailHint":"Dify-compatible field; DSH currently sizes request images through its attachment service, so this does not change runtime behavior.","inspector.messageRole":"Message role","inspector.roleSystem":"System","inspector.roleUser":"User","inspector.roleAssistant":"Assistant","inspector.addMessage":"+ Add message","inspector.addSystem":"+ System","inspector.addUser":"+ User","inspector.addAssistant":"+ Assistant","inspector.moveMessageUp":"Move up","inspector.moveMessageDown":"Move down","inspector.removeMessage":"Remove","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The Output node writes configured variables into result.outputs; without variables it passes through the upstream text.","inspector.outputs":"Output variables","inspector.outputsHint":"Configured variables are exposed in result.outputs; names must be unique across the workflow. Leave empty to keep the legacy pass-through behavior.","inspector.outputVariableName":"Variable name","inspector.outputVariableValue":"Source","inspector.outputVariableType":"Type","inspector.outputAddVariable":"+ Add output variable","inspector.outputRemoveVariable":"Remove","inspector.outputMoveUp":"Move up","inspector.outputMoveDown":"Move down","inspector.outputEmpty":"No output variables configured; the upstream text is passed through.","inspector.classifierHint":"Runs the model and follows exactly one selected class branch. Downstream input is class_name; available variables: class_name, class_label, class_id, usage. Connect an outgoing edge for every class; a missing edge fails the run when that class is selected.","inspector.classifierQuery":"Input variable","inspector.classifierQueryHint":"Supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; defaults to {{input}}.","inspector.classifierInstruction":"Classification instruction (optional)","inspector.classifierInstructionHint":"Additional rules for the model; variable references are supported and included with the class list.","inspector.classifierClasses":"Classes","inspector.classifierClassesHint":"Category descriptions are shown to the model and returned as class_name. Branch labels appear in the editor/handles and are returned as class_label. Each class id is an outgoing handle; deleting a class removes its edges.","inspector.classifierClassLabel":"Branch label","inspector.classifierClassLabelPlaceholder":"e.g. Math","inspector.classifierClassName":"Category description","inspector.classifierClassNamePlaceholder":"Describe the inputs that belong here, e.g. math or logic questions","inspector.classifierAddClass":"+ Add class","inspector.classifierRemoveClass":"Remove","inspector.classifierMoveUp":"Move up","inspector.classifierMoveDown":"Move down","inspector.classifierDefaultLabel":"Class","inspector.classifierModelHint":"Leave empty to use the DSH default model; model, temperature, max tokens and reasoning effort can be overridden.","inspector.extractorHint":"Uses a model to extract parameters from the input. Each parameter becomes an output field; downstream input is the JSON of all parameters. Available variables: each parameter name, __is_success, __reason, __usage; __is_success is 1 on success.","inspector.extractorQuery":"Input variable","inspector.extractorQueryHint":"Supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; defaults to {{input}}.","inspector.extractorInstruction":"Instruction (optional)","inspector.extractorInstructionHint":"Additional extraction rules; variable references are supported.","inspector.extractorParameters":"Parameters to extract","inspector.extractorParametersHint":"Names start with a letter or underscore and are at most 30 characters. Descriptions are sent to the model in the schema; Required is used for prompting and result validation.","inspector.extractorAddParameter":"+ Add parameter","inspector.extractorRemoveParameter":"Remove","inspector.extractorMoveUp":"Move up","inspector.extractorMoveDown":"Move down","inspector.extractorParameterName":"Name","inspector.extractorParameterType":"Type","inspector.extractorParameterDescription":"Description","inspector.extractorParameterRequired":"Required","inspector.extractorParameterOptions":"Enum options (comma separated, optional)","inspector.extractorParameterOptionsHint":"String parameters only; used as an enum constraint for the model and result validation, exported as the select type.","inspector.extractorParameterDescriptionPlaceholder":"Describe the parameter, e.g. user name","inspector.extractorParameterDefaultDescription":"Describe the parameter to extract","inspector.extractorEmpty":"No parameters configured; add at least one before saving or running.","inspector.extractorModelHint":"Leave empty to use the DSH default model; model, temperature, max tokens and reasoning effort can be overridden.","inspector.aggregatorHint":"Selects the first executed variable in list order; references to unexecuted branches are skipped. Without grouping the output is output; with grouping enabled the outputs are <group>.output and the primary output is the first matched group. If no candidate is available, the node succeeds with an empty output and no output field.","inspector.aggregatorOutputType":"Output type (hint)","inspector.aggregatorOutputTypeHint":"Used for DSL and editor hints; the selected value is preserved at run time.","inspector.aggregatorVariables":"Variables (in priority order)","inspector.aggregatorVariablesHint":"Each entry must be a single reference; the first resolvable reference is selected. Available variables are listed below.","inspector.aggregatorVariablePlaceholder":"e.g. {{#nodes.tpl_a.text#}}","inspector.aggregatorAddVariable":"+ Add variable","inspector.aggregatorRemoveVariable":"Remove","inspector.aggregatorMoveUp":"Move up","inspector.aggregatorMoveDown":"Move down","inspector.aggregatorEmpty":"No variables configured; add at least one before saving or running.","inspector.aggregatorGroupEnabled":"Enable grouping","inspector.aggregatorGroupEnabledHint":"When enabled, multiple groups can be aggregated; each group picks its first available input. Downstream references use {{#nodes.<id>.<group>.output#}}.","inspector.aggregatorGroups":"Groups","inspector.aggregatorAddGroup":"+ Add group","inspector.aggregatorGroupName":"Group name","inspector.aggregatorGroupRemove":"Remove group","inspector.aggregatorGroupHint":"Group names start with a letter or underscore, are unique and at most 30 characters; renaming a group does not update downstream references.","inspector.documentHint":"Reads local files and extracts text. The input may resolve to one path or a JSON array of paths. PDF/DOCX/XLSX/PPTX use the DSH-bundled Python helper; text-like formats are handled in Node. Each file is capped at 20 MB; an empty input succeeds with empty text.","inspector.documentSource":"Input (local path or JSON array)","inspector.documentSourceHint":'Supports templates such as {{input}} or {{#nodes.start.input#}}. The value may be one local path or a JSON string array (for example ["C:/docs/a.pdf","C:/docs/b.docx"]). Relative paths resolve from the Host process working directory.',"inspector.documentFormatsHint":"Supports txt/md/html/xml/log/ini/toml/code text, json, yaml/yml and csv/tsv; plus pdf (pypdf), docx (python-docx), xlsx (openpyxl) and pptx (python-pptx). doc/xls/ppt, images and audio/video are not supported.","inspector.listHint":"The input must resolve to JSON array text. Operations run in the order filter \u2192 extract Nth \u2192 sort \u2192 take first N; an empty array skips all operations. The item type controls strict validation and which operators are available.","inspector.listSource":"Input (JSON array)","inspector.listSourceHint":"Supports templates such as {{input}} or {{#nodes.<id>.result#}}; the resolved value must be JSON array text.","inspector.listItemType":"Item type","inspector.listItemTypeHint":"Elements are strictly validated against this type at run time; mismatches return LIST_SOURCE_TYPE_MISMATCH.","inspector.listFilter":"Filter conditions","inspector.listFilterEnabled":"Enable filter","inspector.listFilterAdd":"+ Add condition","inspector.listFilterRemove":"Remove","inspector.listFilterKey":"File field","inspector.listFilterOperator":"Operator","inspector.listFilterValue":"Value","inspector.listFilterEmpty":"With filtering enabled and no conditions, the result is empty (same as the reference implementation).","inspector.listConditionValuePlaceholder":"Value (variables supported)","inspector.listFileListPlaceholder":'List value, e.g. ["image"] or image,document',"inspector.listExtract":"Extract item","inspector.listExtractEnabled":"Enable extract Nth","inspector.listExtractSerial":"Index (1-based, variables supported)","inspector.listExtractHint":"Runs after filtering and before sorting/limiting; out-of-range or invalid indexes return LIST_INVALID_INDEX.","inspector.listOrder":"Sort","inspector.listOrderEnabled":"Enable sort","inspector.listOrderDirection":"Direction","inspector.listOrderAsc":"Ascending","inspector.listOrderDesc":"Descending","inspector.listOrderKey":"File field","inspector.listOrderHint":"Strings sort by Unicode code point; numbers and booleans by value; file arrays by the selected field.","inspector.listLimit":"Take first N","inspector.listLimitEnabled":"Enable top N","inspector.listLimitSize":"Count","inspector.listLimitHint":"0 returns an empty array; a negative value disables the limit.","inspector.listOutputHint":"Outputs: result (JSON array text, same as primary output), first_record, last_record, count. For an empty array first_record/last_record are empty strings.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","inspector.runSingle":"Run node only","inspector.runSingleHint":"Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.historySchedule":"schedule","run.historyWebhook":"webhook","run.historyIntegration":"integration","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.singleOutput":"Node only","run.singleHint":"Executed only this node (no upstream/downstream; no run-history entry)","single.title":"Run node only","single.desc":"Only the selected node runs; upstream and downstream nodes are skipped.","single.input":"Input (passed as this node's input)","single.note":"Upstream outputs and variables are empty; templates referencing them may fail.","single.run":"Run","single.cancel":"Cancel","run.stop":"Stop run","run.cancelled":"Run cancelled","run.awaitingHuman":"Waiting for human input","run.humanTitle":"Pending human input","run.humanHint":"Fill in the form and choose an action to continue; resume uses the workflow snapshot captured at pause time.","run.humanExpires":"Valid until","run.humanCancel":"Abandon waiting","run.humanCancelled":"Waiting abandoned; this run was not recorded in history","run.humanNoActions":"This node has no action buttons; the form cannot be submitted.","run.humanNoFields":"This form has no fields; choose an action.","run.humanSelectPlaceholder":"Choose\u2026","run.humanFilePlaceholder":"Local file path, e.g. C:\\docs\\a.pdf","run.humanFileListPlaceholder":'JSON array, e.g. ["C:\\\\docs\\\\a.pdf"]',"run.humanFieldInvalid":"Check the form values before submitting","run.humanPending":"Pending human input","run.nodeWaiting":"Waiting for input","run.humanSnapshot":"Paused snapshot","run.integrationFired":"Integration event fired","run.webhookFired":"Webhook request processed","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","kb.pickFile":"Read text file","kb.pickFileHint":"Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)","kb.fileEmpty":"The file is empty.","kb.fileTooLarge":"The file exceeds the 300,000 character limit.","kb.fileReadFailed":"Failed to read the file.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.reasoning":"Reasoning","run.citations":"Citations","run.classBranch":"Class","run.extractFailed":"Extraction validation failed","run.outputs":"Output variables","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.nodeError":"error","run.retrying":"retrying","run.retries":"retries","run.fallbackDefault":"default value","run.fallbackFailBranch":"fail branch","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.resumingHuman":"Resuming human input\u2026","status.integrationTesting":"Triggering integration event\u2026","status.webhookTesting":"Sending webhook request\u2026","status.runningTo":"Running to","status.runningSingle":"Running node only","status.done":"Run finished","status.ranTo":"Stopped at","status.ranSingle":"Ran node only","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.trigger":"Triggers","palette.triggerSchedule":"Schedule Trigger","palette.triggerScheduleDesc":"Run the workflow automatically on a cron or visual schedule","palette.triggerIntegration":"Integration Trigger","palette.triggerIntegrationDesc":"Receive local events and inject them using an output schema","palette.triggerWebhook":"Webhook Trigger","palette.triggerWebhookDesc":"Receive HTTP requests through a local webhook endpoint","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","run.iterationItem":"Iteration","run.loopItem":"Loop","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","palette.toolDesc":"Complete a tool task through a DSH agent tool loop","palette.iterationDesc":"Run ordered steps for each array item","palette.loopDesc":"Repeat ordered steps up to a limit with loop variables and break conditions","palette.humanInputDesc":"Pause the workflow and wait for a form submission and action choice","palette.section.knowledge":"Knowledge","palette.knowledge":"Knowledge retrieval","palette.knowledgeDesc":"Retrieve relevant chunks from a local knowledge base","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.modelVariableMode":"Use a workflow model variable (shared)","inspector.modelVariable":"Model variable","inspector.modelVariableMissingOption":"missing variable","inspector.modelVariableMissingHint":"The referenced model variable does not exist; create it in the Model variables panel or choose another one.","inspector.modelVariableBound":"Effective model:","inspector.modelVariableParamsOverride":"parameters from variable","inspector.modelVariableParamsOverrideHint":"This model variable sets completion parameters; node temperature, max tokens and reasoning effort are ignored.","inspector.modelVariableHint":"Model variables are shared by LLM nodes; changing one updates every node that references it. If the variable has no completion parameters, node temperature, max tokens and reasoning effort remain the fallback.","inspector.manageModelVariables":"Manage model variables","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.maxTokens":"Max output tokens (optional)","inspector.separateReasoning":"Separate <think> reasoning tags","inspector.separateReasoningHint":"When enabled, <think>\u2026</think> content moves from text into reasoning_content; native DSH reasoning is always streamed separately.","inspector.llmParamsHint":"The DSH LLM service currently accepts temperature, max_tokens and reasoning_effort; top_p, frequency penalty, presence penalty and stop are not available yet.","inspector.structuredOutput":"Enable structured output","inspector.structuredOutputHint":"DSH has no native response_format: when enabled, the JSON Schema is added to the prompt and the model output is parsed and validated. A non-conforming answer fails the node.","inspector.schemaFields":"Fields","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI generate","inspector.schemaAiHint":"Describe the fields, types and required fields in natural language. The current LLM node model (or the DSH default) generates a JSON Schema; the result replaces the current Schema.","inspector.schemaAiPlaceholder":"e.g. Extract the review sentiment (positive/negative/neutral), a confidence score 0\u20131, and a short summary.","inspector.schemaAiDescription":"Schema description","inspector.schemaAiGenerate":"Generate JSON Schema","inspector.schemaAiGenerating":"Generating\u2026","inspector.schemaAiDescriptionRequired":"Describe the fields you want first.","inspector.schemaAiResultHint":"After generation the editor switches to the JSON Schema tab; you can keep editing there or switch back to Fields for top-level changes.","inspector.schemaAddField":"+ Add field","inspector.schemaRemoveField":"Remove","inspector.schemaFieldName":"Field name","inspector.schemaFieldType":"Type","inspector.schemaFieldDescription":"Description (optional)","inspector.schemaFieldRequired":"Required","inspector.schemaFieldEnumValues":"Enum values (comma-separated)","inspector.schemaEmpty":"Schema is empty","inspector.schemaInvalidPrefix":"Invalid schema: ","inspector.schemaMustObject":"Schema must be a JSON object","inspector.schemaFieldsUnsupported":"This schema cannot be shown in the field editor (root must be object with object properties); edit it in JSON Schema.","inspector.structuredOutputResultHint":"On success the validated JSON is output as text and structured_output; top-level fields are available as {{#nodes.<id>.structured_output.<field>#}}.","inspector.errorHandling":"Error handling","inspector.errorHandlingHint":'After retries are exhausted, continue with the configured strategy; a fail branch needs an edge from the "error" outlet below the node.',"inspector.retryOnFailure":"Retry on failure","inspector.retryMax":"Max retries (1\u201310)","inspector.retryInterval":"Retry interval (ms, 100\u20135000)","inspector.retryBackoff":"Exponential backoff","inspector.retryBackoffHint":"When enabled, the wait grows by the backoff multiplier and is capped by the max interval; otherwise a fixed interval is used.","inspector.retryMultiplier":"Backoff multiplier (1\u201310)","inspector.retryMaxInterval":"Max backoff interval (ms)","inspector.retryHint":"Only transient failures such as networks, model services, timeouts and 5xx responses are retried; cancellations and deterministic configuration errors are not.","inspector.errorStrategy":"Fallback strategy","inspector.errorStrategyNone":"Stop the run (default)","inspector.errorStrategyDefault":"Continue with default values","inspector.errorStrategyFailBranch":"Take the fail branch","inspector.defaultValues":"Default outputs on failure","inspector.defaultValuesHint":'Only used with "Continue with default values"; text becomes the next node input, other fields are referenced as {{#nodes.<id>.<field>#}}.',"inspector.defaultValueAdd":"+ Add default output","inspector.defaultValueRemove":"Remove","inspector.defaultValueKey":"Output field","inspector.defaultValueType":"Type","inspector.defaultValueValue":"Default value","inspector.defaultValueKeyPlaceholder":"Field name","inspector.failBranchHint":'Connect the "error" outlet below the node to an error handler. On failure the node exposes error_message and error_type, then continues along the fail branch.',"inspector.defaultValueErrorsHint":"On failure error_message and error_type are always added; default value types are preserved in Dify DSL.","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.","inspector.toolBridgeHint":"DSH exposes no plugin API that executes a tool by name. The Tool node completes a task through a DSH agent tool loop: calls still pass through permissions, approval and the sandbox. Dify tool marketplaces, provider/tool_name selections and parameter schemas cannot be migrated.","inspector.toolHints":"Tool hints (optional)","inspector.toolHintsHint":"Tool names the agent should try first (comma or newline separated). This is task guidance only, not an enforced limit; the selected preset decides which tools are available.","inspector.toolCatalog":"Tools visible to the host scope (read-only)","inspector.toolCatalogHint":"Lists entries returned by ctx.tools.getAll() in the plugin scope; preset-injected built-in tools may be absent. Actual availability follows the selected preset. Clicking adds a hint only; it grants nothing and does not restrict the agent.","inspector.toolCatalogEmpty":"No host tool catalog was read; the agent can still use the tools provided by its preset.","inspector.toolModelNote":"Tool nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.toolHint":"Creates a real DSH agent session and lets the agent decide whether and how to call tools. Tool calls that need approval stay paused until approved in that session or the timeout expires. Dify provider/tool parameter bindings have no DSH equivalent.","inspector.toolOutputHint":"Outputs: text (primary), sessionId, provider, model, steps, toolCalls, turnEndReason, plus inputTokens/outputTokens/totalTokens when available.","inspector.iterationInput":"Iteration input (JSON array)","inspector.iterationInputHint":"Template supporting variables (default {{input}}). It must resolve to a JSON array; empty input means an empty array, up to 1000 items.","inspector.iterationParallel":"Run in parallel","inspector.iterationParallelHint":"Executes multiple items concurrently up to the limit; outputs stay in input order.","inspector.iterationParallelNums":"Maximum parallelism (1\u2013100)","inspector.iterationErrorMode":"Item failure handling","inspector.iterationErrorModeHint":"Applies only to a single item failure; cancellation always stops the run. Continue modes store null for the failed item; remove mode omits its output.","inspector.iterationErrorTerminated":"Stop the iteration (terminated)","inspector.iterationErrorContinue":"Continue with null for the failed item (continue-on-error)","inspector.iterationErrorRemove":"Continue and omit the failed output (remove-abnormal-output)","inspector.iterationFlatten":"Flatten array outputs","inspector.iterationFlattenHint":"When every item output is a JSON array, flatten all elements into one array; otherwise keep per-item strings or null.","inspector.iterationBody":"Body (ordered steps)","inspector.iterationBodyHint":"Steps run in order and each step output becomes the next input. Only linear regular nodes are supported; branches, question classifiers, nested iterations and explicit body edges are not supported yet.","inspector.iterationAddStep":"Add step\u2026","inspector.iterationNoBody":"No body steps yet; add at least one step.","inspector.iterationEditStep":"Edit","inspector.iterationMoveUp":"Up","inspector.iterationMoveDown":"Down","inspector.iterationRemoveStep":"Remove","inspector.iterationOutput":"Output","inspector.iterationOutputHint":"Each round reads the selected field from the selected child; the iteration output is a JSON array and step fields include output, iteration_length, failed and succeeded, plus inputTokens/outputTokens/totalTokens when model usage is present.","inspector.iterationOutputNode":"Output node","inspector.iterationOutputField":"Output field","inspector.iterationOutputFieldHint":"Defaults to text; other child field names (such as structured_output) are allowed.","inspector.iterationItemHint":"Child variables: {{#nodes.<iteration-id>.item#}} current item and {{#nodes.<iteration-id>.index#}} 0-based index; the first step also receives the item as {{input}}.","inspector.iterationBack":"Back to iteration","inspector.iterationChildHint":"Editing an iteration child step; it is saved with its iteration node and can reference the current item/index.","inspector.loopBack":"Back to loop","inspector.loopChildHint":"Editing a loop child step; it is saved with its loop node and can reference the current loop variables and loop_round.","inspector.loopCount":"Maximum loop count (1\u2013100)","inspector.loopCountHint":"Maximum rounds to run. Reaching the limit ends with loop_completed; a break condition or a Break loop step can stop it earlier.","inspector.loopVariables":"Loop variables","inspector.loopVariablesHint":"Names must be unique identifiers (letters, digits, underscore). Constants are validated by type (number/boolean/object/array use JSON text); variable mode requires a single reference such as {{input}} or {{#nodes.<id>.<field>#}}.","inspector.loopVariableName":"Name","inspector.loopVariableType":"Type","inspector.loopVariableMode":"Mode","inspector.loopVariableValue":"Initial value","inspector.loopVariableValueConstant":"Constant","inspector.loopVariableValueVariable":"Variable reference","inspector.loopVariableValueHint":"Constant: number/boolean or JSON; variable reference: e.g. {{input}} or {{#nodes.start_1.text#}}","inspector.loopVariableAdd":"+ Add loop variable","inspector.loopVariableRemove":"Remove variable","inspector.loopVariableUpdateHint":"Inside the loop, a variable-assigner that targets the same variable name updates the loop variable; later steps in the same round see it immediately and the next round continues with it.","inspector.loopBreak":"Loop termination conditions","inspector.loopBreakHint":"Checked after each round; matching the logic stops the loop. Loop variables, child outputs and outer references are available. No pre-round check is performed.","inspector.loopBreakAdd":"+ Add termination condition","inspector.loopBody":"Loop body (ordered steps)","inspector.loopBodyHint":"Steps run in order each round. A Break loop step exits the loop when reached; later steps are skipped. Only linear regular nodes (including loop-end) are supported; branches, nested containers and explicit body edges are not.","inspector.loopNoBody":"No body steps yet; add at least one step.","inspector.loopEndHint":"A Break loop step ends the current round and exits the loop when reached. It is only valid inside a loop and produces no new output; later steps do not run.","inspector.loopOutputHint":"The loop output is a JSON object of final loop variables plus loop_round (1-based). Step fields include each variable, loop_round, loop_count, completed_reason and output, plus token fields when available.","inspector.loopItemHint":"Child variables: {{#nodes.LOOPID.<name>#}} reads a loop variable; {{#nodes.LOOPID.loop_round#}} is the current 1-based round and {{#nodes.LOOPID.loop_index#}} the 0-based round.","inspector.humanFormContent":"Form content","inspector.humanFormContentHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}} and {{#$output.<field>#}} slots; submitted values replace the output slots and become the primary node output.","inspector.humanFields":"Form fields","inspector.humanFieldsHint":"Every field is required. Names must be identifiers (max 30 chars). File fields take a local path; file-list fields take a JSON array of paths.","inspector.humanFieldName":"Name","inspector.humanFieldType":"Type","inspector.humanFieldTypeParagraph":"Paragraph","inspector.humanFieldTypeSelect":"Select","inspector.humanFieldTypeFile":"File path","inspector.humanFieldTypeFileList":"File path list","inspector.humanFieldDefaultSource":"Default source","inspector.humanFieldDefaultConstant":"Constant","inspector.humanFieldDefaultVariable":"Variable reference","inspector.humanFieldDefaultValue":"Default value","inspector.humanFieldDefaultRef":"Default reference","inspector.humanFieldOptions":"Options (one per line)","inspector.humanAddField":"+ Add field","inspector.humanRemoveField":"Remove field","inspector.humanActions":"Action buttons","inspector.humanActionsHint":"At least one action. The action id is the outgoing edge handle; the title appears on the button and step. Up to 10 actions.","inspector.humanActionId":"Action id","inspector.humanActionTitle":"Button title","inspector.humanDefaultActionTitle":"Action","inspector.humanActionStyle":"Style","inspector.humanActionStyleDefault":"Default","inspector.humanActionStylePrimary":"Primary","inspector.humanActionStyleAccent":"Accent","inspector.humanActionStyleGhost":"Ghost","inspector.humanAddAction":"+ Add action","inspector.humanRemoveAction":"Remove action","inspector.humanTimeout":"Wait timeout (1\u2013720)","inspector.humanTimeoutUnit":"Unit","inspector.humanTimeoutUnitHour":"Hours","inspector.humanTimeoutUnitDay":"Days","inspector.humanTimeoutHint":"After expiry the pause becomes invalid and the workflow must run again; expiry does not automatically continue along a branch.","inspector.humanInputHint":"The run pauses here and shows a local form; after submission it continues along the selected action edge. Resume uses the workflow snapshot taken when the node paused. File fields store local path text only; files are not uploaded or copied.","inspector.scheduleEnabled":"Enable schedule trigger","inspector.scheduleMode":"Schedule mode","inspector.scheduleModeVisual":"Visual","inspector.scheduleModeCron":"Cron expression","inspector.scheduleFrequency":"Frequency","inspector.scheduleFrequencyHourly":"Hourly","inspector.scheduleFrequencyDaily":"Daily","inspector.scheduleFrequencyWeekly":"Weekly","inspector.scheduleFrequencyMonthly":"Monthly","inspector.scheduleOnMinute":"Minute of hour (0\u201359)","inspector.scheduleTime":"Run time (12-hour clock)","inspector.scheduleTimePlaceholder":"e.g. 12:00 AM or 2:30 PM","inspector.scheduleWeekdays":"Weekdays","inspector.scheduleWeekdaySun":"Sun","inspector.scheduleWeekdayMon":"Mon","inspector.scheduleWeekdayTue":"Tue","inspector.scheduleWeekdayWed":"Wed","inspector.scheduleWeekdayThu":"Thu","inspector.scheduleWeekdayFri":"Fri","inspector.scheduleWeekdaySat":"Sat","inspector.scheduleMonthlyDays":"Days of month (comma separated, 1\u201331 or last)","inspector.scheduleMonthlyDaysPlaceholder":"e.g. 1,15,last","inspector.scheduleCron":"Cron expression (5 fields or @ macro)","inspector.scheduleCronPlaceholder":"e.g. 0 9 * * 1-5 or @daily","inspector.scheduleCronHint":"Supports standard 5-field Cron (minute hour day month weekday) and @hourly/@daily/@weekly/@monthly/@yearly macros; 6-field second-level expressions are not supported.","inspector.scheduleTimezone":"Timezone (IANA)","inspector.scheduleTimezonePlaceholder":"UTC; e.g. Asia/Shanghai","inspector.scheduleTimezoneHint":"Parsed as an IANA timezone name and converted to UTC; invalid timezones cannot be saved.","inspector.scheduleHint":"Once saved, the background scheduler runs the workflow on this plan. A trigger cannot coexist with a Start node, and one workflow allows at most one schedule trigger. Scheduled runs use empty input; downstream nodes can reference {{#nodes.<ID>.scheduled_at#}}, triggered_at and trigger_source.","inspector.scheduleNext":"Next run (estimated from current config)","inspector.scheduleCompiled":"Resolved cron","inspector.scheduleNextNone":"The current configuration has no executable future time","inspector.scheduleInvalid":"The current schedule is invalid","inspector.scheduleEnabledHint":"When off, the saved configuration is kept but does not run; re-enable and save to resume from the next scheduled time.","inspector.integrationEventName":"Event name","inspector.integrationEventNamePlaceholder":"e.g. order.created","inspector.integrationEventLabel":"Event display name (optional)","inspector.integrationProviderName":"Provider name (optional)","inspector.integrationOutputSchema":"Output schema (JSON)","inspector.integrationOutputSchemaHint":"The top-level must be object. Properties declare event fields; leave empty to accept any object and expose every key as an output field.","inspector.integrationEventParameters":"Event parameter constants (JSON object, optional)","inspector.integrationEventParametersHint":"Static values are merged into event fields first and overridden by matching payload keys; with an output schema only schema parameters become fields, without one every key becomes a field.","inspector.integrationFields":"Output fields","inspector.integrationNoFields":"No declared fields (any object payload; every key becomes an output)","inspector.integrationEndpoint":"Local event endpoint","inspector.integrationEndpointHint":"The Inspector Test event action calls this same endpoint with source:'integration' and records history; external calls sit behind the DSH local authentication boundary.","inspector.integrationTest":"Test event","inspector.integrationTesting":"Triggering\u2026","inspector.integrationHint":"After saving, trigger through the local event endpoint or Test event. An integration trigger cannot coexist with Start; Dify plugin subscriptions/provider callbacks are not migrated, only provider/subscription metadata is preserved for DSL roundtrip.","inspector.integrationMetadataHint":"Dify plugin subscription/provider metadata is preserved for DSL roundtrip only; no provider is invoked locally.","inspector.webhookHint":"The Webhook trigger validates method, Content-Type, headers, query and body parameters before running the workflow. The endpoint is protected by the DSH local auth boundary.","inspector.webhookMethod":"Request method","inspector.webhookContentType":"Content-Type","inspector.webhookStatusCode":"Response status code","inspector.webhookStatusCodeHint":"HTTP status for the custom response (200\u2013399).","inspector.webhookResponseBody":"Response body","inspector.webhookResponseBodyHint":'Empty returns {"status":"success",...}; JSON object/array text is returned as-is; other text is wrapped as {"message":...}.',"inspector.webhookAsyncMode":"Async response (return immediately)","inspector.webhookAsyncHint":"On by default: respond first and run the workflow in the background. Turn off to wait for completion before responding (useful for local testing).","inspector.webhookHeaders":"Request headers","inspector.webhookHeadersHint":'Missing required headers return 400. Output names replace "-" with "_" (for example X-Token \u2192 X_Token).',"inspector.webhookParams":"Query parameters","inspector.webhookParamsHint":"Query values are strings converted to string / number / boolean.","inspector.webhookBody":"Request body parameters","inspector.webhookBodyHint":"Types follow Content-Type; text/binary file parameters become JSON metadata with base64 as their output value.","inspector.webhookName":"Name","inspector.webhookType":"Type","inspector.webhookRequired":"Required","inspector.webhookAddHeader":"Add header","inspector.webhookAddParam":"Add query parameter","inspector.webhookAddBody":"Add body parameter","inspector.webhookRemove":"Remove","inspector.webhookOutputFields":"Output fields","inspector.webhookOutputHint":"_webhook_raw is the raw request JSON; trigger_* are reserved fields.","inspector.webhookEndpoint":"Local webhook URL","inspector.webhookEndpointHint":"This path is generated from the app and node; use it under the DSH local web URL with DSH authentication. Dify public webhook_url is not migrated.","inspector.webhookRequestPreview":"Sample request preview","inspector.webhookTest":"Send sample request","inspector.webhookTesting":"Sending\u2026","inspector.webhookTestResult":"Webhook response","inspector.webhookNoResult":"No request sent yet.","env.title":"Model variables (LLM environment variables)","env.subtitle":"Several LLM nodes can reference the same variable; editing it updates all referencing nodes. Only the LLM type is supported for now.","env.empty":"No model variables yet","env.new":"+ New model variable","env.name":"Variable name","env.namePlaceholder":"e.g. SHARED_MODEL","env.nameHint":"Start with a letter or underscore; use letters, digits and underscores only. Renaming updates referencing nodes automatically.","env.model":"Model (provider / model)","env.modelPlaceholder":"Choose a DSH model","env.modelMissing":"Choose a provider/model (currently empty)","env.temperature":"Temperature (optional, 0\u20132)","env.maxTokens":"Max output tokens (optional)","env.reasoningEffort":"Reasoning effort (optional)","env.completionHint":"Setting any parameter overrides the referencing nodes\u2019 temperature/max tokens/reasoning effort; leave all empty to use each node\u2019s own parameters.","env.description":"Description (optional)","env.delete":"Delete variable","env.deleteHint":"Deleting switches referencing LLM nodes back to node-level model selection.","env.close":"Close","inspector.knowledgeBase":"Knowledge base","inspector.knowledgeNone":"No knowledge base selected","inspector.knowledgeBaseHint":"Select a local knowledge base; create one and add documents in the Knowledge panel first.","inspector.knowledgeManage":"Manage knowledge bases","inspector.knowledgeQuery":"Query template","inspector.knowledgeQueryHint":"Supports variables; defaults to {{input}}.","inspector.knowledgeTopK":"Top K (1\u201310)","inspector.knowledgeThreshold":"Score threshold (optional)","inspector.knowledgeHint":'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.'},zh={llm:"palette.llm","template-transform":"palette.template","variable-assigner":"palette.assigner",code:"palette.code",http:"palette.http",agent:"palette.agent",tool:"palette.tool","parameter-extractor":"palette.parameterExtractor","variable-aggregator":"palette.aggregator","document-extractor":"palette.documentExtractor","list-operator":"palette.listOperator","knowledge-retrieval":"palette.knowledge"},sN={terminated:"inspector.iterationErrorTerminated","continue-on-error":"inspector.iterationErrorContinue","remove-abnormal-output":"inspector.iterationErrorRemove"},aN={...zh,"loop-end":"palette.loopEnd"},Ze=class extends Error{constructor(t,o){super(t);Ka(this,"code");this.name="StudioApiError",this.code=o}};function Oa(e){let n=`/workflow-canvas/${e}`;if(typeof document>"u")return n;try{let t=new URL(document.baseURI);return t.protocol!=="http:"&&t.protocol!=="https:"?n:(t.pathname.endsWith("/")||(t.pathname+="/"),t.search="",t.hash="",new URL(`workflow-canvas/${e}`,t).pathname)}catch{return n}}async function ze(e,n={},t=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),t);try{let i;try{i=await fetch(Oa(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:o.signal,credentials:"same-origin"})}catch(u){throw o.signal.aborted?new Ze("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Ze(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${u instanceof Error?u.message:String(u)}`,"CONNECTION")}let a;try{a=await i.json()}catch{throw new Ze(`HTTP ${i.status}`,"PARSE")}let l=a!==null&&typeof a=="object"?a:{};if(!i.ok||l.ok===!1){let u=l.error!==null&&typeof l.error=="object"?l.error:{},d=typeof u.message=="string"?u.message:`HTTP ${i.status}`,f=typeof u.code=="string"?u.code:void 0;throw new Ze(d,f)}if(!("value"in l))throw new Ze("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return l.value}finally{clearTimeout(r)}}function di(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function $h(e){let n=atob(e),t=new Uint8Array(new ArrayBuffer(n.length));for(let o=0;o<n.length;o+=1)t[o]=n.charCodeAt(o);return t}async function lN(e,n,t){let o=t.webhookMethod??"POST",r=t.webhookContentType??"application/json",i=Zc(t),a=Oa(`webhook/${encodeURIComponent(e)}/${encodeURIComponent(n)}`),l=new URLSearchParams;for(let[w,h]of Object.entries(i.query))l.append(w,String(h));let u=l.toString()===""?a:`${a}?${l.toString()}`,d=new Headers;for(let[w,h]of Object.entries(i.headers))["content-type","content-length","host","connection"].includes(w.toLowerCase())||d.set(w,h);let f=o!=="GET"&&o!=="HEAD",m;if(f)if(r==="multipart/form-data"){let w=new FormData;if(di(i.body))for(let[h,b]of Object.entries(i.body))if(((t.webhookBody??[]).find(v=>v.name===h)?.type==="file"||di(b)&&typeof b.filename=="string"&&typeof b.base64=="string")&&di(b)){let v=$h(typeof b.base64=="string"?b.base64:"");w.append(h,new File([v],typeof b.filename=="string"?b.filename:"sample.bin",{type:typeof b.contentType=="string"?b.contentType:"application/octet-stream"}))}else w.append(h,typeof b=="string"?b:JSON.stringify(b));m=w}else if(d.set("Content-Type",r),r==="application/json")m=JSON.stringify(i.body);else if(r==="application/x-www-form-urlencoded"){let w=new URLSearchParams;if(di(i.body))for(let[h,b]of Object.entries(i.body))w.append(h,typeof b=="string"?b:JSON.stringify(b));m=w}else r==="text/plain"?m=String(i.body):r==="application/octet-stream"?di(i.body)&&typeof i.body.base64=="string"?(m=$h(i.body.base64),typeof i.body.filename=="string"&&d.set("x-filename",i.body.filename)):m=String(i.body):m=JSON.stringify(i.body);else r!=="multipart/form-data"&&d.set("Content-Type",r);let p=await fetch(u,{method:o,headers:d,body:m,credentials:"same-origin"}),g=await p.text();return{status:p.status,statusText:p.statusText,body:g}}async function cN(e,n,t,o=6e5,r){let i=new AbortController,a=setTimeout(()=>i.abort(),o),l=()=>i.abort();r&&(r.aborted?i.abort():r.addEventListener("abort",l,{once:!0}));try{let u;try{u=await fetch(Oa(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:i.signal,credentials:"same-origin"})}catch(w){throw r?.aborted?new Ze("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Ze("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Ze(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${w instanceof Error?w.message:String(w)}`,"CONNECTION")}if(!u.ok){let w=`HTTP ${u.status}`,h;try{let b=await u.json();typeof b.error?.message=="string"&&(w=b.error.message),typeof b.error?.code=="string"&&(h=b.error.code)}catch{}throw new Ze(w,h)}if(!(u.headers.get("content-type")??"").includes("ndjson")){let w="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",h;try{let b=await u.json();typeof b.error?.message=="string"&&(w=b.error.message),typeof b.error?.code=="string"&&(h=b.error.code)}catch{}throw new Ze(w,h??"PARSE")}if(!u.body)throw new Ze("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let f=u.body.getReader(),m=new TextDecoder,p="",g=w=>{let h=w.trim();if(h==="")return;let b;try{b=JSON.parse(h)}catch{throw new Ze("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(b!==null&&typeof b=="object"&&b.type==="run-error"){let y=b.error;throw new Ze(typeof y?.message=="string"?y.message:"\u8FD0\u884C\u5931\u8D25",typeof y?.code=="string"?y.code:"RUN_ERROR")}t(b)};for(;;){let{value:w,done:h}=await f.read();if(h)break;p+=m.decode(w,{stream:!0});let b=p.indexOf(`
`);for(;b>=0;){let y=p.slice(0,b);p=p.slice(b+1),g(y),b=p.indexOf(`
`)}}p+=m.decode(),p.trim()!==""&&g(p)}catch(u){throw r?.aborted?new Ze("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Ze("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):u}finally{clearTimeout(a),r?.removeEventListener("abort",l)}}function Na(e){try{let n=new Date(e);return Number.isNaN(n.getTime())?e:n.toDateString()===new Date().toDateString()?n.toLocaleTimeString():n.toLocaleString()}catch{return e}}function _a(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function Hh(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function Ea(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function Lh(e){let t=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return t.length>140?`${t.slice(0,140)}\u2026`:t}var uN={start:"var(--dsw-alias-state-success-primary, #3aa675)","trigger-schedule":"var(--dsw-alias-state-warn-primary, #d99a2b)","trigger-integration":"var(--dsw-alias-button-info-fill, #4d7cff)","trigger-webhook":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #7a5cff)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)",tool:"var(--dsw-alias-state-warn-primary, #d99a2b)",iteration:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",loop:"var(--dsw-alias-state-warn-primary, #d99a2b)","loop-end":"var(--dsw-alias-state-error-primary, #e5604d)","human-input":"var(--dsw-alias-state-warn-primary, #d99a2b)","question-classifier":"var(--dsw-alias-state-success-primary, #3aa675)","parameter-extractor":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-aggregator":"var(--dsw-alias-state-success-primary, #3aa675)","document-extractor":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","list-operator":"var(--dsw-alias-button-info-fill, #4d7cff)","knowledge-retrieval":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},wu={start:"START","trigger-schedule":"SCHED","trigger-integration":"INTEG","trigger-webhook":"HOOK",end:"OUT",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT",tool:"TOOL",iteration:"ITER",loop:"LOOP","loop-end":"BREAK","human-input":"HUMAN","question-classifier":"QC","parameter-extractor":"PE","variable-aggregator":"AGG","document-extractor":"DOC","list-operator":"LIST","knowledge-retrieval":"KB"};function Vh(e,n,t,o="output"){let r=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,i;if(e==="start")i={kind:e,title:t.start,input:t.input};else if(e==="trigger-schedule"){let a=ba();i={kind:e,title:t.triggerSchedule,scheduleMode:a.mode,scheduleFrequency:a.frequency,scheduleCronExpression:a.cronExpression,scheduleVisualConfig:a.visualConfig,scheduleTimezone:a.timezone,scheduleEnabled:!0}}else if(e==="trigger-integration")i={kind:e,title:t.triggerIntegration,integrationEventName:"event.received",integrationEventLabel:"\u6536\u5230\u4E8B\u4EF6",integrationProviderName:"\u672C\u5730\u96C6\u6210",integrationOutputSchema:JSON.stringify({type:"object",properties:{message:{type:"string",description:"\u4E8B\u4EF6\u6D88\u606F"}}},null,2),integrationEventParameters:"{}",integrationEventConfigurations:"{}"};else if(e==="trigger-webhook")i={kind:e,title:t.triggerWebhook,webhookMethod:"POST",webhookContentType:"application/json",webhookHeaders:[],webhookParams:[],webhookBody:[],webhookAsyncMode:!0,webhookStatusCode:200,webhookResponseBody:""};else if(e==="llm")i={kind:e,title:t.llm,promptMessages:[{role:"user",text:"{{input}}"}]};else if(e==="template-transform")i={kind:e,title:t.template,template:"{{input}}"};else if(e==="if-else")i={kind:e,title:t.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]};else if(e==="variable-assigner")i={kind:e,title:t.assigner,assignments:[{name:"var1",value:"{{input}}"}]};else if(e==="code")i={kind:e,title:t.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`};else if(e==="http")i={kind:e,title:t.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4};else if(e==="agent"||e==="tool")i={kind:e,title:e==="agent"?t.agent:t.tool,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4,...e==="tool"?{allowedTools:[]}:{}};else if(e==="iteration")i={kind:e,title:t.iteration,iteratorSource:"{{input}}",bodyOrder:[],outputNodeId:"",outputField:"text",isParallel:!1,parallelNums:10,errorHandleMode:"terminated",flattenOutput:!0};else if(e==="loop")i={kind:e,title:t.loop,loopCount:10,loopVariables:[],breakConditions:[],breakLogic:"and",bodyOrder:[]};else if(e==="loop-end")i={kind:e,title:t.loopEnd};else if(e==="human-input")i={kind:e,title:t.humanInput,formContent:`\u8BF7\u586B\u5199\u4EE5\u4E0B\u5185\u5BB9\uFF1A

`,humanInputs:[],humanActions:[{id:"submit",title:"\u63D0\u4EA4",buttonStyle:"primary"}],humanTimeout:du,humanTimeoutUnit:"hour"};else if(e==="question-classifier"){let a=t.classLabel;i={kind:e,title:t.classifier,query:"{{input}}",instruction:"",classes:[{id:"class-1",name:`${a} 1`,label:`${a} 1`},{id:"class-2",name:`${a} 2`,label:`${a} 2`}]}}else e==="parameter-extractor"?i={kind:e,title:t.extractor,query:"{{input}}",instruction:"",parameters:[]}:e==="variable-aggregator"?i={kind:e,title:t.aggregator,outputType:"any",variables:[]}:e==="document-extractor"?i={kind:e,title:t.documentExtractor,documentSource:"{{input}}"}:e==="list-operator"?i={kind:e,title:t.listOperator,listSource:"{{input}}",listItemType:"string",listFilter:{enabled:!1,conditions:[]},listExtract:{enabled:!1,serial:"1"},listOrder:{enabled:!1,key:"",direction:"asc"},listLimit:{enabled:!1,size:10}}:e==="answer"?i={kind:e,title:t.answer,answer:"{{input}}"}:e==="knowledge-retrieval"?i={kind:e,title:t.knowledge,knowledgeBaseId:"",query:"{{input}}",topK:3,scoreThreshold:0}:e==="end"?i={kind:e,title:t.end,outputs:[{name:o,value:"{{input}}",type:"string"}]}:i={kind:e,title:t.end};return{id:r,type:e,position:n,data:i}}function Bh(e){let n=ba();return{mode:e.scheduleMode??n.mode,frequency:e.scheduleFrequency??n.frequency,cronExpression:e.scheduleCronExpression??n.cronExpression,visualConfig:e.scheduleVisualConfig??n.visualConfig,timezone:e.scheduleTimezone??n.timezone}}function dN(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="trigger-schedule")try{let o=Bh(e),r=Uc(o),i=qc(r,o.timezone,Date.now(),1)[0],a="\u2014";if(i)try{a=`\u4E0B\u6B21 ${new Date(i).toLocaleString(void 0,{timeZone:o.timezone})} (${o.timezone})`}catch{a=`\u4E0B\u6B21 ${i}`}return`\u5B9A\u65F6 \xB7 ${e.scheduleEnabled===!1?"\u5DF2\u505C\u7528":"\u5DF2\u542F\u7528"} \xB7 ${r}
${a}`}catch{return"\u5B9A\u65F6 \xB7 \u8BA1\u5212\u65E0\u6548"}if(e.kind==="trigger-integration"){let o=Wc(e.integrationOutputSchema);return`\u96C6\u6210 \xB7 ${e.integrationEventName?.trim()||"\u672A\u547D\u540D\u4E8B\u4EF6"}
${o.length>0?`\u8F93\u51FA ${o.join(" / ")}`:"\u672A\u58F0\u660E\u8F93\u51FA\u5B57\u6BB5"}`}if(e.kind==="trigger-webhook"){let o=wa(e);return`Webhook \xB7 ${e.webhookMethod??"POST"} \xB7 ${e.webhookContentType??"application/json"}
\u5B57\u6BB5 ${o.join(" / ")}`}if(e.kind==="end"){let o=e.outputs??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="question-classifier")return(e.classes??[]).map(r=>r.label||r.name).join(" / ")||"\u2014";if(e.kind==="parameter-extractor"){let o=e.parameters??[];return o.length>0?o.map(r=>`${r.name}: ${r.type}`).join(" \xB7 "):"\u2014"}if(e.kind==="variable-aggregator")return e.advancedSettings?.groupEnabled===!0?e.advancedSettings.groups.map(o=>o.groupName).join(" / ")||"\u2014":(e.variables??[]).join(" | ")||"\u2014";if(e.kind==="document-extractor")return e.documentSource?.trim()||"{{input}}";if(e.kind==="list-operator"){let o=[e.listSource?.trim()||"{{input}}"];return e.listFilter?.enabled&&o.push(`filter ${e.listFilter.conditions.length}`),e.listExtract?.enabled&&o.push(`#${e.listExtract.serial}`),e.listOrder?.enabled&&o.push(e.listOrder.direction==="desc"?"sort \u2193":"sort \u2191"),e.listLimit?.enabled&&o.push(`top ${e.listLimit.size}`),o.join(" \xB7 ")}if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],i=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(i=>i.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent"||e.kind==="tool"){let o=e.kind==="tool"?"\u5DE5\u5177 \xB7 Agent \u6865\u63A5":"Agent",r=e.kind==="tool"?e.allowedTools??[]:[],i=r.length>0?`
\u63D0\u793A\u5DE5\u5177\uFF1A${r.slice(0,4).join("\u3001")}${r.length>4?" \u7B49":""}`:"";return`${o} \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}${i}`}if(e.kind==="iteration"){let o=e.bodyOrder?.length??0,r=e.isParallel?`\u5E76\u884C ${e.parallelNums??10}`:"\u4E32\u884C";return`\u8FED\u4EE3 \xB7 ${o} \u6B65 \xB7 ${r}
${e.iteratorSource?.trim()||"{{input}}"}`}if(e.kind==="loop"){let o=e.loopVariables??[],r=e.breakConditions??[];return`\u5FAA\u73AF \xB7 \u6700\u591A ${e.loopCount??10} \u8F6E \xB7 ${o.length} \u53D8\u91CF \xB7 ${r.length} \u6761\u4EF6
${o.map(i=>`${i.label}=${i.valueType==="variable"?i.value:i.value||"\u2014"}`).join(" \xB7 ")||"\u65E0\u5FAA\u73AF\u53D8\u91CF"}`}if(e.kind==="loop-end")return"\u8DF3\u51FA\u5F53\u524D\u5FAA\u73AF";if(e.kind==="human-input"){let o=e.humanInputs??[],r=e.humanActions??[];return`\u4EBA\u5DE5\u4ECB\u5165 \xB7 ${o.length} \u5B57\u6BB5 \xB7 ${r.length} \u52A8\u4F5C
${r.map(i=>i.title||i.id).join(" / ")||"\u2014"}`}if(e.kind==="llm"){let r=[...ka(e)].reverse().find(l=>l.role==="user"),i=r?r.editionType==="jinja2"?`Jinja2 \xB7 ${(r.jinja2Text??"").trim()||"\u2014"}`:r.text.trim()||"{{input}}":"{{input}}",a=e.provider&&e.model?`${e.provider} / ${e.model}`:"";return a?`${a}
${i}`:i}if(e.kind==="knowledge-retrieval")return`\u77E5\u8BC6\u68C0\u7D22${e.knowledgeBaseId?"":"\uFF08\u672A\u9009\u62E9\u77E5\u8BC6\u5E93\uFF09"}
${e.query?.trim()||"{{input}}"}
Top K ${e.topK??3}`;let n=e.provider&&e.model?`${e.provider} / ${e.model}`:"",t=e.prompt?.trim()||"{{input}}";return n?`${n}
${t}`:t}var pN=["string","number","integer","boolean","object","array","enum"];function fi(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function fN(e){if(Array.isArray(e.enum))return"enum";let n=e.type;return n==="number"||n==="integer"||n==="boolean"||n==="object"||n==="array"?n:n==="enum"?"enum":"string"}function Ia(e){return e.map(n=>typeof n=="string"?n:JSON.stringify(n)).join(", ")}function mN(e){return e.split(",").map(n=>n.trim()).filter(n=>n!=="").map(n=>{try{return JSON.parse(n)}catch{return n}})}function hN(e){if(e.trim()==="")return{error:"empty"};let n;try{n=JSON.parse(e)}catch{return{error:"invalid"}}if(!fi(n)||n.type!=="object")return{error:"invalid"};let t=n.properties===void 0?{}:n.properties;if(!fi(t))return{error:"invalid"};let o=new Set(Array.isArray(n.required)?n.required.filter(i=>typeof i=="string"):[]),r=[];for(let[i,a]of Object.entries(t)){if(!fi(a))return{error:"invalid"};let l=fN(a);r.push({name:i,type:l,description:typeof a.description=="string"?a.description:"",required:o.has(i),enumText:l==="enum"&&Array.isArray(a.enum)?Ia(a.enum):"",raw:a})}return{root:n,fields:r}}function gN(e,n){let t={},o=[];for(let i of n)i.name!==""&&(t[i.name]=i.raw,i.required&&o.push(i.name));let r={...e,type:"object",properties:t,required:o};return JSON.stringify(r,null,2)}function bN(e,n){let t={...e};return n==="enum"?(delete t.type,delete t.properties,delete t.items,t.enum=Array.isArray(t.enum)&&t.enum.length>0?t.enum:["value"],t):(delete t.enum,t.type=n,n==="object"?(fi(t.properties)||(t.properties={}),delete t.items):n==="array"?(fi(t.items)||(t.items={type:"string"}),delete t.properties):(delete t.properties,delete t.items),t)}function wN({field:e,allNames:n,index:t,onRename:o,onTypeChange:r,onRequiredChange:i,onDescriptionChange:a,onEnumChange:l,onRemove:u,t:d}){let[f,m]=(0,H.useState)(e.name),[p,g]=(0,H.useState)(e.description),[w,h]=(0,H.useState)(e.enumText);(0,H.useEffect)(()=>{m(e.name)},[e.name]),(0,H.useEffect)(()=>{g(e.description)},[e.description]),(0,H.useEffect)(()=>{h(e.enumText)},[e.enumText]);let b=()=>{let N=f.trim();if(N===e.name){m(e.name);return}if(N===""||n.some(E=>E===N)){m(e.name);return}o(t,N)},y=()=>{let N=p.trim();N!==e.description&&a(t,N)},C=()=>{let N=mN(w);if(N.length===0){h(e.enumText);return}Ia(N)!==e.enumText&&l(t,N)},v=N=>E=>{E.key==="Enter"&&(E.preventDefault(),N())};return(0,s.jsxs)("div",{className:"wfc-schema-row",children:[(0,s.jsxs)("div",{className:"wfc-schema-row-main",children:[(0,s.jsx)("input",{value:f,onChange:N=>m(N.target.value),onBlur:b,onKeyDown:v(b),placeholder:d("inspector.schemaFieldName"),"aria-label":d("inspector.schemaFieldName"),spellCheck:!1}),(0,s.jsx)("select",{value:e.type,onChange:N=>r(t,N.target.value),"aria-label":d("inspector.schemaFieldType"),children:pN.map(N=>(0,s.jsx)("option",{value:N,children:N},N))}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-schema-remove",onClick:()=>u(t),title:d("inspector.schemaRemoveField"),children:d("inspector.schemaRemoveField")})]}),(0,s.jsxs)("div",{className:"wfc-schema-row-sub",children:[(0,s.jsxs)("label",{className:"wfc-schema-required",children:[(0,s.jsx)("input",{type:"checkbox",checked:e.required,onChange:N=>i(t,N.target.checked)}),(0,s.jsx)("span",{children:d("inspector.schemaFieldRequired")})]}),(0,s.jsx)("input",{className:"wfc-schema-desc",value:p,onChange:N=>g(N.target.value),onBlur:y,onKeyDown:v(y),placeholder:d("inspector.schemaFieldDescription"),"aria-label":d("inspector.schemaFieldDescription"),spellCheck:!1})]}),e.type==="enum"&&(0,s.jsx)("input",{className:"wfc-schema-enum",value:w,onChange:N=>h(N.target.value),onBlur:C,onKeyDown:v(C),placeholder:d("inspector.schemaFieldEnumValues"),"aria-label":d("inspector.schemaFieldEnumValues"),spellCheck:!1})]})}function yN({schemaText:e,onChange:n,t}){let o=(0,H.useMemo)(()=>hN(e),[e]);if(o.error==="empty")return(0,s.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaEmpty")});if(o.error!==void 0||!o.root||!o.fields)return(0,s.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaFieldsUnsupported")});let r=o.root,i=o.fields,a=i.map(h=>h.name),l=h=>{n(gN(r,h))},u=()=>{let h=i.length+1,b=`field${h}`;for(;a.includes(b);)h+=1,b=`field${h}`;l([...i,{name:b,type:"string",description:"",required:!1,enumText:"",raw:{type:"string"}}])},d=(h,b)=>{l(i.map((y,C)=>C===h?{...y,name:b}:y))},f=(h,b)=>{l(i.map((y,C)=>{if(C!==h)return y;let v=bN(y.raw,b);return{...y,type:b,raw:v,enumText:b==="enum"?Ia(Array.isArray(v.enum)?v.enum:[]):""}}))},m=(h,b)=>{l(i.map((y,C)=>C===h?{...y,required:b}:y))},p=(h,b)=>{l(i.map((y,C)=>{if(C!==h)return y;let v={...y.raw};return b===""?delete v.description:v.description=b,{...y,description:b,raw:v}}))},g=(h,b)=>{l(i.map((y,C)=>{if(C!==h)return y;let v={...y.raw,enum:b};return{...y,raw:v,enumText:Ia(b)}}))},w=h=>{l(i.filter((b,y)=>y!==h))};return(0,s.jsxs)("div",{className:"wfc-schema-editor",children:[i.map((h,b)=>(0,s.jsx)(wN,{field:h,allNames:a,index:b,onRename:d,onTypeChange:f,onRequiredChange:m,onDescriptionChange:p,onEnumChange:g,onRemove:w,t},h.name)),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:u,children:t("inspector.schemaAddField")})})]})}function Ca(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"};if(e==="fail-branch")return{stroke:"var(--dsw-alias-state-warning-primary, #e59a3a)",strokeDasharray:"6 4"}}function Ta(e,n,t,o){return{name:e,nodes:n.map(r=>({id:String(r.id),type:r.data.kind,position:{x:r.position?.x??0,y:r.position?.y??0},data:JSON.parse(JSON.stringify(r.data??{})),...r.containerId?{containerId:String(r.containerId)}:{}})),edges:t.map(r=>({id:String(r.id),source:String(r.source),target:String(r.target),sourceHandle:typeof r.sourceHandle=="string"?r.sourceHandle:null,targetHandle:typeof r.targetHandle=="string"?r.targetHandle:null})),environmentVariables:JSON.parse(JSON.stringify(o??[]))}}function Jo(e){return JSON.stringify(e)}function je({id:e,data:n,selected:t}){let o=n,i=(0,H.useContext)(Fh)[e],a=jm(),l=o.kind==="question-classifier"?(o.classes??[]).map(m=>m.id).join("|"):o.kind==="human-input"?(o.humanActions??[]).map(m=>m.id).join("|"):"";(0,H.useEffect)(()=>{a(e)},[l,e,a]);let u=uN[o.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",d=wu[o.kind]??"NODE",f=dN(o);return(0,s.jsxs)("div",{className:`wfc-node wfc-node-${o.kind}${t?" is-selected":""}${i?` is-${i}`:""}`,style:{"--node-accent":u},children:[!hh(o.kind)&&(0,s.jsx)(At,{type:"target",position:ge.Left,id:"in",className:"wfc-handle"}),(0,s.jsxs)("div",{className:"wfc-node-head",children:[(0,s.jsx)("span",{className:"wfc-node-badge",children:d}),(0,s.jsx)("span",{className:"wfc-node-title",children:o.title}),i&&(0,s.jsx)("span",{className:`wfc-node-runmark is-${i}`,"aria-hidden":"true",children:i==="done"?"\u2713":i==="error"?"!":i==="waiting"?"\u2026":""})]}),(0,s.jsx)("div",{className:"wfc-node-body",children:f}),o.kind==="if-else"&&(0,s.jsxs)("div",{className:"wfc-branch-labels","aria-hidden":"true",children:[(0,s.jsx)("span",{className:"wfc-branch-label is-true",children:"true"}),(0,s.jsx)("span",{className:"wfc-branch-label is-false",children:"false"})]}),o.kind==="question-classifier"&&(0,s.jsx)("div",{className:"wfc-class-branches",children:(o.classes??[]).map((m,p)=>(0,s.jsxs)("div",{className:"wfc-class-branch",children:[(0,s.jsx)("span",{className:"wfc-branch-label",children:m.label||`CLASS ${p+1}`}),(0,s.jsx)(At,{type:"source",position:ge.Right,id:m.id,className:"wfc-handle wfc-handle-class"})]},m.id))}),o.kind==="human-input"&&(0,s.jsx)("div",{className:"wfc-class-branches",children:(o.humanActions??[]).map((m,p)=>(0,s.jsxs)("div",{className:"wfc-class-branch",children:[(0,s.jsx)("span",{className:"wfc-branch-label",children:m.title||m.id||`ACTION ${p+1}`}),(0,s.jsx)(At,{type:"source",position:ge.Right,id:m.id,className:"wfc-handle wfc-handle-class"})]},m.id))}),o.kind==="if-else"?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(At,{type:"source",position:ge.Right,id:"true",className:"wfc-handle wfc-handle-true"}),(0,s.jsx)(At,{type:"source",position:ge.Right,id:"false",className:"wfc-handle wfc-handle-false"})]}):o.kind==="question-classifier"||o.kind==="human-input"?null:o.kind!=="end"&&o.kind!=="answer"?(0,s.jsx)(At,{type:"source",position:ge.Right,id:"out",className:"wfc-handle"}):null,o.errorStrategy==="fail-branch"&&o.kind!=="end"&&o.kind!=="answer"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(At,{type:"source",position:ge.Bottom,id:"fail-branch",className:"wfc-handle wfc-handle-error"}),(0,s.jsx)("span",{className:"wfc-fail-branch-label","aria-hidden":"true",children:"error"})]})]})}var jh={start:je,"trigger-schedule":je,"trigger-integration":je,"trigger-webhook":je,llm:je,end:je,answer:je,"template-transform":je,"if-else":je,"variable-assigner":je,code:je,http:je,agent:je,tool:je,iteration:je,loop:je,"loop-end":je,"human-input":je,"question-classifier":je,"parameter-extractor":je,"variable-aggregator":je,"document-extractor":je,"list-operator":je,"knowledge-retrieval":je};function vN(e){let[n,t]=(0,H.useState)(0);return(0,H.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>t(o=>o+1))},[e]),n}function Uh({locale:e}){let n=vN(e),t=(0,H.useCallback)(c=>{try{let x=e.bind(pi)(c);if(typeof x=="string")return x}catch{}return c in bu?bu[c]:c},[e,n]),[o,r]=(0,H.useState)(""),[i,a]=(0,H.useState)([]),[l,u]=(0,H.useState)("default"),[d,f,m]=Um([]),[p,g,w]=qm([]),[h,b]=(0,H.useState)([]),[y,C]=(0,H.useState)(null),[v,N]=(0,H.useState)(!1),[E,O]=(0,H.useState)(null),[R,D]=(0,H.useState)(!1),[z,oe]=(0,H.useState)(null),[K,te]=(0,H.useState)(null),[Q,I]=(0,H.useState)([]),[L,F]=(0,H.useState)([]),[B,Y]=(0,H.useState)("fields"),[J,ie]=(0,H.useState)(""),[re,ce]=(0,H.useState)(!1),[Se,pe]=(0,H.useState)(null),ke=(0,H.useRef)(y),[_e,we]=(0,H.useState)(null),[ee,ae]=(0,H.useState)(null),[ye,xe]=(0,H.useState)(null),[fe,de]=(0,H.useState)(null),[ve,Ne]=(0,H.useState)(null),[Ie,Re]=(0,H.useState)({}),[Nt,ct]=(0,H.useState)(0),[Xe,ut]=(0,H.useState)(!1),[Yt,Jt]=(0,H.useState)(!1),[_t,dt]=(0,H.useState)(!1),[pt,wt]=(0,H.useState)(null),[yt,Nn]=(0,H.useState)([]),[ft,Mt]=(0,H.useState)(!1),[Go,mi]=(0,H.useState)(!1),[Aa,cn]=(0,H.useState)(null),[jn,un]=(0,H.useState)(null),[Ma,ot]=(0,H.useState)({}),[Xo,po]=(0,H.useState)(!1),[Qo,hi]=(0,H.useState)(""),[Da,gi]=(0,H.useState)(!1),[Zo,Un]=(0,H.useState)(null),[er,tr]=(0,H.useState)(!1),[qe,Pa]=(0,H.useState)(null),[bi,wi]=(0,H.useState)(!1),[yi,vi]=(0,H.useState)(null),[nr,or]=(0,H.useState)(!1),[fo,Ra]=(0,H.useState)([]),[xi,rr]=(0,H.useState)(null),[Le,qn]=(0,H.useState)(null),[ki,Si]=(0,H.useState)(!1),[$a,ir]=(0,H.useState)(!1),[Qe,Et]=(0,H.useState)(null),[sr,Be]=(0,H.useState)(null),[ar,Ni]=(0,H.useState)(""),[lr,_i]=(0,H.useState)(""),[cr,ur]=(0,H.useState)(""),[dr,mo]=(0,H.useState)(""),[pr,Ha]=(0,H.useState)(""),[fr,La]=(0,H.useState)(3),[Gt,Wn]=(0,H.useState)(null),[Ei,Ci]=(0,H.useState)([]),mr=(0,H.useRef)(null),Ti=(0,H.useRef)(null),[ho,Ae]=(0,H.useState)(""),{fitView:Ii,screenToFlowPosition:_n}=si(),Oi=(0,H.useRef)(null),Kn=(0,H.useRef)(null),Dt=(0,H.useRef)({past:[],future:[],current:null}),vt=(0,H.useRef)(null),[,hr]=(0,H.useState)(0),mt=(0,H.useCallback)(c=>{let x=c.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(x);let k=(c.workflow?.graph?.nodes??[]).map(_=>({id:_.id,type:_.type,position:_.position,data:{..._.data},..._.containerId?{containerId:_.containerId}:{}})),S=(c.workflow?.graph?.edges??[]).map(_=>({id:_.id,source:_.source,target:_.target,sourceHandle:_.sourceHandle??"out",targetHandle:_.targetHandle??"in",...Ca(_.sourceHandle)?{style:Ca(_.sourceHandle)}:{}})),A=JSON.parse(JSON.stringify(c.workflow?.environmentVariables??[]));f(k),g(S),b(A),vt.current!==null&&(window.clearTimeout(vt.current),vt.current=null),Dt.current={past:[],future:[],current:Ta(x,k,S,A)},hr(_=>_+1),C(null),xe(null),de(null),Ne(null),Re({}),ct(0),Mt(!1),cn(null),un(null),ot({}),ae(null),window.setTimeout(()=>{try{Ii({padding:.25,duration:200})}catch{}},80)},[Ii,g,f]);(0,H.useEffect)(()=>{let c=!0;return O("load"),Ae(t("status.loading")),ze("bootstrap",{},6e4).then(x=>{if(!c)return;mt(x.workflow);let k=x.apps??[{id:x.activeId??x.appId??"default",name:x.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:x.savedAt}];a(k),u(x.activeId??x.appId??k[0]?.id??"default"),oe(x.savedAt),te(x.model),I(x.models??[]),F(x.tools??[]),we(x.warning??null),D(!1),N(!0),Ae("")}).catch(x=>{c&&(mt(Oh()),a([{id:"default",name:t("toolbar.untitled"),createdAt:null,updatedAt:null}]),u("default"),I([]),N(!0),ae(x instanceof Error?x.message:String(x)),Ae(""))}).finally(()=>{c&&O(null)}),()=>{c=!1}},[]);let Me=(0,H.useCallback)(()=>D(!0),[]),Wh=(0,H.useCallback)(c=>{m(c),c.some(x=>x?.type==="position"||x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Me()},[Me,m]),Kh=(0,H.useCallback)(c=>{w(c),c.some(x=>x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Me()},[Me,w]),Yh=(0,H.useCallback)(c=>{let x=Ca(c.sourceHandle);g(k=>Vc({...c,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:c.sourceHandle??"out",targetHandle:c.targetHandle??"in",...x?{style:x}:{}},k)),Me()},[Me,g]),Ai=(0,H.useCallback)((c,x)=>{let k=new Set;for(let _ of d){let P=_.data;for(let V of P.outputs??[])k.add(V.name)}let S=Sn("output",k,"output"),A=Vh(c,x,{start:t("palette.start"),triggerSchedule:t("palette.triggerSchedule"),triggerIntegration:t("palette.triggerIntegration"),triggerWebhook:t("palette.triggerWebhook"),llm:t("palette.llm"),end:t("palette.end"),answer:t("palette.answer"),template:t("palette.template"),ifElse:t("palette.ifElse"),assigner:t("palette.assigner"),code:t("palette.code"),http:t("palette.http"),agent:t("palette.agent"),tool:t("palette.tool"),iteration:t("palette.iteration"),loop:t("palette.loop"),loopEnd:t("palette.loopEnd"),humanInput:t("palette.humanInput"),classifier:t("palette.questionClassifier"),extractor:t("palette.parameterExtractor"),aggregator:t("palette.aggregator"),documentExtractor:t("palette.documentExtractor"),listOperator:t("palette.listOperator"),classLabel:t("inspector.classifierDefaultLabel"),knowledge:t("palette.knowledge"),input:t("run.defaultInput")},S);f(_=>[..._,A]),C(A.id),Me()},[Me,d,f,t]),Jh=(0,H.useCallback)(c=>{c.preventDefault();let x=c.dataTransfer.getData(Ah);if(!mh.includes(x))return;let k=_n({x:c.clientX,y:c.clientY});Ai(x,{x:k.x-100,y:k.y-36})},[Ai,_n]),yu=(0,H.useCallback)(c=>{let k=document.querySelector(".wfc-canvas")?.getBoundingClientRect(),S=k?_n({x:k.left+k.width/2,y:k.top+k.height/2}):{x:240,y:200};Ai(c,{x:S.x-110+Math.round((Math.random()-.5)*40),y:S.y-40+Math.round((Math.random()-.5)*30)})},[Ai,_n]),Gh=(0,H.useCallback)(c=>{c.preventDefault(),c.dataTransfer.dropEffect="move"},[]),Ve=(0,H.useMemo)(()=>y===null?null:d.find(c=>c.id===y)??null,[d,y]),T=Ve?Ve.data:null,vu=(0,H.useMemo)(()=>Ve?.containerId?d.find(c=>c.id===Ve.containerId)??null:null,[d,Ve]),En=vu?vu.data:null,Xh=(0,H.useMemo)(()=>d.filter(c=>!c.containerId),[d]),nt=(T?.kind==="llm"||T?.kind==="question-classifier"||T?.kind==="parameter-extractor")&&T.modelSelector?.[0]==="env"?h.find(c=>c.name===T.modelSelector[1]):void 0,Qh=(0,H.useCallback)(async c=>{try{await navigator.clipboard.writeText(c),Ae(`${t("inspector.copied")}${c}`)}catch{ae(t("inspector.copyFailed"))}},[t]),Mi=(0,H.useMemo)(()=>{if(!T)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","tool","iteration","loop","human-input","question-classifier","parameter-extractor","variable-aggregator","document-extractor","list-operator","answer","end","knowledge-retrieval"].includes(T.kind))return[];let x=Ve?.containerId,k=[{ref:"{{input}}",label:t("inspector.varInput")}];T.kind==="llm"&&T.context?.enabled&&k.push({ref:"{{#context#}}",label:t("inspector.context")});for(let S of d){if(S.id===y||S.containerId&&(!x||S.containerId!==x))continue;let A=S.data;if(A.kind==="end"||A.kind==="answer")continue;let _=A.title||String(S.id);if(k.push({ref:`{{#nodes.${S.id}.text#}}`,label:`${_} \xB7 text`}),A.kind==="start"&&k.push({ref:`{{#nodes.${S.id}.input#}}`,label:`${_} \xB7 input`}),A.kind==="if-else"&&k.push({ref:`{{#nodes.${S.id}.result#}}`,label:`${_} \xB7 result`}),A.kind==="question-classifier")for(let P of["class_name","class_label","class_id","usage"])k.push({ref:`{{#nodes.${S.id}.${P}#}}`,label:`${_} \xB7 ${P}`});if(A.kind==="parameter-extractor"){for(let P of A.parameters??[])k.push({ref:`{{#nodes.${S.id}.${P.name}#}}`,label:`${_} \xB7 ${P.name}`});for(let P of["__is_success","__reason","__usage"])k.push({ref:`{{#nodes.${S.id}.${P}#}}`,label:`${_} \xB7 ${P}`})}if(A.kind==="variable-aggregator")if(A.advancedSettings?.groupEnabled===!0)for(let P of A.advancedSettings.groups)k.push({ref:`{{#nodes.${S.id}.${P.groupName}.output#}}`,label:`${_} \xB7 ${P.groupName}.output`});else k.push({ref:`{{#nodes.${S.id}.output#}}`,label:`${_} \xB7 output`});if(A.kind==="document-extractor")for(let P of["count","filenames","extractor"])k.push({ref:`{{#nodes.${S.id}.${P}#}}`,label:`${_} \xB7 ${P}`});if(A.kind==="list-operator")for(let P of["result","first_record","last_record","count"])k.push({ref:`{{#nodes.${S.id}.${P}#}}`,label:`${_} \xB7 ${P}`});if(A.kind==="tool")for(let P of["sessionId","provider","model","steps","toolCalls","turnEndReason","preset","inputTokens","outputTokens","totalTokens"])k.push({ref:`{{#nodes.${S.id}.${P}#}}`,label:`${_} \xB7 ${P}`});if(A.kind==="iteration")for(let P of["output","iteration_length","failed","succeeded"])k.push({ref:`{{#nodes.${S.id}.${P}#}}`,label:`${_} \xB7 ${P}`});if(A.kind==="loop"){for(let P of A.loopVariables??[])k.push({ref:`{{#nodes.${S.id}.${P.label}#}}`,label:`${_} \xB7 ${P.label}`});for(let P of["loop_round","loop_count","completed_reason","output"])k.push({ref:`{{#nodes.${S.id}.${P}#}}`,label:`${_} \xB7 ${P}`})}if(A.kind==="human-input"){for(let P of A.humanInputs??[])k.push({ref:`{{#nodes.${S.id}.${P.name}#}}`,label:`${_} \xB7 ${P.name}`});for(let P of["__action_id","__action_value","__rendered_content"])k.push({ref:`{{#nodes.${S.id}.${P}#}}`,label:`${_} \xB7 ${P}`})}if(A.kind==="trigger-schedule")for(let P of["trigger_type","trigger_source","scheduled_at","triggered_at"])k.push({ref:`{{#nodes.${S.id}.${P}#}}`,label:`${_} \xB7 ${P}`});if(A.kind==="trigger-integration"){for(let P of Wc(A.integrationOutputSchema))k.push({ref:`{{#nodes.${S.id}.${P}#}}`,label:`${_} \xB7 ${P}`});for(let P of["trigger_type","trigger_source","triggered_at"])k.push({ref:`{{#nodes.${S.id}.${P}#}}`,label:`${_} \xB7 ${P}`})}if(A.kind==="trigger-webhook")for(let P of wa(A))k.push({ref:`{{#nodes.${S.id}.${P}#}}`,label:`${_} \xB7 ${P}`});if(A.kind==="http"&&k.push({ref:`{{#nodes.${S.id}.status#}}`,label:`${_} \xB7 status`}),A.kind==="llm"&&k.push({ref:`{{#nodes.${S.id}.reasoning_content#}}`,label:`${_} \xB7 reasoning_content`}),A.kind==="llm"&&A.context?.enabled&&k.push({ref:`{{#nodes.${S.id}.citations#}}`,label:`${_} \xB7 citations`}),A.kind==="llm"&&A.structuredOutputEnabled===!0){k.push({ref:`{{#nodes.${S.id}.structured_output#}}`,label:`${_} \xB7 structured_output`});for(let P of Ih(A.structuredOutputSchema))k.push({ref:`{{#nodes.${S.id}.structured_output.${P}#}}`,label:`${_} \xB7 structured_output.${P}`})}if(Dh.includes(A.kind)&&A.errorStrategy&&(k.push({ref:`{{#nodes.${S.id}.error_type#}}`,label:`${_} \xB7 error_type`}),k.push({ref:`{{#nodes.${S.id}.error_message#}}`,label:`${_} \xB7 error_message`})),A.kind==="knowledge-retrieval"&&(k.push({ref:`{{#nodes.${S.id}.result#}}`,label:`${_} \xB7 result`}),k.push({ref:`{{#nodes.${S.id}.count#}}`,label:`${_} \xB7 count`}),k.push({ref:`{{#nodes.${S.id}.sources#}}`,label:`${_} \xB7 sources`})),A.kind==="variable-assigner")for(let P of A.assignments??[])k.push({ref:`{{#vars.${P.name}#}}`,label:`${t("inspector.varPrefix")} ${P.name}`})}if(x){let S=En?.title||x;if(En?.kind==="loop"){for(let A of En.loopVariables??[])k.push({ref:`{{#nodes.${x}.${A.label}#}}`,label:`${S} \xB7 ${A.label}`});k.push({ref:`{{#nodes.${x}.loop_round#}}`,label:`${S} \xB7 loop_round`}),k.push({ref:`{{#nodes.${x}.loop_index#}}`,label:`${S} \xB7 loop_index`})}else k.push({ref:`{{#nodes.${x}.item#}}`,label:`${S} \xB7 item`}),k.push({ref:`{{#nodes.${x}.index#}}`,label:`${S} \xB7 index`})}return k.filter((S,A,_)=>_.findIndex(P=>P.ref===S.ref)===A)},[d,T,y,En,Ve,t]),xu=fe?[...fe.nodes].reverse().find(c=>c.status==="running")??null:null,ku=fe?fe.nodes.map(c=>fe.tokens[c.nodeId]??"").join(""):"",Su=fe?fe.nodes.map(c=>fe.reasoning[c.nodeId]??"").join(""):"",Nu=()=>{if(!T)return null;let c=T.provider&&T.model?`${T.provider}\0${T.model}`:"",x=new Map;for(let S of Q){let A=x.get(S.provider)??[];A.push(S),x.set(S.provider,A)}let k=Q.some(S=>S.provider===T.provider&&S.model===T.model);return(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.model")}),(0,s.jsxs)("select",{value:c,onChange:S=>{let A=S.target.value;if(A===""){ne({provider:void 0,model:void 0});return}let[_,...P]=A.split("\0");ne({provider:_,model:P.join("\0")})},children:[(0,s.jsx)("option",{value:"",children:t("inspector.modelDefaultOption")}),T.provider&&T.model&&!k&&(0,s.jsxs)("option",{value:c,children:[T.provider," / ",T.model]}),Array.from(x.entries()).map(([S,A])=>(0,s.jsx)("optgroup",{label:S,children:A.map(_=>(0,s.jsx)("option",{value:`${_.provider}\0${_.model}`,children:_.name&&_.name!==_.model?`${_.name} (${_.model})`:_.model},`${_.provider}\0${_.model}`))},S))]}),(0,s.jsx)("small",{children:t("inspector.modelOverrideHint")})]})},ne=(0,H.useCallback)(c=>{y!==null&&(f(x=>x.map(k=>k.id===y?{...k,data:{...k.data,...c}}:k)),Me())},[Me,y,f]),_u=(0,H.useCallback)(c=>{ne({promptMessages:c,systemPrompt:void 0,prompt:void 0})},[ne]),Va=(0,H.useCallback)(()=>{gi(!0),Un(c=>c!==null&&h.some(x=>x.id===c)?c:h[0]?.id??null)},[h]),Eu=(0,H.useCallback)(()=>{gi(!1),Un(null)},[]),Zh=(0,H.useCallback)((c,x)=>{b(k=>k.map(S=>S.id===c?{...S,...x}:S)),Me()},[Me]),Cu=(0,H.useCallback)((c,x)=>{b(k=>k.map(S=>S.id!==c?S:{...S,value:{...x(S.value),mode:"chat"}})),Me()},[Me]),Fa=(c,x)=>{Cu(c,k=>{let S={...k.completionParams??{},...x};for(let A of Object.keys(S))S[A]===void 0&&delete S[A];return{...k,completionParams:Object.keys(S).length>0?S:void 0}})},eg=(0,H.useCallback)(()=>{let c=K?{provider:K.provider,model:K.model}:Q[0]?{provider:Q[0].provider,model:Q[0].model}:{provider:"",model:""},x=new Set(h.map(S=>S.name)),k={id:`env-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,name:Sn("MODEL_VAR",x),valueType:"llm",value:{provider:c.provider,model:c.model,mode:"chat"}};b(S=>[...S,k]),Un(k.id),Me()},[h,Me,K,Q]),tg=(0,H.useCallback)(c=>{let x=h.find(k=>k.id===c);x&&(b(k=>k.filter(S=>S.id!==c)),f(k=>k.map(S=>{let A=S.data;return(A.kind==="llm"||A.kind==="question-classifier"||A.kind==="parameter-extractor")&&A.modelSelector?.[0]==="env"&&A.modelSelector[1]===x.name?{...S,data:{...S.data,modelSelector:void 0}}:S})),Un(k=>k===c?h.find(S=>S.id!==c)?.id??null:k),Me())},[h,Me,f]),ng=(0,H.useCallback)((c,x)=>{let k=h.find(_=>_.id===c);if(!k)return;let S=new Set(h.filter(_=>_.id!==c).map(_=>_.name)),A=Sn(x,S,k.name);A!==k.name&&(b(_=>_.map(P=>P.id===c?{...P,name:A}:P)),f(_=>_.map(P=>{let V=P.data;return(V.kind==="llm"||V.kind==="question-classifier"||V.kind==="parameter-extractor")&&V.modelSelector?.[0]==="env"&&V.modelSelector[1]===k.name?{...P,data:{...P.data,modelSelector:["env",A]}}:P})),Me())},[h,Me,f]),za=()=>{if(!T||T.kind!=="llm"&&T.kind!=="question-classifier"&&T.kind!=="parameter-extractor")return null;let c=T.modelSelector?.[0]==="env",x=T.modelSelector?.[1]??"",k=nt;return(0,s.jsxs)("div",{className:"wfc-model-source",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:c,onChange:S=>{if(S.target.checked){let A=h[0];if(!A){Va();return}ne({modelSelector:["env",A.name]})}else ne({modelSelector:void 0})}}),(0,s.jsx)("span",{children:t("inspector.modelVariableMode")})]}),c?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.modelVariable")}),(0,s.jsxs)("select",{value:x,onChange:S=>{let A=S.target.value;ne({modelSelector:A===""?void 0:["env",A]})},children:[x!==""&&!k&&(0,s.jsxs)("option",{value:x,children:[t("inspector.modelVariableMissingOption"),": ",x]}),h.map(S=>(0,s.jsxs)("option",{value:S.name,children:[S.name," \xB7 ",S.value.provider," / ",S.value.model]},S.id))]})]}),k?(0,s.jsxs)("p",{className:"wfc-inspector-hint",children:[t("inspector.modelVariableBound")," ",(0,s.jsxs)("code",{children:[k.value.provider," / ",k.value.model]}),k.value.completionParams?` \xB7 ${t("inspector.modelVariableParamsOverride")}`:""]}):(0,s.jsx)("p",{className:"wfc-schema-error",children:t("inspector.modelVariableMissingHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableHint")}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:Va,children:t("inspector.manageModelVariables")})})]}):Nu()]})},og=()=>{if(!T||T.kind!=="llm")return null;let c=T.context?.enabled===!0,x=T.context?.variable??"",k=ka(T),S=k.some(_=>_.editionType!=="jinja2"&&oN.test(_.text)),A=()=>{if(S)return;let _=k.map(V=>({...V})),P=-1;for(let V=_.length-1;V>=0;V-=1)if(_[V].role==="user"&&_[V].editionType!=="jinja2"){P=V;break}if(P>=0){let V=_[P];_[P]={...V,text:`${V.text}${V.text.trim()===""?"":`
`}{{#context#}}`}}else _.push({role:"user",text:"{{#context#}}"});_u(_)};return(0,s.jsxs)("div",{className:"wfc-context-editor",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:c,onChange:_=>ne({context:{enabled:_.target.checked,...x.trim()!==""?{variable:x}:{}}})}),(0,s.jsx)("span",{children:t("inspector.contextEnabled")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.contextVariable")}),(0,s.jsx)("input",{value:x,onChange:_=>ne({context:{enabled:c,..._.target.value!==""?{variable:_.target.value}:{}}}),placeholder:t("inspector.contextPlaceholder"),spellCheck:!1})]}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:A,disabled:S,children:t("inspector.contextInsert")})}),(0,s.jsx)("small",{children:t("inspector.contextHint")}),(0,s.jsx)("small",{children:t("inspector.contextCitationsHint")}),c&&x.trim()===""&&(0,s.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextMissingVariable")}),c&&!S&&(0,s.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextNotUsed")}),!c&&S&&(0,s.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextPlaceholderDisabled")})]})},Ba=()=>{if(!T||T.kind!=="llm"&&T.kind!=="question-classifier"&&T.kind!=="parameter-extractor")return null;let c=T.vision?.enabled===!0,x=T.vision?.imagePaths??[],k=T.vision?.detail??"high",S=_=>{let P=_.enabled??c,V=_.imagePaths??x,G=_.detail??k;if(!P&&V.length===0){ne({vision:void 0});return}ne({vision:{enabled:P,...V.length>0?{imagePaths:V}:{},detail:G}})},A=_=>{let P=new Set,V=[];for(let G of _.split(/\r?\n/)){let X=G.trim();if(!(X===""||P.has(X))&&(P.add(X),V.push(X),V.length>=8))break}return V};return(0,s.jsxs)("div",{className:"wfc-context-editor wfc-vision-editor",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:c,onChange:_=>S({enabled:_.target.checked})}),(0,s.jsx)("span",{children:t("inspector.visionEnabled")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.visionPaths")}),(0,s.jsx)("textarea",{rows:3,value:x.join(`
`),onChange:_=>S({imagePaths:A(_.target.value)}),placeholder:t("inspector.visionPlaceholder"),spellCheck:!1})]}),c&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.visionDetail")}),(0,s.jsxs)("select",{value:k,onChange:_=>S({detail:_.target.value==="low"?"low":"high"}),children:[(0,s.jsx)("option",{value:"high",children:t("inspector.visionDetailHigh")}),(0,s.jsx)("option",{value:"low",children:t("inspector.visionDetailLow")})]})]}),(0,s.jsx)("small",{children:t("inspector.visionHint")}),c&&(0,s.jsx)("small",{children:t("inspector.visionDetailHint")}),c&&x.length===0&&(0,s.jsx)("small",{className:"wfc-context-warn",children:t("inspector.visionEmpty")})]})},rg=()=>{if(!T||T.kind!=="end")return null;let c=T.outputs??[],x=V=>{let G=new Set;for(let X of d){if(X.id===y)continue;let me=X.data;for(let se of me.outputs??[])G.add(se.name)}for(let[X,me]of c.entries())X!==V&&G.add(me.name);return G},k=V=>{ne({outputs:V.length>0?V:void 0})},S=()=>{let V=Sn("output",x(),"output");k([...c,{name:V,value:"{{input}}",type:"string"}])},A=(V,G)=>{k(c.map((X,me)=>me===V?{...X,...G}:X))},_=(V,G)=>{let X=c[V];if(!X)return;let me=Sn(G,x(V),X.name);me!==X.name&&A(V,{name:me})},P=(V,G)=>{let X=V+G;if(X<0||X>=c.length)return;let me=[...c],[se]=me.splice(V,1);me.splice(X,0,se),k(me)};return(0,s.jsxs)("div",{className:"wfc-field wfc-output-editor",children:[(0,s.jsx)("span",{children:t("inspector.outputs")}),c.length===0?(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.outputEmpty")}):(0,s.jsx)("div",{className:"wfc-output-list",children:c.map((V,G)=>(0,s.jsxs)("div",{className:"wfc-output-item",children:[(0,s.jsxs)("div",{className:"wfc-output-head",children:[(0,s.jsx)("input",{value:V.name,onChange:X=>_(G,X.target.value),"aria-label":t("inspector.outputVariableName"),placeholder:t("inspector.outputVariableName"),spellCheck:!1}),(0,s.jsx)("select",{value:V.type,onChange:X=>A(G,{type:X.target.value}),"aria-label":t("inspector.outputVariableType"),children:Ch.map(X=>(0,s.jsx)("option",{value:X,children:X},X))})]}),(0,s.jsx)("input",{value:V.value,onChange:X=>A(G,{value:X.target.value}),placeholder:"{{input}}","aria-label":t("inspector.outputVariableValue"),spellCheck:!1}),(0,s.jsxs)("span",{className:"wfc-output-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>P(G,-1),disabled:G===0,"aria-label":t("inspector.outputMoveUp"),title:t("inspector.outputMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>P(G,1),disabled:G===c.length-1,"aria-label":t("inspector.outputMoveDown"),title:t("inspector.outputMoveDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>k(c.filter((X,me)=>me!==G)),title:t("inspector.outputRemoveVariable"),children:t("inspector.outputRemoveVariable")})]})]},G))}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:S,children:t("inspector.outputAddVariable")})}),(0,s.jsx)("small",{children:t("inspector.outputsHint")})]})},ig=()=>{if(!T||T.kind!=="question-classifier")return null;let c=T.classes??[],x=V=>`${t("inspector.classifierDefaultLabel")} ${V}`,k=V=>{ne({classes:V})},S=(V,G)=>{k(c.map((X,me)=>me===V?{...X,...G}:X))},A=()=>{if(c.length>=tu)return;let V=new Set(c.map(he=>he.id)),G=c.length+1;for(;V.has(`class-${G}`);)G+=1;let X=new Set(c.map(he=>he.label)),me=G;for(;X.has(x(me));)me+=1;let se=x(me);k([...c,{id:`class-${G}`,name:se,label:se}])},_=V=>{if(c.length<=1)return;let G=c[V];G&&(k(c.filter((X,me)=>me!==V)),y!==null&&g(X=>X.filter(me=>!(me.source===y&&me.sourceHandle===G.id))),Me())},P=(V,G)=>{let X=V+G;if(X<0||X>=c.length)return;let me=[...c],[se]=me.splice(V,1);me.splice(X,0,se),k(me)};return(0,s.jsxs)("div",{className:"wfc-classifier-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.classifierHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.classifierQuery")}),(0,s.jsx)("input",{value:T.query??"{{input}}",onChange:V=>ne({query:V.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.classifierQueryHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.classifierInstruction")}),(0,s.jsx)("textarea",{value:T.instruction??"",onChange:V=>ne({instruction:V.target.value}),rows:3,placeholder:t("inspector.classifierInstructionHint")}),(0,s.jsx)("small",{children:t("inspector.classifierInstructionHint")})]}),(0,s.jsxs)("div",{className:"wfc-field wfc-classifier-classes",children:[(0,s.jsx)("span",{children:t("inspector.classifierClasses")}),(0,s.jsx)("div",{className:"wfc-classifier-list",children:c.map((V,G)=>(0,s.jsxs)("div",{className:"wfc-classifier-item",children:[(0,s.jsxs)("div",{className:"wfc-classifier-head",children:[(0,s.jsxs)("strong",{children:[t("inspector.classifierDefaultLabel")," ",G+1]}),(0,s.jsxs)("span",{className:"wfc-classifier-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>P(G,-1),disabled:G===0,"aria-label":t("inspector.classifierMoveUp"),title:t("inspector.classifierMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>P(G,1),disabled:G===c.length-1,"aria-label":t("inspector.classifierMoveDown"),title:t("inspector.classifierMoveDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>_(G),disabled:c.length<=1,title:t("inspector.classifierRemoveClass"),children:t("inspector.classifierRemoveClass")})]})]}),(0,s.jsxs)("label",{className:"wfc-classifier-field",children:[(0,s.jsx)("span",{children:t("inspector.classifierClassLabel")}),(0,s.jsx)("input",{value:V.label,onChange:X=>S(G,{label:X.target.value}),placeholder:t("inspector.classifierClassLabelPlaceholder"),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-classifier-field",children:[(0,s.jsx)("span",{children:t("inspector.classifierClassName")}),(0,s.jsx)("textarea",{value:V.name,onChange:X=>S(G,{name:X.target.value}),rows:2,placeholder:t("inspector.classifierClassNamePlaceholder")})]})]},V.id))}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:A,disabled:c.length>=tu,children:t("inspector.classifierAddClass")})}),(0,s.jsx)("small",{children:t("inspector.classifierClassesHint")})]}),Ba(),za(),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.temperature")}),(0,s.jsx)("input",{type:"number",min:0,max:2,step:.1,value:T.temperature??"",onChange:V=>ne({temperature:V.target.value===""?void 0:Number(V.target.value)}),disabled:nt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,s.jsx)("input",{value:T.reasoningEffort??"",onChange:V=>ne({reasoningEffort:V.target.value===""?void 0:V.target.value}),disabled:nt?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.maxTokens")}),(0,s.jsx)("input",{type:"number",min:1,step:1,value:T.maxTokens??"",onChange:V=>{let G=V.target.value;if(G===""){ne({maxTokens:void 0});return}let X=Number(G);ne({maxTokens:Number.isFinite(X)?X:void 0})},disabled:nt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),nt?.value.completionParams!==void 0&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.classifierModelHint")})]})},sg=()=>{if(!T||T.kind!=="parameter-extractor")return null;let c=T.parameters??[],x=P=>{ne({parameters:P})},k=(P,V)=>{x(c.map((G,X)=>X===P?{...G,...V}:G))},S=()=>{if(c.length>=nu)return;let P=new Set(c.map(G=>G.name)),V=Sn("param",P,"param");x([...c,{name:V,type:"string",description:t("inspector.extractorParameterDefaultDescription"),required:!1}])},A=P=>{c.length<=1||x(c.filter((V,G)=>G!==P))},_=(P,V)=>{let G=P+V;if(G<0||G>=c.length)return;let X=[...c],[me]=X.splice(P,1);X.splice(G,0,me),x(X)};return(0,s.jsxs)("div",{className:"wfc-extractor-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.extractorHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorQuery")}),(0,s.jsx)("input",{value:T.query??"{{input}}",onChange:P=>ne({query:P.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.extractorQueryHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorInstruction")}),(0,s.jsx)("textarea",{value:T.instruction??"",onChange:P=>ne({instruction:P.target.value}),rows:3,placeholder:t("inspector.extractorInstructionHint")}),(0,s.jsx)("small",{children:t("inspector.extractorInstructionHint")})]}),(0,s.jsxs)("div",{className:"wfc-field wfc-extractor-params",children:[(0,s.jsx)("span",{children:t("inspector.extractorParameters")}),c.length===0?(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.extractorEmpty")}):(0,s.jsx)("div",{className:"wfc-extractor-list",children:c.map((P,V)=>(0,s.jsxs)("div",{className:"wfc-extractor-item",children:[(0,s.jsxs)("div",{className:"wfc-extractor-head",children:[(0,s.jsxs)("strong",{children:[t("inspector.extractorParameters")," ",V+1]}),(0,s.jsxs)("span",{className:"wfc-extractor-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>_(V,-1),disabled:V===0,"aria-label":t("inspector.extractorMoveUp"),title:t("inspector.extractorMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>_(V,1),disabled:V===c.length-1,"aria-label":t("inspector.extractorMoveDown"),title:t("inspector.extractorMoveDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>A(V),disabled:c.length<=1,title:t("inspector.extractorRemoveParameter"),children:t("inspector.extractorRemoveParameter")})]})]}),(0,s.jsxs)("div",{className:"wfc-extractor-row",children:[(0,s.jsxs)("label",{className:"wfc-extractor-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorParameterName")}),(0,s.jsx)("input",{value:P.name,onChange:G=>k(V,{name:G.target.value}),maxLength:30,placeholder:"param",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-extractor-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorParameterType")}),(0,s.jsx)("select",{value:P.type,onChange:G=>{let X=G.target.value;k(V,{type:X,...X==="string"?{}:{options:void 0}})},"aria-label":t("inspector.extractorParameterType"),children:bh.map(G=>(0,s.jsx)("option",{value:G,children:G},G))})]})]}),(0,s.jsxs)("label",{className:"wfc-extractor-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorParameterDescription")}),(0,s.jsx)("textarea",{value:P.description,onChange:G=>k(V,{description:G.target.value}),rows:2,placeholder:t("inspector.extractorParameterDescriptionPlaceholder")})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:P.required===!0,onChange:G=>k(V,{required:G.target.checked})}),(0,s.jsx)("span",{children:t("inspector.extractorParameterRequired")})]}),P.type==="string"&&(0,s.jsxs)("label",{className:"wfc-extractor-field",children:[(0,s.jsx)("span",{children:t("inspector.extractorParameterOptions")}),(0,s.jsx)(Rh,{value:P.options??[],onChange:G=>k(V,{options:G.length>0?G:void 0}),ariaLabel:t("inspector.extractorParameterOptions"),placeholder:t("inspector.extractorParameterOptions")}),(0,s.jsx)("small",{children:t("inspector.extractorParameterOptionsHint")})]})]},V))}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:S,disabled:c.length>=nu,children:t("inspector.extractorAddParameter")})}),(0,s.jsx)("small",{children:t("inspector.extractorParametersHint")})]}),Ba(),za(),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.temperature")}),(0,s.jsx)("input",{type:"number",min:0,max:2,step:.1,value:T.temperature??"",onChange:P=>ne({temperature:P.target.value===""?void 0:Number(P.target.value)}),disabled:nt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,s.jsx)("input",{value:T.reasoningEffort??"",onChange:P=>ne({reasoningEffort:P.target.value===""?void 0:P.target.value}),disabled:nt?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.maxTokens")}),(0,s.jsx)("input",{type:"number",min:1,step:1,value:T.maxTokens??"",onChange:P=>{let V=P.target.value;if(V===""){ne({maxTokens:void 0});return}let G=Number(V);ne({maxTokens:Number.isFinite(G)?G:void 0})},disabled:nt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),nt?.value.completionParams!==void 0&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.extractorModelHint")})]})},ag=()=>{if(!T||T.kind!=="variable-aggregator")return null;let c=T.advancedSettings,x=c?.groupEnabled===!0,k=c?.groups??[],S=T.variables??[],A=`wfc-agg-refs-${y??"none"}`,_=Mi,P=Z=>{ne({variables:Z})},V=Z=>{ne({advancedSettings:{groupEnabled:x,groups:Z}})},G=(Z,ue)=>{V(k.map((M,j)=>j===Z?{...M,...ue}:M))},X=()=>{if(k.length>=iu)return;let Z=new Set(k.map(q=>q.groupName)),ue=k.length+1;for(;Z.has(`Group${ue}`);)ue+=1;let M=new Set(k.map(q=>q.groupId)),j=`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`;for(;M.has(j);)j=`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`;V([...k,{groupId:j,groupName:`Group${ue}`,outputType:"any",variables:[]}])},me=Z=>{k.length<=1||V(k.filter((ue,M)=>M!==Z))},se=Z=>{if(Z){let ue=k;ue.length===0&&(ue=[{groupId:`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,groupName:"Group1",outputType:T.outputType??"any",variables:[...S]}]),ne({advancedSettings:{groupEnabled:!0,groups:ue}})}else{let ue=k[0];ne({advancedSettings:{groupEnabled:!1,groups:k},...ue!==void 0?{variables:[...ue.variables],outputType:ue.outputType}:{}})}},he=(Z,ue,M)=>(0,s.jsxs)("div",{className:"wfc-agg-var-list",children:[Z.map((j,q)=>(0,s.jsxs)("div",{className:"wfc-agg-var-row",children:[(0,s.jsx)("input",{list:A,value:j,onChange:$=>ue(Z.map((le,Ee)=>Ee===q?$.target.value:le)),placeholder:t("inspector.aggregatorVariablePlaceholder"),"aria-label":`${M} ${q+1}`,spellCheck:!1}),(0,s.jsxs)("span",{className:"wfc-agg-var-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>{if(q===0)return;let $=[...Z],[le]=$.splice(q,1);$.splice(q-1,0,le),ue($)},disabled:q===0,"aria-label":t("inspector.aggregatorMoveUp"),title:t("inspector.aggregatorMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>{if(q>=Z.length-1)return;let $=[...Z],[le]=$.splice(q,1);$.splice(q+1,0,le),ue($)},disabled:q===Z.length-1,"aria-label":t("inspector.aggregatorMoveDown"),title:t("inspector.aggregatorMoveDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ue(Z.filter(($,le)=>le!==q)),disabled:Z.length<=1,"aria-label":t("inspector.aggregatorRemoveVariable"),title:t("inspector.aggregatorRemoveVariable"),children:t("inspector.aggregatorRemoveVariable")})]})]},q)),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>ue([...Z,""]),disabled:Z.length>=vh,children:t("inspector.aggregatorAddVariable")})})]});return(0,s.jsxs)("div",{className:"wfc-aggregator-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.aggregatorHint")}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:x,onChange:Z=>se(Z.target.checked)}),(0,s.jsx)("span",{children:t("inspector.aggregatorGroupEnabled")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.aggregatorGroupEnabledHint")}),x?(0,s.jsxs)("div",{className:"wfc-field wfc-aggregator-groups",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorGroups")}),k.length===0&&(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),k.map((Z,ue)=>(0,s.jsxs)("div",{className:"wfc-aggregator-group",children:[(0,s.jsxs)("div",{className:"wfc-aggregator-group-head",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorGroupName")}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>me(ue),disabled:k.length<=1,children:t("inspector.aggregatorGroupRemove")})]}),(0,s.jsx)("input",{value:Z.groupName,onChange:M=>G(ue,{groupName:M.target.value}),maxLength:30,placeholder:"Group1","aria-label":t("inspector.aggregatorGroupName"),spellCheck:!1}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorOutputType")}),(0,s.jsx)("select",{value:Z.outputType,onChange:M=>G(ue,{outputType:M.target.value}),children:ru.map(M=>(0,s.jsx)("option",{value:M,children:M},M))})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorVariables")}),Z.variables.length===0&&(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),he(Z.variables,M=>G(ue,{variables:M}),`${t("inspector.aggregatorVariables")} ${Z.groupName}`)]})]},Z.groupId)),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:X,disabled:k.length>=iu,children:t("inspector.aggregatorAddGroup")})}),(0,s.jsx)("small",{children:t("inspector.aggregatorGroupHint")})]}):(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorOutputType")}),(0,s.jsx)("select",{value:T.outputType??"any",onChange:Z=>ne({outputType:Z.target.value}),children:ru.map(Z=>(0,s.jsx)("option",{value:Z,children:Z},Z))}),(0,s.jsx)("small",{children:t("inspector.aggregatorOutputTypeHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.aggregatorVariables")}),S.length===0&&(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.aggregatorEmpty")}),he(S,P,t("inspector.aggregatorVariables")),(0,s.jsx)("small",{children:t("inspector.aggregatorVariablesHint")})]})]}),(0,s.jsx)("datalist",{id:A,children:_.map(Z=>(0,s.jsx)("option",{value:Z.ref,children:Z.label},Z.ref))})]})},lg=()=>!T||T.kind!=="document-extractor"?null:(0,s.jsxs)("div",{className:"wfc-document-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.documentHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.documentSource")}),(0,s.jsx)("textarea",{value:T.documentSource??"{{input}}",onChange:c=>ne({documentSource:c.target.value}),rows:4,placeholder:"{{input}}",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.documentSourceHint")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.documentFormatsHint")})]}),cg=()=>{if(!T||T.kind!=="list-operator")return null;let c=T.listItemType??"string",x=T.listFilter??{enabled:!1,conditions:[]},k=T.listExtract??{enabled:!1,serial:"1"},S=T.listOrder??{enabled:!1,key:"",direction:"asc"},A=T.listLimit??{enabled:!1,size:10},_=x.conditions??[],P=M=>ne({listFilter:M}),V=M=>ne({listOrder:M}),G=(M,j)=>{P({...x,conditions:_.map((q,$)=>$===M?{...q,...j}:q)})},X=(M,j)=>{let q=_[M];if(!q)return;let $=gu("file",j);G(M,{key:j,...$.includes(q.operator)?{}:{operator:$[0]}})},me=M=>{let j=M==="file"?va.includes(S.key)?S.key:"name":"";ne({listItemType:M,listFilter:{enabled:x.enabled,conditions:[mu(M)]},listOrder:{...S,key:j}})},se=M=>{P({enabled:M,conditions:M&&_.length===0?[mu(c)]:_})},he=()=>{P({...x,conditions:[..._,mu(c)]})},Z=M=>{P({...x,conditions:_.filter((j,q)=>q!==M)})},ue=M=>c==="file"&&ou.includes(M.key)?t("inspector.listFileListPlaceholder"):c==="number"||c==="file"&&M.key==="size"?"3":t("inspector.listConditionValuePlaceholder");return(0,s.jsxs)("div",{className:"wfc-list-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.listHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listSource")}),(0,s.jsx)("input",{value:T.listSource??"{{input}}",onChange:M=>ne({listSource:M.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.listSourceHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listItemType")}),(0,s.jsx)("select",{value:c,onChange:M=>me(M.target.value),children:wh.map(M=>(0,s.jsx)("option",{value:M,children:M},M))}),(0,s.jsx)("small",{children:t("inspector.listItemTypeHint")})]}),(0,s.jsxs)("div",{className:"wfc-list-section",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:x.enabled===!0,onChange:M=>se(M.target.checked)}),(0,s.jsx)("span",{children:t("inspector.listFilterEnabled")})]}),x.enabled&&(0,s.jsxs)(s.Fragment,{children:[_.length===0&&(0,s.jsx)("p",{className:"wfc-output-empty",children:t("inspector.listFilterEmpty")}),(0,s.jsx)("div",{className:"wfc-list-conditions",children:_.map((M,j)=>{let q=gu(c,M.key);return(0,s.jsxs)("div",{className:"wfc-list-condition",children:[c==="file"&&(0,s.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,s.jsx)("span",{children:t("inspector.listFilterKey")}),(0,s.jsx)("select",{value:M.key||"name",onChange:$=>X(j,$.target.value),children:va.map($=>(0,s.jsx)("option",{value:$,children:$},$))})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,s.jsx)("span",{children:t("inspector.listFilterOperator")}),(0,s.jsx)("select",{value:M.operator,onChange:$=>G(j,{operator:$.target.value}),children:q.map($=>(0,s.jsx)("option",{value:$,children:$},$))})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-list-cond-field",children:[(0,s.jsx)("span",{children:t("inspector.listFilterValue")}),c==="boolean"?(0,s.jsxs)("select",{value:M.value,onChange:$=>G(j,{value:$.target.value}),children:[(0,s.jsx)("option",{value:"true",children:"true"}),(0,s.jsx)("option",{value:"false",children:"false"}),M.value!=="true"&&M.value!=="false"&&(0,s.jsx)("option",{value:M.value,children:M.value||"\uFF08\u7A7A\uFF09"})]}):(0,s.jsx)("input",{value:M.value,onChange:$=>G(j,{value:$.target.value}),placeholder:ue(M),spellCheck:!1})]}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action wfc-list-cond-remove",onClick:()=>Z(j),title:t("inspector.listFilterRemove"),children:t("inspector.listFilterRemove")})]},j)})}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:he,children:t("inspector.listFilterAdd")})})]})]}),(0,s.jsxs)("div",{className:"wfc-list-section",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:k.enabled===!0,onChange:M=>ne({listExtract:{...k,enabled:M.target.checked}})}),(0,s.jsx)("span",{children:t("inspector.listExtractEnabled")})]}),k.enabled&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listExtractSerial")}),(0,s.jsx)("input",{value:k.serial,onChange:M=>ne({listExtract:{...k,serial:M.target.value}}),placeholder:"1",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.listExtractHint")})]})]}),(0,s.jsxs)("div",{className:"wfc-list-section",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:S.enabled===!0,onChange:M=>V({...S,enabled:M.target.checked})}),(0,s.jsx)("span",{children:t("inspector.listOrderEnabled")})]}),S.enabled&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-list-order-fields",children:[c==="file"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listOrderKey")}),(0,s.jsx)("select",{value:S.key||"name",onChange:M=>V({...S,key:M.target.value}),children:va.map(M=>(0,s.jsx)("option",{value:M,children:M},M))})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listOrderDirection")}),(0,s.jsxs)("select",{value:S.direction,onChange:M=>V({...S,direction:M.target.value==="desc"?"desc":"asc"}),children:[(0,s.jsx)("option",{value:"asc",children:t("inspector.listOrderAsc")}),(0,s.jsx)("option",{value:"desc",children:t("inspector.listOrderDesc")})]})]})]}),(0,s.jsx)("small",{className:"wfc-list-hint",children:t("inspector.listOrderHint")})]})]}),(0,s.jsxs)("div",{className:"wfc-list-section",children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:A.enabled===!0,onChange:M=>ne({listLimit:{...A,enabled:M.target.checked}})}),(0,s.jsx)("span",{children:t("inspector.listLimitEnabled")})]}),A.enabled&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.listLimitSize")}),(0,s.jsx)("input",{type:"number",min:-1,max:1e5,step:1,value:A.size,onChange:M=>{let j=M.target.value,q=j===""?10:Number(j);ne({listLimit:{...A,size:Number.isFinite(q)?Math.floor(q):10}})}}),(0,s.jsx)("small",{children:t("inspector.listLimitHint")})]})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.listOutputHint")})]})},ug=()=>{if(!T||T.kind!=="iteration")return null;let c=Ve?.id??"",k=(T.bodyOrder??[]).map(_=>d.find(P=>P.id===_)),S=T.errorHandleMode??"terminated",A=t("inspector.iterationItemHint").replace(/<[^>]+>/g,c);return(0,s.jsxs)("div",{className:"wfc-iteration-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationInputHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationInput")}),(0,s.jsx)("textarea",{value:T.iteratorSource??"{{input}}",onChange:_=>ne({iteratorSource:_.target.value}),rows:2,placeholder:"{{input}}",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:T.isParallel===!0,onChange:_=>ne({isParallel:_.target.checked})}),(0,s.jsx)("span",{children:t("inspector.iterationParallel")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationParallelHint")}),T.isParallel===!0&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationParallelNums")}),(0,s.jsx)("input",{type:"number",min:1,max:pu,step:1,value:T.parallelNums??10,onChange:_=>ne({parallelNums:Math.min(pu,Math.max(1,Math.floor(Number(_.target.value)||1)))})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationErrorMode")}),(0,s.jsx)("select",{value:S,onChange:_=>ne({errorHandleMode:_.target.value}),children:_h.map(_=>(0,s.jsx)("option",{value:_,children:t(sN[_])},_))}),(0,s.jsx)("small",{children:t("inspector.iterationErrorModeHint")})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:T.flattenOutput!==!1,onChange:_=>ne({flattenOutput:_.target.checked})}),(0,s.jsx)("span",{children:t("inspector.iterationFlatten")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationFlattenHint")}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationBody")}),(0,s.jsxs)("div",{className:"wfc-iteration-body-list",children:[k.length===0&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.iterationNoBody")}),k.map((_,P)=>{if(!_)return null;let V=_.data;return(0,s.jsxs)("div",{className:"wfc-iteration-body-row",children:[(0,s.jsx)("span",{className:"wfc-iteration-step-index",children:P+1}),(0,s.jsx)("span",{className:"wfc-iteration-step-tag",children:wu[V.kind]}),(0,s.jsx)("span",{className:"wfc-iteration-step-title",title:V.title,children:V.title}),(0,s.jsxs)("span",{className:"wfc-iteration-step-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>Ri(c,String(_.id),-1),disabled:P===0,title:t("inspector.iterationMoveUp"),"aria-label":t("inspector.iterationMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>Ri(c,String(_.id),1),disabled:P===k.length-1,title:t("inspector.iterationMoveDown"),"aria-label":t("inspector.iterationMoveDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>C(String(_.id)),children:t("inspector.iterationEditStep")}),(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn is-danger",onClick:()=>Iu(c,String(_.id)),children:t("inspector.iterationRemoveStep")})]})]},_.id)})]}),(0,s.jsxs)("select",{className:"wfc-iteration-add",value:"",onChange:_=>{let P=_.target.value;P&&Tu(c,P)},children:[(0,s.jsx)("option",{value:"",children:t("inspector.iterationAddStep")}),xa.map(_=>(0,s.jsx)("option",{value:_,children:t(zh[_])},_))]}),(0,s.jsx)("small",{children:t("inspector.iterationBodyHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationOutput")}),(0,s.jsxs)("div",{className:"wfc-iteration-output-row",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationOutputNode")}),(0,s.jsxs)("select",{value:T.outputNodeId??"",onChange:_=>ne({outputNodeId:_.target.value}),disabled:k.length===0,children:[(0,s.jsx)("option",{value:"",children:"\u2014"}),k.map(_=>{if(!_)return null;let P=_.data;return(0,s.jsx)("option",{value:String(_.id),children:P.title},_.id)})]})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.iterationOutputField")}),(0,s.jsx)("input",{value:T.outputField??"text",onChange:_=>ne({outputField:_.target.value}),placeholder:"text",spellCheck:!1})]})]}),(0,s.jsx)("small",{children:t("inspector.iterationOutputFieldHint")}),(0,s.jsx)("small",{children:t("inspector.iterationOutputHint")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:A})]})},dg=()=>{if(!T||T.kind!=="loop")return null;let c=Ve?.id??"",x=T.loopCount??10,k=T.loopVariables??[],S=T.breakConditions??[],A=T.breakLogic??"and",P=(T.bodyOrder??[]).map(j=>d.find(q=>q.id===j)),V=j=>ne({loopVariables:j}),G=j=>ne({breakConditions:j}),X=(j,q)=>{V(k.map(($,le)=>le===j?{...$,...q}:$))},me=(j,q)=>{let $=k[j];if(!$)return;let le=$.value;$.valueType==="constant"&&(q==="number"?le=/^-?(?:\d+\.?\d*|\.\d+)$/.test(le.trim())?le:"0":q==="boolean"?le=le.trim().toLowerCase()==="true"?"true":"false":q==="object"?le=le.trim().startsWith("{")?le:"{}":q.startsWith("array[")?le=le.trim().startsWith("[")?le:"[]":q==="string"&&["0","true","false","{}","[]"].includes(le.trim())&&(le="")),X(j,{varType:q,value:le})},se=(j,q)=>{let $=k[j];if(!$)return;let le=$.value,Ee=/^\{\{\s*(?:input|#[^{}]+#)\s*\}\}$/.test(le.trim());q==="variable"&&!Ee&&(le="{{input}}"),q==="constant"&&Ee&&(le=""),X(j,{valueType:q,value:le})},he=()=>{if(k.length>=20)return;let j=new Set(k.map(le=>le.label)),q=k.length+1,$=`var${q}`;for(;j.has($);)q+=1,$=`var${q}`;V([...k,{label:$,varType:"string",valueType:"constant",value:""}])},Z=(j,q)=>{G(S.map(($,le)=>le===j?{...$,...q}:$))},ue=()=>{if(S.length>=20)return;let j=k[0]?.label;G([...S,{left:j?`{{#nodes.${c}.${j}#}}`:`{{#nodes.${c}.loop_round#}}`,operator:"gte",right:"2"}])},M=t("inspector.loopItemHint").split("LOOPID").join(c);return(0,s.jsxs)("div",{className:"wfc-loop-editor",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopCount")}),(0,s.jsx)("input",{type:"number",min:1,max:au,step:1,value:x,onChange:j=>ne({loopCount:Math.min(au,Math.max(1,Math.floor(Number(j.target.value)||1)))})}),(0,s.jsx)("small",{children:t("inspector.loopCountHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopVariables")}),(0,s.jsx)("div",{className:"wfc-loop-variables",children:k.map((j,q)=>(0,s.jsxs)("div",{className:"wfc-loop-variable",children:[(0,s.jsxs)("div",{className:"wfc-loop-variable-head",children:[(0,s.jsxs)("span",{children:["#",q+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>V(k.filter(($,le)=>le!==q)),children:t("inspector.loopVariableRemove")})]}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopVariableName")}),(0,s.jsx)("input",{value:j.label,onChange:$=>X(q,{label:$.target.value}),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopVariableType")}),(0,s.jsx)("select",{value:j.varType,onChange:$=>me(q,$.target.value),children:kh.map($=>(0,s.jsx)("option",{value:$,children:$},$))})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopVariableMode")}),(0,s.jsxs)("select",{value:j.valueType,onChange:$=>se(q,$.target.value),children:[(0,s.jsx)("option",{value:"constant",children:t("inspector.loopVariableValueConstant")}),(0,s.jsx)("option",{value:"variable",children:t("inspector.loopVariableValueVariable")})]})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-loop-variable-value",children:[(0,s.jsx)("span",{children:t("inspector.loopVariableValue")}),(0,s.jsx)("input",{value:j.value,onChange:$=>X(q,{value:$.target.value}),placeholder:j.valueType==="variable"?"{{input}}":j.varType.startsWith("array[")?"[]":j.varType==="object"?"{}":j.varType==="boolean"?"false":j.varType==="number"?"0":"",spellCheck:!1})]})]})]},`${q}-${j.label}`))}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:he,disabled:k.length>=20,children:t("inspector.loopVariableAdd")}),(0,s.jsx)("small",{children:t("inspector.loopVariablesHint")}),(0,s.jsx)("small",{children:t("inspector.loopVariableUpdateHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopBreak")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.logic")}),(0,s.jsxs)("select",{value:A,onChange:j=>ne({breakLogic:j.target.value==="or"?"or":"and"}),children:[(0,s.jsx)("option",{value:"and",children:t("inspector.logicAnd")}),(0,s.jsx)("option",{value:"or",children:t("inspector.logicOr")})]})]}),S.map((j,q)=>(0,s.jsxs)("div",{className:"wfc-condition",children:[(0,s.jsxs)("div",{className:"wfc-condition-head",children:[(0,s.jsxs)("span",{children:[t("inspector.condition")," ",q+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>G(S.filter(($,le)=>le!==q)),children:t("inspector.remove")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionLeft")}),(0,s.jsx)("input",{value:j.left,onChange:$=>Z(q,{left:$.target.value}),placeholder:"{{#nodes.loop_1.n#}}",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionOperator")}),(0,s.jsx)("select",{value:j.operator,onChange:$=>Z(q,{operator:$.target.value}),children:eu.map($=>(0,s.jsx)("option",{value:$,children:t(`operator.${$}`)},$))})]}),j.operator!=="isEmpty"&&j.operator!=="isNotEmpty"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionRight")}),(0,s.jsx)("input",{value:j.right,onChange:$=>Z(q,{right:$.target.value}),placeholder:"value",spellCheck:!1})]})]},q)),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:ue,disabled:S.length>=20,children:t("inspector.loopBreakAdd")}),(0,s.jsx)("small",{children:t("inspector.loopBreakHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.loopBody")}),(0,s.jsxs)("div",{className:"wfc-iteration-body-list",children:[P.length===0&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.loopNoBody")}),P.map((j,q)=>{if(!j)return null;let $=j.data;return(0,s.jsxs)("div",{className:"wfc-iteration-body-row",children:[(0,s.jsx)("span",{className:"wfc-iteration-step-index",children:q+1}),(0,s.jsx)("span",{className:"wfc-iteration-step-tag",children:wu[$.kind]}),(0,s.jsx)("span",{className:"wfc-iteration-step-title",title:$.title,children:$.title}),(0,s.jsxs)("span",{className:"wfc-iteration-step-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>Ri(c,String(j.id),-1),disabled:q===0,title:t("inspector.iterationMoveUp"),"aria-label":t("inspector.iterationMoveUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>Ri(c,String(j.id),1),disabled:q===P.length-1,title:t("inspector.iterationMoveDown"),"aria-label":t("inspector.iterationMoveDown"),children:"\u2193"}),$.kind!=="loop-end"&&(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn",onClick:()=>C(String(j.id)),children:t("inspector.iterationEditStep")}),(0,s.jsx)("button",{type:"button",className:"wfc-iteration-step-btn is-danger",onClick:()=>Iu(c,String(j.id)),children:t("inspector.iterationRemoveStep")})]})]},j.id)})]}),(0,s.jsxs)("select",{className:"wfc-iteration-add",value:"",onChange:j=>{let q=j.target.value;q&&Tu(c,q)},children:[(0,s.jsx)("option",{value:"",children:t("inspector.iterationAddStep")}),su.map(j=>(0,s.jsx)("option",{value:j,children:t(aN[j])},j))]}),(0,s.jsx)("small",{children:t("inspector.loopBodyHint")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.loopOutputHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:M})]})},pg=()=>{if(!T||T.kind!=="trigger-integration")return null;let c=[],x="";try{c=Object.keys(ci(T.integrationOutputSchema).properties)}catch(A){x=A instanceof Error?A.message:String(A)}let k=!!(T.integrationProviderId||T.integrationProviderType||T.integrationSubscriptionId||T.integrationPluginUniqueIdentifier),S=JSON.stringify({args:{id:l,nodeId:y,eventName:T.integrationEventName?.trim()||"event.received",payload:Kc(T.integrationOutputSchema,T.integrationEventParameters)}},null,2);return(0,s.jsxs)("div",{className:"wfc-loop-editor wfc-integration-editor",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.integrationEventName")}),(0,s.jsx)("input",{value:T.integrationEventName??"",onChange:A=>ne({integrationEventName:A.target.value}),placeholder:t("inspector.integrationEventNamePlaceholder"),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.integrationEventLabel")}),(0,s.jsx)("input",{value:T.integrationEventLabel??"",onChange:A=>ne({integrationEventLabel:A.target.value}),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.integrationProviderName")}),(0,s.jsx)("input",{value:T.integrationProviderName??"",onChange:A=>ne({integrationProviderName:A.target.value}),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.integrationOutputSchema")}),(0,s.jsx)("textarea",{rows:8,value:T.integrationOutputSchema??"",onChange:A=>ne({integrationOutputSchema:A.target.value}),spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.integrationOutputSchemaHint")})]}),x!==""?(0,s.jsxs)("p",{className:"wfc-schedule-error",children:[t("inspector.scheduleInvalid"),"\uFF1A",x]}):(0,s.jsxs)("div",{className:"wfc-integration-fields",children:[(0,s.jsxs)("span",{children:[t("inspector.integrationFields"),":"]}),c.length>0?c.map(A=>(0,s.jsx)("code",{children:A},A)):(0,s.jsx)("small",{children:t("inspector.integrationNoFields")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.integrationEventParameters")}),(0,s.jsx)("textarea",{rows:3,value:T.integrationEventParameters??"",onChange:A=>ne({integrationEventParameters:A.target.value}),placeholder:"{}",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.integrationEventParametersHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.integrationEndpoint")}),(0,s.jsx)("code",{className:"wfc-integration-endpoint",children:"POST /workflow-canvas/integration-event"}),(0,s.jsx)("pre",{className:"wfc-integration-request",children:S}),(0,s.jsx)("small",{children:t("inspector.integrationEndpointHint")})]}),(0,s.jsx)("button",{className:"wfc-btn wfc-human-action is-primary",type:"button",onClick:()=>{Ig()},disabled:E!==null||Yt,children:Yt?t("inspector.integrationTesting"):`\u25B6 ${t("inspector.integrationTest")}`}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.integrationHint")}),k&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.integrationMetadataHint")})]})},fg=()=>{if(!T||T.kind!=="trigger-webhook"||!y)return null;let c=T.webhookMethod??"POST",x=T.webhookContentType??"application/json",k=T.webhookHeaders??[],S=T.webhookParams??[],A=T.webhookBody??[],_=Qc(x),P=$=>ne({webhookHeaders:$}),V=$=>ne({webhookParams:$}),G=$=>ne({webhookBody:$}),X=($,le)=>{let Ee=1;for(;le.has(`${$}${Ee}`);)Ee+=1;return`${$}${Ee}`},me=()=>{if(k.length>=Jc)return;let $=X("X-Custom-",new Set(k.map(le=>le.name)));P([...k,{name:$,required:!1}])},se=()=>{if(S.length>=Gc)return;let $=X("param_",new Set(S.map(le=>le.name)));V([...S,{name:$,type:"string",required:!1}])},he=()=>{if(A.length>=Xc)return;let $=X("field_",new Set(A.map(Ee=>Ee.name))),le=_[0]??"string";G([...A,{name:$,type:le,required:!1}])},Z=$=>{let le=Qc($);ne({webhookContentType:$,webhookBody:A.map(Ee=>le.includes(Ee.type)?Ee:{...Ee,type:le[0]??"string"})})},ue=wa(T),M=Zc(T),j=Oa(`webhook/${encodeURIComponent(l)}/${encodeURIComponent(y)}`),q=JSON.stringify({method:M.method,headers:M.headers,query:M.query,body:c==="GET"||c==="HEAD"?null:M.body},null,2);return(0,s.jsxs)("div",{className:"wfc-loop-editor wfc-webhook-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.webhookHint")}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookMethod")}),(0,s.jsx)("select",{value:c,onChange:$=>ne({webhookMethod:$.target.value}),children:ch.map($=>(0,s.jsx)("option",{value:$,children:$},$))})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookContentType")}),(0,s.jsx)("select",{value:x,onChange:$=>Z($.target.value),children:uh.map($=>(0,s.jsx)("option",{value:$,children:$},$))})]})]}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookStatusCode")}),(0,s.jsx)("input",{type:"number",min:ph,max:fh,value:T.webhookStatusCode??200,onChange:$=>ne({webhookStatusCode:Number($.target.value)})})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:T.webhookAsyncMode!==!1,onChange:$=>ne({webhookAsyncMode:$.target.checked})}),(0,s.jsx)("span",{children:t("inspector.webhookAsyncMode")})]})]}),(0,s.jsxs)("small",{children:[t("inspector.webhookStatusCodeHint")," ",t("inspector.webhookAsyncHint")]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookResponseBody")}),(0,s.jsx)("textarea",{rows:3,value:T.webhookResponseBody??"",onChange:$=>ne({webhookResponseBody:$.target.value}),placeholder:'{"ok": true}',spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.webhookResponseBodyHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookHeaders")}),(0,s.jsx)("div",{className:"wfc-loop-variables",children:k.map(($,le)=>(0,s.jsxs)("div",{className:"wfc-loop-variable",children:[(0,s.jsxs)("div",{className:"wfc-loop-variable-head",children:[(0,s.jsxs)("span",{children:["#",le+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>P(k.filter((Ee,Pe)=>Pe!==le)),children:t("inspector.webhookRemove")})]}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookName")}),(0,s.jsx)("input",{value:$.name,onChange:Ee=>P(k.map((Pe,We)=>We===le?{...Pe,name:Ee.target.value}:Pe)),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:$.required,onChange:Ee=>P(k.map((Pe,We)=>We===le?{...Pe,required:Ee.target.checked}:Pe))}),(0,s.jsx)("span",{children:t("inspector.webhookRequired")})]})]})]},le))}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:me,disabled:k.length>=Jc,children:t("inspector.webhookAddHeader")}),(0,s.jsx)("small",{children:t("inspector.webhookHeadersHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookParams")}),(0,s.jsx)("div",{className:"wfc-loop-variables",children:S.map(($,le)=>(0,s.jsxs)("div",{className:"wfc-loop-variable",children:[(0,s.jsxs)("div",{className:"wfc-loop-variable-head",children:[(0,s.jsxs)("span",{children:["#",le+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>V(S.filter((Ee,Pe)=>Pe!==le)),children:t("inspector.webhookRemove")})]}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookName")}),(0,s.jsx)("input",{value:$.name,onChange:Ee=>V(S.map((Pe,We)=>We===le?{...Pe,name:Ee.target.value}:Pe)),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookType")}),(0,s.jsx)("select",{value:$.type,onChange:Ee=>V(S.map((Pe,We)=>We===le?{...Pe,type:Ee.target.value}:Pe)),children:dh.map(Ee=>(0,s.jsx)("option",{value:Ee,children:Ee},Ee))})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:$.required,onChange:Ee=>V(S.map((Pe,We)=>We===le?{...Pe,required:Ee.target.checked}:Pe))}),(0,s.jsx)("span",{children:t("inspector.webhookRequired")})]})]})]},le))}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:se,disabled:S.length>=Gc,children:t("inspector.webhookAddParam")}),(0,s.jsx)("small",{children:t("inspector.webhookParamsHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookBody")}),(0,s.jsx)("div",{className:"wfc-loop-variables",children:A.map(($,le)=>{let Ee=_.includes($.type)?_:[..._,$.type];return(0,s.jsxs)("div",{className:"wfc-loop-variable",children:[(0,s.jsxs)("div",{className:"wfc-loop-variable-head",children:[(0,s.jsxs)("span",{children:["#",le+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>G(A.filter((Pe,We)=>We!==le)),children:t("inspector.webhookRemove")})]}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookName")}),(0,s.jsx)("input",{value:$.name,onChange:Pe=>G(A.map((We,yr)=>yr===le?{...We,name:Pe.target.value}:We)),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookType")}),(0,s.jsx)("select",{value:$.type,onChange:Pe=>G(A.map((We,yr)=>yr===le?{...We,type:Pe.target.value}:We)),children:Ee.map(Pe=>(0,s.jsx)("option",{value:Pe,children:Pe},Pe))})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:$.required,onChange:Pe=>G(A.map((We,yr)=>yr===le?{...We,required:Pe.target.checked}:We))}),(0,s.jsx)("span",{children:t("inspector.webhookRequired")})]})]})]},le)})}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:he,disabled:A.length>=Xc,children:t("inspector.webhookAddBody")}),(0,s.jsx)("small",{children:t("inspector.webhookBodyHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookOutputFields")}),(0,s.jsx)("div",{className:"wfc-integration-fields",children:ue.map($=>(0,s.jsx)("code",{children:$},$))}),(0,s.jsx)("small",{children:t("inspector.webhookOutputHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookEndpoint")}),(0,s.jsx)("code",{className:"wfc-integration-endpoint",children:j}),(0,s.jsx)("small",{children:t("inspector.webhookEndpointHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookRequestPreview")}),(0,s.jsx)("pre",{className:"wfc-integration-request",children:q})]}),(0,s.jsx)("button",{className:"wfc-btn wfc-human-action is-primary",type:"button",onClick:()=>{Og()},disabled:E!==null||_t,children:_t?t("inspector.webhookTesting"):`\u25B6 ${t("inspector.webhookTest")}`}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.webhookTestResult")}),pt?(0,s.jsxs)("div",{className:"wfc-webhook-response",children:[(0,s.jsx)("strong",{children:`HTTP ${pt.status} ${pt.statusText}`}),(0,s.jsx)("pre",{children:pt.body||"\u2014"})]}):(0,s.jsx)("small",{children:t("inspector.webhookNoResult")})]})]})},mg=()=>{if(!T||T.kind!=="trigger-schedule")return null;let c=ba(),x=T.scheduleMode??c.mode,k=T.scheduleFrequency??c.frequency,S=T.scheduleVisualConfig??c.visualConfig,A=T.scheduleTimezone??c.timezone,_=Bh(T),P=M=>{ne({scheduleVisualConfig:{...S,...M}})},V="",G=[],X="";try{V=Uc(_),G=qc(V,_.timezone,Date.now(),3)}catch(M){X=M instanceof Error?M.message:String(M)}let me=M=>t(`inspector.scheduleWeekday${M.charAt(0).toUpperCase()}${M.slice(1)}`),se=(M,j)=>{let q=j?[...S.weekdays,M]:S.weekdays.filter($=>$!==M);P({weekdays:li.filter($=>q.includes($))})},he=(M,j)=>{let q=S.monthlyDays,$=j?[...q,M]:q.filter(Ee=>Ee!==M),le=[...new Set($.filter(Ee=>typeof Ee=="number"))].sort((Ee,Pe)=>Ee-Pe);P({monthlyDays:[...le,...$.includes("last")?["last"]:[]]})},Z=G.map(M=>{try{return new Date(M).toLocaleString(void 0,{timeZone:_.timezone})}catch{return M}}),ue=t("inspector.scheduleHint").replace("<ID>",y??"<id>");return(0,s.jsxs)("div",{className:"wfc-loop-editor wfc-schedule-editor",children:[(0,s.jsxs)("label",{className:"wfc-schedule-enabled",children:[(0,s.jsx)("input",{type:"checkbox",checked:T.scheduleEnabled!==!1,onChange:M=>ne({scheduleEnabled:M.target.checked})}),(0,s.jsx)("span",{children:t("inspector.scheduleEnabled")})]}),(0,s.jsx)("small",{children:t("inspector.scheduleEnabledHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleMode")}),(0,s.jsxs)("select",{value:x,onChange:M=>ne({scheduleMode:M.target.value==="cron"?"cron":"visual"}),children:[(0,s.jsx)("option",{value:"visual",children:t("inspector.scheduleModeVisual")}),(0,s.jsx)("option",{value:"cron",children:t("inspector.scheduleModeCron")})]})]}),x==="visual"?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleFrequency")}),(0,s.jsx)("select",{value:k,onChange:M=>ne({scheduleFrequency:M.target.value}),children:ga.map(M=>(0,s.jsx)("option",{value:M,children:t(`inspector.scheduleFrequency${M.charAt(0).toUpperCase()}${M.slice(1)}`)},M))})]}),k==="hourly"?(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleOnMinute")}),(0,s.jsx)("input",{type:"number",min:0,max:59,step:1,value:S.onMinute,onChange:M=>P({onMinute:Math.min(59,Math.max(0,Math.floor(Number(M.target.value)||0)))})})]}):(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleTime")}),(0,s.jsx)("input",{value:S.time,onChange:M=>P({time:M.target.value}),placeholder:t("inspector.scheduleTimePlaceholder"),spellCheck:!1})]}),k==="weekly"&&(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleWeekdays")}),(0,s.jsx)("div",{className:"wfc-schedule-checks",children:li.map(M=>(0,s.jsxs)("label",{className:"wfc-schedule-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:S.weekdays.includes(M),onChange:j=>se(M,j.target.checked)}),(0,s.jsx)("span",{children:me(M)})]},M))})]}),k==="monthly"&&(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleMonthlyDays")}),(0,s.jsxs)("div",{className:"wfc-schedule-checks wfc-schedule-month-days",children:[Array.from({length:31},(M,j)=>j+1).map(M=>(0,s.jsxs)("label",{className:"wfc-schedule-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:S.monthlyDays.includes(M),onChange:j=>he(M,j.target.checked)}),(0,s.jsx)("span",{children:M})]},M)),(0,s.jsxs)("label",{className:"wfc-schedule-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:S.monthlyDays.includes("last"),onChange:M=>he("last",M.target.checked)}),(0,s.jsx)("span",{children:"last"})]})]})]})]}):(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleCron")}),(0,s.jsx)("input",{value:T.scheduleCronExpression??"",onChange:M=>ne({scheduleCronExpression:M.target.value}),placeholder:t("inspector.scheduleCronPlaceholder"),spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.scheduleCronHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.scheduleTimezone")}),(0,s.jsx)("input",{value:A,onChange:M=>ne({scheduleTimezone:M.target.value}),placeholder:t("inspector.scheduleTimezonePlaceholder"),spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.scheduleTimezoneHint")})]}),X!==""?(0,s.jsxs)("p",{className:"wfc-schedule-error",children:[t("inspector.scheduleInvalid"),"\uFF1A",X]}):(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("p",{className:"wfc-schedule-preview",children:[(0,s.jsxs)("span",{children:[t("inspector.scheduleCompiled"),":"]})," ",(0,s.jsx)("code",{children:V})]}),(0,s.jsxs)("p",{className:"wfc-schedule-preview",children:[(0,s.jsxs)("span",{children:[t("inspector.scheduleNext"),":"]})," ",Z.length>0?`${Z.join(" \xB7 ")} (${_.timezone})`:t("inspector.scheduleNextNone")]})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:ue})]})},hg=()=>{if(!T||T.kind!=="human-input")return null;let c=T.humanInputs??[],x=T.humanActions??[],k=M=>ne({humanInputs:M}),S=M=>ne({humanActions:M}),A=M=>t(M==="select"?"inspector.humanFieldTypeSelect":M==="file"?"inspector.humanFieldTypeFile":M==="file-list"?"inspector.humanFieldTypeFileList":"inspector.humanFieldTypeParagraph"),_=M=>t(M==="primary"?"inspector.humanActionStylePrimary":M==="accent"?"inspector.humanActionStyleAccent":M==="ghost"?"inspector.humanActionStyleGhost":"inspector.humanActionStyleDefault"),P=()=>{if(c.length>=lu)return;let M=new Set(c.map(Ee=>Ee.name)),j=c.length+1,q=`field_${j}`;for(;M.has(q);)j+=1,q=`field_${j}`;let $=T.formContent??"",le=`{{#$output.${q}#}}`;$.includes(le)||($=`${$}${$!==""&&!$.endsWith(`
`)?`
`:""}${le}
`),ne({humanInputs:[...c,{name:q,type:"paragraph",defaultSource:"constant",defaultValue:""}],formContent:$})},V=(M,j)=>{let q=c[M];if(!q)return;let $=q.name,le=j.name,Ee=T.formContent??"";le!==void 0&&le!==$&&$!==""&&(Ee=Ee.split(`{{#$output.${$}#}}`).join(`{{#$output.${le}#}}`)),ne({humanInputs:c.map((Pe,We)=>We===M?{...Pe,...j}:Pe),formContent:Ee})},G=(M,j)=>{k(c.map((q,$)=>$!==M?q:j==="select"?{...q,type:j,options:q.options&&q.options.length>0?q.options:["\u9009\u9879 1","\u9009\u9879 2"]}:j==="paragraph"?{...q,type:j,defaultSource:q.defaultSource??"constant",defaultValue:q.defaultValue??""}:{...q,type:j}))},X=M=>{let j=c[M];if(!j)return;let q=(T.formContent??"").split(`{{#$output.${j.name}#}}`).join("");ne({humanInputs:c.filter(($,le)=>le!==M),formContent:q})},me=()=>{if(x.length>=cu)return;let M=new Set(x.map($=>$.id)),j=x.length+1,q=`action_${j}`;for(;M.has(q);)j+=1,q=`action_${j}`;S([...x,{id:q,title:`${t("inspector.humanDefaultActionTitle")} ${j}`,buttonStyle:"default"}])},se=(M,j)=>{let q=x[M];q&&(j.id!==void 0&&j.id!==q.id&&g($=>$.map(le=>le.source===y&&le.sourceHandle===q.id?{...le,sourceHandle:j.id}:le)),S(x.map(($,le)=>le===M?{...$,...j}:$)))},he=M=>{let j=x[M];j&&(g(q=>q.filter($=>!($.source===y&&$.sourceHandle===j.id))),S(x.filter((q,$)=>$!==M)))},Z=T.humanTimeout??du,ue=T.humanTimeoutUnit==="day"?"day":"hour";return(0,s.jsxs)("div",{className:"wfc-loop-editor wfc-human-editor",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.humanInputHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanFormContent")}),(0,s.jsx)("textarea",{rows:6,value:T.formContent??"",onChange:M=>ne({formContent:M.target.value}),placeholder:`\u8BF7\u586B\u5199\u4EE5\u4E0B\u5185\u5BB9\uFF1A

{{#$output.name#}}`,spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.humanFormContentHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanFields")}),(0,s.jsx)("div",{className:"wfc-loop-variables",children:c.map((M,j)=>(0,s.jsxs)("div",{className:"wfc-loop-variable",children:[(0,s.jsxs)("div",{className:"wfc-loop-variable-head",children:[(0,s.jsxs)("span",{children:["#",j+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>X(j),children:t("inspector.humanRemoveField")})]}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanFieldName")}),(0,s.jsx)("input",{value:M.name,onChange:q=>V(j,{name:q.target.value}),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanFieldType")}),(0,s.jsx)("select",{value:M.type,onChange:q=>G(j,q.target.value),children:Sh.map(q=>(0,s.jsx)("option",{value:q,children:A(q)},q))})]}),M.type==="paragraph"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanFieldDefaultSource")}),(0,s.jsxs)("select",{value:M.defaultSource??"constant",onChange:q=>V(j,{defaultSource:q.target.value==="variable"?"variable":"constant",...q.target.value==="variable"&&(M.defaultValue??"").trim()===""?{defaultValue:"{{input}}"}:{}}),children:[(0,s.jsx)("option",{value:"constant",children:t("inspector.humanFieldDefaultConstant")}),(0,s.jsx)("option",{value:"variable",children:t("inspector.humanFieldDefaultVariable")})]})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-loop-variable-value",children:[(0,s.jsx)("span",{children:(M.defaultSource??"constant")==="variable"?t("inspector.humanFieldDefaultRef"):t("inspector.humanFieldDefaultValue")}),(0,s.jsx)("input",{value:M.defaultValue??"",onChange:q=>V(j,{defaultValue:q.target.value}),placeholder:(M.defaultSource??"constant")==="variable"?"{{input}}":"",spellCheck:!1})]})]}),M.type==="select"&&(0,s.jsxs)("label",{className:"wfc-field wfc-loop-variable-value",children:[(0,s.jsx)("span",{children:t("inspector.humanFieldOptions")}),(0,s.jsx)("textarea",{rows:3,value:(M.options??[]).join(`
`),onChange:q=>V(j,{options:q.target.value.split(/\r?\n/).map($=>$.trim()).filter($=>$!=="")}),spellCheck:!1})]})]})]},j))}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:P,disabled:c.length>=lu,children:t("inspector.humanAddField")}),(0,s.jsx)("small",{children:t("inspector.humanFieldsHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanActions")}),(0,s.jsx)("div",{className:"wfc-loop-variables",children:x.map((M,j)=>(0,s.jsxs)("div",{className:"wfc-loop-variable",children:[(0,s.jsxs)("div",{className:"wfc-loop-variable-head",children:[(0,s.jsxs)("span",{children:["#",j+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>he(j),children:t("inspector.humanRemoveAction")})]}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanActionId")}),(0,s.jsx)("input",{value:M.id,onChange:q=>se(j,{id:q.target.value}),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanActionTitle")}),(0,s.jsx)("input",{value:M.title,onChange:q=>se(j,{title:q.target.value})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanActionStyle")}),(0,s.jsx)("select",{value:M.buttonStyle??"default",onChange:q=>se(j,{buttonStyle:q.target.value}),children:Nh.map(q=>(0,s.jsx)("option",{value:q,children:_(q)},q))})]})]})]},j))}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:me,disabled:x.length>=cu,children:t("inspector.humanAddAction")}),(0,s.jsx)("small",{children:t("inspector.humanActionsHint")})]}),(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanTimeout")}),(0,s.jsxs)("div",{className:"wfc-loop-variable-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanTimeout")}),(0,s.jsx)("input",{type:"number",min:1,max:uu,step:1,value:Z,onChange:M=>ne({humanTimeout:Math.min(uu,Math.max(1,Math.floor(Number(M.target.value)||1)))})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.humanTimeoutUnit")}),(0,s.jsxs)("select",{value:ue,onChange:M=>ne({humanTimeoutUnit:M.target.value==="day"?"day":"hour"}),children:[(0,s.jsx)("option",{value:"hour",children:t("inspector.humanTimeoutUnitHour")}),(0,s.jsx)("option",{value:"day",children:t("inspector.humanTimeoutUnitDay")})]})]})]}),(0,s.jsx)("small",{children:t("inspector.humanTimeoutHint")})]})]})},gg=c=>t(c==="system"?"inspector.roleSystem":c==="assistant"?"inspector.roleAssistant":"inspector.roleUser"),bg=()=>{if(!T||T.kind!=="llm")return null;let c=ka(T),x=T.jinja2Variables??[],k=c.some(Z=>Z.editionType==="jinja2"),S=Z=>_u(Z),A=Z=>{ne({jinja2Variables:Z.length>0?Z:void 0})},_=Z=>{S([...c,{role:Z,text:""}])},P=(Z,ue)=>{S(c.map((M,j)=>j===Z?{...M,...ue}:M))},V=Z=>{c.length<=1||S(c.filter((ue,M)=>M!==Z))},G=(Z,ue)=>{let M=Z+ue;if(M<0||M>=c.length)return;let j=[...c],[q]=j.splice(Z,1);j.splice(M,0,q),S(j)},X=()=>{let Z=new Set(x.map(ue=>ue.name));A([...x,{name:Sn("var",Z,"var"),value:"{{input}}"}])},me=(Z,ue)=>{A(x.map((M,j)=>j===Z?{...M,value:ue}:M))},se=Z=>{A(x.filter((ue,M)=>M!==Z))},he=(Z,ue)=>{let M=x[Z];if(!M)return;let j=new Set(x.filter(($,le)=>le!==Z).map($=>$.name)),q=Sn(ue,j,M.name);q!==M.name&&ne({promptMessages:c.map($=>$.editionType!=="jinja2"||$.jinja2Text===void 0?$:{...$,jinja2Text:rN($.jinja2Text,M.name,q)}),jinja2Variables:x.map(($,le)=>le===Z?{...$,name:q}:$),systemPrompt:void 0,prompt:void 0})};return(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.promptMessages")}),(0,s.jsx)("div",{className:"wfc-msg-list",children:c.map((Z,ue)=>{let M=Z.editionType==="jinja2";return(0,s.jsxs)("div",{className:"wfc-msg",children:[(0,s.jsxs)("div",{className:"wfc-msg-head",children:[(0,s.jsx)("select",{className:"wfc-msg-role",value:Z.role,"aria-label":t("inspector.messageRole"),onChange:j=>P(ue,{role:j.target.value}),children:gh.map(j=>(0,s.jsx)("option",{value:j,children:gg(j)},j))}),(0,s.jsx)("button",{type:"button",className:`wfc-btn is-ghost wfc-msg-mode${M?" is-active":""}`,"aria-pressed":M,title:t("inspector.jinja2ToggleTitle"),onClick:()=>P(ue,M?{editionType:"text"}:{editionType:"jinja2",jinja2Text:Z.jinja2Text??Z.text}),children:t("inspector.jinja2")}),(0,s.jsxs)("span",{className:"wfc-msg-actions",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>G(ue,-1),disabled:ue===0,"aria-label":t("inspector.moveMessageUp"),title:t("inspector.moveMessageUp"),children:"\u2191"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>G(ue,1),disabled:ue===c.length-1,"aria-label":t("inspector.moveMessageDown"),title:t("inspector.moveMessageDown"),children:"\u2193"}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>V(ue),disabled:c.length<=1,title:t("inspector.removeMessage"),children:t("inspector.removeMessage")})]})]}),(0,s.jsx)("textarea",{value:M?Z.jinja2Text??"":Z.text,onChange:j=>P(ue,M?{jinja2Text:j.target.value}:{text:j.target.value}),rows:Z.role==="system"?3:4,placeholder:M?t("inspector.jinja2Placeholder"):Z.role==="assistant"?t("inspector.roleAssistant"):"{{input}}",spellCheck:!1})]},ue)})}),(0,s.jsxs)("div",{className:"wfc-msg-add",children:[(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>_("system"),children:t("inspector.addSystem")}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>_("user"),children:t("inspector.addUser")}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>_("assistant"),children:t("inspector.addAssistant")})]}),(0,s.jsx)("small",{children:t("inspector.promptMessagesHint")}),k&&(0,s.jsxs)("div",{className:"wfc-jinja2",children:[(0,s.jsxs)("div",{className:"wfc-jinja2-head",children:[(0,s.jsx)("strong",{children:t("inspector.jinja2Vars")}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:X,children:t("inspector.jinja2AddVar")})]}),(0,s.jsx)("small",{children:t("inspector.jinja2ModeHint")}),(0,s.jsx)("small",{children:t("inspector.jinja2VarsHint")}),x.length===0?(0,s.jsx)("div",{className:"wfc-jinja2-empty",children:t("inspector.jinja2NoVars")}):x.map((Z,ue)=>(0,s.jsxs)("div",{className:"wfc-jinja2-row",children:[(0,s.jsx)("input",{value:Z.name,onChange:M=>he(ue,M.target.value),placeholder:t("inspector.jinja2VarNamePlaceholder"),"aria-label":t("inspector.jinja2VarName"),spellCheck:!1}),(0,s.jsx)("input",{value:Z.value,onChange:M=>me(ue,M.target.value),placeholder:t("inspector.jinja2VarValuePlaceholder"),"aria-label":t("inspector.jinja2VarValue"),spellCheck:!1}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-jinja2-remove",onClick:()=>se(ue),title:t("inspector.jinja2RemoveVar"),children:t("inspector.jinja2RemoveVar")})]},ue))]})]})},wg=async()=>{if(!T||T.kind!=="llm"||y===null)return;let c=J.trim();if(c===""){pe(t("inspector.schemaAiDescriptionRequired"));return}let x=y,k=T,S=k.modelSelector?.[0]==="env"?k.modelSelector[1]:void 0,A=S?h.find(se=>se.name===S):void 0;if(S&&!A){pe(t("inspector.modelVariableMissingHint"));return}let _=A?.value.completionParams,P=A?.value.provider??k.provider,V=A?.value.model??k.model,G=_?_.reasoningEffort:k.reasoningEffort,X=_?_.temperature:k.temperature,me=_?_.maxTokens:k.maxTokens;ce(!0),pe(null);try{let se=await ze("generate-schema",{description:c,...P?{provider:P}:{},...V?{model:V}:{},...G?{reasoningEffort:G}:{},...typeof X=="number"?{temperature:X}:{},...typeof me=="number"?{maxTokens:me}:{}},18e4);if(typeof se.schema!="string"||se.schema.trim()==="")throw new Ze("AI \u672A\u8FD4\u56DE JSON Schema","LLM_SCHEMA_GENERATION_FAILED");f(he=>he.map(Z=>Z.id===x?{...Z,data:{...Z.data,structuredOutputSchema:se.schema}}:Z)),Me(),ke.current===x&&(Y("json"),pe(null))}catch(se){ke.current===x&&pe(Ce(se))}finally{ke.current===x&&ce(!1)}},yg=()=>{if(!T||T.kind!=="llm")return null;let c=T.structuredOutputEnabled===!0,x=T.structuredOutputSchema??"",k=null;if(x.trim()==="")k=t("inspector.schemaEmpty");else try{let S=JSON.parse(x);(S===null||typeof S!="object"||Array.isArray(S))&&(k=t("inspector.schemaMustObject"))}catch(S){k=`${t("inspector.schemaInvalidPrefix")}${S instanceof Error?S.message:String(S)}`}return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:c,onChange:S=>{let A=S.target.checked;ne({structuredOutputEnabled:A?!0:void 0,...A&&x.trim()===""?{structuredOutputSchema:Mh}:{}}),A&&Y("fields")}}),(0,s.jsx)("span",{children:t("inspector.structuredOutput")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputHint")}),c&&(0,s.jsxs)("div",{className:"wfc-field",children:[(0,s.jsxs)("div",{className:"wfc-schema-tabs",role:"tablist","aria-label":t("inspector.structuredOutput"),children:[(0,s.jsx)("button",{type:"button",role:"tab","aria-selected":B==="fields",className:`wfc-btn is-ghost ${B==="fields"?"is-active":""}`,onClick:()=>Y("fields"),children:t("inspector.schemaFields")}),(0,s.jsx)("button",{type:"button",role:"tab","aria-selected":B==="json",className:`wfc-btn is-ghost ${B==="json"?"is-active":""}`,onClick:()=>Y("json"),children:t("inspector.schemaJson")}),(0,s.jsx)("button",{type:"button",role:"tab","aria-selected":B==="ai",className:`wfc-btn is-ghost ${B==="ai"?"is-active":""}`,onClick:()=>Y("ai"),children:t("inspector.schemaAi")})]}),B==="fields"?(0,s.jsx)(yN,{schemaText:x,onChange:S=>ne({structuredOutputSchema:S}),t}):B==="json"?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("textarea",{className:"wfc-code-input",value:x,onChange:S=>ne({structuredOutputSchema:S.target.value}),rows:12,spellCheck:!1,placeholder:Mh}),k!==null&&(0,s.jsx)("p",{className:"wfc-schema-error",children:k})]}):(0,s.jsxs)("div",{className:"wfc-schema-ai",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiHint")}),(0,s.jsx)("textarea",{value:J,onChange:S=>ie(S.target.value),rows:4,placeholder:t("inspector.schemaAiPlaceholder"),"aria-label":t("inspector.schemaAiDescription")}),Se!==null&&(0,s.jsx)("p",{className:"wfc-schema-error",children:Se}),(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn",disabled:re||J.trim()==="",onClick:()=>{wg()},children:t(re?"inspector.schemaAiGenerating":"inspector.schemaAiGenerate")})}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiResultHint")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputResultHint")})]})]})},vg=c=>{if(!T||y===null)return;let x=()=>{g(k=>k.filter(S=>!(S.source===y&&S.sourceHandle==="fail-branch")))};if(c==="none"){x(),ne({errorStrategy:void 0,defaultValues:void 0});return}if(c==="default-value"){x();let k=T.defaultValues,S=k&&k.length>0?k:fu(T.kind);ne({errorStrategy:"default-value",defaultValues:S});return}ne({errorStrategy:"fail-branch",defaultValues:void 0})},gr=c=>{if(!T)return;let x=T.retryConfig??{enabled:!1,maxRetries:Kt.maxRetries,retryIntervalMs:Kt.retryIntervalMs};ne({retryConfig:{...x,...c}})},xg=()=>{if(!T||!Dh.includes(T.kind))return null;let c=T.retryConfig,x=c?.enabled===!0,k=c?.exponentialBackoff,S=T.errorStrategy??"none",A=T.defaultValues,_=A&&A.length>0?A:S==="default-value"?fu(T.kind):[],P=X=>ne({defaultValues:X}),V=(X,me)=>{P(_.map((se,he)=>he===X?{...se,...me}:se))},G=X=>{gr({exponentialBackoff:{enabled:k?.enabled??!0,multiplier:k?.multiplier??Kt.backoffMultiplier,maxIntervalMs:k?.maxIntervalMs??Kt.backoffMaxIntervalMs,...X}})};return(0,s.jsxs)("div",{className:"wfc-error-editor",children:[(0,s.jsx)("div",{className:"wfc-error-title",children:t("inspector.errorHandling")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryHint")}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:x,onChange:X=>{let me=X.target.checked;gr(me?{enabled:!0,maxRetries:c?.maxRetries??Kt.maxRetries,retryIntervalMs:c?.retryIntervalMs??Kt.retryIntervalMs,...k?{exponentialBackoff:k}:{}}:{enabled:!1})}}),(0,s.jsx)("span",{children:t("inspector.retryOnFailure")})]}),x&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-error-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.retryMax")}),(0,s.jsx)("input",{type:"number",min:1,max:10,step:1,value:c?.maxRetries??Kt.maxRetries,onChange:X=>gr({maxRetries:Sa(X.target.value,1,10,c?.maxRetries??Kt.maxRetries)})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.retryInterval")}),(0,s.jsx)("input",{type:"number",min:100,max:5e3,step:100,value:c?.retryIntervalMs??Kt.retryIntervalMs,onChange:X=>gr({retryIntervalMs:Sa(X.target.value,100,5e3,c?.retryIntervalMs??Kt.retryIntervalMs)})})]})]}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:k?.enabled===!0,onChange:X=>G({enabled:X.target.checked})}),(0,s.jsx)("span",{children:t("inspector.retryBackoff")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryBackoffHint")}),k?.enabled===!0&&(0,s.jsxs)("div",{className:"wfc-error-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.retryMultiplier")}),(0,s.jsx)("input",{type:"number",min:1,max:10,step:.1,value:k.multiplier,onChange:X=>G({multiplier:Ph(X.target.value,1,10,k.multiplier)})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.retryMaxInterval")}),(0,s.jsx)("input",{type:"number",min:100,max:6e5,step:100,value:k.maxIntervalMs,onChange:X=>G({maxIntervalMs:Sa(X.target.value,100,6e5,k.maxIntervalMs)})})]})]})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.errorStrategy")}),(0,s.jsxs)("select",{value:S,onChange:X=>vg(X.target.value),children:[(0,s.jsx)("option",{value:"none",children:t("inspector.errorStrategyNone")}),(0,s.jsx)("option",{value:"default-value",children:t("inspector.errorStrategyDefault")}),(0,s.jsx)("option",{value:"fail-branch",children:t("inspector.errorStrategyFailBranch")})]})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.errorHandlingHint")}),S==="fail-branch"&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.failBranchHint")}),S==="default-value"&&(0,s.jsxs)("div",{className:"wfc-error-defaults",children:[(0,s.jsx)("div",{className:"wfc-error-subtitle",children:t("inspector.defaultValues")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValuesHint")}),_.map((X,me)=>(0,s.jsxs)("div",{className:"wfc-error-default-row",children:[T.kind==="code"?(0,s.jsx)("input",{value:X.key,placeholder:t("inspector.defaultValueKeyPlaceholder"),"aria-label":t("inspector.defaultValueKey"),onChange:se=>V(me,{key:se.target.value.slice(0,80)})}):(0,s.jsx)("span",{className:"wfc-error-default-key",children:X.key}),T.kind==="code"?(0,s.jsx)("select",{value:X.type,"aria-label":t("inspector.defaultValueType"),onChange:se=>V(me,{type:se.target.value}),children:eN.map(se=>(0,s.jsx)("option",{value:se,children:se},se))}):(0,s.jsx)("span",{className:"wfc-error-default-type",children:X.type}),(0,s.jsx)("input",{value:X.value,"aria-label":`${t("inspector.defaultValueValue")} ${X.key}`,onChange:se=>V(me,{value:se.target.value.slice(0,2e4)})}),T.kind==="code"&&(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-error-default-remove",onClick:()=>P(_.filter((se,he)=>he!==me)),children:t("inspector.defaultValueRemove")})]},`${X.key}-${me}`)),T.kind==="code"&&(0,s.jsx)("div",{className:"wfc-msg-add",children:(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>P([..._,{key:"",type:"string",value:""}]),children:t("inspector.defaultValueAdd")})}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValueErrorsHint")})]})]})},kg=()=>{if(!Da)return null;let c=Zo!==null&&h.some(_=>_.id===Zo)?Zo:h[0]?.id??null,x=c!==null?h.find(_=>_.id===c)??null:null,k=x&&x.value.provider&&x.value.model?`${x.value.provider}\0${x.value.model}`:"",S=new Map;for(let _ of Q){let P=S.get(_.provider)??[];P.push(_),S.set(_.provider,P)}let A=x?Q.some(_=>_.provider===x.value.provider&&_.model===x.value.model):!1;return(0,s.jsx)("div",{className:"wfc-monitor-backdrop wfc-env-backdrop",role:"presentation",onClick:Eu,children:(0,s.jsxs)("div",{className:"wfc-monitor wfc-env-modal",role:"dialog","aria-modal":"true","aria-label":t("env.title"),onClick:_=>_.stopPropagation(),children:[(0,s.jsxs)("div",{className:"wfc-monitor-head",children:[(0,s.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,s.jsx)("strong",{children:t("env.title")}),(0,s.jsx)("span",{children:t("env.subtitle")})]}),(0,s.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Eu,children:t("env.close")})})]}),(0,s.jsxs)("div",{className:"wfc-env-body",children:[(0,s.jsxs)("aside",{className:"wfc-env-list",children:[h.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")}):h.map(_=>(0,s.jsxs)("button",{type:"button",className:`wfc-env-item${c===_.id?" is-active":""}`,onClick:()=>Un(_.id),children:[(0,s.jsx)("strong",{children:_.name}),(0,s.jsxs)("small",{children:[_.value.provider," / ",_.value.model]})]},_.id)),(0,s.jsx)("button",{type:"button",className:"wfc-btn",onClick:eg,children:t("env.new")})]}),(0,s.jsx)("div",{className:"wfc-env-form",children:x?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.name")}),(0,s.jsx)("input",{value:x.name,onChange:_=>ng(x.id,_.target.value),placeholder:t("env.namePlaceholder"),spellCheck:!1}),(0,s.jsx)("small",{children:t("env.nameHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.model")}),(0,s.jsxs)("select",{value:k,onChange:_=>{let P=_.target.value;if(P==="")return;let[V,...G]=P.split("\0");Cu(x.id,X=>({...X,provider:V,model:G.join("\0")}))},children:[k===""&&(0,s.jsx)("option",{value:"",children:t("env.modelPlaceholder")}),x.value.provider&&x.value.model&&!A&&(0,s.jsxs)("option",{value:k,children:[x.value.provider," / ",x.value.model]}),Array.from(S.entries()).map(([_,P])=>(0,s.jsx)("optgroup",{label:_,children:P.map(V=>(0,s.jsx)("option",{value:`${V.provider}\0${V.model}`,children:V.name&&V.name!==V.model?`${V.name} (${V.model})`:V.model},`${V.provider}\0${V.model}`))},_))]}),k===""&&(0,s.jsx)("small",{className:"wfc-schema-error",children:t("env.modelMissing")})]}),(0,s.jsxs)("div",{className:"wfc-error-grid",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.temperature")}),(0,s.jsx)("input",{type:"number",min:0,max:2,step:.1,value:x.value.completionParams?.temperature??"",onChange:_=>{let P=_.target.value;Fa(x.id,{temperature:P===""?void 0:Ph(P,0,2,x.value.completionParams?.temperature??0)})},placeholder:"\u2014"})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.maxTokens")}),(0,s.jsx)("input",{type:"number",min:1,step:1,value:x.value.completionParams?.maxTokens??"",onChange:_=>{let P=_.target.value;Fa(x.id,{maxTokens:P===""?void 0:Sa(P,1,1e6,x.value.completionParams?.maxTokens??1)})},placeholder:"\u2014"})]})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.reasoningEffort")}),(0,s.jsx)("input",{value:x.value.completionParams?.reasoningEffort??"",onChange:_=>{let P=_.target.value;Fa(x.id,{reasoningEffort:P.trim()===""?void 0:P.slice(0,100)})},placeholder:"off / low / high / max",spellCheck:!1})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("env.completionHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("env.description")}),(0,s.jsx)("input",{value:x.description??"",onChange:_=>Zh(x.id,{description:_.target.value.slice(0,500)}),maxLength:500})]}),(0,s.jsxs)("div",{className:"wfc-env-danger-row",children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("env.deleteHint")}),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-danger",onClick:()=>tg(x.id),children:t("env.delete")})]})]}):(0,s.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")})})]})]})})},br=(0,H.useCallback)(c=>{y!==null&&(f(x=>x.map(k=>{if(k.id!==y)return k;let S=k.data;return{...k,data:{...k.data,conditions:c([...S.conditions??[]])}}})),Me())},[Me,y,f]),Di=(0,H.useCallback)(c=>{y!==null&&(f(x=>x.map(k=>{if(k.id!==y)return k;let S=k.data;return{...k,data:{...k.data,assignments:c([...S.assignments??[]])}}})),Me())},[Me,y,f]),Pi=(0,H.useCallback)(c=>{y!==null&&(f(x=>x.map(k=>{if(k.id!==y)return k;let S=k.data;return{...k,data:{...k.data,headers:c([...S.headers??[]])}}})),Me())},[Me,y,f]),wr=(0,H.useCallback)((c,x)=>{let k=new Set(c);for(let S of d)S.containerId&&k.has(String(S.containerId))&&k.add(String(S.id));k.size!==0&&(f(S=>S.filter(A=>!k.has(String(A.id))).map(A=>{let _=A.data;if(_.kind!=="iteration"&&_.kind!=="loop")return A;let P=(_.bodyOrder??[]).filter(G=>!k.has(G));if(_.kind==="loop")return{...A,data:{..._,bodyOrder:P}};let V=_.outputNodeId??"";return(k.has(V)||!P.includes(V))&&(V=P[P.length-1]??""),{...A,data:{..._,bodyOrder:P,outputNodeId:V}}})),g(S=>S.filter(A=>!k.has(String(A.source))&&!k.has(String(A.target)))),C(S=>S!==null&&k.has(S)?x??null:S),Me())},[Me,d,g,f]),Sg=(0,H.useCallback)(()=>{y!==null&&wr([y],Ve?.containerId??null)},[wr,y,Ve]),Tu=(0,H.useCallback)((c,x)=>{let k=d.find(X=>X.id===c),S=k?k.data:null;if(!k||!S||S.kind!=="iteration"&&S.kind!=="loop"||!(S.kind==="loop"?su:xa).includes(x))return;let _=new Set;for(let X of d){let me=X.data;for(let se of me.outputs??[])_.add(se.name)}let P=Sn("output",_,"output"),G={...Vh(x,{x:0,y:0},{start:t("palette.start"),triggerSchedule:t("palette.triggerSchedule"),triggerIntegration:t("palette.triggerIntegration"),triggerWebhook:t("palette.triggerWebhook"),llm:t("palette.llm"),end:t("palette.end"),answer:t("palette.answer"),template:t("palette.template"),ifElse:t("palette.ifElse"),assigner:t("palette.assigner"),code:t("palette.code"),http:t("palette.http"),agent:t("palette.agent"),tool:t("palette.tool"),iteration:t("palette.iteration"),loop:t("palette.loop"),loopEnd:t("palette.loopEnd"),humanInput:t("palette.humanInput"),classifier:t("palette.questionClassifier"),extractor:t("palette.parameterExtractor"),aggregator:t("palette.aggregator"),documentExtractor:t("palette.documentExtractor"),listOperator:t("palette.listOperator"),classLabel:t("inspector.classifierDefaultLabel"),knowledge:t("palette.knowledge"),input:t("run.defaultInput")},P),containerId:c};f(X=>[...X.map(me=>{if(me.id!==c)return me;let se=me.data;if(se.kind!=="iteration"&&se.kind!=="loop")return me;let he=se.bodyOrder??[],Z={...se,bodyOrder:[...he,G.id]};if(se.kind==="iteration"){let ue=se.outputNodeId??"";Z.outputNodeId=ue!==""&&he.includes(ue)?ue:G.id}return{...me,data:Z}}),G]),Me()},[Me,d,f,t]),Ri=(0,H.useCallback)((c,x,k)=>{f(S=>S.map(A=>{if(A.id!==c)return A;let _=A.data;if(_.kind!=="iteration"&&_.kind!=="loop")return A;let P=[..._.bodyOrder??[]],V=P.indexOf(x),G=V+k;if(V<0||G<0||G>=P.length)return A;let[X]=P.splice(V,1);return P.splice(G,0,X),{...A,data:{..._,bodyOrder:P}}})),Me()},[Me,f]),Iu=(0,H.useCallback)((c,x)=>{wr([x],c)},[wr]),go=(0,H.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:d.map(c=>({id:String(c.id),type:c.data.kind,position:{x:c.position?.x??0,y:c.position?.y??0},data:{...c.data},...c.containerId?{containerId:String(c.containerId)}:{}})),edges:p.map(c=>({id:String(c.id),source:String(c.source),target:String(c.target),sourceHandle:typeof c.sourceHandle=="string"?c.sourceHandle:null,targetHandle:typeof c.targetHandle=="string"?c.targetHandle:null}))},environmentVariables:JSON.parse(JSON.stringify(h??[]))}}),[p,h,o,d]),Ce=(0,H.useCallback)(c=>c instanceof Ze?c.code?`${c.message}\uFF08${c.code}\uFF09`:c.message:c instanceof Error?c.message:String(c),[]),Ng=(0,H.useCallback)(async()=>{if(E===null){O("save"),ae(null);try{let c=await ze("save",{workflow:go(),id:l},6e4);oe(c.savedAt),a(c.apps),u(c.id),D(!1),Ae(t("status.saved"))}catch(c){ae(Ce(c))}finally{O(null)}}},[E,l,Ce,t,go]),bo=(0,H.useCallback)(c=>{Ne(c),Re({...c.defaults??{}}),ot(x=>({...x,[c.nodeId]:"waiting"})),Ae(t("run.awaitingHuman"))},[t]),dn=(0,H.useCallback)(async()=>{try{let x=(await ze("human-pending",{id:l},3e4)).pauses??[];ct(x.length),x.length>0?bo(x[0]):(Ne(null),Re({}))}catch{}},[l,bo]),_g=(0,H.useCallback)(async()=>{if(E===null&&!(R&&!window.confirm(t("run.confirmReload")))){O("load"),ae(null),Ae(t("status.loading"));try{let c=await ze("bootstrap",{},6e4);mt(c.workflow),c.apps&&a(c.apps),(c.activeId??c.appId)&&u(c.activeId??c.appId??"default"),oe(c.savedAt),te(c.model),I(c.models??[]),F(c.tools??[]),we(c.warning??null),D(!1),Ae(""),dn()}catch(c){ae(Ce(c)),Ae("")}finally{O(null)}}},[mt,E,R,Ce,dn,t]),pn=(0,H.useCallback)(async()=>{try{let x=(await ze("run-history",{id:l,limit:20},3e4)).runs??[];Nn(x),x.length===0&&Mt(!1)}catch{}},[l]);(0,H.useEffect)(()=>{if(!v)return;let c=!0;return ze("run-history",{id:l,limit:20},3e4).then(x=>{if(!c)return;let k=x.runs??[];Nn(k),k.length===0&&Mt(!1)}).catch(()=>{c&&Nn([])}),()=>{c=!1}},[l,v]),(0,H.useEffect)(()=>{v&&dn()},[l,v,dn]),(0,H.useEffect)(()=>{ke.current=y,ie(""),pe(null),ce(!1),wt(null)},[y]),(0,H.useEffect)(()=>()=>{Kn.current?.abort()},[]);let Cn=(0,H.useCallback)(async(c,x,k)=>{if(E!==null)return;let S=k!==void 0,A=new AbortController;Kn.current=A,O("run"),ae(null),S?(un(null),ut(!0)):(xe(null),de(null),ot({}),un(c??null),Ne(null),Re({})),Mt(!1),cn(null);let _=c?.kind==="single"?"Single":"To";Ae(S?t("status.resumingHuman"):c?`${t(`status.running${_}`)}\u300C${c.title}\u300D`:t("status.running"));try{let P=go(),V=P.workflow.graph.nodes.find(se=>se.type==="start"),G={result:null,pause:null},X=k?"human-resume-stream":"run-stream",me=k?{pauseId:k.pauseId,actionId:k.actionId,values:k.values}:{workflow:P,id:l,input:x??V?.data.input??"",...c?c.kind==="single"?{onlyNodeId:c.nodeId}:{stopAtNodeId:c.nodeId}:{}};if(await cN(X,me,se=>{if(se.type==="run-start")S?de(he=>he??{startedAt:se.at,nodes:[],tokens:{},reasoning:{},retries:{}}):(de({startedAt:se.at,nodes:[],tokens:{},reasoning:{},retries:{}}),ot({}));else if(se.type==="node-start")ot(he=>({...he,[se.nodeId]:"running"})),de(he=>{let Z=he??{startedAt:Date.now(),nodes:[],tokens:{},reasoning:{},retries:{}};return{...Z,nodes:[...Z.nodes,{nodeId:se.nodeId,nodeType:se.nodeType,title:se.title,index:se.index,status:"running"}]}});else if(se.type==="node-token")de(he=>he&&{...he,tokens:{...he.tokens,[se.nodeId]:(he.tokens[se.nodeId]??"")+se.delta}});else if(se.type==="node-reasoning")de(he=>he&&{...he,reasoning:{...he.reasoning,[se.nodeId]:(he.reasoning[se.nodeId]??"")+se.delta}});else if(se.type==="node-retry")ot(he=>({...he,[se.nodeId]:"running"})),de(he=>he&&{...he,tokens:{...he.tokens,[se.nodeId]:""},reasoning:{...he.reasoning,[se.nodeId]:""},retries:{...he.retries??{},[se.nodeId]:{attempt:se.attempt,maxRetries:se.maxRetries,message:se.error.message}}});else if(se.type==="node-end"){let he=se.step.fallback==="fail-branch";ot(Z=>({...Z,[se.nodeId]:he?"error":"done"})),de(Z=>{if(!Z)return Z;let ue={...Z.tokens};return se.step.fallback==="fail-branch"?ue[se.nodeId]="":se.step.fallback==="default-value"&&(ue[se.nodeId]=se.step.output),{...Z,...se.step.fallback?{reasoning:{...Z.reasoning,[se.nodeId]:""}}:{},tokens:ue,nodes:Z.nodes.map(M=>M.nodeId===se.nodeId?{...M,status:he?"error":"done"}:M)}})}else se.type==="run-paused"?(G.pause=se.pause,bo(se.pause),de(he=>he&&{...he,nodes:he.nodes.map(Z=>Z.nodeId===se.pause.nodeId?{...Z,status:"waiting"}:Z)})):se.type==="run-end"&&(G.result=se.result,ot(he=>{let Z={...he};for(let ue of Object.keys(Z))Z[ue]==="running"&&(Z[ue]="done");return Z}),xe(se.result),Ne(null),Re({}))},6e5,A.signal),G.pause)Ae(t("run.awaitingHuman"));else{if(!G.result)throw new Ze("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");Ae(c?`${t(`status.ran${_}`)}\u300C${c.title}\u300D`:t("status.done")),Ne(null),Re({}),de(null)}}catch(P){if(ae(A.signal.aborted?t("run.cancelled"):Ce(P)),Ae(""),de(null),k)try{((await ze("human-pending",{id:l},3e4)).pauses??[]).some(X=>X.pauseId===k.pauseId)||(Ne(null),Re({}))}catch{}ot(V=>{let G={...V};for(let X of Object.keys(G))G[X]==="running"&&(G[X]="error");return G})}finally{Kn.current===A&&(Kn.current=null),O(null),ut(!1),c||(A.signal.aborted?window.setTimeout(()=>{pn()},800):pn())}},[E,l,Ce,pn,bo,t,go]),Eg=(0,H.useCallback)(()=>{Cn()},[Cn]),Cg=(0,H.useCallback)(c=>{if(!ve||E!==null||Xe)return;if(ve.actions.length===0){ae(t("run.humanNoActions"));return}let x={};for(let k of ve.inputs){let S=Ie[k.name]??"";if(k.type==="select"&&S===""){ae(`${t("run.humanFieldInvalid")}\uFF1A${k.name}`);return}x[k.name]=S}ae(null),Cn(void 0,void 0,{pauseId:ve.pauseId,actionId:c,values:x})},[E,Cn,ve,Xe,Ie,t]),Tg=(0,H.useCallback)(async()=>{if(!(!ve||E!==null||Xe)){ut(!0),ae(null);try{await ze("human-cancel",{pauseId:ve.pauseId},3e4),Ne(null),Re({}),de(null),ot({}),ct(0),Ae(t("run.humanCancelled")),dn()}catch(c){ae(Ce(c))}finally{ut(!1)}}},[E,Ce,ve,Xe,dn,t]),Ig=(0,H.useCallback)(async()=>{if(!(!y||!T||T.kind!=="trigger-integration"||E!==null||Yt)){Jt(!0),ae(null),Ae(t("status.integrationTesting")),Mt(!1),cn(null),un(null),ot({}),xe(null),de(null),Ne(null),Re({});try{let c=await ze("integration-event",{id:l,nodeId:y,eventName:T.integrationEventName?.trim()||void 0,payload:Kc(T.integrationOutputSchema,T.integrationEventParameters)},6e5);c.result.paused?(bo(c.result.paused),xe(null),de(null)):(xe(c.result),de(null),Ne(null),Re({}),Ae(t("run.integrationFired")),pn())}catch(c){ae(Ce(c)),Ae("")}finally{Jt(!1)}}},[E,l,Ce,Yt,pn,T,y,bo,t]),Og=(0,H.useCallback)(async()=>{if(!(!y||!T||T.kind!=="trigger-webhook"||E!==null||_t)){dt(!0),ae(null),Ae(t("status.webhookTesting")),wt(null),Mt(!1),cn(null),un(null),ot({}),xe(null),de(null),Ne(null),Re({});try{let c=await lN(l,y,T);if(wt(c),c.status>=200&&c.status<400?Ae(t("run.webhookFired")):Ae(""),pn(),dn(),T.webhookAsyncMode!==!1)for(let x of[400,1200,3e3,6e3,12e3,3e4])window.setTimeout(()=>{pn(),dn()},x)}catch(c){ae(Ce(c)),Ae("")}finally{dt(!1)}}},[E,l,Ce,pn,dn,T,y,t,_t]),Ag=(0,H.useCallback)(()=>{!Ve||!T||E!==null||Cn({nodeId:Ve.id,title:T.title||Ve.id,kind:"to"})},[E,Cn,T,Ve]),Mg=(0,H.useCallback)(()=>{if(!Ve||!T||E!==null)return;let c=d.find(k=>k.data.kind==="start"),x=c?c.data:null;hi(x?.input??""),po(!0)},[E,d,T,Ve]),Ou=(0,H.useCallback)(()=>po(!1),[]),Dg=(0,H.useCallback)(()=>{!Ve||!T||(po(!1),Cn({nodeId:Ve.id,title:T.title||Ve.id,kind:"single"},Qo))},[Cn,T,Ve,Qo]);(0,H.useEffect)(()=>{if(!Xo)return;let c=x=>{x.key==="Escape"&&po(!1)};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[Xo]);let Au=(0,H.useCallback)(()=>{Kn.current?.abort()},[]),ja=(0,H.useCallback)(async()=>{wi(!0),vi(null);try{let c=await ze("monitor",{limit:20},3e4);Pa(c)}catch(c){vi(Ce(c))}finally{wi(!1)}},[Ce]),Pg=(0,H.useCallback)(()=>{tr(!0),ja()},[ja]),Mu=(0,H.useCallback)(()=>{tr(!1)},[]);(0,H.useEffect)(()=>{if(!er)return;let c=x=>{x.key==="Escape"&&tr(!1)};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[er]);let $i=(0,H.useCallback)(async c=>{ir(!0),Be(null);try{let x=await ze("knowledge-get",{id:c},3e4);qn(x.base)}catch(x){Be(Ce(x)),qn(null)}finally{ir(!1)}},[Ce]),Pt=(0,H.useCallback)(async c=>{Si(!0),Be(null);try{let k=(await ze("knowledge-list",{},3e4)).bases??[];Ra(k),Ci(k);let S=c&&k.some(A=>A.id===c)?c:k[0]?.id??null;rr(S),Wn(null),S?await $i(S):(qn(null),ir(!1))}catch(x){Be(Ce(x))}finally{Si(!1)}},[Ce,$i]);(0,H.useEffect)(()=>{if(!v||!y||T?.kind!=="knowledge-retrieval")return;let c=!0;return ze("knowledge-list",{},3e4).then(x=>{c&&Ci(x.bases??[])}).catch(()=>{}),()=>{c=!1}},[v,y,T?.kind]);let Du=(0,H.useCallback)(()=>{or(!0),Be(null),Wn(null),Pt()},[Pt]),Pu=(0,H.useCallback)(()=>or(!1),[]),Rg=(0,H.useCallback)(c=>{rr(c),Wn(null),Be(null),$i(c)},[$i]);(0,H.useEffect)(()=>{if(!nr)return;let c=x=>{x.key==="Escape"&&or(!1)};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[nr]);let $g=(0,H.useCallback)(async()=>{if(Qe)return;let c=ar.trim();if(c===""){Be(t("kb.nameRequired"));return}Et("create"),Be(null);try{let x=await ze("knowledge-create",{name:c,description:lr.trim()},3e4);Ni(""),_i(""),await Pt(x.base.id)}catch(x){Be(Ce(x))}finally{Et(null)}},[Ce,Qe,lr,ar,Pt,t]),Hg=(0,H.useCallback)(async()=>{if(!(!Le||Qe)&&window.confirm(t("kb.kbDeleteConfirm"))){Et("delete-kb"),Be(null);try{await ze("knowledge-delete",{id:Le.id},3e4),qn(null),Wn(null),await Pt()}catch(c){Be(Ce(c))}finally{Et(null)}}},[Ce,Qe,Le,Pt,t]),Lg=(0,H.useCallback)(async()=>{if(!Le||Qe)return;let c=dr.trim();if(c===""){Be(t("kb.textRequired"));return}Et("add-doc"),Be(null);try{await ze("knowledge-add-doc",{kbId:Le.id,title:cr.trim(),text:c},6e4),ur(""),mo(""),await Pt(Le.id)}catch(x){Be(Ce(x))}finally{Et(null)}},[Ce,Qe,Le,dr,cr,Pt,t]),Vg=(0,H.useCallback)(async c=>{let x=c.target.files?.[0];if(c.target.value="",!!x){Be(null);try{let k=await x.text();if(k.trim()===""){Be(t("kb.fileEmpty"));return}if(k.length>3e5){Be(t("kb.fileTooLarge"));return}ur(S=>S.trim()!==""?S:x.name.replace(/\.[^.]+$/,"").slice(0,120)),mo(k)}catch{Be(t("kb.fileReadFailed"))}}},[t]),Fg=(0,H.useCallback)(async c=>{if(!(!Le||Qe)&&window.confirm(t("kb.docDeleteConfirm"))){Et("delete-doc"),Be(null);try{await ze("knowledge-delete-doc",{kbId:Le.id,docId:c},3e4),await Pt(Le.id)}catch(x){Be(Ce(x))}finally{Et(null)}}},[Ce,Qe,Le,Pt,t]),zg=(0,H.useCallback)(async()=>{if(!Le||Qe)return;let c=pr.trim();if(c===""){Be(t("kb.queryRequired"));return}Et("query"),Be(null);try{let x=Math.min(10,Math.max(1,Math.round(Number(fr)||3))),k=await ze("knowledge-query",{kbId:Le.id,query:c,topK:x},6e4);Wn(k.result)}catch(x){Be(Ce(x))}finally{Et(null)}},[Ce,Qe,Le,pr,fr,t]);(0,H.useEffect)(()=>{Gt&&mr.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[Gt]);let Bg=(0,H.useCallback)(c=>{if(Mt(!1),de(null),un(null),ot({}),cn(c.id),Ae(`${t("run.historyView")} \xB7 ${Na(c.startedAt)}`),c.status==="success"&&c.result)xe(c.result),ae(null);else{xe(null);let x=c.error?.message??t("run.historyFailed");ae(c.error?.code?`${x}\uFF08${c.error.code}\uFF09`:x)}},[t]),jg=(0,H.useCallback)(async()=>{if(!Go&&window.confirm(t("run.clearHistoryConfirm"))){mi(!0);try{let c=await ze("run-history",{id:l,limit:20,clear:!0},3e4);Nn(c.runs??[]),Mt(!1),cn(null)}catch(c){ae(Ce(c))}finally{mi(!1)}}},[l,Ce,Go,t]),Ug=(0,H.useCallback)(async c=>{let x=c.target.value;if(!(x===l||E!==null)&&!(R&&!window.confirm(t("toolbar.switchConfirm")))){O("load"),ae(null),Ae(t("status.loading"));try{let k=await ze("bootstrap",{id:x},6e4);mt(k.workflow),a(k.apps??i),u(k.activeId??x),oe(k.savedAt),te(k.model),I(k.models??[]),F(k.tools??[]),we(k.warning??null),D(!1),Ae("")}catch(k){ae(Ce(k)),Ae("")}finally{O(null)}}},[i,mt,E,l,R,Ce,t]),qg=(0,H.useCallback)(async()=>{if(E===null&&!(R&&!window.confirm(t("toolbar.switchConfirm")))){O("load"),ae(null);try{let c=await ze("create",{name:t("toolbar.untitled")},6e4);mt(c.workflow),a(c.apps),u(c.id),oe(c.savedAt),we(null),D(!1),Ae("")}catch(c){ae(Ce(c))}finally{O(null)}}},[mt,E,R,Ce,t]),Wg=(0,H.useCallback)(async()=>{if(E===null&&!(R&&!window.confirm(t("toolbar.duplicateConfirm")))){O("load"),ae(null);try{let c=await ze("duplicate",{id:l},6e4);mt(c.workflow),a(c.apps),u(c.id),oe(c.savedAt),we(null),D(!1),Ae("")}catch(c){ae(Ce(c))}finally{O(null)}}},[mt,E,l,R,Ce,t]),Kg=(0,H.useCallback)(async()=>{if(E===null&&window.confirm(t("toolbar.deleteConfirm"))){O("load"),ae(null);try{let c=await ze("delete",{id:l},6e4);mt(c.workflow),a(c.apps),u(c.activeId),oe(c.savedAt),we(c.warning??null),D(!1),Ae("")}catch(c){ae(Ce(c))}finally{O(null)}}},[mt,E,l,Ce,t]),Yg=(0,H.useCallback)(async c=>{let x=c.target.files?.[0];if(c.target.value="",!(!x||E!==null)&&!(R&&!window.confirm(t("toolbar.importConfirm")))){O("load"),ae(null);try{let k=await x.text(),S;try{S=Sl(k)}catch(_){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${_ instanceof Error?_.message:String(_)}`)}let A=await ze("import-dsl",{dsl:S},6e4);mt(A.workflow),a(_=>_.map(P=>P.id===l?{...P,name:A.workflow.app.name}:P)),we(A.warnings&&A.warnings.length>0?A.warnings.join("\uFF1B"):null),D(!0),Ae(t("toolbar.imported"))}catch(k){ae(Ce(k)),Ae("")}finally{O(null)}}},[mt,E,l,R,Ce,t]),Jg=(0,H.useCallback)(async()=>{if(E===null){O("save"),ae(null);try{let c=await ze("export-dsl",{workflow:go(),saveToFile:!0},6e4);we(c.warnings&&c.warnings.length>0?c.warnings.join("\uFF1B"):null),Ae(c.path?`${t("toolbar.exported")} \u2192 ${c.path}`:t("toolbar.exported"))}catch(c){ae(Ce(c)),Ae("")}finally{O(null)}}},[E,Ce,t,go]);(0,H.useEffect)(()=>{if(!v)return;let c=Ta(o,d,p,h),x=Dt.current;if(!(x.current&&Jo(c)===Jo(x.current)))return vt.current!==null&&window.clearTimeout(vt.current),vt.current=window.setTimeout(()=>{vt.current=null;let k=Ta(o,d,p,h),S=Dt.current;if(!S.current){S.current=k,hr(A=>A+1);return}Jo(k)!==Jo(S.current)&&(S.past=[...S.past.slice(-49),S.current],S.future=[],S.current=k,hr(A=>A+1))},350),()=>{vt.current!==null&&(window.clearTimeout(vt.current),vt.current=null)}},[h,o,d,p,v]);let Hi=(0,H.useCallback)(()=>{vt.current!==null&&(window.clearTimeout(vt.current),vt.current=null);let c=Ta(o,d,p,h),x=Dt.current;if(!x.current){x.current=c;return}Jo(c)!==Jo(x.current)&&(x.past=[...x.past.slice(-49),x.current],x.future=[],x.current=c)},[h,o,d,p]),Li=(0,H.useCallback)(c=>{r(c.name),f(c.nodes.map(x=>({id:x.id,type:x.type,position:{x:x.position.x,y:x.position.y},data:JSON.parse(JSON.stringify(x.data??{})),...x.containerId?{containerId:x.containerId}:{}}))),g(c.edges.map(x=>{let k=Ca(x.sourceHandle);return{...x,...k?{style:k}:{}}})),b(JSON.parse(JSON.stringify(c.environmentVariables??[]))),C(null),D(!0),ae(null)},[g,f]),Ua=(0,H.useCallback)(()=>{if(E!==null)return;Hi();let c=Dt.current;if(c.past.length===0)return;let x=c.past[c.past.length-1];c.past=c.past.slice(0,-1),c.current&&(c.future=[c.current,...c.future].slice(0,50)),c.current=x,Li(x),hr(k=>k+1)},[Li,E,Hi]),qa=(0,H.useCallback)(()=>{if(E!==null)return;Hi();let c=Dt.current;if(c.future.length===0)return;let x=c.future[0];c.future=c.future.slice(1),c.current&&(c.past=[...c.past.slice(-49),c.current]),c.current=x,Li(x),hr(k=>k+1)},[Li,E,Hi]);(0,H.useEffect)(()=>{let c=x=>{if(!v||E!==null)return;let k=x.target,S=k?.tagName?.toLowerCase();if(S==="input"||S==="textarea"||S==="select"||k?.isContentEditable===!0||!(x.ctrlKey||x.metaKey))return;let A=x.key.toLowerCase();A==="z"&&!x.shiftKey?(x.preventDefault(),Ua()):(A==="z"&&x.shiftKey||A==="y")&&(x.preventDefault(),qa())};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[E,v,qa,Ua]);let Gg=()=>{if(!ve)return null;let c=ve.formContent.replace(/\{\{\s*#\s*\$output\.([A-Za-z_][A-Za-z0-9_]{0,29})\s*#\s*\}\}/g,(S,A)=>`\u3014${A}\u3015`),x=ve.expiresAt;try{x=new Date(ve.expiresAt).toLocaleString()}catch{}let k=E!==null||Xe;return(0,s.jsxs)("section",{className:"wfc-human-form","aria-label":t("run.humanTitle"),children:[(0,s.jsxs)("div",{className:"wfc-human-form-head",children:[(0,s.jsxs)("div",{className:"wfc-human-form-titles",children:[(0,s.jsxs)("strong",{children:[t("run.humanTitle")," \xB7 ",ve.nodeTitle]}),(0,s.jsxs)("span",{className:"wfc-human-form-meta",children:[t("run.humanExpires")," ",x,Nt>1?` \xB7 ${t("run.humanPending")} ${Nt}`:""]})]}),(0,s.jsx)("span",{className:"wfc-human-form-snapshot",children:t("run.humanSnapshot")})]}),(0,s.jsx)("p",{className:"wfc-human-form-hint",children:t("run.humanHint")}),c.trim()!==""&&(0,s.jsx)("pre",{className:"wfc-human-form-content",children:c}),ve.inputs.length===0?(0,s.jsx)("div",{className:"wfc-human-form-empty",children:t("run.humanNoFields")}):(0,s.jsx)("div",{className:"wfc-human-form-fields",children:ve.inputs.map(S=>(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:S.name}),S.type==="paragraph"&&(0,s.jsx)("textarea",{rows:2,value:Ie[S.name]??"",onChange:A=>Re(_=>({..._,[S.name]:A.target.value})),disabled:Xe}),S.type==="select"&&(0,s.jsxs)("select",{value:Ie[S.name]??"",onChange:A=>Re(_=>({..._,[S.name]:A.target.value})),disabled:Xe,children:[(0,s.jsx)("option",{value:"",children:t("run.humanSelectPlaceholder")}),(S.options??[]).map(A=>(0,s.jsx)("option",{value:A,children:A},A))]}),S.type==="file"&&(0,s.jsx)("input",{value:Ie[S.name]??"",onChange:A=>Re(_=>({..._,[S.name]:A.target.value})),placeholder:t("run.humanFilePlaceholder"),disabled:Xe,spellCheck:!1}),S.type==="file-list"&&(0,s.jsx)("textarea",{rows:2,value:Ie[S.name]??"",onChange:A=>Re(_=>({..._,[S.name]:A.target.value})),placeholder:t("run.humanFileListPlaceholder"),disabled:Xe,spellCheck:!1})]},S.name))}),(0,s.jsxs)("div",{className:"wfc-human-form-actions",children:[ve.actions.length===0&&(0,s.jsx)("span",{className:"wfc-human-form-noaction",children:t("run.humanNoActions")}),ve.actions.map(S=>(0,s.jsx)("button",{type:"button",className:`wfc-btn wfc-human-action is-${S.buttonStyle??"default"}`,onClick:()=>Cg(S.id),disabled:k,children:S.title},S.id)),(0,s.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>{Tg()},disabled:k,children:t("run.humanCancel")})]})]})},Ru=z?`${t("toolbar.saved")} ${(()=>{try{return new Date(z).toLocaleTimeString()}catch{return""}})()}`:"",Xg=[{key:"trigger",title:t("palette.section.trigger"),items:[{kind:"trigger-schedule",label:t("palette.triggerSchedule"),desc:t("palette.triggerScheduleDesc"),glyph:"SCHED"},{kind:"trigger-integration",label:t("palette.triggerIntegration"),desc:t("palette.triggerIntegrationDesc"),glyph:"INTEG"},{kind:"trigger-webhook",label:t("palette.triggerWebhook"),desc:t("palette.triggerWebhookDesc"),glyph:"HOOK"}]},{key:"basic",title:t("palette.section.basic"),items:[{kind:"start",label:t("palette.start"),desc:t("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:t("palette.end"),desc:t("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:t("palette.answer"),desc:t("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:t("palette.section.model"),items:[{kind:"llm",label:t("palette.llm"),desc:t("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:t("palette.agent"),desc:t("palette.agentDesc"),glyph:"AG"},{kind:"tool",label:t("palette.tool"),desc:t("palette.toolDesc"),glyph:"TOOL"},{kind:"question-classifier",label:t("palette.questionClassifier"),desc:t("palette.questionClassifierDesc"),glyph:"QC"}]},{key:"logic",title:t("palette.section.logic"),items:[{kind:"template-transform",label:t("palette.template"),desc:t("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:t("palette.ifElse"),desc:t("palette.ifElseDesc"),glyph:"IF"},{kind:"iteration",label:t("palette.iteration"),desc:t("palette.iterationDesc"),glyph:"ITER"},{kind:"loop",label:t("palette.loop"),desc:t("palette.loopDesc"),glyph:"LOOP"},{kind:"human-input",label:t("palette.humanInput"),desc:t("palette.humanInputDesc"),glyph:"HUMAN"},{kind:"variable-assigner",label:t("palette.assigner"),desc:t("palette.assignerDesc"),glyph:"VAR"},{kind:"variable-aggregator",label:t("palette.aggregator"),desc:t("palette.aggregatorDesc"),glyph:"AGG"},{kind:"document-extractor",label:t("palette.documentExtractor"),desc:t("palette.documentExtractorDesc"),glyph:"DOC"},{kind:"list-operator",label:t("palette.listOperator"),desc:t("palette.listOperatorDesc"),glyph:"LIST"},{kind:"parameter-extractor",label:t("palette.parameterExtractor"),desc:t("palette.parameterExtractorDesc"),glyph:"PE"}]},{key:"knowledge",title:t("palette.section.knowledge"),items:[{kind:"knowledge-retrieval",label:t("palette.knowledge"),desc:t("palette.knowledgeDesc"),glyph:"KB"}]},{key:"code",title:t("palette.section.code"),items:[{kind:"code",label:t("palette.code"),desc:t("palette.codeDesc"),glyph:"</>"},{kind:"http",label:t("palette.http"),desc:t("palette.httpDesc"),glyph:"HTTP"}]}];return(0,s.jsxs)("div",{className:"workflow-canvas",children:[(0,s.jsxs)("header",{className:"wfc-toolbar",children:[(0,s.jsxs)("div",{className:"wfc-brand",children:[(0,s.jsx)("span",{className:"wfc-brand-mark","aria-hidden":"true",children:"W"}),(0,s.jsx)("span",{children:t("brand")}),(0,s.jsx)("span",{className:"wfc-brand-sub",children:t("brandSub")})]}),(0,s.jsxs)("select",{className:"wfc-app-select",value:l,onChange:Ug,disabled:E!==null||i.length===0,"aria-label":t("toolbar.apps"),title:t("toolbar.apps"),children:[i.length===0&&(0,s.jsx)("option",{value:l,children:t("toolbar.loading")}),i.map(c=>(0,s.jsx)("option",{value:c.id,children:c.name},c.id))]}),(0,s.jsx)("input",{className:"wfc-name",value:o,onChange:c=>{r(c.target.value),Me()},placeholder:t("toolbar.untitled"),"aria-label":t("toolbar.untitled"),spellCheck:!1}),(0,s.jsx)("span",{className:"wfc-toolbar-spacer"}),(0,s.jsx)("span",{className:"wfc-status",title:Ru||void 0,children:E==="load"?t("toolbar.loading"):R?t("toolbar.dirty"):Ru||t("toolbar.default")}),(0,s.jsx)("input",{ref:Oi,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:Yg}),(0,s.jsxs)("div",{className:"wfc-history",children:[(0,s.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:Ua,disabled:E!==null||!v||Dt.current.past.length===0,title:`${t("toolbar.undo")} (Ctrl+Z)`,"aria-label":t("toolbar.undo"),children:(0,s.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,s.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:qa,disabled:E!==null||!v||Dt.current.future.length===0,title:`${t("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":t("toolbar.redo"),children:(0,s.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,s.jsxs)("div",{className:"wfc-toolbar-actions",children:[(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Oi.current?.click(),disabled:E!==null||!v,children:t("toolbar.import")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Jg,disabled:E!==null||!v,children:t("toolbar.export")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:qg,disabled:E!==null||!v,children:t("toolbar.new")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Wg,disabled:E!==null||!v,children:t("toolbar.duplicate")}),(0,s.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Kg,disabled:E!==null||!v,children:t("toolbar.delete")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:_g,disabled:E!==null,children:t("toolbar.reload")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Ng,disabled:E!==null||!v,children:t("toolbar.save")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Pg,disabled:E!==null||!v,children:t("toolbar.monitor")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Du,disabled:E!==null||!v,children:t("toolbar.knowledge")}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Va,disabled:E!==null||!v,title:t("toolbar.modelVarsTitle"),children:t("toolbar.modelVars")}),E==="run"?(0,s.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Au,children:t("toolbar.stop")}):(0,s.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Eg,disabled:E!==null||!v,children:t("toolbar.run")})]})]}),_e&&(0,s.jsx)("div",{className:"wfc-banner is-warning",role:"status",children:_e}),(0,s.jsxs)("div",{className:"wfc-main",children:[(0,s.jsxs)("aside",{className:"wfc-palette","aria-label":t("palette.title"),children:[(0,s.jsx)("div",{className:"wfc-section-title",children:t("palette.title")}),Xg.map(c=>(0,s.jsxs)(H.default.Fragment,{children:[(0,s.jsx)("div",{className:"wfc-section-title wfc-palette-section-title",children:c.title}),c.items.map(x=>(0,s.jsxs)("div",{className:`wfc-palette-item wfc-palette-${x.kind}`,draggable:!0,role:"button",tabIndex:0,onDragStart:k=>{k.dataTransfer.setData(Ah,x.kind),k.dataTransfer.effectAllowed="move"},onClick:()=>yu(x.kind),onKeyDown:k=>{(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),yu(x.kind))},title:`${x.desc} \xB7 ${t("palette.clickHint")}`,children:[(0,s.jsx)("span",{className:"wfc-palette-glyph","aria-hidden":"true",children:x.glyph}),(0,s.jsxs)("span",{className:"wfc-palette-text",children:[(0,s.jsx)("strong",{children:x.label}),(0,s.jsx)("small",{children:x.desc})]})]},x.kind))]},c.key)),(0,s.jsx)("p",{className:"wfc-palette-hint",children:t("palette.hint")})]}),(0,s.jsx)("div",{className:"wfc-canvas",onDragOver:Gh,onDrop:Jh,"data-testid":"workflow-canvas-canvas",children:(0,s.jsx)(Fh.Provider,{value:Ma,children:(0,s.jsxs)(Bm,{nodes:Xh,edges:p,nodeTypes:jh,onNodesChange:Wh,onEdgesChange:Kh,onConnect:Yh,onNodeClick:(c,x)=>C(x.id),onPaneClick:()=>C(null),onNodesDelete:c=>{wr(c.map(x=>String(x.id)),null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,s.jsx)(Km,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,s.jsx)(Jm,{showInteractive:!1})]})})}),(0,s.jsxs)("aside",{className:"wfc-inspector","aria-label":t("inspector.title"),children:[(0,s.jsx)("div",{className:"wfc-section-title",children:t("inspector.title")}),Ve&&T?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-inspector-head",children:[(0,s.jsx)("span",{className:`wfc-kind-pill wfc-kind-${T.kind}`,children:T.kind.toUpperCase()}),(0,s.jsxs)("span",{className:"wfc-inspector-head-actions",children:[!Ve.containerId&&T.kind!=="human-input"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Ag,disabled:E!==null||!v,title:t("inspector.runToHint"),children:["\u25B6 ",t("inspector.runTo")]}),(0,s.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Mg,disabled:E!==null||!v,title:t("inspector.runSingleHint"),children:["\u25B6 ",t("inspector.runSingle")]})]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:Sg,children:t("inspector.delete")})]})]}),Ve.containerId&&(0,s.jsxs)("div",{className:"wfc-iteration-child-bar",children:[(0,s.jsxs)("button",{className:"wfc-btn",type:"button",onClick:()=>C(Ve.containerId??null),children:["\u2190 ",t(En?.kind==="loop"?"inspector.loopBack":"inspector.iterationBack"),En?.title?`\u300C${En.title}\u300D`:""]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t(En?.kind==="loop"?"inspector.loopChildHint":"inspector.iterationChildHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.titleField")}),(0,s.jsx)("input",{value:T.title,onChange:c=>ne({title:c.target.value}),maxLength:200})]}),(0,s.jsxs)("div",{className:"wfc-node-id",children:[t("inspector.nodeId"),": ",(0,s.jsx)("code",{children:Ve.id})]}),T.kind==="start"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.input")}),(0,s.jsx)("textarea",{value:T.input??"",onChange:c=>ne({input:c.target.value}),rows:5,placeholder:t("run.defaultInput")})]}),T.kind==="llm"&&(0,s.jsxs)(s.Fragment,{children:[bg(),og(),Ba(),za(),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.temperature")}),(0,s.jsx)("input",{type:"number",min:0,max:2,step:.1,value:T.temperature??"",onChange:c=>ne({temperature:c.target.value===""?void 0:Number(c.target.value)}),disabled:nt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,s.jsx)("input",{value:T.reasoningEffort??"",onChange:c=>ne({reasoningEffort:c.target.value===""?void 0:c.target.value}),disabled:nt?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.maxTokens")}),(0,s.jsx)("input",{type:"number",min:1,step:1,value:T.maxTokens??"",onChange:c=>{let x=c.target.value;if(x===""){ne({maxTokens:void 0});return}let k=Number(x);ne({maxTokens:Number.isFinite(k)?k:void 0})},disabled:nt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),nt?.value.completionParams!==void 0&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,s.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,s.jsx)("input",{type:"checkbox",checked:T.separateReasoning===!0,onChange:c=>ne({separateReasoning:c.target.checked?!0:void 0})}),(0,s.jsx)("span",{children:t("inspector.separateReasoning")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.separateReasoningHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.llmParamsHint")}),yg(),(0,s.jsxs)("div",{className:"wfc-model-note",children:[(0,s.jsx)("span",{children:t("inspector.model")}),(0,s.jsx)("strong",{children:nt?`${nt.value.provider} / ${nt.value.model}`:T.provider&&T.model?`${T.provider} / ${T.model}`:K?`${K.provider} / ${K.model}${K.reasoningEffort?` \xB7 ${K.reasoningEffort}`:""}`:t("inspector.modelNone")}),!nt&&!T.provider&&K&&(0,s.jsx)("small",{children:t("inspector.modelDefault")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),T.kind==="question-classifier"&&ig(),T.kind==="parameter-extractor"&&sg(),T.kind==="variable-aggregator"&&ag(),T.kind==="document-extractor"&&lg(),T.kind==="list-operator"&&cg(),T.kind==="iteration"&&ug(),T.kind==="loop"&&dg(),T.kind==="human-input"&&hg(),T.kind==="trigger-schedule"&&mg(),T.kind==="trigger-integration"&&pg(),T.kind==="trigger-webhook"&&fg(),T.kind==="loop-end"&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.loopEndHint")}),T.kind==="template-transform"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.template")}),(0,s.jsx)("textarea",{value:T.template??"",onChange:c=>ne({template:c.target.value}),rows:8,placeholder:"{{input}}"}),(0,s.jsx)("small",{children:t("inspector.templateHint")})]}),T.kind==="if-else"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.ifElseHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.logic")}),(0,s.jsxs)("select",{value:T.logic??"and",onChange:c=>ne({logic:c.target.value==="or"?"or":"and"}),children:[(0,s.jsx)("option",{value:"and",children:t("inspector.logicAnd")}),(0,s.jsx)("option",{value:"or",children:t("inspector.logicOr")})]})]}),(T.conditions??[]).map((c,x)=>(0,s.jsxs)("div",{className:"wfc-condition",children:[(0,s.jsxs)("div",{className:"wfc-condition-head",children:[(0,s.jsxs)("span",{children:[t("inspector.condition")," ",x+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>br(k=>k.filter((S,A)=>A!==x)),children:t("inspector.remove")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionLeft")}),(0,s.jsx)("input",{value:c.left,onChange:k=>br(S=>S.map((A,_)=>_===x?{...A,left:k.target.value}:A)),placeholder:"{{input}}"})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionOperator")}),(0,s.jsx)("select",{value:c.operator,onChange:k=>br(S=>S.map((A,_)=>_===x?{...A,operator:k.target.value}:A)),children:eu.map(k=>(0,s.jsx)("option",{value:k,children:t(`operator.${k}`)},k))})]}),c.operator!=="isEmpty"&&c.operator!=="isNotEmpty"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.conditionRight")}),(0,s.jsx)("input",{value:c.right,onChange:k=>br(S=>S.map((A,_)=>_===x?{...A,right:k.target.value}:A)),placeholder:"value"})]})]},x)),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>br(c=>[...c,{left:"{{input}}",operator:"contains",right:""}]),children:t("inspector.addCondition")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),T.kind==="variable-assigner"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.assignerHint")}),(T.assignments??[]).map((c,x)=>(0,s.jsxs)("div",{className:"wfc-condition",children:[(0,s.jsxs)("div",{className:"wfc-condition-head",children:[(0,s.jsxs)("span",{children:[t("inspector.assignments")," ",x+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Di(k=>k.filter((S,A)=>A!==x)),children:t("inspector.remove")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.assignmentName")}),(0,s.jsx)("input",{value:c.name,onChange:k=>Di(S=>S.map((A,_)=>_===x?{...A,name:k.target.value}:A)),spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.assignmentValue")}),(0,s.jsx)("input",{value:c.value,onChange:k=>Di(S=>S.map((A,_)=>_===x?{...A,value:k.target.value}:A)),placeholder:"{{input}}"})]})]},x)),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Di(c=>[...c,{name:`var${c.length+1}`,value:"{{input}}"}]),children:t("inspector.addAssignment")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),(T.kind==="agent"||T.kind==="tool")&&(0,s.jsxs)(s.Fragment,{children:[T.kind==="tool"&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolBridgeHint")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.agentTask")}),(0,s.jsx)("textarea",{value:T.prompt??"",onChange:c=>ne({prompt:c.target.value}),rows:6,placeholder:"{{input}}"}),(0,s.jsx)("small",{children:t("inspector.agentTaskHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.systemPrompt")}),(0,s.jsx)("textarea",{value:T.systemPrompt??"",onChange:c=>ne({systemPrompt:c.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.agentPreset")}),(0,s.jsx)("input",{value:T.presetId??"",onChange:c=>ne({presetId:c.target.value}),placeholder:"standard",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.agentPresetHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.agentCwd")}),(0,s.jsx)("input",{value:T.cwd??"",onChange:c=>ne({cwd:c.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,s.jsx)("small",{children:t("inspector.agentCwdHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.agentTimeout")}),(0,s.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:T.timeoutMs??18e4,onChange:c=>ne({timeoutMs:Number(c.target.value)||void 0})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.agentMaxSteps")}),(0,s.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:T.maxSteps??"",onChange:c=>ne({maxSteps:c.target.value===""?void 0:Number(c.target.value)}),placeholder:"\u2014"})]}),Nu(),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,s.jsx)("input",{value:T.reasoningEffort??"",onChange:c=>ne({reasoningEffort:c.target.value===""?void 0:c.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,s.jsxs)("div",{className:"wfc-model-note",children:[(0,s.jsx)("span",{children:t("inspector.model")}),(0,s.jsx)("strong",{children:T.provider&&T.model?`${T.provider} / ${T.model}`:K?`${K.provider} / ${K.model}${K.reasoningEffort?` \xB7 ${K.reasoningEffort}`:""}`:t("inspector.modelNone")}),(0,s.jsx)("small",{children:t(T.kind==="tool"?"inspector.toolModelNote":"inspector.agentModelNote")})]}),T.kind==="tool"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.toolHints")}),(0,s.jsx)(Rh,{value:T.allowedTools??[],onChange:c=>ne({allowedTools:c}),ariaLabel:t("inspector.toolHints"),placeholder:"pwsh, read"}),(0,s.jsx)("small",{children:t("inspector.toolHintsHint")})]}),L.length>0?(0,s.jsxs)("div",{className:"wfc-tool-catalog",children:[(0,s.jsx)("span",{children:t("inspector.toolCatalog")}),(0,s.jsx)("div",{className:"wfc-tool-chips",children:L.slice(0,24).map(c=>{let x=(T.allowedTools??[]).includes(c.name);return(0,s.jsxs)("button",{type:"button",className:`wfc-tool-chip${x?" is-active":""}`,"aria-pressed":x,title:c.description||c.name,onClick:()=>{let k=T.allowedTools??[];ne({allowedTools:x?k.filter(S=>S!==c.name):[...k,c.name].slice(0,50)})},children:[x?"\u2713 ":"+ ",c.name]},c.name)})}),L.length>24&&(0,s.jsxs)("small",{children:["+",L.length-24]}),(0,s.jsx)("small",{children:t("inspector.toolCatalogHint")})]}):(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolCatalogEmpty")})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t(T.kind==="tool"?"inspector.toolHint":"inspector.agentHint")}),T.kind==="tool"&&(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.toolOutputHint")}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),T.kind==="code"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.language")}),(0,s.jsxs)("select",{value:T.language??"python",onChange:c=>ne({language:c.target.value==="javascript"?"javascript":"python"}),children:[(0,s.jsx)("option",{value:"python",children:"Python"}),(0,s.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.code")}),(0,s.jsx)("textarea",{className:"wfc-code-input",value:T.code??"",onChange:c=>ne({code:c.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.codeHint")})]}),T.kind==="http"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.method")}),(0,s.jsx)("select",{value:T.method??"GET",onChange:c=>ne({method:c.target.value}),children:Th.map(c=>(0,s.jsx)("option",{value:c,children:c},c))})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.url")}),(0,s.jsx)("input",{value:T.url??"",onChange:c=>ne({url:c.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(T.headers??[]).map((c,x)=>(0,s.jsxs)("div",{className:"wfc-condition",children:[(0,s.jsxs)("div",{className:"wfc-condition-head",children:[(0,s.jsxs)("span",{children:[t("inspector.headers")," ",x+1]}),(0,s.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Pi(k=>k.filter((S,A)=>A!==x)),children:t("inspector.remove")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.headerName")}),(0,s.jsx)("input",{value:c.name,onChange:k=>Pi(S=>S.map((A,_)=>_===x?{...A,name:k.target.value}:A)),placeholder:"Authorization",spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.headerValue")}),(0,s.jsx)("input",{value:c.value,onChange:k=>Pi(S=>S.map((A,_)=>_===x?{...A,value:k.target.value}:A)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},x)),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Pi(c=>[...c,{name:"",value:""}]),children:t("inspector.addHeader")}),(T.method??"GET")!=="GET"&&(T.method??"GET")!=="HEAD"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.body")}),(0,s.jsx)("textarea",{value:T.body??"",onChange:c=>ne({body:c.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.timeout")}),(0,s.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:T.timeoutMs??3e4,onChange:c=>ne({timeoutMs:Number(c.target.value)||void 0})})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.httpHint")})]}),Mi.length>0&&(0,s.jsxs)("details",{className:"wfc-vars",children:[(0,s.jsxs)("summary",{children:[t("inspector.vars")," (",Mi.length,")"]}),(0,s.jsx)("div",{className:"wfc-vars-list",children:Mi.map((c,x)=>(0,s.jsxs)("button",{className:"wfc-var-item",type:"button",onClick:()=>Qh(c.ref),title:t("inspector.copyVar"),children:[(0,s.jsx)("code",{children:c.ref}),(0,s.jsx)("span",{children:c.label})]},`${c.ref}-${x}`))})]}),T.kind==="knowledge-retrieval"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.knowledgeBase")}),(0,s.jsxs)("select",{value:T.knowledgeBaseId??"",onChange:c=>ne({knowledgeBaseId:c.target.value===""?void 0:c.target.value}),children:[(0,s.jsx)("option",{value:"",children:t("inspector.knowledgeNone")}),T.knowledgeBaseId&&!Ei.some(c=>c.id===T.knowledgeBaseId)&&(0,s.jsx)("option",{value:T.knowledgeBaseId,children:T.knowledgeBaseId}),Ei.map(c=>(0,s.jsxs)("option",{value:c.id,children:[c.name," (",c.documentCount," docs \xB7 ",c.chunkCount," ",t("kb.chunks"),")"]},c.id))]}),(0,s.jsx)("small",{children:t("inspector.knowledgeBaseHint")})]}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:Du,children:t("inspector.knowledgeManage")}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.knowledgeQuery")}),(0,s.jsx)("textarea",{value:T.query??"",onChange:c=>ne({query:c.target.value}),rows:4,placeholder:"{{input}}"}),(0,s.jsx)("small",{children:t("inspector.knowledgeQueryHint")})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.knowledgeTopK")}),(0,s.jsx)("input",{type:"number",min:1,max:10,step:1,value:T.topK??3,onChange:c=>ne({topK:c.target.value===""?void 0:Number(c.target.value)})})]}),(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.knowledgeThreshold")}),(0,s.jsx)("input",{type:"number",min:0,step:.1,value:T.scoreThreshold??0,onChange:c=>ne({scoreThreshold:c.target.value===""?void 0:Number(c.target.value)}),placeholder:"0"})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.knowledgeHint")})]}),T.kind==="answer"&&(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("inspector.answer")}),(0,s.jsx)("textarea",{value:T.answer??"",onChange:c=>ne({answer:c.target.value}),rows:6,placeholder:"{{input}}"}),(0,s.jsx)("small",{children:t("inspector.answerHint")})]}),T.kind==="end"&&rg(),xg()]}):(0,s.jsx)("p",{className:"wfc-inspector-empty",children:t("inspector.empty")})]})]}),(0,s.jsxs)("footer",{className:`wfc-run${ve?" is-human":""}`,children:[(0,s.jsxs)("div",{className:"wfc-run-head",children:[(0,s.jsx)("span",{children:t(ft?"run.historyTitle":"run.title")}),(0,s.jsxs)("span",{className:"wfc-run-head-actions",children:[ho&&!ft&&(0,s.jsx)("span",{className:"wfc-run-status",children:ho}),E==="run"&&!ft&&(0,s.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Au,children:t("run.stop")}),yt.length>0&&(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{ft||pn(),Mt(c=>!c)},disabled:E!==null,children:ft?t("run.backToResult"):`${t("run.history")} (${yt.length})`}),ft&&yt.length>0&&(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{jg()},disabled:Go,children:t("run.clearHistory")}),!ft&&ye&&(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{xe(null),Ae(""),cn(null),un(null),ot({})},children:t("run.clear")})]})]}),(0,s.jsxs)("div",{className:"wfc-run-scroll",children:[ee&&!ft&&(0,s.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:ee}),!ft&&Gg(),ft?yt.length>0?(0,s.jsx)("div",{className:"wfc-history-list",children:yt.map(c=>(0,s.jsxs)("button",{type:"button",className:`wfc-history-item${Aa===c.id?" is-active":""}`,onClick:()=>Bg(c),title:Lh(c),children:[(0,s.jsx)("span",{className:`wfc-history-status is-${c.status}`,children:c.status==="success"?t("run.historySuccess"):t("run.historyFailed")}),(0,s.jsx)("span",{className:"wfc-history-time",children:Na(c.startedAt)}),(0,s.jsxs)("span",{className:"wfc-history-ms",children:[c.ms," ms",c.source==="stream"?` \xB7 ${t("run.historyStream")}`:c.source==="schedule"?` \xB7 ${t("run.historySchedule")}`:c.source==="webhook"?` \xB7 ${t("run.historyWebhook")}`:c.source==="integration"?` \xB7 ${t("run.historyIntegration")}`:""]}),(0,s.jsx)("span",{className:"wfc-history-preview",children:Lh(c)||t("run.empty")})]},c.id))}):(0,s.jsx)("div",{className:"wfc-run-empty",children:t("run.historyEmpty")}):ye?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("div",{className:"wfc-run-output-label",children:jn?`${t(jn.kind==="single"?"run.singleOutput":"run.previewOutput")} \xB7 ${jn.title}`:t("run.output")}),jn&&(0,s.jsx)("div",{className:"wfc-preview-note",children:t(jn.kind==="single"?"run.singleHint":"run.previewHint")}),(0,s.jsx)("div",{className:"wfc-run-output",children:ye.output||t("run.empty")}),ye.outputs&&Object.keys(ye.outputs).length>0&&(0,s.jsxs)("div",{className:"wfc-run-outputs",children:[(0,s.jsx)("div",{className:"wfc-run-output-label",children:t("run.outputs")}),(0,s.jsx)("pre",{children:JSON.stringify(ye.outputs,null,2)})]}),(()=>{let c=Array.from(new Set(ye.steps.map(x=>x.fields?.citations?.trim()??"").filter(x=>x!=="")));return c.length>0?(0,s.jsxs)("div",{className:"wfc-run-citations",children:[(0,s.jsx)("span",{children:t("run.citations")}),(0,s.jsx)("div",{children:c.join(" \xB7 ")})]}):null})(),(0,s.jsx)("div",{className:"wfc-steps",children:ye.steps.map((c,x)=>(0,s.jsxs)("details",{className:"wfc-step",children:[(0,s.jsxs)("summary",{children:[(0,s.jsx)("span",{className:`wfc-step-dot wfc-step-${c.nodeType}`}),(0,s.jsx)("span",{children:c.title}),(0,s.jsxs)("span",{className:"wfc-step-meta",children:[c.branch&&(0,s.jsx)("span",{className:`wfc-branch-chip is-${c.branch}`,children:c.branch==="true"?t("run.branchTrue"):t("run.branchFalse")}),c.route&&(0,s.jsx)("span",{className:"wfc-branch-chip is-route",title:t("run.classBranch"),children:c.route}),c.iterationId&&typeof c.iterationIndex=="number"&&(0,s.jsxs)("span",{className:"wfc-branch-chip is-iteration",children:[t("run.iterationItem")," ",c.iterationIndex+1,typeof c.iterationLength=="number"?`/${c.iterationLength}`:""]}),c.loopId&&typeof c.loopIndex=="number"&&(0,s.jsxs)("span",{className:"wfc-branch-chip is-loop",children:[t("run.loopItem")," ",c.loopIndex+1,typeof c.loopLength=="number"?`/${c.loopLength}`:""]}),c.nodeType==="parameter-extractor"&&c.fields?.__is_success==="0"&&(0,s.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",title:c.fields.__reason??"",children:t("run.extractFailed")}),c.fallback==="default-value"&&(0,s.jsx)("span",{className:"wfc-branch-chip is-fallback-default",children:t("run.fallbackDefault")}),c.fallback==="fail-branch"&&(0,s.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",children:t("run.fallbackFailBranch")}),(c.retries??0)>0&&(0,s.jsxs)("span",{className:"wfc-branch-chip is-retry",children:[t("run.retries")," ",c.retries]}),c.provider&&c.model?`${c.provider}/${c.model} \xB7 `:"",c.ms," ms"]})]}),(0,s.jsxs)("div",{className:"wfc-step-body",children:[(0,s.jsxs)("div",{children:[(0,s.jsx)("span",{children:"input"}),(0,s.jsx)("pre",{children:c.input||"\u2014"})]}),(0,s.jsxs)("div",{children:[(0,s.jsx)("span",{children:"output"}),(0,s.jsx)("pre",{children:c.output||"\u2014"})]}),c.fields?.citations&&(0,s.jsxs)("div",{children:[(0,s.jsx)("span",{children:t("run.citations")}),(0,s.jsx)("pre",{children:c.fields.citations})]}),c.fields&&Object.entries(c.fields).some(([k,S])=>k!=="citations"&&!(k==="reasoning_content"&&S===""))&&(0,s.jsxs)("div",{children:[(0,s.jsx)("span",{children:"fields"}),(0,s.jsx)("pre",{children:Object.entries(c.fields).filter(([k,S])=>k!=="citations"&&!(k==="reasoning_content"&&S==="")).map(([k,S])=>`${k}=${S}`).join(`
`)})]})]})]},`${c.nodeId}-${x}`))}),ye.variables&&Object.keys(ye.variables).length>0&&(0,s.jsxs)("div",{className:"wfc-usage",children:[t("run.variables"),": ",Object.entries(ye.variables).map(([c,x])=>`${c}=${x}`).join(" \xB7 ")]}),ye.usage&&(0,s.jsxs)("div",{className:"wfc-usage",children:["tokens: ",ye.usage.inputTokens??0," in / ",ye.usage.outputTokens??0," out"]})]}):fe?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-run-output-label",children:[t("run.live"),xu&&(0,s.jsxs)("span",{className:"wfc-run-live-node",children:[" \xB7 ",xu.title]})]}),Su&&(0,s.jsxs)("div",{className:"wfc-run-reasoning","aria-live":"polite",children:[(0,s.jsx)("div",{className:"wfc-run-reasoning-label",children:t("run.reasoning")}),(0,s.jsx)("pre",{children:Su})]}),(0,s.jsx)("div",{className:"wfc-run-output wfc-run-live","aria-live":"polite",children:ku?(0,s.jsxs)(s.Fragment,{children:[ku,(0,s.jsx)("span",{className:"wfc-caret","aria-hidden":"true"})]}):(0,s.jsx)("span",{className:"wfc-run-waiting",children:t("run.liveWaiting")})}),(0,s.jsx)("div",{className:"wfc-live-nodes",children:fe.nodes.map(c=>{let x=fe.retries?.[c.nodeId];return(0,s.jsxs)("div",{className:`wfc-live-node is-${c.status}`,title:c.status==="running"&&x?x.message:void 0,children:[(0,s.jsx)("span",{className:`wfc-step-dot wfc-step-${c.nodeType}`}),(0,s.jsx)("span",{children:c.title}),(0,s.jsx)("span",{className:"wfc-live-state",children:c.status==="running"?x?`${t("run.retrying")} ${x.attempt}/${x.maxRetries}`:t("run.nodeRunning"):c.status==="error"?t("run.nodeError"):c.status==="waiting"?t("run.nodeWaiting"):t("run.nodeDone")})]},`${c.nodeId}-${c.index}`)})})]}):(0,s.jsx)("div",{className:"wfc-run-empty",children:ee?"":ho||t("run.hint")})]})]}),kg(),er&&(0,s.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Mu,children:(0,s.jsxs)("div",{className:"wfc-monitor",role:"dialog","aria-modal":"true","aria-label":t("monitor.title"),onClick:c=>c.stopPropagation(),children:[(0,s.jsxs)("div",{className:"wfc-monitor-head",children:[(0,s.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,s.jsx)("strong",{children:t("monitor.title")}),(0,s.jsxs)("span",{children:[t("monitor.subtitle")," \xB7 ",t("monitor.retention")]})]}),(0,s.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{ja()},disabled:bi,children:t("monitor.refresh")}),(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Mu,children:t("monitor.close")})]})]}),(0,s.jsxs)("div",{className:"wfc-monitor-scroll",children:[yi&&(0,s.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:`${t("monitor.error")}\uFF1A${yi}`}),bi&&!qe?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("monitor.loading")}):qe?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-monitor-cards",children:[(0,s.jsxs)("div",{className:"wfc-monitor-card",children:[(0,s.jsx)("span",{children:t("monitor.totalRuns")}),(0,s.jsx)("strong",{children:qe.totals.runs}),(0,s.jsxs)("small",{children:[t("monitor.success")," ",qe.totals.success," \xB7 ",t("monitor.failed")," ",qe.totals.error," \xB7 ",t("monitor.cancelled")," ",qe.totals.cancelled]})]}),(0,s.jsxs)("div",{className:"wfc-monitor-card",children:[(0,s.jsx)("span",{children:t("monitor.successRate")}),(0,s.jsx)("strong",{children:Hh(qe.totals.successRate)}),(0,s.jsxs)("small",{children:[qe.totals.appsWithRuns," / ",qe.totals.apps," ",t("monitor.appsWithRuns")]})]}),(0,s.jsxs)("div",{className:"wfc-monitor-card",children:[(0,s.jsx)("span",{children:t("monitor.avgDuration")}),(0,s.jsx)("strong",{children:qe.totals.avgMs===null?"\u2014":_a(qe.totals.avgMs)}),(0,s.jsxs)("small",{children:[t("monitor.totalDuration")," ",_a(qe.totals.totalMs)]})]}),(0,s.jsxs)("div",{className:"wfc-monitor-card",children:[(0,s.jsx)("span",{children:t("monitor.totalTokens")}),(0,s.jsx)("strong",{children:Ea(qe.totals.totalTokens)}),(0,s.jsxs)("small",{children:[t("monitor.inputTokens")," ",Ea(qe.totals.inputTokens)," \xB7 ",t("monitor.outputTokens")," ",Ea(qe.totals.outputTokens)]})]})]}),(0,s.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.byWorkflow")," (",qe.apps.length,")"]}),(0,s.jsxs)("div",{className:"wfc-monitor-apps",children:[(0,s.jsxs)("div",{className:"wfc-monitor-app-row is-head",children:[(0,s.jsx)("span",{children:t("monitor.appColumn")}),(0,s.jsx)("span",{children:t("monitor.runs")}),(0,s.jsx)("span",{children:t("monitor.rate")}),(0,s.jsx)("span",{children:t("monitor.avg")}),(0,s.jsx)("span",{children:t("monitor.tokens")}),(0,s.jsx)("span",{children:t("monitor.lastRun")})]}),qe.apps.map(c=>(0,s.jsxs)("div",{className:"wfc-monitor-app-row",title:c.appId,children:[(0,s.jsx)("span",{className:"wfc-monitor-app-name",children:c.appName}),(0,s.jsx)("span",{children:c.runs}),(0,s.jsx)("span",{children:Hh(c.successRate)}),(0,s.jsx)("span",{children:c.avgMs===null?"\u2014":_a(c.avgMs)}),(0,s.jsx)("span",{children:Ea(c.totalTokens)}),(0,s.jsx)("span",{children:c.lastRunAt?Na(c.lastRunAt):"\u2014"})]},c.appId))]}),(0,s.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.recentRuns")," (",qe.recent.length,")"]}),qe.recent.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")}):(0,s.jsx)("div",{className:"wfc-monitor-recent",children:qe.recent.map(c=>(0,s.jsxs)("div",{className:"wfc-monitor-recent-row",children:[(0,s.jsx)("span",{className:`wfc-history-status is-${c.status}`,children:c.status==="success"?t("monitor.success"):c.cancelled?t("monitor.cancelled"):t("monitor.failed")}),(0,s.jsx)("span",{className:"wfc-monitor-recent-app",children:c.appName}),(0,s.jsxs)("span",{className:"wfc-monitor-recent-time",children:[Na(c.startedAt)," \xB7 ",_a(c.ms)]}),(0,s.jsx)("span",{className:"wfc-monitor-recent-preview",title:c.preview||void 0,children:c.preview||t("monitor.empty")})]},`${c.appId}-${c.id}`))})]}):(0,s.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")})]})]})}),nr&&(0,s.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Pu,children:(0,s.jsxs)("div",{className:"wfc-kb",role:"dialog","aria-modal":"true","aria-label":t("kb.title"),onClick:c=>c.stopPropagation(),children:[(0,s.jsxs)("div",{className:"wfc-monitor-head",children:[(0,s.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,s.jsx)("strong",{children:t("kb.title")}),(0,s.jsx)("span",{children:t("kb.subtitle")})]}),(0,s.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{Pt(xi??void 0)},disabled:ki||Qe!==null,children:t("kb.refresh")}),(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Pu,children:t("kb.close")})]})]}),(0,s.jsxs)("div",{className:"wfc-kb-body",children:[sr&&(0,s.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:sr}),(0,s.jsxs)("div",{className:"wfc-kb-layout",children:[(0,s.jsxs)("aside",{className:"wfc-kb-side",children:[(0,s.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.title")," (",fo.length,")"]}),(0,s.jsxs)("div",{className:"wfc-kb-create",children:[(0,s.jsx)("input",{value:ar,onChange:c=>Ni(c.target.value),placeholder:t("kb.name"),"aria-label":t("kb.name")}),(0,s.jsx)("input",{value:lr,onChange:c=>_i(c.target.value),placeholder:t("kb.description"),"aria-label":t("kb.description")}),(0,s.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{$g()},disabled:Qe!==null,children:t("kb.create")})]}),(0,s.jsx)("div",{className:"wfc-kb-list",children:ki&&fo.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):fo.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.empty")}):fo.map(c=>(0,s.jsxs)("button",{type:"button",className:`wfc-kb-item${c.id===xi?" is-active":""}`,onClick:()=>Rg(c.id),title:c.description||c.name,children:[(0,s.jsx)("span",{className:"wfc-kb-item-name",children:c.name}),(0,s.jsxs)("span",{className:"wfc-kb-item-meta",children:[c.documentCount," docs \xB7 ",c.chunkCount," ",t("kb.chunks")]})]},c.id))})]}),(0,s.jsx)("section",{className:"wfc-kb-main",children:$a&&!Le?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):Le?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"wfc-kb-detail-head",children:[(0,s.jsxs)("div",{className:"wfc-kb-detail-titles",children:[(0,s.jsx)("strong",{children:Le.name}),Le.description&&(0,s.jsx)("span",{children:Le.description}),(0,s.jsxs)("small",{children:[Le.documentCount," docs \xB7 ",Le.chunkCount," ",t("kb.chunks")]})]}),(0,s.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:()=>{Hg()},disabled:Qe!==null,children:t("kb.kbDelete")})]}),(0,s.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.documents")," (",Le.documents.length,")"]}),(0,s.jsx)("div",{className:"wfc-kb-docs",children:Le.documents.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.noDocs")}):Le.documents.map(c=>(0,s.jsxs)("div",{className:"wfc-kb-doc",children:[(0,s.jsxs)("div",{className:"wfc-kb-doc-info",children:[(0,s.jsx)("strong",{children:c.title}),(0,s.jsxs)("small",{children:[c.chars," chars \xB7 ",c.chunks," ",t("kb.chunks")]})]}),(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Fg(c.id)},disabled:Qe!==null,children:t("kb.docDelete")})]},c.id))}),(0,s.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.addDoc")}),(0,s.jsxs)("div",{className:"wfc-kb-form",children:[(0,s.jsxs)("div",{className:"wfc-kb-form-tools",children:[(0,s.jsx)("input",{ref:Ti,type:"file",accept:".txt,.md,.markdown,.json,.csv,.log",style:{display:"none"},onChange:c=>{Vg(c)}}),(0,s.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Ti.current?.click(),disabled:Qe!==null,children:t("kb.pickFile")}),(0,s.jsx)("span",{children:t("kb.pickFileHint")})]}),(0,s.jsx)("input",{value:cr,onChange:c=>ur(c.target.value),placeholder:t("kb.docTitlePlaceholder"),"aria-label":t("kb.docTitle")}),(0,s.jsx)("textarea",{value:dr,onChange:c=>mo(c.target.value),placeholder:t("kb.docTextPlaceholder"),"aria-label":t("kb.docText"),rows:5}),(0,s.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Lg()},disabled:Qe!==null,children:t("kb.docAdd")})]}),(0,s.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.testTitle")}),(0,s.jsxs)("div",{className:"wfc-kb-query",children:[(0,s.jsx)("input",{value:pr,onChange:c=>Ha(c.target.value),placeholder:t("kb.queryPlaceholder"),"aria-label":t("kb.query")}),(0,s.jsxs)("label",{className:"wfc-kb-topk",children:[(0,s.jsx)("span",{children:t("kb.topK")}),(0,s.jsx)("input",{type:"number",min:1,max:10,value:fr,onChange:c=>La(Number(c.target.value)||3),"aria-label":t("kb.topK")})]}),(0,s.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{zg()},disabled:Qe!==null,children:t(Qe==="query"?"kb.searching":"kb.search")})]}),Gt&&(0,s.jsxs)("div",{className:"wfc-kb-results",ref:mr,children:[(0,s.jsxs)("div",{className:"wfc-kb-result-meta",children:[Gt.totalChunks," ",t("kb.totalChunks")," \xB7 Top ",Gt.topK," \xB7 ",Gt.tookMs," ms"]}),Gt.hits.length===0?(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.noHits")}):Gt.hits.map((c,x)=>(0,s.jsxs)("div",{className:"wfc-kb-hit",children:[(0,s.jsxs)("div",{className:"wfc-kb-hit-head",children:[(0,s.jsxs)("span",{className:"wfc-kb-hit-rank",children:["#",x+1]}),(0,s.jsx)("strong",{children:c.title}),(0,s.jsxs)("span",{className:"wfc-kb-hit-meta",children:["chunk ",c.chunkIndex+1," \xB7 ",t("kb.score")," ",c.score.toFixed(3)]})]}),(0,s.jsx)("div",{className:"wfc-kb-hit-text",children:c.text})]},`${c.documentId}-${c.chunkIndex}-${x}`))]})]}):(0,s.jsx)("div",{className:"wfc-run-empty",children:t("kb.selectHint")})})]})]})]})}),Xo&&Ve&&T&&(0,s.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Ou,children:(0,s.jsxs)("div",{className:"wfc-single",role:"dialog","aria-modal":"true","aria-label":t("single.title"),onClick:c=>c.stopPropagation(),children:[(0,s.jsxs)("div",{className:"wfc-monitor-head",children:[(0,s.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,s.jsxs)("strong",{children:[t("single.title")," \xB7 ",T.title]}),(0,s.jsx)("span",{children:t("single.desc")})]}),(0,s.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,s.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Ou,children:t("single.cancel")})})]}),(0,s.jsxs)("div",{className:"wfc-single-body",children:[(0,s.jsxs)("label",{className:"wfc-field",children:[(0,s.jsx)("span",{children:t("single.input")}),(0,s.jsx)("textarea",{value:Qo,onChange:c=>hi(c.target.value),rows:5,placeholder:"{{input}}"})]}),(0,s.jsx)("p",{className:"wfc-inspector-hint",children:t("single.note")}),(0,s.jsx)("div",{className:"wfc-single-actions",children:(0,s.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Dg,disabled:E!==null,children:t("single.run")})})]})]})})]})}function qh(){return(0,s.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,s.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,s.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,s.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,s.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var xN=["slots","locale"];function kN(e){let n=e.locale;e.effect(()=>n.register(pi,{zh:bu,en:iN}),"workflow-canvas: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-workflow-canvas",r.textContent=`${Xm}
${Qm}`,document.head.appendChild(r),()=>{r.remove()}},"workflow-canvas: styles");let t=n.bind(pi),o=()=>(0,s.jsx)(zc,{children:(0,s.jsx)(Uh,{locale:n})});e.slots.inject("main",()=>e.slots.register({name:"main",key:hu,locale:pi},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:hu,order:20,locale:pi,label:()=>t("panel")},qh))}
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
