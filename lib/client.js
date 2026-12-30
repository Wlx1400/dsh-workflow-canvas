var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-workflow-canvas", factory: (require) => {
"use strict";var Ym=Object.create;var Zo=Object.defineProperty;var Wm=Object.getOwnPropertyDescriptor;var Xm=Object.getOwnPropertyNames;var Jm=Object.getPrototypeOf,Gm=Object.prototype.hasOwnProperty;var Zm=(e,n,t)=>n in e?Zo(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var ci=(e,n)=>()=>(n||e((n={exports:{}}).exports,n),n.exports),Qm=(e,n)=>{for(var t in n)Zo(e,t,{get:n[t],enumerable:!0})},_c=(e,n,t,o)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Xm(n))!Gm.call(e,r)&&r!==t&&Zo(e,r,{get:()=>n[r],enumerable:!(o=Wm(n,r))||o.enumerable});return e};var da=(e,n,t)=>(t=e!=null?Ym(Jm(e)):{},_c(n||!e||!e.__esModule?Zo(t,"default",{value:e,enumerable:!0}):t,e)),eh=e=>_c(Zo({},"__esModule",{value:!0}),e);var fa=(e,n,t)=>Zm(e,typeof n!="symbol"?n+"":n,t);var ff=ci(df=>{"use strict";var Oo=require("react");function Wb(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Xb=typeof Object.is=="function"?Object.is:Wb,Jb=Oo.useState,Gb=Oo.useEffect,Zb=Oo.useLayoutEffect,Qb=Oo.useDebugValue;function e0(e,n){var t=n(),o=Jb({inst:{value:t,getSnapshot:n}}),r=o[0].inst,i=o[1];return Zb(function(){r.value=t,r.getSnapshot=n,Ql(r)&&i({inst:r})},[e,t,n]),Gb(function(){return Ql(r)&&i({inst:r}),e(function(){Ql(r)&&i({inst:r})})},[e]),Qb(t),t}function Ql(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Xb(e,t)}catch{return!0}}function t0(e,n){return n()}var n0=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?t0:e0;df.useSyncExternalStore=Oo.useSyncExternalStore!==void 0?Oo.useSyncExternalStore:n0});var mf=ci((VC,pf)=>{"use strict";pf.exports=ff()});var gf=ci(hf=>{"use strict";var Ds=require("react"),o0=mf();function r0(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var i0=typeof Object.is=="function"?Object.is:r0,s0=o0.useSyncExternalStore,a0=Ds.useRef,l0=Ds.useEffect,c0=Ds.useMemo,u0=Ds.useDebugValue;hf.useSyncExternalStoreWithSelector=function(e,n,t,o,r){var i=a0(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=c0(function(){function c(h){if(!u){if(u=!0,p=h,h=o(h),r!==void 0&&s.hasValue){var y=s.value;if(r(y,h))return m=y}return m=h}if(y=m,i0(p,h))return y;var g=o(h);return r!==void 0&&r(y,g)?(p=h,y):(p=h,m=g)}var u=!1,p,m,f=t===void 0?null:t;return[function(){return c(n())},f===null?void 0:function(){return c(f())}]},[n,t,o,r]);var a=s0(e,i[0],i[1]);return l0(function(){s.hasValue=!0,s.value=a},[a]),u0(a),a}});var yf=ci((BC,wf)=>{"use strict";wf.exports=gf()});var Qx={};Qm(Qx,{PANEL_ID:()=>lc,StudioIcon:()=>lm,StudioNodeView:()=>dt,StudioPage:()=>am,apply:()=>Zx,inject:()=>Gx,nodeTypes:()=>sm});module.exports=eh(Qx);var L=da(require("react"),1);var ui=Symbol.for("yaml.alias"),di=Symbol.for("yaml.document"),St=Symbol.for("yaml.map"),pa=Symbol.for("yaml.pair"),lt=Symbol.for("yaml.scalar"),Gt=Symbol.for("yaml.seq"),nt=Symbol.for("yaml.node.type"),Nt=e=>!!e&&typeof e=="object"&&e[nt]===ui,Vt=e=>!!e&&typeof e=="object"&&e[nt]===di,_t=e=>!!e&&typeof e=="object"&&e[nt]===St,xe=e=>!!e&&typeof e=="object"&&e[nt]===pa,ye=e=>!!e&&typeof e=="object"&&e[nt]===lt,Et=e=>!!e&&typeof e=="object"&&e[nt]===Gt;function Ee(e){if(e&&typeof e=="object")switch(e[nt]){case St:case Gt:return!0}return!1}function ke(e){if(e&&typeof e=="object")switch(e[nt]){case ui:case St:case lt:case Gt:return!0}return!1}var fi=e=>(ye(e)||Ee(e))&&!!e.anchor;var rt=Symbol("break visit"),Ec=Symbol("skip children"),zt=Symbol("remove node");function Bt(e,n){let t=Cc(n);Vt(e)?oo(null,e.contents,t,Object.freeze([e]))===zt&&(e.contents=null):oo(null,e,t,Object.freeze([]))}Bt.BREAK=rt;Bt.SKIP=Ec;Bt.REMOVE=zt;function oo(e,n,t,o){let r=Mc(e,n,t,o);if(ke(r)||xe(r))return Tc(e,o,r),oo(e,r,t,o);if(typeof r!="symbol"){if(Ee(n)){o=Object.freeze(o.concat(n));for(let i=0;i<n.items.length;++i){let s=oo(i,n.items[i],t,o);if(typeof s=="number")i=s-1;else{if(s===rt)return rt;s===zt&&(n.items.splice(i,1),i-=1)}}}else if(xe(n)){o=Object.freeze(o.concat(n));let i=oo("key",n.key,t,o);if(i===rt)return rt;i===zt&&(n.key=null);let s=oo("value",n.value,t,o);if(s===rt)return rt;s===zt&&(n.value=null)}}return r}async function pi(e,n){let t=Cc(n);Vt(e)?await ro(null,e.contents,t,Object.freeze([e]))===zt&&(e.contents=null):await ro(null,e,t,Object.freeze([]))}pi.BREAK=rt;pi.SKIP=Ec;pi.REMOVE=zt;async function ro(e,n,t,o){let r=await Mc(e,n,t,o);if(ke(r)||xe(r))return Tc(e,o,r),ro(e,r,t,o);if(typeof r!="symbol"){if(Ee(n)){o=Object.freeze(o.concat(n));for(let i=0;i<n.items.length;++i){let s=await ro(i,n.items[i],t,o);if(typeof s=="number")i=s-1;else{if(s===rt)return rt;s===zt&&(n.items.splice(i,1),i-=1)}}}else if(xe(n)){o=Object.freeze(o.concat(n));let i=await ro("key",n.key,t,o);if(i===rt)return rt;i===zt&&(n.key=null);let s=await ro("value",n.value,t,o);if(s===rt)return rt;s===zt&&(n.value=null)}}return r}function Cc(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function Mc(e,n,t,o){if(typeof t=="function")return t(e,n,o);if(_t(n))return t.Map?.(e,n,o);if(Et(n))return t.Seq?.(e,n,o);if(xe(n))return t.Pair?.(e,n,o);if(ye(n))return t.Scalar?.(e,n,o);if(Nt(n))return t.Alias?.(e,n,o)}function Tc(e,n,t){let o=n[n.length-1];if(Ee(o))o.items[e]=t;else if(xe(o))e==="key"?o.key=t:o.value=t;else if(Vt(o))o.contents=t;else{let r=Nt(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var th={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},nh=e=>e.replace(/[!,[\]{}]/g,n=>th[n]),jt=class e{constructor(n,t){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,n),this.tags=Object.assign({},e.defaultTags,t)}clone(){let n=new e(this.yaml,this.tags);return n.docStart=this.docStart,n}atDocument(){let n=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return n}add(n,t){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=n.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(t(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[i,s]=o;return this.tags[i]=s,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return t(0,"%YAML directive should contain exactly one part"),!1;let[i]=o;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let s=/^\d+\.\d+$/.test(i);return t(6,`Unsupported YAML version ${i}`,s),!1}}default:return t(0,`Unknown directive ${r}`,!0),!1}}tagName(n,t){if(n==="!")return"!";if(n[0]!=="!")return t(`Not a valid tag: ${n}`),null;if(n[1]==="<"){let s=n.slice(2,-1);return s==="!"||s==="!!"?(t(`Verbatim tags aren't resolved, so ${n} is invalid.`),null):(n[n.length-1]!==">"&&t("Verbatim tags must end with a >"),s)}let[,o,r]=n.match(/^(.*!)([^!]*)$/s);r||t(`The ${n} tag has no suffix`);let i=this.tags[o];if(i)try{return i+decodeURIComponent(r)}catch(s){return t(String(s)),null}return o==="!"?n:(t(`Could not resolve tag: ${n}`),null)}tagString(n){for(let[t,o]of Object.entries(this.tags))if(n.startsWith(o))return t+nh(n.substring(o.length));return n[0]==="!"?n:`!<${n}>`}toString(n){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(n&&o.length>0&&ke(n.contents)){let i={};Bt(n.contents,(s,a)=>{ke(a)&&a.tag&&(i[a.tag]=!0)}),r=Object.keys(i)}else r=[];for(let[i,s]of o)i==="!!"&&s==="tag:yaml.org,2002:"||(!n||r.some(a=>a.startsWith(s)))&&t.push(`%TAG ${i} ${s}`);return t.join(`
`)}};jt.defaultYaml={explicit:!1,version:"1.2"};jt.defaultTags={"!!":"tag:yaml.org,2002:"};function mi(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(t)}return!0}function ma(e){let n=new Set;return Bt(e,{Value(t,o){o.anchor&&n.add(o.anchor)}}),n}function ha(e,n){for(let t=1;;++t){let o=`${e}${t}`;if(!n.has(o))return o}}function Ac(e,n){let t=[],o=new Map,r=null;return{onAnchor:i=>{t.push(i),r??(r=ma(e));let s=ha(n,r);return r.add(s),s},setAnchors:()=>{for(let i of t){let s=o.get(i);if(typeof s=="object"&&s.anchor&&(ye(s.node)||Ee(s.node)))s.node.anchor=s.anchor;else{let a=new Error("Failed to resolve repeated object (this should not happen)");throw a.source=i,a}}},sourceObjects:o}}function cn(e,n,t,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,i=o.length;r<i;++r){let s=o[r],a=cn(e,o,String(r),s);a===void 0?delete o[r]:a!==s&&(o[r]=a)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let i=o.get(r),s=cn(e,o,r,i);s===void 0?o.delete(r):s!==i&&o.set(r,s)}else if(o instanceof Set)for(let r of Array.from(o)){let i=cn(e,o,r,r);i===void 0?o.delete(r):i!==r&&(o.delete(r),o.add(i))}else for(let[r,i]of Object.entries(o)){let s=cn(e,o,r,i);s===void 0?delete o[r]:s!==i&&(o[r]=s)}return e.call(n,t,o)}function je(e,n,t){if(Array.isArray(e))return e.map((o,r)=>je(o,String(r),t));if(e&&typeof e.toJSON=="function"){if(!t||!fi(e))return e.toJSON(n,t);let o={aliasCount:0,count:1,res:void 0};t.anchors.set(e,o),t.onCreate=i=>{o.res=i,delete t.onCreate};let r=e.toJSON(n,t);return t.onCreate&&t.onCreate(r),r}return typeof e=="bigint"&&!t?.keep?Number(e):e}var un=class{constructor(n){Object.defineProperty(this,nt,{value:n})}clone(){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(n.range=this.range.slice()),n}toJS(n,{mapAsMap:t,maxAliasCount:o,onAnchor:r,reviver:i}={}){if(!Vt(n))throw new TypeError("A document argument is required");let s={anchors:new Map,doc:n,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},a=je(this,"",s);if(typeof r=="function")for(let{count:c,res:u}of s.anchors.values())r(u,c);return typeof i=="function"?cn(i,{"":a},"",a):a}};var Zt=class extends un{constructor(n){super(ui),this.source=n,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(n,t){if(t?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;t?.aliasResolveCache?o=t.aliasResolveCache:(o=[],Bt(n,{Node:(i,s)=>{(Nt(s)||fi(s))&&o.push(s)}}),t&&(t.aliasResolveCache=o));let r;for(let i of o){if(i===this)break;i.anchor===this.source&&(r=i)}if(r&&t){let{anchors:i,doc:s,maxAliasCount:a}=t,c=i.get(r);if(c||(je(r,null,t),c=i.get(r)),c?.res===void 0){let u="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(u)}if(a>=0&&(c.count+=1,c.aliasCount===0&&(c.aliasCount=hi(s,r,i)),c.count*c.aliasCount>a)){let u="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(u)}}return r}toJSON(n,t){if(!t)return{source:this.source};let o=this.resolve(t.doc,t);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return t.anchors.get(o).res}toString(n,t,o){let r=`*${this.source}`;if(n){if(mi(this.source),n.options.verifyAliasOrder&&!n.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(n.implicitKey)return`${r} `}return r}};function hi(e,n,t){if(Nt(n)){let o=n.resolve(e),r=t&&o&&t.get(o);return r?r.count*r.aliasCount:0}else if(Ee(n)){let o=0;for(let r of n.items){let i=hi(e,r,t);i>o&&(o=i)}return o}else if(xe(n)){let o=hi(e,n.key,t),r=hi(e,n.value,t);return Math.max(o,r)}return 1}var gi=e=>!e||typeof e!="function"&&typeof e!="object",se=class extends un{constructor(n){super(lt),this.value=n}toJSON(n,t){return t?.keep?this.value:je(this.value,n,t)}toString(){return String(this.value)}};se.BLOCK_FOLDED="BLOCK_FOLDED";se.BLOCK_LITERAL="BLOCK_LITERAL";se.PLAIN="PLAIN";se.QUOTE_DOUBLE="QUOTE_DOUBLE";se.QUOTE_SINGLE="QUOTE_SINGLE";var oh="tag:yaml.org,2002:";function rh(e,n,t){if(n){let o=t.filter(i=>i.tag===n),r=o.find(i=>!i.format)??o[0];if(!r)throw new Error(`Tag ${n} not found`);return r}return t.find(o=>o.identify?.(e)&&!o.format)}function Qt(e,n,t){if(Vt(e)&&(e=e.contents),ke(e))return e;if(xe(e)){let m=t.schema[St].createNode?.(t.schema,null,t);return m.items.push(e),m}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:i,schema:s,sourceObjects:a}=t,c;if(o&&e&&typeof e=="object"){if(c=a.get(e),c)return c.anchor??(c.anchor=r(e)),new Zt(c.anchor);c={anchor:null,node:null},a.set(e,c)}n?.startsWith("!!")&&(n=oh+n.slice(2));let u=rh(e,n,s.tags);if(!u){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let m=new se(e);return c&&(c.node=m),m}u=e instanceof Map?s[St]:Symbol.iterator in Object(e)?s[Gt]:s[St]}i&&(i(u),delete t.onTagObj);let p=u?.createNode?u.createNode(t.schema,e,t):typeof u?.nodeClass?.from=="function"?u.nodeClass.from(t.schema,e,t):new se(e);return n?p.tag=n:u.default||(p.tag=u.tag),c&&(c.node=p),p}function Qo(e,n,t){let o=t;for(let r=n.length-1;r>=0;--r){let i=n[r];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let s=[];s[i]=o,o=s}else o=new Map([[i,o]])}return Qt(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var so=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,io=class extends un{constructor(n,t){super(n),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(n){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return n&&(t.schema=n),t.items=t.items.map(o=>ke(o)||xe(o)?o.clone(n):o),this.range&&(t.range=this.range.slice()),t}addIn(n,t){if(so(n))this.add(t);else{let[o,...r]=n,i=this.get(o,!0);if(Ee(i))i.addIn(r,t);else if(i===void 0&&this.schema)this.set(o,Qo(this.schema,r,t));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(n){let[t,...o]=n;if(o.length===0)return this.delete(t);let r=this.get(t,!0);if(Ee(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${t}. Remaining path: ${o}`)}getIn(n,t){let[o,...r]=n,i=this.get(o,!0);return r.length===0?!t&&ye(i)?i.value:i:Ee(i)?i.getIn(r,t):void 0}hasAllNullValues(n){return this.items.every(t=>{if(!xe(t))return!1;let o=t.value;return o==null||n&&ye(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(n){let[t,...o]=n;if(o.length===0)return this.has(t);let r=this.get(t,!0);return Ee(r)?r.hasIn(o):!1}setIn(n,t){let[o,...r]=n;if(r.length===0)this.set(o,t);else{let i=this.get(o,!0);if(Ee(i))i.setIn(r,t);else if(i===void 0&&this.schema)this.set(o,Qo(this.schema,r,t));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var Ic=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function mt(e,n){return/^\n+$/.test(e)?e.substring(1):n?e.replace(/^(?! *$)/gm,n):e}var Ft=(e,n,t)=>e.endsWith(`
`)?mt(t,n):t.includes(`
`)?`
`+mt(t,n):(e.endsWith(" ")?"":" ")+t;var ga="flow",wi="block",er="quoted";function tr(e,n,t="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:i=20,onFold:s,onOverflow:a}={}){if(!r||r<0)return e;r<i&&(i=0);let c=Math.max(1+i,1+r-n.length);if(e.length<=c)return e;let u=[],p={},m=r-n.length;typeof o=="number"&&(o>r-Math.max(2,i)?u.push(0):m=r-o);let f,h,y=!1,g=-1,w=-1,b=-1;t===wi&&(g=Dc(e,g,n.length),g!==-1&&(m=g+c));for(let v;v=e[g+=1];){if(t===er&&v==="\\"){switch(w=g,e[g+1]){case"x":g+=3;break;case"u":g+=5;break;case"U":g+=9;break;default:g+=1}b=g}if(v===`
`)t===wi&&(g=Dc(e,g,n.length)),m=g+n.length+c,f=void 0;else{if(v===" "&&h&&h!==" "&&h!==`
`&&h!=="	"){let k=e[g+1];k&&k!==" "&&k!==`
`&&k!=="	"&&(f=g)}if(g>=m)if(f)u.push(f),m=f+c,f=void 0;else if(t===er){for(;h===" "||h==="	";)h=v,v=e[g+=1],y=!0;let k=g>b+1?g-2:w-1;if(p[k])return e;u.push(k),p[k]=!0,m=k+c,f=void 0}else y=!0}h=v}if(y&&a&&a(),u.length===0)return e;s&&s();let N=e.slice(0,u[0]);for(let v=0;v<u.length;++v){let k=u[v],S=u[v+1]||e.length;k===0?N=`
${n}${e.slice(0,S)}`:(t===er&&p[k]&&(N+=`${e[k]}\\`),N+=`
${n}${e.slice(k+1,S)}`)}return N}function Dc(e,n,t){let o=n,r=n+1,i=e[r];for(;i===" "||i==="	";)if(n<r+t)i=e[++n];else{do i=e[++n];while(i&&i!==`
`);o=n,r=n+1,i=e[r]}return o}var bi=(e,n)=>({indentAtStart:n?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),vi=e=>/^(%|---|\.\.\.)/m.test(e);function ih(e,n,t){if(!n||n<0)return!1;let o=n-t,r=e.length;if(r<=o)return!1;for(let i=0,s=0;i<r;++i)if(e[i]===`
`){if(i-s>o)return!0;if(s=i+1,r-s<=o)return!1}return!0}function nr(e,n){let t=JSON.stringify(e);if(n.options.doubleQuotedAsJSON)return t;let{implicitKey:o}=n,r=n.options.doubleQuotedMinMultiLineLength,i=n.indent||(vi(e)?"  ":""),s="",a=0;for(let c=0,u=t[c];u;u=t[++c])if(u===" "&&t[c+1]==="\\"&&t[c+2]==="n"&&(s+=t.slice(a,c)+"\\ ",c+=1,a=c,u="\\"),u==="\\")switch(t[c+1]){case"u":{s+=t.slice(a,c);let p=t.substr(c+2,4);switch(p){case"0000":s+="\\0";break;case"0007":s+="\\a";break;case"000b":s+="\\v";break;case"001b":s+="\\e";break;case"0085":s+="\\N";break;case"00a0":s+="\\_";break;case"2028":s+="\\L";break;case"2029":s+="\\P";break;default:p.substr(0,2)==="00"?s+="\\x"+p.substr(2):s+=t.substr(c,6)}c+=5,a=c+1}break;case"n":if(o||t[c+2]==='"'||t.length<r)c+=1;else{for(s+=t.slice(a,c)+`

`;t[c+2]==="\\"&&t[c+3]==="n"&&t[c+4]!=='"';)s+=`
`,c+=2;s+=i,t[c+2]===" "&&(s+="\\"),c+=1,a=c+1}break;default:c+=1}return s=a?s+t.slice(a):t,o?s:tr(s,i,er,bi(n,!1))}function wa(e,n){if(n.options.singleQuote===!1||n.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return nr(e,n);let t=n.indent||(vi(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${t}`)+"'";return n.implicitKey?o:tr(o,t,ga,bi(n,!1))}function ao(e,n){let{singleQuote:t}=n.options,o;if(t===!1)o=nr;else{let r=e.includes('"'),i=e.includes("'");r&&!i?o=wa:i&&!r?o=nr:o=t?wa:nr}return o(e,n)}var ya;try{ya=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{ya=/\n+(?!\n|$)/g}function yi({comment:e,type:n,value:t},o,r,i){let{blockQuote:s,commentString:a,lineWidth:c}=o.options;if(!s||/\n[\t ]+$/.test(t))return ao(t,o);let u=o.indent||(o.forceBlockIndent||vi(t)?"  ":""),p=s==="literal"?!0:s==="folded"||n===se.BLOCK_FOLDED?!1:n===se.BLOCK_LITERAL?!0:!ih(t,c,u.length);if(!t)return p?`|
`:`>
`;let m,f;for(f=t.length;f>0;--f){let S=t[f-1];if(S!==`
`&&S!=="	"&&S!==" ")break}let h=t.substring(f),y=h.indexOf(`
`);y===-1?m="-":t===h||y!==h.length-1?(m="+",i&&i()):m="",h&&(t=t.slice(0,-h.length),h[h.length-1]===`
`&&(h=h.slice(0,-1)),h=h.replace(ya,`$&${u}`));let g=!1,w,b=-1;for(w=0;w<t.length;++w){let S=t[w];if(S===" ")g=!0;else if(S===`
`)b=w;else break}let N=t.substring(0,b<w?b+1:w);N&&(t=t.substring(N.length),N=N.replace(/\n+/g,`$&${u}`));let k=(g?u?"2":"1":"")+m;if(e&&(k+=" "+a(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!p){let S=t.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${u}`),C=!1,T=bi(o,!0);s!=="folded"&&n!==se.BLOCK_FOLDED&&(T.onOverflow=()=>{C=!0});let M=tr(`${N}${S}${h}`,u,wi,T);if(!C)return`>${k}
${u}${M}`}return t=t.replace(/\n+/g,`$&${u}`),`|${k}
${u}${N}${t}${h}`}function sh(e,n,t,o){let{type:r,value:i}=e,{actualString:s,implicitKey:a,indent:c,indentStep:u,inFlow:p}=n;if(a&&i.includes(`
`)||p&&/[[\]{},]/.test(i))return ao(i,n);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return a||p||!i.includes(`
`)?ao(i,n):yi(e,n,t,o);if(!a&&!p&&r!==se.PLAIN&&i.includes(`
`))return yi(e,n,t,o);if(vi(i)){if(c==="")return n.forceBlockIndent=!0,yi(e,n,t,o);if(a&&c===u)return ao(i,n)}let m=i.replace(/\n+/g,`$&
${c}`);if(s){let f=g=>g.default&&g.tag!=="tag:yaml.org,2002:str"&&g.test?.test(m),{compat:h,tags:y}=n.doc.schema;if(y.some(f)||h?.some(f))return ao(i,n)}return a?m:tr(m,c,ga,bi(n,!1))}function An(e,n,t,o){let{implicitKey:r,inFlow:i}=n,s=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:a}=e;a!==se.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(s.value)&&(a=se.QUOTE_DOUBLE);let c=p=>{switch(p){case se.BLOCK_FOLDED:case se.BLOCK_LITERAL:return r||i?ao(s.value,n):yi(s,n,t,o);case se.QUOTE_DOUBLE:return nr(s.value,n);case se.QUOTE_SINGLE:return wa(s.value,n);case se.PLAIN:return sh(s,n,t,o);default:return null}},u=c(a);if(u===null){let{defaultKeyType:p,defaultStringType:m}=n.options,f=r&&p||m;if(u=c(f),u===null)throw new Error(`Unsupported default string type ${f}`)}return u}function xi(e,n){let t=Object.assign({blockQuote:!0,commentString:Ic,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,n),o;switch(t.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:t.flowCollectionPadding?" ":"",indent:"",indentStep:typeof t.indent=="number"?" ".repeat(t.indent):"  ",inFlow:o,options:t}}function ah(e,n){if(n.tag){let r=e.filter(i=>i.tag===n.tag);if(r.length>0)return r.find(i=>i.format===n.format)??r[0]}let t,o;if(ye(n)){o=n.value;let r=e.filter(i=>i.identify?.(o));if(r.length>1){let i=r.filter(s=>s.test);i.length>0&&(r=i)}t=r.find(i=>i.format===n.format)??r.find(i=>!i.format)}else o=n,t=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!t){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return t}function lh(e,n,{anchors:t,doc:o}){if(!o.directives)return"";let r=[],i=(ye(e)||Ee(e))&&e.anchor;i&&mi(i)&&(t.add(i),r.push(`&${i}`));let s=e.tag??(n.default?null:n.tag);return s&&r.push(o.directives.tagString(s)),r.join(" ")}function en(e,n,t,o){if(xe(e))return e.toString(n,t,o);if(Nt(e)){if(n.doc.directives)return e.toString(n);if(n.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");n.resolvedAliases?n.resolvedAliases.add(e):n.resolvedAliases=new Set([e]),e=e.resolve(n.doc)}let r,i=ke(e)?e:n.doc.createNode(e,{onTagObj:c=>r=c});r??(r=ah(n.doc.schema.tags,i));let s=lh(i,r,n);s.length>0&&(n.indentAtStart=(n.indentAtStart??0)+s.length+1);let a=typeof r.stringify=="function"?r.stringify(i,n,t,o):ye(i)?An(i,n,t,o):i.toString(n,t,o);return s?ye(i)||a[0]==="{"||a[0]==="["?`${s} ${a}`:`${s}
${n.indent}${a}`:a}function Oc({key:e,value:n},t,o,r){let{allNullValues:i,doc:s,indent:a,indentStep:c,options:{commentString:u,indentSeq:p,simpleKeys:m}}=t,f=ke(e)&&e.comment||null;if(m){if(f)throw new Error("With simple keys, key nodes cannot have comments");if(Ee(e)||!ke(e)&&typeof e=="object"){let T="With simple keys, collection cannot be used as a key value";throw new Error(T)}}let h=!m&&(!e||f&&n==null&&!t.inFlow||Ee(e)||(ye(e)?e.type===se.BLOCK_FOLDED||e.type===se.BLOCK_LITERAL:typeof e=="object"));t=Object.assign({},t,{allNullValues:!1,implicitKey:!h&&(m||!i),indent:a+c});let y=!1,g=!1,w=en(e,t,()=>y=!0,()=>g=!0);if(!h&&!t.inFlow&&w.length>1024){if(m)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");h=!0}if(t.inFlow){if(i||n==null)return y&&o&&o(),w===""?"?":h?`? ${w}`:w}else if(i&&!m||n==null&&h)return w=`? ${w}`,f&&!y?w+=Ft(w,t.indent,u(f)):g&&r&&r(),w;y&&(f=null),h?(f&&(w+=Ft(w,t.indent,u(f))),w=`? ${w}
${a}:`):(w=`${w}:`,f&&(w+=Ft(w,t.indent,u(f))));let b,N,v;ke(n)?(b=!!n.spaceBefore,N=n.commentBefore,v=n.comment):(b=!1,N=null,v=null,n&&typeof n=="object"&&(n=s.createNode(n))),t.implicitKey=!1,!h&&!f&&ye(n)&&(t.indentAtStart=w.length+1),g=!1,!p&&c.length>=2&&!t.inFlow&&!h&&Et(n)&&!n.flow&&!n.tag&&!n.anchor&&(t.indent=t.indent.substring(2));let k=!1,S=en(n,t,()=>k=!0,()=>g=!0),C=" ";if(f||b||N){if(C=b?`
`:"",N){let T=u(N);C+=`
${mt(T,t.indent)}`}S===""&&!t.inFlow?C===`
`&&v&&(C=`

`):C+=`
${t.indent}`}else if(!h&&Ee(n)){let T=S[0],M=S.indexOf(`
`),O=M!==-1,W=t.inFlow??n.flow??n.items.length===0;if(O||!W){let B=!1;if(O&&(T==="&"||T==="!")){let Y=S.indexOf(" ");T==="&"&&Y!==-1&&Y<M&&S[Y+1]==="!"&&(Y=S.indexOf(" ",Y+1)),(Y===-1||M<Y)&&(B=!0)}B||(C=`
${t.indent}`)}}else(S===""||S[0]===`
`)&&(C="");return w+=C+S,t.inFlow?k&&o&&o():v&&!k?w+=Ft(w,t.indent,u(v)):g&&r&&r(),w}function ki(e,n){(e==="debug"||e==="warn")&&console.warn(n)}var Si="<<",Ct={identify:e=>e===Si||typeof e=="symbol"&&e.description===Si,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new se(Symbol(Si)),{addToJSMap:va}),stringify:()=>Si},Pc=(e,n)=>(Ct.identify(n)||ye(n)&&(!n.type||n.type===se.PLAIN)&&Ct.identify(n.value))&&e?.doc.schema.tags.some(t=>t.tag===Ct.tag&&t.default);function va(e,n,t){let o=Lc(e,t);if(Et(o))for(let r of o.items)ba(e,n,r);else if(Array.isArray(o))for(let r of o)ba(e,n,r);else ba(e,n,o)}function ba(e,n,t){let o=Lc(e,t);if(!_t(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[i,s]of r)n instanceof Map?n.has(i)||n.set(i,s):n instanceof Set?n.add(i):Object.prototype.hasOwnProperty.call(n,i)||Object.defineProperty(n,i,{value:s,writable:!0,enumerable:!0,configurable:!0});return n}function Lc(e,n){return e&&Nt(n)?n.resolve(e.doc,e):n}function Ni(e,n,{key:t,value:o}){if(ke(t)&&t.addToJSMap)t.addToJSMap(e,n,o);else if(Pc(e,t))va(e,n,o);else{let r=je(t,"",e);if(n instanceof Map)n.set(r,je(o,r,e));else if(n instanceof Set)n.add(r);else{let i=ch(t,r,e),s=je(o,i,e);i in n?Object.defineProperty(n,i,{value:s,writable:!0,enumerable:!0,configurable:!0}):n[i]=s}}return n}function ch(e,n,t){if(n===null)return"";if(typeof n!="object")return String(n);if(ke(e)&&t?.doc){let o=xi(t.doc,{});o.anchors=new Set;for(let i of t.anchors.keys())o.anchors.add(i.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!t.mapKeyWarned){let i=JSON.stringify(r);i.length>40&&(i=i.substring(0,36)+'..."'),ki(t.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),t.mapKeyWarned=!0}return r}return JSON.stringify(n)}function lo(e,n,t){let o=Qt(e,void 0,t),r=Qt(n,void 0,t);return new Le(o,r)}var Le=class e{constructor(n,t=null){Object.defineProperty(this,nt,{value:pa}),this.key=n,this.value=t}clone(n){let{key:t,value:o}=this;return ke(t)&&(t=t.clone(n)),ke(o)&&(o=o.clone(n)),new e(t,o)}toJSON(n,t){let o=t?.mapAsMap?new Map:{};return Ni(t,o,this)}toString(n,t,o){return n?.doc?Oc(this,n,t,o):JSON.stringify(this)}};function Ei(e,n,t){return(n.inFlow??e.flow?dh:uh)(e,n,t)}function uh({comment:e,items:n},t,{blockItemPrefix:o,flowChars:r,itemIndent:i,onChompKeep:s,onComment:a}){let{indent:c,options:{commentString:u}}=t,p=Object.assign({},t,{indent:i,type:null}),m=!1,f=[];for(let y=0;y<n.length;++y){let g=n[y],w=null;if(ke(g))!m&&g.spaceBefore&&f.push(""),_i(t,f,g.commentBefore,m),g.comment&&(w=g.comment);else if(xe(g)){let N=ke(g.key)?g.key:null;N&&(!m&&N.spaceBefore&&f.push(""),_i(t,f,N.commentBefore,m))}m=!1;let b=en(g,p,()=>w=null,()=>m=!0);w&&(b+=Ft(b,i,u(w))),m&&w&&(m=!1),f.push(o+b)}let h;if(f.length===0)h=r.start+r.end;else{h=f[0];for(let y=1;y<f.length;++y){let g=f[y];h+=g?`
${c}${g}`:`
`}}return e?(h+=`
`+mt(u(e),c),a&&a()):m&&s&&s(),h}function dh({items:e},n,{flowChars:t,itemIndent:o}){let{indent:r,indentStep:i,flowCollectionPadding:s,options:{commentString:a}}=n;o+=i;let c=Object.assign({},n,{indent:o,inFlow:!0,type:null}),u=!1,p=0,m=[];for(let y=0;y<e.length;++y){let g=e[y],w=null;if(ke(g))g.spaceBefore&&m.push(""),_i(n,m,g.commentBefore,!1),g.comment&&(w=g.comment);else if(xe(g)){let N=ke(g.key)?g.key:null;N&&(N.spaceBefore&&m.push(""),_i(n,m,N.commentBefore,!1),N.comment&&(u=!0));let v=ke(g.value)?g.value:null;v?(v.comment&&(w=v.comment),v.commentBefore&&(u=!0)):g.value==null&&N?.comment&&(w=N.comment)}w&&(u=!0);let b=en(g,c,()=>w=null);u||(u=m.length>p||b.includes(`
`)),y<e.length-1?b+=",":n.options.trailingComma&&(n.options.lineWidth>0&&(u||(u=m.reduce((N,v)=>N+v.length+2,2)+(b.length+2)>n.options.lineWidth)),u&&(b+=",")),w&&(b+=Ft(b,o,a(w))),m.push(b),p=m.length}let{start:f,end:h}=t;if(m.length===0)return f+h;if(!u){let y=m.reduce((g,w)=>g+w.length+2,2);u=n.options.lineWidth>0&&y>n.options.lineWidth}if(u){let y=f;for(let g of m)y+=g?`
${i}${r}${g}`:`
`;return`${y}
${r}${h}`}else return`${f}${s}${m.join(" ")}${s}${h}`}function _i({indent:e,options:{commentString:n}},t,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let i=mt(n(o),e);t.push(i.trimStart())}}function dn(e,n){let t=ye(n)?n.value:n;for(let o of e)if(xe(o)&&(o.key===n||o.key===t||ye(o.key)&&o.key.value===t))return o}var He=class extends io{static get tagName(){return"tag:yaml.org,2002:map"}constructor(n){super(St,n),this.items=[]}static from(n,t,o){let{keepUndefined:r,replacer:i}=o,s=new this(n),a=(c,u)=>{if(typeof i=="function")u=i.call(t,c,u);else if(Array.isArray(i)&&!i.includes(c))return;(u!==void 0||r)&&s.items.push(lo(c,u,o))};if(t instanceof Map)for(let[c,u]of t)a(c,u);else if(t&&typeof t=="object")for(let c of Object.keys(t))a(c,t[c]);return typeof n.sortMapEntries=="function"&&s.items.sort(n.sortMapEntries),s}add(n,t){let o;xe(n)?o=n:!n||typeof n!="object"||!("key"in n)?o=new Le(n,n?.value):o=new Le(n.key,n.value);let r=dn(this.items,o.key),i=this.schema?.sortMapEntries;if(r){if(!t)throw new Error(`Key ${o.key} already set`);ye(r.value)&&gi(o.value)?r.value.value=o.value:r.value=o.value}else if(i){let s=this.items.findIndex(a=>i(o,a)<0);s===-1?this.items.push(o):this.items.splice(s,0,o)}else this.items.push(o)}delete(n){let t=dn(this.items,n);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(n,t){let r=dn(this.items,n)?.value;return(!t&&ye(r)?r.value:r)??void 0}has(n){return!!dn(this.items,n)}set(n,t){this.add(new Le(n,t),!0)}toJSON(n,t,o){let r=o?new o:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(r);for(let i of this.items)Ni(t,r,i);return r}toString(n,t,o){if(!n)return JSON.stringify(this);for(let r of this.items)if(!xe(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!n.allNullValues&&this.hasAllNullValues(!1)&&(n=Object.assign({},n,{allNullValues:!0})),Ei(this,n,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:n.indent||"",onChompKeep:o,onComment:t})}};var Mt={collection:"map",default:!0,nodeClass:He,tag:"tag:yaml.org,2002:map",resolve(e,n){return _t(e)||n("Expected a mapping for this tag"),e},createNode:(e,n,t)=>He.from(e,n,t)};var Ge=class extends io{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(n){super(Gt,n),this.items=[]}add(n){this.items.push(n)}delete(n){let t=Ci(n);return typeof t!="number"?!1:this.items.splice(t,1).length>0}get(n,t){let o=Ci(n);if(typeof o!="number")return;let r=this.items[o];return!t&&ye(r)?r.value:r}has(n){let t=Ci(n);return typeof t=="number"&&t<this.items.length}set(n,t){let o=Ci(n);if(typeof o!="number")throw new Error(`Expected a valid index, not ${n}.`);let r=this.items[o];ye(r)&&gi(t)?r.value=t:this.items[o]=t}toJSON(n,t){let o=[];t?.onCreate&&t.onCreate(o);let r=0;for(let i of this.items)o.push(je(i,String(r++),t));return o}toString(n,t,o){return n?Ei(this,n,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(n.indent||"")+"  ",onChompKeep:o,onComment:t}):JSON.stringify(this)}static from(n,t,o){let{replacer:r}=o,i=new this(n);if(t&&Symbol.iterator in Object(t)){let s=0;for(let a of t){if(typeof r=="function"){let c=t instanceof Set?a:String(s++);a=r.call(t,c,a)}i.items.push(Qt(a,void 0,o))}}return i}};function Ci(e){let n=ye(e)?e.value:e;return n&&typeof n=="string"&&(n=Number(n)),typeof n=="number"&&Number.isInteger(n)&&n>=0?n:null}var Tt={collection:"seq",default:!0,nodeClass:Ge,tag:"tag:yaml.org,2002:seq",resolve(e,n){return Et(e)||n("Expected a sequence for this tag"),e},createNode:(e,n,t)=>Ge.from(e,n,t)};var fn={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,n,t,o){return n=Object.assign({actualString:!0},n),An(e,n,t,o)}};var In={identify:e=>e==null,createNode:()=>new se(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new se(null),stringify:({source:e},n)=>typeof e=="string"&&In.test.test(e)?e:n.options.nullStr};var or={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new se(e[0]==="t"||e[0]==="T"),stringify({source:e,value:n},t){if(e&&or.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(n===o)return e}return n?t.options.trueStr:t.options.falseStr}};function Ze({format:e,minFractionDigits:n,tag:t,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let i=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&n&&(!t||t==="tag:yaml.org,2002:float")&&/^-?\d/.test(i)&&!i.includes("e")){let s=i.indexOf(".");s<0&&(s=i.length,i+=".");let a=n-(i.length-s-1);for(;a-- >0;)i+="0"}return i}var Mi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Ze},Ti={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():Ze(e)}},Ai={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let n=new se(parseFloat(e)),t=e.indexOf(".");return t!==-1&&e[e.length-1]==="0"&&(n.minFractionDigits=e.length-t-1),n},stringify:Ze};var Ii=e=>typeof e=="bigint"||Number.isInteger(e),xa=(e,n,t,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(n),t);function Rc(e,n,t){let{value:o}=e;return Ii(o)&&o>=0?t+o.toString(n):Ze(e)}var Di={identify:e=>Ii(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,n,t)=>xa(e,2,8,t),stringify:e=>Rc(e,8,"0o")},Oi={identify:Ii,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,n,t)=>xa(e,0,10,t),stringify:Ze},Pi={identify:e=>Ii(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,n,t)=>xa(e,2,16,t),stringify:e=>Rc(e,16,"0x")};var $c=[Mt,Tt,fn,In,or,Di,Oi,Pi,Mi,Ti,Ai];function Hc(e){return typeof e=="bigint"||Number.isInteger(e)}var Li=({value:e})=>JSON.stringify(e),fh=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:Li},{identify:e=>e==null,createNode:()=>new se(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:Li},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:Li},{identify:Hc,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,n,{intAsBigInt:t})=>t?BigInt(e):parseInt(e,10),stringify:({value:e})=>Hc(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:Li}],ph={default:!0,tag:"",test:/^/,resolve(e,n){return n(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},Vc=[Mt,Tt].concat(fh,ph);var rr={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,n){if(typeof atob=="function"){let t=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(t.length);for(let r=0;r<t.length;++r)o[r]=t.charCodeAt(r);return o}else return n("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:n,value:t},o,r,i){if(!t)return"";let s=t,a;if(typeof btoa=="function"){let c="";for(let u=0;u<s.length;++u)c+=String.fromCharCode(s[u]);a=btoa(c)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(n??(n=se.BLOCK_LITERAL),n!==se.QUOTE_DOUBLE){let c=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),u=Math.ceil(a.length/c),p=new Array(u);for(let m=0,f=0;m<u;++m,f+=c)p[m]=a.substr(f,c);a=p.join(n===se.BLOCK_LITERAL?`
`:" ")}return An({comment:e,type:n,value:a},o,r,i)}};function ka(e,n){if(Et(e))for(let t=0;t<e.items.length;++t){let o=e.items[t];if(!xe(o)){if(_t(o)){o.items.length>1&&n("Each pair must have its own sequence indicator");let r=o.items[0]||new Le(new se(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let i=r.value??r.key;i.comment=i.comment?`${o.comment}
${i.comment}`:o.comment}o=r}e.items[t]=xe(o)?o:new Le(o)}}else n("Expected a sequence for this tag");return e}function Sa(e,n,t){let{replacer:o}=t,r=new Ge(e);r.tag="tag:yaml.org,2002:pairs";let i=0;if(n&&Symbol.iterator in Object(n))for(let s of n){typeof o=="function"&&(s=o.call(n,String(i++),s));let a,c;if(Array.isArray(s))if(s.length===2)a=s[0],c=s[1];else throw new TypeError(`Expected [key, value] tuple: ${s}`);else if(s&&s instanceof Object){let u=Object.keys(s);if(u.length===1)a=u[0],c=s[a];else throw new TypeError(`Expected tuple with one key, not ${u.length} keys`)}else a=s;r.items.push(lo(a,c,t))}return r}var ir={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:ka,createNode:Sa};var co=class e extends Ge{constructor(){super(),this.add=He.prototype.add.bind(this),this.delete=He.prototype.delete.bind(this),this.get=He.prototype.get.bind(this),this.has=He.prototype.has.bind(this),this.set=He.prototype.set.bind(this),this.tag=e.tag}toJSON(n,t){if(!t)return super.toJSON(n);let o=new Map;t?.onCreate&&t.onCreate(o);for(let r of this.items){let i,s;if(xe(r)?(i=je(r.key,"",t),s=je(r.value,i,t)):i=je(r,"",t),o.has(i))throw new Error("Ordered maps must not include duplicate keys");o.set(i,s)}return o}static from(n,t,o){let r=Sa(n,t,o),i=new this;return i.items=r.items,i}};co.tag="tag:yaml.org,2002:omap";var sr={collection:"seq",identify:e=>e instanceof Map,nodeClass:co,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,n){let t=ka(e,n),o=[];for(let{key:r}of t.items)ye(r)&&(o.includes(r.value)?n(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new co,t)},createNode:(e,n,t)=>co.from(e,n,t)};function zc({value:e,source:n},t){return n&&(e?Na:_a).test.test(n)?n:e?t.options.trueStr:t.options.falseStr}var Na={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new se(!0),stringify:zc},_a={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new se(!1),stringify:zc};var Bc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Ze},jc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let n=Number(e.value);return isFinite(n)?n.toExponential():Ze(e)}},Fc={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let n=new se(parseFloat(e.replace(/_/g,""))),t=e.indexOf(".");if(t!==-1){let o=e.substring(t+1).replace(/_/g,"");o[o.length-1]==="0"&&(n.minFractionDigits=o.length)}return n},stringify:Ze};var ar=e=>typeof e=="bigint"||Number.isInteger(e);function Ri(e,n,t,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(n+=1),e=e.substring(n).replace(/_/g,""),o){switch(t){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let s=BigInt(e);return r==="-"?BigInt(-1)*s:s}let i=parseInt(e,t);return r==="-"?-1*i:i}function Ea(e,n,t){let{value:o}=e;if(ar(o)){let r=o.toString(n);return o<0?"-"+t+r.substr(1):t+r}return Ze(e)}var Kc={identify:ar,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,n,t)=>Ri(e,2,2,t),stringify:e=>Ea(e,2,"0b")},qc={identify:ar,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,n,t)=>Ri(e,1,8,t),stringify:e=>Ea(e,8,"0")},Uc={identify:ar,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,n,t)=>Ri(e,0,10,t),stringify:Ze},Yc={identify:ar,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,n,t)=>Ri(e,2,16,t),stringify:e=>Ea(e,16,"0x")};var uo=class e extends He{constructor(n){super(n),this.tag=e.tag}add(n){let t;xe(n)?t=n:n&&typeof n=="object"&&"key"in n&&"value"in n&&n.value===null?t=new Le(n.key,null):t=new Le(n,null),dn(this.items,t.key)||this.items.push(t)}get(n,t){let o=dn(this.items,n);return!t&&xe(o)?ye(o.key)?o.key.value:o.key:o}set(n,t){if(typeof t!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let o=dn(this.items,n);o&&!t?this.items.splice(this.items.indexOf(o),1):!o&&t&&this.items.push(new Le(n))}toJSON(n,t){return super.toJSON(n,t,Set)}toString(n,t,o){if(!n)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},n,{allNullValues:!0}),t,o);throw new Error("Set items must all have null values")}static from(n,t,o){let{replacer:r}=o,i=new this(n);if(t&&Symbol.iterator in Object(t))for(let s of t)typeof r=="function"&&(s=r.call(t,s,s)),i.items.push(lo(s,null,o));return i}};uo.tag="tag:yaml.org,2002:set";var lr={collection:"map",identify:e=>e instanceof Set,nodeClass:uo,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,n,t)=>uo.from(e,n,t),resolve(e,n){if(_t(e)){if(e.hasAllNullValues(!0))return Object.assign(new uo,e);n("Set items must all have null values")}else n("Expected a mapping for this tag");return e}};function Ca(e,n){let t=e[0],o=t==="-"||t==="+"?e.substring(1):e,r=s=>n?BigInt(s):Number(s),i=o.replace(/_/g,"").split(":").reduce((s,a)=>s*r(60)+r(a),r(0));return t==="-"?r(-1)*i:i}function Wc(e){let{value:n}=e,t=s=>s;if(typeof n=="bigint")t=s=>BigInt(s);else if(isNaN(n)||!isFinite(n))return Ze(e);let o="";n<0&&(o="-",n*=t(-1));let r=t(60),i=[n%r];return n<60?i.unshift(0):(n=(n-i[0])/r,i.unshift(n%r),n>=60&&(n=(n-i[0])/r,i.unshift(n))),o+i.map(s=>String(s).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var $i={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,n,{intAsBigInt:t})=>Ca(e,t),stringify:Wc},Hi={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>Ca(e,!1),stringify:Wc},fo={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let n=e.match(fo.test);if(!n)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,t,o,r,i,s,a]=n.map(Number),c=n[7]?Number((n[7]+"00").substr(1,3)):0,u=Date.UTC(t,o-1,r,i||0,s||0,a||0,c),p=n[8];if(p&&p!=="Z"){let m=Ca(p,!1);Math.abs(m)<30&&(m*=60),u-=6e4*m}return new Date(u)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var Ma=[Mt,Tt,fn,In,Na,_a,Kc,qc,Uc,Yc,Bc,jc,Fc,rr,Ct,sr,ir,lr,$i,Hi,fo];var Xc=new Map([["core",$c],["failsafe",[Mt,Tt,fn]],["json",Vc],["yaml11",Ma],["yaml-1.1",Ma]]),Jc={binary:rr,bool:or,float:Ai,floatExp:Ti,floatNaN:Mi,floatTime:Hi,int:Oi,intHex:Pi,intOct:Di,intTime:$i,map:Mt,merge:Ct,null:In,omap:sr,pairs:ir,seq:Tt,set:lr,timestamp:fo},Gc={"tag:yaml.org,2002:binary":rr,"tag:yaml.org,2002:merge":Ct,"tag:yaml.org,2002:omap":sr,"tag:yaml.org,2002:pairs":ir,"tag:yaml.org,2002:set":lr,"tag:yaml.org,2002:timestamp":fo};function Vi(e,n,t){let o=Xc.get(n);if(o&&!e)return t&&!o.includes(Ct)?o.concat(Ct):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let i=Array.from(Xc.keys()).filter(s=>s!=="yaml11").map(s=>JSON.stringify(s)).join(", ");throw new Error(`Unknown schema "${n}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)r=r.concat(i);else typeof e=="function"&&(r=e(r.slice()));return t&&(r=r.concat(Ct)),r.reduce((i,s)=>{let a=typeof s=="string"?Jc[s]:s;if(!a){let c=JSON.stringify(s),u=Object.keys(Jc).map(p=>JSON.stringify(p)).join(", ");throw new Error(`Unknown custom tag ${c}; use one of ${u}`)}return i.includes(a)||i.push(a),i},[])}var mh=(e,n)=>e.key<n.key?-1:e.key>n.key?1:0,cr=class e{constructor({compat:n,customTags:t,merge:o,resolveKnownTags:r,schema:i,sortMapEntries:s,toStringDefaults:a}){this.compat=Array.isArray(n)?Vi(n,"compat"):n?Vi(null,n):null,this.name=typeof i=="string"&&i||"core",this.knownTags=r?Gc:{},this.tags=Vi(t,this.name,o),this.toStringOptions=a??null,Object.defineProperty(this,St,{value:Mt}),Object.defineProperty(this,lt,{value:fn}),Object.defineProperty(this,Gt,{value:Tt}),this.sortMapEntries=typeof s=="function"?s:s===!0?mh:null}clone(){let n=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return n.tags=this.tags.slice(),n}};function Zc(e,n){let t=[],o=n.directives===!0;if(n.directives!==!1&&e.directives){let c=e.directives.toString(e);c?(t.push(c),o=!0):e.directives.docStart&&(o=!0)}o&&t.push("---");let r=xi(e,n),{commentString:i}=r.options;if(e.commentBefore){t.length!==1&&t.unshift("");let c=i(e.commentBefore);t.unshift(mt(c,""))}let s=!1,a=null;if(e.contents){if(ke(e.contents)){if(e.contents.spaceBefore&&o&&t.push(""),e.contents.commentBefore){let p=i(e.contents.commentBefore);t.push(mt(p,""))}r.forceBlockIndent=!!e.comment,a=e.contents.comment}let c=a?void 0:()=>s=!0,u=en(e.contents,r,()=>a=null,c);a&&(u+=Ft(u,"",i(a))),(u[0]==="|"||u[0]===">")&&t[t.length-1]==="---"?t[t.length-1]=`--- ${u}`:t.push(u)}else t.push(en(e.contents,r));if(e.directives?.docEnd)if(e.comment){let c=i(e.comment);c.includes(`
`)?(t.push("..."),t.push(mt(c,""))):t.push(`... ${c}`)}else t.push("...");else{let c=e.comment;c&&s&&(c=c.replace(/^\n+/,"")),c&&((!s||a)&&t[t.length-1]!==""&&t.push(""),t.push(mt(i(c),"")))}return t.join(`
`)+`
`}var pn=class e{constructor(n,t,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,nt,{value:di});let r=null;typeof t=="function"||Array.isArray(t)?r=t:o===void 0&&t&&(o=t,t=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=i;let{version:s}=i;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(s=this.directives.yaml.version)):this.directives=new jt({version:s}),this.setSchema(s,o),this.contents=n===void 0?null:this.createNode(n,r,o)}clone(){let n=Object.create(e.prototype,{[nt]:{value:di}});return n.commentBefore=this.commentBefore,n.comment=this.comment,n.errors=this.errors.slice(),n.warnings=this.warnings.slice(),n.options=Object.assign({},this.options),this.directives&&(n.directives=this.directives.clone()),n.schema=this.schema.clone(),n.contents=ke(this.contents)?this.contents.clone(n.schema):this.contents,this.range&&(n.range=this.range.slice()),n}add(n){po(this.contents)&&this.contents.add(n)}addIn(n,t){po(this.contents)&&this.contents.addIn(n,t)}createAlias(n,t){if(!n.anchor){let o=ma(this);n.anchor=!t||o.has(t)?ha(t||"a",o):t}return new Zt(n.anchor)}createNode(n,t,o){let r;if(typeof t=="function")n=t.call({"":n},"",n),r=t;else if(Array.isArray(t)){let w=N=>typeof N=="number"||N instanceof String||N instanceof Number,b=t.filter(w).map(String);b.length>0&&(t=t.concat(b)),r=t}else o===void 0&&t&&(o=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:s,flow:a,keepUndefined:c,onTagObj:u,tag:p}=o??{},{onAnchor:m,setAnchors:f,sourceObjects:h}=Ac(this,s||"a"),y={aliasDuplicateObjects:i??!0,keepUndefined:c??!1,onAnchor:m,onTagObj:u,replacer:r,schema:this.schema,sourceObjects:h},g=Qt(n,p,y);return a&&Ee(g)&&(g.flow=!0),f(),g}createPair(n,t,o={}){let r=this.createNode(n,null,o),i=this.createNode(t,null,o);return new Le(r,i)}delete(n){return po(this.contents)?this.contents.delete(n):!1}deleteIn(n){return so(n)?this.contents==null?!1:(this.contents=null,!0):po(this.contents)?this.contents.deleteIn(n):!1}get(n,t){return Ee(this.contents)?this.contents.get(n,t):void 0}getIn(n,t){return so(n)?!t&&ye(this.contents)?this.contents.value:this.contents:Ee(this.contents)?this.contents.getIn(n,t):void 0}has(n){return Ee(this.contents)?this.contents.has(n):!1}hasIn(n){return so(n)?this.contents!==void 0:Ee(this.contents)?this.contents.hasIn(n):!1}set(n,t){this.contents==null?this.contents=Qo(this.schema,[n],t):po(this.contents)&&this.contents.set(n,t)}setIn(n,t){so(n)?this.contents=t:this.contents==null?this.contents=Qo(this.schema,Array.from(n),t):po(this.contents)&&this.contents.setIn(n,t)}setSchema(n,t={}){typeof n=="number"&&(n=String(n));let o;switch(n){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new jt({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=n:this.directives=new jt({version:n}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(n);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(o)this.schema=new cr(Object.assign(o,t));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:n,jsonArg:t,mapAsMap:o,maxAliasCount:r,onAnchor:i,reviver:s}={}){let a={anchors:new Map,doc:this,keep:!n,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},c=je(this.contents,t??"",a);if(typeof i=="function")for(let{count:u,res:p}of a.anchors.values())i(p,u);return typeof s=="function"?cn(s,{"":c},"",c):c}toJSON(n,t){return this.toJS({json:!0,jsonArg:n,mapAsMap:!1,onAnchor:t})}toString(n={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in n&&(!Number.isInteger(n.indent)||Number(n.indent)<=0)){let t=JSON.stringify(n.indent);throw new Error(`"indent" option must be a positive integer, not ${t}`)}return Zc(this,n)}};function po(e){if(Ee(e))return!0;throw new Error("Expected a YAML collection as document contents")}var ur=class extends Error{constructor(n,t,o,r){super(),this.name=n,this.code=o,this.message=r,this.pos=t}},At=class extends ur{constructor(n,t,o){super("YAMLParseError",n,t,o)}},dr=class extends ur{constructor(n,t,o){super("YAMLWarning",n,t,o)}},Ta=(e,n)=>t=>{if(t.pos[0]===-1)return;t.linePos=t.pos.map(a=>n.linePos(a));let{line:o,col:r}=t.linePos[0];t.message+=` at line ${o}, column ${r}`;let i=r-1,s=e.substring(n.lineStarts[o-1],n.lineStarts[o]).replace(/[\n\r]+$/,"");if(i>=60&&s.length>80){let a=Math.min(i-39,s.length-79);s="\u2026"+s.substring(a),i-=a-1}if(s.length>80&&(s=s.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(s.substring(0,i))){let a=e.substring(n.lineStarts[o-2],n.lineStarts[o-1]);a.length>80&&(a=a.substring(0,79)+`\u2026
`),s=a+s}if(/[^ ]/.test(s)){let a=1,c=t.linePos[1];c?.line===o&&c.col>r&&(a=Math.max(1,Math.min(c.col-r,80-i)));let u=" ".repeat(i)+"^".repeat(a);t.message+=`:

${s}
${u}
`}};function Kt(e,{flow:n,indicator:t,next:o,offset:r,onError:i,parentIndent:s,startOnNewline:a}){let c=!1,u=a,p=a,m="",f="",h=!1,y=!1,g=null,w=null,b=null,N=null,v=null,k=null,S=null;for(let M of e)switch(y&&(M.type!=="space"&&M.type!=="newline"&&M.type!=="comma"&&i(M.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),y=!1),g&&(u&&M.type!=="comment"&&M.type!=="newline"&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),g=null),M.type){case"space":!n&&(t!=="doc-start"||o?.type!=="flow-collection")&&M.source.includes("	")&&(g=M),p=!0;break;case"comment":{p||i(M,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let O=M.source.substring(1)||" ";m?m+=f+O:m=O,f="",u=!1;break}case"newline":u?m?m+=M.source:(!k||t!=="seq-item-ind")&&(c=!0):f+=M.source,u=!0,h=!0,(w||b)&&(N=M),p=!0;break;case"anchor":w&&i(M,"MULTIPLE_ANCHORS","A node can have at most one anchor"),M.source.endsWith(":")&&i(M.offset+M.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),w=M,S??(S=M.offset),u=!1,p=!1,y=!0;break;case"tag":{b&&i(M,"MULTIPLE_TAGS","A node can have at most one tag"),b=M,S??(S=M.offset),u=!1,p=!1,y=!0;break}case t:(w||b)&&i(M,"BAD_PROP_ORDER",`Anchors and tags must be after the ${M.source} indicator`),k&&i(M,"UNEXPECTED_TOKEN",`Unexpected ${M.source} in ${n??"collection"}`),k=M,u=t==="seq-item-ind"||t==="explicit-key-ind",p=!1;break;case"comma":if(n){v&&i(M,"UNEXPECTED_TOKEN",`Unexpected , in ${n}`),v=M,u=!1,p=!1;break}default:i(M,"UNEXPECTED_TOKEN",`Unexpected ${M.type} token`),u=!1,p=!1}let C=e[e.length-1],T=C?C.offset+C.source.length:r;return y&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&i(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),g&&(u&&g.indent<=s||o?.type==="block-map"||o?.type==="block-seq")&&i(g,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:v,found:k,spaceBefore:c,comment:m,hasNewline:h,anchor:w,tag:b,newlineAfterProp:N,end:T,start:S??T}}function mn(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let n of e.end)if(n.type==="newline")return!0}return!1;case"flow-collection":for(let n of e.items){for(let t of n.start)if(t.type==="newline")return!0;if(n.sep){for(let t of n.sep)if(t.type==="newline")return!0}if(mn(n.key)||mn(n.value))return!0}return!1;default:return!0}}function fr(e,n,t){if(n?.type==="flow-collection"){let o=n.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&mn(n)&&t(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function zi(e,n,t){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(i,s)=>i===s||ye(i)&&ye(s)&&i.value===s.value;return n.some(i=>r(i.key,t))}var Qc="All mapping items must start at the same column";function eu({composeNode:e,composeEmptyNode:n},t,o,r,i){let s=i?.nodeClass??He,a=new s(t.schema);t.atRoot&&(t.atRoot=!1);let c=o.offset,u=null;for(let p of o.items){let{start:m,key:f,sep:h,value:y}=p,g=Kt(m,{indicator:"explicit-key-ind",next:f??h?.[0],offset:c,onError:r,parentIndent:o.indent,startOnNewline:!0}),w=!g.found;if(w){if(f&&(f.type==="block-seq"?r(c,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in f&&f.indent!==o.indent&&r(c,"BAD_INDENT",Qc)),!g.anchor&&!g.tag&&!h){u=g.end,g.comment&&(a.comment?a.comment+=`
`+g.comment:a.comment=g.comment);continue}(g.newlineAfterProp||mn(f))&&r(f??m[m.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else g.found?.indent!==o.indent&&r(c,"BAD_INDENT",Qc);t.atKey=!0;let b=g.end,N=f?e(t,f,g,r):n(t,b,m,null,g,r);t.schema.compat&&fr(o.indent,f,r),t.atKey=!1,zi(t,a.items,N)&&r(b,"DUPLICATE_KEY","Map keys must be unique");let v=Kt(h??[],{indicator:"map-value-ind",next:y,offset:N.range[2],onError:r,parentIndent:o.indent,startOnNewline:!f||f.type==="block-scalar"});if(c=v.end,v.found){w&&(y?.type==="block-map"&&!v.hasNewline&&r(c,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),t.options.strict&&g.start<v.found.offset-1024&&r(N.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let k=y?e(t,y,v,r):n(t,c,h,null,v,r);t.schema.compat&&fr(o.indent,y,r),c=k.range[2];let S=new Le(N,k);t.options.keepSourceTokens&&(S.srcToken=p),a.items.push(S)}else{w&&r(N.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),v.comment&&(N.comment?N.comment+=`
`+v.comment:N.comment=v.comment);let k=new Le(N);t.options.keepSourceTokens&&(k.srcToken=p),a.items.push(k)}}return u&&u<c&&r(u,"IMPOSSIBLE","Map comment with trailing content"),a.range=[o.offset,c,u??c],a}function tu({composeNode:e,composeEmptyNode:n},t,o,r,i){let s=i?.nodeClass??Ge,a=new s(t.schema);t.atRoot&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let c=o.offset,u=null;for(let{start:p,value:m}of o.items){let f=Kt(p,{indicator:"seq-item-ind",next:m,offset:c,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!f.found)if(f.anchor||f.tag||m)m?.type==="block-seq"?r(f.end,"BAD_INDENT","All sequence items must start at the same column"):r(c,"MISSING_CHAR","Sequence item without - indicator");else{u=f.end,f.comment&&(a.comment=f.comment);continue}let h=m?e(t,m,f,r):n(t,f.end,p,null,f,r);t.schema.compat&&fr(o.indent,m,r),c=h.range[2],a.items.push(h)}return a.range=[o.offset,c,u??c],a}function qt(e,n,t,o){let r="";if(e){let i=!1,s="";for(let a of e){let{source:c,type:u}=a;switch(u){case"space":i=!0;break;case"comment":{t&&!i&&o(a,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let p=c.substring(1)||" ";r?r+=s+p:r=p,s="";break}case"newline":r&&(s+=c),i=!0;break;default:o(a,"UNEXPECTED_TOKEN",`Unexpected ${u} at node end`)}n+=c.length}}return{comment:r,offset:n}}var Aa="Block collections are not allowed within flow collections",Ia=e=>e&&(e.type==="block-map"||e.type==="block-seq");function nu({composeNode:e,composeEmptyNode:n},t,o,r,i){let s=o.start.source==="{",a=s?"flow map":"flow sequence",c=i?.nodeClass??(s?He:Ge),u=new c(t.schema);u.flow=!0;let p=t.atRoot;p&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let m=o.offset+o.start.source.length;for(let w=0;w<o.items.length;++w){let b=o.items[w],{start:N,key:v,sep:k,value:S}=b,C=Kt(N,{flow:a,indicator:"explicit-key-ind",next:v??k?.[0],offset:m,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!C.found){if(!C.anchor&&!C.tag&&!k&&!S){w===0&&C.comma?r(C.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`):w<o.items.length-1&&r(C.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${a}`),C.comment&&(u.comment?u.comment+=`
`+C.comment:u.comment=C.comment),m=C.end;continue}!s&&t.options.strict&&mn(v)&&r(v,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(w===0)C.comma&&r(C.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`);else if(C.comma||r(C.start,"MISSING_CHAR",`Missing , between ${a} items`),C.comment){let T="";e:for(let M of N)switch(M.type){case"comma":case"space":break;case"comment":T=M.source.substring(1);break e;default:break e}if(T){let M=u.items[u.items.length-1];xe(M)&&(M=M.value??M.key),M.comment?M.comment+=`
`+T:M.comment=T,C.comment=C.comment.substring(T.length+1)}}if(!s&&!k&&!C.found){let T=S?e(t,S,C,r):n(t,C.end,k,null,C,r);u.items.push(T),m=T.range[2],Ia(S)&&r(T.range,"BLOCK_IN_FLOW",Aa)}else{t.atKey=!0;let T=C.end,M=v?e(t,v,C,r):n(t,T,N,null,C,r);Ia(v)&&r(M.range,"BLOCK_IN_FLOW",Aa),t.atKey=!1;let O=Kt(k??[],{flow:a,indicator:"map-value-ind",next:S,offset:M.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(O.found){if(!s&&!C.found&&t.options.strict){if(k)for(let Y of k){if(Y===O.found)break;if(Y.type==="newline"){r(Y,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}C.start<O.found.offset-1024&&r(O.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else S&&("source"in S&&S.source?.[0]===":"?r(S,"MISSING_CHAR",`Missing space after : in ${a}`):r(O.start,"MISSING_CHAR",`Missing , or : between ${a} items`));let W=S?e(t,S,O,r):O.found?n(t,O.end,k,null,O,r):null;W?Ia(S)&&r(W.range,"BLOCK_IN_FLOW",Aa):O.comment&&(M.comment?M.comment+=`
`+O.comment:M.comment=O.comment);let B=new Le(M,W);if(t.options.keepSourceTokens&&(B.srcToken=b),s){let Y=u;zi(t,Y.items,M)&&r(T,"DUPLICATE_KEY","Map keys must be unique"),Y.items.push(B)}else{let Y=new He(t.schema);Y.flow=!0,Y.items.push(B);let U=(W??M).range;Y.range=[M.range[0],U[1],U[2]],u.items.push(Y)}m=W?W.range[2]:O.end}}let f=s?"}":"]",[h,...y]=o.end,g=m;if(h?.source===f)g=h.offset+h.source.length;else{let w=a[0].toUpperCase()+a.substring(1),b=p?`${w} must end with a ${f}`:`${w} in block collection must be sufficiently indented and end with a ${f}`;r(m,p?"MISSING_CHAR":"BAD_INDENT",b),h&&h.source.length!==1&&y.unshift(h)}if(y.length>0){let w=qt(y,g,t.options.strict,r);w.comment&&(u.comment?u.comment+=`
`+w.comment:u.comment=w.comment),u.range=[o.offset,g,w.offset]}else u.range=[o.offset,g,g];return u}function Da(e,n,t,o,r,i){let s=t.type==="block-map"?eu(e,n,t,o,i):t.type==="block-seq"?tu(e,n,t,o,i):nu(e,n,t,o,i),a=s.constructor;return r==="!"||r===a.tagName?(s.tag=a.tagName,s):(r&&(s.tag=r),s)}function ou(e,n,t,o,r){let i=o.tag,s=i?n.directives.tagName(i.source,f=>r(i,"TAG_RESOLVE_FAILED",f)):null;if(t.type==="block-seq"){let{anchor:f,newlineAfterProp:h}=o,y=f&&i?f.offset>i.offset?f:i:f??i;y&&(!h||h.offset<y.offset)&&r(y,"MISSING_CHAR","Missing newline after block sequence props")}let a=t.type==="block-map"?"map":t.type==="block-seq"?"seq":t.start.source==="{"?"map":"seq";if(!i||!s||s==="!"||s===He.tagName&&a==="map"||s===Ge.tagName&&a==="seq")return Da(e,n,t,r,s);let c=n.schema.tags.find(f=>f.tag===s&&f.collection===a);if(!c){let f=n.schema.knownTags[s];if(f?.collection===a)n.schema.tags.push(Object.assign({},f,{default:!1})),c=f;else return f?r(i,"BAD_COLLECTION_TYPE",`${f.tag} used for ${a} collection, but expects ${f.collection??"scalar"}`,!0):r(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${s}`,!0),Da(e,n,t,r,s)}let u=Da(e,n,t,r,s,c),p=c.resolve?.(u,f=>r(i,"TAG_RESOLVE_FAILED",f),n.options)??u,m=ke(p)?p:new se(p);return m.range=u.range,m.tag=s,c?.format&&(m.format=c.format),m}function Oa(e,n,t){let o=n.offset,r=hh(n,e.options.strict,t);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let i=r.mode===">"?se.BLOCK_FOLDED:se.BLOCK_LITERAL,s=n.source?gh(n.source):[],a=s.length;for(let g=s.length-1;g>=0;--g){let w=s[g][1];if(w===""||w==="\r")a=g;else break}if(a===0){let g=r.chomp==="+"&&s.length>0?`
`.repeat(Math.max(1,s.length-1)):"",w=o+r.length;return n.source&&(w+=n.source.length),{value:g,type:i,comment:r.comment,range:[o,w,w]}}let c=n.indent+r.indent,u=n.offset+r.length,p=0;for(let g=0;g<a;++g){let[w,b]=s[g];if(b===""||b==="\r")r.indent===0&&w.length>c&&(c=w.length);else{w.length<c&&t(u+w.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(c=w.length),p=g,c===0&&!e.atRoot&&t(u,"BAD_INDENT","Block scalar values in collections must be indented");break}u+=w.length+b.length+1}for(let g=s.length-1;g>=a;--g)s[g][0].length>c&&(a=g+1);let m="",f="",h=!1;for(let g=0;g<p;++g)m+=s[g][0].slice(c)+`
`;for(let g=p;g<a;++g){let[w,b]=s[g];u+=w.length+b.length+1;let N=b[b.length-1]==="\r";if(N&&(b=b.slice(0,-1)),b&&w.length<c){let k=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;t(u-b.length-(N?2:1),"BAD_INDENT",k),w=""}i===se.BLOCK_LITERAL?(m+=f+w.slice(c)+b,f=`
`):w.length>c||b[0]==="	"?(f===" "?f=`
`:!h&&f===`
`&&(f=`

`),m+=f+w.slice(c)+b,f=`
`,h=!0):b===""?f===`
`?m+=`
`:f=`
`:(m+=f+b,f=" ",h=!1)}switch(r.chomp){case"-":break;case"+":for(let g=a;g<s.length;++g)m+=`
`+s[g][0].slice(c);m[m.length-1]!==`
`&&(m+=`
`);break;default:m+=`
`}let y=o+r.length+n.source.length;return{value:m,type:i,comment:r.comment,range:[o,y,y]}}function hh({offset:e,props:n},t,o){if(n[0].type!=="block-scalar-header")return o(n[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=n[0],i=r[0],s=0,a="",c=-1;for(let f=1;f<r.length;++f){let h=r[f];if(!a&&(h==="-"||h==="+"))a=h;else{let y=Number(h);!s&&y?s=y:c===-1&&(c=e+f)}}c!==-1&&o(c,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let u=!1,p="",m=r.length;for(let f=1;f<n.length;++f){let h=n[f];switch(h.type){case"space":u=!0;case"newline":m+=h.source.length;break;case"comment":t&&!u&&o(h,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),m+=h.source.length,p=h.source.substring(1);break;case"error":o(h,"UNEXPECTED_TOKEN",h.message),m+=h.source.length;break;default:{let y=`Unexpected token in block scalar header: ${h.type}`;o(h,"UNEXPECTED_TOKEN",y);let g=h.source;g&&typeof g=="string"&&(m+=g.length)}}}return{mode:i,indent:s,chomp:a,comment:p,length:m}}function gh(e){let n=e.split(/\n( *)/),t=n[0],o=t.match(/^( *)/),i=[o?.[1]?[o[1],t.slice(o[1].length)]:["",t]];for(let s=1;s<n.length;s+=2)i.push([n[s],n[s+1]]);return i}function Pa(e,n,t){let{offset:o,type:r,source:i,end:s}=e,a,c,u=(f,h,y)=>t(o+f,h,y);switch(r){case"scalar":a=se.PLAIN,c=wh(i,u);break;case"single-quoted-scalar":a=se.QUOTE_SINGLE,c=yh(i,u);break;case"double-quoted-scalar":a=se.QUOTE_DOUBLE,c=bh(i,u);break;default:return t(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+i.length,o+i.length]}}let p=o+i.length,m=qt(s,p,n,t);return{value:c,type:a,comment:m.comment,range:[o,p,m.offset]}}function wh(e,n){let t="";switch(e[0]){case"	":t="a tab character";break;case",":t="flow indicator character ,";break;case"%":t="directive indicator character %";break;case"|":case">":{t=`block scalar indicator ${e[0]}`;break}case"@":case"`":{t=`reserved character ${e[0]}`;break}}return t&&n(0,"BAD_SCALAR_START",`Plain value cannot start with ${t}`),ru(e)}function yh(e,n){return(e[e.length-1]!=="'"||e.length===1)&&n(e.length,"MISSING_CHAR","Missing closing 'quote"),ru(e.slice(1,-1)).replace(/''/g,"'")}function ru(e){let n=/(.*?)\r?\n/sy,t=n.exec(e);if(!t)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let i=t[1].replace(o,""),s=" ",a=n.lastIndex;for(;t=n.exec(e);){let u=t[1].replace(r,"");u===""?s===`
`?i+=s:s=`
`:(i+=s+u,s=" "),a=n.lastIndex}let c=/[ \t]*(.*)/sy;return c.lastIndex=a,t=c.exec(e),i+s+(t?.[1]??"")}function bh(e,n){let t="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:i,offset:s}=vh(e,o);t+=i,o=s}else if(r==="\\"){let i=e[++o],s=xh[i];if(s)t+=s;else if(i===`
`)for(i=e[o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="\r"&&e[o+1]===`
`)for(i=e[++o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="x"||i==="u"||i==="U"){let a=i==="x"?2:i==="u"?4:8;t+=kh(e,o+1,a,n),o+=a}else{let a=e.substr(o-1,2);n(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),t+=a}}else if(r===" "||r==="	"){let i=o,s=e[o+1];for(;s===" "||s==="	";)s=e[++o+1];s!==`
`&&!(s==="\r"&&e[o+2]===`
`)&&(t+=o>i?e.slice(i,o+1):r)}else t+=r}return(e[e.length-1]!=='"'||e.length===1)&&n(e.length,"MISSING_CHAR",'Missing closing "quote'),t}function vh(e,n){let t="",o=e[n+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[n+2]!==`
`);)o===`
`&&(t+=`
`),n+=1,o=e[n+1];return t||(t=" "),{fold:t,offset:n}}var xh={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function kh(e,n,t,o){let r=e.substr(n,t),s=r.length===t&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(s)}catch{let a=e.substr(n-2,t+2);return o(n-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),a}}function La(e,n,t,o){let{value:r,type:i,comment:s,range:a}=n.type==="block-scalar"?Oa(e,n,o):Pa(n,e.options.strict,o),c=t?e.directives.tagName(t.source,m=>o(t,"TAG_RESOLVE_FAILED",m)):null,u;e.options.stringKeys&&e.atKey?u=e.schema[lt]:c?u=Sh(e.schema,r,c,t,o):n.type==="scalar"?u=Nh(e,r,n,o):u=e.schema[lt];let p;try{let m=u.resolve(r,f=>o(t??n,"TAG_RESOLVE_FAILED",f),e.options);p=ye(m)?m:new se(m)}catch(m){let f=m instanceof Error?m.message:String(m);o(t??n,"TAG_RESOLVE_FAILED",f),p=new se(r)}return p.range=a,p.source=r,i&&(p.type=i),c&&(p.tag=c),u.format&&(p.format=u.format),s&&(p.comment=s),p}function Sh(e,n,t,o,r){if(t==="!")return e[lt];let i=[];for(let a of e.tags)if(!a.collection&&a.tag===t)if(a.default&&a.test)i.push(a);else return a;for(let a of i)if(a.test?.test(n))return a;let s=e.knownTags[t];return s&&!s.collection?(e.tags.push(Object.assign({},s,{default:!1,test:void 0})),s):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${t}`,t!=="tag:yaml.org,2002:str"),e[lt])}function Nh({atKey:e,directives:n,schema:t},o,r,i){let s=t.tags.find(a=>(a.default===!0||e&&a.default==="key")&&a.test?.test(o))||t[lt];if(t.compat){let a=t.compat.find(c=>c.default&&c.test?.test(o))??t[lt];if(s.tag!==a.tag){let c=n.tagString(s.tag),u=n.tagString(a.tag),p=`Value may be parsed as either ${c} or ${u}`;i(r,"TAG_RESOLVE_FAILED",p,!0)}}return s}function iu(e,n,t){if(n){t??(t=n.length);for(let o=t-1;o>=0;--o){let r=n[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=n[++o];r?.type==="space";)e+=r.source.length,r=n[++o];break}}return e}var _h={composeNode:Ra,composeEmptyNode:Bi};function Ra(e,n,t,o){let r=e.atKey,{spaceBefore:i,comment:s,anchor:a,tag:c}=t,u,p=!0;switch(n.type){case"alias":u=Eh(e,n,o),(a||c)&&o(n,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":u=La(e,n,c,o),a&&(u.anchor=a.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{u=ou(_h,e,n,t,o),a&&(u.anchor=a.source.substring(1))}catch(m){let f=m instanceof Error?m.message:String(m);o(n,"RESOURCE_EXHAUSTION",f)}break;default:{let m=n.type==="error"?n.message:`Unsupported token (type: ${n.type})`;o(n,"UNEXPECTED_TOKEN",m),p=!1}}return u??(u=Bi(e,n.offset,void 0,null,t,o)),a&&u.anchor===""&&o(a,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!ye(u)||typeof u.value!="string"||u.tag&&u.tag!=="tag:yaml.org,2002:str")&&o(c??n,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(u.spaceBefore=!0),s&&(n.type==="scalar"&&n.source===""?u.comment=s:u.commentBefore=s),e.options.keepSourceTokens&&p&&(u.srcToken=n),u}function Bi(e,n,t,o,{spaceBefore:r,comment:i,anchor:s,tag:a,end:c},u){let p={type:"scalar",offset:iu(n,t,o),indent:-1,source:""},m=La(e,p,a,u);return s&&(m.anchor=s.source.substring(1),m.anchor===""&&u(s,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(m.spaceBefore=!0),i&&(m.comment=i,m.range[2]=c),m}function Eh({options:e},{offset:n,source:t,end:o},r){let i=new Zt(t.substring(1));i.source===""&&r(n,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&r(n+t.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let s=n+t.length,a=qt(o,s,e.strict,r);return i.range=[n,s,a.offset],a.comment&&(i.comment=a.comment),i}function su(e,n,{offset:t,start:o,value:r,end:i},s){let a=Object.assign({_directives:n},e),c=new pn(void 0,a),u={atKey:!1,atRoot:!0,directives:c.directives,options:c.options,schema:c.schema},p=Kt(o,{indicator:"doc-start",next:r??i?.[0],offset:t,onError:s,parentIndent:0,startOnNewline:!0});p.found&&(c.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!p.hasNewline&&s(p.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),c.contents=r?Ra(u,r,p,s):Bi(u,p.end,o,null,p,s);let m=c.contents.range[2],f=qt(i,m,!1,s);return f.comment&&(c.comment=f.comment),c.range=[t,m,f.offset],c}function pr(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:n,source:t}=e;return[n,n+(typeof t=="string"?t.length:1)]}function au(e){let n="",t=!1,o=!1;for(let r=0;r<e.length;++r){let i=e[r];switch(i[0]){case"#":n+=(n===""?"":o?`

`:`
`)+(i.substring(1)||" "),t=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),t=!1;break;default:t||(o=!0),t=!1}}return{comment:n,afterEmptyLine:o}}var mr=class{constructor(n={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(t,o,r,i)=>{let s=pr(t);i?this.warnings.push(new dr(s,o,r)):this.errors.push(new At(s,o,r))},this.directives=new jt({version:n.version||"1.2"}),this.options=n}decorate(n,t){let{comment:o,afterEmptyLine:r}=au(this.prelude);if(o){let i=n.contents;if(t)n.comment=n.comment?`${n.comment}
${o}`:o;else if(r||n.directives.docStart||!i)n.commentBefore=o;else if(Ee(i)&&!i.flow&&i.items.length>0){let s=i.items[0];xe(s)&&(s=s.key);let a=s.commentBefore;s.commentBefore=a?`${o}
${a}`:o}else{let s=i.commentBefore;i.commentBefore=s?`${o}
${s}`:o}}if(t){for(let i=0;i<this.errors.length;++i)n.errors.push(this.errors[i]);for(let i=0;i<this.warnings.length;++i)n.warnings.push(this.warnings[i])}else n.errors=this.errors,n.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:au(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(n,t=!1,o=-1){for(let r of n)yield*this.next(r);yield*this.end(t,o)}*next(n){switch(n.type){case"directive":this.directives.add(n.source,(t,o,r)=>{let i=pr(n);i[0]+=t,this.onError(i,"BAD_DIRECTIVE",o,r)}),this.prelude.push(n.source),this.atDirectives=!0;break;case"document":{let t=su(this.options,this.directives,n,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(n,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(n.source);break;case"error":{let t=n.source?`${n.message}: ${JSON.stringify(n.source)}`:n.message,o=new At(pr(n),"UNEXPECTED_TOKEN",t);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new At(pr(n),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let t=qt(n.end,n.offset+n.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new At(pr(n),"UNEXPECTED_TOKEN",`Unsupported token ${n.type}`))}}*end(n=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(n){let o=Object.assign({_directives:this.directives},this.options),r=new pn(void 0,o);this.atDirectives&&this.onError(t,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,t,t],this.decorate(r,!1),yield r}}};var $a=Symbol("break visit"),Ch=Symbol("skip children"),lu=Symbol("remove item");function Dn(e,n){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),cu(Object.freeze([]),e,n)}Dn.BREAK=$a;Dn.SKIP=Ch;Dn.REMOVE=lu;Dn.itemAtPath=(e,n)=>{let t=e;for(let[o,r]of n){let i=t?.[o];if(i&&"items"in i)t=i.items[r];else return}return t};Dn.parentCollection=(e,n)=>{let t=Dn.itemAtPath(e,n.slice(0,-1)),o=n[n.length-1][0],r=t?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function cu(e,n,t){let o=t(n,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let i=n[r];if(i&&"items"in i){for(let s=0;s<i.items.length;++s){let a=cu(Object.freeze(e.concat([[r,s]])),i.items[s],t);if(typeof a=="number")s=a-1;else{if(a===$a)return $a;a===lu&&(i.items.splice(s,1),s-=1)}}typeof o=="function"&&r==="key"&&(o=o(n,e))}}return typeof o=="function"?o(n,e):o}var Ha="\uFEFF",Va="",za="",ji="";function uu(e){switch(e){case Ha:return"byte-order-mark";case Va:return"doc-mode";case za:return"flow-error-end";case ji:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function It(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var du=new Set("0123456789ABCDEFabcdef"),Th=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),Fi=new Set(",[]{}"),Ah=new Set(` ,[]{}
\r	`),Ba=e=>!e||Ah.has(e),hr=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(n,t=!1){if(n){if(typeof n!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+n:n,this.lineEndPos=null}this.atEnd=!t;let o=this.next??"stream";for(;o&&(t||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let n=this.pos,t=this.buffer[n];for(;t===" "||t==="	";)t=this.buffer[++n];return!t||t==="#"||t===`
`?!0:t==="\r"?this.buffer[n+1]===`
`:!1}charAt(n){return this.buffer[this.pos+n]}continueScalar(n){let t=this.buffer[n];if(this.indentNext>0){let o=0;for(;t===" ";)t=this.buffer[++o+n];if(t==="\r"){let r=this.buffer[o+n+1];if(r===`
`||!r&&!this.atEnd)return n+o+1}return t===`
`||o>=this.indentNext||!t&&!this.atEnd?n+o:-1}if(t==="-"||t==="."){let o=this.buffer.substr(n,3);if((o==="---"||o==="...")&&It(this.buffer[n+3]))return-1}return n}getLine(){let n=this.lineEndPos;return(typeof n!="number"||n!==-1&&n<this.pos)&&(n=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=n),n===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[n-1]==="\r"&&(n-=1),this.buffer.substring(this.pos,n))}hasChars(n){return this.pos+n<=this.buffer.length}setNext(n){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=n,null}peek(n){return this.buffer.substr(this.pos,n)}*parseNext(n){switch(n){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let n=this.getLine();if(n===null)return this.setNext("stream");if(n[0]===Ha&&(yield*this.pushCount(1),n=n.substring(1)),n[0]==="%"){let t=n.length,o=n.indexOf("#");for(;o!==-1;){let i=n[o-1];if(i===" "||i==="	"){t=o-1;break}else o=n.indexOf("#",o+1)}for(;;){let i=n[t-1];if(i===" "||i==="	")t-=1;else break}let r=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(n.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let t=yield*this.pushSpaces(!0);return yield*this.pushCount(n.length-t),yield*this.pushNewline(),"stream"}return yield Va,yield*this.parseLineStart()}*parseLineStart(){let n=this.charAt(0);if(!n&&!this.atEnd)return this.setNext("line-start");if(n==="-"||n==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let t=this.peek(3);if((t==="---"||t==="...")&&It(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,t==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!It(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[n,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext("block-start");if((n==="-"||n==="?"||n===":")&&It(t)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let n=this.getLine();if(n===null)return this.setNext("doc");let t=yield*this.pushIndicators();switch(n[t]){case"#":yield*this.pushCount(n.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(Ba),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(n.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let n,t,o=-1;do n=yield*this.pushNewline(),n>0?(t=yield*this.pushSpaces(!1),this.indentValue=o=t):t=0,t+=yield*this.pushSpaces(!0);while(n+t>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&It(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield za,yield*this.parseLineStart();let i=0;for(;r[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(Ba),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let s=this.charAt(1);if(this.flowKey||It(s)||s===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let n=this.charAt(0),t=this.buffer.indexOf(n,this.pos+1);if(n==="'")for(;t!==-1&&this.buffer[t+1]==="'";)t=this.buffer.indexOf("'",t+2);else for(;t!==-1;){let i=0;for(;this.buffer[t-1-i]==="\\";)i+=1;if(i%2===0)break;t=this.buffer.indexOf('"',t+1)}let o=this.buffer.substring(0,t),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let i=this.continueScalar(r+1);if(i===-1)break;r=o.indexOf(`
`,i)}r!==-1&&(t=r-(o[r-1]==="\r"?2:1))}if(t===-1){if(!this.atEnd)return this.setNext("quoted-scalar");t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let n=this.pos;for(;;){let t=this.buffer[++n];if(t==="+")this.blockScalarKeep=!0;else if(t>"0"&&t<="9")this.blockScalarIndent=Number(t)-1;else if(t!=="-")break}return yield*this.pushUntil(t=>It(t)||t==="#")}*parseBlockScalar(){let n=this.pos-1,t=0,o;e:for(let i=this.pos;o=this.buffer[i];++i)switch(o){case" ":t+=1;break;case`
`:n=i,t=0;break;case"\r":{let s=this.buffer[i+1];if(!s&&!this.atEnd)return this.setNext("block-scalar");if(s===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(t>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=t:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(n+1);if(i===-1)break;n=this.buffer.indexOf(`
`,i)}while(n!==-1);if(n===-1){if(!this.atEnd)return this.setNext("block-scalar");n=this.buffer.length}}let r=n+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];n=r-1}else if(!this.blockScalarKeep)do{let i=n-1,s=this.buffer[i];s==="\r"&&(s=this.buffer[--i]);let a=i;for(;s===" ";)s=this.buffer[--i];if(s===`
`&&i>=this.pos&&i+1+t>a)n=i;else break}while(!0);return yield ji,yield*this.pushToIndex(n+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let n=this.flowLevel>0,t=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let i=this.buffer[o+1];if(It(i)||n&&Fi.has(i))break;t=o}else if(It(r)){let i=this.buffer[o+1];if(r==="\r"&&(i===`
`?(o+=1,r=`
`,i=this.buffer[o+1]):t=o),i==="#"||n&&Fi.has(i))break;if(r===`
`){let s=this.continueScalar(o+1);if(s===-1)break;o=Math.max(o,s-2)}}else{if(n&&Fi.has(r))break;t=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield ji,yield*this.pushToIndex(t+1,!0),n?"flow":"doc")}*pushCount(n){return n>0?(yield this.buffer.substr(this.pos,n),this.pos+=n,n):0}*pushToIndex(n,t){let o=this.buffer.slice(this.pos,n);return o?(yield o,this.pos+=o.length,o.length):(t&&(yield""),0)}*pushIndicators(){let n=0;e:for(;;){switch(this.charAt(0)){case"!":n+=yield*this.pushTag(),n+=yield*this.pushSpaces(!0);continue e;case"&":n+=yield*this.pushUntil(Ba),n+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let t=this.flowLevel>0,o=this.charAt(1);if(It(o)||t&&Fi.has(o)){t?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,n+=yield*this.pushCount(1),n+=yield*this.pushSpaces(!0);continue e}}}break e}return n}*pushTag(){if(this.charAt(1)==="<"){let n=this.pos+2,t=this.buffer[n];for(;!It(t)&&t!==">";)t=this.buffer[++n];return yield*this.pushToIndex(t===">"?n+1:n,!1)}else{let n=this.pos+1,t=this.buffer[n];for(;t;)if(Th.has(t))t=this.buffer[++n];else if(t==="%"&&du.has(this.buffer[n+1])&&du.has(this.buffer[n+2]))t=this.buffer[n+=3];else break;return yield*this.pushToIndex(n,!1)}}*pushNewline(){let n=this.buffer[this.pos];return n===`
`?yield*this.pushCount(1):n==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(n){let t=this.pos-1,o;do o=this.buffer[++t];while(o===" "||n&&o==="	");let r=t-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=t),r}*pushUntil(n){let t=this.pos,o=this.buffer[t];for(;!n(o);)o=this.buffer[++t];return yield*this.pushToIndex(t,!1)}};var gr=class{constructor(){this.lineStarts=[],this.addNewLine=n=>this.lineStarts.push(n),this.linePos=n=>{let t=0,o=this.lineStarts.length;for(;t<o;){let i=t+o>>1;this.lineStarts[i]<n?t=i+1:o=i}if(this.lineStarts[t]===n)return{line:t+1,col:1};if(t===0)return{line:0,col:n};let r=this.lineStarts[t-1];return{line:t,col:n-r+1}}}};function hn(e,n){for(let t=0;t<e.length;++t)if(e[t].type===n)return!0;return!1}function fu(e){for(let n=0;n<e.length;++n)switch(e[n].type){case"space":case"comment":case"newline":break;default:return n}return-1}function mu(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Ki(e){switch(e.type){case"document":return e.start;case"block-map":{let n=e.items[e.items.length-1];return n.sep??n.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function mo(e){if(e.length===0)return[];let n=e.length;e:for(;--n>=0;)switch(e[n].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++n]?.type==="space";);return e.splice(n,e.length)}function qi(e,n){if(n.length<1e5)Array.prototype.push.apply(e,n);else for(let t=0;t<n.length;++t)e.push(n[t])}function pu(e){if(e.start.type==="flow-seq-start")for(let n of e.items)n.sep&&!n.value&&!hn(n.start,"explicit-key-ind")&&!hn(n.sep,"map-value-ind")&&(n.key&&(n.value=n.key),delete n.key,mu(n.value)?n.value.end?qi(n.value.end,n.sep):n.value.end=n.sep:qi(n.start,n.sep),delete n.sep)}var wr=class{constructor(n){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new hr,this.onNewLine=n}*parse(n,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(n,t))yield*this.next(o);t||(yield*this.end())}*next(n){if(this.source=n,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=n.length;return}let t=uu(n);if(t)if(t==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=t,yield*this.step(),t){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+n.length);break;case"space":this.atNewLine&&n[0]===" "&&(this.indent+=n.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=n.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=n.length}else{let o=`Not a YAML token: ${n}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:n}),this.offset+=n.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let n=this.peek(1);if(this.type==="doc-end"&&n?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!n)return yield*this.stream();switch(n.type){case"document":return yield*this.document(n);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(n);case"block-scalar":return yield*this.blockScalar(n);case"block-map":return yield*this.blockMap(n);case"block-seq":return yield*this.blockSequence(n);case"flow-collection":return yield*this.flowCollection(n);case"doc-end":return yield*this.documentEnd(n)}yield*this.pop()}peek(n){return this.stack[this.stack.length-n]}*pop(n){let t=n??this.stack.pop();if(!t)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield t;else{let o=this.peek(1);switch(t.type==="block-scalar"?t.indent="indent"in o?o.indent:0:t.type==="flow-collection"&&o.type==="document"&&(t.indent=0),t.type==="flow-collection"&&pu(t),o.type){case"document":o.value=t;break;case"block-scalar":o.props.push(t);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=t;else{Object.assign(r,{key:t,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:t}):r.value=t;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:t,sep:[]}):r.sep?r.value=t:Object.assign(r,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(t.type==="block-map"||t.type==="block-seq")){let r=t.items[t.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&fu(r.start)===-1&&(t.indent===0||r.start.every(i=>i.type!=="comment"||i.indent<t.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let n={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&n.start.push(this.sourceToken),this.stack.push(n);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(n){if(n.value)return yield*this.lineEnd(n);switch(this.type){case"doc-start":{fu(n.start)!==-1?(yield*this.pop(),yield*this.step()):n.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":n.start.push(this.sourceToken);return}let t=this.startBlockValue(n);t?this.stack.push(t):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(n){if(this.type==="map-value-ind"){let t=Ki(this.peek(2)),o=mo(t),r;n.end?(r=n.end,r.push(this.sourceToken),delete n.end):r=[this.sourceToken];let i={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:o,key:n,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(n)}*blockScalar(n){switch(this.type){case"space":case"comment":case"newline":n.props.push(this.sourceToken);return;case"scalar":if(n.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,t.value){let o="end"in t.value?t.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,n.indent)){let r=n.items[n.items.length-2]?.value?.end;if(Array.isArray(r)){qi(r,t.start),r.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=n.indent){let o=!this.onKeyLine&&this.indent===n.indent,r=o&&(t.sep||t.explicitKey)&&this.type!=="seq-item-ind",i=[];if(r&&t.sep&&!t.value){let s=[];for(let a=0;a<t.sep.length;++a){let c=t.sep[a];switch(c.type){case"newline":s.push(a);break;case"space":break;case"comment":c.indent>n.indent&&(s.length=0);break;default:s.length=0}}s.length>=2&&(i=t.sep.splice(s[1]))}switch(this.type){case"anchor":case"tag":r||t.value?(i.push(this.sourceToken),n.items.push({start:i}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"explicit-key-ind":!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):r||t.value?(i.push(this.sourceToken),n.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(t.explicitKey)if(t.sep)if(t.value)n.items.push({start:[],key:null,sep:[this.sourceToken]});else if(hn(t.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(mu(t.key)&&!hn(t.sep,"newline")){let s=mo(t.start),a=t.key,c=t.sep;c.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:a,sep:c}]})}else i.length>0?t.sep=t.sep.concat(i,this.sourceToken):t.sep.push(this.sourceToken);else if(hn(t.start,"newline"))Object.assign(t,{key:null,sep:[this.sourceToken]});else{let s=mo(t.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]})}else t.sep?t.value||r?n.items.push({start:i,key:null,sep:[this.sourceToken]}):hn(t.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let s=this.flowScalar(this.type);r||t.value?(n.items.push({start:i,key:s,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(s):(Object.assign(t,{key:s,sep:[]}),this.onKeyLine=!0);return}default:{let s=this.startBlockValue(n);if(s){if(s.type==="block-seq"){if(!t.explicitKey&&t.sep&&!hn(t.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&n.items.push({start:i});this.stack.push(s);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(n){let t=n.items[n.items.length-1];switch(this.type){case"newline":if(t.value){let o="end"in t.value?t.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):n.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)n.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,n.indent)){let r=n.items[n.items.length-2]?.value?.end;if(Array.isArray(r)){qi(r,t.start),r.push(this.sourceToken),n.items.pop();return}}t.start.push(this.sourceToken)}return;case"anchor":case"tag":if(t.value||this.indent<=n.indent)break;t.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==n.indent)break;t.value||hn(t.start,"seq-item-ind")?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>n.indent){let o=this.startBlockValue(n);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(n){let t=n.items[n.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(n.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!t||t.sep?n.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case"map-value-ind":!t||t.value?n.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!t||t.value?n.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!t||t.value?n.items.push({start:[],key:r,sep:[]}):t.sep?this.stack.push(r):Object.assign(t,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":n.end.push(this.sourceToken);return}let o=this.startBlockValue(n);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===n.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=Ki(o),i=mo(r);pu(n);let s=n.end.splice(1,n.end.length);s.push(this.sourceToken);let a={type:"block-map",offset:n.offset,indent:n.indent,items:[{start:i,key:n,sep:s}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(n)}}flowScalar(n){if(this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}return{type:n,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(n){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let t=Ki(n),o=mo(t);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let t=Ki(n),o=mo(t);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(n,t){return this.type!=="comment"||this.indent<=t?!1:n.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(n){this.type!=="doc-mode"&&(n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(n){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:n.end?n.end.push(this.sourceToken):n.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function Ih(e){let n=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||n&&new gr||null,prettyErrors:n}}function hu(e,n={}){let{lineCounter:t,prettyErrors:o}=Ih(n),r=new wr(t?.addNewLine),i=new mr(n),s=null;for(let a of i.compose(r.parse(e),!0,e.length))if(!s)s=a;else if(s.options.logLevel!=="silent"){s.errors.push(new At(a.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&t&&(s.errors.forEach(Ta(e,t)),s.warnings.forEach(Ta(e,t))),s}function ja(e,n,t){let o;typeof n=="function"?o=n:t===void 0&&n&&typeof n=="object"&&(t=n);let r=hu(e,t);if(!r)return null;if(r.warnings.forEach(i=>ki(r.options.logLevel,i)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},t))}var z=require("react/jsx-runtime"),V=require("react");function Re(e){if(typeof e=="string"||typeof e=="number")return""+e;let n="";if(Array.isArray(e))for(let t=0,o;t<e.length;t++)(o=Re(e[t]))!==""&&(n+=(n&&" ")+o);else for(let t in e)e[t]&&(n+=(n&&" ")+t);return n}var Oh={value:()=>{}};function On(){for(var e=0,n=arguments.length,t={},o;e<n;++e){if(!(o=arguments[e]+"")||o in t||/[\s.]/.test(o))throw new Error("illegal type: "+o);t[o]=[]}return new Ui(t)}function Ui(e){this._=e}function Ph(e,n){return e.trim().split(/^|\s+/).map(function(t){var o="",r=t.indexOf(".");if(r>=0&&(o=t.slice(r+1),t=t.slice(0,r)),t&&!n.hasOwnProperty(t))throw new Error("unknown type: "+t);return{type:t,name:o}})}Ui.prototype=On.prototype={constructor:Ui,on:function(e,n){var t=this._,o=Ph(e+"",t),r,i=-1,s=o.length;if(arguments.length<2){for(;++i<s;)if((r=(e=o[i]).type)&&(r=Lh(t[r],e.name)))return r;return}if(n!=null&&typeof n!="function")throw new Error("invalid callback: "+n);for(;++i<s;)if(r=(e=o[i]).type)t[r]=gu(t[r],e.name,n);else if(n==null)for(r in t)t[r]=gu(t[r],e.name,null);return this},copy:function(){var e={},n=this._;for(var t in n)e[t]=n[t].slice();return new Ui(e)},call:function(e,n){if((r=arguments.length-2)>0)for(var t=new Array(r),o=0,r,i;o<r;++o)t[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(n,t)},apply:function(e,n,t){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(n,t)}};function Lh(e,n){for(var t=0,o=e.length,r;t<o;++t)if((r=e[t]).name===n)return r.value}function gu(e,n,t){for(var o=0,r=e.length;o<r;++o)if(e[o].name===n){e[o]=Oh,e=e.slice(0,o).concat(e.slice(o+1));break}return t!=null&&e.push({name:n,value:t}),e}var Fa="http://www.w3.org/1999/xhtml",wu={svg:"http://www.w3.org/2000/svg",xhtml:Fa,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function yr(e){var n=e+="",t=n.indexOf(":");return t>=0&&(n=e.slice(0,t))!=="xmlns"&&(e=e.slice(t+1)),wu.hasOwnProperty(n)?{space:wu[n],local:e}:e}function Rh(e){return function(){var n=this.ownerDocument,t=this.namespaceURI;return t===Fa&&n.documentElement.namespaceURI===Fa?n.createElement(e):n.createElementNS(t,e)}}function $h(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function yu(e){var n=yr(e);return(n.local?$h:Rh)(n)}function Hh(){}function Wi(e){return e==null?Hh:function(){return this.querySelector(e)}}function Vh(e){typeof e!="function"&&(e=Wi(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],s=i.length,a=o[r]=new Array(s),c,u,p=0;p<s;++p)(c=i[p])&&(u=e.call(c,c.__data__,p,i))&&("__data__"in c&&(u.__data__=c.__data__),a[p]=u);return new ct(o,this._parents)}function zh(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Bh(){return[]}function qa(e){return e==null?Bh:function(){return this.querySelectorAll(e)}}function jh(e){return function(){return zh(e.apply(this,arguments))}}function Fh(e){typeof e=="function"?e=jh(e):e=qa(e);for(var n=this._groups,t=n.length,o=[],r=[],i=0;i<t;++i)for(var s=n[i],a=s.length,c,u=0;u<a;++u)(c=s[u])&&(o.push(e.call(c,c.__data__,u,s)),r.push(c));return new ct(o,r)}function Ua(e){return function(){return this.matches(e)}}function bu(e){return function(n){return n.matches(e)}}var Kh=Array.prototype.find;function qh(e){return function(){return Kh.call(this.children,e)}}function Uh(){return this.firstElementChild}function Yh(e){return this.select(e==null?Uh:qh(typeof e=="function"?e:bu(e)))}var Wh=Array.prototype.filter;function Xh(){return Array.from(this.children)}function Jh(e){return function(){return Wh.call(this.children,e)}}function Gh(e){return this.selectAll(e==null?Xh:Jh(typeof e=="function"?e:bu(e)))}function Zh(e){typeof e!="function"&&(e=Ua(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],s=i.length,a=o[r]=[],c,u=0;u<s;++u)(c=i[u])&&e.call(c,c.__data__,u,i)&&a.push(c);return new ct(o,this._parents)}function vu(e){return new Array(e.length)}function Qh(){return new ct(this._enter||this._groups.map(vu),this._parents)}function Yi(e,n){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=n}Yi.prototype={constructor:Yi,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,n){return this._parent.insertBefore(e,n)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function eg(e){return function(){return e}}function tg(e,n,t,o,r,i){for(var s=0,a,c=n.length,u=i.length;s<u;++s)(a=n[s])?(a.__data__=i[s],o[s]=a):t[s]=new Yi(e,i[s]);for(;s<c;++s)(a=n[s])&&(r[s]=a)}function ng(e,n,t,o,r,i,s){var a,c,u=new Map,p=n.length,m=i.length,f=new Array(p),h;for(a=0;a<p;++a)(c=n[a])&&(f[a]=h=s.call(c,c.__data__,a,n)+"",u.has(h)?r[a]=c:u.set(h,c));for(a=0;a<m;++a)h=s.call(e,i[a],a,i)+"",(c=u.get(h))?(o[a]=c,c.__data__=i[a],u.delete(h)):t[a]=new Yi(e,i[a]);for(a=0;a<p;++a)(c=n[a])&&u.get(f[a])===c&&(r[a]=c)}function og(e){return e.__data__}function rg(e,n){if(!arguments.length)return Array.from(this,og);var t=n?ng:tg,o=this._parents,r=this._groups;typeof e!="function"&&(e=eg(e));for(var i=r.length,s=new Array(i),a=new Array(i),c=new Array(i),u=0;u<i;++u){var p=o[u],m=r[u],f=m.length,h=ig(e.call(p,p&&p.__data__,u,o)),y=h.length,g=a[u]=new Array(y),w=s[u]=new Array(y),b=c[u]=new Array(f);t(p,m,g,w,b,h,n);for(var N=0,v=0,k,S;N<y;++N)if(k=g[N]){for(N>=v&&(v=N+1);!(S=w[v])&&++v<y;);k._next=S||null}}return s=new ct(s,o),s._enter=a,s._exit=c,s}function ig(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function sg(){return new ct(this._exit||this._groups.map(vu),this._parents)}function ag(e,n,t){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),n!=null&&(r=n(r),r&&(r=r.selection())),t==null?i.remove():t(i),o&&r?o.merge(r).order():r}function lg(e){for(var n=e.selection?e.selection():e,t=this._groups,o=n._groups,r=t.length,i=o.length,s=Math.min(r,i),a=new Array(r),c=0;c<s;++c)for(var u=t[c],p=o[c],m=u.length,f=a[c]=new Array(m),h,y=0;y<m;++y)(h=u[y]||p[y])&&(f[y]=h);for(;c<r;++c)a[c]=t[c];return new ct(a,this._parents)}function cg(){for(var e=this._groups,n=-1,t=e.length;++n<t;)for(var o=e[n],r=o.length-1,i=o[r],s;--r>=0;)(s=o[r])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function ug(e){e||(e=dg);function n(m,f){return m&&f?e(m.__data__,f.__data__):!m-!f}for(var t=this._groups,o=t.length,r=new Array(o),i=0;i<o;++i){for(var s=t[i],a=s.length,c=r[i]=new Array(a),u,p=0;p<a;++p)(u=s[p])&&(c[p]=u);c.sort(n)}return new ct(r,this._parents).order()}function dg(e,n){return e<n?-1:e>n?1:e>=n?0:NaN}function fg(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function pg(){return Array.from(this)}function mg(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var o=e[n],r=0,i=o.length;r<i;++r){var s=o[r];if(s)return s}return null}function hg(){let e=0;for(let n of this)++e;return e}function gg(){return!this.node()}function wg(e){for(var n=this._groups,t=0,o=n.length;t<o;++t)for(var r=n[t],i=0,s=r.length,a;i<s;++i)(a=r[i])&&e.call(a,a.__data__,i,r);return this}function yg(e){return function(){this.removeAttribute(e)}}function bg(e){return function(){this.removeAttributeNS(e.space,e.local)}}function vg(e,n){return function(){this.setAttribute(e,n)}}function xg(e,n){return function(){this.setAttributeNS(e.space,e.local,n)}}function kg(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttribute(e):this.setAttribute(e,t)}}function Sg(e,n){return function(){var t=n.apply(this,arguments);t==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,t)}}function Ng(e,n){var t=yr(e);if(arguments.length<2){var o=this.node();return t.local?o.getAttributeNS(t.space,t.local):o.getAttribute(t)}return this.each((n==null?t.local?bg:yg:typeof n=="function"?t.local?Sg:kg:t.local?xg:vg)(t,n))}function xu(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function _g(e){return function(){this.style.removeProperty(e)}}function Eg(e,n,t){return function(){this.style.setProperty(e,n,t)}}function Cg(e,n,t){return function(){var o=n.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,t)}}function Mg(e,n,t){return arguments.length>1?this.each((n==null?_g:typeof n=="function"?Cg:Eg)(e,n,t??"")):Pn(this.node(),e)}function Pn(e,n){return e.style.getPropertyValue(n)||xu(e).getComputedStyle(e,null).getPropertyValue(n)}function Tg(e){return function(){delete this[e]}}function Ag(e,n){return function(){this[e]=n}}function Ig(e,n){return function(){var t=n.apply(this,arguments);t==null?delete this[e]:this[e]=t}}function Dg(e,n){return arguments.length>1?this.each((n==null?Tg:typeof n=="function"?Ig:Ag)(e,n)):this.node()[e]}function ku(e){return e.trim().split(/^|\s+/)}function Ya(e){return e.classList||new Su(e)}function Su(e){this._node=e,this._names=ku(e.getAttribute("class")||"")}Su.prototype={add:function(e){var n=this._names.indexOf(e);n<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var n=this._names.indexOf(e);n>=0&&(this._names.splice(n,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Nu(e,n){for(var t=Ya(e),o=-1,r=n.length;++o<r;)t.add(n[o])}function _u(e,n){for(var t=Ya(e),o=-1,r=n.length;++o<r;)t.remove(n[o])}function Og(e){return function(){Nu(this,e)}}function Pg(e){return function(){_u(this,e)}}function Lg(e,n){return function(){(n.apply(this,arguments)?Nu:_u)(this,e)}}function Rg(e,n){var t=ku(e+"");if(arguments.length<2){for(var o=Ya(this.node()),r=-1,i=t.length;++r<i;)if(!o.contains(t[r]))return!1;return!0}return this.each((typeof n=="function"?Lg:n?Og:Pg)(t,n))}function $g(){this.textContent=""}function Hg(e){return function(){this.textContent=e}}function Vg(e){return function(){var n=e.apply(this,arguments);this.textContent=n??""}}function zg(e){return arguments.length?this.each(e==null?$g:(typeof e=="function"?Vg:Hg)(e)):this.node().textContent}function Bg(){this.innerHTML=""}function jg(e){return function(){this.innerHTML=e}}function Fg(e){return function(){var n=e.apply(this,arguments);this.innerHTML=n??""}}function Kg(e){return arguments.length?this.each(e==null?Bg:(typeof e=="function"?Fg:jg)(e)):this.node().innerHTML}function qg(){this.nextSibling&&this.parentNode.appendChild(this)}function Ug(){return this.each(qg)}function Yg(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Wg(){return this.each(Yg)}function Xg(e){var n=typeof e=="function"?e:yu(e);return this.select(function(){return this.appendChild(n.apply(this,arguments))})}function Jg(){return null}function Gg(e,n){var t=typeof e=="function"?e:yu(e),o=n==null?Jg:typeof n=="function"?n:Wi(n);return this.select(function(){return this.insertBefore(t.apply(this,arguments),o.apply(this,arguments)||null)})}function Zg(){var e=this.parentNode;e&&e.removeChild(this)}function Qg(){return this.each(Zg)}function ew(){var e=this.cloneNode(!1),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function tw(){var e=this.cloneNode(!0),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function nw(e){return this.select(e?tw:ew)}function ow(e){return arguments.length?this.property("__data__",e):this.node().__data__}function rw(e){return function(n){e.call(this,n,this.__data__)}}function iw(e){return e.trim().split(/^|\s+/).map(function(n){var t="",o=n.indexOf(".");return o>=0&&(t=n.slice(o+1),n=n.slice(0,o)),{type:n,name:t}})}function sw(e){return function(){var n=this.__on;if(n){for(var t=0,o=-1,r=n.length,i;t<r;++t)i=n[t],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):n[++o]=i;++o?n.length=o:delete this.__on}}}function aw(e,n,t){return function(){var o=this.__on,r,i=rw(n);if(o){for(var s=0,a=o.length;s<a;++s)if((r=o[s]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=t),r.value=n;return}}this.addEventListener(e.type,i,t),r={type:e.type,name:e.name,value:n,listener:i,options:t},o?o.push(r):this.__on=[r]}}function lw(e,n,t){var o=iw(e+""),r,i=o.length,s;if(arguments.length<2){var a=this.node().__on;if(a){for(var c=0,u=a.length,p;c<u;++c)for(r=0,p=a[c];r<i;++r)if((s=o[r]).type===p.type&&s.name===p.name)return p.value}return}for(a=n?aw:sw,r=0;r<i;++r)this.each(a(o[r],n,t));return this}function Eu(e,n,t){var o=xu(e),r=o.CustomEvent;typeof r=="function"?r=new r(n,t):(r=o.document.createEvent("Event"),t?(r.initEvent(n,t.bubbles,t.cancelable),r.detail=t.detail):r.initEvent(n,!1,!1)),e.dispatchEvent(r)}function cw(e,n){return function(){return Eu(this,e,n)}}function uw(e,n){return function(){return Eu(this,e,n.apply(this,arguments))}}function dw(e,n){return this.each((typeof n=="function"?uw:cw)(e,n))}function*fw(){for(var e=this._groups,n=0,t=e.length;n<t;++n)for(var o=e[n],r=0,i=o.length,s;r<i;++r)(s=o[r])&&(yield s)}var Cu=[null];function ct(e,n){this._groups=e,this._parents=n}function Ln(){return new ct([[document.documentElement]],Cu)}function pw(){return this}ct.prototype=Ln.prototype={constructor:ct,select:Vh,selectAll:Fh,selectChild:Yh,selectChildren:Gh,filter:Zh,data:rg,enter:Qh,exit:sg,join:ag,merge:lg,selection:pw,order:cg,sort:ug,call:fg,nodes:pg,node:mg,size:hg,empty:gg,each:wg,attr:Ng,style:Mg,property:Dg,classed:Rg,text:zg,html:Kg,raise:Ug,lower:Wg,append:Xg,insert:Gg,remove:Qg,clone:nw,datum:ow,on:lw,dispatch:dw,[Symbol.iterator]:fw};function Qe(e){return typeof e=="string"?new ct([[document.querySelector(e)]],[document.documentElement]):new ct([[e]],Cu)}var mw=0;function hw(){return new Ka}function Ka(){this._="@"+(++mw).toString(36)}Ka.prototype=hw.prototype={constructor:Ka,get:function(e){for(var n=this._;!(n in e);)if(!(e=e.parentNode))return;return e[n]},set:function(e,n){return e[this._]=n},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function gw(e){let n;for(;n=e.sourceEvent;)e=n;return e}function it(e,n){if(e=gw(e),n===void 0&&(n=e.currentTarget),n){var t=n.ownerSVGElement||n;if(t.createSVGPoint){var o=t.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(n.getScreenCTM().inverse()),[o.x,o.y]}if(n.getBoundingClientRect){var r=n.getBoundingClientRect();return[e.clientX-r.left-n.clientLeft,e.clientY-r.top-n.clientTop]}}return[e.pageX,e.pageY]}var ww={passive:!1},br={capture:!0,passive:!1};function Wa(e){e.stopImmediatePropagation()}function ho(e){e.preventDefault(),e.stopImmediatePropagation()}function Ja(e){var n=e.document.documentElement,t=Qe(e).on("dragstart.drag",ho,br);"onselectstart"in n?t.on("selectstart.drag",ho,br):(n.__noselect=n.style.MozUserSelect,n.style.MozUserSelect="none")}function Ga(e,n){var t=e.document.documentElement,o=Qe(e).on("dragstart.drag",null);n&&(o.on("click.drag",ho,br),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in t?o.on("selectstart.drag",null):(t.style.MozUserSelect=t.__noselect,delete t.__noselect)}var Xi=e=>()=>e;function Xa(e,{sourceEvent:n,subject:t,target:o,identifier:r,active:i,x:s,y:a,dx:c,dy:u,dispatch:p}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},subject:{value:t,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:c,enumerable:!0,configurable:!0},dy:{value:u,enumerable:!0,configurable:!0},_:{value:p}})}Xa.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function yw(e){return!e.ctrlKey&&!e.button}function bw(){return this.parentNode}function vw(e,n){return n??{x:e.x,y:e.y}}function xw(){return navigator.maxTouchPoints||"ontouchstart"in this}function Za(){var e=yw,n=bw,t=vw,o=xw,r={},i=On("start","drag","end"),s=0,a,c,u,p,m=0;function f(k){k.on("mousedown.drag",h).filter(o).on("touchstart.drag",w).on("touchmove.drag",b,ww).on("touchend.drag touchcancel.drag",N).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function h(k,S){if(!(p||!e.call(this,k,S))){var C=v(this,n.call(this,k,S),k,S,"mouse");C&&(Qe(k.view).on("mousemove.drag",y,br).on("mouseup.drag",g,br),Ja(k.view),Wa(k),u=!1,a=k.clientX,c=k.clientY,C("start",k))}}function y(k){if(ho(k),!u){var S=k.clientX-a,C=k.clientY-c;u=S*S+C*C>m}r.mouse("drag",k)}function g(k){Qe(k.view).on("mousemove.drag mouseup.drag",null),Ga(k.view,u),ho(k),r.mouse("end",k)}function w(k,S){if(e.call(this,k,S)){var C=k.changedTouches,T=n.call(this,k,S),M=C.length,O,W;for(O=0;O<M;++O)(W=v(this,T,k,S,C[O].identifier,C[O]))&&(Wa(k),W("start",k,C[O]))}}function b(k){var S=k.changedTouches,C=S.length,T,M;for(T=0;T<C;++T)(M=r[S[T].identifier])&&(ho(k),M("drag",k,S[T]))}function N(k){var S=k.changedTouches,C=S.length,T,M;for(p&&clearTimeout(p),p=setTimeout(function(){p=null},500),T=0;T<C;++T)(M=r[S[T].identifier])&&(Wa(k),M("end",k,S[T]))}function v(k,S,C,T,M,O){var W=i.copy(),B=it(O||C,S),Y,U,_;if((_=t.call(k,new Xa("beforestart",{sourceEvent:C,target:f,identifier:M,active:s,x:B[0],y:B[1],dx:0,dy:0,dispatch:W}),T))!=null)return Y=_.x-B[0]||0,U=_.y-B[1]||0,function I(D,R,j){var F=B,X;switch(D){case"start":r[M]=I,X=s++;break;case"end":delete r[M],--s;case"drag":B=it(j||R,S),X=s;break}W.call(D,k,new Xa(D,{sourceEvent:R,subject:_,target:f,identifier:M,active:X,x:B[0]+Y,y:B[1]+U,dx:B[0]-F[0],dy:B[1]-F[1],dispatch:W}),T)}}return f.filter=function(k){return arguments.length?(e=typeof k=="function"?k:Xi(!!k),f):e},f.container=function(k){return arguments.length?(n=typeof k=="function"?k:Xi(k),f):n},f.subject=function(k){return arguments.length?(t=typeof k=="function"?k:Xi(k),f):t},f.touchable=function(k){return arguments.length?(o=typeof k=="function"?k:Xi(!!k),f):o},f.on=function(){var k=i.on.apply(i,arguments);return k===i?f:k},f.clickDistance=function(k){return arguments.length?(m=(k=+k)*k,f):Math.sqrt(m)},f}function bo(e,n,t){e.prototype=n.prototype=t,t.constructor=e}function kr(e,n){var t=Object.create(e.prototype);for(var o in n)t[o]=n[o];return t}function gn(){}var Vn=.7,yo=1/Vn,go="\\s*([+-]?\\d+)\\s*",vr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Ut="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",kw=/^#([0-9a-f]{3,8})$/,Sw=new RegExp(`^rgb\\(${go},${go},${go}\\)$`),Nw=new RegExp(`^rgb\\(${Ut},${Ut},${Ut}\\)$`),_w=new RegExp(`^rgba\\(${go},${go},${go},${vr}\\)$`),Ew=new RegExp(`^rgba\\(${Ut},${Ut},${Ut},${vr}\\)$`),Cw=new RegExp(`^hsl\\(${vr},${Ut},${Ut}\\)$`),Mw=new RegExp(`^hsla\\(${vr},${Ut},${Ut},${vr}\\)$`),Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};bo(gn,nn,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Tu,formatHex:Tu,formatHex8:Tw,formatHsl:Aw,formatRgb:Au,toString:Au});function Tu(){return this.rgb().formatHex()}function Tw(){return this.rgb().formatHex8()}function Aw(){return Vu(this).formatHsl()}function Au(){return this.rgb().formatRgb()}function nn(e){var n,t;return e=(e+"").trim().toLowerCase(),(n=kw.exec(e))?(t=n[1].length,n=parseInt(n[1],16),t===6?Iu(n):t===3?new qe(n>>8&15|n>>4&240,n>>4&15|n&240,(n&15)<<4|n&15,1):t===8?Ji(n>>24&255,n>>16&255,n>>8&255,(n&255)/255):t===4?Ji(n>>12&15|n>>8&240,n>>8&15|n>>4&240,n>>4&15|n&240,((n&15)<<4|n&15)/255):null):(n=Sw.exec(e))?new qe(n[1],n[2],n[3],1):(n=Nw.exec(e))?new qe(n[1]*255/100,n[2]*255/100,n[3]*255/100,1):(n=_w.exec(e))?Ji(n[1],n[2],n[3],n[4]):(n=Ew.exec(e))?Ji(n[1]*255/100,n[2]*255/100,n[3]*255/100,n[4]):(n=Cw.exec(e))?Pu(n[1],n[2]/100,n[3]/100,1):(n=Mw.exec(e))?Pu(n[1],n[2]/100,n[3]/100,n[4]):Mu.hasOwnProperty(e)?Iu(Mu[e]):e==="transparent"?new qe(NaN,NaN,NaN,0):null}function Iu(e){return new qe(e>>16&255,e>>8&255,e&255,1)}function Ji(e,n,t,o){return o<=0&&(e=n=t=NaN),new qe(e,n,t,o)}function rl(e){return e instanceof gn||(e=nn(e)),e?(e=e.rgb(),new qe(e.r,e.g,e.b,e.opacity)):new qe}function Sr(e,n,t,o){return arguments.length===1?rl(e):new qe(e,n,t,o??1)}function qe(e,n,t,o){this.r=+e,this.g=+n,this.b=+t,this.opacity=+o}bo(qe,Sr,kr(gn,{brighter(e){return e=e==null?yo:Math.pow(yo,e),new qe(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Vn:Math.pow(Vn,e),new qe(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new qe($n(this.r),$n(this.g),$n(this.b),Zi(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Du,formatHex:Du,formatHex8:Iw,formatRgb:Ou,toString:Ou}));function Du(){return`#${Rn(this.r)}${Rn(this.g)}${Rn(this.b)}`}function Iw(){return`#${Rn(this.r)}${Rn(this.g)}${Rn(this.b)}${Rn((isNaN(this.opacity)?1:this.opacity)*255)}`}function Ou(){let e=Zi(this.opacity);return`${e===1?"rgb(":"rgba("}${$n(this.r)}, ${$n(this.g)}, ${$n(this.b)}${e===1?")":`, ${e})`}`}function Zi(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function $n(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Rn(e){return e=$n(e),(e<16?"0":"")+e.toString(16)}function Pu(e,n,t,o){return o<=0?e=n=t=NaN:t<=0||t>=1?e=n=NaN:n<=0&&(e=NaN),new Dt(e,n,t,o)}function Vu(e){if(e instanceof Dt)return new Dt(e.h,e.s,e.l,e.opacity);if(e instanceof gn||(e=nn(e)),!e)return new Dt;if(e instanceof Dt)return e;e=e.rgb();var n=e.r/255,t=e.g/255,o=e.b/255,r=Math.min(n,t,o),i=Math.max(n,t,o),s=NaN,a=i-r,c=(i+r)/2;return a?(n===i?s=(t-o)/a+(t<o)*6:t===i?s=(o-n)/a+2:s=(n-t)/a+4,a/=c<.5?i+r:2-i-r,s*=60):a=c>0&&c<1?0:s,new Dt(s,a,c,e.opacity)}function es(e,n,t,o){return arguments.length===1?Vu(e):new Dt(e,n,t,o??1)}function Dt(e,n,t,o){this.h=+e,this.s=+n,this.l=+t,this.opacity=+o}bo(Dt,es,kr(gn,{brighter(e){return e=e==null?yo:Math.pow(yo,e),new Dt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Vn:Math.pow(Vn,e),new Dt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,n=isNaN(e)||isNaN(this.s)?0:this.s,t=this.l,o=t+(t<.5?t:1-t)*n,r=2*t-o;return new qe(Qa(e>=240?e-240:e+120,r,o),Qa(e,r,o),Qa(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new Dt(Lu(this.h),Gi(this.s),Gi(this.l),Zi(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Zi(this.opacity);return`${e===1?"hsl(":"hsla("}${Lu(this.h)}, ${Gi(this.s)*100}%, ${Gi(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Lu(e){return e=(e||0)%360,e<0?e+360:e}function Gi(e){return Math.max(0,Math.min(1,e||0))}function Qa(e,n,t){return(e<60?n+(t-n)*e/60:e<180?t:e<240?n+(t-n)*(240-e)/60:n)*255}var zu=Math.PI/180,Bu=180/Math.PI,Qi=18,ju=.96422,Fu=1,Ku=.82521,qu=4/29,wo=6/29,Uu=3*wo*wo,Dw=wo*wo*wo;function Yu(e){if(e instanceof Yt)return new Yt(e.l,e.a,e.b,e.opacity);if(e instanceof tn)return Xu(e);e instanceof qe||(e=rl(e));var n=ol(e.r),t=ol(e.g),o=ol(e.b),r=el((.2225045*n+.7168786*t+.0606169*o)/Fu),i,s;return n===t&&t===o?i=s=r:(i=el((.4360747*n+.3850649*t+.1430804*o)/ju),s=el((.0139322*n+.0971045*t+.7141733*o)/Ku)),new Yt(116*r-16,500*(i-r),200*(r-s),e.opacity)}function Wu(e,n,t,o){return arguments.length===1?Yu(e):new Yt(e,n,t,o??1)}function Yt(e,n,t,o){this.l=+e,this.a=+n,this.b=+t,this.opacity=+o}bo(Yt,Wu,kr(gn,{brighter(e){return new Yt(this.l+Qi*(e??1),this.a,this.b,this.opacity)},darker(e){return new Yt(this.l-Qi*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,n=isNaN(this.a)?e:e+this.a/500,t=isNaN(this.b)?e:e-this.b/200;return n=ju*tl(n),e=Fu*tl(e),t=Ku*tl(t),new qe(nl(3.1338561*n-1.6168667*e-.4906146*t),nl(-.9787684*n+1.9161415*e+.033454*t),nl(.0719453*n-.2289914*e+1.4052427*t),this.opacity)}}));function el(e){return e>Dw?Math.pow(e,1/3):e/Uu+qu}function tl(e){return e>wo?e*e*e:Uu*(e-qu)}function nl(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function ol(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Ow(e){if(e instanceof tn)return new tn(e.h,e.c,e.l,e.opacity);if(e instanceof Yt||(e=Yu(e)),e.a===0&&e.b===0)return new tn(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var n=Math.atan2(e.b,e.a)*Bu;return new tn(n<0?n+360:n,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function ts(e,n,t,o){return arguments.length===1?Ow(e):new tn(e,n,t,o??1)}function tn(e,n,t,o){this.h=+e,this.c=+n,this.l=+t,this.opacity=+o}function Xu(e){if(isNaN(e.h))return new Yt(e.l,0,0,e.opacity);var n=e.h*zu;return new Yt(e.l,Math.cos(n)*e.c,Math.sin(n)*e.c,e.opacity)}bo(tn,ts,kr(gn,{brighter(e){return new tn(this.h,this.c,this.l+Qi*(e??1),this.opacity)},darker(e){return new tn(this.h,this.c,this.l-Qi*(e??1),this.opacity)},rgb(){return Xu(this).rgb()}}));var Ju=-.14861,il=1.78277,sl=-.29227,ns=-.90649,xr=1.97294,Ru=xr*ns,$u=xr*il,Hu=il*sl-ns*Ju;function Pw(e){if(e instanceof Hn)return new Hn(e.h,e.s,e.l,e.opacity);e instanceof qe||(e=rl(e));var n=e.r/255,t=e.g/255,o=e.b/255,r=(Hu*o+Ru*n-$u*t)/(Hu+Ru-$u),i=o-r,s=(xr*(t-r)-sl*i)/ns,a=Math.sqrt(s*s+i*i)/(xr*r*(1-r)),c=a?Math.atan2(s,i)*Bu-120:NaN;return new Hn(c<0?c+360:c,a,r,e.opacity)}function os(e,n,t,o){return arguments.length===1?Pw(e):new Hn(e,n,t,o??1)}function Hn(e,n,t,o){this.h=+e,this.s=+n,this.l=+t,this.opacity=+o}bo(Hn,os,kr(gn,{brighter(e){return e=e==null?yo:Math.pow(yo,e),new Hn(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Vn:Math.pow(Vn,e),new Hn(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*zu,n=+this.l,t=isNaN(this.s)?0:this.s*n*(1-n),o=Math.cos(e),r=Math.sin(e);return new qe(255*(n+t*(Ju*o+il*r)),255*(n+t*(sl*o+ns*r)),255*(n+t*(xr*o)),this.opacity)}}));function Qu(e,n,t,o,r){var i=e*e,s=i*e;return((1-3*e+3*i-s)*n+(4-6*i+3*s)*t+(1+3*e+3*i-3*s)*o+s*r)/6}function Lw(e){var n=e.length-1;return function(t){var o=t<=0?t=0:t>=1?(t=1,n-1):Math.floor(t*n),r=e[o],i=e[o+1],s=o>0?e[o-1]:2*r-i,a=o<n-1?e[o+2]:2*i-r;return Qu((t-o/n)*n,s,r,i,a)}}function Rw(e){var n=e.length;return function(t){var o=Math.floor(((t%=1)<0?++t:t)*n),r=e[(o+n-1)%n],i=e[o%n],s=e[(o+1)%n],a=e[(o+2)%n];return Qu((t-o/n)*n,r,i,s,a)}}var is=e=>()=>e;function ed(e,n){return function(t){return e+t*n}}function $w(e,n,t){return e=Math.pow(e,t),n=Math.pow(n,t)-e,t=1/t,function(o){return Math.pow(e+o*n,t)}}function ul(e,n){var t=n-e;return t?ed(e,t>180||t<-180?t-360*Math.round(t/360):t):is(isNaN(e)?n:e)}function Hw(e){return(e=+e)==1?st:function(n,t){return t-n?$w(n,t,e):is(isNaN(n)?t:n)}}function st(e,n){var t=n-e;return t?ed(e,t):is(isNaN(e)?n:e)}var Nr=(function e(n){var t=Hw(n);function o(r,i){var s=t((r=Sr(r)).r,(i=Sr(i)).r),a=t(r.g,i.g),c=t(r.b,i.b),u=st(r.opacity,i.opacity);return function(p){return r.r=s(p),r.g=a(p),r.b=c(p),r.opacity=u(p),r+""}}return o.gamma=e,o})(1);function td(e){return function(n){var t=n.length,o=new Array(t),r=new Array(t),i=new Array(t),s,a;for(s=0;s<t;++s)a=Sr(n[s]),o[s]=a.r||0,r[s]=a.g||0,i[s]=a.b||0;return o=e(o),r=e(r),i=e(i),a.opacity=1,function(c){return a.r=o(c),a.g=r(c),a.b=i(c),a+""}}}var KE=td(Lw),qE=td(Rw);function Vw(e,n){n||(n=[]);var t=e?Math.min(n.length,e.length):0,o=n.slice(),r;return function(i){for(r=0;r<t;++r)o[r]=e[r]*(1-i)+n[r]*i;return o}}function zw(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Bw(e,n){var t=n?n.length:0,o=e?Math.min(t,e.length):0,r=new Array(o),i=new Array(t),s;for(s=0;s<o;++s)r[s]=vo(e[s],n[s]);for(;s<t;++s)i[s]=n[s];return function(a){for(s=0;s<o;++s)i[s]=r[s](a);return i}}function jw(e,n){var t=new Date;return e=+e,n=+n,function(o){return t.setTime(e*(1-o)+n*o),t}}function Ot(e,n){return e=+e,n=+n,function(t){return e*(1-t)+n*t}}function Fw(e,n){var t={},o={},r;(e===null||typeof e!="object")&&(e={}),(n===null||typeof n!="object")&&(n={});for(r in n)r in e?t[r]=vo(e[r],n[r]):o[r]=n[r];return function(i){for(r in t)o[r]=t[r](i);return o}}var ll=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,al=new RegExp(ll.source,"g");function Kw(e){return function(){return e}}function qw(e){return function(n){return e(n)+""}}function dl(e,n){var t=ll.lastIndex=al.lastIndex=0,o,r,i,s=-1,a=[],c=[];for(e=e+"",n=n+"";(o=ll.exec(e))&&(r=al.exec(n));)(i=r.index)>t&&(i=n.slice(t,i),a[s]?a[s]+=i:a[++s]=i),(o=o[0])===(r=r[0])?a[s]?a[s]+=r:a[++s]=r:(a[++s]=null,c.push({i:s,x:Ot(o,r)})),t=al.lastIndex;return t<n.length&&(i=n.slice(t),a[s]?a[s]+=i:a[++s]=i),a.length<2?c[0]?qw(c[0].x):Kw(n):(n=c.length,function(u){for(var p=0,m;p<n;++p)a[(m=c[p]).i]=m.x(u);return a.join("")})}function vo(e,n){var t=typeof n,o;return n==null||t==="boolean"?is(n):(t==="number"?Ot:t==="string"?(o=nn(n))?(n=o,Nr):dl:n instanceof nn?Nr:n instanceof Date?jw:zw(n)?Vw:Array.isArray(n)?Bw:typeof n.valueOf!="function"&&typeof n.toString!="function"||isNaN(n)?Fw:Ot)(e,n)}var Gu=180/Math.PI,cl={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function nd(e,n,t,o,r,i){var s,a,c;return(s=Math.sqrt(e*e+n*n))&&(e/=s,n/=s),(c=e*t+n*o)&&(t-=e*c,o-=n*c),(a=Math.sqrt(t*t+o*o))&&(t/=a,o/=a,c/=a),e*o<n*t&&(e=-e,n=-n,c=-c,s=-s),{translateX:r,translateY:i,rotate:Math.atan2(n,e)*Gu,skewX:Math.atan(c)*Gu,scaleX:s,scaleY:a}}var rs;function Uw(e){let n=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return n.isIdentity?cl:nd(n.a,n.b,n.c,n.d,n.e,n.f)}function Yw(e){return e==null||(rs||(rs=document.createElementNS("http://www.w3.org/2000/svg","g")),rs.setAttribute("transform",e),!(e=rs.transform.baseVal.consolidate()))?cl:(e=e.matrix,nd(e.a,e.b,e.c,e.d,e.e,e.f))}function od(e,n,t,o){function r(u){return u.length?u.pop()+" ":""}function i(u,p,m,f,h,y){if(u!==m||p!==f){var g=h.push("translate(",null,n,null,t);y.push({i:g-4,x:Ot(u,m)},{i:g-2,x:Ot(p,f)})}else(m||f)&&h.push("translate("+m+n+f+t)}function s(u,p,m,f){u!==p?(u-p>180?p+=360:p-u>180&&(u+=360),f.push({i:m.push(r(m)+"rotate(",null,o)-2,x:Ot(u,p)})):p&&m.push(r(m)+"rotate("+p+o)}function a(u,p,m,f){u!==p?f.push({i:m.push(r(m)+"skewX(",null,o)-2,x:Ot(u,p)}):p&&m.push(r(m)+"skewX("+p+o)}function c(u,p,m,f,h,y){if(u!==m||p!==f){var g=h.push(r(h)+"scale(",null,",",null,")");y.push({i:g-4,x:Ot(u,m)},{i:g-2,x:Ot(p,f)})}else(m!==1||f!==1)&&h.push(r(h)+"scale("+m+","+f+")")}return function(u,p){var m=[],f=[];return u=e(u),p=e(p),i(u.translateX,u.translateY,p.translateX,p.translateY,m,f),s(u.rotate,p.rotate,m,f),a(u.skewX,p.skewX,m,f),c(u.scaleX,u.scaleY,p.scaleX,p.scaleY,m,f),u=p=null,function(h){for(var y=-1,g=f.length,w;++y<g;)m[(w=f[y]).i]=w.x(h);return m.join("")}}}var rd=od(Uw,"px, ","px)","deg)"),id=od(Yw,", ",")",")"),Ww=1e-12;function Zu(e){return((e=Math.exp(e))+1/e)/2}function Xw(e){return((e=Math.exp(e))-1/e)/2}function Jw(e){return((e=Math.exp(2*e))-1)/(e+1)}var xo=(function e(n,t,o){function r(i,s){var a=i[0],c=i[1],u=i[2],p=s[0],m=s[1],f=s[2],h=p-a,y=m-c,g=h*h+y*y,w,b;if(g<Ww)b=Math.log(f/u)/n,w=function(T){return[a+T*h,c+T*y,u*Math.exp(n*T*b)]};else{var N=Math.sqrt(g),v=(f*f-u*u+o*g)/(2*u*t*N),k=(f*f-u*u-o*g)/(2*f*t*N),S=Math.log(Math.sqrt(v*v+1)-v),C=Math.log(Math.sqrt(k*k+1)-k);b=(C-S)/n,w=function(T){var M=T*b,O=Zu(S),W=u/(t*N)*(O*Jw(n*M+S)-Xw(S));return[a+W*h,c+W*y,u*O/Zu(n*M+S)]}}return w.duration=Math.abs(b)*1e3*n/Math.SQRT2,w}return r.rho=function(i){var s=Math.max(.001,+i),a=s*s,c=a*a;return e(s,a,c)},r})(Math.SQRT2,2,4);function sd(e){return function(n,t){var o=e((n=es(n)).h,(t=es(t)).h),r=st(n.s,t.s),i=st(n.l,t.l),s=st(n.opacity,t.opacity);return function(a){return n.h=o(a),n.s=r(a),n.l=i(a),n.opacity=s(a),n+""}}}var UE=sd(ul),YE=sd(st);function ad(e){return function(n,t){var o=e((n=ts(n)).h,(t=ts(t)).h),r=st(n.c,t.c),i=st(n.l,t.l),s=st(n.opacity,t.opacity);return function(a){return n.h=o(a),n.c=r(a),n.l=i(a),n.opacity=s(a),n+""}}}var WE=ad(ul),XE=ad(st);function ld(e){return(function n(t){t=+t;function o(r,i){var s=e((r=os(r)).h,(i=os(i)).h),a=st(r.s,i.s),c=st(r.l,i.l),u=st(r.opacity,i.opacity);return function(p){return r.h=s(p),r.s=a(p),r.l=c(Math.pow(p,t)),r.opacity=u(p),r+""}}return o.gamma=n,o})(1)}var JE=ld(ul),GE=ld(st);var ko=0,Er=0,_r=0,ud=1e3,ss,Cr,as=0,zn=0,cs=0,Mr=typeof performance=="object"&&performance.now?performance:Date,dd=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function us(){return zn||(dd(Gw),zn=Mr.now()+cs)}function Gw(){zn=0}function ls(){this._call=this._time=this._next=null}ls.prototype=pl.prototype={constructor:ls,restart:function(e,n,t){if(typeof e!="function")throw new TypeError("callback is not a function");t=(t==null?us():+t)+(n==null?0:+n),!this._next&&Cr!==this&&(Cr?Cr._next=this:ss=this,Cr=this),this._call=e,this._time=t,fl()},stop:function(){this._call&&(this._call=null,this._time=1/0,fl())}};function pl(e,n,t){var o=new ls;return o.restart(e,n,t),o}function Zw(){us(),++ko;for(var e=ss,n;e;)(n=zn-e._time)>=0&&e._call.call(void 0,n),e=e._next;--ko}function cd(){zn=(as=Mr.now())+cs,ko=Er=0;try{Zw()}finally{ko=0,ey(),zn=0}}function Qw(){var e=Mr.now(),n=e-as;n>ud&&(cs-=n,as=e)}function ey(){for(var e,n=ss,t,o=1/0;n;)n._call?(o>n._time&&(o=n._time),e=n,n=n._next):(t=n._next,n._next=null,n=e?e._next=t:ss=t);Cr=e,fl(o)}function fl(e){if(!ko){Er&&(Er=clearTimeout(Er));var n=e-zn;n>24?(e<1/0&&(Er=setTimeout(cd,Math.ceil(e-Mr.now()-cs)+1)),_r&&(_r=clearInterval(_r))):(_r||(as=Mr.now(),_r=setInterval(Qw,ud)),ko=1,dd(cd))}}function ml(e,n,t){var o=new ls;return n=n==null?0:+n,o.restart(r=>{o.stop(),e(r+n)},n,t),o}function pd(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var hl=3,eC=(function e(n){n=+n;function t(o){return Math.pow(o,n)}return t.exponent=e,t})(hl),tC=(function e(n){n=+n;function t(o){return 1-Math.pow(1-o,n)}return t.exponent=e,t})(hl),nC=(function e(n){n=+n;function t(o){return((o*=2)<=1?Math.pow(o,n):2-Math.pow(2-o,n))/2}return t.exponent=e,t})(hl),ty=Math.PI,oC=ty/2;function ds(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var fd=4/11,rC=6/11,iC=8/11,sC=3/4,aC=9/11,lC=10/11,cC=15/16,uC=21/22,dC=63/64,fC=1/fd/fd;var gl=1.70158,pC=(function e(n){n=+n;function t(o){return(o=+o)*o*(n*(o-1)+o)}return t.overshoot=e,t})(gl),mC=(function e(n){n=+n;function t(o){return--o*o*((o+1)*n+o)+1}return t.overshoot=e,t})(gl),hC=(function e(n){n=+n;function t(o){return((o*=2)<1?o*o*((n+1)*o-n):(o-=2)*o*((n+1)*o+n)+2)/2}return t.overshoot=e,t})(gl),So=2*Math.PI,wl=1,yl=.3,gC=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=So);function r(i){return n*ds(- --i)*Math.sin((o-i)/t)}return r.amplitude=function(i){return e(i,t*So)},r.period=function(i){return e(n,i)},r})(wl,yl),wC=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=So);function r(i){return 1-n*ds(i=+i)*Math.sin((i+o)/t)}return r.amplitude=function(i){return e(i,t*So)},r.period=function(i){return e(n,i)},r})(wl,yl),yC=(function e(n,t){var o=Math.asin(1/(n=Math.max(1,n)))*(t/=So);function r(i){return((i=i*2-1)<0?n*ds(-i)*Math.sin((o-i)/t):2-n*ds(i)*Math.sin((o+i)/t))/2}return r.amplitude=function(i){return e(i,t*So)},r.period=function(i){return e(n,i)},r})(wl,yl);var ny=On("start","end","cancel","interrupt"),oy=[],gd=0,md=1,bl=2,fs=3,hd=4,vl=5,ps=6;function ms(e,n,t,o,r,i){var s=e.__transition;if(!s)e.__transition={};else if(t in s)return;ry(e,t,{name:n,index:o,group:r,on:ny,tween:oy,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:gd})}function xl(e,n){var t=Pt(e,n);if(t.state>gd)throw new Error("too late; already scheduled");return t}function Wt(e,n){var t=Pt(e,n);if(t.state>fs)throw new Error("too late; already running");return t}function Pt(e,n){var t=e.__transition;if(!t||!(t=t[n]))throw new Error("transition not found");return t}function ry(e,n,t){var o=e.__transition,r;o[n]=t,t.timer=pl(i,0,t.time);function i(u){t.state=md,t.timer.restart(s,t.delay,t.time),t.delay<=u&&s(u-t.delay)}function s(u){var p,m,f,h;if(t.state!==md)return c();for(p in o)if(h=o[p],h.name===t.name){if(h.state===fs)return ml(s);h.state===hd?(h.state=ps,h.timer.stop(),h.on.call("interrupt",e,e.__data__,h.index,h.group),delete o[p]):+p<n&&(h.state=ps,h.timer.stop(),h.on.call("cancel",e,e.__data__,h.index,h.group),delete o[p])}if(ml(function(){t.state===fs&&(t.state=hd,t.timer.restart(a,t.delay,t.time),a(u))}),t.state=bl,t.on.call("start",e,e.__data__,t.index,t.group),t.state===bl){for(t.state=fs,r=new Array(f=t.tween.length),p=0,m=-1;p<f;++p)(h=t.tween[p].value.call(e,e.__data__,t.index,t.group))&&(r[++m]=h);r.length=m+1}}function a(u){for(var p=u<t.duration?t.ease.call(null,u/t.duration):(t.timer.restart(c),t.state=vl,1),m=-1,f=r.length;++m<f;)r[m].call(e,p);t.state===vl&&(t.on.call("end",e,e.__data__,t.index,t.group),c())}function c(){t.state=ps,t.timer.stop(),delete o[n];for(var u in o)return;delete e.__transition}}function Tr(e,n){var t=e.__transition,o,r,i=!0,s;if(t){n=n==null?null:n+"";for(s in t){if((o=t[s]).name!==n){i=!1;continue}r=o.state>bl&&o.state<vl,o.state=ps,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete t[s]}i&&delete e.__transition}}function iy(e){return this.each(function(){Tr(this,e)})}function sy(e,n){var t,o;return function(){var r=Wt(this,e),i=r.tween;if(i!==t){o=t=i;for(var s=0,a=o.length;s<a;++s)if(o[s].name===n){o=o.slice(),o.splice(s,1);break}}r.tween=o}}function ay(e,n,t){var o,r;if(typeof t!="function")throw new Error;return function(){var i=Wt(this,e),s=i.tween;if(s!==o){r=(o=s).slice();for(var a={name:n,value:t},c=0,u=r.length;c<u;++c)if(r[c].name===n){r[c]=a;break}c===u&&r.push(a)}i.tween=r}}function ly(e,n){var t=this._id;if(e+="",arguments.length<2){for(var o=Pt(this.node(),t).tween,r=0,i=o.length,s;r<i;++r)if((s=o[r]).name===e)return s.value;return null}return this.each((n==null?sy:ay)(t,e,n))}function kl(e,n,t){var o=e._id;return e.each(function(){var r=Wt(this,o);(r.value||(r.value={}))[n]=t.apply(this,arguments)}),function(r){return Pt(r,o).value[n]}}function wd(e,n){var t;return(typeof n=="number"?Ot:n instanceof nn?Nr:(t=nn(n))?(n=t,Nr):dl)(e,n)}function cy(e){return function(){this.removeAttribute(e)}}function uy(e){return function(){this.removeAttributeNS(e.space,e.local)}}function dy(e,n,t){var o,r=t+"",i;return function(){var s=this.getAttribute(e);return s===r?null:s===o?i:i=n(o=s,t)}}function fy(e,n,t){var o,r=t+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===r?null:s===o?i:i=n(o=s,t)}}function py(e,n,t){var o,r,i;return function(){var s,a=t(this),c;return a==null?void this.removeAttribute(e):(s=this.getAttribute(e),c=a+"",s===c?null:s===o&&c===r?i:(r=c,i=n(o=s,a)))}}function my(e,n,t){var o,r,i;return function(){var s,a=t(this),c;return a==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),c=a+"",s===c?null:s===o&&c===r?i:(r=c,i=n(o=s,a)))}}function hy(e,n){var t=yr(e),o=t==="transform"?id:wd;return this.attrTween(e,typeof n=="function"?(t.local?my:py)(t,o,kl(this,"attr."+e,n)):n==null?(t.local?uy:cy)(t):(t.local?fy:dy)(t,o,n))}function gy(e,n){return function(t){this.setAttribute(e,n.call(this,t))}}function wy(e,n){return function(t){this.setAttributeNS(e.space,e.local,n.call(this,t))}}function yy(e,n){var t,o;function r(){var i=n.apply(this,arguments);return i!==o&&(t=(o=i)&&wy(e,i)),t}return r._value=n,r}function by(e,n){var t,o;function r(){var i=n.apply(this,arguments);return i!==o&&(t=(o=i)&&gy(e,i)),t}return r._value=n,r}function vy(e,n){var t="attr."+e;if(arguments.length<2)return(t=this.tween(t))&&t._value;if(n==null)return this.tween(t,null);if(typeof n!="function")throw new Error;var o=yr(e);return this.tween(t,(o.local?yy:by)(o,n))}function xy(e,n){return function(){xl(this,e).delay=+n.apply(this,arguments)}}function ky(e,n){return n=+n,function(){xl(this,e).delay=n}}function Sy(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?xy:ky)(n,e)):Pt(this.node(),n).delay}function Ny(e,n){return function(){Wt(this,e).duration=+n.apply(this,arguments)}}function _y(e,n){return n=+n,function(){Wt(this,e).duration=n}}function Ey(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?Ny:_y)(n,e)):Pt(this.node(),n).duration}function Cy(e,n){if(typeof n!="function")throw new Error;return function(){Wt(this,e).ease=n}}function My(e){var n=this._id;return arguments.length?this.each(Cy(n,e)):Pt(this.node(),n).ease}function Ty(e,n){return function(){var t=n.apply(this,arguments);if(typeof t!="function")throw new Error;Wt(this,e).ease=t}}function Ay(e){if(typeof e!="function")throw new Error;return this.each(Ty(this._id,e))}function Iy(e){typeof e!="function"&&(e=Ua(e));for(var n=this._groups,t=n.length,o=new Array(t),r=0;r<t;++r)for(var i=n[r],s=i.length,a=o[r]=[],c,u=0;u<s;++u)(c=i[u])&&e.call(c,c.__data__,u,i)&&a.push(c);return new rn(o,this._parents,this._name,this._id)}function Dy(e){if(e._id!==this._id)throw new Error;for(var n=this._groups,t=e._groups,o=n.length,r=t.length,i=Math.min(o,r),s=new Array(o),a=0;a<i;++a)for(var c=n[a],u=t[a],p=c.length,m=s[a]=new Array(p),f,h=0;h<p;++h)(f=c[h]||u[h])&&(m[h]=f);for(;a<o;++a)s[a]=n[a];return new rn(s,this._parents,this._name,this._id)}function Oy(e){return(e+"").trim().split(/^|\s+/).every(function(n){var t=n.indexOf(".");return t>=0&&(n=n.slice(0,t)),!n||n==="start"})}function Py(e,n,t){var o,r,i=Oy(n)?xl:Wt;return function(){var s=i(this,e),a=s.on;a!==o&&(r=(o=a).copy()).on(n,t),s.on=r}}function Ly(e,n){var t=this._id;return arguments.length<2?Pt(this.node(),t).on.on(e):this.each(Py(t,e,n))}function Ry(e){return function(){var n=this.parentNode;for(var t in this.__transition)if(+t!==e)return;n&&n.removeChild(this)}}function $y(){return this.on("end.remove",Ry(this._id))}function Hy(e){var n=this._name,t=this._id;typeof e!="function"&&(e=Wi(e));for(var o=this._groups,r=o.length,i=new Array(r),s=0;s<r;++s)for(var a=o[s],c=a.length,u=i[s]=new Array(c),p,m,f=0;f<c;++f)(p=a[f])&&(m=e.call(p,p.__data__,f,a))&&("__data__"in p&&(m.__data__=p.__data__),u[f]=m,ms(u[f],n,t,f,u,Pt(p,t)));return new rn(i,this._parents,n,t)}function Vy(e){var n=this._name,t=this._id;typeof e!="function"&&(e=qa(e));for(var o=this._groups,r=o.length,i=[],s=[],a=0;a<r;++a)for(var c=o[a],u=c.length,p,m=0;m<u;++m)if(p=c[m]){for(var f=e.call(p,p.__data__,m,c),h,y=Pt(p,t),g=0,w=f.length;g<w;++g)(h=f[g])&&ms(h,n,t,g,f,y);i.push(f),s.push(p)}return new rn(i,s,n,t)}var zy=Ln.prototype.constructor;function By(){return new zy(this._groups,this._parents)}function jy(e,n){var t,o,r;return function(){var i=Pn(this,e),s=(this.style.removeProperty(e),Pn(this,e));return i===s?null:i===t&&s===o?r:r=n(t=i,o=s)}}function yd(e){return function(){this.style.removeProperty(e)}}function Fy(e,n,t){var o,r=t+"",i;return function(){var s=Pn(this,e);return s===r?null:s===o?i:i=n(o=s,t)}}function Ky(e,n,t){var o,r,i;return function(){var s=Pn(this,e),a=t(this),c=a+"";return a==null&&(c=a=(this.style.removeProperty(e),Pn(this,e))),s===c?null:s===o&&c===r?i:(r=c,i=n(o=s,a))}}function qy(e,n){var t,o,r,i="style."+n,s="end."+i,a;return function(){var c=Wt(this,e),u=c.on,p=c.value[i]==null?a||(a=yd(n)):void 0;(u!==t||r!==p)&&(o=(t=u).copy()).on(s,r=p),c.on=o}}function Uy(e,n,t){var o=(e+="")=="transform"?rd:wd;return n==null?this.styleTween(e,jy(e,o)).on("end.style."+e,yd(e)):typeof n=="function"?this.styleTween(e,Ky(e,o,kl(this,"style."+e,n))).each(qy(this._id,e)):this.styleTween(e,Fy(e,o,n),t).on("end.style."+e,null)}function Yy(e,n,t){return function(o){this.style.setProperty(e,n.call(this,o),t)}}function Wy(e,n,t){var o,r;function i(){var s=n.apply(this,arguments);return s!==r&&(o=(r=s)&&Yy(e,s,t)),o}return i._value=n,i}function Xy(e,n,t){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(n==null)return this.tween(o,null);if(typeof n!="function")throw new Error;return this.tween(o,Wy(e,n,t??""))}function Jy(e){return function(){this.textContent=e}}function Gy(e){return function(){var n=e(this);this.textContent=n??""}}function Zy(e){return this.tween("text",typeof e=="function"?Gy(kl(this,"text",e)):Jy(e==null?"":e+""))}function Qy(e){return function(n){this.textContent=e.call(this,n)}}function eb(e){var n,t;function o(){var r=e.apply(this,arguments);return r!==t&&(n=(t=r)&&Qy(r)),n}return o._value=e,o}function tb(e){var n="text";if(arguments.length<1)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;return this.tween(n,eb(e))}function nb(){for(var e=this._name,n=this._id,t=bd(),o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,c,u=0;u<a;++u)if(c=s[u]){var p=Pt(c,n);ms(c,e,t,u,s,{time:p.time+p.delay+p.duration,delay:0,duration:p.duration,ease:p.ease})}return new rn(o,this._parents,e,t)}function ob(){var e,n,t=this,o=t._id,r=t.size();return new Promise(function(i,s){var a={value:s},c={value:function(){--r===0&&i()}};t.each(function(){var u=Wt(this,o),p=u.on;p!==e&&(n=(e=p).copy(),n._.cancel.push(a),n._.interrupt.push(a),n._.end.push(c)),u.on=n}),r===0&&i()})}var rb=0;function rn(e,n,t,o){this._groups=e,this._parents=n,this._name=t,this._id=o}function ib(e){return Ln().transition(e)}function bd(){return++rb}var on=Ln.prototype;rn.prototype=ib.prototype={constructor:rn,select:Hy,selectAll:Vy,selectChild:on.selectChild,selectChildren:on.selectChildren,filter:Iy,merge:Dy,selection:By,transition:nb,call:on.call,nodes:on.nodes,node:on.node,size:on.size,empty:on.empty,each:on.each,on:Ly,attr:hy,attrTween:vy,style:Uy,styleTween:Xy,text:Zy,textTween:tb,remove:$y,tween:ly,delay:Sy,duration:Ey,ease:My,easeVarying:Ay,end:ob,[Symbol.iterator]:on[Symbol.iterator]};var sb={time:null,delay:0,duration:250,ease:pd};function ab(e,n){for(var t;!(t=e.__transition)||!(t=t[n]);)if(!(e=e.parentNode))throw new Error(`transition ${n} not found`);return t}function lb(e){var n,t;e instanceof rn?(n=e._id,e=e._name):(n=bd(),(t=sb).time=us(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,c,u=0;u<a;++u)(c=s[u])&&ms(c,e,n,u,s,t||ab(c,n));return new rn(o,this._parents,e,n)}Ln.prototype.interrupt=iy;Ln.prototype.transition=lb;var hs=e=>()=>e;function cb(e,{sourceEvent:n,target:t,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},target:{value:t,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function sn(e,n,t){this.k=e,this.x=n,this.y=t}sn.prototype={constructor:sn,scale:function(e){return e===1?this:new sn(this.k*e,this.x,this.y)},translate:function(e,n){return e===0&n===0?this:new sn(this.k,this.x+this.k*e,this.y+this.k*n)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Ir=new sn(1,0,0);Nl.prototype=sn.prototype;function Nl(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Ir;return e.__zoom}function Sl(e){e.stopImmediatePropagation()}function Ar(e){e.preventDefault(),e.stopImmediatePropagation()}function ub(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function db(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function vd(){return this.__zoom||Ir}function fb(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function pb(){return navigator.maxTouchPoints||"ontouchstart"in this}function mb(e,n,t){var o=e.invertX(n[0][0])-t[0][0],r=e.invertX(n[1][0])-t[1][0],i=e.invertY(n[0][1])-t[0][1],s=e.invertY(n[1][1])-t[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),s>i?(i+s)/2:Math.min(0,i)||Math.max(0,s))}function _l(){var e=ub,n=db,t=mb,o=fb,r=pb,i=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],a=250,c=xo,u=On("start","zoom","end"),p,m,f,h=500,y=150,g=0,w=10;function b(_){_.property("__zoom",vd).on("wheel.zoom",M,{passive:!1}).on("mousedown.zoom",O).on("dblclick.zoom",W).filter(r).on("touchstart.zoom",B).on("touchmove.zoom",Y).on("touchend.zoom touchcancel.zoom",U).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}b.transform=function(_,I,D,R){var j=_.selection?_.selection():_;j.property("__zoom",vd),_!==j?S(_,I,D,R):j.interrupt().each(function(){C(this,arguments).event(R).start().zoom(null,typeof I=="function"?I.apply(this,arguments):I).end()})},b.scaleBy=function(_,I,D,R){b.scaleTo(_,function(){var j=this.__zoom.k,F=typeof I=="function"?I.apply(this,arguments):I;return j*F},D,R)},b.scaleTo=function(_,I,D,R){b.transform(_,function(){var j=n.apply(this,arguments),F=this.__zoom,X=D==null?k(j):typeof D=="function"?D.apply(this,arguments):D,J=F.invert(X),Q=typeof I=="function"?I.apply(this,arguments):I;return t(v(N(F,Q),X,J),j,s)},D,R)},b.translateBy=function(_,I,D,R){b.transform(_,function(){return t(this.__zoom.translate(typeof I=="function"?I.apply(this,arguments):I,typeof D=="function"?D.apply(this,arguments):D),n.apply(this,arguments),s)},null,R)},b.translateTo=function(_,I,D,R,j){b.transform(_,function(){var F=n.apply(this,arguments),X=this.__zoom,J=R==null?k(F):typeof R=="function"?R.apply(this,arguments):R;return t(Ir.translate(J[0],J[1]).scale(X.k).translate(typeof I=="function"?-I.apply(this,arguments):-I,typeof D=="function"?-D.apply(this,arguments):-D),F,s)},R,j)};function N(_,I){return I=Math.max(i[0],Math.min(i[1],I)),I===_.k?_:new sn(I,_.x,_.y)}function v(_,I,D){var R=I[0]-D[0]*_.k,j=I[1]-D[1]*_.k;return R===_.x&&j===_.y?_:new sn(_.k,R,j)}function k(_){return[(+_[0][0]+ +_[1][0])/2,(+_[0][1]+ +_[1][1])/2]}function S(_,I,D,R){_.on("start.zoom",function(){C(this,arguments).event(R).start()}).on("interrupt.zoom end.zoom",function(){C(this,arguments).event(R).end()}).tween("zoom",function(){var j=this,F=arguments,X=C(j,F).event(R),J=n.apply(j,F),Q=D==null?k(J):typeof D=="function"?D.apply(j,F):D,de=Math.max(J[1][0]-J[0][0],J[1][1]-J[0][1]),oe=j.__zoom,ae=typeof I=="function"?I.apply(j,F):I,he=c(oe.invert(Q).concat(de/oe.k),ae.invert(Q).concat(de/ae.k));return function(ee){if(ee===1)ee=ae;else{var K=he(ee),te=de/K[2];ee=new sn(te,Q[0]-K[0]*te,Q[1]-K[1]*te)}X.zoom(null,ee)}})}function C(_,I,D){return!D&&_.__zooming||new T(_,I)}function T(_,I){this.that=_,this.args=I,this.active=0,this.sourceEvent=null,this.extent=n.apply(_,I),this.taps=0}T.prototype={event:function(_){return _&&(this.sourceEvent=_),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(_,I){return this.mouse&&_!=="mouse"&&(this.mouse[1]=I.invert(this.mouse[0])),this.touch0&&_!=="touch"&&(this.touch0[1]=I.invert(this.touch0[0])),this.touch1&&_!=="touch"&&(this.touch1[1]=I.invert(this.touch1[0])),this.that.__zoom=I,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(_){var I=Qe(this.that).datum();u.call(_,this.that,new cb(_,{sourceEvent:this.sourceEvent,target:b,transform:this.that.__zoom,dispatch:u}),I)}};function M(_,...I){if(!e.apply(this,arguments))return;var D=C(this,I).event(_),R=this.__zoom,j=Math.max(i[0],Math.min(i[1],R.k*Math.pow(2,o.apply(this,arguments)))),F=it(_);if(D.wheel)(D.mouse[0][0]!==F[0]||D.mouse[0][1]!==F[1])&&(D.mouse[1]=R.invert(D.mouse[0]=F)),clearTimeout(D.wheel);else{if(R.k===j)return;D.mouse=[F,R.invert(F)],Tr(this),D.start()}Ar(_),D.wheel=setTimeout(X,y),D.zoom("mouse",t(v(N(R,j),D.mouse[0],D.mouse[1]),D.extent,s));function X(){D.wheel=null,D.end()}}function O(_,...I){if(f||!e.apply(this,arguments))return;var D=_.currentTarget,R=C(this,I,!0).event(_),j=Qe(_.view).on("mousemove.zoom",Q,!0).on("mouseup.zoom",de,!0),F=it(_,D),X=_.clientX,J=_.clientY;Ja(_.view),Sl(_),R.mouse=[F,this.__zoom.invert(F)],Tr(this),R.start();function Q(oe){if(Ar(oe),!R.moved){var ae=oe.clientX-X,he=oe.clientY-J;R.moved=ae*ae+he*he>g}R.event(oe).zoom("mouse",t(v(R.that.__zoom,R.mouse[0]=it(oe,D),R.mouse[1]),R.extent,s))}function de(oe){j.on("mousemove.zoom mouseup.zoom",null),Ga(oe.view,R.moved),Ar(oe),R.event(oe).end()}}function W(_,...I){if(e.apply(this,arguments)){var D=this.__zoom,R=it(_.changedTouches?_.changedTouches[0]:_,this),j=D.invert(R),F=D.k*(_.shiftKey?.5:2),X=t(v(N(D,F),R,j),n.apply(this,I),s);Ar(_),a>0?Qe(this).transition().duration(a).call(S,X,R,_):Qe(this).call(b.transform,X,R,_)}}function B(_,...I){if(e.apply(this,arguments)){var D=_.touches,R=D.length,j=C(this,I,_.changedTouches.length===R).event(_),F,X,J,Q;for(Sl(_),X=0;X<R;++X)J=D[X],Q=it(J,this),Q=[Q,this.__zoom.invert(Q),J.identifier],j.touch0?!j.touch1&&j.touch0[2]!==Q[2]&&(j.touch1=Q,j.taps=0):(j.touch0=Q,F=!0,j.taps=1+!!p);p&&(p=clearTimeout(p)),F&&(j.taps<2&&(m=Q[0],p=setTimeout(function(){p=null},h)),Tr(this),j.start())}}function Y(_,...I){if(this.__zooming){var D=C(this,I).event(_),R=_.changedTouches,j=R.length,F,X,J,Q;for(Ar(_),F=0;F<j;++F)X=R[F],J=it(X,this),D.touch0&&D.touch0[2]===X.identifier?D.touch0[0]=J:D.touch1&&D.touch1[2]===X.identifier&&(D.touch1[0]=J);if(X=D.that.__zoom,D.touch1){var de=D.touch0[0],oe=D.touch0[1],ae=D.touch1[0],he=D.touch1[1],ee=(ee=ae[0]-de[0])*ee+(ee=ae[1]-de[1])*ee,K=(K=he[0]-oe[0])*K+(K=he[1]-oe[1])*K;X=N(X,Math.sqrt(ee/K)),J=[(de[0]+ae[0])/2,(de[1]+ae[1])/2],Q=[(oe[0]+he[0])/2,(oe[1]+he[1])/2]}else if(D.touch0)J=D.touch0[0],Q=D.touch0[1];else return;D.zoom("touch",t(v(X,J,Q),D.extent,s))}}function U(_,...I){if(this.__zooming){var D=C(this,I).event(_),R=_.changedTouches,j=R.length,F,X;for(Sl(_),f&&clearTimeout(f),f=setTimeout(function(){f=null},h),F=0;F<j;++F)X=R[F],D.touch0&&D.touch0[2]===X.identifier?delete D.touch0:D.touch1&&D.touch1[2]===X.identifier&&delete D.touch1;if(D.touch1&&!D.touch0&&(D.touch0=D.touch1,delete D.touch1),D.touch0)D.touch0[1]=this.__zoom.invert(D.touch0[0]);else if(D.end(),D.taps===2&&(X=it(X,this),Math.hypot(m[0]-X[0],m[1]-X[1])<w)){var J=Qe(this).on("dblclick.zoom");J&&J.apply(this,arguments)}}}return b.wheelDelta=function(_){return arguments.length?(o=typeof _=="function"?_:hs(+_),b):o},b.filter=function(_){return arguments.length?(e=typeof _=="function"?_:hs(!!_),b):e},b.touchable=function(_){return arguments.length?(r=typeof _=="function"?_:hs(!!_),b):r},b.extent=function(_){return arguments.length?(n=typeof _=="function"?_:hs([[+_[0][0],+_[0][1]],[+_[1][0],+_[1][1]]]),b):n},b.scaleExtent=function(_){return arguments.length?(i[0]=+_[0],i[1]=+_[1],b):[i[0],i[1]]},b.translateExtent=function(_){return arguments.length?(s[0][0]=+_[0][0],s[1][0]=+_[1][0],s[0][1]=+_[0][1],s[1][1]=+_[1][1],b):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},b.constrain=function(_){return arguments.length?(t=_,b):t},b.duration=function(_){return arguments.length?(a=+_,b):a},b.interpolate=function(_){return arguments.length?(c=_,b):c},b.on=function(){var _=u.on.apply(u,arguments);return _===u?b:_},b.clickDistance=function(_){return arguments.length?(g=(_=+_)*_,b):Math.sqrt(g)},b.tapDistance=function(_){return arguments.length?(w=+_,b):w},b}var ut={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:n,sourceHandle:t,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?t:o}", edge id: ${n}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},Co=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Al=["Enter"," ","Escape"],Il={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:n,y:t})=>`Moved selected node ${e}. New position, x: ${n}, y: ${t}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},vn;(function(e){e.Strict="strict",e.Loose="loose"})(vn||(vn={}));var an;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(an||(an={}));var Bn;(function(e){e.Partial="partial",e.Full="full"})(Bn||(Bn={}));var Dl={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Xt;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Xt||(Xt={}));var _o;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(_o||(_o={}));var re;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(re||(re={}));var xd={[re.Left]:re.Right,[re.Right]:re.Left,[re.Top]:re.Bottom,[re.Bottom]:re.Top},Ol=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,Pd=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),Pl=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var Or=(e,n=[0,0])=>{let{width:t,height:o}=wt(e),r=e.origin??n,i=t*r[0],s=o*r[1];return{x:e.position.x-i,y:e.position.y-s}},Ll=(e,n={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let t=!1,o=e.reduce((r,i)=>{let s=typeof i=="string",a=!n.nodeLookup&&!s?i:void 0;return n.nodeLookup&&(a=s?n.nodeLookup.get(i):Pl(i)?i:n.nodeLookup.get(i.id)),a?(t=!0,xs(r,ys(a,n.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return t?ks(o):{x:0,y:0,width:0,height:0}},Mo=(e,n={})=>{let t={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(n.filter===void 0||n.filter(r))&&(t=xs(t,ys(r)),o=!0)}),o?ks(t):{x:0,y:0,width:0,height:0}},bs=(e,n,[t,o,r]=[0,0,1],i=!1,s=!1)=>{let a=(n.x-t)/r,c=(n.y-o)/r,u=n.width/r,p=n.height/r,m=[];for(let f of e.values()){let{measured:h,selectable:y=!0,hidden:g=!1}=f;if(s&&!y||g)continue;let w=h.width??f.width??f.initialWidth??0,b=h.height??f.height??f.initialHeight??0,{x:N,y:v}=f.internals.positionAbsolute,k=Vd(a,c,u,p,N,v,w,b),S=w*b,C=i&&k>0;(!f.internals.handleBounds||C||k>=S||f.dragging)&&m.push(f)}return m},Ld=(e,n)=>{let t=new Set;return e.forEach(o=>{t.add(o.id)}),n.filter(o=>t.has(o.source)||t.has(o.target))};function hb(e,n){let t=new Map,o=n?.nodes?new Set(n.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(n?.includeHiddenNodes){let{width:s,height:a}=wt(r);i=s>0&&a>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&t.set(r.id,r)}),t}async function Rd({nodes:e,width:n,height:t,panZoom:o,minZoom:r,maxZoom:i},s){if(e.size===0)return!0;let a=hb(e,s),c=Mo(a),u=Lr(c,n,t,s?.minZoom??r,s?.maxZoom??i,s?.padding??.1);return await o.setViewport(u,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function Rl({nodeId:e,nextPosition:n,nodeLookup:t,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let s=t.get(e),a=s.parentId?t.get(s.parentId):void 0,{x:c,y:u}=a?a.internals.positionAbsolute:{x:0,y:0},p=s.origin??o,m=s.extent||r;if(s.extent==="parent"&&!s.expandParent)if(!a)i?.("005",ut.error005());else{let{width:h,height:y}=wt(a);h&&y&&(m=[[c,u],[c+h,u+y]])}else a&&Kn(s.extent)&&(m=[[s.extent[0][0]+c,s.extent[0][1]+u],[s.extent[1][0]+c,s.extent[1][1]+u]]);let f=Kn(m)?jn(n,m,s.measured):n;return(s.measured.width===void 0||s.measured.height===void 0)&&i?.("015",ut.error015()),{position:{x:f.x-c+(s.measured.width??0)*p[0],y:f.y-u+(s.measured.height??0)*p[1]},positionAbsolute:f}}async function $d({nodesToRemove:e=[],edgesToRemove:n=[],nodes:t,edges:o,onBeforeDelete:r}){let i=new Set(e.map(f=>f.id)),s=[];for(let f of t){if(f.deletable===!1)continue;let h=i.has(f.id),y=!h&&f.parentId&&s.find(g=>g.id===f.parentId);(h||y)&&s.push(f)}let a=new Set(n.map(f=>f.id)),c=o.filter(f=>f.deletable!==!1),p=Ld(s,c);for(let f of c)a.has(f.id)&&!p.find(y=>y.id===f.id)&&p.push(f);if(!r)return{edges:p,nodes:s};let m=await r({nodes:s,edges:p});return typeof m=="boolean"?m?{edges:p,nodes:s}:{edges:[],nodes:[]}:m}var Eo=(e,n=0,t=1)=>Math.min(Math.max(e,n),t),jn=(e={x:0,y:0},n,t)=>({x:Eo(e.x,n[0][0],n[1][0]-(t?.width??0)),y:Eo(e.y,n[0][1],n[1][1]-(t?.height??0))});function Hd(e,n,t){let{width:o,height:r}=wt(t),{x:i,y:s}=t.internals.positionAbsolute;return jn(e,[[i,s],[i+o,s+r]],n)}var kd=(e,n,t)=>e<n?Eo(Math.abs(e-n),1,n)/n:e>t?-Eo(Math.abs(e-t),1,n)/n:0,vs=(e,n,t=15,o=40)=>{let r=kd(e.x,o,n.width-o)*t,i=kd(e.y,o,n.height-o)*t;return[r,i]},xs=(e,n)=>({x:Math.min(e.x,n.x),y:Math.min(e.y,n.y),x2:Math.max(e.x2,n.x2),y2:Math.max(e.y2,n.y2)}),Tl=({x:e,y:n,width:t,height:o})=>({x:e,y:n,x2:e+t,y2:n+o}),ks=({x:e,y:n,x2:t,y2:o})=>({x:e,y:n,width:t-e,height:o-n}),To=(e,n=[0,0])=>{let{x:t,y:o}=Pl(e)?e.internals.positionAbsolute:Or(e,n);return{x:t,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},ys=(e,n=[0,0])=>{let{x:t,y:o}=Pl(e)?e.internals.positionAbsolute:Or(e,n);return{x:t,y:o,x2:t+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},$l=(e,n)=>ks(xs(Tl(e),Tl(n))),Vd=(e,n,t,o,r,i,s,a)=>{let c=Math.max(0,Math.min(e+t,r+s)-Math.max(e,r)),u=Math.max(0,Math.min(n+o,i+a)-Math.max(n,i));return Math.ceil(c*u)},Pr=(e,n)=>Vd(e.x,e.y,e.width,e.height,n.x,n.y,n.width,n.height),Hl=e=>ht(e.width)&&ht(e.height)&&ht(e.x)&&ht(e.y),ht=e=>!isNaN(e)&&isFinite(e),Vl=(e,n)=>(t,o)=>{},Ao=(e,n=[1,1])=>({x:n[0]*Math.round(e.x/n[0]),y:n[1]*Math.round(e.y/n[1])}),Io=({x:e,y:n},[t,o,r],i=!1,s=[1,1])=>{let a={x:(e-t)/r,y:(n-o)/r};return i?Ao(a,s):a},Fn=({x:e,y:n},[t,o,r])=>({x:e*r+t,y:n*r+o});function No(e,n){if(typeof e=="number")return Math.floor((n-n/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(t)}if(typeof e=="string"&&e.endsWith("%")){let t=parseFloat(e);if(!Number.isNaN(t))return Math.floor(n*t*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function gb(e,n,t){if(typeof e=="string"||typeof e=="number"){let o=No(e,t),r=No(e,n);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=No(e.top??e.y??0,t),r=No(e.bottom??e.y??0,t),i=No(e.left??e.x??0,n),s=No(e.right??e.x??0,n);return{top:o,right:s,bottom:r,left:i,x:i+s,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function wb(e,n,t,o,r,i){let{x:s,y:a}=Fn(e,[n,t,o]),{x:c,y:u}=Fn({x:e.x+e.width,y:e.y+e.height},[n,t,o]),p=r-c,m=i-u;return{left:Math.floor(s),top:Math.floor(a),right:Math.floor(p),bottom:Math.floor(m)}}var Lr=(e,n,t,o,r,i)=>{let s=gb(i,n,t),a=(n-s.x)/e.width,c=(t-s.y)/e.height,u=Math.min(a,c),p=Eo(u,o,r),m=e.x+e.width/2,f=e.y+e.height/2,h=n/2-m*p,y=t/2-f*p,g=wb(e,h,y,p,n,t),w={left:Math.min(g.left-s.left,0),top:Math.min(g.top-s.top,0),right:Math.min(g.right-s.right,0),bottom:Math.min(g.bottom-s.bottom,0)};return{x:h-w.left+w.right,y:y-w.top+w.bottom,zoom:p}},Do=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function Kn(e){return e!=null&&e!=="parent"}function wt(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function zl(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function Bl(e,n={width:0,height:0},t,o,r){let i={...e},s=o.get(t);if(s){let a=s.origin||r;i.x+=s.internals.positionAbsolute.x-(n.width??0)*a[0],i.y+=s.internals.positionAbsolute.y-(n.height??0)*a[1]}return i}function jl(e,n){if(e.size!==n.size)return!1;for(let t of e)if(!n.has(t))return!1;return!0}function zd(){let e,n;return{promise:new Promise((o,r)=>{e=o,n=r}),resolve:e,reject:n}}function Bd(e){return{...Il,...e||{}}}function Fl(e){return e===null?null:e?"valid":"invalid"}function Dr(e,{snapGrid:n=[0,0],snapToGrid:t=!1,transform:o,containerBounds:r}){let{x:i,y:s}=gt(e),a=Io({x:i-(r?.left??0),y:s-(r?.top??0)},o),{x:c,y:u}=t?Ao(a,n):a;return{xSnapped:c,ySnapped:u,...a}}var Ss=e=>({width:e.offsetWidth,height:e.offsetHeight}),Kl=e=>e?.getRootNode?.()||window?.document,yb=["INPUT","SELECT","TEXTAREA"];function ql(e){let n=e.composedPath?.()?.[0]||e.target;return n?.nodeType!==1?!1:yb.includes(n.nodeName)||n.hasAttribute("contenteditable")||!!n.closest(".nokey")}var Ul=e=>"clientX"in e,gt=(e,n)=>{let t=Ul(e),o=t?e.clientX:e.touches?.[0].clientX,r=t?e.clientY:e.touches?.[0].clientY;return{x:o-(n?.left??0),y:r-(n?.top??0)}},Sd=(e,n,t,o,r)=>{let i=n.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(s=>{let a=s.getBoundingClientRect();return{id:s.getAttribute("data-handleid"),type:e,nodeId:r,position:s.getAttribute("data-handlepos"),x:(a.left-t.left)/o,y:(a.top-t.top)/o,...Ss(s)}})};function Ns({sourceX:e,sourceY:n,targetX:t,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:s,targetControlY:a}){let c=e*.125+r*.375+s*.375+t*.125,u=n*.125+i*.375+a*.375+o*.125,p=Math.abs(c-e),m=Math.abs(u-n);return[c,u,p,m]}function gs(e,n){return e>=0?.5*e:n*25*Math.sqrt(-e)}function Nd({pos:e,x1:n,y1:t,x2:o,y2:r,c:i}){switch(e){case re.Left:return[n-gs(n-o,i),t];case re.Right:return[n+gs(o-n,i),t];case re.Top:return[n,t-gs(t-r,i)];case re.Bottom:return[n,t+gs(r-t,i)]}}function _s({sourceX:e,sourceY:n,sourcePosition:t=re.Bottom,targetX:o,targetY:r,targetPosition:i=re.Top,curvature:s=.25}){let[a,c]=Nd({pos:t,x1:e,y1:n,x2:o,y2:r,c:s}),[u,p]=Nd({pos:i,x1:o,y1:r,x2:e,y2:n,c:s}),[m,f,h,y]=Ns({sourceX:e,sourceY:n,targetX:o,targetY:r,sourceControlX:a,sourceControlY:c,targetControlX:u,targetControlY:p});return[`M${e},${n} C${a},${c} ${u},${p} ${o},${r}`,m,f,h,y]}function Yl({sourceX:e,sourceY:n,targetX:t,targetY:o}){let r=Math.abs(t-e)/2,i=t<e?t+r:t-r,s=Math.abs(o-n)/2,a=o<n?o+s:o-s;return[i,a,r,s]}function jd({sourceNode:e,targetNode:n,selected:t=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let s=r&&t?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,n.parentId||r&&n.selected?n.internals.z:0);return s+a}function Fd({sourceNode:e,targetNode:n,width:t,height:o,transform:r}){let i=xs(ys(e),ys(n));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let s={x:-r[0]/r[2],y:-r[1]/r[2],width:t/r[2],height:o/r[2]};return Pr(s,ks(i))>0}var bb=({source:e,sourceHandle:n,target:t,targetHandle:o})=>`xy-edge__${e}${n||""}-${t}${o||""}`,vb=(e,n)=>n.some(t=>t.source===e.source&&t.target===e.target&&(t.sourceHandle===e.sourceHandle||!t.sourceHandle&&!e.sourceHandle)&&(t.targetHandle===e.targetHandle||!t.targetHandle&&!e.targetHandle)),Kd=(e,n,t={})=>{if(!e.source||!e.target)return t.onError?.("006",ut.error006()),n;let o=t.getEdgeId||bb,r;return Ol(e)?r={...e}:r={...e,id:o(e)},vb(r,n)?n:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,n.concat(r))};function Es({sourceX:e,sourceY:n,targetX:t,targetY:o}){let[r,i,s,a]=Yl({sourceX:e,sourceY:n,targetX:t,targetY:o});return[`M ${e},${n}L ${t},${o}`,r,i,s,a]}var _d={[re.Left]:{x:-1,y:0},[re.Right]:{x:1,y:0},[re.Top]:{x:0,y:-1},[re.Bottom]:{x:0,y:1}},xb=({source:e,sourcePosition:n=re.Bottom,target:t})=>n===re.Left||n===re.Right?e.x<t.x?{x:1,y:0}:{x:-1,y:0}:e.y<t.y?{x:0,y:1}:{x:0,y:-1},Ed=(e,n)=>Math.sqrt(Math.pow(n.x-e.x,2)+Math.pow(n.y-e.y,2)),kb=(e,n,t)=>e.x===n.x&&n.x===t.x&&(n.y-e.y)*(t.y-n.y)>=0||e.y===n.y&&n.y===t.y&&(n.x-e.x)*(t.x-n.x)>=0;function Sb({source:e,sourcePosition:n=re.Bottom,target:t,targetPosition:o=re.Top,center:r,offset:i,stepPosition:s}){let a=_d[n],c=_d[o],u={x:e.x+a.x*i,y:e.y+a.y*i},p={x:t.x+c.x*i,y:t.y+c.y*i},m=xb({source:u,sourcePosition:n,target:p}),f=m.x!==0?"x":"y",h=m[f],y=[],g,w,b={x:0,y:0},N={x:0,y:0},[,,v,k]=Yl({sourceX:e.x,sourceY:e.y,targetX:t.x,targetY:t.y});if(a[f]*c[f]===-1){f==="x"?(g=r.x??u.x+(p.x-u.x)*s,w=r.y??(u.y+p.y)/2):(g=r.x??(u.x+p.x)/2,w=r.y??u.y+(p.y-u.y)*s);let M=[{x:g,y:u.y},{x:g,y:p.y}],O=[{x:u.x,y:w},{x:p.x,y:w}];a[f]===h?y=f==="x"?M:O:y=f==="x"?O:M}else{let M=[{x:u.x,y:p.y}],O=[{x:p.x,y:u.y}];if(f==="x"?y=a.x===h?O:M:y=a.y===h?M:O,n===o){let _=Math.abs(e[f]-t[f]);if(_<=i){let I=Math.min(i-1,i-_);a[f]===h?b[f]=(u[f]>e[f]?-1:1)*I:N[f]=(p[f]>t[f]?-1:1)*I}}if(n!==o){let _=f==="x"?"y":"x",I=a[f]===c[_],D=u[_]>p[_],R=u[_]<p[_];(a[f]===1&&(!I&&D||I&&R)||a[f]!==1&&(!I&&R||I&&D))&&(y=f==="x"?M:O)}let W={x:u.x+b.x,y:u.y+b.y},B={x:p.x+N.x,y:p.y+N.y},Y=Math.max(Math.abs(W.x-y[0].x),Math.abs(B.x-y[0].x)),U=Math.max(Math.abs(W.y-y[0].y),Math.abs(B.y-y[0].y));Y>=U?(g=(W.x+B.x)/2,w=y[0].y):(g=y[0].x,w=(W.y+B.y)/2)}let S={x:u.x+b.x,y:u.y+b.y},C={x:p.x+N.x,y:p.y+N.y},T=[];for(let M of[e,S,...y,C,t]){let[O,W]=T.slice(-2);W&&kb(O,W,M)&&T.pop(),T.push(M)}return[T,g,w,v,k]}function Nb(e,n,t,o){let r=Math.min(Ed(e,n)/2,Ed(n,t)/2,o),{x:i,y:s}=n;if(e.x===i&&i===t.x||e.y===s&&s===t.y)return`L${i} ${s}`;if(e.y===s){let u=e.x<t.x?-1:1,p=e.y<t.y?1:-1;return`L ${i+r*u},${s}Q ${i},${s} ${i},${s+r*p}`}let a=e.x<t.x?1:-1,c=e.y<t.y?-1:1;return`L ${i},${s+r*c}Q ${i},${s} ${i+r*a},${s}`}function Rr({sourceX:e,sourceY:n,sourcePosition:t=re.Bottom,targetX:o,targetY:r,targetPosition:i=re.Top,borderRadius:s=5,centerX:a,centerY:c,offset:u=20,stepPosition:p=.5}){let[m,f,h,y,g]=Sb({source:{x:e,y:n},sourcePosition:t,target:{x:o,y:r},targetPosition:i,center:{x:a,y:c},offset:u,stepPosition:p}),w=`M${m[0].x} ${m[0].y}`;for(let b=1;b<m.length-1;b++)w+=Nb(m[b-1],m[b],m[b+1],s);return w+=`L${m[m.length-1].x} ${m[m.length-1].y}`,[w,f,h,y,g]}function Cd(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function qd(e){let{sourceNode:n,targetNode:t}=e;if(!Cd(n)||!Cd(t))return null;let o=n.internals.handleBounds||Md(n.handles),r=t.internals.handleBounds||Md(t.handles),i=Td(o?.source??[],e.sourceHandle),s=Td(e.connectionMode===vn.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!s)return e.onError?.("008",ut.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=i?.position||re.Bottom,c=s?.position||re.Top,u=xn(n,i,a),p=xn(t,s,c);return{sourceX:u.x,sourceY:u.y,targetX:p.x,targetY:p.y,sourcePosition:a,targetPosition:c}}function Md(e){if(!e)return null;let n=[],t=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?n.push(o):o.type==="target"&&t.push(o);return{source:n,target:t}}function xn(e,n,t=re.Left,o=!1){let r=(n?.x??0)+e.internals.positionAbsolute.x,i=(n?.y??0)+e.internals.positionAbsolute.y,{width:s,height:a}=n??wt(e);if(o)return{x:r+s/2,y:i+a/2};switch(n?.position??t){case re.Top:return{x:r+s/2,y:i};case re.Right:return{x:r+s,y:i+a/2};case re.Bottom:return{x:r+s/2,y:i+a};case re.Left:return{x:r,y:i+a/2}}}function Td(e,n){return e&&(n?e.find(t=>t.id===n):e[0])||null}function Cs(e,n){return e?typeof e=="string"?e:`${n?`${n}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function Ud(e,{id:n,defaultColor:t,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((s,a)=>([a.markerStart||o,a.markerEnd||r].forEach(c=>{if(c&&typeof c=="object"){let u=Cs(c,n);i.has(u)||(s.push({id:u,color:c.color||t,...c}),i.add(u))}}),s),[]).sort((s,a)=>s.id.localeCompare(a.id))}var Yd=1e3,_b=10,Wl={nodeOrigin:[0,0],nodeExtent:Co,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},Eb={...Wl,checkEquality:!0};function Xl(e,n){let t={...e};for(let o in n)n[o]!==void 0&&(t[o]=n[o]);return t}function Wd(e,n,t){let o=Xl(Wl,t);for(let r of e.values())if(r.parentId)Gl(r,e,n,o);else{let i=Or(r,o.nodeOrigin),s=Kn(r.extent)?r.extent:o.nodeExtent,a=jn(i,s,wt(r));r.internals.positionAbsolute=a}}function Cb(e,n){if(!e.handles)return e.measured?n?.internals.handleBounds:void 0;let t=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?t.push(i):r.type==="target"&&o.push(i)}return{source:t,target:o}}function Jl(e){return e==="manual"}function Ms(e,n,t,o={}){let r=Xl(Eb,o),i={i:0},s=new Map(n),a=r?.elevateNodesOnSelect&&!Jl(r.zIndexMode)?Yd:0,c=e.length>0,u=!1;n.clear(),t.clear();for(let p of e){let m=s.get(p.id);if(r.checkEquality&&p===m?.internals.userNode)n.set(p.id,m);else{let f=Or(p,r.nodeOrigin),h=Kn(p.extent)?p.extent:r.nodeExtent,y=jn(f,h,wt(p));m={...r.defaults,...p,measured:{width:p.measured?.width,height:p.measured?.height},internals:{positionAbsolute:y,handleBounds:Cb(p,m),z:Xd(p,a,r.zIndexMode),userNode:p}},n.set(p.id,m)}(m.measured===void 0||m.measured.width===void 0||m.measured.height===void 0)&&!m.hidden&&(c=!1),p.parentId&&Gl(m,n,t,o,i),u||(u=p.selected??!1)}return{nodesInitialized:c,hasSelectedNodes:u}}function Mb(e,n){if(!e.parentId)return;let t=n.get(e.parentId);t?t.set(e.id,e):n.set(e.parentId,new Map([[e.id,e]]))}function Gl(e,n,t,o,r){let{elevateNodesOnSelect:i,nodeOrigin:s,nodeExtent:a,zIndexMode:c}=Xl(Wl,o),u=e.parentId,p=n.get(u);if(!p){console.warn(`Parent node ${u} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}Mb(e,t),r&&!p.parentId&&p.internals.rootParentIndex===void 0&&c==="auto"&&(p.internals.rootParentIndex=++r.i,p.internals.z=p.internals.z+r.i*_b),r&&p.internals.rootParentIndex!==void 0&&(r.i=p.internals.rootParentIndex);let m=i&&!Jl(c)?Yd:0,{x:f,y:h,z:y}=Tb(e,p,s,a,m,c),{positionAbsolute:g}=e.internals,w=f!==g.x||h!==g.y;(w||y!==e.internals.z)&&n.set(e.id,{...e,internals:{...e.internals,positionAbsolute:w?{x:f,y:h}:g,z:y}})}function Xd(e,n,t){let o=ht(e.zIndex)?e.zIndex:0;return Jl(t)?o:o+(e.selected?n:0)}function Tb(e,n,t,o,r,i){let{x:s,y:a}=n.internals.positionAbsolute,c=wt(e),u=Or(e,t),p=Kn(e.extent)?jn(u,e.extent,c):u,m=jn({x:s+p.x,y:a+p.y},o,c);e.extent==="parent"&&(m=Hd(m,c,n));let f=Xd(e,r,i),h=n.internals.z??0;return{x:m.x,y:m.y,z:h>=f?h+1:f}}function Ts(e,n,t,o=[0,0]){let r=[],i=new Map;for(let s of e){let a=n.get(s.parentId);if(!a)continue;let c=i.get(s.parentId)?.expandedRect??To(a),u=$l(c,s.rect);i.set(s.parentId,{expandedRect:u,parent:a})}return i.size>0&&i.forEach(({expandedRect:s,parent:a},c)=>{let u=a.internals.positionAbsolute,p=wt(a),m=a.origin??o,f=s.x<u.x?Math.round(Math.abs(u.x-s.x)):0,h=s.y<u.y?Math.round(Math.abs(u.y-s.y)):0,y=Math.max(p.width,Math.round(s.width)),g=Math.max(p.height,Math.round(s.height)),w=(y-p.width)*m[0],b=(g-p.height)*m[1];(f>0||h>0||w||b)&&(r.push({id:c,type:"position",position:{x:a.position.x-f+w,y:a.position.y-h+b}}),t.get(c)?.forEach(N=>{e.some(v=>v.id===N.id)||r.push({id:N.id,type:"position",position:{x:N.position.x+f,y:N.position.y+h}})})),(p.width<s.width||p.height<s.height||f||h)&&r.push({id:c,type:"dimensions",setAttributes:!0,dimensions:{width:y+(f?m[0]*f-w:0),height:g+(h?m[1]*h-b:0)}})}),r}function Jd(e,n,t,o,r,i,s){let a=o?.querySelector(".xyflow__viewport"),c=!1;if(!a)return{changes:[],updatedInternals:c};let u=[],p=window.getComputedStyle(a),{m22:m}=new window.DOMMatrixReadOnly(p.transform),f=[];for(let h of e.values()){let y=n.get(h.id);if(!y)continue;if(y.hidden){n.set(y.id,{...y,internals:{...y.internals,handleBounds:void 0}}),c=!0;continue}let g=Ss(h.nodeElement),w=y.measured.width!==g.width||y.measured.height!==g.height;if(!!(g.width&&g.height&&(w||!y.internals.handleBounds||h.force))){let N=h.nodeElement.getBoundingClientRect(),v=Kn(y.extent)?y.extent:i,{positionAbsolute:k}=y.internals;if(y.parentId&&y.extent==="parent"){let C=n.get(y.parentId);C&&(k=Hd(k,g,C))}else v&&(k=jn(k,v,g));let S={...y,measured:g,internals:{...y.internals,positionAbsolute:k,handleBounds:{source:Sd("source",h.nodeElement,N,m,y.id),target:Sd("target",h.nodeElement,N,m,y.id)}}};n.set(y.id,S),y.parentId&&Gl(S,n,t,{nodeOrigin:r,zIndexMode:s}),c=!0,w&&(u.push({id:y.id,type:"dimensions",dimensions:g}),y.expandParent&&y.parentId&&f.push({id:y.id,parentId:y.parentId,rect:To(S,r)}))}}if(f.length>0){let h=Ts(f,n,t,r);u.push(...h)}return{changes:u,updatedInternals:c}}async function Gd({delta:e,panZoom:n,transform:t,translateExtent:o,width:r,height:i}){if(!n||!e.x&&!e.y)return!1;let s=await n.setViewportConstrained({x:t[0]+e.x,y:t[1]+e.y,zoom:t[2]},[[0,0],[r,i]],o);return!!s&&(s.x!==t[0]||s.y!==t[1]||s.k!==t[2])}function Ad(e,n,t,o,r,i){let s=r,a=o.get(s)||new Map;o.set(s,a.set(t,n)),s=`${r}-${e}`;let c=o.get(s)||new Map;if(o.set(s,c.set(t,n)),i){s=`${r}-${e}-${i}`;let u=o.get(s)||new Map;o.set(s,u.set(t,n))}}function Zl(e,n,t){e.clear(),n.clear();for(let o of t){let{source:r,target:i,sourceHandle:s=null,targetHandle:a=null}=o,c={edgeId:o.id,source:r,target:i,sourceHandle:s,targetHandle:a},u=`${r}-${s}--${i}-${a}`,p=`${i}-${a}--${r}-${s}`;Ad("source",c,p,e,r,s),Ad("target",c,u,e,i,a),n.set(o.id,o)}}function Zd(e,n){if(!e.parentId)return!1;let t=n.get(e.parentId);return t?t.selected?!0:Zd(t,n):!1}function Id(e,n,t){let o=e;do{if(o?.matches?.(n))return!0;if(o===t)return!1;o=o?.parentElement}while(o);return!1}function Ab(e,n,t,o,r){let i=new Map;for(let[s,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!Zd(a,e))&&(a.draggable||n&&typeof a.draggable>"u")){let u=e.get(s);u&&i.set(s,{id:s,position:u.position||{x:0,y:0},distance:{x:t.x-u.internals.positionAbsolute.x,y:t.y-u.internals.positionAbsolute.y},extent:u.extent,parentId:u.parentId,origin:u.origin,expandParent:u.expandParent,internals:{positionAbsolute:u.internals.positionAbsolute||{x:0,y:0}},measured:{width:u.measured.width??0,height:u.measured.height??0}})}return i}function El({nodeId:e,dragItems:n,nodeLookup:t,dragging:o=!0}){let r=[];for(let[s,a]of n){let c=t.get(s)?.internals.userNode;c&&r.push({...c,position:a.position,dragging:o})}if(!e)return[r[0],r];let i=t.get(e)?.internals.userNode;return[i?{...i,position:n.get(e)?.position||i.position,dragging:o}:r[0],r]}function Ib({dragItems:e,snapGrid:n,x:t,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:t-r.distance.x,y:o-r.distance.y},s=Ao(i,n);return{x:s.x-i.x,y:s.y-i.y}}function Qd({onNodeMouseDown:e,getStoreItems:n,onDragStart:t,onDrag:o,onDragStop:r}){let i={x:null,y:null},s=0,a=new Map,c=!1,u={x:0,y:0},p=null,m=!1,f=null,h=!1,y=!1,g=null;function w({noDragClassName:N,handleSelector:v,domNode:k,isSelectable:S,nodeId:C,nodeClickDistance:T=0}){f=Qe(k);function M({x:Y,y:U}){let{nodeLookup:_,nodeExtent:I,snapGrid:D,snapToGrid:R,nodeOrigin:j,onNodeDrag:F,onSelectionDrag:X,onError:J,updateNodePositions:Q}=n();i={x:Y,y:U};let de=!1,oe=a.size>1,ae=oe&&I?Tl(Mo(a)):null,he=oe&&R?Ib({dragItems:a,snapGrid:D,x:Y,y:U}):null;for(let[ee,K]of a){if(!_.has(ee))continue;let te={x:Y-K.distance.x,y:U-K.distance.y};R&&(te=he?{x:Math.round(te.x+he.x),y:Math.round(te.y+he.y)}:Ao(te,D));let fe=null;if(oe&&I&&!K.extent&&ae){let{positionAbsolute:le}=K.internals,me=le.x-ae.x+I[0][0],ge=le.x+K.measured.width-ae.x2+I[1][0],Se=le.y-ae.y+I[0][1],Ve=le.y+K.measured.height-ae.y2+I[1][1];fe=[[me,Se],[ge,Ve]]}let{position:ce,positionAbsolute:ie}=Rl({nodeId:ee,nextPosition:te,nodeLookup:_,nodeExtent:fe||I,nodeOrigin:j,onError:J});de=de||K.position.x!==ce.x||K.position.y!==ce.y,K.position=ce,K.internals.positionAbsolute=ie}if(y=y||de,!!de&&(Q(a,!0),g&&(o||F||!C&&X))){let[ee,K]=El({nodeId:C,dragItems:a,nodeLookup:_});o?.(g,a,ee,K),F?.(g,ee,K),C||X?.(g,K)}}async function O(){if(!p)return;let{transform:Y,panBy:U,autoPanSpeed:_,autoPanOnNodeDrag:I}=n();if(!I){c=!1,cancelAnimationFrame(s);return}let[D,R]=vs(u,p,_);(D!==0||R!==0)&&(i.x=(i.x??0)-D/Y[2],i.y=(i.y??0)-R/Y[2],await U({x:D,y:R})&&M(i)),s=requestAnimationFrame(O)}function W(Y){let{nodeLookup:U,multiSelectionActive:_,nodesDraggable:I,transform:D,snapGrid:R,snapToGrid:j,selectNodesOnDrag:F,onNodeDragStart:X,onSelectionDragStart:J,unselectNodesAndEdges:Q}=n();m=!0;let de=!!C&&!_&&!U.get(C)?.selected;(!F||!S)&&!_&&C&&(U.get(C)?.selected||Q()),S&&F&&C&&e?.(C);let oe=Dr(Y.sourceEvent,{transform:D,snapGrid:R,snapToGrid:j,containerBounds:p});if(i=oe,a=Ab(U,I,oe,C,de),a.size>0&&(t||X||!C&&J)){let[ae,he]=El({nodeId:C,dragItems:a,nodeLookup:U});t?.(Y.sourceEvent,a,ae,he),X?.(Y.sourceEvent,ae,he),C||J?.(Y.sourceEvent,he)}}let B=Za().clickDistance(T).on("start",Y=>{let{domNode:U,nodeDragThreshold:_,transform:I,snapGrid:D,snapToGrid:R}=n();p=U?.getBoundingClientRect()||null,h=!1,y=!1,g=Y.sourceEvent,_===0&&W(Y),i=Dr(Y.sourceEvent,{transform:I,snapGrid:D,snapToGrid:R,containerBounds:p}),u=gt(Y.sourceEvent,p)}).on("drag",Y=>{let{autoPanOnNodeDrag:U,transform:_,snapGrid:I,snapToGrid:D,nodeDragThreshold:R,nodeLookup:j}=n(),F=Dr(Y.sourceEvent,{transform:_,snapGrid:I,snapToGrid:D,containerBounds:p});if(g=Y.sourceEvent,(Y.sourceEvent.type==="touchmove"&&Y.sourceEvent.touches.length>1||C&&!j.has(C))&&(h=!0),!h){if(!c&&U&&m&&(c=!0,O()),!m){let X=gt(Y.sourceEvent,p),J=X.x-u.x,Q=X.y-u.y;Math.sqrt(J*J+Q*Q)>R&&W(Y)}(i.x!==F.xSnapped||i.y!==F.ySnapped)&&a&&m&&(u=gt(Y.sourceEvent,p),M(F))}}).on("end",Y=>{if(!m||h){h&&a.size>0&&n().updateNodePositions(a,!1);return}if(c=!1,m=!1,cancelAnimationFrame(s),a.size>0){let{nodeLookup:U,updateNodePositions:_,onNodeDragStop:I,onSelectionDragStop:D}=n();if(y&&(_(a,!1),y=!1),r||I||!C&&D){let[R,j]=El({nodeId:C,dragItems:a,nodeLookup:U,dragging:!1});r?.(Y.sourceEvent,a,R,j),I?.(Y.sourceEvent,R,j),C||D?.(Y.sourceEvent,j)}}}).filter(Y=>{let U=Y.target;return!Y.button&&(!N||!Id(U,`.${N}`,k))&&(!v||Id(U,v,k))});f.call(B)}function b(){f?.on(".drag",null)}return{update:w,destroy:b}}function Db(e,n,t){let o=[],r={x:e.x-t,y:e.y-t,width:t*2,height:t*2};for(let i of n.values())Pr(r,To(i))>0&&o.push(i);return o}var Ob=250;function Pb(e,n,t,o){let r=[],i=1/0,s=Db(e,t,n+Ob);for(let a of s){let c=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let u of c){if(o.nodeId===u.nodeId&&o.type===u.type&&o.id===u.id)continue;let{x:p,y:m}=xn(a,u,u.position,!0),f=Math.sqrt(Math.pow(p-e.x,2)+Math.pow(m-e.y,2));f>n||(f<i?(r=[{...u,x:p,y:m}],i=f):f===i&&r.push({...u,x:p,y:m}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(c=>c.type===a)??r[0]}return r[0]}function ef(e,n,t,o,r,i=!1){let s=o.get(e);if(!s)return null;let a=r==="strict"?s.internals.handleBounds?.[n]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],c=(t?a?.find(u=>u.id===t):a?.[0])??null;return c&&i?{...c,...xn(s,c,c.position,!0)}:c}function tf(e,n){return e||(n?.classList.contains("target")?"target":n?.classList.contains("source")?"source":null)}function Lb(e,n){let t=null;return n?t=!0:e&&!n&&(t=!1),t}var nf=()=>!0;function Rb(e,{connectionMode:n,connectionRadius:t,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:s,domNode:a,nodeLookup:c,lib:u,autoPanOnConnect:p,flowId:m,panBy:f,cancelConnection:h,onConnectStart:y,onConnect:g,onConnectEnd:w,isValidConnection:b=nf,onReconnectEnd:N,updateConnection:v,getTransform:k,getFromHandle:S,autoPanSpeed:C,dragThreshold:T=1,handleDomNode:M}){let O=Kl(e.target),W=0,B,{x:Y,y:U}=gt(e),_=tf(i,M),I=a?.getBoundingClientRect(),D=!1;if(!I||!_)return;let R=ef(r,_,o,c,n);if(!R)return;let j=gt(e,I),F=!1,X=null,J=!1,Q=null;function de(){if(!p||!I)return;let[ce,ie]=vs(j,I,C);f({x:ce,y:ie}),W=requestAnimationFrame(de)}let oe={...R,nodeId:r,type:_,position:R.position},ae=c.get(r),ee={inProgress:!0,isValid:null,from:xn(ae,oe,re.Left,!0),fromHandle:oe,fromPosition:oe.position,fromNode:ae,to:j,toHandle:null,toPosition:xd[oe.position],toNode:null,pointer:j};function K(){D=!0,v(ee),y?.(e,{nodeId:r,handleId:o,handleType:_})}T===0&&K();function te(ce){if(!D){let{x:Ve,y:yt}=gt(ce),Ye=Ve-Y,We=yt-U;if(!(Ye*Ye+We*We>T*T))return;K()}if(!S()||!oe){fe(ce);return}let ie=k();j=gt(ce,I),B=Pb(Io(j,ie,!1,[1,1]),t,c,oe),F||(de(),F=!0);let le=of(ce,{handle:B,connectionMode:n,fromNodeId:r,fromHandleId:o,fromType:s?"target":"source",isValidConnection:b,doc:O,lib:u,flowId:m,nodeLookup:c});Q=le.handleDomNode,X=le.connection,J=Lb(!!B,le.isValid);let me=c.get(r),ge=me?xn(me,oe,re.Left,!0):ee.from,Se={...ee,from:ge,isValid:J,to:le.toHandle&&J?Fn({x:le.toHandle.x,y:le.toHandle.y},ie):j,toHandle:le.toHandle,toPosition:J&&le.toHandle?le.toHandle.position:xd[oe.position],toNode:le.toHandle?c.get(le.toHandle.nodeId):null,pointer:j};v(Se),ee=Se}function fe(ce){if(!("touches"in ce&&ce.touches.length>0)){if(D){(B||Q)&&X&&J&&g?.(X);let{inProgress:ie,...le}=ee,me={...le,toPosition:ee.toHandle?ee.toPosition:null};w?.(ce,me),i&&N?.(ce,me)}h(),cancelAnimationFrame(W),F=!1,J=!1,X=null,Q=null,O.removeEventListener("mousemove",te),O.removeEventListener("mouseup",fe),O.removeEventListener("touchmove",te),O.removeEventListener("touchend",fe)}}O.addEventListener("mousemove",te),O.addEventListener("mouseup",fe),O.addEventListener("touchmove",te),O.addEventListener("touchend",fe)}function of(e,{handle:n,connectionMode:t,fromNodeId:o,fromHandleId:r,fromType:i,doc:s,lib:a,flowId:c,isValidConnection:u=nf,nodeLookup:p}){let m=i==="target",f=n?s.querySelector(`.${a}-flow__handle[data-id="${c}-${n?.nodeId}-${n?.id}-${n?.type}"]`):null,{x:h,y}=gt(e),g=s.elementFromPoint(h,y),w=g?.classList.contains(`${a}-flow__handle`)?g:f,b={handleDomNode:w,isValid:!1,connection:null,toHandle:null};if(w){let N=tf(void 0,w),v=w.getAttribute("data-nodeid"),k=w.getAttribute("data-handleid"),S=w.classList.contains("connectable"),C=w.classList.contains("connectableend");if(!v||!N)return b;let T={source:m?v:o,sourceHandle:m?k:r,target:m?o:v,targetHandle:m?r:k};b.connection=T;let O=S&&C&&(t===vn.Strict?m&&N==="source"||!m&&N==="target":v!==o||k!==r);b.isValid=O&&u(T),b.toHandle=ef(v,N,k,p,t,!0)}return b}var As={onPointerDown:Rb,isValid:of};function rf({domNode:e,panZoom:n,getTransform:t,getViewScale:o}){let r=Qe(e);function i({translateExtent:a,width:c,height:u,zoomStep:p=1,pannable:m=!0,zoomable:f=!0,inversePan:h=!1}){let y=v=>{if(v.sourceEvent.type!=="wheel"||!n)return;let k=t(),S=v.sourceEvent.ctrlKey&&Do()?10:1,C=-v.sourceEvent.deltaY*(v.sourceEvent.deltaMode===1?.05:v.sourceEvent.deltaMode?1:.002)*p,T=k[2]*Math.pow(2,C*S);n.scaleTo(T)},g=[0,0],w=v=>{(v.sourceEvent.type==="mousedown"||v.sourceEvent.type==="touchstart")&&(g=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY])},b=v=>{let k=t();if(v.sourceEvent.type!=="mousemove"&&v.sourceEvent.type!=="touchmove"||!n)return;let S=[v.sourceEvent.clientX??v.sourceEvent.touches[0].clientX,v.sourceEvent.clientY??v.sourceEvent.touches[0].clientY],C=[S[0]-g[0],S[1]-g[1]];g=S;let T=o()*Math.max(k[2],Math.log(k[2]))*(h?-1:1),M={x:k[0]-C[0]*T,y:k[1]-C[1]*T},O=[[0,0],[c,u]];n.setViewportConstrained({x:M.x,y:M.y,zoom:k[2]},O,a)},N=_l().on("start",w).on("zoom",m?b:null).on("zoom.wheel",f?y:null);r.call(N,{})}function s(){r.on("zoom",null)}return{update:i,destroy:s,pointer:it}}var Is=e=>({x:e.x,y:e.y,zoom:e.k}),Cl=({x:e,y:n,zoom:t})=>Ir.translate(e,n).scale(t),bn=(e,n)=>e.target.closest(`.${n}`),sf=(e,n)=>n===2&&Array.isArray(e)&&e.includes(2),$b=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,Ml=(e,n=0,t=$b,o=()=>{})=>{let r=typeof n=="number"&&n>0;return r||o(),r?e.transition().duration(n).ease(t).on("end",o):e},af=e=>{let n=e.ctrlKey&&Do()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*n};function Hb({zoomPanValues:e,noWheelClassName:n,d3Selection:t,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:s,onPanZoomStart:a,onPanZoom:c,onPanZoomEnd:u}){return p=>{if(bn(p,n))return p.ctrlKey&&p.preventDefault(),!1;p.preventDefault(),p.stopImmediatePropagation();let m=t.property("__zoom").k||1;if(p.ctrlKey&&s){let w=it(p),b=af(p),N=m*Math.pow(2,b);o.scaleTo(t,N,w,p);return}let f=p.deltaMode===1?20:1,h=r===an.Vertical?0:p.deltaX*f,y=r===an.Horizontal?0:p.deltaY*f;!Do()&&p.shiftKey&&r!==an.Vertical&&(h=p.deltaY*f,y=0),o.translateBy(t,-(h/m)*i,-(y/m)*i,{internal:!0});let g=Is(t.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?c?.(p,g):(e.isPanScrolling=!0,a?.(p,g)),e.panScrollTimeout=setTimeout(()=>{u?.(p,g),e.isPanScrolling=!1},150)}}function Vb({noWheelClassName:e,preventScrolling:n,d3ZoomHandler:t}){return function(o,r){let i=o.type==="wheel",s=!n&&i&&!o.ctrlKey,a=bn(o,e);if(o.ctrlKey&&i&&a&&o.preventDefault(),s||a)return null;o.preventDefault(),t.call(this,o,r)}}function zb({zoomPanValues:e,onDraggingChange:n,onPanZoomStart:t}){return o=>{if(o.sourceEvent?.internal)return;let r=Is(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&n(!0),t&&t?.(o.sourceEvent,r)}}function Bb({zoomPanValues:e,panOnDrag:n,onPaneContextMenu:t,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(t&&sf(n,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,Is(i.transform))}}function jb({zoomPanValues:e,panOnDrag:n,panOnScroll:t,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&sf(n,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&i(s.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=Is(s.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(s.sourceEvent,a)},t?150:0)}}}function Fb({panActivationKeyPressed:e,zoomActivationKeyPressed:n,zoomOnScroll:t,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:s,userSelectionActive:a,noWheelClassName:c,noPanClassName:u,lib:p,connectionInProgress:m}){return f=>{let h=n||t,y=o&&f.ctrlKey,g=f.type==="wheel";if(f.button===1&&f.type==="mousedown"&&(bn(f,`${p}-flow__node`)||bn(f,`${p}-flow__edge`)||bn(f,`${p}-flow__selection`)||bn(f,`${p}-flow__nodesselection`)))return!0;if(!r&&!h&&!i&&!s&&!o||a||m&&!g||bn(f,c)&&g||bn(f,u)&&(!g||i&&g&&!n)||!o&&f.ctrlKey&&g)return!1;if(!o&&f.type==="touchstart"&&f.touches?.length>1)return f.preventDefault(),!1;if(!h&&!i&&!y&&g||!r&&(f.type==="mousedown"||f.type==="touchstart")||Array.isArray(r)&&!r.includes(f.button)&&f.type==="mousedown")return!1;let w=Array.isArray(r)&&r.includes(f.button)||!f.button||f.button<=1;return(!f.ctrlKey||g||e)&&w}}function lf({domNode:e,minZoom:n,maxZoom:t,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:s,onPanZoomEnd:a,onDraggingChange:c}){let u={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},p=e.getBoundingClientRect(),m=[[0,0],[p.width,p.height]],f=typeof ResizeObserver<"u"?new ResizeObserver(U=>{let _=U[0];_?.contentRect&&(m=[[0,0],[_.contentRect.width,_.contentRect.height]])}):null;f?.observe(e);let h=_l().extent(()=>m).scaleExtent([n,t]).translateExtent(o),y=Qe(e).call(h);k({x:r.x,y:r.y,zoom:Eo(r.zoom,n,t)},[[0,0],[p.width,p.height]],o);let g=y.on("wheel.zoom"),w=y.on("dblclick.zoom");h.wheelDelta(af);async function b(U,_){return y?new Promise(I=>{h?.interpolate(_?.interpolate==="linear"?vo:xo).transform(Ml(y,_?.duration,_?.ease,()=>I(!0)),U)}):!1}function N({noWheelClassName:U,noPanClassName:_,onPaneContextMenu:I,userSelectionActive:D,panOnScroll:R,panOnDrag:j,panOnScrollMode:F,panOnScrollSpeed:X,preventScrolling:J,zoomOnPinch:Q,zoomOnScroll:de,zoomOnDoubleClick:oe,panActivationKeyPressed:ae=!1,zoomActivationKeyPressed:he,lib:ee,onTransformChange:K,connectionInProgress:te,paneClickDistance:fe,selectionOnDrag:ce}){D&&!u.isZoomingOrPanning&&h.on("zoom",null);let ie=R&&!he&&!D;h.clickDistance(ce?1/0:!ht(fe)||fe<0?0:fe);let le=ie?Hb({zoomPanValues:u,noWheelClassName:U,d3Selection:y,d3Zoom:h,panOnScrollMode:F,panOnScrollSpeed:X,zoomOnPinch:Q,onPanZoomStart:s,onPanZoom:i,onPanZoomEnd:a}):Vb({noWheelClassName:U,preventScrolling:J,d3ZoomHandler:g});y.on("wheel.zoom",le,{passive:!1});let me=zb({zoomPanValues:u,onDraggingChange:c,onPanZoomStart:s});h.on("start",me);let ge=Bb({zoomPanValues:u,panOnDrag:j,onPaneContextMenu:!!I,onPanZoom:i,onTransformChange:K});h.on("zoom",ge);let Se=jb({zoomPanValues:u,panOnDrag:j,panOnScroll:R,onPaneContextMenu:I,onPanZoomEnd:a,onDraggingChange:c});h.on("end",Se);let Ve=Fb({panActivationKeyPressed:ae,zoomActivationKeyPressed:he,panOnDrag:j,zoomOnScroll:de,panOnScroll:R,zoomOnDoubleClick:oe,zoomOnPinch:Q,userSelectionActive:D,noPanClassName:_,noWheelClassName:U,lib:ee,connectionInProgress:te});h.filter(Ve),oe?y.on("dblclick.zoom",w):y.on("dblclick.zoom",null)}function v(){h.on("zoom",null),f?.disconnect()}async function k(U,_,I){let D=Cl(U),R=h?.constrain()(D,_,I);return R&&await b(R),R}async function S(U,_){let I=Cl(U);return await b(I,_),I}function C(U){if(y){let _=Cl(U),I=y.property("__zoom");(I.k!==U.zoom||I.x!==U.x||I.y!==U.y)&&h?.transform(y,_,null,{sync:!0})}}function T(){let U=y?Nl(y.node()):{x:0,y:0,k:1};return{x:U.x,y:U.y,zoom:U.k}}async function M(U,_){return y?new Promise(I=>{h?.interpolate(_?.interpolate==="linear"?vo:xo).scaleTo(Ml(y,_?.duration,_?.ease,()=>I(!0)),U)}):!1}async function O(U,_){return y?new Promise(I=>{h?.interpolate(_?.interpolate==="linear"?vo:xo).scaleBy(Ml(y,_?.duration,_?.ease,()=>I(!0)),U)}):!1}function W(U){h?.scaleExtent(U)}function B(U){h?.translateExtent(U)}function Y(U){let _=!ht(U)||U<0?0:U;h?.clickDistance(_)}return{update:N,destroy:v,setViewport:S,setViewportConstrained:k,getViewport:T,scaleTo:M,scaleBy:O,setScaleExtent:W,setTranslateExtent:B,syncViewport:C,setClickDistance:Y}}var kn;(function(e){e.Line="line",e.Handle="handle"})(kn||(kn={}));function Kb({width:e,prevWidth:n,height:t,prevHeight:o,affectsX:r,affectsY:i}){let s=e-n,a=t-o,c=[s>0?1:s<0?-1:0,a>0?1:a<0?-1:0];return s&&r&&(c[0]=c[0]*-1),a&&i&&(c[1]=c[1]*-1),c}function Dd(e){let n=e.includes("right")||e.includes("left"),t=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:n,isVertical:t,affectsX:o,affectsY:r}}function wn(e,n){return Math.max(0,n-e)}function yn(e,n){return Math.max(0,e-n)}function ws(e,n,t){return Math.max(0,n-e,e-t)}function Od(e,n){return e?!n:n}function qb(e,n,t,o,r,i,s,a){let{affectsX:c,affectsY:u}=n,{isHorizontal:p,isVertical:m}=n,f=p&&m,{xSnapped:h,ySnapped:y}=t,{minWidth:g,maxWidth:w,minHeight:b,maxHeight:N}=o,{x:v,y:k,width:S,height:C,aspectRatio:T}=e,M=Math.floor(p?h-e.pointerX:0),O=Math.floor(m?y-e.pointerY:0),W=S+(c?-M:M),B=C+(u?-O:O),Y=-i[0]*S,U=-i[1]*C,_=ws(W,g,w),I=ws(B,b,N);if(s){let j=0,F=0;c&&M<0?j=wn(v+M+Y,s[0][0]):!c&&M>0&&(j=yn(v+W+Y,s[1][0])),u&&O<0?F=wn(k+O+U,s[0][1]):!u&&O>0&&(F=yn(k+B+U,s[1][1])),_=Math.max(_,j),I=Math.max(I,F)}if(a){let j=0,F=0;c&&M>0?j=yn(v+M,a[0][0]):!c&&M<0&&(j=wn(v+W,a[1][0])),u&&O>0?F=yn(k+O,a[0][1]):!u&&O<0&&(F=wn(k+B,a[1][1])),_=Math.max(_,j),I=Math.max(I,F)}if(r){if(p){let j=ws(W/T,b,N)*T;if(_=Math.max(_,j),s){let F=0;!c&&!u||c&&!u&&f?F=yn(k+U+W/T,s[1][1])*T:F=wn(k+U+(c?M:-M)/T,s[0][1])*T,_=Math.max(_,F)}if(a){let F=0;!c&&!u||c&&!u&&f?F=wn(k+W/T,a[1][1])*T:F=yn(k+(c?M:-M)/T,a[0][1])*T,_=Math.max(_,F)}}if(m){let j=ws(B*T,g,w)/T;if(I=Math.max(I,j),s){let F=0;!c&&!u||u&&!c&&f?F=yn(v+B*T+Y,s[1][0])/T:F=wn(v+(u?O:-O)*T+Y,s[0][0])/T,I=Math.max(I,F)}if(a){let F=0;!c&&!u||u&&!c&&f?F=wn(v+B*T,a[1][0])/T:F=yn(v+(u?O:-O)*T,a[0][0])/T,I=Math.max(I,F)}}}O=O+(O<0?I:-I),M=M+(M<0?_:-_),r&&(f?W>B*T?O=(Od(c,u)?-M:M)/T:M=(Od(c,u)?-O:O)*T:p?(O=M/T,u=c):(M=O*T,c=u));let D=c?v+M:v,R=u?k+O:k;return{width:S+(c?-M:M),height:C+(u?-O:O),x:i[0]*M*(c?-1:1)+D,y:i[1]*O*(u?-1:1)+R}}var cf={width:0,height:0,x:0,y:0},Ub={...cf,pointerX:0,pointerY:0,aspectRatio:1};function Yb(e,n,t){let o=n.position.x+e.position.x,r=n.position.y+e.position.y,i=e.measured.width??0,s=e.measured.height??0,a=t[0]*i,c=t[1]*s;return[[o-a,r-c],[o+i-a,r+s-c]]}function uf({domNode:e,nodeId:n,getStoreItems:t,onChange:o,onEnd:r}){let i=Qe(e),s={controlDirection:Dd("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:u,boundaries:p,keepAspectRatio:m,resizeDirection:f,onResizeStart:h,onResize:y,onResizeEnd:g,shouldResize:w}){let b={...cf},N={...Ub};s={boundaries:p,resizeDirection:f,keepAspectRatio:m,controlDirection:Dd(u)};let v,k=null,S=[],C,T,M,O=Za().on("start",W=>{let{nodeLookup:B,transform:Y,snapGrid:U,snapToGrid:_,nodeOrigin:I,paneDomNode:D}=t();if(v=B.get(n),!v)return;k=D?.getBoundingClientRect()??null;let{xSnapped:R,ySnapped:j}=Dr(W.sourceEvent,{transform:Y,snapGrid:U,snapToGrid:_,containerBounds:k});b={width:v.measured.width??0,height:v.measured.height??0,x:v.position.x??0,y:v.position.y??0},N={...b,pointerX:R,pointerY:j,aspectRatio:b.width/b.height},C=void 0,T=Kn(v.extent)?v.extent:void 0,v.parentId&&(v.extent==="parent"||v.expandParent)&&(C=B.get(v.parentId)),C&&v.extent==="parent"&&(T=[[0,0],[C.measured.width,C.measured.height]]),S=[],M=void 0;for(let[F,X]of B)if(X.parentId===n&&(S.push({id:F,position:{...X.position},extent:X.extent}),X.extent==="parent"||X.expandParent)){let J=Yb(X,v,X.origin??I);M?M=[[Math.min(J[0][0],M[0][0]),Math.min(J[0][1],M[0][1])],[Math.max(J[1][0],M[1][0]),Math.max(J[1][1],M[1][1])]]:M=J}h?.(W,{...b})}).on("drag",W=>{let{transform:B,snapGrid:Y,snapToGrid:U,nodeOrigin:_}=t(),I=Dr(W.sourceEvent,{transform:B,snapGrid:Y,snapToGrid:U,containerBounds:k}),D=[];if(!v)return;let{x:R,y:j,width:F,height:X}=b,J={},Q=v.origin??_,{width:de,height:oe,x:ae,y:he}=qb(N,s.controlDirection,I,s.boundaries,s.keepAspectRatio,Q,T,M),ee=de!==F,K=oe!==X,te=ae!==R&&ee,fe=he!==j&&K;if(!te&&!fe&&!ee&&!K)return;let ce={prevValues:{...b},startX:N.x,startY:N.y,childNodes:S.map(ge=>({...ge,position:{...ge.position}}))};if((te||fe||Q[0]===1||Q[1]===1)&&(J.x=te?ae:b.x,J.y=fe?he:b.y,b.x=J.x,b.y=J.y,S.length>0)){let ge=ae-R,Se=he-j;for(let Ve of S)Ve.position={x:Ve.position.x-ge+Q[0]*(de-F),y:Ve.position.y-Se+Q[1]*(oe-X)},D.push(Ve)}if((ee||K)&&(J.width=ee&&(!s.resizeDirection||s.resizeDirection==="horizontal")?de:b.width,J.height=K&&(!s.resizeDirection||s.resizeDirection==="vertical")?oe:b.height,b.width=J.width,b.height=J.height),C&&v.expandParent){let ge=Q[0]*(J.width??0);J.x&&J.x<ge&&(b.x=ge,N.x=N.x-(J.x-ge));let Se=Q[1]*(J.height??0);J.y&&J.y<Se&&(b.y=Se,N.y=N.y-(J.y-Se))}let ie=Kb({width:b.width,prevWidth:F,height:b.height,prevHeight:X,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),le={...b,direction:ie};if(w?.(W,le)===!1){b=ce.prevValues,N.x=ce.startX,N.y=ce.startY,S.forEach((ge,Se)=>{ge.position=ce.childNodes[Se].position});return}y?.(W,le),o(J,D)}).on("end",W=>{g?.(W,{...b}),r?.({...b})});i.call(O)}function c(){i.on(".drag",null)}return{update:a,destroy:c}}var Sf=da(require("react"),1),Nf=da(yf(),1);var vf={},bf=e=>{let n,t=new Set,o=(p,m)=>{let f=typeof p=="function"?p(n):p;if(!Object.is(f,n)){let h=n;n=m??(typeof f!="object"||f===null)?f:Object.assign({},n,f),t.forEach(y=>y(n,h))}},r=()=>n,c={setState:o,getState:r,getInitialState:()=>u,subscribe:p=>(t.add(p),()=>t.delete(p)),destroy:()=>{(vf.env?vf.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),t.clear()}},u=n=e(o,r,c);return c},xf=e=>e?bf(e):bf;var{useDebugValue:d0}=Sf.default,{useSyncExternalStoreWithSelector:f0}=Nf.default,p0=e=>e;function ec(e,n=p0,t){let o=f0(e.subscribe,e.getState,e.getServerState||e.getInitialState,n,t);return d0(o),o}var kf=(e,n)=>{let t=xf(e),o=(r,i=n)=>ec(t,r,i);return Object.assign(o,t),o},_f=(e,n)=>e?kf(e,n):kf;function Oe(e,n){if(Object.is(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;if(e instanceof Map&&n instanceof Map){if(e.size!==n.size)return!1;for(let[o,r]of e)if(!Object.is(r,n.get(o)))return!1;return!0}if(e instanceof Set&&n instanceof Set){if(e.size!==n.size)return!1;for(let o of e)if(!n.has(o))return!1;return!0}let t=Object.keys(e);if(t.length!==Object.keys(n).length)return!1;for(let o of t)if(!Object.prototype.hasOwnProperty.call(n,o)||!Object.is(e[o],n[o]))return!1;return!0}var m0=require("react-dom"),Rs=(0,V.createContext)(null),h0=Rs.Provider,Zf=ut.error001("react");function _e(e,n){let t=(0,V.useContext)(Rs);if(t===null)throw new Error(Zf);return ec(t,e,n)}function Ae(){let e=(0,V.useContext)(Rs);if(e===null)throw new Error(Zf);return(0,V.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Ef={display:"none"},g0={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},Qf="react-flow__node-desc",ep="react-flow__edge-desc",w0="react-flow__aria-live",y0=e=>e.ariaLiveMessage,b0=e=>e.ariaLabelConfig;function v0({rfId:e}){let n=_e(y0);return(0,z.jsx)("div",{id:`${w0}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:g0,children:n})}function x0({rfId:e,disableKeyboardA11y:n}){let t=_e(b0);return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("div",{id:`${Qf}-${e}`,style:Ef,children:n?t["node.a11yDescription.default"]:t["node.a11yDescription.keyboardDisabled"]}),(0,z.jsx)("div",{id:`${ep}-${e}`,style:Ef,children:t["edge.a11yDescription.default"]}),!n&&(0,z.jsx)(v0,{rfId:e})]})}var $s=(0,V.forwardRef)(({position:e="top-left",children:n,className:t,style:o,...r},i)=>{let s=`${e}`.split("-");return(0,z.jsx)("div",{className:Re(["react-flow__panel",t,...s]),style:o,ref:i,...r,children:n})});$s.displayName="Panel";var Cf="https://reactflow.dev?utm_source=attribution";function k0({proOptions:e,position:n="bottom-right"}){return(0,V.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,z.jsx)($s,{position:n,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Cf}`,children:(0,z.jsx)("a",{href:Cf,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var S0=e=>{let n=[],t=[];for(let[,o]of e.nodeLookup)o.selected&&n.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&t.push(o);return{selectedNodes:n,selectedEdges:t}},Os=e=>e.id;function N0(e,n){return Oe(e.selectedNodes.map(Os),n.selectedNodes.map(Os))&&Oe(e.selectedEdges.map(Os),n.selectedEdges.map(Os))}function _0({onSelectionChange:e}){let n=Ae(),{selectedNodes:t,selectedEdges:o}=_e(S0,N0);return(0,V.useEffect)(()=>{let r={nodes:t,edges:o};e?.(r),n.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[t,o,e]),null}var E0=e=>!!e.onSelectionChangeHandlers;function C0({onSelectionChange:e}){let n=_e(E0);return e||n?(0,z.jsx)(_0,{onSelectionChange:e}):null}var tp=[0,0],M0={x:0,y:0,zoom:1},T0=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Mf=[...T0,"rfId"],A0=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Tf={translateExtent:Co,nodeOrigin:tp,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function I0(e){let{setNodes:n,setEdges:t,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:s,reset:a,setDefaultNodesAndEdges:c}=_e(A0,Oe),u=Ae();(0,V.useEffect)(()=>(c(e.defaultNodes,e.defaultEdges),()=>{p.current=Tf,a()}),[]);let p=(0,V.useRef)(Tf);return(0,V.useEffect)(()=>{for(let m of Mf){let f=e[m],h=p.current[m];f!==h&&(typeof e[m]>"u"||(m==="nodes"?n(f):m==="edges"?t(f):m==="minZoom"?o(f):m==="maxZoom"?r(f):m==="translateExtent"?i(f):m==="nodeExtent"?s(f):m==="ariaLabelConfig"?u.setState({ariaLabelConfig:Bd(f)}):m==="fitView"?u.setState({fitViewQueued:f}):m==="fitViewOptions"?u.setState({fitViewOptions:f}):u.setState({[m]:f})))}p.current=e},Mf.map(m=>e[m])),null}function Af(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function D0(e){let[n,t]=(0,V.useState)(e==="system"?null:e);return(0,V.useEffect)(()=>{if(e!=="system"){t(e);return}let o=Af(),r=()=>t(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),n!==null?n:Af()?.matches?"dark":"light"}var If=typeof document<"u"?document:null;function $r(e=null,n={target:If,actInsideInputWithModifier:!0}){let[t,o]=(0,V.useState)(!1),r=(0,V.useRef)(!1),i=(0,V.useRef)(new Set([])),[s,a]=(0,V.useMemo)(()=>{if(e!==null){let u=(Array.isArray(e)?e:[e]).filter(m=>typeof m=="string").map(m=>m.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),p=u.reduce((m,f)=>m.concat(...f),[]);return[u,p]}return[[],[]]},[e]);return(0,V.useEffect)(()=>{let c=n?.target??If,u=n?.actInsideInputWithModifier??!0;if(e!==null){let p=h=>{if(r.current=h.ctrlKey||h.metaKey||h.shiftKey||h.altKey,(!r.current||r.current&&!u)&&ql(h))return!1;let g=Of(h.code,a);if(i.current.add(h[g]),Df(s,i.current,!1)){let w=h.composedPath?.()?.[0]||h.target,b=w?.nodeName==="BUTTON"||w?.nodeName==="A";n.preventDefault!==!1&&(r.current||!b)&&h.preventDefault(),o(!0)}},m=h=>{let y=Of(h.code,a);Df(s,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(h[y]),h.key==="Meta"&&i.current.clear(),r.current=!1},f=()=>{i.current.clear(),o(!1)};return c?.addEventListener("keydown",p),c?.addEventListener("keyup",m),window.addEventListener("blur",f),window.addEventListener("contextmenu",f),()=>{c?.removeEventListener("keydown",p),c?.removeEventListener("keyup",m),window.removeEventListener("blur",f),window.removeEventListener("contextmenu",f)}}},[e,o]),t}function Df(e,n,t){return e.filter(o=>t||o.length===n.size).some(o=>o.every(r=>n.has(r)))}function Of(e,n){return n.includes(e)?"code":"key"}var O0=()=>{let e=Ae();return(0,V.useMemo)(()=>({zoomIn:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1.2,n):!1},zoomOut:async n=>{let{panZoom:t}=e.getState();return t?t.scaleBy(1/1.2,n):!1},zoomTo:async(n,t)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(n,t):!1},getZoom:()=>e.getState().transform[2],setViewport:async(n,t)=>{let{transform:[o,r,i],panZoom:s}=e.getState();return s?(await s.setViewport({x:n.x??o,y:n.y??r,zoom:n.zoom??i},t),!0):!1},getViewport:()=>{let[n,t,o]=e.getState().transform;return{x:n,y:t,zoom:o}},setCenter:async(n,t,o)=>e.getState().setCenter(n,t,o),fitBounds:async(n,t)=>{let{width:o,height:r,minZoom:i,maxZoom:s,panZoom:a}=e.getState(),c=Lr(n,o,r,i,s,t?.padding??.1);return a?(await a.setViewport(c,{duration:t?.duration,ease:t?.ease,interpolate:t?.interpolate}),!0):!1},screenToFlowPosition:(n,t={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:s}=e.getState();if(!s)return n;let{x:a,y:c}=s.getBoundingClientRect(),u={x:n.x-a,y:n.y-c},p=t.snapGrid??r,m=t.snapToGrid??i;return Io(u,o,m,p)},flowToScreenPosition:n=>{let{transform:t,domNode:o}=e.getState();if(!o)return n;let{x:r,y:i}=o.getBoundingClientRect(),s=Fn(n,t);return{x:s.x+r,y:s.y+i}}}),[])};function np(e,n){let t=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let s=o.get(i.id);s?s.push(i):o.set(i.id,[i])}for(let i of n){let s=o.get(i.id);if(!s){t.push(i);continue}if(s[0].type==="remove")continue;if(s[0].type==="replace"){t.push({...s[0].item});continue}let a={...i};for(let c of s)P0(c,a);t.push(a)}return r.length&&r.forEach(i=>{i.index!==void 0?t.splice(i.index,0,{...i.item}):t.push({...i.item})}),t}function P0(e,n){switch(e.type){case"select":{n.selected=e.selected;break}case"position":{typeof e.position<"u"&&(n.position=e.position),typeof e.dragging<"u"&&(n.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(n.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(n.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(n.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(n.resizing=e.resizing);break}}}function op(e,n){return np(e,n)}function rp(e,n){return np(e,n)}function qn(e,n){return{id:e,type:"select",selected:n}}function Po(e,n=new Set){let t=[];for(let[o,r]of e){let i=n.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&t.push(qn(r.id,i))}return t}function Pf({items:e=[],lookup:n}){let t=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let s=n.get(i.id),a=s?.internals?.userNode??s;a!==void 0&&a!==i&&t.push({id:i.id,item:i,type:"replace"}),a===void 0&&t.push({item:i,type:"add",index:r})}for(let[r]of n)o.get(r)===void 0&&t.push({id:r,type:"remove"});return t}function Lf(e){return{id:e.id,type:"remove"}}var L0=Vl("React Flow","https://reactflow.dev/");function rc(e,n,t={}){return Kd(e,n,{...t,onError:t.onError??L0})}var Rf=e=>Pd(e),R0=e=>Ol(e);function ip(e){return(0,V.forwardRef)(e)}var sp=typeof window<"u"?V.useLayoutEffect:V.useEffect;function $f(e){let[n,t]=(0,V.useState)(BigInt(0)),[o]=(0,V.useState)(()=>$0(()=>t(r=>r+BigInt(1))));return sp(()=>{let r=o.get();r.length&&(e(r),o.reset())},[n]),o}function $0(e){let n=[];return{get:()=>n,reset:()=>{n=[]},push:t=>{n.push(t),e()}}}var ap=(0,V.createContext)(null);function H0({children:e}){let n=Ae(),t=(0,V.useCallback)(a=>{let{nodes:c=[],setNodes:u,hasDefaultNodes:p,onNodesChange:m,nodeLookup:f,fitViewQueued:h,onNodesChangeMiddlewareMap:y}=n.getState(),g=c;for(let b of a)g=typeof b=="function"?b(g):b;let w=Pf({items:g,lookup:f});for(let b of y.values())w=b(w);p&&u(g),w.length>0?m?.(w):h&&window.requestAnimationFrame(()=>{let{fitViewQueued:b,nodes:N,setNodes:v}=n.getState();b&&v(N)})},[]),o=$f(t),r=(0,V.useCallback)(a=>{let{edges:c=[],setEdges:u,hasDefaultEdges:p,onEdgesChange:m,edgeLookup:f}=n.getState(),h=c;for(let y of a)h=typeof y=="function"?y(h):y;p?u(h):m&&m(Pf({items:h,lookup:f}))},[]),i=$f(r),s=(0,V.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,z.jsx)(ap.Provider,{value:s,children:e})}function V0(){let e=(0,V.useContext)(ap);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var z0=e=>!!e.panZoom;function Hr(){let e=O0(),n=Ae(),t=V0(),o=_e(z0),r=(0,V.useMemo)(()=>{let i=m=>n.getState().nodeLookup.get(m),s=m=>{t.nodeQueue.push(m)},a=m=>{t.edgeQueue.push(m)},c=m=>{let{nodeLookup:f,nodeOrigin:h}=n.getState(),y=Rf(m)?m:f.get(m.id),g=y.parentId?Bl(y.position,y.measured,y.parentId,f,h):y.position,w={...y,position:g,width:y.measured?.width??y.width,height:y.measured?.height??y.height};return To(w,y.parentId?void 0:h)},u=(m,f,h={replace:!1})=>{s(y=>y.map(g=>{if(g.id===m){let w=typeof f=="function"?f(g):f;return h.replace&&Rf(w)?w:{...g,...w}}return g}))},p=(m,f,h={replace:!1})=>{a(y=>y.map(g=>{if(g.id===m){let w=typeof f=="function"?f(g):f;return h.replace&&R0(w)?w:{...g,...w}}return g}))};return{getNodes:()=>n.getState().nodes.map(m=>({...m})),getNode:m=>i(m)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:m=[]}=n.getState();return m.map(f=>({...f}))},getEdge:m=>n.getState().edgeLookup.get(m),setNodes:s,setEdges:a,addNodes:m=>{let f=Array.isArray(m)?m:[m];t.nodeQueue.push(h=>[...h,...f])},addEdges:m=>{let f=Array.isArray(m)?m:[m];t.edgeQueue.push(h=>[...h,...f])},toObject:()=>{let{nodes:m=[],edges:f=[],transform:h}=n.getState(),[y,g,w]=h;return{nodes:m.map(b=>({...b})),edges:f.map(b=>({...b})),viewport:{x:y,y:g,zoom:w}}},deleteElements:async({nodes:m=[],edges:f=[]})=>{let{nodes:h,edges:y,onNodesDelete:g,onEdgesDelete:w,triggerNodeChanges:b,triggerEdgeChanges:N,onDelete:v,onBeforeDelete:k}=n.getState(),{nodes:S,edges:C}=await $d({nodesToRemove:m,edgesToRemove:f,nodes:h,edges:y,onBeforeDelete:k}),T=C.length>0,M=S.length>0;if(T){let O=C.map(Lf);w?.(C),N(O)}if(M){let O=S.map(Lf);g?.(S),b(O)}return(M||T)&&v?.({nodes:S,edges:C}),{deletedNodes:S,deletedEdges:C}},getIntersectingNodes:(m,f=!0,h)=>{let y=Hl(m),g=y?m:c(m),w=h!==void 0;if(!g)return[];let{nodeOrigin:b}=n.getState();return(h||n.getState().nodes).filter(N=>{let v=n.getState().nodeLookup.get(N.id);if(v&&!y&&(N.id===m.id||!v.internals.positionAbsolute))return!1;let k=To(w?N:v,b),S=Pr(k,g);return f&&S>0||S>=k.width*k.height||S>=g.width*g.height})},isNodeIntersecting:(m,f,h=!0)=>{let g=Hl(m)?m:c(m);if(!g)return!1;let w=Pr(g,f);return h&&w>0||w>=f.width*f.height||w>=g.width*g.height},updateNode:u,updateNodeData:(m,f,h={replace:!1})=>{u(m,y=>{let g=typeof f=="function"?f(y):f;return h.replace?{...y,data:g}:{...y,data:{...y.data,...g}}},h)},updateEdge:p,updateEdgeData:(m,f,h={replace:!1})=>{p(m,y=>{let g=typeof f=="function"?f(y):f;return h.replace?{...y,data:g}:{...y,data:{...y.data,...g}}},h)},getNodesBounds:m=>{let{nodeLookup:f,nodeOrigin:h}=n.getState();return Ll(m,{nodeLookup:f,nodeOrigin:h})},getHandleConnections:({type:m,id:f,nodeId:h})=>Array.from(n.getState().connectionLookup.get(`${h}-${m}${f?`-${f}`:""}`)?.values()??[]),getNodeConnections:({type:m,handleId:f,nodeId:h})=>Array.from(n.getState().connectionLookup.get(`${h}${m?f?`-${m}-${f}`:`-${m}`:""}`)?.values()??[]),fitView:async m=>{let f=n.getState().fitViewResolver??zd();return n.setState({fitViewQueued:!0,fitViewOptions:m,fitViewResolver:f}),t.nodeQueue.push(h=>[...h]),f.promise}}},[]);return(0,V.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var Hf=e=>e.selected,B0=typeof window<"u"?window:void 0;function j0({deleteKeyCode:e,multiSelectionKeyCode:n}){let t=Ae(),{deleteElements:o}=Hr(),r=$r(e,{actInsideInputWithModifier:!1}),i=$r(n,{target:B0});(0,V.useEffect)(()=>{if(r){let{edges:s,nodes:a}=t.getState();o({nodes:a.filter(Hf),edges:s.filter(Hf)}),t.setState({nodesSelectionActive:!1})}},[r]),(0,V.useEffect)(()=>{t.setState({multiSelectionActive:i})},[i])}function F0(e){let n=Ae();(0,V.useEffect)(()=>{let t=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=Ss(e.current);(o.height===0||o.width===0)&&n.getState().onError?.("004",ut.error004()),n.setState({width:o.width||500,height:o.height||500})};if(e.current){t(),window.addEventListener("resize",t);let o=new ResizeObserver(()=>t());return o.observe(e.current),()=>{window.removeEventListener("resize",t),o.disconnect()}}},[])}var Hs={position:"absolute",width:"100%",height:"100%",top:0,left:0},K0=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function q0({onPaneContextMenu:e,zoomOnScroll:n=!0,zoomOnPinch:t=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:s=an.Free,zoomOnDoubleClick:a=!0,panOnDrag:c=!0,defaultViewport:u,translateExtent:p,minZoom:m,maxZoom:f,zoomActivationKeyCode:h,preventScrolling:y=!0,children:g,noWheelClassName:w,noPanClassName:b,onViewportChange:N,isControlledViewport:v,paneClickDistance:k,selectionOnDrag:S}){let C=Ae(),T=(0,V.useRef)(null),{userSelectionActive:M,lib:O,connectionInProgress:W}=_e(K0,Oe),B=$r(h),Y=(0,V.useRef)();F0(T);let U=(0,V.useCallback)(_=>{N?.({x:_[0],y:_[1],zoom:_[2]}),v||C.setState({transform:_})},[N,v]);return(0,V.useEffect)(()=>{if(T.current){Y.current=lf({domNode:T.current,minZoom:m,maxZoom:f,translateExtent:p,viewport:u,onDraggingChange:R=>C.setState(j=>j.paneDragging===R?j:{paneDragging:R}),onPanZoomStart:(R,j)=>{let{onViewportChangeStart:F,onMoveStart:X}=C.getState();X?.(R,j),F?.(j)},onPanZoom:(R,j)=>{let{onViewportChange:F,onMove:X}=C.getState();X?.(R,j),F?.(j)},onPanZoomEnd:(R,j)=>{let{onViewportChangeEnd:F,onMoveEnd:X}=C.getState();X?.(R,j),F?.(j)}});let{x:_,y:I,zoom:D}=Y.current.getViewport();return C.setState({panZoom:Y.current,transform:[_,I,D],domNode:T.current.closest(".react-flow")}),()=>{Y.current?.destroy()}}},[]),(0,V.useEffect)(()=>{Y.current?.update({onPaneContextMenu:e,zoomOnScroll:n,zoomOnPinch:t,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:s,zoomOnDoubleClick:a,panOnDrag:c,zoomActivationKeyPressed:B,preventScrolling:y,noPanClassName:b,userSelectionActive:M,noWheelClassName:w,lib:O,onTransformChange:U,connectionInProgress:W,selectionOnDrag:S,paneClickDistance:k})},[e,n,t,o,r,i,s,a,c,B,y,b,M,w,O,U,W,S,k]),(0,z.jsx)("div",{className:"react-flow__renderer",ref:T,style:Hs,children:g})}var U0=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function Y0(){let{userSelectionActive:e,userSelectionRect:n}=_e(U0,Oe);return e&&n?(0,z.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:n.width,height:n.height,transform:`translate(${n.x}px, ${n.y}px)`}}):null}var tc=(e,n)=>t=>{t.target===n.current&&e?.(t)},W0=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function X0({isSelecting:e,selectionKeyPressed:n,selectionMode:t=Bn.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:s,onSelectionStart:a,onSelectionEnd:c,onPaneClick:u,onPaneContextMenu:p,onPaneScroll:m,onPaneMouseEnter:f,onPaneMouseMove:h,onPaneMouseLeave:y,children:g}){let w=(0,V.useRef)(0),b=Ae(),{userSelectionActive:N,elementsSelectable:v,dragging:k,panBy:S,autoPanSpeed:C}=_e(W0,Oe),T=v&&(e||N),M=(0,V.useRef)(null),O=(0,V.useRef)(),W=(0,V.useRef)(new Set),B=(0,V.useRef)(new Set),Y=(0,V.useRef)(!1),U=(0,V.useRef)(!1),_=(0,V.useRef)({x:0,y:0}),I=(0,V.useRef)(!1),D=K=>{if(U.current||Y.current||b.getState().connection.inProgress){U.current=!1,Y.current=!1;return}let{connectionClickStartHandle:te,connection:fe,onClickConnectEnd:ce,resetSelectedElements:ie}=b.getState();if(te){let le=structuredClone(fe);delete le.inProgress,le.toPosition=le.toHandle?le.toHandle.position:null,ce?.(K.nativeEvent,le),b.setState({connectionClickStartHandle:null})}u?.(K),ie(),b.setState({nodesSelectionActive:!1})},R=K=>{if(Array.isArray(o)&&o?.includes(2)){K.preventDefault();return}p?.(K)},j=m?K=>m(K):void 0,F=K=>{U.current&&(K.stopPropagation(),U.current=!1)},X=K=>{if(K.pointerType==="touch"&&o!==!1&&!n)return;let{domNode:te,transform:fe}=b.getState();if(O.current=te?.getBoundingClientRect(),!O.current)return;let ce=K.target===M.current;if(!ce&&!!K.target.closest(".nokey")||!e||!(s&&ce||n)||K.button!==0||!K.isPrimary)return;K.target?.setPointerCapture?.(K.pointerId),U.current=!1;let{x:me,y:ge}=gt(K.nativeEvent,O.current),Se=Io({x:me,y:ge},fe);b.setState({userSelectionRect:{width:0,height:0,startX:Se.x,startY:Se.y,x:me,y:ge}}),ce||(K.stopPropagation(),K.preventDefault())};function J(K,te){let{userSelectionRect:fe}=b.getState();if(!fe)return;let{transform:ce,nodeLookup:ie,edgeLookup:le,connectionLookup:me,triggerNodeChanges:ge,triggerEdgeChanges:Se,defaultEdgeOptions:Ve}=b.getState(),yt={x:fe.startX,y:fe.startY},{x:Ye,y:We}=Fn(yt,ce),ot={startX:yt.x,startY:yt.y,x:K<Ye?K:Ye,y:te<We?te:We,width:Math.abs(K-Ye),height:Math.abs(te-We)},Nn=W.current,Fe=B.current;W.current=new Set(bs(ie,ot,ce,t===Bn.Partial,!0).map(Xe=>Xe.id)),B.current=new Set;let bt=Ve?.selectable??!0;for(let Xe of W.current){let at=me.get(Xe);if(at)for(let{edgeId:ft}of at.values()){let Jt=le.get(ft);Jt&&(Jt.selectable??bt)&&B.current.add(ft)}}if(!jl(Nn,W.current)){let Xe=Po(ie,W.current);ge(Xe)}if(!jl(Fe,B.current)){let Xe=Po(le,B.current);Se(Xe)}b.setState({userSelectionRect:ot,userSelectionActive:!0,nodesSelectionActive:!1})}function Q(){if(!r||!O.current)return;let[K,te]=vs(_.current,O.current,C);S({x:K,y:te}).then(fe=>{if(!U.current||!fe){w.current=requestAnimationFrame(Q);return}let{x:ce,y:ie}=_.current;J(ce,ie),w.current=requestAnimationFrame(Q)})}let de=()=>{cancelAnimationFrame(w.current),w.current=0,I.current=!1};(0,V.useEffect)(()=>()=>de(),[]);let oe=K=>{let{userSelectionRect:te,transform:fe,resetSelectedElements:ce}=b.getState();if(!O.current||!te)return;let{x:ie,y:le}=gt(K.nativeEvent,O.current);_.current={x:ie,y:le};let me=Fn({x:te.startX,y:te.startY},fe);if(!U.current){let ge=n?0:i;if(Math.hypot(ie-me.x,le-me.y)<=ge)return;ce(),a?.(K)}U.current=!0,I.current||(Q(),I.current=!0),J(ie,le)},ae=K=>{if(!T){K.target===M.current&&b.getState().connection.inProgress&&(Y.current=!0);return}K.button===0&&(K.target?.releasePointerCapture?.(K.pointerId),!N&&K.target===M.current&&b.getState().userSelectionRect&&D?.(K),b.setState({userSelectionActive:!1,userSelectionRect:null}),U.current&&(c?.(K),b.setState({nodesSelectionActive:W.current.size>0})),de())},he=K=>{K.target?.releasePointerCapture?.(K.pointerId),de()},ee=o===!0||Array.isArray(o)&&o.includes(0);return(0,z.jsxs)("div",{className:Re(["react-flow__pane",{draggable:ee,dragging:k,selection:e}]),onClick:T?void 0:tc(D,M),onContextMenu:tc(R,M),onWheel:tc(j,M),onPointerEnter:T?void 0:f,onPointerMove:T?oe:h,onPointerUp:ae,onPointerCancel:T?he:void 0,onPointerDownCapture:T?X:void 0,onClickCapture:T?F:void 0,onPointerLeave:y,ref:M,style:Hs,children:[g,(0,z.jsx)(Y0,{})]})}function oc({id:e,store:n,unselect:t=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:s,nodeLookup:a,onError:c}=n.getState(),u=a.get(e);if(!u){c?.("012",ut.error012(e));return}n.setState({nodesSelectionActive:!1}),u.selected?(t||u.selected&&s)&&(i({nodes:[u],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function lp({nodeRef:e,disabled:n=!1,noDragClassName:t,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:s}){let a=Ae(),[c,u]=(0,V.useState)(!1),p=(0,V.useRef)();return(0,V.useEffect)(()=>{if(!n)return p.current=Qd({getStoreItems:()=>a.getState(),onNodeMouseDown:m=>{oc({id:m,store:a,nodeRef:e})},onDragStart:()=>{u(!0)},onDragStop:()=>{u(!1)}}),()=>{p.current?.destroy(),p.current=void 0}},[n,a,e]),(0,V.useEffect)(()=>{n||!e.current||!p.current||p.current.update({noDragClassName:t,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:s})},[t,o,n,i,e,r,s]),c}var J0=e=>n=>n.selected&&(n.draggable||e&&typeof n.draggable>"u");function cp(){let e=Ae();return(0,V.useCallback)(t=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:s,onError:a,updateNodePositions:c,nodeLookup:u,nodeOrigin:p}=e.getState(),m=new Map,f=J0(s),h=r?i[0]:5,y=r?i[1]:5,g=t.direction.x*h*t.factor,w=t.direction.y*y*t.factor;for(let[,b]of u){if(!f(b))continue;let N={x:b.internals.positionAbsolute.x+g,y:b.internals.positionAbsolute.y+w};r&&(N=Ao(N,i));let{position:v,positionAbsolute:k}=Rl({nodeId:b.id,nextPosition:N,nodeLookup:u,nodeExtent:o,nodeOrigin:p,onError:a});b.position=v,b.internals.positionAbsolute=k,m.set(b.id,b)}c(m)},[])}var ic=(0,V.createContext)(null),G0=ic.Provider;ic.Consumer;var up=()=>(0,V.useContext)(ic),Z0=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),dp=(0,V.createContext)(null);function Q0({children:e}){let n=_e(Z0,Oe);return(0,z.jsx)(dp.Provider,{value:n,children:e})}function ev(){let e=(0,V.useContext)(dp);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var tv={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},nv=(e,n,t)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:s}=o,{fromHandle:a,toHandle:c,isValid:u}=s;if(!a&&!r)return tv;let p=c?.nodeId===e&&c?.id===n&&c?.type===t;return{connectingFrom:a?.nodeId===e&&a?.id===n&&a?.type===t,connectingTo:p,clickConnecting:r?.nodeId===e&&r?.id===n&&r?.type===t,isPossibleEndHandle:i===vn.Strict?a?.type!==t:e!==a?.nodeId||n!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:p&&u}};function ov({type:e="source",position:n=re.Top,isValidConnection:t,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:s,onConnect:a,children:c,className:u,onMouseDown:p,onTouchStart:m,...f},h){let y=s||null,g=e==="target",w=Ae(),b=up(),{connectOnClick:N,noPanClassName:v,rfId:k}=ev(),{connectingFrom:S,connectingTo:C,clickConnecting:T,isPossibleEndHandle:M,connectionInProcess:O,clickConnectionInProcess:W,valid:B}=_e(nv(b,y,e),Oe);b||w.getState().onError?.("010",ut.error010());let Y=I=>{let{defaultEdgeOptions:D,onConnect:R,hasDefaultEdges:j}=w.getState(),F={...D,...I};if(j){let{edges:X,setEdges:J,onError:Q}=w.getState();J(rc(F,X,{onError:Q}))}R?.(F),a?.(F)},U=I=>{if(!b)return;let D=Ul(I.nativeEvent);if(r&&(D&&I.button===0||!D)){let R=w.getState();As.onPointerDown(I.nativeEvent,{handleDomNode:I.currentTarget,autoPanOnConnect:R.autoPanOnConnect,connectionMode:R.connectionMode,connectionRadius:R.connectionRadius,domNode:R.domNode,nodeLookup:R.nodeLookup,lib:R.lib,isTarget:g,handleId:y,nodeId:b,flowId:R.rfId,panBy:R.panBy,cancelConnection:R.cancelConnection,onConnectStart:R.onConnectStart,onConnectEnd:(...j)=>w.getState().onConnectEnd?.(...j),updateConnection:R.updateConnection,onConnect:Y,isValidConnection:t||((...j)=>w.getState().isValidConnection?.(...j)??!0),getTransform:()=>w.getState().transform,getFromHandle:()=>w.getState().connection.fromHandle,autoPanSpeed:R.autoPanSpeed,dragThreshold:R.connectionDragThreshold})}D?p?.(I):m?.(I)},_=I=>{let{onClickConnectStart:D,onClickConnectEnd:R,connectionClickStartHandle:j,connectionMode:F,isValidConnection:X,lib:J,rfId:Q,nodeLookup:de,connection:oe}=w.getState();if(!b||!j&&!r)return;if(!j){D?.(I.nativeEvent,{nodeId:b,handleId:y,handleType:e}),w.setState({connectionClickStartHandle:{nodeId:b,type:e,id:y}});return}let ae=Kl(I.target),he=t||X,{connection:ee,isValid:K}=As.isValid(I.nativeEvent,{handle:{nodeId:b,id:y,type:e},connectionMode:F,fromNodeId:j.nodeId,fromHandleId:j.id||null,fromType:j.type,isValidConnection:he,flowId:Q,doc:ae,lib:J,nodeLookup:de});K&&ee&&Y(ee);let te=structuredClone(oe);delete te.inProgress,te.toPosition=te.toHandle?te.toHandle.position:null,R?.(I,te),w.setState({connectionClickStartHandle:null})};return(0,z.jsx)("div",{"data-handleid":y,"data-nodeid":b,"data-handlepos":n,"data-id":`${k}-${b}-${y}-${e}`,className:Re(["react-flow__handle",`react-flow__handle-${n}`,"nodrag",v,u,{source:!g,target:g,connectable:o,connectablestart:r,connectableend:i,clickconnecting:T,connectingfrom:S,connectingto:C,valid:B,connectionindicator:o&&(!O||M)&&(O||W?i:r)}]),onMouseDown:U,onTouchStart:U,onClick:N?_:void 0,ref:h,...f,children:c})}var Lt=(0,V.memo)(ip(ov));function rv({data:e,isConnectable:n,sourcePosition:t=re.Bottom}){return(0,z.jsxs)(z.Fragment,{children:[e?.label,(0,z.jsx)(Lt,{type:"source",position:t,isConnectable:n})]})}function iv({data:e,isConnectable:n,targetPosition:t=re.Top,sourcePosition:o=re.Bottom}){return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Lt,{type:"target",position:t,isConnectable:n}),e?.label,(0,z.jsx)(Lt,{type:"source",position:o,isConnectable:n})]})}function sv(){return null}function av({data:e,isConnectable:n,targetPosition:t=re.Top}){return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Lt,{type:"target",position:t,isConnectable:n}),e?.label]})}var Ls={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},Vf={input:rv,default:iv,output:av,group:sv};function lv(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var cv=e=>{let{width:n,height:t,x:o,y:r}=Mo(e.nodeLookup,{filter:i=>!!i.selected});return{width:ht(n)?n:null,height:ht(t)?t:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function uv({onSelectionContextMenu:e,noPanClassName:n,disableKeyboardA11y:t}){let o=Ae(),{width:r,height:i,transformString:s,userSelectionActive:a}=_e(cv,Oe),c=cp(),u=(0,V.useRef)(null);(0,V.useEffect)(()=>{t||u.current?.focus({preventScroll:!0})},[t]);let p=!a&&r!==null&&i!==null;if(lp({nodeRef:u,disabled:!p}),!p)return null;let m=e?h=>{let y=o.getState().nodes.filter(g=>g.selected);e(h,y)}:void 0,f=h=>{Object.prototype.hasOwnProperty.call(Ls,h.key)&&(h.preventDefault(),c({direction:Ls[h.key],factor:h.shiftKey?4:1}))};return(0,z.jsx)("div",{className:Re(["react-flow__nodesselection","react-flow__container",n]),style:{transform:s},children:(0,z.jsx)("div",{ref:u,className:"react-flow__nodesselection-rect",onContextMenu:m,tabIndex:t?void 0:-1,onKeyDown:t?void 0:f,style:{width:r,height:i}})})}var zf=typeof window<"u"?window:void 0,dv=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function fp({children:e,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,paneClickDistance:a,deleteKeyCode:c,selectionKeyCode:u,selectionOnDrag:p,selectionMode:m,onSelectionStart:f,onSelectionEnd:h,multiSelectionKeyCode:y,panActivationKeyCode:g,zoomActivationKeyCode:w,elementsSelectable:b,zoomOnScroll:N,zoomOnPinch:v,panOnScroll:k,panOnScrollSpeed:S,panOnScrollMode:C,zoomOnDoubleClick:T,panOnDrag:M,autoPanOnSelection:O,defaultViewport:W,translateExtent:B,minZoom:Y,maxZoom:U,preventScrolling:_,onSelectionContextMenu:I,noWheelClassName:D,noPanClassName:R,disableKeyboardA11y:j,onViewportChange:F,isControlledViewport:X}){let{nodesSelectionActive:J,userSelectionActive:Q}=_e(dv,Oe),de=$r(u,{target:zf}),oe=$r(g,{target:zf}),ae=oe||M,he=oe||k,ee=p&&ae!==!0,K=de||Q||ee;return j0({deleteKeyCode:c,multiSelectionKeyCode:y}),(0,z.jsx)(q0,{onPaneContextMenu:i,elementsSelectable:b,zoomOnScroll:N,zoomOnPinch:v,panOnScroll:he,panActivationKeyPressed:oe,panOnScrollSpeed:S,panOnScrollMode:C,zoomOnDoubleClick:T,panOnDrag:!de&&ae,defaultViewport:W,translateExtent:B,minZoom:Y,maxZoom:U,zoomActivationKeyCode:w,preventScrolling:_,noWheelClassName:D,noPanClassName:R,onViewportChange:F,isControlledViewport:X,paneClickDistance:a,selectionOnDrag:ee,children:(0,z.jsxs)(X0,{onSelectionStart:f,onSelectionEnd:h,onPaneClick:n,onPaneMouseEnter:t,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,panOnDrag:ae,autoPanOnSelection:O,isSelecting:!!K,selectionMode:m,selectionKeyPressed:de,paneClickDistance:a,selectionOnDrag:ee,children:[e,J&&(0,z.jsx)(uv,{onSelectionContextMenu:I,noPanClassName:R,disableKeyboardA11y:j})]})})}fp.displayName="FlowRenderer";var fv=(0,V.memo)(fp),pv=e=>n=>e?bs(n.nodeLookup,{x:0,y:0,width:n.width,height:n.height},n.transform,!0).map(t=>t.id):Array.from(n.nodeLookup.keys());function mv(e){return _e((0,V.useCallback)(pv(e),[e]),Oe)}var hv=e=>e.updateNodeInternals;function gv(){let e=_e(hv),[n]=(0,V.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(t=>{let o=new Map;t.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,V.useEffect)(()=>()=>{n?.disconnect()},[n]),n}function wv({node:e,nodeType:n,hasDimensions:t,resizeObserver:o}){let r=Ae(),i=(0,V.useRef)(null),s=(0,V.useRef)(null),a=(0,V.useRef)(e.sourcePosition),c=(0,V.useRef)(e.targetPosition),u=(0,V.useRef)(n),p=t&&!!e.internals.handleBounds;return(0,V.useEffect)(()=>{i.current&&!e.hidden&&(!p||s.current!==i.current)&&(s.current&&o?.unobserve(s.current),o?.observe(i.current),s.current=i.current)},[p,e.hidden]),(0,V.useEffect)(()=>()=>{s.current&&(o?.unobserve(s.current),s.current=null)},[]),(0,V.useEffect)(()=>{if(i.current){let m=u.current!==n,f=a.current!==e.sourcePosition,h=c.current!==e.targetPosition;(m||f||h)&&(u.current=n,a.current=e.sourcePosition,c.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,n,e.sourcePosition,e.targetPosition]),i}function yv({id:e,onClick:n,onMouseEnter:t,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:s,nodesDraggable:a,elementsSelectable:c,nodesConnectable:u,nodesFocusable:p,resizeObserver:m,noDragClassName:f,noPanClassName:h,disableKeyboardA11y:y,rfId:g,nodeTypes:w,nodeClickDistance:b,onError:N}){let{node:v,internals:k,isParent:S}=_e(K=>{let te=K.nodeLookup.get(e),fe=K.parentLookup.has(e);return{node:te,internals:te.internals,isParent:fe}},Oe),C=v.type||"default",T=w?.[C]||Vf[C];T===void 0&&(N?.("003",ut.error003(C)),C="default",T=w?.default||Vf.default);let M=!!(v.draggable||a&&typeof v.draggable>"u"),O=!!(v.selectable||c&&typeof v.selectable>"u"),W=!!(v.connectable||u&&typeof v.connectable>"u"),B=!!(v.focusable||p&&typeof v.focusable>"u"),Y=Ae(),U=zl(v),_=wv({node:v,nodeType:C,hasDimensions:U,resizeObserver:m}),I=lp({nodeRef:_,disabled:v.hidden||!M,noDragClassName:f,handleSelector:v.dragHandle,nodeId:e,isSelectable:O,nodeClickDistance:b}),D=cp();if(v.hidden)return null;let R=wt(v),j=lv(v),F=O||M||n||t||o||r,X=t?K=>t(K,{...k.userNode}):void 0,J=o?K=>o(K,{...k.userNode}):void 0,Q=r?K=>r(K,{...k.userNode}):void 0,de=i?K=>i(K,{...k.userNode}):void 0,oe=s?K=>s(K,{...k.userNode}):void 0,ae=K=>{let{selectNodesOnDrag:te,nodeDragThreshold:fe}=Y.getState();O&&(!te||!M||fe>0)&&oc({id:e,store:Y,nodeRef:_}),n&&n(K,{...k.userNode})},he=K=>{if(!(ql(K.nativeEvent)||y)){if(Al.includes(K.key)&&O){let te=K.key==="Escape";oc({id:e,store:Y,unselect:te,nodeRef:_})}else if(M&&v.selected&&Object.prototype.hasOwnProperty.call(Ls,K.key)){K.preventDefault();let{ariaLabelConfig:te}=Y.getState();Y.setState({ariaLiveMessage:te["node.a11yDescription.ariaLiveMessage"]({direction:K.key.replace("Arrow","").toLowerCase(),x:~~k.positionAbsolute.x,y:~~k.positionAbsolute.y})}),D({direction:Ls[K.key],factor:K.shiftKey?4:1})}}},ee=()=>{if(y||!_.current?.matches(":focus-visible"))return;let{transform:K,width:te,height:fe,autoPanOnNodeFocus:ce,setCenter:ie}=Y.getState();if(!ce)return;bs(new Map([[e,v]]),{x:0,y:0,width:te,height:fe},K,!0).length>0||ie(v.position.x+R.width/2,v.position.y+R.height/2,{zoom:K[2]})};return(0,z.jsx)("div",{className:Re(["react-flow__node",`react-flow__node-${C}`,{[h]:M},v.className,{selected:v.selected,selectable:O,parent:S,draggable:M,dragging:I}]),ref:_,style:{zIndex:k.z,transform:`translate(${k.positionAbsolute.x}px,${k.positionAbsolute.y}px)`,pointerEvents:F?"all":"none",visibility:U?"visible":"hidden",...v.style,...j},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:X,onMouseMove:J,onMouseLeave:Q,onContextMenu:de,onClick:ae,onDoubleClick:oe,onKeyDown:B?he:void 0,tabIndex:B?0:void 0,onFocus:B?ee:void 0,role:v.ariaRole??(B?"group":void 0),"aria-roledescription":"node","aria-describedby":y?void 0:`${Qf}-${g}`,"aria-label":v.ariaLabel,...v.domAttributes,children:(0,z.jsx)(G0,{value:e,children:(0,z.jsx)(T,{id:e,data:v.data,type:C,positionAbsoluteX:k.positionAbsolute.x,positionAbsoluteY:k.positionAbsolute.y,selected:v.selected??!1,selectable:O,draggable:M,deletable:v.deletable??!0,isConnectable:W,sourcePosition:v.sourcePosition,targetPosition:v.targetPosition,dragging:I,dragHandle:v.dragHandle,zIndex:k.z,parentId:v.parentId,...R})})})}var bv=(0,V.memo)(yv),vv=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function pp(e){let{nodesConnectable:n,nodesFocusable:t,elementsSelectable:o,onError:r}=_e(vv,Oe),i=mv(e.onlyRenderVisibleElements),s=gv();return(0,z.jsx)("div",{className:"react-flow__nodes",style:Hs,children:i.map(a=>(0,z.jsx)(bv,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:s,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:n,nodesFocusable:t,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}pp.displayName="NodeRenderer";var xv=(0,V.memo)(pp);function kv(e){return _e((0,V.useCallback)(t=>{if(!e)return t.edges.map(r=>r.id);let o=[];if(t.width&&t.height)for(let r of t.edges){let i=t.nodeLookup.get(r.source),s=t.nodeLookup.get(r.target);i&&s&&Fd({sourceNode:i,targetNode:s,width:t.width,height:t.height,transform:t.transform})&&o.push(r.id)}return o},[e]),Oe)}var Sv=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e}};return(0,z.jsx)("polyline",{className:"arrow",style:t,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},Nv=({color:e="none",strokeWidth:n=1})=>{let t={strokeWidth:n,...e&&{stroke:e,fill:e}};return(0,z.jsx)("polyline",{className:"arrowclosed",style:t,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},Bf={[_o.Arrow]:Sv,[_o.ArrowClosed]:Nv};function _v(e){let n=Ae();return(0,V.useMemo)(()=>Object.prototype.hasOwnProperty.call(Bf,e)?Bf[e]:(n.getState().onError?.("009",ut.error009(e)),null),[e])}var Ev=({id:e,type:n,color:t,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:s,orient:a="auto-start-reverse"})=>{let c=_v(n);return c?(0,z.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:a,refX:"0",refY:"0",children:(0,z.jsx)(c,{color:t,strokeWidth:s})}):null},mp=({defaultColor:e,rfId:n})=>{let t=_e(i=>i.edges),o=_e(i=>i.defaultEdgeOptions),r=(0,V.useMemo)(()=>Ud(t,{id:n,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[t,o,n,e]);return r.length?(0,z.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,z.jsx)("defs",{children:r.map(i=>(0,z.jsx)(Ev,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};mp.displayName="MarkerDefinitions";var Cv=(0,V.memo)(mp);function hp({x:e,y:n,label:t,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:s=[2,4],labelBgBorderRadius:a=2,children:c,className:u,...p}){let[m,f]=(0,V.useState)({x:1,y:0,width:0,height:0}),h=Re(["react-flow__edge-textwrapper",u]),y=(0,V.useRef)(null);return(0,V.useEffect)(()=>{if(y.current){let g=y.current.getBBox();f({x:g.x,y:g.y,width:g.width,height:g.height})}},[t]),t?(0,z.jsxs)("g",{transform:`translate(${e-m.width/2} ${n-m.height/2})`,className:h,visibility:m.width?"visible":"hidden",...p,children:[r&&(0,z.jsx)("rect",{width:m.width+2*s[0],x:-s[0],y:-s[1],height:m.height+2*s[1],className:"react-flow__edge-textbg",style:i,rx:a,ry:a}),(0,z.jsx)("text",{className:"react-flow__edge-text",y:m.height/2,dy:"0.3em",ref:y,style:o,children:t}),c]}):null}hp.displayName="EdgeText";var Mv=(0,V.memo)(hp);function Vs({path:e,labelX:n,labelY:t,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:c,interactionWidth:u=20,...p}){return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{...p,d:e,fill:"none",className:Re(["react-flow__edge-path",p.className])}),u?(0,z.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:u,className:"react-flow__edge-interaction"}):null,o&&ht(n)&&ht(t)?(0,z.jsx)(Mv,{x:n,y:t,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:c}):null]})}function jf({pos:e,x1:n,y1:t,x2:o,y2:r}){return e===re.Left||e===re.Right?[.5*(n+o),t]:[n,.5*(t+r)]}function gp({sourceX:e,sourceY:n,sourcePosition:t=re.Bottom,targetX:o,targetY:r,targetPosition:i=re.Top}){let[s,a]=jf({pos:t,x1:e,y1:n,x2:o,y2:r}),[c,u]=jf({pos:i,x1:o,y1:r,x2:e,y2:n}),[p,m,f,h]=Ns({sourceX:e,sourceY:n,targetX:o,targetY:r,sourceControlX:s,sourceControlY:a,targetControlX:c,targetControlY:u});return[`M${e},${n} C${s},${a} ${c},${u} ${o},${r}`,p,m,f,h]}function wp(e){return(0,V.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,sourcePosition:s,targetPosition:a,label:c,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:h,style:y,markerEnd:g,markerStart:w,interactionWidth:b})=>{let[N,v,k]=gp({sourceX:t,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a}),S=e.isInternal?void 0:n;return(0,z.jsx)(Vs,{id:S,path:N,labelX:v,labelY:k,label:c,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:h,style:y,markerEnd:g,markerStart:w,interactionWidth:b})})}var Tv=wp({isInternal:!1}),yp=wp({isInternal:!0});Tv.displayName="SimpleBezierEdge";yp.displayName="SimpleBezierEdgeInternal";function bp(e){return(0,V.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:c,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,sourcePosition:h=re.Bottom,targetPosition:y=re.Top,markerEnd:g,markerStart:w,pathOptions:b,interactionWidth:N})=>{let[v,k,S]=Rr({sourceX:t,sourceY:o,sourcePosition:h,targetX:r,targetY:i,targetPosition:y,borderRadius:b?.borderRadius,offset:b?.offset,stepPosition:b?.stepPosition}),C=e.isInternal?void 0:n;return(0,z.jsx)(Vs,{id:C,path:v,labelX:k,labelY:S,label:s,labelStyle:a,labelShowBg:c,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,markerEnd:g,markerStart:w,interactionWidth:N})})}var vp=bp({isInternal:!1}),xp=bp({isInternal:!0});vp.displayName="SmoothStepEdge";xp.displayName="SmoothStepEdgeInternal";function kp(e){return(0,V.memo)(({id:n,...t})=>{let o=e.isInternal?void 0:n;return(0,z.jsx)(vp,{...t,id:o,pathOptions:(0,V.useMemo)(()=>({borderRadius:0,offset:t.pathOptions?.offset}),[t.pathOptions?.offset])})})}var Av=kp({isInternal:!1}),Sp=kp({isInternal:!0});Av.displayName="StepEdge";Sp.displayName="StepEdgeInternal";function Np(e){return(0,V.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:c,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,markerEnd:h,markerStart:y,interactionWidth:g})=>{let[w,b,N]=Es({sourceX:t,sourceY:o,targetX:r,targetY:i}),v=e.isInternal?void 0:n;return(0,z.jsx)(Vs,{id:v,path:w,labelX:b,labelY:N,label:s,labelStyle:a,labelShowBg:c,labelBgStyle:u,labelBgPadding:p,labelBgBorderRadius:m,style:f,markerEnd:h,markerStart:y,interactionWidth:g})})}var Iv=Np({isInternal:!1}),_p=Np({isInternal:!0});Iv.displayName="StraightEdge";_p.displayName="StraightEdgeInternal";function Ep(e){return(0,V.memo)(({id:n,sourceX:t,sourceY:o,targetX:r,targetY:i,sourcePosition:s=re.Bottom,targetPosition:a=re.Top,label:c,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:h,style:y,markerEnd:g,markerStart:w,pathOptions:b,interactionWidth:N})=>{let[v,k,S]=_s({sourceX:t,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a,curvature:b?.curvature}),C=e.isInternal?void 0:n;return(0,z.jsx)(Vs,{id:C,path:v,labelX:k,labelY:S,label:c,labelStyle:u,labelShowBg:p,labelBgStyle:m,labelBgPadding:f,labelBgBorderRadius:h,style:y,markerEnd:g,markerStart:w,interactionWidth:N})})}var Dv=Ep({isInternal:!1}),Cp=Ep({isInternal:!0});Dv.displayName="BezierEdge";Cp.displayName="BezierEdgeInternal";var Ff={default:Cp,straight:_p,step:Sp,smoothstep:xp,simplebezier:yp},Kf={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},Ov=(e,n,t)=>t===re.Left?e-n:t===re.Right?e+n:e,Pv=(e,n,t)=>t===re.Top?e-n:t===re.Bottom?e+n:e,qf="react-flow__edgeupdater";function Uf({position:e,centerX:n,centerY:t,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:s,type:a}){return(0,z.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:s,className:Re([qf,`${qf}-${a}`]),cx:Ov(n,o,e),cy:Pv(t,o,e),r:o,stroke:"transparent",fill:"transparent"})}function Lv({isReconnectable:e,reconnectRadius:n,edge:t,sourceX:o,sourceY:r,targetX:i,targetY:s,sourcePosition:a,targetPosition:c,onReconnect:u,onReconnectStart:p,onReconnectEnd:m,setReconnecting:f,setUpdateHover:h}){let y=Ae(),g=(k,S)=>{if(k.button!==0)return;let{autoPanOnConnect:C,domNode:T,connectionMode:M,connectionRadius:O,lib:W,onConnectStart:B,cancelConnection:Y,nodeLookup:U,rfId:_,panBy:I,updateConnection:D}=y.getState(),R=S.type==="target",j=(J,Q)=>{f(!1),m?.(J,t,S.type,Q)},F=J=>u?.(t,J),X=(J,Q)=>{f(!0),p?.(k,t,S.type),B?.(J,Q)};As.onPointerDown(k.nativeEvent,{autoPanOnConnect:C,connectionMode:M,connectionRadius:O,domNode:T,handleId:S.id,nodeId:S.nodeId,nodeLookup:U,isTarget:R,edgeUpdaterType:S.type,lib:W,flowId:_,cancelConnection:Y,panBy:I,isValidConnection:(...J)=>y.getState().isValidConnection?.(...J)??!0,onConnect:F,onConnectStart:X,onConnectEnd:(...J)=>y.getState().onConnectEnd?.(...J),onReconnectEnd:j,updateConnection:D,getTransform:()=>y.getState().transform,getFromHandle:()=>y.getState().connection.fromHandle,dragThreshold:y.getState().connectionDragThreshold,handleDomNode:k.currentTarget})},w=k=>g(k,{nodeId:t.target,id:t.targetHandle??null,type:"target"}),b=k=>g(k,{nodeId:t.source,id:t.sourceHandle??null,type:"source"}),N=()=>h(!0),v=()=>h(!1);return(0,z.jsxs)(z.Fragment,{children:[(e===!0||e==="source")&&(0,z.jsx)(Uf,{position:a,centerX:o,centerY:r,radius:n,onMouseDown:w,onMouseEnter:N,onMouseOut:v,type:"source"}),(e===!0||e==="target")&&(0,z.jsx)(Uf,{position:c,centerX:i,centerY:s,radius:n,onMouseDown:b,onMouseEnter:N,onMouseOut:v,type:"target"})]})}function Rv({id:e,edgesFocusable:n,edgesReconnectable:t,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:s,onMouseEnter:a,onMouseMove:c,onMouseLeave:u,reconnectRadius:p,onReconnect:m,onReconnectStart:f,onReconnectEnd:h,rfId:y,edgeTypes:g,noPanClassName:w,onError:b,disableKeyboardA11y:N}){let v=_e(ie=>ie.edgeLookup.get(e)),k=_e(ie=>ie.defaultEdgeOptions);v=k?{...k,...v}:v;let S=v.type||"default",C=g?.[S]||Ff[S];C===void 0&&(b?.("011",ut.error011(S)),S="default",C=g?.default||Ff.default);let T=!!(v.focusable||n&&typeof v.focusable>"u"),M=typeof m<"u"&&(v.reconnectable||t&&typeof v.reconnectable>"u"),O=!!(v.selectable||o&&typeof v.selectable>"u"),W=(0,V.useRef)(null),[B,Y]=(0,V.useState)(!1),[U,_]=(0,V.useState)(!1),I=Ae(),{zIndex:D=v.zIndex,sourceX:R,sourceY:j,targetX:F,targetY:X,sourcePosition:J,targetPosition:Q}=_e((0,V.useCallback)(ie=>{let le=ie.nodeLookup.get(v.source),me=ie.nodeLookup.get(v.target);if(!le||!me)return Kf;let ge=qd({id:e,sourceNode:le,targetNode:me,sourceHandle:v.sourceHandle||null,targetHandle:v.targetHandle||null,connectionMode:ie.connectionMode,onError:b}),Se=jd({selected:v.selected,zIndex:v.zIndex,sourceNode:le,targetNode:me,elevateOnSelect:ie.elevateEdgesOnSelect,zIndexMode:ie.zIndexMode});return{...ge||Kf,zIndex:Se}},[v.source,v.target,v.sourceHandle,v.targetHandle,v.selected,v.zIndex,b]),Oe),de=(0,V.useMemo)(()=>v.markerStart?`url('#${Cs(v.markerStart,y)}')`:void 0,[v.markerStart,y]),oe=(0,V.useMemo)(()=>v.markerEnd?`url('#${Cs(v.markerEnd,y)}')`:void 0,[v.markerEnd,y]);if(v.hidden||R===null||j===null||F===null||X===null)return null;let ae=ie=>{let{addSelectedEdges:le,unselectNodesAndEdges:me,multiSelectionActive:ge}=I.getState();O&&(I.setState({nodesSelectionActive:!1}),v.selected&&ge?(me({nodes:[],edges:[v]}),W.current?.blur()):le([e])),r&&r(ie,v)},he=i?ie=>{i(ie,{...v})}:void 0,ee=s?ie=>{s(ie,{...v})}:void 0,K=a?ie=>{a(ie,{...v})}:void 0,te=c?ie=>{c(ie,{...v})}:void 0,fe=u?ie=>{u(ie,{...v})}:void 0,ce=ie=>{if(!N&&Al.includes(ie.key)&&O){let{unselectNodesAndEdges:le,addSelectedEdges:me}=I.getState();ie.key==="Escape"?(W.current?.blur(),le({edges:[v]})):me([e])}};return(0,z.jsx)("svg",{style:{zIndex:D},children:(0,z.jsxs)("g",{className:Re(["react-flow__edge",`react-flow__edge-${S}`,v.className,w,{selected:v.selected,animated:v.animated,inactive:!O&&!r,updating:B,selectable:O}]),onClick:ae,onDoubleClick:he,onContextMenu:ee,onMouseEnter:K,onMouseMove:te,onMouseLeave:fe,onKeyDown:T?ce:void 0,tabIndex:T?0:void 0,role:v.ariaRole??(T?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":v.ariaLabel===null?void 0:v.ariaLabel||`Edge from ${v.source} to ${v.target}`,"aria-describedby":T?`${ep}-${y}`:void 0,ref:W,...v.domAttributes,children:[!U&&(0,z.jsx)(C,{id:e,source:v.source,target:v.target,type:v.type,selected:v.selected,animated:v.animated,selectable:O,deletable:v.deletable??!0,label:v.label,labelStyle:v.labelStyle,labelShowBg:v.labelShowBg,labelBgStyle:v.labelBgStyle,labelBgPadding:v.labelBgPadding,labelBgBorderRadius:v.labelBgBorderRadius,sourceX:R,sourceY:j,targetX:F,targetY:X,sourcePosition:J,targetPosition:Q,data:v.data,style:v.style,sourceHandleId:v.sourceHandle,targetHandleId:v.targetHandle,markerStart:de,markerEnd:oe,pathOptions:"pathOptions"in v?v.pathOptions:void 0,interactionWidth:v.interactionWidth}),M&&(0,z.jsx)(Lv,{edge:v,isReconnectable:M,reconnectRadius:p,onReconnect:m,onReconnectStart:f,onReconnectEnd:h,sourceX:R,sourceY:j,targetX:F,targetY:X,sourcePosition:J,targetPosition:Q,setUpdateHover:Y,setReconnecting:_})]})})}var $v=(0,V.memo)(Rv),Hv=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Mp({defaultMarkerColor:e,onlyRenderVisibleElements:n,rfId:t,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:s,onEdgeMouseEnter:a,onEdgeMouseMove:c,onEdgeMouseLeave:u,onEdgeClick:p,reconnectRadius:m,onEdgeDoubleClick:f,onReconnectStart:h,onReconnectEnd:y,disableKeyboardA11y:g}){let{edgesFocusable:w,edgesReconnectable:b,elementsSelectable:N,onError:v}=_e(Hv,Oe),k=kv(n);return(0,z.jsxs)("div",{className:"react-flow__edges",children:[(0,z.jsx)(Cv,{defaultColor:e,rfId:t}),k.map(S=>(0,z.jsx)($v,{id:S,edgesFocusable:w,edgesReconnectable:b,elementsSelectable:N,noPanClassName:r,onReconnect:i,onContextMenu:s,onMouseEnter:a,onMouseMove:c,onMouseLeave:u,onClick:p,reconnectRadius:m,onDoubleClick:f,onReconnectStart:h,onReconnectEnd:y,rfId:t,onError:v,edgeTypes:o,disableKeyboardA11y:g},S))]})}Mp.displayName="EdgeRenderer";var Vv=(0,V.memo)(Mp),Yf=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function zv({children:e}){let n=Ae(),t=(0,V.useRef)(null),[o]=(0,V.useState)(()=>n.getState().transform);return sp(()=>{let r=null,i=()=>{let s=n.getState().transform;r&&s[0]===r[0]&&s[1]===r[1]&&s[2]===r[2]||(r=s,t.current&&(t.current.style.transform=Yf(s)))};return i(),n.subscribe(i)},[n]),(0,z.jsx)("div",{ref:t,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:Yf(o)},children:e})}function Bv(e){let n=Hr(),t=(0,V.useRef)(!1);(0,V.useEffect)(()=>{!t.current&&n.viewportInitialized&&e&&(setTimeout(()=>e(n),1),t.current=!0)},[e,n.viewportInitialized])}var jv=e=>e.panZoom?.syncViewport;function Fv(e){let n=_e(jv),t=Ae();return(0,V.useEffect)(()=>{e&&(n?.(e),t.setState({transform:[e.x,e.y,e.zoom]}))},[e,n]),null}function Wf(e){return e.connection.inProgress?{...e.connection,to:Io(e.connection.to,e.transform)}:{...e.connection}}function Kv(e){return e?t=>{let o=Wf(t);return e(o)}:Wf}function qv(e){let n=Kv(e);return _e(n,Oe)}var Uv=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function Yv({containerStyle:e,style:n,type:t,component:o}){let{nodesConnectable:r,width:i,height:s,isValid:a,inProgress:c}=_e(Uv,Oe);return!(i&&r&&c)?null:(0,z.jsx)("svg",{style:e,width:i,height:s,className:"react-flow__connectionline react-flow__container",children:(0,z.jsx)("g",{className:Re(["react-flow__connection",Fl(a)]),children:(0,z.jsx)(Tp,{style:n,type:t,CustomComponent:o,isValid:a})})})}var Tp=({style:e,type:n=Xt.Bezier,CustomComponent:t,isValid:o})=>{let{inProgress:r,from:i,fromNode:s,fromHandle:a,fromPosition:c,to:u,toNode:p,toHandle:m,toPosition:f,pointer:h}=qv();if(!r)return;if(t)return(0,z.jsx)(t,{connectionLineType:n,connectionLineStyle:e,fromNode:s,fromHandle:a,fromX:i.x,fromY:i.y,toX:u.x,toY:u.y,fromPosition:c,toPosition:f,connectionStatus:Fl(o),toNode:p,toHandle:m,pointer:h});let y="",g={sourceX:i.x,sourceY:i.y,sourcePosition:c,targetX:u.x,targetY:u.y,targetPosition:f};switch(n){case Xt.Bezier:[y]=_s(g);break;case Xt.SimpleBezier:[y]=gp(g);break;case Xt.Step:[y]=Rr({...g,borderRadius:0});break;case Xt.SmoothStep:[y]=Rr(g);break;default:[y]=Es(g)}return(0,z.jsx)("path",{d:y,fill:"none",className:"react-flow__connection-path",style:e})};Tp.displayName="ConnectionLine";var Wv={};function Xf(e=Wv){let n=(0,V.useRef)(e),t=Ae();(0,V.useEffect)(()=>{},[e])}function Xv(){let e=Ae(),n=(0,V.useRef)(!1);(0,V.useEffect)(()=>{},[])}function Ap({nodeTypes:e,edgeTypes:n,onInit:t,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:c,onNodeMouseLeave:u,onNodeContextMenu:p,onSelectionContextMenu:m,onSelectionStart:f,onSelectionEnd:h,connectionLineType:y,connectionLineStyle:g,connectionLineComponent:w,connectionLineContainerStyle:b,selectionKeyCode:N,selectionOnDrag:v,selectionMode:k,multiSelectionKeyCode:S,panActivationKeyCode:C,zoomActivationKeyCode:T,deleteKeyCode:M,onlyRenderVisibleElements:O,elementsSelectable:W,defaultViewport:B,translateExtent:Y,minZoom:U,maxZoom:_,preventScrolling:I,defaultMarkerColor:D,zoomOnScroll:R,zoomOnPinch:j,panOnScroll:F,panOnScrollSpeed:X,panOnScrollMode:J,zoomOnDoubleClick:Q,panOnDrag:de,autoPanOnSelection:oe,onPaneClick:ae,onPaneMouseEnter:he,onPaneMouseMove:ee,onPaneMouseLeave:K,onPaneScroll:te,onPaneContextMenu:fe,paneClickDistance:ce,nodeClickDistance:ie,onEdgeContextMenu:le,onEdgeMouseEnter:me,onEdgeMouseMove:ge,onEdgeMouseLeave:Se,reconnectRadius:Ve,onReconnect:yt,onReconnectStart:Ye,onReconnectEnd:We,noDragClassName:ot,noWheelClassName:Nn,noPanClassName:Fe,disableKeyboardA11y:bt,nodeExtent:Xe,rfId:at,viewport:ft,onViewportChange:Jt,nodesDraggable:Yn}){return Xf(e),Xf(n),Xv(),Bv(t),Fv(ft),(0,z.jsx)(fv,{onPaneClick:ae,onPaneMouseEnter:he,onPaneMouseMove:ee,onPaneMouseLeave:K,onPaneContextMenu:fe,onPaneScroll:te,paneClickDistance:ce,deleteKeyCode:M,selectionKeyCode:N,selectionOnDrag:v,selectionMode:k,onSelectionStart:f,onSelectionEnd:h,multiSelectionKeyCode:S,panActivationKeyCode:C,zoomActivationKeyCode:T,elementsSelectable:W,zoomOnScroll:R,zoomOnPinch:j,zoomOnDoubleClick:Q,panOnScroll:F,panOnScrollSpeed:X,panOnScrollMode:J,panOnDrag:de,autoPanOnSelection:oe,defaultViewport:B,translateExtent:Y,minZoom:U,maxZoom:_,onSelectionContextMenu:m,preventScrolling:I,noDragClassName:ot,noWheelClassName:Nn,noPanClassName:Fe,disableKeyboardA11y:bt,onViewportChange:Jt,isControlledViewport:!!ft,children:(0,z.jsxs)(zv,{children:[(0,z.jsx)(Vv,{edgeTypes:n,onEdgeClick:r,onEdgeDoubleClick:s,onReconnect:yt,onReconnectStart:Ye,onReconnectEnd:We,onlyRenderVisibleElements:O,onEdgeContextMenu:le,onEdgeMouseEnter:me,onEdgeMouseMove:ge,onEdgeMouseLeave:Se,reconnectRadius:Ve,defaultMarkerColor:D,noPanClassName:Fe,disableKeyboardA11y:bt,rfId:at}),(0,z.jsx)(Yv,{style:g,type:y,component:w,containerStyle:b}),(0,z.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,z.jsx)(xv,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:c,onNodeMouseLeave:u,onNodeContextMenu:p,nodeClickDistance:ie,onlyRenderVisibleElements:O,noPanClassName:Fe,noDragClassName:ot,disableKeyboardA11y:bt,nodeExtent:Xe,rfId:at,nodesDraggable:Yn}),(0,z.jsx)("div",{className:"react-flow__viewport-portal"})]})})}Ap.displayName="GraphView";var Jv=(0,V.memo)(Ap),Gv=Vl("React Flow","https://reactflow.dev/"),Jf=({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:c=.5,maxZoom:u=2,nodeOrigin:p,nodeExtent:m,zIndexMode:f="basic"}={})=>{let h=new Map,y=new Map,g=new Map,w=new Map,b=o??n??[],N=t??e??[],v=p??[0,0],k=m??Co;Zl(g,w,b);let{nodesInitialized:S}=Ms(N,h,y,{nodeOrigin:v,nodeExtent:k,zIndexMode:f}),C=[0,0,1];if(s&&r&&i){let T=Mo(h,{filter:B=>!!((B.width||B.initialWidth)&&(B.height||B.initialHeight))}),{x:M,y:O,zoom:W}=Lr(T,r,i,c,u,a?.padding??.1);C=[M,O,W]}return{rfId:"1",width:r??0,height:i??0,transform:C,nodes:N,nodesInitialized:S,nodeLookup:h,parentLookup:y,edges:b,edgeLookup:w,connectionLookup:g,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:t!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:c,maxZoom:u,translateExtent:Co,nodeExtent:k,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:vn.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:v,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:s??!1,fitViewOptions:a,fitViewResolver:null,connection:{...Dl},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:Gv,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:Il,zIndexMode:f,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},Zv=({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:c,maxZoom:u,nodeOrigin:p,nodeExtent:m,zIndexMode:f})=>_f((h,y)=>{async function g(){let{nodeLookup:w,panZoom:b,fitViewOptions:N,fitViewResolver:v,width:k,height:S,minZoom:C,maxZoom:T}=y();b&&(await Rd({nodes:w,width:k,height:S,panZoom:b,minZoom:C,maxZoom:T},N),v?.resolve(!0),h({fitViewResolver:null}))}return{...Jf({nodes:e,edges:n,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:c,maxZoom:u,nodeOrigin:p,nodeExtent:m,defaultNodes:t,defaultEdges:o,zIndexMode:f}),setNodes:w=>{let{nodeLookup:b,parentLookup:N,nodeOrigin:v,nodeExtent:k,elevateNodesOnSelect:S,fitViewQueued:C,zIndexMode:T,nodesSelectionActive:M}=y(),{nodesInitialized:O,hasSelectedNodes:W}=Ms(w,b,N,{nodeOrigin:v,nodeExtent:k,elevateNodesOnSelect:S,checkEquality:!0,zIndexMode:T}),B=M&&W;C&&O?(g(),h({nodes:w,nodesInitialized:O,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:B})):h({nodes:w,nodesInitialized:O,nodesSelectionActive:B})},setEdges:w=>{let{connectionLookup:b,edgeLookup:N}=y();Zl(b,N,w),h({edges:w})},setDefaultNodesAndEdges:(w,b)=>{if(w){let{setNodes:N}=y();N(w),h({hasDefaultNodes:!0})}if(b){let{setEdges:N}=y();N(b),h({hasDefaultEdges:!0})}},updateNodeInternals:w=>{let{triggerNodeChanges:b,nodeLookup:N,parentLookup:v,domNode:k,nodeOrigin:S,nodeExtent:C,debug:T,fitViewQueued:M,zIndexMode:O}=y(),{changes:W,updatedInternals:B}=Jd(w,N,v,k,S,C,O);B&&(Wd(N,v,{nodeOrigin:S,nodeExtent:C,zIndexMode:O}),M?(g(),h({fitViewQueued:!1,fitViewOptions:void 0})):h({}),W?.length>0&&(T&&console.log("React Flow: trigger node changes",W),b?.(W)))},updateNodePositions:(w,b=!1)=>{let N=[],v=[],{nodeLookup:k,triggerNodeChanges:S,connection:C,updateConnection:T,onNodesChangeMiddlewareMap:M}=y();for(let[O,W]of w){let B=k.get(O),Y=!!(B?.expandParent&&B?.parentId&&W?.position),U={id:O,type:"position",position:Y?{x:Math.max(0,W.position.x),y:Math.max(0,W.position.y)}:W.position,dragging:b};if(B&&C.inProgress&&C.fromNode.id===B.id){let _=xn(B,C.fromHandle,re.Left,!0);T({...C,from:_})}Y&&B.parentId&&N.push({id:O,parentId:B.parentId,rect:{...W.internals.positionAbsolute,width:W.measured.width??0,height:W.measured.height??0}}),v.push(U)}if(N.length>0){let{parentLookup:O,nodeOrigin:W}=y(),B=Ts(N,k,O,W);v.push(...B)}for(let O of M.values())v=O(v);S(v)},triggerNodeChanges:w=>{let{onNodesChange:b,setNodes:N,nodes:v,hasDefaultNodes:k,debug:S}=y();if(w?.length){if(k){let C=op(w,v);N(C)}S&&console.log("React Flow: trigger node changes",w),b?.(w)}},triggerEdgeChanges:w=>{let{onEdgesChange:b,setEdges:N,edges:v,hasDefaultEdges:k,debug:S}=y();if(w?.length){if(k){let C=rp(w,v);N(C)}S&&console.log("React Flow: trigger edge changes",w),b?.(w)}},addSelectedNodes:w=>{let{multiSelectionActive:b,edgeLookup:N,nodeLookup:v,triggerNodeChanges:k,triggerEdgeChanges:S}=y();if(b){let C=w.map(T=>qn(T,!0));k(C);return}k(Po(v,new Set([...w]))),S(Po(N))},addSelectedEdges:w=>{let{multiSelectionActive:b,edgeLookup:N,nodeLookup:v,triggerNodeChanges:k,triggerEdgeChanges:S}=y();if(b){let C=w.map(T=>qn(T,!0));S(C);return}S(Po(N,new Set([...w]))),k(Po(v,new Set))},unselectNodesAndEdges:({nodes:w,edges:b}={})=>{let{edges:N,nodes:v,nodeLookup:k,triggerNodeChanges:S,triggerEdgeChanges:C}=y(),T=w||v,M=b||N,O=[];for(let B of T)B.selected&&O.push(qn(B.id,!1));let W=[];for(let B of M)B.selected&&W.push(qn(B.id,!1));S(O),C(W)},setMinZoom:w=>{let{panZoom:b,maxZoom:N}=y();b?.setScaleExtent([w,N]),h({minZoom:w})},setMaxZoom:w=>{let{panZoom:b,minZoom:N}=y();b?.setScaleExtent([N,w]),h({maxZoom:w})},setTranslateExtent:w=>{y().panZoom?.setTranslateExtent(w),h({translateExtent:w})},resetSelectedElements:()=>{let{edges:w,nodes:b,triggerNodeChanges:N,triggerEdgeChanges:v,elementsSelectable:k}=y();if(!k)return;let S=b.reduce((T,M)=>M.selected?[...T,qn(M.id,!1)]:T,[]),C=w.reduce((T,M)=>M.selected?[...T,qn(M.id,!1)]:T,[]);N(S),v(C)},setNodeExtent:w=>{let{nodes:b,nodeLookup:N,parentLookup:v,nodeOrigin:k,elevateNodesOnSelect:S,nodeExtent:C,zIndexMode:T}=y();w[0][0]===C[0][0]&&w[0][1]===C[0][1]&&w[1][0]===C[1][0]&&w[1][1]===C[1][1]||(Ms(b,N,v,{nodeOrigin:k,nodeExtent:w,elevateNodesOnSelect:S,checkEquality:!1,zIndexMode:T}),h({nodeExtent:w}))},panBy:w=>{let{transform:b,width:N,height:v,panZoom:k,translateExtent:S}=y();return Gd({delta:w,panZoom:k,transform:b,translateExtent:S,width:N,height:v})},setCenter:async(w,b,N)=>{let{width:v,height:k,maxZoom:S,panZoom:C}=y();if(!C)return!1;let T=typeof N?.zoom<"u"?N.zoom:S;return await C.setViewport({x:v/2-w*T,y:k/2-b*T,zoom:T},{duration:N?.duration,ease:N?.ease,interpolate:N?.interpolate}),!0},cancelConnection:()=>{h({connection:{...Dl}})},updateConnection:w=>{h({connection:w})},reset:()=>h({...Jf()})}},Object.is);function sc({initialNodes:e,initialEdges:n,defaultNodes:t,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:s,initialMaxZoom:a,initialFitViewOptions:c,fitView:u,nodeOrigin:p,nodeExtent:m,zIndexMode:f,children:h}){let[y]=(0,V.useState)(()=>Zv({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,width:r,height:i,fitView:u,minZoom:s,maxZoom:a,fitViewOptions:c,nodeOrigin:p,nodeExtent:m,zIndexMode:f}));return(0,z.jsx)(h0,{value:y,children:(0,z.jsx)(H0,{children:(0,z.jsx)(Q0,{children:h})})})}function Qv({children:e,nodes:n,edges:t,defaultNodes:o,defaultEdges:r,width:i,height:s,fitView:a,fitViewOptions:c,minZoom:u,maxZoom:p,nodeOrigin:m,nodeExtent:f,zIndexMode:h}){return(0,V.useContext)(Rs)?(0,z.jsx)(z.Fragment,{children:e}):(0,z.jsx)(sc,{initialNodes:n,initialEdges:t,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:s,fitView:a,initialFitViewOptions:c,initialMinZoom:u,initialMaxZoom:p,nodeOrigin:m,nodeExtent:f,zIndexMode:h,children:e})}var ex={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function tx({nodes:e,edges:n,defaultNodes:t,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:s,onNodeClick:a,onEdgeClick:c,onInit:u,onMove:p,onMoveStart:m,onMoveEnd:f,onConnect:h,onConnectStart:y,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:b,onNodeMouseEnter:N,onNodeMouseMove:v,onNodeMouseLeave:k,onNodeContextMenu:S,onNodeDoubleClick:C,onNodeDragStart:T,onNodeDrag:M,onNodeDragStop:O,onNodesDelete:W,onEdgesDelete:B,onDelete:Y,onSelectionChange:U,onSelectionDragStart:_,onSelectionDrag:I,onSelectionDragStop:D,onSelectionContextMenu:R,onSelectionStart:j,onSelectionEnd:F,onBeforeDelete:X,connectionMode:J,connectionLineType:Q=Xt.Bezier,connectionLineStyle:de,connectionLineComponent:oe,connectionLineContainerStyle:ae,deleteKeyCode:he="Backspace",selectionKeyCode:ee="Shift",selectionOnDrag:K=!1,selectionMode:te=Bn.Full,panActivationKeyCode:fe="Space",multiSelectionKeyCode:ce=Do()?"Meta":"Control",zoomActivationKeyCode:ie=Do()?"Meta":"Control",snapToGrid:le,snapGrid:me,onlyRenderVisibleElements:ge=!1,selectNodesOnDrag:Se,nodesDraggable:Ve,autoPanOnNodeFocus:yt,nodesConnectable:Ye,nodesFocusable:We,nodeOrigin:ot=tp,edgesFocusable:Nn,edgesReconnectable:Fe,elementsSelectable:bt=!0,defaultViewport:Xe=M0,minZoom:at=.5,maxZoom:ft=2,translateExtent:Jt=Co,preventScrolling:Yn=!0,nodeExtent:_n,defaultMarkerColor:En="#b1b1b7",zoomOnScroll:Ro=!0,zoomOnPinch:$o=!0,panOnScroll:Pe=!1,panOnScrollSpeed:Ws=.5,panOnScrollMode:Br=an.Free,zoomOnDoubleClick:jr=!0,panOnDrag:Fr=!0,onPaneClick:Kr,onPaneMouseEnter:Ho,onPaneMouseMove:Vo,onPaneMouseLeave:Wn,onPaneScroll:Xs,onPaneContextMenu:qr,paneClickDistance:Ur=1,nodeClickDistance:Me=0,children:Xn,onReconnect:Yr,onReconnectStart:Wr,onReconnectEnd:Js,onEdgeContextMenu:zo,onEdgeDoubleClick:ze,onEdgeMouseEnter:pt,onEdgeMouseMove:Xr,onEdgeMouseLeave:Ie,reconnectRadius:Bo=10,onNodesChange:Jr,onEdgesChange:jo,noDragClassName:Gr="nodrag",noWheelClassName:Fo="nowheel",noPanClassName:Jn="nopan",fitView:Gn,fitViewOptions:Zn,connectOnClick:Ko,attributionPosition:Gs,proOptions:qo,defaultEdgeOptions:Zs,elevateNodesOnSelect:$t=!0,elevateEdgesOnSelect:Cn=!1,disableKeyboardA11y:Uo=!1,autoPanOnConnect:Zr,autoPanOnNodeDrag:Qr,autoPanOnSelection:ei=!0,autoPanSpeed:Yo,connectionRadius:De,isValidConnection:ti,onError:Qn,style:ni,id:ln,nodeDragThreshold:Ht,connectionDragThreshold:et,viewport:Mn,onViewportChange:Je,width:Ne,height:Qs,colorMode:ea="light",debug:ta,onScroll:Tn,ariaLabelConfig:na,zIndexMode:Wo="basic",...oa},Ue){let $=ln||"1",tt=D0(ea),ra=(0,V.useCallback)(eo=>{eo.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),Tn?.(eo)},[Tn]);return(0,z.jsx)("div",{"data-testid":"rf__wrapper",...oa,onScroll:ra,style:{...ni,...ex},ref:Ue,className:Re(["react-flow",r,tt]),id:ln,role:"application",children:(0,z.jsxs)(Qv,{nodes:e,edges:n,width:Ne,height:Qs,fitView:Gn,fitViewOptions:Zn,minZoom:at,maxZoom:ft,nodeOrigin:ot,nodeExtent:_n,zIndexMode:Wo,children:[(0,z.jsx)(I0,{nodes:e,edges:n,defaultNodes:t,defaultEdges:o,onConnect:h,onConnectStart:y,onConnectEnd:g,onClickConnectStart:w,onClickConnectEnd:b,nodesDraggable:Ve,autoPanOnNodeFocus:yt,nodesConnectable:Ye,nodesFocusable:We,edgesFocusable:Nn,edgesReconnectable:Fe,elementsSelectable:bt,elevateNodesOnSelect:$t,elevateEdgesOnSelect:Cn,minZoom:at,maxZoom:ft,nodeExtent:_n,onNodesChange:Jr,onEdgesChange:jo,snapToGrid:le,snapGrid:me,connectionMode:J,translateExtent:Jt,connectOnClick:Ko,defaultEdgeOptions:Zs,fitView:Gn,fitViewOptions:Zn,onNodesDelete:W,onEdgesDelete:B,onDelete:Y,onNodeDragStart:T,onNodeDrag:M,onNodeDragStop:O,onSelectionDrag:I,onSelectionDragStart:_,onSelectionDragStop:D,onMove:p,onMoveStart:m,onMoveEnd:f,noPanClassName:Jn,nodeOrigin:ot,rfId:$,autoPanOnConnect:Zr,autoPanOnNodeDrag:Qr,autoPanSpeed:Yo,onError:Qn,connectionRadius:De,isValidConnection:ti,selectNodesOnDrag:Se,nodeDragThreshold:Ht,connectionDragThreshold:et,onBeforeDelete:X,debug:ta,ariaLabelConfig:na,zIndexMode:Wo}),(0,z.jsx)(Jv,{onInit:u,onNodeClick:a,onEdgeClick:c,onNodeMouseEnter:N,onNodeMouseMove:v,onNodeMouseLeave:k,onNodeContextMenu:S,onNodeDoubleClick:C,nodeTypes:i,edgeTypes:s,connectionLineType:Q,connectionLineStyle:de,connectionLineComponent:oe,connectionLineContainerStyle:ae,selectionKeyCode:ee,selectionOnDrag:K,selectionMode:te,deleteKeyCode:he,multiSelectionKeyCode:ce,panActivationKeyCode:fe,zoomActivationKeyCode:ie,onlyRenderVisibleElements:ge,defaultViewport:Xe,translateExtent:Jt,minZoom:at,maxZoom:ft,preventScrolling:Yn,zoomOnScroll:Ro,zoomOnPinch:$o,zoomOnDoubleClick:jr,panOnScroll:Pe,panOnScrollSpeed:Ws,panOnScrollMode:Br,panOnDrag:Fr,autoPanOnSelection:ei,onPaneClick:Kr,onPaneMouseEnter:Ho,onPaneMouseMove:Vo,onPaneMouseLeave:Wn,onPaneScroll:Xs,onPaneContextMenu:qr,paneClickDistance:Ur,nodeClickDistance:Me,onSelectionContextMenu:R,onSelectionStart:j,onSelectionEnd:F,onReconnect:Yr,onReconnectStart:Wr,onReconnectEnd:Js,onEdgeContextMenu:zo,onEdgeDoubleClick:ze,onEdgeMouseEnter:pt,onEdgeMouseMove:Xr,onEdgeMouseLeave:Ie,reconnectRadius:Bo,defaultMarkerColor:En,noDragClassName:Gr,noWheelClassName:Fo,noPanClassName:Jn,rfId:$,disableKeyboardA11y:Uo,nodeExtent:_n,viewport:Mn,onViewportChange:Je,nodesDraggable:Ve}),(0,z.jsx)(C0,{onSelectionChange:U}),Xn,(0,z.jsx)(k0,{proOptions:qo,position:Gs}),(0,z.jsx)(x0,{rfId:$,disableKeyboardA11y:Uo})]})})}var Ip=ip(tx);function Dp(){let e=Ae();return(0,V.useCallback)(n=>{let{domNode:t,updateNodeInternals:o}=e.getState(),r=Array.isArray(n)?n:[n],i=new Map;r.forEach(s=>{let a=t?.querySelector(`.react-flow__node[data-id="${s}"]`);a&&i.set(s,{id:s,nodeElement:a,force:!0})}),requestAnimationFrame(()=>o(i,{triggerFitView:!1}))},[])}function Op(e){let[n,t]=(0,V.useState)(e),o=(0,V.useCallback)(r=>t(i=>op(r,i)),[]);return[n,t,o]}function Pp(e){let[n,t]=(0,V.useState)(e),o=(0,V.useCallback)(r=>t(i=>rp(r,i)),[]);return[n,t,o]}var a2=ut.error014();function nx({dimensions:e,lineWidth:n,variant:t,className:o}){return(0,z.jsx)("path",{strokeWidth:n,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:Re(["react-flow__background-pattern",t,o])})}function ox({radius:e,className:n}){return(0,z.jsx)("circle",{cx:e,cy:e,r:e,className:Re(["react-flow__background-pattern","dots",n])})}var Sn;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(Sn||(Sn={}));var rx={[Sn.Dots]:1,[Sn.Lines]:1,[Sn.Cross]:6},ix=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Lp({id:e,variant:n=Sn.Dots,gap:t=20,size:o,lineWidth:r=1,offset:i=0,color:s,bgColor:a,style:c,className:u,patternClassName:p}){let m=(0,V.useRef)(null),{transform:f,patternId:h}=_e(ix,Oe),y=o||rx[n],g=n===Sn.Dots,w=n===Sn.Cross,b=Array.isArray(t)?t:[t,t],N=[b[0]*f[2]||1,b[1]*f[2]||1],v=y*f[2],k=Array.isArray(i)?i:[i,i],S=w?[v,v]:N,C=[k[0]*f[2]+S[0]/2,k[1]*f[2]+S[1]/2],T=`${h}${e||""}`;return(0,z.jsxs)("svg",{className:Re(["react-flow__background",u]),style:{...c,...Hs,"--xy-background-color-props":a,"--xy-background-pattern-color-props":s},ref:m,"data-testid":"rf__background",children:[(0,z.jsx)("pattern",{id:T,x:f[0]%N[0],y:f[1]%N[1],width:N[0],height:N[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${C[0]},-${C[1]})`,children:g?(0,z.jsx)(ox,{radius:v/2,className:p}):(0,z.jsx)(nx,{dimensions:S,lineWidth:r,variant:n,className:p})}),(0,z.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${T})`})]})}Lp.displayName="Background";var Rp=(0,V.memo)(Lp);function sx(){return(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,z.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function ax(){return(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,z.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function lx(){return(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,z.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function cx(){return(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,z.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function ux(){return(0,z.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,z.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function Ps({children:e,className:n,...t}){return(0,z.jsx)("button",{type:"button",className:Re(["react-flow__controls-button",n]),...t,children:e})}var dx=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function $p({style:e,showZoom:n=!0,showFitView:t=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:s,onFitView:a,onInteractiveChange:c,className:u,children:p,position:m="bottom-left",orientation:f="vertical","aria-label":h}){let y=Ae(),{isInteractive:g,minZoomReached:w,maxZoomReached:b,ariaLabelConfig:N}=_e(dx,Oe),{zoomIn:v,zoomOut:k,fitView:S}=Hr(),C=()=>{v(),i?.()},T=()=>{k(),s?.()},M=()=>{S(r),a?.()},O=()=>{y.setState({nodesDraggable:!g,nodesConnectable:!g,elementsSelectable:!g}),c?.(!g)};return(0,z.jsxs)($s,{className:Re(["react-flow__controls",f==="horizontal"?"horizontal":"vertical",u]),position:m,style:e,"data-testid":"rf__controls","aria-label":h??N["controls.ariaLabel"],children:[n&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Ps,{onClick:C,className:"react-flow__controls-zoomin",title:N["controls.zoomIn.ariaLabel"],"aria-label":N["controls.zoomIn.ariaLabel"],disabled:b,children:(0,z.jsx)(sx,{})}),(0,z.jsx)(Ps,{onClick:T,className:"react-flow__controls-zoomout",title:N["controls.zoomOut.ariaLabel"],"aria-label":N["controls.zoomOut.ariaLabel"],disabled:w,children:(0,z.jsx)(ax,{})})]}),t&&(0,z.jsx)(Ps,{className:"react-flow__controls-fitview",onClick:M,title:N["controls.fitView.ariaLabel"],"aria-label":N["controls.fitView.ariaLabel"],children:(0,z.jsx)(lx,{})}),o&&(0,z.jsx)(Ps,{className:"react-flow__controls-interactive",onClick:O,title:N["controls.interactive.ariaLabel"],"aria-label":N["controls.interactive.ariaLabel"],children:g?(0,z.jsx)(ux,{}):(0,z.jsx)(cx,{})}),p]})}$p.displayName="Controls";var Hp=(0,V.memo)($p);function fx({id:e,x:n,y:t,width:o,height:r,style:i,color:s,strokeColor:a,strokeWidth:c,className:u,borderRadius:p,shapeRendering:m,selected:f,onClick:h}){let{background:y,backgroundColor:g}=i||{},w=s||y||g;return(0,z.jsx)("rect",{className:Re(["react-flow__minimap-node",{selected:f},u]),x:n,y:t,rx:p,ry:p,width:o,height:r,style:{fill:w,stroke:a,strokeWidth:c},shapeRendering:m,onClick:h?b=>h(b,e):void 0})}var px=(0,V.memo)(fx),mx=e=>e.nodes.map(n=>n.id),nc=e=>e instanceof Function?e:()=>e;function hx({nodeStrokeColor:e,nodeColor:n,nodeClassName:t="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=px,onClick:s}){let a=_e(mx,Oe),c=nc(n),u=nc(e),p=nc(t),m=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,z.jsx)(z.Fragment,{children:a.map(f=>(0,z.jsx)(wx,{id:f,nodeColorFunc:c,nodeStrokeColorFunc:u,nodeClassNameFunc:p,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:s,shapeRendering:m},f))})}function gx({id:e,nodeColorFunc:n,nodeStrokeColorFunc:t,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:s,NodeComponent:a,onClick:c}){let{node:u,x:p,y:m,width:f,height:h}=_e(y=>{let g=y.nodeLookup.get(e);if(!g)return{node:void 0,x:0,y:0,width:0,height:0};let w=g.internals.userNode,{x:b,y:N}=g.internals.positionAbsolute,{width:v,height:k}=wt(w);return{node:w,x:b,y:N,width:v,height:k}},Oe);return!u||u.hidden||!zl(u)?null:(0,z.jsx)(a,{x:p,y:m,width:f,height:h,style:u.style,selected:!!u.selected,className:o(u),color:n(u),borderRadius:r,strokeColor:t(u),strokeWidth:i,shapeRendering:s,onClick:c,id:u.id})}var wx=(0,V.memo)(gx),yx=(0,V.memo)(hx),bx=200,vx=150,xx=e=>!e.hidden,kx=e=>{let n={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},t=!1;for(let o of e.nodeLookup.values())if(!o.hidden){t=!0;break}return{viewBB:n,boundingRect:t?$l(Mo(e.nodeLookup,{filter:xx}),n):n,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},Gf=(e,n)=>e.x===n.x&&e.y===n.y&&e.width===n.width&&e.height===n.height,Sx=(e,n)=>Gf(e.viewBB,n.viewBB)&&Gf(e.boundingRect,n.boundingRect)&&e.rfId===n.rfId&&e.panZoom===n.panZoom&&e.translateExtent===n.translateExtent&&e.flowWidth===n.flowWidth&&e.flowHeight===n.flowHeight&&e.ariaLabelConfig===n.ariaLabelConfig,Nx="react-flow__minimap-desc";function Vp({style:e,className:n,nodeStrokeColor:t,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:s,nodeComponent:a,bgColor:c,maskColor:u,maskStrokeColor:p,maskStrokeWidth:m,position:f="bottom-right",onClick:h,onNodeClick:y,pannable:g=!1,zoomable:w=!1,ariaLabel:b,inversePan:N,zoomStep:v=1,offsetScale:k=5}){let S=Ae(),C=(0,V.useRef)(null),{boundingRect:T,panZoom:M,viewBB:O,rfId:W,translateExtent:B,flowWidth:Y,flowHeight:U,ariaLabelConfig:_}=_e(kx,Sx),I=e?.width??bx,D=e?.height??vx,R=T.width/I,j=T.height/D,F=Math.max(R,j),X=F*I,J=F*D,Q=k*F,de=T.x-(X-T.width)/2-Q,oe=T.y-(J-T.height)/2-Q,ae=X+Q*2,he=J+Q*2,ee=`${Nx}-${W}`,K=(0,V.useRef)(0),te=(0,V.useRef)();K.current=F,(0,V.useEffect)(()=>{let me=S.getState().panZoom;if(C.current&&me)return te.current=rf({domNode:C.current,panZoom:me,getTransform:()=>S.getState().transform,getViewScale:()=>K.current}),()=>{te.current?.destroy()}},[M]),(0,V.useEffect)(()=>{te.current?.update({translateExtent:B,width:Y,height:U,inversePan:N,pannable:g,zoomStep:v,zoomable:w})},[g,w,N,v,B,Y,U]);let fe=h?me=>{let[ge,Se]=te.current?.pointer(me)||[0,0];h(me,{x:ge,y:Se})}:void 0,ce=(0,V.useCallback)((me,ge)=>{let Se=S.getState().nodeLookup.get(ge).internals.userNode;y?.(me,Se)},[y]),ie=y?ce:void 0,le=b??_["minimap.ariaLabel"];return(0,z.jsx)($s,{position:f,style:{...e,"--xy-minimap-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-background-color-props":typeof u=="string"?u:void 0,"--xy-minimap-mask-stroke-color-props":typeof p=="string"?p:void 0,"--xy-minimap-mask-stroke-width-props":typeof m=="number"?m*F:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof t=="string"?t:void 0,"--xy-minimap-node-stroke-width-props":typeof s=="number"?s:void 0},className:Re(["react-flow__minimap",n]),"data-testid":"rf__minimap",children:(0,z.jsxs)("svg",{width:I,height:D,viewBox:`${de} ${oe} ${ae} ${he}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":ee,ref:C,onClick:fe,children:[le&&(0,z.jsx)("title",{id:ee,children:le}),(0,z.jsx)(yx,{onClick:ie,nodeColor:o,nodeStrokeColor:t,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:s,nodeComponent:a}),(0,z.jsx)("path",{className:"react-flow__minimap-mask",d:`M${de-Q},${oe-Q}h${ae+Q*2}v${he+Q*2}h${-ae-Q*2}z
        M${O.x},${O.y}h${O.width}v${O.height}h${-O.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}Vp.displayName="MiniMap";var l2=(0,V.memo)(Vp),_x=e=>n=>e?`${Math.max(1/n.transform[2],1)}`:void 0,Ex={[kn.Line]:"right",[kn.Handle]:"bottom-right"};function Cx({nodeId:e,position:n,variant:t=kn.Handle,className:o,style:r=void 0,children:i,color:s,minWidth:a=10,minHeight:c=10,maxWidth:u=Number.MAX_VALUE,maxHeight:p=Number.MAX_VALUE,keepAspectRatio:m=!1,resizeDirection:f,autoScale:h=!0,shouldResize:y,onResizeStart:g,onResize:w,onResizeEnd:b}){let N=up(),v=typeof e=="string"?e:N,k=Ae(),S=(0,V.useRef)(null),C=t===kn.Handle,T=_e((0,V.useCallback)(_x(C&&h),[C,h]),Oe),M=(0,V.useRef)(null),O=n??Ex[t];(0,V.useEffect)(()=>{if(!(!S.current||!v))return M.current||(M.current=uf({domNode:S.current,nodeId:v,getStoreItems:()=>{let{nodeLookup:B,transform:Y,snapGrid:U,snapToGrid:_,nodeOrigin:I,domNode:D}=k.getState();return{nodeLookup:B,transform:Y,snapGrid:U,snapToGrid:_,nodeOrigin:I,paneDomNode:D}},onChange:(B,Y)=>{let{triggerNodeChanges:U,nodeLookup:_,parentLookup:I,nodeOrigin:D}=k.getState(),R=[],j={x:B.x,y:B.y},F=_.get(v);if(F&&F.expandParent&&F.parentId){let X=F.origin??D,J=B.width??F.measured.width??0,Q=B.height??F.measured.height??0,de={id:F.id,parentId:F.parentId,rect:{width:J,height:Q,...Bl({x:B.x??F.position.x,y:B.y??F.position.y},{width:J,height:Q},F.parentId,_,X)}},oe=Ts([de],_,I,D);R.push(...oe),j.x=B.x?Math.max(X[0]*J,B.x):void 0,j.y=B.y?Math.max(X[1]*Q,B.y):void 0}if(j.x!==void 0&&j.y!==void 0){let X={id:v,type:"position",position:{...j}};R.push(X)}if(B.width!==void 0&&B.height!==void 0){let J={id:v,type:"dimensions",resizing:!0,setAttributes:f?f==="horizontal"?"width":"height":!0,dimensions:{width:B.width,height:B.height}};R.push(J)}for(let X of Y){let J={...X,type:"position"};R.push(J)}U(R)},onEnd:({width:B,height:Y})=>{let U={id:v,type:"dimensions",resizing:!1,dimensions:{width:B,height:Y}};k.getState().triggerNodeChanges([U])}})),M.current.update({controlPosition:O,boundaries:{minWidth:a,minHeight:c,maxWidth:u,maxHeight:p},keepAspectRatio:m,resizeDirection:f,onResizeStart:g,onResize:w,onResizeEnd:b,shouldResize:y}),()=>{M.current?.destroy()}},[O,a,c,u,p,m,g,w,b,y]);let W=O.split("-");return(0,z.jsx)("div",{className:Re(["react-flow__resize-control","nodrag",...W,t,o]),ref:S,style:{...r,scale:T,...s&&{[C?"backgroundColor":"borderColor"]:s}},children:i})}var c2=(0,V.memo)(Cx);var zp=`/* this gets exported as style.css and can be used for the default theming */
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
`;var Bp=`/* DSH Workflow Canvas \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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

.wfc-classifier-editor {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wfc-classifier-editor > .wfc-inspector-hint {
  margin: 0;
}

.wfc-classifier-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.wfc-classifier-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 7px;
  border: 1px solid var(--wfc-border);
  border-radius: 7px;
  background: var(--wfc-surface-2);
}

.wfc-classifier-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.wfc-classifier-head > strong {
  color: var(--wfc-muted);
  font-size: 10px;
  font-weight: 600;
}

.wfc-classifier-actions {
  display: flex;
  align-items: center;
  gap: 2px;
}

.wfc-classifier-actions .wfc-btn {
  padding: 1px 5px;
  font-size: 10px;
  line-height: 1.3;
}

.wfc-classifier-field {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.wfc-classifier-field > span {
  color: var(--wfc-muted);
  font-size: 10px;
}

.wfc-field .wfc-classifier-field > input,
.wfc-field .wfc-classifier-field > textarea {
  min-height: 0;
  padding: 4px 6px;
  font-size: 11px;
}

.wfc-field .wfc-classifier-field > textarea {
  min-height: 44px;
}

.wfc-classifier-classes > small {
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
`;var jp=["start","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent","question-classifier","knowledge-retrieval"],Fp=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],Kp=["system","user","assistant"];var qp=["llm","http","code","agent"],Up=["string","number","boolean","object","array[string]","array[number]","array[boolean]","array[object]","array[file]"],Rt={maxRetries:3,retryIntervalMs:1e3,backoffMultiplier:2,backoffMaxIntervalMs:1e4},Yp=["string","number","integer","boolean","object","file","array[string]","array[number]","array[object]","array[boolean]","array[file]"],Wp=["GET","POST","PUT","PATCH","DELETE","HEAD"],Ax="0.2.0";function zs(e){if(Array.isArray(e.promptMessages)&&e.promptMessages.length>0)return e.promptMessages.map(o=>({role:o.role,text:o.text,...o.editionType?{editionType:o.editionType}:{},...o.jinja2Text!==void 0?{jinja2Text:o.jinja2Text}:{}}));let n=[];typeof e.systemPrompt=="string"&&e.systemPrompt.trim()!==""&&n.push({role:"system",text:e.systemPrompt});let t=typeof e.prompt=="string"&&e.prompt.trim()!==""?e.prompt:"{{input}}";return n.push({role:"user",text:t}),n}function Xp(e){if(typeof e!="string"||e.trim()==="")return[];try{let n=JSON.parse(e);if(n===null||typeof n!="object"||Array.isArray(n))return[];let t=n.properties;return t===null||typeof t!="object"||Array.isArray(t)?[]:Object.keys(t).slice(0,50)}catch{return[]}}function Jp(){return{version:Ax,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u8F93\u51FA"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}function ac(e){return e==="llm"||e==="agent"?[{key:"text",type:"string",value:""}]:e==="http"?[{key:"text",type:"string",value:""},{key:"status",type:"number",value:"0"},{key:"headers",type:"object",value:"{}"}]:[]}var l=require("react/jsx-runtime"),Vr="workflowCanvas",lc="workflow-canvas",Zp="application/workflow-canvas-node",Qp=JSON.stringify({type:"object",properties:{result:{type:"string",description:"Model result"}},required:["result"],additionalProperties:!1},null,2),em=qp,Ix=Up.filter(e=>e!=="array[file]");function Bs(e,n,t,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(t,Math.max(n,Math.round(r)))}function tm(e,n,t,o){let r=Number(e);return e.trim()===""||!Number.isFinite(r)?o:Math.min(t,Math.max(n,r))}var Dx=/^[A-Za-z_][A-Za-z0-9_]*$/;function Un(e,n,t="MODEL_VAR"){let o=e.replace(/[^A-Za-z0-9_]/g,"_").trim().slice(0,80);o===""&&(o=t),/^[0-9]/.test(o)&&(o=`_${o}`.slice(0,80)),(o===""||!Dx.test(o))&&(o=t);let r=o,i=2;for(;n.has(r);)r=`${o}_${i}`,i+=1;return r}function Ox(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}var Px=/\{\{\s*#\s*context\s*#\s*\}\}/;function Lx(e,n,t){let o=/(\{\{[\s\S]*?\}\}|\{%[\s\S]*?%\}|\{#[\s\S]*?#\})/g,r=new RegExp(`\\b${Ox(n)}\\b`,"g");return e.replace(o,i=>i.replace(r,t))}var rm=(0,L.createContext)({}),cc={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.knowledge":"\u77E5\u8BC6\u5E93","toolbar.modelVars":"\u6A21\u578B\u53D8\u91CF","toolbar.modelVarsTitle":"\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\uFF08LLM \u7C7B\u578B\uFF09","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.duplicate":"\u590D\u5236","toolbar.duplicateConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u5C06\u590D\u5236\u5DF2\u4FDD\u5B58\u7248\u672C\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.questionClassifier":"\u95EE\u9898\u5206\u7C7B\u5668","palette.end":"\u8F93\u51FA","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.questionClassifierDesc":"\u7528 LLM \u5C06\u8F93\u5165\u5206\u5230\u9884\u8BBE\u7C7B\u522B","palette.endDesc":"\u5C06\u5DE5\u4F5C\u6D41\u7ED3\u679C\u8FD4\u56DE\u7ED9\u8C03\u7528\u8005","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u70B9\u51FB\u6216\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","palette.clickHint":"\u70B9\u51FB\u6DFB\u52A0\u6216\u62D6\u62FD\u5230\u753B\u5E03","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.promptMessages":"\u63D0\u793A\u6D88\u606F","inspector.promptMessagesHint":"\u6BCF\u6761\u6D88\u606F\u90FD\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u7CFB\u7EDF\u6D88\u606F\u901A\u5E38\u653E\u5728\u6700\u524D\u9762\u3002","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"\u5207\u6362\u6B64\u6D88\u606F\u7684\u6A21\u677F\u6A21\u5F0F\uFF08\u666E\u901A\u6587\u672C / Jinja2\uFF09","inspector.jinja2ModeHint":"Jinja2 \u6A21\u677F\uFF08Nunjucks \u65B9\u8A00\uFF09\u4F7F\u7528\u6620\u5C04\u7684\u8F93\u5165\u53D8\u91CF\uFF1B\u5F00\u542F\u540E\u672C\u6D88\u606F\u6539\u7528 Jinja2 \u6E32\u67D3\u3002","inspector.jinja2Placeholder":"\u4F8B\u5982\uFF1A{% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 \u8F93\u5165\u53D8\u91CF","inspector.jinja2VarsHint":"\u628A\u5DE5\u4F5C\u6D41\u4E2D\u7684\u503C\u6620\u5C04\u4E3A Jinja2 \u53D8\u91CF\uFF0C\u6A21\u677F\u7528 {{ name }} \u5F15\u7528\u3002\u503C\u9700\u662F\u5355\u4E2A\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09\uFF1BJSON \u6570\u7EC4/\u5BF9\u8C61\u4F1A\u81EA\u52A8\u89E3\u6790\u3002\u6A21\u677F\u53EA\u80FD\u770B\u5230\u8FD9\u4E9B\u6620\u5C04\u53D8\u91CF\uFF08\u4E0D\u76F4\u63A5\u63D0\u4F9B input/nodes/vars\uFF09\uFF1B\u91CD\u547D\u540D\u53D8\u91CF\u4F1A\u540C\u6B65\u66FF\u6362\u6A21\u677F\u4E2D\u7684\u53D8\u91CF\u540D\u3002","inspector.jinja2VarName":"\u53D8\u91CF\u540D","inspector.jinja2VarValue":"\u5F15\u7528","inspector.jinja2VarNamePlaceholder":"\u4F8B\u5982 items","inspector.jinja2VarValuePlaceholder":"\u4F8B\u5982 {{input}}","inspector.jinja2AddVar":"+ \u6DFB\u52A0\u8F93\u5165\u53D8\u91CF","inspector.jinja2RemoveVar":"\u5220\u9664","inspector.jinja2NoVars":"\u5C1A\u672A\u6620\u5C04\u8F93\u5165\u53D8\u91CF\uFF1B\u6A21\u677F\u53EA\u80FD\u4F7F\u7528\u5E38\u91CF\u3002","inspector.context":"\u4E0A\u4E0B\u6587","inspector.contextEnabled":"\u542F\u7528\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextVariable":"\u4E0A\u4E0B\u6587\u53D8\u91CF","inspector.contextPlaceholder":"\u4F8B\u5982 {{#nodes.knowledge_1.result#}}","inspector.contextHint":"\u9009\u62E9\u4E00\u4E2A\u4E0A\u6E38\u53D8\u91CF\u4F5C\u4E3A\u4E0A\u4E0B\u6587\uFF08\u5982\u77E5\u8BC6\u68C0\u7D22\u7684 result/text\uFF09\uFF1B\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u7684 {{#context#}} \u4F1A\u88AB\u66FF\u6362\u4E3A\u8BE5\u503C\u3002Jinja2 \u6D88\u606F\u4E0D\u4F1A\u81EA\u52A8\u66FF\u6362\uFF0C\u8BF7\u5728\u8F93\u5165\u53D8\u91CF\u4E2D\u663E\u5F0F\u6620\u5C04\u3002","inspector.contextInsert":"\u5728\u6700\u540E\u4E00\u6761\u666E\u901A\u7528\u6237\u6D88\u606F\u4E2D\u63D2\u5165 {{#context#}}","inspector.contextNotUsed":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u666E\u901A\u63D0\u793A\u6D88\u606F\u4E2D\u6CA1\u6709 {{#context#}}\uFF1B\u4E0A\u4E0B\u6587\u4E0D\u4F1A\u8FDB\u5165\u63D0\u793A\u8BCD\uFF0C\u5F15\u7528\u6765\u6E90\u4ECD\u4F1A\u8F93\u51FA\u3002","inspector.contextPlaceholderDisabled":"\u63D0\u793A\u8BCD\u5305\u542B {{#context#}}\uFF0C\u4F46\u4E0A\u4E0B\u6587\u672A\u542F\u7528\uFF1B\u6E32\u67D3\u65F6\u4F1A\u66FF\u6362\u4E3A\u7A7A\u6587\u672C\u3002","inspector.contextMissingVariable":"\u5DF2\u542F\u7528\u4E0A\u4E0B\u6587\uFF0C\u4F46\u672A\u586B\u5199\u53D8\u91CF\uFF1B\u5C06\u6309\u7A7A\u4E0A\u4E0B\u6587\u6E32\u67D3\u3002","inspector.contextCitationsHint":"\u82E5\u4E0A\u4E0B\u6587\u5F15\u7528\u77E5\u8BC6\u68C0\u7D22\u8282\u70B9\uFF0C\u5176 sources \u4F1A\u5199\u5165 LLM \u7684 citations \u5B57\u6BB5\uFF0C\u5E76\u5728\u8FD0\u884C\u7ED3\u679C\u4E2D\u663E\u793A\u5F15\u7528\u6765\u6E90\u3002","inspector.vision":"\u89C6\u89C9\uFF08\u56FE\u7247\u8F93\u5165\uFF09","inspector.visionEnabled":"\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF08\u89C6\u89C9\uFF09","inspector.visionPaths":"\u672C\u5730\u56FE\u7247\u8DEF\u5F84\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09","inspector.visionPlaceholder":"\u4F8B\u5982 C:\\images\\chart.png","inspector.visionHint":"\u8FD0\u884C\u65F6\u8BFB\u53D6\u672C\u5730\u56FE\u7247\u5E76\u4F5C\u4E3A DSH \u56FE\u7247\u5185\u5BB9\u53D1\u9001\uFF1B\u652F\u6301 PNG/JPEG/WebP/GIF\uFF0C\u6700\u591A 8 \u5F20\u3002Dify \u6587\u4EF6\u53D8\u91CF\u4E0D\u8FC1\u79FB\uFF0C\u8FD9\u91CC\u4F7F\u7528\u672C\u5730\u8DEF\u5F84\uFF1B\u6587\u672C\u6A21\u578B\u4F1A\u7531 DSH \u81EA\u52A8\u964D\u7EA7\u4E3A\u5360\u4F4D\u6587\u672C\u3002","inspector.visionEmpty":"\u5DF2\u542F\u7528\u56FE\u7247\u8F93\u5165\uFF0C\u4F46\u672A\u586B\u5199\u56FE\u7247\u8DEF\u5F84\uFF1B\u672C\u6B21\u8FD0\u884C\u4E0D\u4F1A\u53D1\u9001\u56FE\u7247\u3002","inspector.visionDetail":"\u56FE\u7247\u7EC6\u8282","inspector.visionDetailHigh":"\u9AD8","inspector.visionDetailLow":"\u4F4E","inspector.visionDetailHint":"Dify \u517C\u5BB9\u5B57\u6BB5\uFF1B\u5F53\u524D DSH \u7531\u9644\u4EF6\u670D\u52A1\u81EA\u52A8\u5904\u7406\u8BF7\u6C42\u5C3A\u5BF8\uFF0C\u4E0D\u6539\u53D8\u8FD0\u884C\u65F6\u884C\u4E3A\u3002","inspector.messageRole":"\u6D88\u606F\u89D2\u8272","inspector.roleSystem":"\u7CFB\u7EDF","inspector.roleUser":"\u7528\u6237","inspector.roleAssistant":"\u52A9\u624B","inspector.addMessage":"+ \u6DFB\u52A0\u6D88\u606F","inspector.addSystem":"+ \u7CFB\u7EDF","inspector.addUser":"+ \u7528\u6237","inspector.addAssistant":"+ \u52A9\u624B","inspector.moveMessageUp":"\u4E0A\u79FB","inspector.moveMessageDown":"\u4E0B\u79FB","inspector.removeMessage":"\u5220\u9664","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u8F93\u51FA\u300D\u8282\u70B9\u5C06\u914D\u7F6E\u7684\u53D8\u91CF\u5199\u5165\u7ED3\u679C outputs\uFF1B\u672A\u914D\u7F6E\u53D8\u91CF\u65F6\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.outputs":"\u8F93\u51FA\u53D8\u91CF","inspector.outputsHint":"\u914D\u7F6E\u540E\u8FD0\u884C\u7ED3\u679C\u7684 outputs \u4F1A\u5305\u542B\u8FD9\u4E9B\u952E\uFF1B\u53D8\u91CF\u540D\u5FC5\u987B\u5728\u6574\u4E2A\u5DE5\u4F5C\u6D41\u5185\u552F\u4E00\u3002\u7559\u7A7A\u65F6\u4FDD\u6301\u65E7\u7248\u884C\u4E3A\uFF0C\u76F4\u63A5\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.outputVariableName":"\u53D8\u91CF\u540D","inspector.outputVariableValue":"\u6570\u636E\u6765\u6E90","inspector.outputVariableType":"\u7C7B\u578B","inspector.outputAddVariable":"+ \u6DFB\u52A0\u8F93\u51FA\u53D8\u91CF","inspector.outputRemoveVariable":"\u5220\u9664","inspector.outputMoveUp":"\u4E0A\u79FB","inspector.outputMoveDown":"\u4E0B\u79FB","inspector.outputEmpty":"\u5C1A\u672A\u914D\u7F6E\u8F93\u51FA\u53D8\u91CF\uFF1B\u8FD0\u884C\u65F6\u900F\u4F20\u4E0A\u6E38\u6587\u672C\u3002","inspector.classifierHint":"\u8FD0\u884C\u65F6\u8C03\u7528\u6A21\u578B\uFF0C\u4ECE\u4E0B\u5217\u5206\u7C7B\u4E2D\u9009\u62E9\u4E00\u4E2A\u5E76\u53EA\u8D70\u8BE5\u5206\u7C7B\u7684\u51FA\u7EBF\u3002\u4E0B\u6E38\u8F93\u5165\u4E3A class_name\uFF1B\u53EF\u7528\u53D8\u91CF\uFF1Aclass_name\u3001class_label\u3001class_id\u3001usage\u3002\u6BCF\u4E2A\u5206\u7C7B\u90FD\u8981\u8FDE\u63A5\u4E00\u6761\u51FA\u7EBF\uFF0C\u672A\u8FDE\u63A5\u65F6\u547D\u4E2D\u4F1A\u62A5\u9519\u3002","inspector.classifierQuery":"\u8F93\u5165\u53D8\u91CF","inspector.classifierQueryHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.<field>#}}\u3001{{#vars.<name>#}}\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.classifierInstruction":"\u5206\u7C7B\u6307\u4EE4\uFF08\u53EF\u9009\uFF09","inspector.classifierInstructionHint":"\u8865\u5145\u5224\u65AD\u89C4\u5219\uFF0C\u53EF\u5F15\u7528\u53D8\u91CF\uFF1B\u4F1A\u968F\u5206\u7C7B\u5217\u8868\u4E00\u8D77\u4EA4\u7ED9\u6A21\u578B\u3002","inspector.classifierClasses":"\u5206\u7C7B","inspector.classifierClassesHint":"\u7C7B\u522B\u63CF\u8FF0\u7528\u4E8E\u63D0\u793A\u6A21\u578B\u5E76\u4F5C\u4E3A class_name \u8F93\u51FA\uFF1B\u5206\u652F\u6807\u7B7E\u7528\u4E8E\u754C\u9762\u548C class_label \u8F93\u51FA\u3002\u6BCF\u4E2A\u5206\u7C7B\u7684 id \u662F\u4E00\u6761\u51FA\u7EBF\uFF0C\u5220\u9664\u5206\u7C7B\u4F1A\u540C\u65F6\u5220\u9664\u5176\u8FDE\u7EBF\u3002","inspector.classifierClassLabel":"\u5206\u652F\u6807\u7B7E","inspector.classifierClassLabelPlaceholder":"\u4F8B\u5982\uFF1A\u6570\u5B66","inspector.classifierClassName":"\u7C7B\u522B\u63CF\u8FF0","inspector.classifierClassNamePlaceholder":"\u63CF\u8FF0\u8BE5\u5206\u7C7B\u9002\u7528\u7684\u8F93\u5165\uFF0C\u4F8B\u5982\uFF1A\u6570\u5B66\u8BA1\u7B97\u6216\u903B\u8F91\u95EE\u9898","inspector.classifierAddClass":"+ \u6DFB\u52A0\u5206\u7C7B","inspector.classifierRemoveClass":"\u5220\u9664","inspector.classifierMoveUp":"\u4E0A\u79FB","inspector.classifierMoveDown":"\u4E0B\u79FB","inspector.classifierDefaultLabel":"\u5206\u7C7B","inspector.classifierModelHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u8BBE\u7F6E\u6A21\u578B\u3001\u6E29\u5EA6\u3001\u6700\u5927 Token \u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","inspector.runSingle":"\u4EC5\u8FD0\u884C\u8282\u70B9","inspector.runSingleHint":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF0C\u4E0D\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF1B\u624B\u52A8\u63D0\u4F9B\u8F93\u5165\uFF0C\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.singleOutput":"\u4EC5\u8FD0\u884C\u8282\u70B9","run.singleHint":"\u4EC5\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF08\u672A\u6267\u884C\u4E0A\u6E38/\u4E0B\u6E38\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","single.title":"\u4EC5\u8FD0\u884C\u8282\u70B9","single.desc":"\u53EA\u6267\u884C\u5F53\u524D\u8282\u70B9\uFF1B\u4E0D\u4F1A\u8FD0\u884C\u4E0A\u6E38\u6216\u4E0B\u6E38\u8282\u70B9\u3002","single.input":"\u8F93\u5165\uFF08\u4F5C\u4E3A\u8BE5\u8282\u70B9\u7684 input\uFF09","single.note":"\u4E0A\u6E38\u8282\u70B9\u8F93\u51FA\u4E0E\u53D8\u91CF\u4E0A\u4E0B\u6587\u4E3A\u7A7A\uFF1B\u5F15\u7528\u4E0A\u6E38\u8282\u70B9\u6216\u53D8\u91CF\u7684\u6A21\u677F\u53EF\u80FD\u62A5\u9519\u3002","single.run":"\u8FD0\u884C","single.cancel":"\u53D6\u6D88","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","kb.title":"\u77E5\u8BC6\u5E93","kb.subtitle":"\u672C\u5730\u6587\u6863 \xB7 \u5206\u5757 \xB7 BM25 \u8BCD\u6CD5\u68C0\u7D22\uFF08v1\uFF09","kb.refresh":"\u5237\u65B0","kb.close":"\u5173\u95ED","kb.name":"\u540D\u79F0","kb.description":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","kb.create":"\u65B0\u5EFA\u77E5\u8BC6\u5E93","kb.empty":"\u8FD8\u6CA1\u6709\u77E5\u8BC6\u5E93\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u3002","kb.selectHint":"\u9009\u62E9\u5DE6\u4FA7\u7684\u77E5\u8BC6\u5E93\u67E5\u770B\u6587\u6863\u4E0E\u68C0\u7D22\u6D4B\u8BD5\u3002","kb.documents":"\u6587\u6863","kb.addDoc":"\u6DFB\u52A0\u6587\u6863","kb.docTitle":"\u6587\u6863\u6807\u9898\uFF08\u53EF\u9009\uFF09","kb.docText":"\u6587\u6863\u5185\u5BB9\uFF08\u7EAF\u6587\u672C\uFF09","kb.docTitlePlaceholder":"\u4F8B\u5982\uFF1A\u4EA7\u54C1\u8BF4\u660E","kb.docTextPlaceholder":"\u7C98\u8D34\u8981\u5165\u5E93\u7684\u7EAF\u6587\u672C\u5185\u5BB9\u2026","kb.docAdd":"\u6DFB\u52A0\u6587\u6863","kb.docDelete":"\u5220\u9664","kb.docDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u6587\u6863\uFF1F","kb.kbDelete":"\u5220\u9664\u77E5\u8BC6\u5E93","kb.kbDeleteConfirm":"\u786E\u5B9A\u5220\u9664\u8BE5\u77E5\u8BC6\u5E93\u53CA\u5176\u5168\u90E8\u6587\u6863\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","kb.chunks":"\u5757","kb.noDocs":"\u6682\u65E0\u6587\u6863","kb.testTitle":"\u68C0\u7D22\u6D4B\u8BD5","kb.query":"\u67E5\u8BE2","kb.queryPlaceholder":"\u8F93\u5165\u8981\u68C0\u7D22\u7684\u95EE\u9898\u6216\u5173\u952E\u8BCD\u2026","kb.topK":"Top K","kb.search":"\u68C0\u7D22","kb.searching":"\u68C0\u7D22\u4E2D\u2026","kb.noHits":"\u6CA1\u6709\u547D\u4E2D\u7ED3\u679C","kb.score":"\u5F97\u5206","kb.totalChunks":"\u603B\u5757\u6570","kb.loading":"\u52A0\u8F7D\u4E2D\u2026","kb.nameRequired":"\u8BF7\u8F93\u5165\u77E5\u8BC6\u5E93\u540D\u79F0","kb.textRequired":"\u8BF7\u8F93\u5165\u6587\u6863\u5185\u5BB9","kb.queryRequired":"\u8BF7\u8F93\u5165\u67E5\u8BE2\u5185\u5BB9","kb.pickFile":"\u8BFB\u53D6\u6587\u672C\u6587\u4EF6","kb.pickFileHint":"\u652F\u6301 .txt / .md / .json / .csv / .log\uFF08\u2264300,000 \u5B57\u7B26\uFF09","kb.fileEmpty":"\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A","kb.fileTooLarge":"\u6587\u4EF6\u8D85\u8FC7 300,000 \u5B57\u7B26\u4E0A\u9650","kb.fileReadFailed":"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.reasoning":"\u63A8\u7406\u8FC7\u7A0B","run.citations":"\u5F15\u7528\u6765\u6E90","run.classBranch":"\u5206\u7C7B","run.outputs":"\u8F93\u51FA\u53D8\u91CF","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.nodeError":"\u5F02\u5E38","run.retrying":"\u91CD\u8BD5\u4E2D","run.retries":"\u91CD\u8BD5","run.fallbackDefault":"\u9ED8\u8BA4\u503C","run.fallbackFailBranch":"\u5F02\u5E38\u5206\u652F","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.runningSingle":"\u6B63\u5728\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.ranSingle":"\u5DF2\u5355\u72EC\u8FD0\u884C\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","palette.section.knowledge":"\u77E5\u8BC6\u5E93","palette.knowledge":"\u77E5\u8BC6\u68C0\u7D22","palette.knowledgeDesc":"\u4ECE\u672C\u5730\u77E5\u8BC6\u5E93\u68C0\u7D22\u76F8\u5173\u6587\u6863\u5757","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.modelVariableMode":"\u4F7F\u7528\u5DE5\u4F5C\u6D41\u73AF\u5883\u53D8\u91CF\u6A21\u578B\uFF08\u5171\u4EAB\uFF09","inspector.modelVariable":"\u6A21\u578B\u53D8\u91CF","inspector.modelVariableMissingOption":"\u7F3A\u5C11\u53D8\u91CF","inspector.modelVariableMissingHint":"\u5F15\u7528\u7684\u6A21\u578B\u53D8\u91CF\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5728\u300C\u6A21\u578B\u53D8\u91CF\u300D\u9762\u677F\u4E2D\u521B\u5EFA\u6216\u91CD\u65B0\u9009\u62E9\u3002","inspector.modelVariableBound":"\u751F\u6548\u6A21\u578B\uFF1A","inspector.modelVariableParamsOverride":"\u53C2\u6570\u6765\u81EA\u53D8\u91CF","inspector.modelVariableParamsOverrideHint":"\u8BE5\u6A21\u578B\u53D8\u91CF\u5DF2\u914D\u7F6E completion \u53C2\u6570\uFF0C\u8282\u70B9\u7EA7\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\u5C06\u88AB\u5FFD\u7565\u3002","inspector.modelVariableHint":"\u6A21\u578B\u53D8\u91CF\u7531\u591A\u4E2A LLM \u8282\u70B9\u5171\u4EAB\uFF1B\u4FEE\u6539\u540E\u6240\u6709\u5F15\u7528\u8282\u70B9\u4F1A\u4E00\u8D77\u66F4\u65B0\u3002\u672A\u914D\u7F6E completion \u53C2\u6570\u65F6\uFF0C\u8282\u70B9\u7684\u6E29\u5EA6/Token/\u63A8\u7406\u5F3A\u5EA6\u4ECD\u4F5C\u4E3A\u56DE\u9000\u3002","inspector.manageModelVariables":"\u7BA1\u7406\u6A21\u578B\u53D8\u91CF","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","inspector.separateReasoning":"\u542F\u7528 <think> \u63A8\u7406\u6807\u7B7E\u5206\u79BB","inspector.separateReasoningHint":"\u5F00\u542F\u540E\uFF0C<think>\u2026</think> \u5185\u5BB9\u4ECE text \u79FB\u5165 reasoning_content\uFF1BDSH \u539F\u751F reasoning \u59CB\u7EC8\u5355\u72EC\u8F93\u51FA\u3002","inspector.llmParamsHint":"DSH LLM \u670D\u52A1\u5F53\u524D\u652F\u6301 temperature\u3001max_tokens\u3001reasoning_effort\uFF1Btop_p\u3001\u9891\u7387\u60E9\u7F5A\u3001\u5B58\u5728\u60E9\u7F5A\u3001stop \u76EE\u524D\u4E0D\u53EF\u7528\u3002","inspector.structuredOutput":"\u542F\u7528\u7ED3\u6784\u5316\u8F93\u51FA","inspector.structuredOutputHint":"DSH \u5F53\u524D\u6CA1\u6709\u539F\u751F response_format\uFF1A\u542F\u7528\u540E\u4F1A\u628A JSON Schema \u52A0\u5165\u63D0\u793A\u8BCD\uFF0C\u5E76\u5BF9\u6A21\u578B\u8F93\u51FA\u505A JSON \u89E3\u6790\u4E0E Schema \u6821\u9A8C\uFF1B\u4E0D\u7B26\u5408\u65F6\u8282\u70B9\u5931\u8D25\u3002","inspector.schemaFields":"\u5B57\u6BB5","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI \u751F\u6210","inspector.schemaAiHint":"\u7528\u81EA\u7136\u8BED\u8A00\u63CF\u8FF0\u9700\u8981\u8F93\u51FA\u7684\u5B57\u6BB5\u3001\u7C7B\u578B\u548C\u5FC5\u586B\u9879\uFF0C\u7531\u5F53\u524D LLM \u8282\u70B9\u6A21\u578B\uFF08\u672A\u6307\u5B9A\u5219\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\uFF09\u751F\u6210 JSON Schema\uFF1B\u751F\u6210\u7ED3\u679C\u4F1A\u66FF\u6362\u5F53\u524D Schema\u3002","inspector.schemaAiPlaceholder":"\u4F8B\u5982\uFF1A\u63D0\u53D6\u4EA7\u54C1\u8BC4\u8BBA\u7684\u60C5\u611F\uFF08positive/negative/neutral\uFF09\u3001\u7F6E\u4FE1\u5EA6 0\u20131 \u548C\u7B80\u77ED\u6458\u8981\u3002","inspector.schemaAiDescription":"Schema \u9700\u6C42\u63CF\u8FF0","inspector.schemaAiGenerate":"\u751F\u6210 JSON Schema","inspector.schemaAiGenerating":"\u751F\u6210\u4E2D\u2026","inspector.schemaAiDescriptionRequired":"\u8BF7\u5148\u63CF\u8FF0\u60F3\u8981\u8F93\u51FA\u7684\u5B57\u6BB5","inspector.schemaAiResultHint":"\u751F\u6210\u540E\u4F1A\u81EA\u52A8\u5207\u6362\u5230 JSON Schema \u9875\uFF0C\u53EF\u7EE7\u7EED\u4FEE\u6539\uFF1B\u4E5F\u53EF\u4EE5\u5207\u56DE\u300C\u5B57\u6BB5\u300D\u9875\u8C03\u6574\u9876\u5C42\u5B57\u6BB5\u3002","inspector.schemaAddField":"+ \u6DFB\u52A0\u5B57\u6BB5","inspector.schemaRemoveField":"\u5220\u9664","inspector.schemaFieldName":"\u5B57\u6BB5\u540D","inspector.schemaFieldType":"\u7C7B\u578B","inspector.schemaFieldDescription":"\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09","inspector.schemaFieldRequired":"\u5FC5\u586B","inspector.schemaFieldEnumValues":"\u679A\u4E3E\u503C\uFF08\u9017\u53F7\u5206\u9694\uFF09","inspector.schemaEmpty":"\u5C1A\u672A\u914D\u7F6E Schema","inspector.schemaInvalidPrefix":"Schema \u4E0D\u5408\u6CD5\uFF1A","inspector.schemaMustObject":"Schema \u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61","inspector.schemaFieldsUnsupported":"\u5F53\u524D Schema \u65E0\u6CD5\u7528\u5B57\u6BB5\u7F16\u8F91\u5668\u5C55\u793A\uFF08\u6839\u9700\u4E3A object \u4E14 properties \u4E3A\u5BF9\u8C61\uFF09\uFF0C\u8BF7\u5728 JSON Schema \u4E2D\u7F16\u8F91\u3002","inspector.structuredOutputResultHint":"\u8FD0\u884C\u6210\u529F\u540E\uFF0C\u6821\u9A8C\u540E\u7684 JSON \u4F5C\u4E3A text \u4E0E structured_output \u5B57\u6BB5\u8F93\u51FA\uFF1B\u9876\u5C42\u5B57\u6BB5\u53EF\u7528 {{#nodes.<id>.structured_output.<field>#}} \u5F15\u7528\u3002","inspector.errorHandling":"\u5F02\u5E38\u5904\u7406","inspector.errorHandlingHint":"\u91CD\u8BD5\u8017\u5C3D\u540E\u6309\u7B56\u7565\u7EE7\u7EED\uFF1B\u5F02\u5E38\u5206\u652F\u9700\u8981\u4ECE\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002","inspector.retryOnFailure":"\u5931\u8D25\u65F6\u91CD\u8BD5","inspector.retryMax":"\u6700\u5927\u91CD\u8BD5\u6B21\u6570\uFF081\u201310\uFF09","inspector.retryInterval":"\u91CD\u8BD5\u95F4\u9694\uFF08\u6BEB\u79D2\uFF0C100\u20135000\uFF09","inspector.retryBackoff":"\u6307\u6570\u9000\u907F","inspector.retryBackoffHint":"\u5F00\u542F\u540E\u6BCF\u6B21\u91CD\u8BD5\u7684\u7B49\u5F85\u65F6\u95F4\u6309\u9000\u907F\u4E58\u6570\u9012\u589E\uFF0C\u5E76\u53D7\u6700\u5927\u95F4\u9694\u9650\u5236\uFF1B\u5173\u95ED\u65F6\u4F7F\u7528\u56FA\u5B9A\u95F4\u9694\u3002","inspector.retryMultiplier":"\u9000\u907F\u4E58\u6570\uFF081\u201310\uFF09","inspector.retryMaxInterval":"\u6700\u5927\u9000\u907F\u95F4\u9694\uFF08\u6BEB\u79D2\uFF09","inspector.retryHint":"\u4EC5\u7F51\u7EDC\u3001\u6A21\u578B\u670D\u52A1\u3001\u8D85\u65F6\u4E0E 5xx \u7B49\u77AC\u65F6\u5931\u8D25\u4F1A\u81EA\u52A8\u91CD\u8BD5\uFF1B\u53D6\u6D88\u548C\u786E\u5B9A\u6027\u914D\u7F6E\u9519\u8BEF\u4E0D\u91CD\u8BD5\u3002","inspector.errorStrategy":"\u5F02\u5E38\u5904\u7406\u7B56\u7565","inspector.errorStrategyNone":"\u4E2D\u65AD\u8FD0\u884C\uFF08\u9ED8\u8BA4\uFF09","inspector.errorStrategyDefault":"\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED","inspector.errorStrategyFailBranch":"\u8D70\u5F02\u5E38\u5206\u652F","inspector.defaultValues":"\u5931\u8D25\u65F6\u7684\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValuesHint":"\u4EC5\u7B56\u7565\u4E3A\u300C\u4F7F\u7528\u9ED8\u8BA4\u503C\u7EE7\u7EED\u300D\u65F6\u751F\u6548\uFF1Btext \u4F5C\u4E3A\u4E0B\u4E00\u8282\u70B9\u7684\u8F93\u5165\uFF0C\u5176\u5B83\u5B57\u6BB5\u901A\u8FC7 {{#nodes.<id>.<\u5B57\u6BB5>#}} \u5F15\u7528\u3002","inspector.defaultValueAdd":"+ \u6DFB\u52A0\u9ED8\u8BA4\u8F93\u51FA","inspector.defaultValueRemove":"\u5220\u9664","inspector.defaultValueKey":"\u8F93\u51FA\u5B57\u6BB5","inspector.defaultValueType":"\u7C7B\u578B","inspector.defaultValueValue":"\u9ED8\u8BA4\u503C","inspector.defaultValueKeyPlaceholder":"\u5B57\u6BB5\u540D","inspector.failBranchHint":"\u8BF7\u628A\u8282\u70B9\u4E0B\u65B9\u7684\u300C\u5F02\u5E38\u300D\u51FA\u53E3\u8FDE\u63A5\u5230\u5904\u7406\u8282\u70B9\u3002\u53D1\u751F\u5931\u8D25\u65F6\uFF0C\u8BE5\u8282\u70B9\u4F1A\u8F93\u51FA error_message\uFF08\u9519\u8BEF\u4FE1\u606F\uFF09\u548C error_type\uFF08\u9519\u8BEF\u4EE3\u7801\uFF09\uFF0C\u5E76\u6CBF\u5F02\u5E38\u5206\u652F\u7EE7\u7EED\u3002","inspector.defaultValueErrorsHint":"\u5931\u8D25\u65F6\u8FD8\u4F1A\u81EA\u52A8\u8F93\u51FA error_message \u4E0E error_type\uFF1B\u9ED8\u8BA4\u503C\u7684\u7C7B\u578B\u4FE1\u606F\u4F1A\u4FDD\u7559\u5728 Dify DSL \u4E2D\u3002","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002","env.title":"\u6A21\u578B\u53D8\u91CF\uFF08\u73AF\u5883\u53D8\u91CF LLM \u7C7B\u578B\uFF09","env.subtitle":"\u591A\u4E2A LLM \u8282\u70B9\u53EF\u5F15\u7528\u540C\u4E00\u4E2A\u53D8\u91CF\uFF1B\u4FEE\u6539\u53D8\u91CF\u540E\u5F15\u7528\u8282\u70B9\u5171\u4EAB\u65B0\u6A21\u578B\u3002\u5F53\u524D\u4EC5\u652F\u6301 LLM \u7C7B\u578B\u3002","env.empty":"\u8FD8\u6CA1\u6709\u6A21\u578B\u53D8\u91CF","env.new":"+ \u65B0\u5EFA\u6A21\u578B\u53D8\u91CF","env.name":"\u53D8\u91CF\u540D","env.namePlaceholder":"\u4F8B\u5982 SHARED_MODEL","env.nameHint":"\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF1B\u6539\u540D\u4F1A\u81EA\u52A8\u540C\u6B65\u5F15\u7528\u5B83\u7684\u8282\u70B9\u3002","env.model":"\u6A21\u578B\uFF08provider / model\uFF09","env.modelPlaceholder":"\u9009\u62E9 DSH \u6A21\u578B","env.modelMissing":"\u8BF7\u9009\u62E9 provider/model\uFF08\u5F53\u524D\u4E3A\u7A7A\uFF09","env.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","env.maxTokens":"\u6700\u5927\u8F93\u51FA Token\uFF08\u53EF\u9009\uFF09","env.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","env.completionHint":"\u4EFB\u586B\u4E00\u4E2A\u53C2\u6570\u5373\u8986\u76D6\u5F15\u7528\u8282\u70B9\u7684\u6E29\u5EA6/\u6700\u5927 Token/\u63A8\u7406\u5F3A\u5EA6\uFF1B\u5168\u90E8\u7559\u7A7A\u5219\u4F7F\u7528\u5404\u8282\u70B9\u81EA\u5DF1\u7684\u53C2\u6570\u3002","env.description":"\u8BF4\u660E\uFF08\u53EF\u9009\uFF09","env.delete":"\u5220\u9664\u53D8\u91CF","env.deleteHint":"\u5220\u9664\u4F1A\u628A\u5F15\u7528\u8BE5\u53D8\u91CF\u7684 LLM \u8282\u70B9\u5207\u56DE\u8282\u70B9\u6A21\u578B\uFF08\u4E0D\u518D\u5F15\u7528\u53D8\u91CF\uFF09\u3002","env.close":"\u5173\u95ED","inspector.knowledgeBase":"\u77E5\u8BC6\u5E93","inspector.knowledgeNone":"\u672A\u9009\u62E9\u77E5\u8BC6\u5E93","inspector.knowledgeBaseHint":"\u9009\u62E9\u672C\u5730\u77E5\u8BC6\u5E93\uFF1B\u9700\u5148\u5728\u300C\u77E5\u8BC6\u5E93\u300D\u9762\u677F\u521B\u5EFA\u5E76\u6DFB\u52A0\u6587\u6863\u3002","inspector.knowledgeManage":"\u7BA1\u7406\u77E5\u8BC6\u5E93","inspector.knowledgeQuery":"\u67E5\u8BE2\u6A21\u677F","inspector.knowledgeQueryHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u9ED8\u8BA4 {{input}}\u3002","inspector.knowledgeTopK":"Top K\uFF081\u201310\uFF09","inspector.knowledgeThreshold":"\u5F97\u5206\u9608\u503C\uFF08\u53EF\u9009\uFF09","inspector.knowledgeHint":"\u6309 [n] \u6807\u9898 (chunk, score) \u4E0E\u6B63\u6587\u683C\u5F0F\u5316\u68C0\u7D22\u7ED3\u679C\u4F5C\u4E3A\u8F93\u51FA\u6587\u672C\uFF1B\u65E0\u547D\u4E2D\u65F6\u8F93\u51FA\u4E3A\u7A7A\u3002\u4E5F\u53EF\u5728\u4E0B\u6E38\u5F15\u7528 sources / count \u5B57\u6BB5\u3002"},Rx={panel:"DSH Workflow Canvas",brand:"DSH Workflow Canvas",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.knowledge":"Knowledge","toolbar.modelVars":"Model variables","toolbar.modelVarsTitle":"Workflow environment variables (LLM)","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.duplicate":"Duplicate","toolbar.duplicateConfirm":"There are unsaved changes; the saved version will be duplicated. Continue?","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.questionClassifier":"Question Classifier","palette.end":"Output","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.questionClassifierDesc":"Classify input into preset categories with an LLM","palette.endDesc":"Return workflow results to the caller","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Click or drag a node onto the canvas, then connect handles. Select a node to edit it on the right.","palette.clickHint":"Click to add or drag onto the canvas","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.promptMessages":"Prompt messages","inspector.promptMessagesHint":"Each message supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; system messages usually come first.","inspector.jinja2":"Jinja2","inspector.jinja2ToggleTitle":"Switch this message between plain text and Jinja2","inspector.jinja2ModeHint":"Jinja2 templates (Nunjucks dialect) use mapped input variables; when enabled this message is rendered as Jinja2.","inspector.jinja2Placeholder":"e.g. {% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}","inspector.jinja2Vars":"Jinja2 input variables","inspector.jinja2VarsHint":"Map workflow values to Jinja2 variables; use {{ name }} in the template. Each value must be a single reference (like {{input}} or {{#nodes.<id>.<field>#}}); JSON arrays/objects are parsed automatically. The template only sees these mapped variables (input/nodes/vars are not implicitly available); renaming a variable rewrites its name in templates.","inspector.jinja2VarName":"Variable name","inspector.jinja2VarValue":"Reference","inspector.jinja2VarNamePlaceholder":"e.g. items","inspector.jinja2VarValuePlaceholder":"e.g. {{input}}","inspector.jinja2AddVar":"+ Add input variable","inspector.jinja2RemoveVar":"Remove","inspector.jinja2NoVars":"No input variables mapped yet; the template can only use constants.","inspector.context":"Context","inspector.contextEnabled":"Enable context variable","inspector.contextVariable":"Context variable","inspector.contextPlaceholder":"e.g. {{#nodes.knowledge_1.result#}}","inspector.contextHint":"Choose one upstream variable as context (such as a knowledge-retrieval result/text). {{#context#}} in normal prompt messages is replaced with its value. Jinja2 messages are not substituted automatically; map it explicitly as an input variable.","inspector.contextInsert":"Insert {{#context#}} into the last plain user message","inspector.contextNotUsed":"Context is enabled, but no plain prompt message contains {{#context#}}; it will not enter the prompt, although citations are still emitted.","inspector.contextPlaceholderDisabled":"The prompt contains {{#context#}}, but context is disabled; it will render as empty text.","inspector.contextMissingVariable":"Context is enabled but no variable is selected; it will render as empty context.","inspector.contextCitationsHint":"When context references a knowledge-retrieval node, its sources become the LLM citations field and are shown in the run result.","inspector.vision":"Vision (image input)","inspector.visionEnabled":"Enable image input (vision)","inspector.visionPaths":"Local image paths (one per line)","inspector.visionPlaceholder":"e.g. C:\\images\\chart.png","inspector.visionHint":"Local images are read at run time and sent as DSH image content; PNG/JPEG/WebP/GIF, up to 8 images. Dify file variables are not migrated; this uses local paths. Text-only models receive DSH text placeholders.","inspector.visionEmpty":"Vision is enabled, but no image paths are configured; this run sends no images.","inspector.visionDetail":"Image detail","inspector.visionDetailHigh":"High","inspector.visionDetailLow":"Low","inspector.visionDetailHint":"Dify-compatible field; DSH currently sizes request images through its attachment service, so this does not change runtime behavior.","inspector.messageRole":"Message role","inspector.roleSystem":"System","inspector.roleUser":"User","inspector.roleAssistant":"Assistant","inspector.addMessage":"+ Add message","inspector.addSystem":"+ System","inspector.addUser":"+ User","inspector.addAssistant":"+ Assistant","inspector.moveMessageUp":"Move up","inspector.moveMessageDown":"Move down","inspector.removeMessage":"Remove","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The Output node writes configured variables into result.outputs; without variables it passes through the upstream text.","inspector.outputs":"Output variables","inspector.outputsHint":"Configured variables are exposed in result.outputs; names must be unique across the workflow. Leave empty to keep the legacy pass-through behavior.","inspector.outputVariableName":"Variable name","inspector.outputVariableValue":"Source","inspector.outputVariableType":"Type","inspector.outputAddVariable":"+ Add output variable","inspector.outputRemoveVariable":"Remove","inspector.outputMoveUp":"Move up","inspector.outputMoveDown":"Move down","inspector.outputEmpty":"No output variables configured; the upstream text is passed through.","inspector.classifierHint":"Runs the model and follows exactly one selected class branch. Downstream input is class_name; available variables: class_name, class_label, class_id, usage. Connect an outgoing edge for every class; a missing edge fails the run when that class is selected.","inspector.classifierQuery":"Input variable","inspector.classifierQueryHint":"Supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; defaults to {{input}}.","inspector.classifierInstruction":"Classification instruction (optional)","inspector.classifierInstructionHint":"Additional rules for the model; variable references are supported and included with the class list.","inspector.classifierClasses":"Classes","inspector.classifierClassesHint":"Category descriptions are shown to the model and returned as class_name. Branch labels appear in the editor/handles and are returned as class_label. Each class id is an outgoing handle; deleting a class removes its edges.","inspector.classifierClassLabel":"Branch label","inspector.classifierClassLabelPlaceholder":"e.g. Math","inspector.classifierClassName":"Category description","inspector.classifierClassNamePlaceholder":"Describe the inputs that belong here, e.g. math or logic questions","inspector.classifierAddClass":"+ Add class","inspector.classifierRemoveClass":"Remove","inspector.classifierMoveUp":"Move up","inspector.classifierMoveDown":"Move down","inspector.classifierDefaultLabel":"Class","inspector.classifierModelHint":"Leave empty to use the DSH default model; model, temperature, max tokens and reasoning effort can be overridden.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","inspector.runSingle":"Run node only","inspector.runSingleHint":"Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.singleOutput":"Node only","run.singleHint":"Executed only this node (no upstream/downstream; no run-history entry)","single.title":"Run node only","single.desc":"Only the selected node runs; upstream and downstream nodes are skipped.","single.input":"Input (passed as this node's input)","single.note":"Upstream outputs and variables are empty; templates referencing them may fail.","single.run":"Run","single.cancel":"Cancel","run.stop":"Stop run","run.cancelled":"Run cancelled","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","kb.title":"Knowledge base","kb.subtitle":"Local documents \xB7 chunking \xB7 BM25 lexical retrieval (v1)","kb.refresh":"Refresh","kb.close":"Close","kb.name":"Name","kb.description":"Description (optional)","kb.create":"Create knowledge base","kb.empty":"No knowledge bases yet. Create one first.","kb.selectHint":"Select a knowledge base on the left to manage documents and test retrieval.","kb.documents":"Documents","kb.addDoc":"Add document","kb.docTitle":"Document title (optional)","kb.docText":"Document text (plain text)","kb.docTitlePlaceholder":"e.g. Product notes","kb.docTextPlaceholder":"Paste plain text to ingest\u2026","kb.docAdd":"Add document","kb.docDelete":"Delete","kb.docDeleteConfirm":"Delete this document?","kb.kbDelete":"Delete knowledge base","kb.kbDeleteConfirm":"Delete this knowledge base and all its documents? This cannot be undone.","kb.chunks":"chunks","kb.noDocs":"No documents yet","kb.testTitle":"Retrieval test","kb.query":"Query","kb.queryPlaceholder":"Enter a question or keywords\u2026","kb.topK":"Top K","kb.search":"Search","kb.searching":"Searching\u2026","kb.noHits":"No hits","kb.score":"score","kb.totalChunks":"total chunks","kb.loading":"Loading\u2026","kb.nameRequired":"Enter a knowledge base name.","kb.textRequired":"Enter document text.","kb.queryRequired":"Enter a query.","kb.pickFile":"Read text file","kb.pickFileHint":"Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)","kb.fileEmpty":"The file is empty.","kb.fileTooLarge":"The file exceeds the 300,000 character limit.","kb.fileReadFailed":"Failed to read the file.","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.reasoning":"Reasoning","run.citations":"Citations","run.classBranch":"Class","run.outputs":"Output variables","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.nodeError":"error","run.retrying":"retrying","run.retries":"retries","run.fallbackDefault":"default value","run.fallbackFailBranch":"fail branch","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.runningTo":"Running to","status.runningSingle":"Running node only","status.done":"Run finished","status.ranTo":"Stopped at","status.ranSingle":"Ran node only","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","palette.section.knowledge":"Knowledge","palette.knowledge":"Knowledge retrieval","palette.knowledgeDesc":"Retrieve relevant chunks from a local knowledge base","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.modelVariableMode":"Use a workflow model variable (shared)","inspector.modelVariable":"Model variable","inspector.modelVariableMissingOption":"missing variable","inspector.modelVariableMissingHint":"The referenced model variable does not exist; create it in the Model variables panel or choose another one.","inspector.modelVariableBound":"Effective model:","inspector.modelVariableParamsOverride":"parameters from variable","inspector.modelVariableParamsOverrideHint":"This model variable sets completion parameters; node temperature, max tokens and reasoning effort are ignored.","inspector.modelVariableHint":"Model variables are shared by LLM nodes; changing one updates every node that references it. If the variable has no completion parameters, node temperature, max tokens and reasoning effort remain the fallback.","inspector.manageModelVariables":"Manage model variables","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.maxTokens":"Max output tokens (optional)","inspector.separateReasoning":"Separate <think> reasoning tags","inspector.separateReasoningHint":"When enabled, <think>\u2026</think> content moves from text into reasoning_content; native DSH reasoning is always streamed separately.","inspector.llmParamsHint":"The DSH LLM service currently accepts temperature, max_tokens and reasoning_effort; top_p, frequency penalty, presence penalty and stop are not available yet.","inspector.structuredOutput":"Enable structured output","inspector.structuredOutputHint":"DSH has no native response_format: when enabled, the JSON Schema is added to the prompt and the model output is parsed and validated. A non-conforming answer fails the node.","inspector.schemaFields":"Fields","inspector.schemaJson":"JSON Schema","inspector.schemaAi":"AI generate","inspector.schemaAiHint":"Describe the fields, types and required fields in natural language. The current LLM node model (or the DSH default) generates a JSON Schema; the result replaces the current Schema.","inspector.schemaAiPlaceholder":"e.g. Extract the review sentiment (positive/negative/neutral), a confidence score 0\u20131, and a short summary.","inspector.schemaAiDescription":"Schema description","inspector.schemaAiGenerate":"Generate JSON Schema","inspector.schemaAiGenerating":"Generating\u2026","inspector.schemaAiDescriptionRequired":"Describe the fields you want first.","inspector.schemaAiResultHint":"After generation the editor switches to the JSON Schema tab; you can keep editing there or switch back to Fields for top-level changes.","inspector.schemaAddField":"+ Add field","inspector.schemaRemoveField":"Remove","inspector.schemaFieldName":"Field name","inspector.schemaFieldType":"Type","inspector.schemaFieldDescription":"Description (optional)","inspector.schemaFieldRequired":"Required","inspector.schemaFieldEnumValues":"Enum values (comma-separated)","inspector.schemaEmpty":"Schema is empty","inspector.schemaInvalidPrefix":"Invalid schema: ","inspector.schemaMustObject":"Schema must be a JSON object","inspector.schemaFieldsUnsupported":"This schema cannot be shown in the field editor (root must be object with object properties); edit it in JSON Schema.","inspector.structuredOutputResultHint":"On success the validated JSON is output as text and structured_output; top-level fields are available as {{#nodes.<id>.structured_output.<field>#}}.","inspector.errorHandling":"Error handling","inspector.errorHandlingHint":'After retries are exhausted, continue with the configured strategy; a fail branch needs an edge from the "error" outlet below the node.',"inspector.retryOnFailure":"Retry on failure","inspector.retryMax":"Max retries (1\u201310)","inspector.retryInterval":"Retry interval (ms, 100\u20135000)","inspector.retryBackoff":"Exponential backoff","inspector.retryBackoffHint":"When enabled, the wait grows by the backoff multiplier and is capped by the max interval; otherwise a fixed interval is used.","inspector.retryMultiplier":"Backoff multiplier (1\u201310)","inspector.retryMaxInterval":"Max backoff interval (ms)","inspector.retryHint":"Only transient failures such as networks, model services, timeouts and 5xx responses are retried; cancellations and deterministic configuration errors are not.","inspector.errorStrategy":"Fallback strategy","inspector.errorStrategyNone":"Stop the run (default)","inspector.errorStrategyDefault":"Continue with default values","inspector.errorStrategyFailBranch":"Take the fail branch","inspector.defaultValues":"Default outputs on failure","inspector.defaultValuesHint":'Only used with "Continue with default values"; text becomes the next node input, other fields are referenced as {{#nodes.<id>.<field>#}}.',"inspector.defaultValueAdd":"+ Add default output","inspector.defaultValueRemove":"Remove","inspector.defaultValueKey":"Output field","inspector.defaultValueType":"Type","inspector.defaultValueValue":"Default value","inspector.defaultValueKeyPlaceholder":"Field name","inspector.failBranchHint":'Connect the "error" outlet below the node to an error handler. On failure the node exposes error_message and error_type, then continues along the fail branch.',"inspector.defaultValueErrorsHint":"On failure error_message and error_type are always added; default value types are preserved in Dify DSL.","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.","env.title":"Model variables (LLM environment variables)","env.subtitle":"Several LLM nodes can reference the same variable; editing it updates all referencing nodes. Only the LLM type is supported for now.","env.empty":"No model variables yet","env.new":"+ New model variable","env.name":"Variable name","env.namePlaceholder":"e.g. SHARED_MODEL","env.nameHint":"Start with a letter or underscore; use letters, digits and underscores only. Renaming updates referencing nodes automatically.","env.model":"Model (provider / model)","env.modelPlaceholder":"Choose a DSH model","env.modelMissing":"Choose a provider/model (currently empty)","env.temperature":"Temperature (optional, 0\u20132)","env.maxTokens":"Max output tokens (optional)","env.reasoningEffort":"Reasoning effort (optional)","env.completionHint":"Setting any parameter overrides the referencing nodes\u2019 temperature/max tokens/reasoning effort; leave all empty to use each node\u2019s own parameters.","env.description":"Description (optional)","env.delete":"Delete variable","env.deleteHint":"Deleting switches referencing LLM nodes back to node-level model selection.","env.close":"Close","inspector.knowledgeBase":"Knowledge base","inspector.knowledgeNone":"No knowledge base selected","inspector.knowledgeBaseHint":"Select a local knowledge base; create one and add documents in the Knowledge panel first.","inspector.knowledgeManage":"Manage knowledge bases","inspector.knowledgeQuery":"Query template","inspector.knowledgeQueryHint":"Supports variables; defaults to {{input}}.","inspector.knowledgeTopK":"Top K (1\u201310)","inspector.knowledgeThreshold":"Score threshold (optional)","inspector.knowledgeHint":'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.'},Be=class extends Error{constructor(t,o){super(t);fa(this,"code");this.name="StudioApiError",this.code=o}};function im(e){let n=`/workflow-canvas/${e}`;if(typeof document>"u")return n;try{let t=new URL(document.baseURI);return t.protocol!=="http:"&&t.protocol!=="https:"?n:(t.pathname.endsWith("/")||(t.pathname+="/"),t.search="",t.hash="",new URL(`workflow-canvas/${e}`,t).pathname)}catch{return n}}async function $e(e,n={},t=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),t);try{let i;try{i=await fetch(im(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:o.signal,credentials:"same-origin"})}catch(c){throw o.signal.aborted?new Be("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Be(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${c instanceof Error?c.message:String(c)}`,"CONNECTION")}let s;try{s=await i.json()}catch{throw new Be(`HTTP ${i.status}`,"PARSE")}let a=s!==null&&typeof s=="object"?s:{};if(!i.ok||a.ok===!1){let c=a.error!==null&&typeof a.error=="object"?a.error:{},u=typeof c.message=="string"?c.message:`HTTP ${i.status}`,p=typeof c.code=="string"?c.code:void 0;throw new Be(u,p)}if(!("value"in a))throw new Be("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return a.value}finally{clearTimeout(r)}}async function $x(e,n,t,o=6e5,r){let i=new AbortController,s=setTimeout(()=>i.abort(),o),a=()=>i.abort();r&&(r.aborted?i.abort():r.addEventListener("abort",a,{once:!0}));try{let c;try{c=await fetch(im(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:n}),signal:i.signal,credentials:"same-origin"})}catch(y){throw r?.aborted?new Be("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Be("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Be(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${y instanceof Error?y.message:String(y)}`,"CONNECTION")}if(!c.ok){let y=`HTTP ${c.status}`,g;try{let w=await c.json();typeof w.error?.message=="string"&&(y=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new Be(y,g)}if(!(c.headers.get("content-type")??"").includes("ndjson")){let y="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",g;try{let w=await c.json();typeof w.error?.message=="string"&&(y=w.error.message),typeof w.error?.code=="string"&&(g=w.error.code)}catch{}throw new Be(y,g??"PARSE")}if(!c.body)throw new Be("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let p=c.body.getReader(),m=new TextDecoder,f="",h=y=>{let g=y.trim();if(g==="")return;let w;try{w=JSON.parse(g)}catch{throw new Be("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(w!==null&&typeof w=="object"&&w.type==="run-error"){let b=w.error;throw new Be(typeof b?.message=="string"?b.message:"\u8FD0\u884C\u5931\u8D25",typeof b?.code=="string"?b.code:"RUN_ERROR")}t(w)};for(;;){let{value:y,done:g}=await p.read();if(g)break;f+=m.decode(y,{stream:!0});let w=f.indexOf(`
`);for(;w>=0;){let b=f.slice(0,w);f=f.slice(w+1),h(b),w=f.indexOf(`
`)}}f+=m.decode(),f.trim()!==""&&h(f)}catch(c){throw r?.aborted?new Be("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Be("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):c}finally{clearTimeout(s),r?.removeEventListener("abort",a)}}function js(e){try{let n=new Date(e);return Number.isNaN(n.getTime())?e:n.toDateString()===new Date().toDateString()?n.toLocaleTimeString():n.toLocaleString()}catch{return e}}function Fs(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function nm(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function Ks(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function om(e){let t=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return t.length>140?`${t.slice(0,140)}\u2026`:t}var Hx={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)","question-classifier":"var(--dsw-alias-state-success-primary, #3aa675)","knowledge-retrieval":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)"},Vx={start:"START",end:"OUT",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT","question-classifier":"QC","knowledge-retrieval":"KB"};function zx(e,n,t,o="output"){let r=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,i;if(e==="start")i={kind:e,title:t.start,input:t.input};else if(e==="llm")i={kind:e,title:t.llm,promptMessages:[{role:"user",text:"{{input}}"}]};else if(e==="template-transform")i={kind:e,title:t.template,template:"{{input}}"};else if(e==="if-else")i={kind:e,title:t.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]};else if(e==="variable-assigner")i={kind:e,title:t.assigner,assignments:[{name:"var1",value:"{{input}}"}]};else if(e==="code")i={kind:e,title:t.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`};else if(e==="http")i={kind:e,title:t.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4};else if(e==="agent")i={kind:e,title:t.agent,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4};else if(e==="question-classifier"){let s=t.classLabel;i={kind:e,title:t.classifier,query:"{{input}}",instruction:"",classes:[{id:"class-1",name:`${s} 1`,label:`${s} 1`},{id:"class-2",name:`${s} 2`,label:`${s} 2`}]}}else e==="answer"?i={kind:e,title:t.answer,answer:"{{input}}"}:e==="knowledge-retrieval"?i={kind:e,title:t.knowledge,knowledgeBaseId:"",query:"{{input}}",topK:3,scoreThreshold:0}:e==="end"?i={kind:e,title:t.end,outputs:[{name:o,value:"{{input}}",type:"string"}]}:i={kind:e,title:t.end};return{id:r,type:e,position:n,data:i}}function Bx(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end"){let o=e.outputs??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="question-classifier")return(e.classes??[]).map(r=>r.label||r.name).join(" / ")||"\u2014";if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],i=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(i=>i.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent")return`Agent \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}`;if(e.kind==="llm"){let r=[...zs(e)].reverse().find(a=>a.role==="user"),i=r?r.editionType==="jinja2"?`Jinja2 \xB7 ${(r.jinja2Text??"").trim()||"\u2014"}`:r.text.trim()||"{{input}}":"{{input}}",s=e.provider&&e.model?`${e.provider} / ${e.model}`:"";return s?`${s}
${i}`:i}if(e.kind==="knowledge-retrieval")return`\u77E5\u8BC6\u68C0\u7D22${e.knowledgeBaseId?"":"\uFF08\u672A\u9009\u62E9\u77E5\u8BC6\u5E93\uFF09"}
${e.query?.trim()||"{{input}}"}
Top K ${e.topK??3}`;let n=e.provider&&e.model?`${e.provider} / ${e.model}`:"",t=e.prompt?.trim()||"{{input}}";return n?`${n}
${t}`:t}var jx=["string","number","integer","boolean","object","array","enum"];function zr(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Fx(e){if(Array.isArray(e.enum))return"enum";let n=e.type;return n==="number"||n==="integer"||n==="boolean"||n==="object"||n==="array"?n:n==="enum"?"enum":"string"}function Ys(e){return e.map(n=>typeof n=="string"?n:JSON.stringify(n)).join(", ")}function Kx(e){return e.split(",").map(n=>n.trim()).filter(n=>n!=="").map(n=>{try{return JSON.parse(n)}catch{return n}})}function qx(e){if(e.trim()==="")return{error:"empty"};let n;try{n=JSON.parse(e)}catch{return{error:"invalid"}}if(!zr(n)||n.type!=="object")return{error:"invalid"};let t=n.properties===void 0?{}:n.properties;if(!zr(t))return{error:"invalid"};let o=new Set(Array.isArray(n.required)?n.required.filter(i=>typeof i=="string"):[]),r=[];for(let[i,s]of Object.entries(t)){if(!zr(s))return{error:"invalid"};let a=Fx(s);r.push({name:i,type:a,description:typeof s.description=="string"?s.description:"",required:o.has(i),enumText:a==="enum"&&Array.isArray(s.enum)?Ys(s.enum):"",raw:s})}return{root:n,fields:r}}function Ux(e,n){let t={},o=[];for(let i of n)i.name!==""&&(t[i.name]=i.raw,i.required&&o.push(i.name));let r={...e,type:"object",properties:t,required:o};return JSON.stringify(r,null,2)}function Yx(e,n){let t={...e};return n==="enum"?(delete t.type,delete t.properties,delete t.items,t.enum=Array.isArray(t.enum)&&t.enum.length>0?t.enum:["value"],t):(delete t.enum,t.type=n,n==="object"?(zr(t.properties)||(t.properties={}),delete t.items):n==="array"?(zr(t.items)||(t.items={type:"string"}),delete t.properties):(delete t.properties,delete t.items),t)}function Wx({field:e,allNames:n,index:t,onRename:o,onTypeChange:r,onRequiredChange:i,onDescriptionChange:s,onEnumChange:a,onRemove:c,t:u}){let[p,m]=(0,L.useState)(e.name),[f,h]=(0,L.useState)(e.description),[y,g]=(0,L.useState)(e.enumText);(0,L.useEffect)(()=>{m(e.name)},[e.name]),(0,L.useEffect)(()=>{h(e.description)},[e.description]),(0,L.useEffect)(()=>{g(e.enumText)},[e.enumText]);let w=()=>{let k=p.trim();if(k===e.name){m(e.name);return}if(k===""||n.some(S=>S===k)){m(e.name);return}o(t,k)},b=()=>{let k=f.trim();k!==e.description&&s(t,k)},N=()=>{let k=Kx(y);if(k.length===0){g(e.enumText);return}Ys(k)!==e.enumText&&a(t,k)},v=k=>S=>{S.key==="Enter"&&(S.preventDefault(),k())};return(0,l.jsxs)("div",{className:"wfc-schema-row",children:[(0,l.jsxs)("div",{className:"wfc-schema-row-main",children:[(0,l.jsx)("input",{value:p,onChange:k=>m(k.target.value),onBlur:w,onKeyDown:v(w),placeholder:u("inspector.schemaFieldName"),"aria-label":u("inspector.schemaFieldName"),spellCheck:!1}),(0,l.jsx)("select",{value:e.type,onChange:k=>r(t,k.target.value),"aria-label":u("inspector.schemaFieldType"),children:jx.map(k=>(0,l.jsx)("option",{value:k,children:k},k))}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-schema-remove",onClick:()=>c(t),title:u("inspector.schemaRemoveField"),children:u("inspector.schemaRemoveField")})]}),(0,l.jsxs)("div",{className:"wfc-schema-row-sub",children:[(0,l.jsxs)("label",{className:"wfc-schema-required",children:[(0,l.jsx)("input",{type:"checkbox",checked:e.required,onChange:k=>i(t,k.target.checked)}),(0,l.jsx)("span",{children:u("inspector.schemaFieldRequired")})]}),(0,l.jsx)("input",{className:"wfc-schema-desc",value:f,onChange:k=>h(k.target.value),onBlur:b,onKeyDown:v(b),placeholder:u("inspector.schemaFieldDescription"),"aria-label":u("inspector.schemaFieldDescription"),spellCheck:!1})]}),e.type==="enum"&&(0,l.jsx)("input",{className:"wfc-schema-enum",value:y,onChange:k=>g(k.target.value),onBlur:N,onKeyDown:v(N),placeholder:u("inspector.schemaFieldEnumValues"),"aria-label":u("inspector.schemaFieldEnumValues"),spellCheck:!1})]})}function Xx({schemaText:e,onChange:n,t}){let o=(0,L.useMemo)(()=>qx(e),[e]);if(o.error==="empty")return(0,l.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaEmpty")});if(o.error!==void 0||!o.root||!o.fields)return(0,l.jsx)("p",{className:"wfc-schema-unsupported",children:t("inspector.schemaFieldsUnsupported")});let r=o.root,i=o.fields,s=i.map(g=>g.name),a=g=>{n(Ux(r,g))},c=()=>{let g=i.length+1,w=`field${g}`;for(;s.includes(w);)g+=1,w=`field${g}`;a([...i,{name:w,type:"string",description:"",required:!1,enumText:"",raw:{type:"string"}}])},u=(g,w)=>{a(i.map((b,N)=>N===g?{...b,name:w}:b))},p=(g,w)=>{a(i.map((b,N)=>{if(N!==g)return b;let v=Yx(b.raw,w);return{...b,type:w,raw:v,enumText:w==="enum"?Ys(Array.isArray(v.enum)?v.enum:[]):""}}))},m=(g,w)=>{a(i.map((b,N)=>N===g?{...b,required:w}:b))},f=(g,w)=>{a(i.map((b,N)=>{if(N!==g)return b;let v={...b.raw};return w===""?delete v.description:v.description=w,{...b,description:w,raw:v}}))},h=(g,w)=>{a(i.map((b,N)=>{if(N!==g)return b;let v={...b.raw,enum:w};return{...b,raw:v,enumText:Ys(w)}}))},y=g=>{a(i.filter((w,b)=>b!==g))};return(0,l.jsxs)("div",{className:"wfc-schema-editor",children:[i.map((g,w)=>(0,l.jsx)(Wx,{field:g,allNames:s,index:w,onRename:u,onTypeChange:p,onRequiredChange:m,onDescriptionChange:f,onEnumChange:h,onRemove:y,t},g.name)),(0,l.jsx)("div",{className:"wfc-msg-add",children:(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:c,children:t("inspector.schemaAddField")})})]})}function qs(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"};if(e==="fail-branch")return{stroke:"var(--dsw-alias-state-warning-primary, #e59a3a)",strokeDasharray:"6 4"}}function Us(e,n,t,o){return{name:e,nodes:n.map(r=>({id:String(r.id),type:r.data.kind,position:{x:r.position?.x??0,y:r.position?.y??0},data:JSON.parse(JSON.stringify(r.data??{}))})),edges:t.map(r=>({id:String(r.id),source:String(r.source),target:String(r.target),sourceHandle:typeof r.sourceHandle=="string"?r.sourceHandle:null,targetHandle:typeof r.targetHandle=="string"?r.targetHandle:null})),environmentVariables:JSON.parse(JSON.stringify(o??[]))}}function Lo(e){return JSON.stringify(e)}function dt({id:e,data:n,selected:t}){let o=n,i=(0,L.useContext)(rm)[e],s=Dp(),a=o.kind==="question-classifier"?(o.classes??[]).map(m=>m.id).join("|"):"";(0,L.useEffect)(()=>{s(e)},[a,e,s]);let c=Hx[o.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",u=Vx[o.kind]??"NODE",p=Bx(o);return(0,l.jsxs)("div",{className:`wfc-node wfc-node-${o.kind}${t?" is-selected":""}${i?` is-${i}`:""}`,style:{"--node-accent":c},children:[o.kind!=="start"&&(0,l.jsx)(Lt,{type:"target",position:re.Left,id:"in",className:"wfc-handle"}),(0,l.jsxs)("div",{className:"wfc-node-head",children:[(0,l.jsx)("span",{className:"wfc-node-badge",children:u}),(0,l.jsx)("span",{className:"wfc-node-title",children:o.title}),i&&(0,l.jsx)("span",{className:`wfc-node-runmark is-${i}`,"aria-hidden":"true",children:i==="done"?"\u2713":i==="error"?"!":""})]}),(0,l.jsx)("div",{className:"wfc-node-body",children:p}),o.kind==="if-else"&&(0,l.jsxs)("div",{className:"wfc-branch-labels","aria-hidden":"true",children:[(0,l.jsx)("span",{className:"wfc-branch-label is-true",children:"true"}),(0,l.jsx)("span",{className:"wfc-branch-label is-false",children:"false"})]}),o.kind==="question-classifier"&&(0,l.jsx)("div",{className:"wfc-class-branches",children:(o.classes??[]).map((m,f)=>(0,l.jsxs)("div",{className:"wfc-class-branch",children:[(0,l.jsx)("span",{className:"wfc-branch-label",children:m.label||`CLASS ${f+1}`}),(0,l.jsx)(Lt,{type:"source",position:re.Right,id:m.id,className:"wfc-handle wfc-handle-class"})]},m.id))}),o.kind==="if-else"?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(Lt,{type:"source",position:re.Right,id:"true",className:"wfc-handle wfc-handle-true"}),(0,l.jsx)(Lt,{type:"source",position:re.Right,id:"false",className:"wfc-handle wfc-handle-false"})]}):o.kind==="question-classifier"?null:o.kind!=="end"&&o.kind!=="answer"?(0,l.jsx)(Lt,{type:"source",position:re.Right,id:"out",className:"wfc-handle"}):null,o.errorStrategy==="fail-branch"&&o.kind!=="end"&&o.kind!=="answer"&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(Lt,{type:"source",position:re.Bottom,id:"fail-branch",className:"wfc-handle wfc-handle-error"}),(0,l.jsx)("span",{className:"wfc-fail-branch-label","aria-hidden":"true",children:"error"})]})]})}var sm={start:dt,llm:dt,end:dt,answer:dt,"template-transform":dt,"if-else":dt,"variable-assigner":dt,code:dt,http:dt,agent:dt,"question-classifier":dt,"knowledge-retrieval":dt};function Jx(e){let[n,t]=(0,L.useState)(0);return(0,L.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>t(o=>o+1))},[e]),n}function am({locale:e}){let n=Jx(e),t=(0,L.useCallback)(d=>{try{let x=e.bind(Vr)(d);if(typeof x=="string")return x}catch{}return d in cc?cc[d]:d},[e,n]),[o,r]=(0,L.useState)(""),[i,s]=(0,L.useState)([]),[a,c]=(0,L.useState)("default"),[u,p,m]=Op([]),[f,h,y]=Pp([]),[g,w]=(0,L.useState)([]),[b,N]=(0,L.useState)(null),[v,k]=(0,L.useState)(!1),[S,C]=(0,L.useState)(null),[T,M]=(0,L.useState)(!1),[O,W]=(0,L.useState)(null),[B,Y]=(0,L.useState)(null),[U,_]=(0,L.useState)([]),[I,D]=(0,L.useState)("fields"),[R,j]=(0,L.useState)(""),[F,X]=(0,L.useState)(!1),[J,Q]=(0,L.useState)(null),de=(0,L.useRef)(b),[oe,ae]=(0,L.useState)(null),[he,ee]=(0,L.useState)(null),[K,te]=(0,L.useState)(null),[fe,ce]=(0,L.useState)(null),[ie,le]=(0,L.useState)([]),[me,ge]=(0,L.useState)(!1),[Se,Ve]=(0,L.useState)(!1),[yt,Ye]=(0,L.useState)(null),[We,ot]=(0,L.useState)(null),[Nn,Fe]=(0,L.useState)({}),[bt,Xe]=(0,L.useState)(!1),[at,ft]=(0,L.useState)(""),[Jt,Yn]=(0,L.useState)(!1),[_n,En]=(0,L.useState)(null),[Ro,$o]=(0,L.useState)(!1),[Pe,Ws]=(0,L.useState)(null),[Br,jr]=(0,L.useState)(!1),[Fr,Kr]=(0,L.useState)(null),[Ho,Vo]=(0,L.useState)(!1),[Wn,Xs]=(0,L.useState)([]),[qr,Ur]=(0,L.useState)(null),[Me,Xn]=(0,L.useState)(null),[Yr,Wr]=(0,L.useState)(!1),[Js,zo]=(0,L.useState)(!1),[ze,pt]=(0,L.useState)(null),[Xr,Ie]=(0,L.useState)(null),[Bo,Jr]=(0,L.useState)(""),[jo,Gr]=(0,L.useState)(""),[Fo,Jn]=(0,L.useState)(""),[Gn,Zn]=(0,L.useState)(""),[Ko,Gs]=(0,L.useState)(""),[qo,Zs]=(0,L.useState)(3),[$t,Cn]=(0,L.useState)(null),[Uo,Zr]=(0,L.useState)([]),Qr=(0,L.useRef)(null),ei=(0,L.useRef)(null),[Yo,De]=(0,L.useState)(""),{fitView:ti,screenToFlowPosition:Qn}=Hr(),ni=(0,L.useRef)(null),ln=(0,L.useRef)(null),Ht=(0,L.useRef)({past:[],future:[],current:null}),et=(0,L.useRef)(null),[,Mn]=(0,L.useState)(0),Je=(0,L.useCallback)(d=>{let x=d.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(x);let E=(d.workflow?.graph?.nodes??[]).map(P=>({id:P.id,type:P.type,position:P.position,data:{...P.data}})),A=(d.workflow?.graph?.edges??[]).map(P=>({id:P.id,source:P.source,target:P.target,sourceHandle:P.sourceHandle??"out",targetHandle:P.targetHandle??"in",...qs(P.sourceHandle)?{style:qs(P.sourceHandle)}:{}})),q=JSON.parse(JSON.stringify(d.workflow?.environmentVariables??[]));p(E),h(A),w(q),et.current!==null&&(window.clearTimeout(et.current),et.current=null),Ht.current={past:[],future:[],current:Us(x,E,A,q)},Mn(P=>P+1),N(null),te(null),ce(null),ge(!1),Ye(null),ot(null),Fe({}),ee(null),window.setTimeout(()=>{try{ti({padding:.25,duration:200})}catch{}},80)},[ti,h,p]);(0,L.useEffect)(()=>{let d=!0;return C("load"),De(t("status.loading")),$e("bootstrap",{},6e4).then(x=>{if(!d)return;Je(x.workflow);let E=x.apps??[{id:x.activeId??x.appId??"default",name:x.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:x.savedAt}];s(E),c(x.activeId??x.appId??E[0]?.id??"default"),W(x.savedAt),Y(x.model),_(x.models??[]),ae(x.warning??null),M(!1),k(!0),De("")}).catch(x=>{d&&(Je(Jp()),s([{id:"default",name:t("toolbar.untitled"),createdAt:null,updatedAt:null}]),c("default"),_([]),k(!0),ee(x instanceof Error?x.message:String(x)),De(""))}).finally(()=>{d&&C(null)}),()=>{d=!1}},[]);let Ne=(0,L.useCallback)(()=>M(!0),[]),Qs=(0,L.useCallback)(d=>{m(d),d.some(x=>x?.type==="position"||x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Ne()},[Ne,m]),ea=(0,L.useCallback)(d=>{y(d),d.some(x=>x?.type==="add"||x?.type==="remove"||x?.type==="replace")&&Ne()},[Ne,y]),ta=(0,L.useCallback)(d=>{let x=qs(d.sourceHandle);h(E=>rc({...d,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:d.sourceHandle??"out",targetHandle:d.targetHandle??"in",...x?{style:x}:{}},E)),Ne()},[Ne,h]),Tn=(0,L.useCallback)((d,x)=>{let E=new Set;for(let P of u){let ne=P.data;for(let H of ne.outputs??[])E.add(H.name)}let A=Un("output",E,"output"),q=zx(d,x,{start:t("palette.start"),llm:t("palette.llm"),end:t("palette.end"),answer:t("palette.answer"),template:t("palette.template"),ifElse:t("palette.ifElse"),assigner:t("palette.assigner"),code:t("palette.code"),http:t("palette.http"),agent:t("palette.agent"),classifier:t("palette.questionClassifier"),classLabel:t("inspector.classifierDefaultLabel"),knowledge:t("palette.knowledge"),input:t("run.defaultInput")},A);p(P=>[...P,q]),N(q.id),Ne()},[Ne,u,p,t]),na=(0,L.useCallback)(d=>{d.preventDefault();let x=d.dataTransfer.getData(Zp);if(!jp.includes(x))return;let E=Qn({x:d.clientX,y:d.clientY});Tn(x,{x:E.x-100,y:E.y-36})},[Tn,Qn]),Wo=(0,L.useCallback)(d=>{let E=document.querySelector(".wfc-canvas")?.getBoundingClientRect(),A=E?Qn({x:E.left+E.width/2,y:E.top+E.height/2}):{x:240,y:200};Tn(d,{x:A.x-110+Math.round((Math.random()-.5)*40),y:A.y-40+Math.round((Math.random()-.5)*30)})},[Tn,Qn]),oa=(0,L.useCallback)(d=>{d.preventDefault(),d.dataTransfer.dropEffect="move"},[]),Ue=(0,L.useMemo)(()=>b===null?null:u.find(d=>d.id===b)??null,[u,b]),$=Ue?Ue.data:null,tt=($?.kind==="llm"||$?.kind==="question-classifier")&&$.modelSelector?.[0]==="env"?g.find(d=>d.name===$.modelSelector[1]):void 0,ra=(0,L.useCallback)(async d=>{try{await navigator.clipboard.writeText(d),De(`${t("inspector.copied")}${d}`)}catch{ee(t("inspector.copyFailed"))}},[t]),eo=(0,L.useMemo)(()=>{if(!$)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","question-classifier","answer","end","knowledge-retrieval"].includes($.kind))return[];let x=[{ref:"{{input}}",label:t("inspector.varInput")}];$.kind==="llm"&&$.context?.enabled&&x.push({ref:"{{#context#}}",label:t("inspector.context")});for(let E of u){if(E.id===b)continue;let A=E.data;if(A.kind==="end"||A.kind==="answer")continue;let q=A.title||String(E.id);if(x.push({ref:`{{#nodes.${E.id}.text#}}`,label:`${q} \xB7 text`}),A.kind==="start"&&x.push({ref:`{{#nodes.${E.id}.input#}}`,label:`${q} \xB7 input`}),A.kind==="if-else"&&x.push({ref:`{{#nodes.${E.id}.result#}}`,label:`${q} \xB7 result`}),A.kind==="question-classifier")for(let P of["class_name","class_label","class_id","usage"])x.push({ref:`{{#nodes.${E.id}.${P}#}}`,label:`${q} \xB7 ${P}`});if(A.kind==="http"&&x.push({ref:`{{#nodes.${E.id}.status#}}`,label:`${q} \xB7 status`}),A.kind==="llm"&&x.push({ref:`{{#nodes.${E.id}.reasoning_content#}}`,label:`${q} \xB7 reasoning_content`}),A.kind==="llm"&&A.context?.enabled&&x.push({ref:`{{#nodes.${E.id}.citations#}}`,label:`${q} \xB7 citations`}),A.kind==="llm"&&A.structuredOutputEnabled===!0){x.push({ref:`{{#nodes.${E.id}.structured_output#}}`,label:`${q} \xB7 structured_output`});for(let P of Xp(A.structuredOutputSchema))x.push({ref:`{{#nodes.${E.id}.structured_output.${P}#}}`,label:`${q} \xB7 structured_output.${P}`})}if(em.includes(A.kind)&&A.errorStrategy&&(x.push({ref:`{{#nodes.${E.id}.error_type#}}`,label:`${q} \xB7 error_type`}),x.push({ref:`{{#nodes.${E.id}.error_message#}}`,label:`${q} \xB7 error_message`})),A.kind==="knowledge-retrieval"&&(x.push({ref:`{{#nodes.${E.id}.result#}}`,label:`${q} \xB7 result`}),x.push({ref:`{{#nodes.${E.id}.count#}}`,label:`${q} \xB7 count`}),x.push({ref:`{{#nodes.${E.id}.sources#}}`,label:`${q} \xB7 sources`})),A.kind==="variable-assigner")for(let P of A.assignments??[])x.push({ref:`{{#vars.${P.name}#}}`,label:`${t("inspector.varPrefix")} ${P.name}`})}return x},[u,$,b,t]),uc=fe?[...fe.nodes].reverse().find(d=>d.status==="running")??null:null,dc=fe?fe.nodes.map(d=>fe.tokens[d.nodeId]??"").join(""):"",fc=fe?fe.nodes.map(d=>fe.reasoning[d.nodeId]??"").join(""):"",pc=()=>{if(!$)return null;let d=$.provider&&$.model?`${$.provider}\0${$.model}`:"",x=new Map;for(let A of U){let q=x.get(A.provider)??[];q.push(A),x.set(A.provider,q)}let E=U.some(A=>A.provider===$.provider&&A.model===$.model);return(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.model")}),(0,l.jsxs)("select",{value:d,onChange:A=>{let q=A.target.value;if(q===""){ue({provider:void 0,model:void 0});return}let[P,...ne]=q.split("\0");ue({provider:P,model:ne.join("\0")})},children:[(0,l.jsx)("option",{value:"",children:t("inspector.modelDefaultOption")}),$.provider&&$.model&&!E&&(0,l.jsxs)("option",{value:d,children:[$.provider," / ",$.model]}),Array.from(x.entries()).map(([A,q])=>(0,l.jsx)("optgroup",{label:A,children:q.map(P=>(0,l.jsx)("option",{value:`${P.provider}\0${P.model}`,children:P.name&&P.name!==P.model?`${P.name} (${P.model})`:P.model},`${P.provider}\0${P.model}`))},A))]}),(0,l.jsx)("small",{children:t("inspector.modelOverrideHint")})]})},ue=(0,L.useCallback)(d=>{b!==null&&(p(x=>x.map(E=>E.id===b?{...E,data:{...E.data,...d}}:E)),Ne())},[Ne,b,p]),mc=(0,L.useCallback)(d=>{ue({promptMessages:d,systemPrompt:void 0,prompt:void 0})},[ue]),ia=(0,L.useCallback)(()=>{Yn(!0),En(d=>d!==null&&g.some(x=>x.id===d)?d:g[0]?.id??null)},[g]),hc=(0,L.useCallback)(()=>{Yn(!1),En(null)},[]),cm=(0,L.useCallback)((d,x)=>{w(E=>E.map(A=>A.id===d?{...A,...x}:A)),Ne()},[Ne]),gc=(0,L.useCallback)((d,x)=>{w(E=>E.map(A=>A.id!==d?A:{...A,value:{...x(A.value),mode:"chat"}})),Ne()},[Ne]),sa=(d,x)=>{gc(d,E=>{let A={...E.completionParams??{},...x};for(let q of Object.keys(A))A[q]===void 0&&delete A[q];return{...E,completionParams:Object.keys(A).length>0?A:void 0}})},um=(0,L.useCallback)(()=>{let d=B?{provider:B.provider,model:B.model}:U[0]?{provider:U[0].provider,model:U[0].model}:{provider:"",model:""},x=new Set(g.map(A=>A.name)),E={id:`env-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,name:Un("MODEL_VAR",x),valueType:"llm",value:{provider:d.provider,model:d.model,mode:"chat"}};w(A=>[...A,E]),En(E.id),Ne()},[g,Ne,B,U]),dm=(0,L.useCallback)(d=>{let x=g.find(E=>E.id===d);x&&(w(E=>E.filter(A=>A.id!==d)),p(E=>E.map(A=>{let q=A.data;return(q.kind==="llm"||q.kind==="question-classifier")&&q.modelSelector?.[0]==="env"&&q.modelSelector[1]===x.name?{...A,data:{...A.data,modelSelector:void 0}}:A})),En(E=>E===d?g.find(A=>A.id!==d)?.id??null:E),Ne())},[g,Ne,p]),fm=(0,L.useCallback)((d,x)=>{let E=g.find(P=>P.id===d);if(!E)return;let A=new Set(g.filter(P=>P.id!==d).map(P=>P.name)),q=Un(x,A,E.name);q!==E.name&&(w(P=>P.map(ne=>ne.id===d?{...ne,name:q}:ne)),p(P=>P.map(ne=>{let H=ne.data;return(H.kind==="llm"||H.kind==="question-classifier")&&H.modelSelector?.[0]==="env"&&H.modelSelector[1]===E.name?{...ne,data:{...ne.data,modelSelector:["env",q]}}:ne})),Ne())},[g,Ne,p]),wc=()=>{if(!$||$.kind!=="llm"&&$.kind!=="question-classifier")return null;let d=$.modelSelector?.[0]==="env",x=$.modelSelector?.[1]??"",E=tt;return(0,l.jsxs)("div",{className:"wfc-model-source",children:[(0,l.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,l.jsx)("input",{type:"checkbox",checked:d,onChange:A=>{if(A.target.checked){let q=g[0];if(!q){ia();return}ue({modelSelector:["env",q.name]})}else ue({modelSelector:void 0})}}),(0,l.jsx)("span",{children:t("inspector.modelVariableMode")})]}),d?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.modelVariable")}),(0,l.jsxs)("select",{value:x,onChange:A=>{let q=A.target.value;ue({modelSelector:q===""?void 0:["env",q]})},children:[x!==""&&!E&&(0,l.jsxs)("option",{value:x,children:[t("inspector.modelVariableMissingOption"),": ",x]}),g.map(A=>(0,l.jsxs)("option",{value:A.name,children:[A.name," \xB7 ",A.value.provider," / ",A.value.model]},A.id))]})]}),E?(0,l.jsxs)("p",{className:"wfc-inspector-hint",children:[t("inspector.modelVariableBound")," ",(0,l.jsxs)("code",{children:[E.value.provider," / ",E.value.model]}),E.value.completionParams?` \xB7 ${t("inspector.modelVariableParamsOverride")}`:""]}):(0,l.jsx)("p",{className:"wfc-schema-error",children:t("inspector.modelVariableMissingHint")}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableHint")}),(0,l.jsx)("div",{className:"wfc-msg-add",children:(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:ia,children:t("inspector.manageModelVariables")})})]}):pc()]})},pm=()=>{if(!$||$.kind!=="llm")return null;let d=$.context?.enabled===!0,x=$.context?.variable??"",E=zs($),A=E.some(P=>P.editionType!=="jinja2"&&Px.test(P.text)),q=()=>{if(A)return;let P=E.map(H=>({...H})),ne=-1;for(let H=P.length-1;H>=0;H-=1)if(P[H].role==="user"&&P[H].editionType!=="jinja2"){ne=H;break}if(ne>=0){let H=P[ne];P[ne]={...H,text:`${H.text}${H.text.trim()===""?"":`
`}{{#context#}}`}}else P.push({role:"user",text:"{{#context#}}"});mc(P)};return(0,l.jsxs)("div",{className:"wfc-context-editor",children:[(0,l.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,l.jsx)("input",{type:"checkbox",checked:d,onChange:P=>ue({context:{enabled:P.target.checked,...x.trim()!==""?{variable:x}:{}}})}),(0,l.jsx)("span",{children:t("inspector.contextEnabled")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.contextVariable")}),(0,l.jsx)("input",{value:x,onChange:P=>ue({context:{enabled:d,...P.target.value!==""?{variable:P.target.value}:{}}}),placeholder:t("inspector.contextPlaceholder"),spellCheck:!1})]}),(0,l.jsx)("div",{className:"wfc-msg-add",children:(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:q,disabled:A,children:t("inspector.contextInsert")})}),(0,l.jsx)("small",{children:t("inspector.contextHint")}),(0,l.jsx)("small",{children:t("inspector.contextCitationsHint")}),d&&x.trim()===""&&(0,l.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextMissingVariable")}),d&&!A&&(0,l.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextNotUsed")}),!d&&A&&(0,l.jsx)("small",{className:"wfc-context-warn",children:t("inspector.contextPlaceholderDisabled")})]})},yc=()=>{if(!$||$.kind!=="llm"&&$.kind!=="question-classifier")return null;let d=$.vision?.enabled===!0,x=$.vision?.imagePaths??[],E=$.vision?.detail??"high",A=P=>{let ne=P.enabled??d,H=P.imagePaths??x,Z=P.detail??E;if(!ne&&H.length===0){ue({vision:void 0});return}ue({vision:{enabled:ne,...H.length>0?{imagePaths:H}:{},detail:Z}})},q=P=>{let ne=new Set,H=[];for(let Z of P.split(/\r?\n/)){let G=Z.trim();if(!(G===""||ne.has(G))&&(ne.add(G),H.push(G),H.length>=8))break}return H};return(0,l.jsxs)("div",{className:"wfc-context-editor wfc-vision-editor",children:[(0,l.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,l.jsx)("input",{type:"checkbox",checked:d,onChange:P=>A({enabled:P.target.checked})}),(0,l.jsx)("span",{children:t("inspector.visionEnabled")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.visionPaths")}),(0,l.jsx)("textarea",{rows:3,value:x.join(`
`),onChange:P=>A({imagePaths:q(P.target.value)}),placeholder:t("inspector.visionPlaceholder"),spellCheck:!1})]}),d&&(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.visionDetail")}),(0,l.jsxs)("select",{value:E,onChange:P=>A({detail:P.target.value==="low"?"low":"high"}),children:[(0,l.jsx)("option",{value:"high",children:t("inspector.visionDetailHigh")}),(0,l.jsx)("option",{value:"low",children:t("inspector.visionDetailLow")})]})]}),(0,l.jsx)("small",{children:t("inspector.visionHint")}),d&&(0,l.jsx)("small",{children:t("inspector.visionDetailHint")}),d&&x.length===0&&(0,l.jsx)("small",{className:"wfc-context-warn",children:t("inspector.visionEmpty")})]})},mm=()=>{if(!$||$.kind!=="end")return null;let d=$.outputs??[],x=H=>{let Z=new Set;for(let G of u){if(G.id===b)continue;let pe=G.data;for(let ve of pe.outputs??[])Z.add(ve.name)}for(let[G,pe]of d.entries())G!==H&&Z.add(pe.name);return Z},E=H=>{ue({outputs:H.length>0?H:void 0})},A=()=>{let H=Un("output",x(),"output");E([...d,{name:H,value:"{{input}}",type:"string"}])},q=(H,Z)=>{E(d.map((G,pe)=>pe===H?{...G,...Z}:G))},P=(H,Z)=>{let G=d[H];if(!G)return;let pe=Un(Z,x(H),G.name);pe!==G.name&&q(H,{name:pe})},ne=(H,Z)=>{let G=H+Z;if(G<0||G>=d.length)return;let pe=[...d],[ve]=pe.splice(H,1);pe.splice(G,0,ve),E(pe)};return(0,l.jsxs)("div",{className:"wfc-field wfc-output-editor",children:[(0,l.jsx)("span",{children:t("inspector.outputs")}),d.length===0?(0,l.jsx)("p",{className:"wfc-output-empty",children:t("inspector.outputEmpty")}):(0,l.jsx)("div",{className:"wfc-output-list",children:d.map((H,Z)=>(0,l.jsxs)("div",{className:"wfc-output-item",children:[(0,l.jsxs)("div",{className:"wfc-output-head",children:[(0,l.jsx)("input",{value:H.name,onChange:G=>P(Z,G.target.value),"aria-label":t("inspector.outputVariableName"),placeholder:t("inspector.outputVariableName"),spellCheck:!1}),(0,l.jsx)("select",{value:H.type,onChange:G=>q(Z,{type:G.target.value}),"aria-label":t("inspector.outputVariableType"),children:Yp.map(G=>(0,l.jsx)("option",{value:G,children:G},G))})]}),(0,l.jsx)("input",{value:H.value,onChange:G=>q(Z,{value:G.target.value}),placeholder:"{{input}}","aria-label":t("inspector.outputVariableValue"),spellCheck:!1}),(0,l.jsxs)("span",{className:"wfc-output-actions",children:[(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ne(Z,-1),disabled:Z===0,"aria-label":t("inspector.outputMoveUp"),title:t("inspector.outputMoveUp"),children:"\u2191"}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ne(Z,1),disabled:Z===d.length-1,"aria-label":t("inspector.outputMoveDown"),title:t("inspector.outputMoveDown"),children:"\u2193"}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>E(d.filter((G,pe)=>pe!==Z)),title:t("inspector.outputRemoveVariable"),children:t("inspector.outputRemoveVariable")})]})]},Z))}),(0,l.jsx)("div",{className:"wfc-msg-add",children:(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:A,children:t("inspector.outputAddVariable")})}),(0,l.jsx)("small",{children:t("inspector.outputsHint")})]})},hm=()=>{if(!$||$.kind!=="question-classifier")return null;let d=$.classes??[],x=H=>`${t("inspector.classifierDefaultLabel")} ${H}`,E=H=>{ue({classes:H})},A=(H,Z)=>{E(d.map((G,pe)=>pe===H?{...G,...Z}:G))},q=()=>{if(d.length>=20)return;let H=new Set(d.map(xt=>xt.id)),Z=d.length+1;for(;H.has(`class-${Z}`);)Z+=1;let G=new Set(d.map(xt=>xt.label)),pe=Z;for(;G.has(x(pe));)pe+=1;let ve=x(pe);E([...d,{id:`class-${Z}`,name:ve,label:ve}])},P=H=>{if(d.length<=1)return;let Z=d[H];Z&&(E(d.filter((G,pe)=>pe!==H)),b!==null&&h(G=>G.filter(pe=>!(pe.source===b&&pe.sourceHandle===Z.id))),Ne())},ne=(H,Z)=>{let G=H+Z;if(G<0||G>=d.length)return;let pe=[...d],[ve]=pe.splice(H,1);pe.splice(G,0,ve),E(pe)};return(0,l.jsxs)("div",{className:"wfc-classifier-editor",children:[(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.classifierHint")}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.classifierQuery")}),(0,l.jsx)("input",{value:$.query??"{{input}}",onChange:H=>ue({query:H.target.value}),placeholder:"{{input}}",spellCheck:!1}),(0,l.jsx)("small",{children:t("inspector.classifierQueryHint")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.classifierInstruction")}),(0,l.jsx)("textarea",{value:$.instruction??"",onChange:H=>ue({instruction:H.target.value}),rows:3,placeholder:t("inspector.classifierInstructionHint")}),(0,l.jsx)("small",{children:t("inspector.classifierInstructionHint")})]}),(0,l.jsxs)("div",{className:"wfc-field wfc-classifier-classes",children:[(0,l.jsx)("span",{children:t("inspector.classifierClasses")}),(0,l.jsx)("div",{className:"wfc-classifier-list",children:d.map((H,Z)=>(0,l.jsxs)("div",{className:"wfc-classifier-item",children:[(0,l.jsxs)("div",{className:"wfc-classifier-head",children:[(0,l.jsxs)("strong",{children:[t("inspector.classifierDefaultLabel")," ",Z+1]}),(0,l.jsxs)("span",{className:"wfc-classifier-actions",children:[(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ne(Z,-1),disabled:Z===0,"aria-label":t("inspector.classifierMoveUp"),title:t("inspector.classifierMoveUp"),children:"\u2191"}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>ne(Z,1),disabled:Z===d.length-1,"aria-label":t("inspector.classifierMoveDown"),title:t("inspector.classifierMoveDown"),children:"\u2193"}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>P(Z),disabled:d.length<=1,title:t("inspector.classifierRemoveClass"),children:t("inspector.classifierRemoveClass")})]})]}),(0,l.jsxs)("label",{className:"wfc-classifier-field",children:[(0,l.jsx)("span",{children:t("inspector.classifierClassLabel")}),(0,l.jsx)("input",{value:H.label,onChange:G=>A(Z,{label:G.target.value}),placeholder:t("inspector.classifierClassLabelPlaceholder"),spellCheck:!1})]}),(0,l.jsxs)("label",{className:"wfc-classifier-field",children:[(0,l.jsx)("span",{children:t("inspector.classifierClassName")}),(0,l.jsx)("textarea",{value:H.name,onChange:G=>A(Z,{name:G.target.value}),rows:2,placeholder:t("inspector.classifierClassNamePlaceholder")})]})]},H.id))}),(0,l.jsx)("div",{className:"wfc-msg-add",children:(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:q,disabled:d.length>=20,children:t("inspector.classifierAddClass")})}),(0,l.jsx)("small",{children:t("inspector.classifierClassesHint")})]}),yc(),wc(),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.temperature")}),(0,l.jsx)("input",{type:"number",min:0,max:2,step:.1,value:$.temperature??"",onChange:H=>ue({temperature:H.target.value===""?void 0:Number(H.target.value)}),disabled:tt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,l.jsx)("input",{value:$.reasoningEffort??"",onChange:H=>ue({reasoningEffort:H.target.value===""?void 0:H.target.value}),disabled:tt?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.maxTokens")}),(0,l.jsx)("input",{type:"number",min:1,step:1,value:$.maxTokens??"",onChange:H=>{let Z=H.target.value;if(Z===""){ue({maxTokens:void 0});return}let G=Number(Z);ue({maxTokens:Number.isFinite(G)?G:void 0})},disabled:tt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),tt?.value.completionParams!==void 0&&(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.classifierModelHint")})]})},gm=d=>t(d==="system"?"inspector.roleSystem":d==="assistant"?"inspector.roleAssistant":"inspector.roleUser"),wm=()=>{if(!$||$.kind!=="llm")return null;let d=zs($),x=$.jinja2Variables??[],E=d.some(we=>we.editionType==="jinja2"),A=we=>mc(we),q=we=>{ue({jinja2Variables:we.length>0?we:void 0})},P=we=>{A([...d,{role:we,text:""}])},ne=(we,Te)=>{A(d.map((Ce,Ke)=>Ke===we?{...Ce,...Te}:Ce))},H=we=>{d.length<=1||A(d.filter((Te,Ce)=>Ce!==we))},Z=(we,Te)=>{let Ce=we+Te;if(Ce<0||Ce>=d.length)return;let Ke=[...d],[Go]=Ke.splice(we,1);Ke.splice(Ce,0,Go),A(Ke)},G=()=>{let we=new Set(x.map(Te=>Te.name));q([...x,{name:Un("var",we,"var"),value:"{{input}}"}])},pe=(we,Te)=>{q(x.map((Ce,Ke)=>Ke===we?{...Ce,value:Te}:Ce))},ve=we=>{q(x.filter((Te,Ce)=>Ce!==we))},xt=(we,Te)=>{let Ce=x[we];if(!Ce)return;let Ke=new Set(x.filter((kt,ua)=>ua!==we).map(kt=>kt.name)),Go=Un(Te,Ke,Ce.name);Go!==Ce.name&&ue({promptMessages:d.map(kt=>kt.editionType!=="jinja2"||kt.jinja2Text===void 0?kt:{...kt,jinja2Text:Lx(kt.jinja2Text,Ce.name,Go)}),jinja2Variables:x.map((kt,ua)=>ua===we?{...kt,name:Go}:kt),systemPrompt:void 0,prompt:void 0})};return(0,l.jsxs)("div",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.promptMessages")}),(0,l.jsx)("div",{className:"wfc-msg-list",children:d.map((we,Te)=>{let Ce=we.editionType==="jinja2";return(0,l.jsxs)("div",{className:"wfc-msg",children:[(0,l.jsxs)("div",{className:"wfc-msg-head",children:[(0,l.jsx)("select",{className:"wfc-msg-role",value:we.role,"aria-label":t("inspector.messageRole"),onChange:Ke=>ne(Te,{role:Ke.target.value}),children:Kp.map(Ke=>(0,l.jsx)("option",{value:Ke,children:gm(Ke)},Ke))}),(0,l.jsx)("button",{type:"button",className:`wfc-btn is-ghost wfc-msg-mode${Ce?" is-active":""}`,"aria-pressed":Ce,title:t("inspector.jinja2ToggleTitle"),onClick:()=>ne(Te,Ce?{editionType:"text"}:{editionType:"jinja2",jinja2Text:we.jinja2Text??we.text}),children:t("inspector.jinja2")}),(0,l.jsxs)("span",{className:"wfc-msg-actions",children:[(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>Z(Te,-1),disabled:Te===0,"aria-label":t("inspector.moveMessageUp"),title:t("inspector.moveMessageUp"),children:"\u2191"}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>Z(Te,1),disabled:Te===d.length-1,"aria-label":t("inspector.moveMessageDown"),title:t("inspector.moveMessageDown"),children:"\u2193"}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-msg-action",onClick:()=>H(Te),disabled:d.length<=1,title:t("inspector.removeMessage"),children:t("inspector.removeMessage")})]})]}),(0,l.jsx)("textarea",{value:Ce?we.jinja2Text??"":we.text,onChange:Ke=>ne(Te,Ce?{jinja2Text:Ke.target.value}:{text:Ke.target.value}),rows:we.role==="system"?3:4,placeholder:Ce?t("inspector.jinja2Placeholder"):we.role==="assistant"?t("inspector.roleAssistant"):"{{input}}",spellCheck:!1})]},Te)})}),(0,l.jsxs)("div",{className:"wfc-msg-add",children:[(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>P("system"),children:t("inspector.addSystem")}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>P("user"),children:t("inspector.addUser")}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>P("assistant"),children:t("inspector.addAssistant")})]}),(0,l.jsx)("small",{children:t("inspector.promptMessagesHint")}),E&&(0,l.jsxs)("div",{className:"wfc-jinja2",children:[(0,l.jsxs)("div",{className:"wfc-jinja2-head",children:[(0,l.jsx)("strong",{children:t("inspector.jinja2Vars")}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:G,children:t("inspector.jinja2AddVar")})]}),(0,l.jsx)("small",{children:t("inspector.jinja2ModeHint")}),(0,l.jsx)("small",{children:t("inspector.jinja2VarsHint")}),x.length===0?(0,l.jsx)("div",{className:"wfc-jinja2-empty",children:t("inspector.jinja2NoVars")}):x.map((we,Te)=>(0,l.jsxs)("div",{className:"wfc-jinja2-row",children:[(0,l.jsx)("input",{value:we.name,onChange:Ce=>xt(Te,Ce.target.value),placeholder:t("inspector.jinja2VarNamePlaceholder"),"aria-label":t("inspector.jinja2VarName"),spellCheck:!1}),(0,l.jsx)("input",{value:we.value,onChange:Ce=>pe(Te,Ce.target.value),placeholder:t("inspector.jinja2VarValuePlaceholder"),"aria-label":t("inspector.jinja2VarValue"),spellCheck:!1}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-jinja2-remove",onClick:()=>ve(Te),title:t("inspector.jinja2RemoveVar"),children:t("inspector.jinja2RemoveVar")})]},Te))]})]})},ym=async()=>{if(!$||$.kind!=="llm"||b===null)return;let d=R.trim();if(d===""){Q(t("inspector.schemaAiDescriptionRequired"));return}let x=b,E=$,A=E.modelSelector?.[0]==="env"?E.modelSelector[1]:void 0,q=A?g.find(ve=>ve.name===A):void 0;if(A&&!q){Q(t("inspector.modelVariableMissingHint"));return}let P=q?.value.completionParams,ne=q?.value.provider??E.provider,H=q?.value.model??E.model,Z=P?P.reasoningEffort:E.reasoningEffort,G=P?P.temperature:E.temperature,pe=P?P.maxTokens:E.maxTokens;X(!0),Q(null);try{let ve=await $e("generate-schema",{description:d,...ne?{provider:ne}:{},...H?{model:H}:{},...Z?{reasoningEffort:Z}:{},...typeof G=="number"?{temperature:G}:{},...typeof pe=="number"?{maxTokens:pe}:{}},18e4);if(typeof ve.schema!="string"||ve.schema.trim()==="")throw new Be("AI \u672A\u8FD4\u56DE JSON Schema","LLM_SCHEMA_GENERATION_FAILED");p(xt=>xt.map(we=>we.id===x?{...we,data:{...we.data,structuredOutputSchema:ve.schema}}:we)),Ne(),de.current===x&&(D("json"),Q(null))}catch(ve){de.current===x&&Q(be(ve))}finally{de.current===x&&X(!1)}},bm=()=>{if(!$||$.kind!=="llm")return null;let d=$.structuredOutputEnabled===!0,x=$.structuredOutputSchema??"",E=null;if(x.trim()==="")E=t("inspector.schemaEmpty");else try{let A=JSON.parse(x);(A===null||typeof A!="object"||Array.isArray(A))&&(E=t("inspector.schemaMustObject"))}catch(A){E=`${t("inspector.schemaInvalidPrefix")}${A instanceof Error?A.message:String(A)}`}return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,l.jsx)("input",{type:"checkbox",checked:d,onChange:A=>{let q=A.target.checked;ue({structuredOutputEnabled:q?!0:void 0,...q&&x.trim()===""?{structuredOutputSchema:Qp}:{}}),q&&D("fields")}}),(0,l.jsx)("span",{children:t("inspector.structuredOutput")})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputHint")}),d&&(0,l.jsxs)("div",{className:"wfc-field",children:[(0,l.jsxs)("div",{className:"wfc-schema-tabs",role:"tablist","aria-label":t("inspector.structuredOutput"),children:[(0,l.jsx)("button",{type:"button",role:"tab","aria-selected":I==="fields",className:`wfc-btn is-ghost ${I==="fields"?"is-active":""}`,onClick:()=>D("fields"),children:t("inspector.schemaFields")}),(0,l.jsx)("button",{type:"button",role:"tab","aria-selected":I==="json",className:`wfc-btn is-ghost ${I==="json"?"is-active":""}`,onClick:()=>D("json"),children:t("inspector.schemaJson")}),(0,l.jsx)("button",{type:"button",role:"tab","aria-selected":I==="ai",className:`wfc-btn is-ghost ${I==="ai"?"is-active":""}`,onClick:()=>D("ai"),children:t("inspector.schemaAi")})]}),I==="fields"?(0,l.jsx)(Xx,{schemaText:x,onChange:A=>ue({structuredOutputSchema:A}),t}):I==="json"?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("textarea",{className:"wfc-code-input",value:x,onChange:A=>ue({structuredOutputSchema:A.target.value}),rows:12,spellCheck:!1,placeholder:Qp}),E!==null&&(0,l.jsx)("p",{className:"wfc-schema-error",children:E})]}):(0,l.jsxs)("div",{className:"wfc-schema-ai",children:[(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiHint")}),(0,l.jsx)("textarea",{value:R,onChange:A=>j(A.target.value),rows:4,placeholder:t("inspector.schemaAiPlaceholder"),"aria-label":t("inspector.schemaAiDescription")}),J!==null&&(0,l.jsx)("p",{className:"wfc-schema-error",children:J}),(0,l.jsx)("div",{className:"wfc-msg-add",children:(0,l.jsx)("button",{type:"button",className:"wfc-btn",disabled:F||R.trim()==="",onClick:()=>{ym()},children:t(F?"inspector.schemaAiGenerating":"inspector.schemaAiGenerate")})}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.schemaAiResultHint")})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.structuredOutputResultHint")})]})]})},vm=d=>{if(!$||b===null)return;let x=()=>{h(E=>E.filter(A=>!(A.source===b&&A.sourceHandle==="fail-branch")))};if(d==="none"){x(),ue({errorStrategy:void 0,defaultValues:void 0});return}if(d==="default-value"){x();let E=$.defaultValues,A=E&&E.length>0?E:ac($.kind);ue({errorStrategy:"default-value",defaultValues:A});return}ue({errorStrategy:"fail-branch",defaultValues:void 0})},Xo=d=>{if(!$)return;let x=$.retryConfig??{enabled:!1,maxRetries:Rt.maxRetries,retryIntervalMs:Rt.retryIntervalMs};ue({retryConfig:{...x,...d}})},xm=()=>{if(!$||!em.includes($.kind))return null;let d=$.retryConfig,x=d?.enabled===!0,E=d?.exponentialBackoff,A=$.errorStrategy??"none",q=$.defaultValues,P=q&&q.length>0?q:A==="default-value"?ac($.kind):[],ne=G=>ue({defaultValues:G}),H=(G,pe)=>{ne(P.map((ve,xt)=>xt===G?{...ve,...pe}:ve))},Z=G=>{Xo({exponentialBackoff:{enabled:E?.enabled??!0,multiplier:E?.multiplier??Rt.backoffMultiplier,maxIntervalMs:E?.maxIntervalMs??Rt.backoffMaxIntervalMs,...G}})};return(0,l.jsxs)("div",{className:"wfc-error-editor",children:[(0,l.jsx)("div",{className:"wfc-error-title",children:t("inspector.errorHandling")}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryHint")}),(0,l.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,l.jsx)("input",{type:"checkbox",checked:x,onChange:G=>{let pe=G.target.checked;Xo(pe?{enabled:!0,maxRetries:d?.maxRetries??Rt.maxRetries,retryIntervalMs:d?.retryIntervalMs??Rt.retryIntervalMs,...E?{exponentialBackoff:E}:{}}:{enabled:!1})}}),(0,l.jsx)("span",{children:t("inspector.retryOnFailure")})]}),x&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("div",{className:"wfc-error-grid",children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.retryMax")}),(0,l.jsx)("input",{type:"number",min:1,max:10,step:1,value:d?.maxRetries??Rt.maxRetries,onChange:G=>Xo({maxRetries:Bs(G.target.value,1,10,d?.maxRetries??Rt.maxRetries)})})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.retryInterval")}),(0,l.jsx)("input",{type:"number",min:100,max:5e3,step:100,value:d?.retryIntervalMs??Rt.retryIntervalMs,onChange:G=>Xo({retryIntervalMs:Bs(G.target.value,100,5e3,d?.retryIntervalMs??Rt.retryIntervalMs)})})]})]}),(0,l.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,l.jsx)("input",{type:"checkbox",checked:E?.enabled===!0,onChange:G=>Z({enabled:G.target.checked})}),(0,l.jsx)("span",{children:t("inspector.retryBackoff")})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.retryBackoffHint")}),E?.enabled===!0&&(0,l.jsxs)("div",{className:"wfc-error-grid",children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.retryMultiplier")}),(0,l.jsx)("input",{type:"number",min:1,max:10,step:.1,value:E.multiplier,onChange:G=>Z({multiplier:tm(G.target.value,1,10,E.multiplier)})})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.retryMaxInterval")}),(0,l.jsx)("input",{type:"number",min:100,max:6e5,step:100,value:E.maxIntervalMs,onChange:G=>Z({maxIntervalMs:Bs(G.target.value,100,6e5,E.maxIntervalMs)})})]})]})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.errorStrategy")}),(0,l.jsxs)("select",{value:A,onChange:G=>vm(G.target.value),children:[(0,l.jsx)("option",{value:"none",children:t("inspector.errorStrategyNone")}),(0,l.jsx)("option",{value:"default-value",children:t("inspector.errorStrategyDefault")}),(0,l.jsx)("option",{value:"fail-branch",children:t("inspector.errorStrategyFailBranch")})]})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.errorHandlingHint")}),A==="fail-branch"&&(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.failBranchHint")}),A==="default-value"&&(0,l.jsxs)("div",{className:"wfc-error-defaults",children:[(0,l.jsx)("div",{className:"wfc-error-subtitle",children:t("inspector.defaultValues")}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValuesHint")}),P.map((G,pe)=>(0,l.jsxs)("div",{className:"wfc-error-default-row",children:[$.kind==="code"?(0,l.jsx)("input",{value:G.key,placeholder:t("inspector.defaultValueKeyPlaceholder"),"aria-label":t("inspector.defaultValueKey"),onChange:ve=>H(pe,{key:ve.target.value.slice(0,80)})}):(0,l.jsx)("span",{className:"wfc-error-default-key",children:G.key}),$.kind==="code"?(0,l.jsx)("select",{value:G.type,"aria-label":t("inspector.defaultValueType"),onChange:ve=>H(pe,{type:ve.target.value}),children:Ix.map(ve=>(0,l.jsx)("option",{value:ve,children:ve},ve))}):(0,l.jsx)("span",{className:"wfc-error-default-type",children:G.type}),(0,l.jsx)("input",{value:G.value,"aria-label":`${t("inspector.defaultValueValue")} ${G.key}`,onChange:ve=>H(pe,{value:ve.target.value.slice(0,2e4)})}),$.kind==="code"&&(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost wfc-error-default-remove",onClick:()=>ne(P.filter((ve,xt)=>xt!==pe)),children:t("inspector.defaultValueRemove")})]},`${G.key}-${pe}`)),$.kind==="code"&&(0,l.jsx)("div",{className:"wfc-msg-add",children:(0,l.jsx)("button",{type:"button",className:"wfc-btn is-ghost",onClick:()=>ne([...P,{key:"",type:"string",value:""}]),children:t("inspector.defaultValueAdd")})}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.defaultValueErrorsHint")})]})]})},km=()=>{if(!Jt)return null;let d=_n!==null&&g.some(P=>P.id===_n)?_n:g[0]?.id??null,x=d!==null?g.find(P=>P.id===d)??null:null,E=x&&x.value.provider&&x.value.model?`${x.value.provider}\0${x.value.model}`:"",A=new Map;for(let P of U){let ne=A.get(P.provider)??[];ne.push(P),A.set(P.provider,ne)}let q=x?U.some(P=>P.provider===x.value.provider&&P.model===x.value.model):!1;return(0,l.jsx)("div",{className:"wfc-monitor-backdrop wfc-env-backdrop",role:"presentation",onClick:hc,children:(0,l.jsxs)("div",{className:"wfc-monitor wfc-env-modal",role:"dialog","aria-modal":"true","aria-label":t("env.title"),onClick:P=>P.stopPropagation(),children:[(0,l.jsxs)("div",{className:"wfc-monitor-head",children:[(0,l.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,l.jsx)("strong",{children:t("env.title")}),(0,l.jsx)("span",{children:t("env.subtitle")})]}),(0,l.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:hc,children:t("env.close")})})]}),(0,l.jsxs)("div",{className:"wfc-env-body",children:[(0,l.jsxs)("aside",{className:"wfc-env-list",children:[g.length===0?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")}):g.map(P=>(0,l.jsxs)("button",{type:"button",className:`wfc-env-item${d===P.id?" is-active":""}`,onClick:()=>En(P.id),children:[(0,l.jsx)("strong",{children:P.name}),(0,l.jsxs)("small",{children:[P.value.provider," / ",P.value.model]})]},P.id)),(0,l.jsx)("button",{type:"button",className:"wfc-btn",onClick:um,children:t("env.new")})]}),(0,l.jsx)("div",{className:"wfc-env-form",children:x?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("env.name")}),(0,l.jsx)("input",{value:x.name,onChange:P=>fm(x.id,P.target.value),placeholder:t("env.namePlaceholder"),spellCheck:!1}),(0,l.jsx)("small",{children:t("env.nameHint")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("env.model")}),(0,l.jsxs)("select",{value:E,onChange:P=>{let ne=P.target.value;if(ne==="")return;let[H,...Z]=ne.split("\0");gc(x.id,G=>({...G,provider:H,model:Z.join("\0")}))},children:[E===""&&(0,l.jsx)("option",{value:"",children:t("env.modelPlaceholder")}),x.value.provider&&x.value.model&&!q&&(0,l.jsxs)("option",{value:E,children:[x.value.provider," / ",x.value.model]}),Array.from(A.entries()).map(([P,ne])=>(0,l.jsx)("optgroup",{label:P,children:ne.map(H=>(0,l.jsx)("option",{value:`${H.provider}\0${H.model}`,children:H.name&&H.name!==H.model?`${H.name} (${H.model})`:H.model},`${H.provider}\0${H.model}`))},P))]}),E===""&&(0,l.jsx)("small",{className:"wfc-schema-error",children:t("env.modelMissing")})]}),(0,l.jsxs)("div",{className:"wfc-error-grid",children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("env.temperature")}),(0,l.jsx)("input",{type:"number",min:0,max:2,step:.1,value:x.value.completionParams?.temperature??"",onChange:P=>{let ne=P.target.value;sa(x.id,{temperature:ne===""?void 0:tm(ne,0,2,x.value.completionParams?.temperature??0)})},placeholder:"\u2014"})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("env.maxTokens")}),(0,l.jsx)("input",{type:"number",min:1,step:1,value:x.value.completionParams?.maxTokens??"",onChange:P=>{let ne=P.target.value;sa(x.id,{maxTokens:ne===""?void 0:Bs(ne,1,1e6,x.value.completionParams?.maxTokens??1)})},placeholder:"\u2014"})]})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("env.reasoningEffort")}),(0,l.jsx)("input",{value:x.value.completionParams?.reasoningEffort??"",onChange:P=>{let ne=P.target.value;sa(x.id,{reasoningEffort:ne.trim()===""?void 0:ne.slice(0,100)})},placeholder:"off / low / high / max",spellCheck:!1})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("env.completionHint")}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("env.description")}),(0,l.jsx)("input",{value:x.description??"",onChange:P=>cm(x.id,{description:P.target.value.slice(0,500)}),maxLength:500})]}),(0,l.jsxs)("div",{className:"wfc-env-danger-row",children:[(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("env.deleteHint")}),(0,l.jsx)("button",{type:"button",className:"wfc-btn is-danger",onClick:()=>dm(x.id),children:t("env.delete")})]})]}):(0,l.jsx)("div",{className:"wfc-run-empty",children:t("env.empty")})})]})]})})},Jo=(0,L.useCallback)(d=>{b!==null&&(p(x=>x.map(E=>{if(E.id!==b)return E;let A=E.data;return{...E,data:{...E.data,conditions:d([...A.conditions??[]])}}})),Ne())},[Ne,b,p]),oi=(0,L.useCallback)(d=>{b!==null&&(p(x=>x.map(E=>{if(E.id!==b)return E;let A=E.data;return{...E,data:{...E.data,assignments:d([...A.assignments??[]])}}})),Ne())},[Ne,b,p]),ri=(0,L.useCallback)(d=>{b!==null&&(p(x=>x.map(E=>{if(E.id!==b)return E;let A=E.data;return{...E,data:{...E.data,headers:d([...A.headers??[]])}}})),Ne())},[Ne,b,p]),Sm=(0,L.useCallback)(()=>{b!==null&&(p(d=>d.filter(x=>x.id!==b)),h(d=>d.filter(x=>x.source!==b&&x.target!==b)),N(null),Ne())},[Ne,b,h,p]),to=(0,L.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:u.map(d=>({id:String(d.id),type:d.data.kind,position:{x:d.position?.x??0,y:d.position?.y??0},data:{...d.data}})),edges:f.map(d=>({id:String(d.id),source:String(d.source),target:String(d.target),sourceHandle:typeof d.sourceHandle=="string"?d.sourceHandle:null,targetHandle:typeof d.targetHandle=="string"?d.targetHandle:null}))},environmentVariables:JSON.parse(JSON.stringify(g??[]))}}),[f,g,o,u]),be=(0,L.useCallback)(d=>d instanceof Be?d.code?`${d.message}\uFF08${d.code}\uFF09`:d.message:d instanceof Error?d.message:String(d),[]),Nm=(0,L.useCallback)(async()=>{if(S===null){C("save"),ee(null);try{let d=await $e("save",{workflow:to(),id:a},6e4);W(d.savedAt),s(d.apps),c(d.id),M(!1),De(t("status.saved"))}catch(d){ee(be(d))}finally{C(null)}}},[S,a,be,t,to]),_m=(0,L.useCallback)(async()=>{if(S===null&&!(T&&!window.confirm(t("run.confirmReload")))){C("load"),ee(null),De(t("status.loading"));try{let d=await $e("bootstrap",{},6e4);Je(d.workflow),d.apps&&s(d.apps),(d.activeId??d.appId)&&c(d.activeId??d.appId??"default"),W(d.savedAt),Y(d.model),_(d.models??[]),ae(d.warning??null),M(!1),De("")}catch(d){ee(be(d)),De("")}finally{C(null)}}},[Je,S,T,be,t]),ii=(0,L.useCallback)(async()=>{try{let x=(await $e("run-history",{id:a,limit:20},3e4)).runs??[];le(x),x.length===0&&ge(!1)}catch{}},[a]);(0,L.useEffect)(()=>{if(!v)return;let d=!0;return $e("run-history",{id:a,limit:20},3e4).then(x=>{if(!d)return;let E=x.runs??[];le(E),E.length===0&&ge(!1)}).catch(()=>{d&&le([])}),()=>{d=!1}},[a,v]),(0,L.useEffect)(()=>{de.current=b,j(""),Q(null),X(!1)},[b]),(0,L.useEffect)(()=>()=>{ln.current?.abort()},[]);let no=(0,L.useCallback)(async(d,x)=>{if(S!==null)return;let E=new AbortController;ln.current=E,C("run"),ee(null),te(null),ce(null),ge(!1),Ye(null),ot(d??null),Fe({});let A=d?.kind==="single"?"Single":"To";De(d?`${t(`status.running${A}`)}\u300C${d.title}\u300D`:t("status.running"));try{let q=to(),P=q.workflow.graph.nodes.find(H=>H.type==="start"),ne={result:null};if(await $x("run-stream",{workflow:q,id:a,input:x??P?.data.input??"",...d?d.kind==="single"?{onlyNodeId:d.nodeId}:{stopAtNodeId:d.nodeId}:{}},H=>{if(H.type==="run-start")ce({startedAt:H.at,nodes:[],tokens:{},reasoning:{},retries:{}}),Fe({});else if(H.type==="node-start")Fe(Z=>({...Z,[H.nodeId]:"running"})),ce(Z=>{let G=Z??{startedAt:Date.now(),nodes:[],tokens:{},reasoning:{},retries:{}};return{...G,nodes:[...G.nodes,{nodeId:H.nodeId,nodeType:H.nodeType,title:H.title,index:H.index,status:"running"}]}});else if(H.type==="node-token")ce(Z=>Z&&{...Z,tokens:{...Z.tokens,[H.nodeId]:(Z.tokens[H.nodeId]??"")+H.delta}});else if(H.type==="node-reasoning")ce(Z=>Z&&{...Z,reasoning:{...Z.reasoning,[H.nodeId]:(Z.reasoning[H.nodeId]??"")+H.delta}});else if(H.type==="node-retry")Fe(Z=>({...Z,[H.nodeId]:"running"})),ce(Z=>Z&&{...Z,tokens:{...Z.tokens,[H.nodeId]:""},reasoning:{...Z.reasoning,[H.nodeId]:""},retries:{...Z.retries??{},[H.nodeId]:{attempt:H.attempt,maxRetries:H.maxRetries,message:H.error.message}}});else if(H.type==="node-end"){let Z=H.step.fallback==="fail-branch";Fe(G=>({...G,[H.nodeId]:Z?"error":"done"})),ce(G=>{if(!G)return G;let pe={...G.tokens};return H.step.fallback==="fail-branch"?pe[H.nodeId]="":H.step.fallback==="default-value"&&(pe[H.nodeId]=H.step.output),{...G,...H.step.fallback?{reasoning:{...G.reasoning,[H.nodeId]:""}}:{},tokens:pe,nodes:G.nodes.map(ve=>ve.nodeId===H.nodeId?{...ve,status:Z?"error":"done"}:ve)}})}else H.type==="run-end"&&(ne.result=H.result,Fe(Z=>{let G={...Z};for(let pe of Object.keys(G))G[pe]==="running"&&(G[pe]="done");return G}),te(H.result))},6e5,E.signal),!ne.result)throw new Be("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");De(d?`${t(`status.ran${A}`)}\u300C${d.title}\u300D`:t("status.done")),ce(null)}catch(q){ee(E.signal.aborted?t("run.cancelled"):be(q)),De(""),ce(null),Fe(P=>{let ne={...P};for(let H of Object.keys(ne))ne[H]==="running"&&(ne[H]="error");return ne})}finally{ln.current===E&&(ln.current=null),C(null),d||(E.signal.aborted?window.setTimeout(()=>{ii()},800):ii())}},[S,a,be,ii,t,to]),Em=(0,L.useCallback)(()=>{no()},[no]),Cm=(0,L.useCallback)(()=>{!Ue||!$||S!==null||no({nodeId:Ue.id,title:$.title||Ue.id,kind:"to"})},[S,no,$,Ue]),Mm=(0,L.useCallback)(()=>{if(!Ue||!$||S!==null)return;let d=u.find(E=>E.data.kind==="start"),x=d?d.data:null;ft(x?.input??""),Xe(!0)},[S,u,$,Ue]),bc=(0,L.useCallback)(()=>Xe(!1),[]),Tm=(0,L.useCallback)(()=>{!Ue||!$||(Xe(!1),no({nodeId:Ue.id,title:$.title||Ue.id,kind:"single"},at))},[no,$,Ue,at]);(0,L.useEffect)(()=>{if(!bt)return;let d=x=>{x.key==="Escape"&&Xe(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[bt]);let vc=(0,L.useCallback)(()=>{ln.current?.abort()},[]),aa=(0,L.useCallback)(async()=>{jr(!0),Kr(null);try{let d=await $e("monitor",{limit:20},3e4);Ws(d)}catch(d){Kr(be(d))}finally{jr(!1)}},[be]),Am=(0,L.useCallback)(()=>{$o(!0),aa()},[aa]),xc=(0,L.useCallback)(()=>{$o(!1)},[]);(0,L.useEffect)(()=>{if(!Ro)return;let d=x=>{x.key==="Escape"&&$o(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[Ro]);let si=(0,L.useCallback)(async d=>{zo(!0),Ie(null);try{let x=await $e("knowledge-get",{id:d},3e4);Xn(x.base)}catch(x){Ie(be(x)),Xn(null)}finally{zo(!1)}},[be]),vt=(0,L.useCallback)(async d=>{Wr(!0),Ie(null);try{let E=(await $e("knowledge-list",{},3e4)).bases??[];Xs(E),Zr(E);let A=d&&E.some(q=>q.id===d)?d:E[0]?.id??null;Ur(A),Cn(null),A?await si(A):(Xn(null),zo(!1))}catch(x){Ie(be(x))}finally{Wr(!1)}},[be,si]);(0,L.useEffect)(()=>{if(!v||!b||$?.kind!=="knowledge-retrieval")return;let d=!0;return $e("knowledge-list",{},3e4).then(x=>{d&&Zr(x.bases??[])}).catch(()=>{}),()=>{d=!1}},[v,b,$?.kind]);let kc=(0,L.useCallback)(()=>{Vo(!0),Ie(null),Cn(null),vt()},[vt]),Sc=(0,L.useCallback)(()=>Vo(!1),[]),Im=(0,L.useCallback)(d=>{Ur(d),Cn(null),Ie(null),si(d)},[si]);(0,L.useEffect)(()=>{if(!Ho)return;let d=x=>{x.key==="Escape"&&Vo(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[Ho]);let Dm=(0,L.useCallback)(async()=>{if(ze)return;let d=Bo.trim();if(d===""){Ie(t("kb.nameRequired"));return}pt("create"),Ie(null);try{let x=await $e("knowledge-create",{name:d,description:jo.trim()},3e4);Jr(""),Gr(""),await vt(x.base.id)}catch(x){Ie(be(x))}finally{pt(null)}},[be,ze,jo,Bo,vt,t]),Om=(0,L.useCallback)(async()=>{if(!(!Me||ze)&&window.confirm(t("kb.kbDeleteConfirm"))){pt("delete-kb"),Ie(null);try{await $e("knowledge-delete",{id:Me.id},3e4),Xn(null),Cn(null),await vt()}catch(d){Ie(be(d))}finally{pt(null)}}},[be,ze,Me,vt,t]),Pm=(0,L.useCallback)(async()=>{if(!Me||ze)return;let d=Gn.trim();if(d===""){Ie(t("kb.textRequired"));return}pt("add-doc"),Ie(null);try{await $e("knowledge-add-doc",{kbId:Me.id,title:Fo.trim(),text:d},6e4),Jn(""),Zn(""),await vt(Me.id)}catch(x){Ie(be(x))}finally{pt(null)}},[be,ze,Me,Gn,Fo,vt,t]),Lm=(0,L.useCallback)(async d=>{let x=d.target.files?.[0];if(d.target.value="",!!x){Ie(null);try{let E=await x.text();if(E.trim()===""){Ie(t("kb.fileEmpty"));return}if(E.length>3e5){Ie(t("kb.fileTooLarge"));return}Jn(A=>A.trim()!==""?A:x.name.replace(/\.[^.]+$/,"").slice(0,120)),Zn(E)}catch{Ie(t("kb.fileReadFailed"))}}},[t]),Rm=(0,L.useCallback)(async d=>{if(!(!Me||ze)&&window.confirm(t("kb.docDeleteConfirm"))){pt("delete-doc"),Ie(null);try{await $e("knowledge-delete-doc",{kbId:Me.id,docId:d},3e4),await vt(Me.id)}catch(x){Ie(be(x))}finally{pt(null)}}},[be,ze,Me,vt,t]),$m=(0,L.useCallback)(async()=>{if(!Me||ze)return;let d=Ko.trim();if(d===""){Ie(t("kb.queryRequired"));return}pt("query"),Ie(null);try{let x=Math.min(10,Math.max(1,Math.round(Number(qo)||3))),E=await $e("knowledge-query",{kbId:Me.id,query:d,topK:x},6e4);Cn(E.result)}catch(x){Ie(be(x))}finally{pt(null)}},[be,ze,Me,Ko,qo,t]);(0,L.useEffect)(()=>{$t&&Qr.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[$t]);let Hm=(0,L.useCallback)(d=>{if(ge(!1),ce(null),ot(null),Fe({}),Ye(d.id),De(`${t("run.historyView")} \xB7 ${js(d.startedAt)}`),d.status==="success"&&d.result)te(d.result),ee(null);else{te(null);let x=d.error?.message??t("run.historyFailed");ee(d.error?.code?`${x}\uFF08${d.error.code}\uFF09`:x)}},[t]),Vm=(0,L.useCallback)(async()=>{if(!Se&&window.confirm(t("run.clearHistoryConfirm"))){Ve(!0);try{let d=await $e("run-history",{id:a,limit:20,clear:!0},3e4);le(d.runs??[]),ge(!1),Ye(null)}catch(d){ee(be(d))}finally{Ve(!1)}}},[a,be,Se,t]),zm=(0,L.useCallback)(async d=>{let x=d.target.value;if(!(x===a||S!==null)&&!(T&&!window.confirm(t("toolbar.switchConfirm")))){C("load"),ee(null),De(t("status.loading"));try{let E=await $e("bootstrap",{id:x},6e4);Je(E.workflow),s(E.apps??i),c(E.activeId??x),W(E.savedAt),Y(E.model),_(E.models??[]),ae(E.warning??null),M(!1),De("")}catch(E){ee(be(E)),De("")}finally{C(null)}}},[i,Je,S,a,T,be,t]),Bm=(0,L.useCallback)(async()=>{if(S===null&&!(T&&!window.confirm(t("toolbar.switchConfirm")))){C("load"),ee(null);try{let d=await $e("create",{name:t("toolbar.untitled")},6e4);Je(d.workflow),s(d.apps),c(d.id),W(d.savedAt),ae(null),M(!1),De("")}catch(d){ee(be(d))}finally{C(null)}}},[Je,S,T,be,t]),jm=(0,L.useCallback)(async()=>{if(S===null&&!(T&&!window.confirm(t("toolbar.duplicateConfirm")))){C("load"),ee(null);try{let d=await $e("duplicate",{id:a},6e4);Je(d.workflow),s(d.apps),c(d.id),W(d.savedAt),ae(null),M(!1),De("")}catch(d){ee(be(d))}finally{C(null)}}},[Je,S,a,T,be,t]),Fm=(0,L.useCallback)(async()=>{if(S===null&&window.confirm(t("toolbar.deleteConfirm"))){C("load"),ee(null);try{let d=await $e("delete",{id:a},6e4);Je(d.workflow),s(d.apps),c(d.activeId),W(d.savedAt),ae(d.warning??null),M(!1),De("")}catch(d){ee(be(d))}finally{C(null)}}},[Je,S,a,be,t]),Km=(0,L.useCallback)(async d=>{let x=d.target.files?.[0];if(d.target.value="",!(!x||S!==null)&&!(T&&!window.confirm(t("toolbar.importConfirm")))){C("load"),ee(null);try{let E=await x.text(),A;try{A=ja(E)}catch(P){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${P instanceof Error?P.message:String(P)}`)}let q=await $e("import-dsl",{dsl:A},6e4);Je(q.workflow),s(P=>P.map(ne=>ne.id===a?{...ne,name:q.workflow.app.name}:ne)),ae(q.warnings&&q.warnings.length>0?q.warnings.join("\uFF1B"):null),M(!0),De(t("toolbar.imported"))}catch(E){ee(be(E)),De("")}finally{C(null)}}},[Je,S,a,T,be,t]),qm=(0,L.useCallback)(async()=>{if(S===null){C("save"),ee(null);try{let d=await $e("export-dsl",{workflow:to(),saveToFile:!0},6e4);ae(d.warnings&&d.warnings.length>0?d.warnings.join("\uFF1B"):null),De(d.path?`${t("toolbar.exported")} \u2192 ${d.path}`:t("toolbar.exported"))}catch(d){ee(be(d)),De("")}finally{C(null)}}},[S,be,t,to]);(0,L.useEffect)(()=>{if(!v)return;let d=Us(o,u,f,g),x=Ht.current;if(!(x.current&&Lo(d)===Lo(x.current)))return et.current!==null&&window.clearTimeout(et.current),et.current=window.setTimeout(()=>{et.current=null;let E=Us(o,u,f,g),A=Ht.current;if(!A.current){A.current=E,Mn(q=>q+1);return}Lo(E)!==Lo(A.current)&&(A.past=[...A.past.slice(-49),A.current],A.future=[],A.current=E,Mn(q=>q+1))},350),()=>{et.current!==null&&(window.clearTimeout(et.current),et.current=null)}},[g,o,u,f,v]);let ai=(0,L.useCallback)(()=>{et.current!==null&&(window.clearTimeout(et.current),et.current=null);let d=Us(o,u,f,g),x=Ht.current;if(!x.current){x.current=d;return}Lo(d)!==Lo(x.current)&&(x.past=[...x.past.slice(-49),x.current],x.future=[],x.current=d)},[g,o,u,f]),li=(0,L.useCallback)(d=>{r(d.name),p(d.nodes.map(x=>({id:x.id,type:x.type,position:{x:x.position.x,y:x.position.y},data:JSON.parse(JSON.stringify(x.data??{}))}))),h(d.edges.map(x=>{let E=qs(x.sourceHandle);return{...x,...E?{style:E}:{}}})),w(JSON.parse(JSON.stringify(d.environmentVariables??[]))),N(null),M(!0),ee(null)},[h,p]),la=(0,L.useCallback)(()=>{if(S!==null)return;ai();let d=Ht.current;if(d.past.length===0)return;let x=d.past[d.past.length-1];d.past=d.past.slice(0,-1),d.current&&(d.future=[d.current,...d.future].slice(0,50)),d.current=x,li(x),Mn(E=>E+1)},[li,S,ai]),ca=(0,L.useCallback)(()=>{if(S!==null)return;ai();let d=Ht.current;if(d.future.length===0)return;let x=d.future[0];d.future=d.future.slice(1),d.current&&(d.past=[...d.past.slice(-49),d.current]),d.current=x,li(x),Mn(E=>E+1)},[li,S,ai]);(0,L.useEffect)(()=>{let d=x=>{if(!v||S!==null)return;let E=x.target,A=E?.tagName?.toLowerCase();if(A==="input"||A==="textarea"||A==="select"||E?.isContentEditable===!0||!(x.ctrlKey||x.metaKey))return;let q=x.key.toLowerCase();q==="z"&&!x.shiftKey?(x.preventDefault(),la()):(q==="z"&&x.shiftKey||q==="y")&&(x.preventDefault(),ca())};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[S,v,ca,la]);let Nc=O?`${t("toolbar.saved")} ${(()=>{try{return new Date(O).toLocaleTimeString()}catch{return""}})()}`:"",Um=[{key:"basic",title:t("palette.section.basic"),items:[{kind:"start",label:t("palette.start"),desc:t("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:t("palette.end"),desc:t("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:t("palette.answer"),desc:t("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:t("palette.section.model"),items:[{kind:"llm",label:t("palette.llm"),desc:t("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:t("palette.agent"),desc:t("palette.agentDesc"),glyph:"AG"},{kind:"question-classifier",label:t("palette.questionClassifier"),desc:t("palette.questionClassifierDesc"),glyph:"QC"}]},{key:"logic",title:t("palette.section.logic"),items:[{kind:"template-transform",label:t("palette.template"),desc:t("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:t("palette.ifElse"),desc:t("palette.ifElseDesc"),glyph:"IF"},{kind:"variable-assigner",label:t("palette.assigner"),desc:t("palette.assignerDesc"),glyph:"VAR"}]},{key:"knowledge",title:t("palette.section.knowledge"),items:[{kind:"knowledge-retrieval",label:t("palette.knowledge"),desc:t("palette.knowledgeDesc"),glyph:"KB"}]},{key:"code",title:t("palette.section.code"),items:[{kind:"code",label:t("palette.code"),desc:t("palette.codeDesc"),glyph:"</>"},{kind:"http",label:t("palette.http"),desc:t("palette.httpDesc"),glyph:"HTTP"}]}];return(0,l.jsxs)("div",{className:"workflow-canvas",children:[(0,l.jsxs)("header",{className:"wfc-toolbar",children:[(0,l.jsxs)("div",{className:"wfc-brand",children:[(0,l.jsx)("span",{className:"wfc-brand-mark","aria-hidden":"true",children:"W"}),(0,l.jsx)("span",{children:t("brand")}),(0,l.jsx)("span",{className:"wfc-brand-sub",children:t("brandSub")})]}),(0,l.jsxs)("select",{className:"wfc-app-select",value:a,onChange:zm,disabled:S!==null||i.length===0,"aria-label":t("toolbar.apps"),title:t("toolbar.apps"),children:[i.length===0&&(0,l.jsx)("option",{value:a,children:t("toolbar.loading")}),i.map(d=>(0,l.jsx)("option",{value:d.id,children:d.name},d.id))]}),(0,l.jsx)("input",{className:"wfc-name",value:o,onChange:d=>{r(d.target.value),Ne()},placeholder:t("toolbar.untitled"),"aria-label":t("toolbar.untitled"),spellCheck:!1}),(0,l.jsx)("span",{className:"wfc-toolbar-spacer"}),(0,l.jsx)("span",{className:"wfc-status",title:Nc||void 0,children:S==="load"?t("toolbar.loading"):T?t("toolbar.dirty"):Nc||t("toolbar.default")}),(0,l.jsx)("input",{ref:ni,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:Km}),(0,l.jsxs)("div",{className:"wfc-history",children:[(0,l.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:la,disabled:S!==null||!v||Ht.current.past.length===0,title:`${t("toolbar.undo")} (Ctrl+Z)`,"aria-label":t("toolbar.undo"),children:(0,l.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,l.jsx)("button",{className:"wfc-btn is-icon",type:"button",onClick:ca,disabled:S!==null||!v||Ht.current.future.length===0,title:`${t("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":t("toolbar.redo"),children:(0,l.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,l.jsxs)("div",{className:"wfc-toolbar-actions",children:[(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>ni.current?.click(),disabled:S!==null||!v,children:t("toolbar.import")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:qm,disabled:S!==null||!v,children:t("toolbar.export")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:Bm,disabled:S!==null||!v,children:t("toolbar.new")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:jm,disabled:S!==null||!v,children:t("toolbar.duplicate")}),(0,l.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:Fm,disabled:S!==null||!v,children:t("toolbar.delete")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:_m,disabled:S!==null,children:t("toolbar.reload")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:Nm,disabled:S!==null||!v,children:t("toolbar.save")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:Am,disabled:S!==null||!v,children:t("toolbar.monitor")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:kc,disabled:S!==null||!v,children:t("toolbar.knowledge")}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:ia,disabled:S!==null||!v,title:t("toolbar.modelVarsTitle"),children:t("toolbar.modelVars")}),S==="run"?(0,l.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:vc,children:t("toolbar.stop")}):(0,l.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Em,disabled:S!==null||!v,children:t("toolbar.run")})]})]}),oe&&(0,l.jsx)("div",{className:"wfc-banner is-warning",role:"status",children:oe}),(0,l.jsxs)("div",{className:"wfc-main",children:[(0,l.jsxs)("aside",{className:"wfc-palette","aria-label":t("palette.title"),children:[(0,l.jsx)("div",{className:"wfc-section-title",children:t("palette.title")}),Um.map(d=>(0,l.jsxs)(L.default.Fragment,{children:[(0,l.jsx)("div",{className:"wfc-section-title wfc-palette-section-title",children:d.title}),d.items.map(x=>(0,l.jsxs)("div",{className:`wfc-palette-item wfc-palette-${x.kind}`,draggable:!0,role:"button",tabIndex:0,onDragStart:E=>{E.dataTransfer.setData(Zp,x.kind),E.dataTransfer.effectAllowed="move"},onClick:()=>Wo(x.kind),onKeyDown:E=>{(E.key==="Enter"||E.key===" ")&&(E.preventDefault(),Wo(x.kind))},title:`${x.desc} \xB7 ${t("palette.clickHint")}`,children:[(0,l.jsx)("span",{className:"wfc-palette-glyph","aria-hidden":"true",children:x.glyph}),(0,l.jsxs)("span",{className:"wfc-palette-text",children:[(0,l.jsx)("strong",{children:x.label}),(0,l.jsx)("small",{children:x.desc})]})]},x.kind))]},d.key)),(0,l.jsx)("p",{className:"wfc-palette-hint",children:t("palette.hint")})]}),(0,l.jsx)("div",{className:"wfc-canvas",onDragOver:oa,onDrop:na,"data-testid":"workflow-canvas-canvas",children:(0,l.jsx)(rm.Provider,{value:Nn,children:(0,l.jsxs)(Ip,{nodes:u,edges:f,nodeTypes:sm,onNodesChange:Qs,onEdgesChange:ea,onConnect:ta,onNodeClick:(d,x)=>N(x.id),onPaneClick:()=>N(null),onNodesDelete:d=>{b&&d.some(x=>x.id===b)&&N(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,l.jsx)(Rp,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,l.jsx)(Hp,{showInteractive:!1})]})})}),(0,l.jsxs)("aside",{className:"wfc-inspector","aria-label":t("inspector.title"),children:[(0,l.jsx)("div",{className:"wfc-section-title",children:t("inspector.title")}),Ue&&$?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("div",{className:"wfc-inspector-head",children:[(0,l.jsx)("span",{className:`wfc-kind-pill wfc-kind-${$.kind}`,children:$.kind.toUpperCase()}),(0,l.jsxs)("span",{className:"wfc-inspector-head-actions",children:[(0,l.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Cm,disabled:S!==null||!v,title:t("inspector.runToHint"),children:["\u25B6 ",t("inspector.runTo")]}),(0,l.jsxs)("button",{className:"wfc-btn wfc-btn-run-to",type:"button",onClick:Mm,disabled:S!==null||!v,title:t("inspector.runSingleHint"),children:["\u25B6 ",t("inspector.runSingle")]}),(0,l.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:Sm,children:t("inspector.delete")})]})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.titleField")}),(0,l.jsx)("input",{value:$.title,onChange:d=>ue({title:d.target.value}),maxLength:200})]}),(0,l.jsxs)("div",{className:"wfc-node-id",children:[t("inspector.nodeId"),": ",(0,l.jsx)("code",{children:Ue.id})]}),$.kind==="start"&&(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.input")}),(0,l.jsx)("textarea",{value:$.input??"",onChange:d=>ue({input:d.target.value}),rows:5,placeholder:t("run.defaultInput")})]}),$.kind==="llm"&&(0,l.jsxs)(l.Fragment,{children:[wm(),pm(),yc(),wc(),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.temperature")}),(0,l.jsx)("input",{type:"number",min:0,max:2,step:.1,value:$.temperature??"",onChange:d=>ue({temperature:d.target.value===""?void 0:Number(d.target.value)}),disabled:tt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,l.jsx)("input",{value:$.reasoningEffort??"",onChange:d=>ue({reasoningEffort:d.target.value===""?void 0:d.target.value}),disabled:tt?.value.completionParams!==void 0,placeholder:"off / low / high / max",spellCheck:!1})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.maxTokens")}),(0,l.jsx)("input",{type:"number",min:1,step:1,value:$.maxTokens??"",onChange:d=>{let x=d.target.value;if(x===""){ue({maxTokens:void 0});return}let E=Number(x);ue({maxTokens:Number.isFinite(E)?E:void 0})},disabled:tt?.value.completionParams!==void 0,placeholder:"\u2014"})]}),tt?.value.completionParams!==void 0&&(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.modelVariableParamsOverrideHint")}),(0,l.jsxs)("label",{className:"wfc-field wfc-check",children:[(0,l.jsx)("input",{type:"checkbox",checked:$.separateReasoning===!0,onChange:d=>ue({separateReasoning:d.target.checked?!0:void 0})}),(0,l.jsx)("span",{children:t("inspector.separateReasoning")})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.separateReasoningHint")}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.llmParamsHint")}),bm(),(0,l.jsxs)("div",{className:"wfc-model-note",children:[(0,l.jsx)("span",{children:t("inspector.model")}),(0,l.jsx)("strong",{children:tt?`${tt.value.provider} / ${tt.value.model}`:$.provider&&$.model?`${$.provider} / ${$.model}`:B?`${B.provider} / ${B.model}${B.reasoningEffort?` \xB7 ${B.reasoningEffort}`:""}`:t("inspector.modelNone")}),!tt&&!$.provider&&B&&(0,l.jsx)("small",{children:t("inspector.modelDefault")})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),$.kind==="question-classifier"&&hm(),$.kind==="template-transform"&&(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.template")}),(0,l.jsx)("textarea",{value:$.template??"",onChange:d=>ue({template:d.target.value}),rows:8,placeholder:"{{input}}"}),(0,l.jsx)("small",{children:t("inspector.templateHint")})]}),$.kind==="if-else"&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.ifElseHint")}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.logic")}),(0,l.jsxs)("select",{value:$.logic??"and",onChange:d=>ue({logic:d.target.value==="or"?"or":"and"}),children:[(0,l.jsx)("option",{value:"and",children:t("inspector.logicAnd")}),(0,l.jsx)("option",{value:"or",children:t("inspector.logicOr")})]})]}),($.conditions??[]).map((d,x)=>(0,l.jsxs)("div",{className:"wfc-condition",children:[(0,l.jsxs)("div",{className:"wfc-condition-head",children:[(0,l.jsxs)("span",{children:[t("inspector.condition")," ",x+1]}),(0,l.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>Jo(E=>E.filter((A,q)=>q!==x)),children:t("inspector.remove")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.conditionLeft")}),(0,l.jsx)("input",{value:d.left,onChange:E=>Jo(A=>A.map((q,P)=>P===x?{...q,left:E.target.value}:q)),placeholder:"{{input}}"})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.conditionOperator")}),(0,l.jsx)("select",{value:d.operator,onChange:E=>Jo(A=>A.map((q,P)=>P===x?{...q,operator:E.target.value}:q)),children:Fp.map(E=>(0,l.jsx)("option",{value:E,children:t(`operator.${E}`)},E))})]}),d.operator!=="isEmpty"&&d.operator!=="isNotEmpty"&&(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.conditionRight")}),(0,l.jsx)("input",{value:d.right,onChange:E=>Jo(A=>A.map((q,P)=>P===x?{...q,right:E.target.value}:q)),placeholder:"value"})]})]},x)),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>Jo(d=>[...d,{left:"{{input}}",operator:"contains",right:""}]),children:t("inspector.addCondition")}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),$.kind==="variable-assigner"&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.assignerHint")}),($.assignments??[]).map((d,x)=>(0,l.jsxs)("div",{className:"wfc-condition",children:[(0,l.jsxs)("div",{className:"wfc-condition-head",children:[(0,l.jsxs)("span",{children:[t("inspector.assignments")," ",x+1]}),(0,l.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>oi(E=>E.filter((A,q)=>q!==x)),children:t("inspector.remove")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.assignmentName")}),(0,l.jsx)("input",{value:d.name,onChange:E=>oi(A=>A.map((q,P)=>P===x?{...q,name:E.target.value}:q)),spellCheck:!1})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.assignmentValue")}),(0,l.jsx)("input",{value:d.value,onChange:E=>oi(A=>A.map((q,P)=>P===x?{...q,value:E.target.value}:q)),placeholder:"{{input}}"})]})]},x)),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>oi(d=>[...d,{name:`var${d.length+1}`,value:"{{input}}"}]),children:t("inspector.addAssignment")}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),$.kind==="agent"&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.agentTask")}),(0,l.jsx)("textarea",{value:$.prompt??"",onChange:d=>ue({prompt:d.target.value}),rows:6,placeholder:"{{input}}"}),(0,l.jsx)("small",{children:t("inspector.agentTaskHint")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.systemPrompt")}),(0,l.jsx)("textarea",{value:$.systemPrompt??"",onChange:d=>ue({systemPrompt:d.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.agentPreset")}),(0,l.jsx)("input",{value:$.presetId??"",onChange:d=>ue({presetId:d.target.value}),placeholder:"standard",spellCheck:!1}),(0,l.jsx)("small",{children:t("inspector.agentPresetHint")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.agentCwd")}),(0,l.jsx)("input",{value:$.cwd??"",onChange:d=>ue({cwd:d.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,l.jsx)("small",{children:t("inspector.agentCwdHint")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.agentTimeout")}),(0,l.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:$.timeoutMs??18e4,onChange:d=>ue({timeoutMs:Number(d.target.value)||void 0})})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.agentMaxSteps")}),(0,l.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:$.maxSteps??"",onChange:d=>ue({maxSteps:d.target.value===""?void 0:Number(d.target.value)}),placeholder:"\u2014"})]}),pc(),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.reasoningEffort")}),(0,l.jsx)("input",{value:$.reasoningEffort??"",onChange:d=>ue({reasoningEffort:d.target.value===""?void 0:d.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,l.jsxs)("div",{className:"wfc-model-note",children:[(0,l.jsx)("span",{children:t("inspector.model")}),(0,l.jsx)("strong",{children:$.provider&&$.model?`${$.provider} / ${$.model}`:B?`${B.provider} / ${B.model}${B.reasoningEffort?` \xB7 ${B.reasoningEffort}`:""}`:t("inspector.modelNone")}),(0,l.jsx)("small",{children:t("inspector.agentModelNote")})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.agentHint")}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.varHint")})]}),$.kind==="code"&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.language")}),(0,l.jsxs)("select",{value:$.language??"python",onChange:d=>ue({language:d.target.value==="javascript"?"javascript":"python"}),children:[(0,l.jsx)("option",{value:"python",children:"Python"}),(0,l.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.code")}),(0,l.jsx)("textarea",{className:"wfc-code-input",value:$.code??"",onChange:d=>ue({code:d.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.codeHint")})]}),$.kind==="http"&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.method")}),(0,l.jsx)("select",{value:$.method??"GET",onChange:d=>ue({method:d.target.value}),children:Wp.map(d=>(0,l.jsx)("option",{value:d,children:d},d))})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.url")}),(0,l.jsx)("input",{value:$.url??"",onChange:d=>ue({url:d.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),($.headers??[]).map((d,x)=>(0,l.jsxs)("div",{className:"wfc-condition",children:[(0,l.jsxs)("div",{className:"wfc-condition-head",children:[(0,l.jsxs)("span",{children:[t("inspector.headers")," ",x+1]}),(0,l.jsx)("button",{className:"wfc-link-danger",type:"button",onClick:()=>ri(E=>E.filter((A,q)=>q!==x)),children:t("inspector.remove")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.headerName")}),(0,l.jsx)("input",{value:d.name,onChange:E=>ri(A=>A.map((q,P)=>P===x?{...q,name:E.target.value}:q)),placeholder:"Authorization",spellCheck:!1})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.headerValue")}),(0,l.jsx)("input",{value:d.value,onChange:E=>ri(A=>A.map((q,P)=>P===x?{...q,value:E.target.value}:q)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},x)),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>ri(d=>[...d,{name:"",value:""}]),children:t("inspector.addHeader")}),($.method??"GET")!=="GET"&&($.method??"GET")!=="HEAD"&&(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.body")}),(0,l.jsx)("textarea",{value:$.body??"",onChange:d=>ue({body:d.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.timeout")}),(0,l.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:$.timeoutMs??3e4,onChange:d=>ue({timeoutMs:Number(d.target.value)||void 0})})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.httpHint")})]}),eo.length>0&&(0,l.jsxs)("details",{className:"wfc-vars",children:[(0,l.jsxs)("summary",{children:[t("inspector.vars")," (",eo.length,")"]}),(0,l.jsx)("div",{className:"wfc-vars-list",children:eo.map((d,x)=>(0,l.jsxs)("button",{className:"wfc-var-item",type:"button",onClick:()=>ra(d.ref),title:t("inspector.copyVar"),children:[(0,l.jsx)("code",{children:d.ref}),(0,l.jsx)("span",{children:d.label})]},`${d.ref}-${x}`))})]}),$.kind==="knowledge-retrieval"&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.knowledgeBase")}),(0,l.jsxs)("select",{value:$.knowledgeBaseId??"",onChange:d=>ue({knowledgeBaseId:d.target.value===""?void 0:d.target.value}),children:[(0,l.jsx)("option",{value:"",children:t("inspector.knowledgeNone")}),$.knowledgeBaseId&&!Uo.some(d=>d.id===$.knowledgeBaseId)&&(0,l.jsx)("option",{value:$.knowledgeBaseId,children:$.knowledgeBaseId}),Uo.map(d=>(0,l.jsxs)("option",{value:d.id,children:[d.name," (",d.documentCount," docs \xB7 ",d.chunkCount," ",t("kb.chunks"),")"]},d.id))]}),(0,l.jsx)("small",{children:t("inspector.knowledgeBaseHint")})]}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:kc,children:t("inspector.knowledgeManage")}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.knowledgeQuery")}),(0,l.jsx)("textarea",{value:$.query??"",onChange:d=>ue({query:d.target.value}),rows:4,placeholder:"{{input}}"}),(0,l.jsx)("small",{children:t("inspector.knowledgeQueryHint")})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.knowledgeTopK")}),(0,l.jsx)("input",{type:"number",min:1,max:10,step:1,value:$.topK??3,onChange:d=>ue({topK:d.target.value===""?void 0:Number(d.target.value)})})]}),(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.knowledgeThreshold")}),(0,l.jsx)("input",{type:"number",min:0,step:.1,value:$.scoreThreshold??0,onChange:d=>ue({scoreThreshold:d.target.value===""?void 0:Number(d.target.value)}),placeholder:"0"})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("inspector.knowledgeHint")})]}),$.kind==="answer"&&(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("inspector.answer")}),(0,l.jsx)("textarea",{value:$.answer??"",onChange:d=>ue({answer:d.target.value}),rows:6,placeholder:"{{input}}"}),(0,l.jsx)("small",{children:t("inspector.answerHint")})]}),$.kind==="end"&&mm(),xm()]}):(0,l.jsx)("p",{className:"wfc-inspector-empty",children:t("inspector.empty")})]})]}),(0,l.jsxs)("footer",{className:"wfc-run",children:[(0,l.jsxs)("div",{className:"wfc-run-head",children:[(0,l.jsx)("span",{children:t(me?"run.historyTitle":"run.title")}),(0,l.jsxs)("span",{className:"wfc-run-head-actions",children:[Yo&&!me&&(0,l.jsx)("span",{className:"wfc-run-status",children:Yo}),S==="run"&&!me&&(0,l.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:vc,children:t("run.stop")}),ie.length>0&&(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{me||ii(),ge(d=>!d)},disabled:S!==null,children:me?t("run.backToResult"):`${t("run.history")} (${ie.length})`}),me&&ie.length>0&&(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Vm()},disabled:Se,children:t("run.clearHistory")}),!me&&K&&(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{te(null),De(""),Ye(null),ot(null),Fe({})},children:t("run.clear")})]})]}),(0,l.jsxs)("div",{className:"wfc-run-scroll",children:[he&&!me&&(0,l.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:he}),me?ie.length>0?(0,l.jsx)("div",{className:"wfc-history-list",children:ie.map(d=>(0,l.jsxs)("button",{type:"button",className:`wfc-history-item${yt===d.id?" is-active":""}`,onClick:()=>Hm(d),title:om(d),children:[(0,l.jsx)("span",{className:`wfc-history-status is-${d.status}`,children:d.status==="success"?t("run.historySuccess"):t("run.historyFailed")}),(0,l.jsx)("span",{className:"wfc-history-time",children:js(d.startedAt)}),(0,l.jsxs)("span",{className:"wfc-history-ms",children:[d.ms," ms",d.source==="stream"?` \xB7 ${t("run.historyStream")}`:""]}),(0,l.jsx)("span",{className:"wfc-history-preview",children:om(d)||t("run.empty")})]},d.id))}):(0,l.jsx)("div",{className:"wfc-run-empty",children:t("run.historyEmpty")}):K?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("div",{className:"wfc-run-output-label",children:We?`${t(We.kind==="single"?"run.singleOutput":"run.previewOutput")} \xB7 ${We.title}`:t("run.output")}),We&&(0,l.jsx)("div",{className:"wfc-preview-note",children:t(We.kind==="single"?"run.singleHint":"run.previewHint")}),(0,l.jsx)("div",{className:"wfc-run-output",children:K.output||t("run.empty")}),K.outputs&&Object.keys(K.outputs).length>0&&(0,l.jsxs)("div",{className:"wfc-run-outputs",children:[(0,l.jsx)("div",{className:"wfc-run-output-label",children:t("run.outputs")}),(0,l.jsx)("pre",{children:JSON.stringify(K.outputs,null,2)})]}),(()=>{let d=Array.from(new Set(K.steps.map(x=>x.fields?.citations?.trim()??"").filter(x=>x!=="")));return d.length>0?(0,l.jsxs)("div",{className:"wfc-run-citations",children:[(0,l.jsx)("span",{children:t("run.citations")}),(0,l.jsx)("div",{children:d.join(" \xB7 ")})]}):null})(),(0,l.jsx)("div",{className:"wfc-steps",children:K.steps.map((d,x)=>(0,l.jsxs)("details",{className:"wfc-step",children:[(0,l.jsxs)("summary",{children:[(0,l.jsx)("span",{className:`wfc-step-dot wfc-step-${d.nodeType}`}),(0,l.jsx)("span",{children:d.title}),(0,l.jsxs)("span",{className:"wfc-step-meta",children:[d.branch&&(0,l.jsx)("span",{className:`wfc-branch-chip is-${d.branch}`,children:d.branch==="true"?t("run.branchTrue"):t("run.branchFalse")}),d.route&&(0,l.jsx)("span",{className:"wfc-branch-chip is-route",title:t("run.classBranch"),children:d.route}),d.fallback==="default-value"&&(0,l.jsx)("span",{className:"wfc-branch-chip is-fallback-default",children:t("run.fallbackDefault")}),d.fallback==="fail-branch"&&(0,l.jsx)("span",{className:"wfc-branch-chip is-fallback-fail",children:t("run.fallbackFailBranch")}),(d.retries??0)>0&&(0,l.jsxs)("span",{className:"wfc-branch-chip is-retry",children:[t("run.retries")," ",d.retries]}),d.provider&&d.model?`${d.provider}/${d.model} \xB7 `:"",d.ms," ms"]})]}),(0,l.jsxs)("div",{className:"wfc-step-body",children:[(0,l.jsxs)("div",{children:[(0,l.jsx)("span",{children:"input"}),(0,l.jsx)("pre",{children:d.input||"\u2014"})]}),(0,l.jsxs)("div",{children:[(0,l.jsx)("span",{children:"output"}),(0,l.jsx)("pre",{children:d.output||"\u2014"})]}),d.fields?.citations&&(0,l.jsxs)("div",{children:[(0,l.jsx)("span",{children:t("run.citations")}),(0,l.jsx)("pre",{children:d.fields.citations})]}),d.fields&&Object.entries(d.fields).some(([E,A])=>E!=="citations"&&!(E==="reasoning_content"&&A===""))&&(0,l.jsxs)("div",{children:[(0,l.jsx)("span",{children:"fields"}),(0,l.jsx)("pre",{children:Object.entries(d.fields).filter(([E,A])=>E!=="citations"&&!(E==="reasoning_content"&&A==="")).map(([E,A])=>`${E}=${A}`).join(`
`)})]})]})]},`${d.nodeId}-${x}`))}),K.variables&&Object.keys(K.variables).length>0&&(0,l.jsxs)("div",{className:"wfc-usage",children:[t("run.variables"),": ",Object.entries(K.variables).map(([d,x])=>`${d}=${x}`).join(" \xB7 ")]}),K.usage&&(0,l.jsxs)("div",{className:"wfc-usage",children:["tokens: ",K.usage.inputTokens??0," in / ",K.usage.outputTokens??0," out"]})]}):fe?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("div",{className:"wfc-run-output-label",children:[t("run.live"),uc&&(0,l.jsxs)("span",{className:"wfc-run-live-node",children:[" \xB7 ",uc.title]})]}),fc&&(0,l.jsxs)("div",{className:"wfc-run-reasoning","aria-live":"polite",children:[(0,l.jsx)("div",{className:"wfc-run-reasoning-label",children:t("run.reasoning")}),(0,l.jsx)("pre",{children:fc})]}),(0,l.jsx)("div",{className:"wfc-run-output wfc-run-live","aria-live":"polite",children:dc?(0,l.jsxs)(l.Fragment,{children:[dc,(0,l.jsx)("span",{className:"wfc-caret","aria-hidden":"true"})]}):(0,l.jsx)("span",{className:"wfc-run-waiting",children:t("run.liveWaiting")})}),(0,l.jsx)("div",{className:"wfc-live-nodes",children:fe.nodes.map(d=>{let x=fe.retries?.[d.nodeId];return(0,l.jsxs)("div",{className:`wfc-live-node is-${d.status}`,title:d.status==="running"&&x?x.message:void 0,children:[(0,l.jsx)("span",{className:`wfc-step-dot wfc-step-${d.nodeType}`}),(0,l.jsx)("span",{children:d.title}),(0,l.jsx)("span",{className:"wfc-live-state",children:d.status==="running"?x?`${t("run.retrying")} ${x.attempt}/${x.maxRetries}`:t("run.nodeRunning"):d.status==="error"?t("run.nodeError"):t("run.nodeDone")})]},`${d.nodeId}-${d.index}`)})})]}):(0,l.jsx)("div",{className:"wfc-run-empty",children:he?"":Yo||t("run.hint")})]})]}),km(),Ro&&(0,l.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:xc,children:(0,l.jsxs)("div",{className:"wfc-monitor",role:"dialog","aria-modal":"true","aria-label":t("monitor.title"),onClick:d=>d.stopPropagation(),children:[(0,l.jsxs)("div",{className:"wfc-monitor-head",children:[(0,l.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,l.jsx)("strong",{children:t("monitor.title")}),(0,l.jsxs)("span",{children:[t("monitor.subtitle")," \xB7 ",t("monitor.retention")]})]}),(0,l.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{aa()},disabled:Br,children:t("monitor.refresh")}),(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:xc,children:t("monitor.close")})]})]}),(0,l.jsxs)("div",{className:"wfc-monitor-scroll",children:[Fr&&(0,l.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:`${t("monitor.error")}\uFF1A${Fr}`}),Br&&!Pe?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("monitor.loading")}):Pe?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("div",{className:"wfc-monitor-cards",children:[(0,l.jsxs)("div",{className:"wfc-monitor-card",children:[(0,l.jsx)("span",{children:t("monitor.totalRuns")}),(0,l.jsx)("strong",{children:Pe.totals.runs}),(0,l.jsxs)("small",{children:[t("monitor.success")," ",Pe.totals.success," \xB7 ",t("monitor.failed")," ",Pe.totals.error," \xB7 ",t("monitor.cancelled")," ",Pe.totals.cancelled]})]}),(0,l.jsxs)("div",{className:"wfc-monitor-card",children:[(0,l.jsx)("span",{children:t("monitor.successRate")}),(0,l.jsx)("strong",{children:nm(Pe.totals.successRate)}),(0,l.jsxs)("small",{children:[Pe.totals.appsWithRuns," / ",Pe.totals.apps," ",t("monitor.appsWithRuns")]})]}),(0,l.jsxs)("div",{className:"wfc-monitor-card",children:[(0,l.jsx)("span",{children:t("monitor.avgDuration")}),(0,l.jsx)("strong",{children:Pe.totals.avgMs===null?"\u2014":Fs(Pe.totals.avgMs)}),(0,l.jsxs)("small",{children:[t("monitor.totalDuration")," ",Fs(Pe.totals.totalMs)]})]}),(0,l.jsxs)("div",{className:"wfc-monitor-card",children:[(0,l.jsx)("span",{children:t("monitor.totalTokens")}),(0,l.jsx)("strong",{children:Ks(Pe.totals.totalTokens)}),(0,l.jsxs)("small",{children:[t("monitor.inputTokens")," ",Ks(Pe.totals.inputTokens)," \xB7 ",t("monitor.outputTokens")," ",Ks(Pe.totals.outputTokens)]})]})]}),(0,l.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.byWorkflow")," (",Pe.apps.length,")"]}),(0,l.jsxs)("div",{className:"wfc-monitor-apps",children:[(0,l.jsxs)("div",{className:"wfc-monitor-app-row is-head",children:[(0,l.jsx)("span",{children:t("monitor.appColumn")}),(0,l.jsx)("span",{children:t("monitor.runs")}),(0,l.jsx)("span",{children:t("monitor.rate")}),(0,l.jsx)("span",{children:t("monitor.avg")}),(0,l.jsx)("span",{children:t("monitor.tokens")}),(0,l.jsx)("span",{children:t("monitor.lastRun")})]}),Pe.apps.map(d=>(0,l.jsxs)("div",{className:"wfc-monitor-app-row",title:d.appId,children:[(0,l.jsx)("span",{className:"wfc-monitor-app-name",children:d.appName}),(0,l.jsx)("span",{children:d.runs}),(0,l.jsx)("span",{children:nm(d.successRate)}),(0,l.jsx)("span",{children:d.avgMs===null?"\u2014":Fs(d.avgMs)}),(0,l.jsx)("span",{children:Ks(d.totalTokens)}),(0,l.jsx)("span",{children:d.lastRunAt?js(d.lastRunAt):"\u2014"})]},d.appId))]}),(0,l.jsxs)("div",{className:"wfc-monitor-section-title",children:[t("monitor.recentRuns")," (",Pe.recent.length,")"]}),Pe.recent.length===0?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")}):(0,l.jsx)("div",{className:"wfc-monitor-recent",children:Pe.recent.map(d=>(0,l.jsxs)("div",{className:"wfc-monitor-recent-row",children:[(0,l.jsx)("span",{className:`wfc-history-status is-${d.status}`,children:d.status==="success"?t("monitor.success"):d.cancelled?t("monitor.cancelled"):t("monitor.failed")}),(0,l.jsx)("span",{className:"wfc-monitor-recent-app",children:d.appName}),(0,l.jsxs)("span",{className:"wfc-monitor-recent-time",children:[js(d.startedAt)," \xB7 ",Fs(d.ms)]}),(0,l.jsx)("span",{className:"wfc-monitor-recent-preview",title:d.preview||void 0,children:d.preview||t("monitor.empty")})]},`${d.appId}-${d.id}`))})]}):(0,l.jsx)("div",{className:"wfc-run-empty",children:t("monitor.empty")})]})]})}),Ho&&(0,l.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:Sc,children:(0,l.jsxs)("div",{className:"wfc-kb",role:"dialog","aria-modal":"true","aria-label":t("kb.title"),onClick:d=>d.stopPropagation(),children:[(0,l.jsxs)("div",{className:"wfc-monitor-head",children:[(0,l.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,l.jsx)("strong",{children:t("kb.title")}),(0,l.jsx)("span",{children:t("kb.subtitle")})]}),(0,l.jsxs)("span",{className:"wfc-monitor-head-actions",children:[(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>{vt(qr??void 0)},disabled:Yr||ze!==null,children:t("kb.refresh")}),(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:Sc,children:t("kb.close")})]})]}),(0,l.jsxs)("div",{className:"wfc-kb-body",children:[Xr&&(0,l.jsx)("div",{className:"wfc-banner is-error",role:"alert",children:Xr}),(0,l.jsxs)("div",{className:"wfc-kb-layout",children:[(0,l.jsxs)("aside",{className:"wfc-kb-side",children:[(0,l.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.title")," (",Wn.length,")"]}),(0,l.jsxs)("div",{className:"wfc-kb-create",children:[(0,l.jsx)("input",{value:Bo,onChange:d=>Jr(d.target.value),placeholder:t("kb.name"),"aria-label":t("kb.name")}),(0,l.jsx)("input",{value:jo,onChange:d=>Gr(d.target.value),placeholder:t("kb.description"),"aria-label":t("kb.description")}),(0,l.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Dm()},disabled:ze!==null,children:t("kb.create")})]}),(0,l.jsx)("div",{className:"wfc-kb-list",children:Yr&&Wn.length===0?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):Wn.length===0?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("kb.empty")}):Wn.map(d=>(0,l.jsxs)("button",{type:"button",className:`wfc-kb-item${d.id===qr?" is-active":""}`,onClick:()=>Im(d.id),title:d.description||d.name,children:[(0,l.jsx)("span",{className:"wfc-kb-item-name",children:d.name}),(0,l.jsxs)("span",{className:"wfc-kb-item-meta",children:[d.documentCount," docs \xB7 ",d.chunkCount," ",t("kb.chunks")]})]},d.id))})]}),(0,l.jsx)("section",{className:"wfc-kb-main",children:Js&&!Me?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("kb.loading")}):Me?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("div",{className:"wfc-kb-detail-head",children:[(0,l.jsxs)("div",{className:"wfc-kb-detail-titles",children:[(0,l.jsx)("strong",{children:Me.name}),Me.description&&(0,l.jsx)("span",{children:Me.description}),(0,l.jsxs)("small",{children:[Me.documentCount," docs \xB7 ",Me.chunkCount," ",t("kb.chunks")]})]}),(0,l.jsx)("button",{className:"wfc-btn is-danger",type:"button",onClick:()=>{Om()},disabled:ze!==null,children:t("kb.kbDelete")})]}),(0,l.jsxs)("div",{className:"wfc-kb-section-title",children:[t("kb.documents")," (",Me.documents.length,")"]}),(0,l.jsx)("div",{className:"wfc-kb-docs",children:Me.documents.length===0?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("kb.noDocs")}):Me.documents.map(d=>(0,l.jsxs)("div",{className:"wfc-kb-doc",children:[(0,l.jsxs)("div",{className:"wfc-kb-doc-info",children:[(0,l.jsx)("strong",{children:d.title}),(0,l.jsxs)("small",{children:[d.chars," chars \xB7 ",d.chunks," ",t("kb.chunks")]})]}),(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:()=>{Rm(d.id)},disabled:ze!==null,children:t("kb.docDelete")})]},d.id))}),(0,l.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.addDoc")}),(0,l.jsxs)("div",{className:"wfc-kb-form",children:[(0,l.jsxs)("div",{className:"wfc-kb-form-tools",children:[(0,l.jsx)("input",{ref:ei,type:"file",accept:".txt,.md,.markdown,.json,.csv,.log",style:{display:"none"},onChange:d=>{Lm(d)}}),(0,l.jsx)("button",{className:"wfc-btn",type:"button",onClick:()=>ei.current?.click(),disabled:ze!==null,children:t("kb.pickFile")}),(0,l.jsx)("span",{children:t("kb.pickFileHint")})]}),(0,l.jsx)("input",{value:Fo,onChange:d=>Jn(d.target.value),placeholder:t("kb.docTitlePlaceholder"),"aria-label":t("kb.docTitle")}),(0,l.jsx)("textarea",{value:Gn,onChange:d=>Zn(d.target.value),placeholder:t("kb.docTextPlaceholder"),"aria-label":t("kb.docText"),rows:5}),(0,l.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{Pm()},disabled:ze!==null,children:t("kb.docAdd")})]}),(0,l.jsx)("div",{className:"wfc-kb-section-title",children:t("kb.testTitle")}),(0,l.jsxs)("div",{className:"wfc-kb-query",children:[(0,l.jsx)("input",{value:Ko,onChange:d=>Gs(d.target.value),placeholder:t("kb.queryPlaceholder"),"aria-label":t("kb.query")}),(0,l.jsxs)("label",{className:"wfc-kb-topk",children:[(0,l.jsx)("span",{children:t("kb.topK")}),(0,l.jsx)("input",{type:"number",min:1,max:10,value:qo,onChange:d=>Zs(Number(d.target.value)||3),"aria-label":t("kb.topK")})]}),(0,l.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:()=>{$m()},disabled:ze!==null,children:t(ze==="query"?"kb.searching":"kb.search")})]}),$t&&(0,l.jsxs)("div",{className:"wfc-kb-results",ref:Qr,children:[(0,l.jsxs)("div",{className:"wfc-kb-result-meta",children:[$t.totalChunks," ",t("kb.totalChunks")," \xB7 Top ",$t.topK," \xB7 ",$t.tookMs," ms"]}),$t.hits.length===0?(0,l.jsx)("div",{className:"wfc-run-empty",children:t("kb.noHits")}):$t.hits.map((d,x)=>(0,l.jsxs)("div",{className:"wfc-kb-hit",children:[(0,l.jsxs)("div",{className:"wfc-kb-hit-head",children:[(0,l.jsxs)("span",{className:"wfc-kb-hit-rank",children:["#",x+1]}),(0,l.jsx)("strong",{children:d.title}),(0,l.jsxs)("span",{className:"wfc-kb-hit-meta",children:["chunk ",d.chunkIndex+1," \xB7 ",t("kb.score")," ",d.score.toFixed(3)]})]}),(0,l.jsx)("div",{className:"wfc-kb-hit-text",children:d.text})]},`${d.documentId}-${d.chunkIndex}-${x}`))]})]}):(0,l.jsx)("div",{className:"wfc-run-empty",children:t("kb.selectHint")})})]})]})]})}),bt&&Ue&&$&&(0,l.jsx)("div",{className:"wfc-monitor-backdrop",role:"presentation",onClick:bc,children:(0,l.jsxs)("div",{className:"wfc-single",role:"dialog","aria-modal":"true","aria-label":t("single.title"),onClick:d=>d.stopPropagation(),children:[(0,l.jsxs)("div",{className:"wfc-monitor-head",children:[(0,l.jsxs)("div",{className:"wfc-monitor-titles",children:[(0,l.jsxs)("strong",{children:[t("single.title")," \xB7 ",$.title]}),(0,l.jsx)("span",{children:t("single.desc")})]}),(0,l.jsx)("span",{className:"wfc-monitor-head-actions",children:(0,l.jsx)("button",{className:"wfc-btn is-ghost",type:"button",onClick:bc,children:t("single.cancel")})})]}),(0,l.jsxs)("div",{className:"wfc-single-body",children:[(0,l.jsxs)("label",{className:"wfc-field",children:[(0,l.jsx)("span",{children:t("single.input")}),(0,l.jsx)("textarea",{value:at,onChange:d=>ft(d.target.value),rows:5,placeholder:"{{input}}"})]}),(0,l.jsx)("p",{className:"wfc-inspector-hint",children:t("single.note")}),(0,l.jsx)("div",{className:"wfc-single-actions",children:(0,l.jsx)("button",{className:"wfc-btn is-primary",type:"button",onClick:Tm,disabled:S!==null,children:t("single.run")})})]})]})})]})}function lm(){return(0,l.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,l.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,l.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,l.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,l.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Gx=["slots","locale"];function Zx(e){let n=e.locale;e.effect(()=>n.register(Vr,{zh:cc,en:Rx}),"workflow-canvas: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-workflow-canvas",r.textContent=`${zp}
${Bp}`,document.head.appendChild(r),()=>{r.remove()}},"workflow-canvas: styles");let t=n.bind(Vr),o=()=>(0,l.jsx)(sc,{children:(0,l.jsx)(am,{locale:n})});e.slots.inject("main",()=>e.slots.register({name:"main",key:lc,locale:Vr},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:lc,order:20,locale:Vr,label:()=>t("panel")},lm))}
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
