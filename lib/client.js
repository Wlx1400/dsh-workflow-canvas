var module = { exports: {} }; var exports = module.exports;Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
window.__ModuleLoader__.load({ id: "dsh-dify-studio", factory: (require) => {
"use strict";var Uf=Object.create;var co=Object.defineProperty;var jf=Object.getOwnPropertyDescriptor;var Xf=Object.getOwnPropertyNames;var Gf=Object.getPrototypeOf,Zf=Object.prototype.hasOwnProperty;var Jf=(e,t,n)=>t in e?co(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var ar=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Qf=(e,t)=>{for(var n in t)co(e,n,{get:t[n],enumerable:!0})},cl=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Xf(t))!Zf.call(e,r)&&r!==n&&co(e,r,{get:()=>t[r],enumerable:!(o=jf(t,r))||o.enumerable});return e};var ls=(e,t,n)=>(n=e!=null?Uf(Gf(e)):{},cl(t||!e||!e.__esModule?co(n,"default",{value:e,enumerable:!0}):n,e)),ep=e=>cl(co({},"__esModule",{value:!0}),e);var cs=(e,t,n)=>Jf(e,typeof t!="symbol"?t+"":t,n);var Xu=ar(ju=>{"use strict";var oo=require("react");function jy(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Xy=typeof Object.is=="function"?Object.is:jy,Gy=oo.useState,Zy=oo.useEffect,Jy=oo.useLayoutEffect,Qy=oo.useDebugValue;function e0(e,t){var n=t(),o=Gy({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return Jy(function(){r.value=n,r.getSnapshot=t,Ga(r)&&i({inst:r})},[e,n,t]),Zy(function(){return Ga(r)&&i({inst:r}),e(function(){Ga(r)&&i({inst:r})})},[e]),Qy(n),n}function Ga(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Xy(e,n)}catch{return!0}}function t0(e,t){return t()}var n0=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?t0:e0;ju.useSyncExternalStore=oo.useSyncExternalStore!==void 0?oo.useSyncExternalStore:n0});var Zu=ar((E_,Gu)=>{"use strict";Gu.exports=Xu()});var Qu=ar(Ju=>{"use strict";var Ii=require("react"),o0=Zu();function r0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var i0=typeof Object.is=="function"?Object.is:r0,s0=o0.useSyncExternalStore,a0=Ii.useRef,l0=Ii.useEffect,c0=Ii.useMemo,u0=Ii.useDebugValue;Ju.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=a0(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=c0(function(){function l(p){if(!c){if(c=!0,d=p,p=o(p),r!==void 0&&s.hasValue){var g=s.value;if(r(g,p))return f=g}return f=p}if(g=f,i0(d,p))return g;var h=o(p);return r!==void 0&&r(g,h)?(d=p,g):(d=p,f=h)}var c=!1,d,f,u=n===void 0?null:n;return[function(){return l(t())},u===null?void 0:function(){return l(u())}]},[t,n,o,r]);var a=s0(e,i[0],i[1]);return l0(function(){s.hasValue=!0,s.value=a},[a]),u0(a),a}});var td=ar((A_,ed)=>{"use strict";ed.exports=Qu()});var Bw={};Qf(Bw,{PANEL_ID:()=>rl,StudioIcon:()=>Lf,StudioNodeView:()=>ht,StudioPage:()=>$f,apply:()=>zw,inject:()=>Hw,nodeTypes:()=>Pf});module.exports=ep(Bw);var Y=ls(require("react"),1);var lr=Symbol.for("yaml.alias"),cr=Symbol.for("yaml.document"),nt=Symbol.for("yaml.map"),us=Symbol.for("yaml.pair"),We=Symbol.for("yaml.scalar"),It=Symbol.for("yaml.seq"),He=Symbol.for("yaml.node.type"),ot=e=>!!e&&typeof e=="object"&&e[He]===lr,bt=e=>!!e&&typeof e=="object"&&e[He]===cr,rt=e=>!!e&&typeof e=="object"&&e[He]===nt,fe=e=>!!e&&typeof e=="object"&&e[He]===us,de=e=>!!e&&typeof e=="object"&&e[He]===We,it=e=>!!e&&typeof e=="object"&&e[He]===It;function ge(e){if(e&&typeof e=="object")switch(e[He]){case nt:case It:return!0}return!1}function pe(e){if(e&&typeof e=="object")switch(e[He]){case lr:case nt:case We:case It:return!0}return!1}var ur=e=>(de(e)||ge(e))&&!!e.anchor;var Be=Symbol("break visit"),ul=Symbol("skip children"),wt=Symbol("remove node");function xt(e,t){let n=dl(t);bt(e)?An(null,e.contents,n,Object.freeze([e]))===wt&&(e.contents=null):An(null,e,n,Object.freeze([]))}xt.BREAK=Be;xt.SKIP=ul;xt.REMOVE=wt;function An(e,t,n,o){let r=fl(e,t,n,o);if(pe(r)||fe(r))return pl(e,o,r),An(e,r,n,o);if(typeof r!="symbol"){if(ge(t)){o=Object.freeze(o.concat(t));for(let i=0;i<t.items.length;++i){let s=An(i,t.items[i],n,o);if(typeof s=="number")i=s-1;else{if(s===Be)return Be;s===wt&&(t.items.splice(i,1),i-=1)}}}else if(fe(t)){o=Object.freeze(o.concat(t));let i=An("key",t.key,n,o);if(i===Be)return Be;i===wt&&(t.key=null);let s=An("value",t.value,n,o);if(s===Be)return Be;s===wt&&(t.value=null)}}return r}async function dr(e,t){let n=dl(t);bt(e)?await Mn(null,e.contents,n,Object.freeze([e]))===wt&&(e.contents=null):await Mn(null,e,n,Object.freeze([]))}dr.BREAK=Be;dr.SKIP=ul;dr.REMOVE=wt;async function Mn(e,t,n,o){let r=await fl(e,t,n,o);if(pe(r)||fe(r))return pl(e,o,r),Mn(e,r,n,o);if(typeof r!="symbol"){if(ge(t)){o=Object.freeze(o.concat(t));for(let i=0;i<t.items.length;++i){let s=await Mn(i,t.items[i],n,o);if(typeof s=="number")i=s-1;else{if(s===Be)return Be;s===wt&&(t.items.splice(i,1),i-=1)}}}else if(fe(t)){o=Object.freeze(o.concat(t));let i=await Mn("key",t.key,n,o);if(i===Be)return Be;i===wt&&(t.key=null);let s=await Mn("value",t.value,n,o);if(s===Be)return Be;s===wt&&(t.value=null)}}return r}function dl(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function fl(e,t,n,o){if(typeof n=="function")return n(e,t,o);if(rt(t))return n.Map?.(e,t,o);if(it(t))return n.Seq?.(e,t,o);if(fe(t))return n.Pair?.(e,t,o);if(de(t))return n.Scalar?.(e,t,o);if(ot(t))return n.Alias?.(e,t,o)}function pl(e,t,n){let o=t[t.length-1];if(ge(o))o.items[e]=n;else if(fe(o))e==="key"?o.key=n:o.value=n;else if(bt(o))o.contents=n;else{let r=ot(o)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}var tp={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},np=e=>e.replace(/[!,[\]{}]/g,t=>tp[t]),vt=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},e.defaultTags);break}return t}add(t,n){this.atNextDocument&&(this.yaml={explicit:e.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},e.defaultTags),this.atNextDocument=!1);let o=t.trim().split(/[ \t]+/),r=o.shift();switch(r){case"%TAG":{if(o.length!==2&&(n(0,"%TAG directive should contain exactly two parts"),o.length<2))return!1;let[i,s]=o;return this.tags[i]=s,!0}case"%YAML":{if(this.yaml.explicit=!0,o.length!==1)return n(0,"%YAML directive should contain exactly one part"),!1;let[i]=o;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{let s=/^\d+\.\d+$/.test(i);return n(6,`Unsupported YAML version ${i}`,s),!1}}default:return n(0,`Unknown directive ${r}`,!0),!1}}tagName(t,n){if(t==="!")return"!";if(t[0]!=="!")return n(`Not a valid tag: ${t}`),null;if(t[1]==="<"){let s=t.slice(2,-1);return s==="!"||s==="!!"?(n(`Verbatim tags aren't resolved, so ${t} is invalid.`),null):(t[t.length-1]!==">"&&n("Verbatim tags must end with a >"),s)}let[,o,r]=t.match(/^(.*!)([^!]*)$/s);r||n(`The ${t} tag has no suffix`);let i=this.tags[o];if(i)try{return i+decodeURIComponent(r)}catch(s){return n(String(s)),null}return o==="!"?t:(n(`Could not resolve tag: ${t}`),null)}tagString(t){for(let[n,o]of Object.entries(this.tags))if(t.startsWith(o))return n+np(t.substring(o.length));return t[0]==="!"?t:`!<${t}>`}toString(t){let n=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],o=Object.entries(this.tags),r;if(t&&o.length>0&&pe(t.contents)){let i={};xt(t.contents,(s,a)=>{pe(a)&&a.tag&&(i[a.tag]=!0)}),r=Object.keys(i)}else r=[];for(let[i,s]of o)i==="!!"&&s==="tag:yaml.org,2002:"||(!t||r.some(a=>a.startsWith(s)))&&n.push(`%TAG ${i} ${s}`);return n.join(`
`)}};vt.defaultYaml={explicit:!1,version:"1.2"};vt.defaultTags={"!!":"tag:yaml.org,2002:"};function fr(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let n=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(n)}return!0}function ds(e){let t=new Set;return xt(e,{Value(n,o){o.anchor&&t.add(o.anchor)}}),t}function fs(e,t){for(let n=1;;++n){let o=`${e}${n}`;if(!t.has(o))return o}}function hl(e,t){let n=[],o=new Map,r=null;return{onAnchor:i=>{n.push(i),r??(r=ds(e));let s=fs(t,r);return r.add(s),s},setAnchors:()=>{for(let i of n){let s=o.get(i);if(typeof s=="object"&&s.anchor&&(de(s.node)||ge(s.node)))s.node.anchor=s.anchor;else{let a=new Error("Failed to resolve repeated object (this should not happen)");throw a.source=i,a}}},sourceObjects:o}}function Ft(e,t,n,o){if(o&&typeof o=="object")if(Array.isArray(o))for(let r=0,i=o.length;r<i;++r){let s=o[r],a=Ft(e,o,String(r),s);a===void 0?delete o[r]:a!==s&&(o[r]=a)}else if(o instanceof Map)for(let r of Array.from(o.keys())){let i=o.get(r),s=Ft(e,o,r,i);s===void 0?o.delete(r):s!==i&&o.set(r,s)}else if(o instanceof Set)for(let r of Array.from(o)){let i=Ft(e,o,r,r);i===void 0?o.delete(r):i!==r&&(o.delete(r),o.add(i))}else for(let[r,i]of Object.entries(o)){let s=Ft(e,o,r,i);s===void 0?delete o[r]:s!==i&&(o[r]=s)}return e.call(t,n,o)}function Me(e,t,n){if(Array.isArray(e))return e.map((o,r)=>Me(o,String(r),n));if(e&&typeof e.toJSON=="function"){if(!n||!ur(e))return e.toJSON(t,n);let o={aliasCount:0,count:1,res:void 0};n.anchors.set(e,o),n.onCreate=i=>{o.res=i,delete n.onCreate};let r=e.toJSON(t,n);return n.onCreate&&n.onCreate(r),r}return typeof e=="bigint"&&!n?.keep?Number(e):e}var Kt=class{constructor(t){Object.defineProperty(this,He,{value:t})}clone(){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(t.range=this.range.slice()),t}toJS(t,{mapAsMap:n,maxAliasCount:o,onAnchor:r,reviver:i}={}){if(!bt(t))throw new TypeError("A document argument is required");let s={anchors:new Map,doc:t,keep:!0,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof o=="number"?o:100},a=Me(this,"",s);if(typeof r=="function")for(let{count:l,res:c}of s.anchors.values())r(c,l);return typeof i=="function"?Ft(i,{"":a},"",a):a}};var Tt=class extends Kt{constructor(t){super(lr),this.source=t,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(t,n){if(n?.maxAliasCount===0)throw new ReferenceError("Alias resolution is disabled");let o;n?.aliasResolveCache?o=n.aliasResolveCache:(o=[],xt(t,{Node:(i,s)=>{(ot(s)||ur(s))&&o.push(s)}}),n&&(n.aliasResolveCache=o));let r;for(let i of o){if(i===this)break;i.anchor===this.source&&(r=i)}if(r&&n){let{anchors:i,doc:s,maxAliasCount:a}=n,l=i.get(r);if(l||(Me(r,null,n),l=i.get(r)),l?.res===void 0){let c="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(c)}if(a>=0&&(l.count+=1,l.aliasCount===0&&(l.aliasCount=pr(s,r,i)),l.count*l.aliasCount>a)){let c="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(c)}}return r}toJSON(t,n){if(!n)return{source:this.source};let o=this.resolve(n.doc,n);if(!o){let r=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(r)}return n.anchors.get(o).res}toString(t,n,o){let r=`*${this.source}`;if(t){if(fr(this.source),t.options.verifyAliasOrder&&!t.anchors.has(this.source)){let i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(t.implicitKey)return`${r} `}return r}};function pr(e,t,n){if(ot(t)){let o=t.resolve(e),r=n&&o&&n.get(o);return r?r.count*r.aliasCount:0}else if(ge(t)){let o=0;for(let r of t.items){let i=pr(e,r,n);i>o&&(o=i)}return o}else if(fe(t)){let o=pr(e,t.key,n),r=pr(e,t.value,n);return Math.max(o,r)}return 1}var hr=e=>!e||typeof e!="function"&&typeof e!="object",ee=class extends Kt{constructor(t){super(We),this.value=t}toJSON(t,n){return n?.keep?this.value:Me(this.value,t,n)}toString(){return String(this.value)}};ee.BLOCK_FOLDED="BLOCK_FOLDED";ee.BLOCK_LITERAL="BLOCK_LITERAL";ee.PLAIN="PLAIN";ee.QUOTE_DOUBLE="QUOTE_DOUBLE";ee.QUOTE_SINGLE="QUOTE_SINGLE";var op="tag:yaml.org,2002:";function rp(e,t,n){if(t){let o=n.filter(i=>i.tag===t),r=o.find(i=>!i.format)??o[0];if(!r)throw new Error(`Tag ${t} not found`);return r}return n.find(o=>o.identify?.(e)&&!o.format)}function Ot(e,t,n){if(bt(e)&&(e=e.contents),pe(e))return e;if(fe(e)){let f=n.schema[nt].createNode?.(n.schema,null,n);return f.items.push(e),f}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:o,onAnchor:r,onTagObj:i,schema:s,sourceObjects:a}=n,l;if(o&&e&&typeof e=="object"){if(l=a.get(e),l)return l.anchor??(l.anchor=r(e)),new Tt(l.anchor);l={anchor:null,node:null},a.set(e,l)}t?.startsWith("!!")&&(t=op+t.slice(2));let c=rp(e,t,s.tags);if(!c){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){let f=new ee(e);return l&&(l.node=f),f}c=e instanceof Map?s[nt]:Symbol.iterator in Object(e)?s[It]:s[nt]}i&&(i(c),delete n.onTagObj);let d=c?.createNode?c.createNode(n.schema,e,n):typeof c?.nodeClass?.from=="function"?c.nodeClass.from(n.schema,e,n):new ee(e);return t?d.tag=t:c.default||(d.tag=c.tag),l&&(l.node=d),d}function uo(e,t,n){let o=n;for(let r=t.length-1;r>=0;--r){let i=t[r];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){let s=[];s[i]=o,o=s}else o=new Map([[i,o]])}return Ot(o,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}var Tn=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done,In=class extends Kt{constructor(t,n){super(t),Object.defineProperty(this,"schema",{value:n,configurable:!0,enumerable:!1,writable:!0})}clone(t){let n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return t&&(n.schema=t),n.items=n.items.map(o=>pe(o)||fe(o)?o.clone(t):o),this.range&&(n.range=this.range.slice()),n}addIn(t,n){if(Tn(t))this.add(n);else{let[o,...r]=t,i=this.get(o,!0);if(ge(i))i.addIn(r,n);else if(i===void 0&&this.schema)this.set(o,uo(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}deleteIn(t){let[n,...o]=t;if(o.length===0)return this.delete(n);let r=this.get(n,!0);if(ge(r))return r.deleteIn(o);throw new Error(`Expected YAML collection at ${n}. Remaining path: ${o}`)}getIn(t,n){let[o,...r]=t,i=this.get(o,!0);return r.length===0?!n&&de(i)?i.value:i:ge(i)?i.getIn(r,n):void 0}hasAllNullValues(t){return this.items.every(n=>{if(!fe(n))return!1;let o=n.value;return o==null||t&&de(o)&&o.value==null&&!o.commentBefore&&!o.comment&&!o.tag})}hasIn(t){let[n,...o]=t;if(o.length===0)return this.has(n);let r=this.get(n,!0);return ge(r)?r.hasIn(o):!1}setIn(t,n){let[o,...r]=t;if(r.length===0)this.set(o,n);else{let i=this.get(o,!0);if(ge(i))i.setIn(r,n);else if(i===void 0&&this.schema)this.set(o,uo(this.schema,r,n));else throw new Error(`Expected YAML collection at ${o}. Remaining path: ${r}`)}}};var ml=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function Ze(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var St=(e,t,n)=>e.endsWith(`
`)?Ze(n,t):n.includes(`
`)?`
`+Ze(n,t):(e.endsWith(" ")?"":" ")+n;var ps="flow",mr="block",fo="quoted";function po(e,t,n="flow",{indentAtStart:o,lineWidth:r=80,minContentWidth:i=20,onFold:s,onOverflow:a}={}){if(!r||r<0)return e;r<i&&(i=0);let l=Math.max(1+i,1+r-t.length);if(e.length<=l)return e;let c=[],d={},f=r-t.length;typeof o=="number"&&(o>r-Math.max(2,i)?c.push(0):f=r-o);let u,p,g=!1,h=-1,b=-1,x=-1;n===mr&&(h=gl(e,h,t.length),h!==-1&&(f=h+l));for(let m;m=e[h+=1];){if(n===fo&&m==="\\"){switch(b=h,e[h+1]){case"x":h+=3;break;case"u":h+=5;break;case"U":h+=9;break;default:h+=1}x=h}if(m===`
`)n===mr&&(h=gl(e,h,t.length)),f=h+t.length+l,u=void 0;else{if(m===" "&&p&&p!==" "&&p!==`
`&&p!=="	"){let v=e[h+1];v&&v!==" "&&v!==`
`&&v!=="	"&&(u=h)}if(h>=f)if(u)c.push(u),f=u+l,u=void 0;else if(n===fo){for(;p===" "||p==="	";)p=m,m=e[h+=1],g=!0;let v=h>x+1?h-2:b-1;if(d[v])return e;c.push(v),d[v]=!0,f=v+l,u=void 0}else g=!0}p=m}if(g&&a&&a(),c.length===0)return e;s&&s();let k=e.slice(0,c[0]);for(let m=0;m<c.length;++m){let v=c[m],_=c[m+1]||e.length;v===0?k=`
${t}${e.slice(0,_)}`:(n===fo&&d[v]&&(k+=`${e[v]}\\`),k+=`
${t}${e.slice(v+1,_)}`)}return k}function gl(e,t,n){let o=t,r=t+1,i=e[r];for(;i===" "||i==="	";)if(t<r+n)i=e[++t];else{do i=e[++t];while(i&&i!==`
`);o=t,r=t+1,i=e[r]}return o}var yr=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),br=e=>/^(%|---|\.\.\.)/m.test(e);function ip(e,t,n){if(!t||t<0)return!1;let o=t-n,r=e.length;if(r<=o)return!1;for(let i=0,s=0;i<r;++i)if(e[i]===`
`){if(i-s>o)return!0;if(s=i+1,r-s<=o)return!1}return!0}function ho(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:o}=t,r=t.options.doubleQuotedMinMultiLineLength,i=t.indent||(br(e)?"  ":""),s="",a=0;for(let l=0,c=n[l];c;c=n[++l])if(c===" "&&n[l+1]==="\\"&&n[l+2]==="n"&&(s+=n.slice(a,l)+"\\ ",l+=1,a=l,c="\\"),c==="\\")switch(n[l+1]){case"u":{s+=n.slice(a,l);let d=n.substr(l+2,4);switch(d){case"0000":s+="\\0";break;case"0007":s+="\\a";break;case"000b":s+="\\v";break;case"001b":s+="\\e";break;case"0085":s+="\\N";break;case"00a0":s+="\\_";break;case"2028":s+="\\L";break;case"2029":s+="\\P";break;default:d.substr(0,2)==="00"?s+="\\x"+d.substr(2):s+=n.substr(l,6)}l+=5,a=l+1}break;case"n":if(o||n[l+2]==='"'||n.length<r)l+=1;else{for(s+=n.slice(a,l)+`

`;n[l+2]==="\\"&&n[l+3]==="n"&&n[l+4]!=='"';)s+=`
`,l+=2;s+=i,n[l+2]===" "&&(s+="\\"),l+=1,a=l+1}break;default:l+=1}return s=a?s+n.slice(a):n,o?s:po(s,i,fo,yr(t,!1))}function hs(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return ho(e,t);let n=t.indent||(br(e)?"  ":""),o="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${n}`)+"'";return t.implicitKey?o:po(o,n,ps,yr(t,!1))}function On(e,t){let{singleQuote:n}=t.options,o;if(n===!1)o=ho;else{let r=e.includes('"'),i=e.includes("'");r&&!i?o=hs:i&&!r?o=ho:o=n?hs:ho}return o(e,t)}var ms;try{ms=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{ms=/\n+(?!\n|$)/g}function gr({comment:e,type:t,value:n},o,r,i){let{blockQuote:s,commentString:a,lineWidth:l}=o.options;if(!s||/\n[\t ]+$/.test(n))return On(n,o);let c=o.indent||(o.forceBlockIndent||br(n)?"  ":""),d=s==="literal"?!0:s==="folded"||t===ee.BLOCK_FOLDED?!1:t===ee.BLOCK_LITERAL?!0:!ip(n,l,c.length);if(!n)return d?`|
`:`>
`;let f,u;for(u=n.length;u>0;--u){let _=n[u-1];if(_!==`
`&&_!=="	"&&_!==" ")break}let p=n.substring(u),g=p.indexOf(`
`);g===-1?f="-":n===p||g!==p.length-1?(f="+",i&&i()):f="",p&&(n=n.slice(0,-p.length),p[p.length-1]===`
`&&(p=p.slice(0,-1)),p=p.replace(ms,`$&${c}`));let h=!1,b,x=-1;for(b=0;b<n.length;++b){let _=n[b];if(_===" ")h=!0;else if(_===`
`)x=b;else break}let k=n.substring(0,x<b?x+1:b);k&&(n=n.substring(k.length),k=k.replace(/\n+/g,`$&${c}`));let v=(h?c?"2":"1":"")+f;if(e&&(v+=" "+a(e.replace(/ ?[\r\n]+/g," ")),r&&r()),!d){let _=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${c}`),N=!1,A=yr(o,!0);s!=="folded"&&t!==ee.BLOCK_FOLDED&&(A.onOverflow=()=>{N=!0});let E=po(`${k}${_}${p}`,c,mr,A);if(!N)return`>${v}
${c}${E}`}return n=n.replace(/\n+/g,`$&${c}`),`|${v}
${c}${k}${n}${p}`}function sp(e,t,n,o){let{type:r,value:i}=e,{actualString:s,implicitKey:a,indent:l,indentStep:c,inFlow:d}=t;if(a&&i.includes(`
`)||d&&/[[\]{},]/.test(i))return On(i,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return a||d||!i.includes(`
`)?On(i,t):gr(e,t,n,o);if(!a&&!d&&r!==ee.PLAIN&&i.includes(`
`))return gr(e,t,n,o);if(br(i)){if(l==="")return t.forceBlockIndent=!0,gr(e,t,n,o);if(a&&l===c)return On(i,t)}let f=i.replace(/\n+/g,`$&
${l}`);if(s){let u=h=>h.default&&h.tag!=="tag:yaml.org,2002:str"&&h.test?.test(f),{compat:p,tags:g}=t.doc.schema;if(g.some(u)||p?.some(u))return On(i,t)}return a?f:po(f,l,ps,yr(t,!1))}function rn(e,t,n,o){let{implicitKey:r,inFlow:i}=t,s=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)}),{type:a}=e;a!==ee.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(s.value)&&(a=ee.QUOTE_DOUBLE);let l=d=>{switch(d){case ee.BLOCK_FOLDED:case ee.BLOCK_LITERAL:return r||i?On(s.value,t):gr(s,t,n,o);case ee.QUOTE_DOUBLE:return ho(s.value,t);case ee.QUOTE_SINGLE:return hs(s.value,t);case ee.PLAIN:return sp(s,t,n,o);default:return null}},c=l(a);if(c===null){let{defaultKeyType:d,defaultStringType:f}=t.options,u=r&&d||f;if(c=l(u),c===null)throw new Error(`Unsupported default string type ${u}`)}return c}function wr(e,t){let n=Object.assign({blockQuote:!0,commentString:ml,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,t),o;switch(n.collectionStyle){case"block":o=!1;break;case"flow":o=!0;break;default:o=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?" ":"",indent:"",indentStep:typeof n.indent=="number"?" ".repeat(n.indent):"  ",inFlow:o,options:n}}function ap(e,t){if(t.tag){let r=e.filter(i=>i.tag===t.tag);if(r.length>0)return r.find(i=>i.format===t.format)??r[0]}let n,o;if(de(t)){o=t.value;let r=e.filter(i=>i.identify?.(o));if(r.length>1){let i=r.filter(s=>s.test);i.length>0&&(r=i)}n=r.find(i=>i.format===t.format)??r.find(i=>!i.format)}else o=t,n=e.find(r=>r.nodeClass&&o instanceof r.nodeClass);if(!n){let r=o?.constructor?.name??(o===null?"null":typeof o);throw new Error(`Tag not resolved for ${r} value`)}return n}function lp(e,t,{anchors:n,doc:o}){if(!o.directives)return"";let r=[],i=(de(e)||ge(e))&&e.anchor;i&&fr(i)&&(n.add(i),r.push(`&${i}`));let s=e.tag??(t.default?null:t.tag);return s&&r.push(o.directives.tagString(s)),r.join(" ")}function Dt(e,t,n,o){if(fe(e))return e.toString(t,n,o);if(ot(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let r,i=pe(e)?e:t.doc.createNode(e,{onTagObj:l=>r=l});r??(r=ap(t.doc.schema.tags,i));let s=lp(i,r,t);s.length>0&&(t.indentAtStart=(t.indentAtStart??0)+s.length+1);let a=typeof r.stringify=="function"?r.stringify(i,t,n,o):de(i)?rn(i,t,n,o):i.toString(t,n,o);return s?de(i)||a[0]==="{"||a[0]==="["?`${s} ${a}`:`${s}
${t.indent}${a}`:a}function yl({key:e,value:t},n,o,r){let{allNullValues:i,doc:s,indent:a,indentStep:l,options:{commentString:c,indentSeq:d,simpleKeys:f}}=n,u=pe(e)&&e.comment||null;if(f){if(u)throw new Error("With simple keys, key nodes cannot have comments");if(ge(e)||!pe(e)&&typeof e=="object"){let A="With simple keys, collection cannot be used as a key value";throw new Error(A)}}let p=!f&&(!e||u&&t==null&&!n.inFlow||ge(e)||(de(e)?e.type===ee.BLOCK_FOLDED||e.type===ee.BLOCK_LITERAL:typeof e=="object"));n=Object.assign({},n,{allNullValues:!1,implicitKey:!p&&(f||!i),indent:a+l});let g=!1,h=!1,b=Dt(e,n,()=>g=!0,()=>h=!0);if(!p&&!n.inFlow&&b.length>1024){if(f)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");p=!0}if(n.inFlow){if(i||t==null)return g&&o&&o(),b===""?"?":p?`? ${b}`:b}else if(i&&!f||t==null&&p)return b=`? ${b}`,u&&!g?b+=St(b,n.indent,c(u)):h&&r&&r(),b;g&&(u=null),p?(u&&(b+=St(b,n.indent,c(u))),b=`? ${b}
${a}:`):(b=`${b}:`,u&&(b+=St(b,n.indent,c(u))));let x,k,m;pe(t)?(x=!!t.spaceBefore,k=t.commentBefore,m=t.comment):(x=!1,k=null,m=null,t&&typeof t=="object"&&(t=s.createNode(t))),n.implicitKey=!1,!p&&!u&&de(t)&&(n.indentAtStart=b.length+1),h=!1,!d&&l.length>=2&&!n.inFlow&&!p&&it(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let v=!1,_=Dt(t,n,()=>v=!0,()=>h=!0),N=" ";if(u||x||k){if(N=x?`
`:"",k){let A=c(k);N+=`
${Ze(A,n.indent)}`}_===""&&!n.inFlow?N===`
`&&m&&(N=`

`):N+=`
${n.indent}`}else if(!p&&ge(t)){let A=_[0],E=_.indexOf(`
`),I=E!==-1,q=n.inFlow??t.flow??t.items.length===0;if(I||!q){let R=!1;if(I&&(A==="&"||A==="!")){let z=_.indexOf(" ");A==="&"&&z!==-1&&z<E&&_[z+1]==="!"&&(z=_.indexOf(" ",z+1)),(z===-1||E<z)&&(R=!0)}R||(N=`
${n.indent}`)}}else(_===""||_[0]===`
`)&&(N="");return b+=N+_,n.inFlow?v&&o&&o():m&&!v?b+=St(b,n.indent,c(m)):h&&r&&r(),b}function xr(e,t){(e==="debug"||e==="warn")&&console.warn(t)}var vr="<<",st={identify:e=>e===vr||typeof e=="symbol"&&e.description===vr,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new ee(Symbol(vr)),{addToJSMap:ys}),stringify:()=>vr},bl=(e,t)=>(st.identify(t)||de(t)&&(!t.type||t.type===ee.PLAIN)&&st.identify(t.value))&&e?.doc.schema.tags.some(n=>n.tag===st.tag&&n.default);function ys(e,t,n){let o=wl(e,n);if(it(o))for(let r of o.items)gs(e,t,r);else if(Array.isArray(o))for(let r of o)gs(e,t,r);else gs(e,t,o)}function gs(e,t,n){let o=wl(e,n);if(!rt(o))throw new Error("Merge sources must be maps or map aliases");let r=o.toJSON(null,e,Map);for(let[i,s]of r)t instanceof Map?t.has(i)||t.set(i,s):t instanceof Set?t.add(i):Object.prototype.hasOwnProperty.call(t,i)||Object.defineProperty(t,i,{value:s,writable:!0,enumerable:!0,configurable:!0});return t}function wl(e,t){return e&&ot(t)?t.resolve(e.doc,e):t}function Sr(e,t,{key:n,value:o}){if(pe(n)&&n.addToJSMap)n.addToJSMap(e,t,o);else if(bl(e,n))ys(e,t,o);else{let r=Me(n,"",e);if(t instanceof Map)t.set(r,Me(o,r,e));else if(t instanceof Set)t.add(r);else{let i=cp(n,r,e),s=Me(o,i,e);i in t?Object.defineProperty(t,i,{value:s,writable:!0,enumerable:!0,configurable:!0}):t[i]=s}}return t}function cp(e,t,n){if(t===null)return"";if(typeof t!="object")return String(t);if(pe(e)&&n?.doc){let o=wr(n.doc,{});o.anchors=new Set;for(let i of n.anchors.keys())o.anchors.add(i.anchor);o.inFlow=!0,o.inStringifyKey=!0;let r=e.toString(o);if(!n.mapKeyWarned){let i=JSON.stringify(r);i.length>40&&(i=i.substring(0,36)+'..."'),xr(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function Dn(e,t,n){let o=Ot(e,void 0,n),r=Ot(t,void 0,n);return new ke(o,r)}var ke=class e{constructor(t,n=null){Object.defineProperty(this,He,{value:us}),this.key=t,this.value=n}clone(t){let{key:n,value:o}=this;return pe(n)&&(n=n.clone(t)),pe(o)&&(o=o.clone(t)),new e(n,o)}toJSON(t,n){let o=n?.mapAsMap?new Map:{};return Sr(n,o,this)}toString(t,n,o){return t?.doc?yl(this,t,n,o):JSON.stringify(this)}};function Nr(e,t,n){return(t.inFlow??e.flow?dp:up)(e,t,n)}function up({comment:e,items:t},n,{blockItemPrefix:o,flowChars:r,itemIndent:i,onChompKeep:s,onComment:a}){let{indent:l,options:{commentString:c}}=n,d=Object.assign({},n,{indent:i,type:null}),f=!1,u=[];for(let g=0;g<t.length;++g){let h=t[g],b=null;if(pe(h))!f&&h.spaceBefore&&u.push(""),kr(n,u,h.commentBefore,f),h.comment&&(b=h.comment);else if(fe(h)){let k=pe(h.key)?h.key:null;k&&(!f&&k.spaceBefore&&u.push(""),kr(n,u,k.commentBefore,f))}f=!1;let x=Dt(h,d,()=>b=null,()=>f=!0);b&&(x+=St(x,i,c(b))),f&&b&&(f=!1),u.push(o+x)}let p;if(u.length===0)p=r.start+r.end;else{p=u[0];for(let g=1;g<u.length;++g){let h=u[g];p+=h?`
${l}${h}`:`
`}}return e?(p+=`
`+Ze(c(e),l),a&&a()):f&&s&&s(),p}function dp({items:e},t,{flowChars:n,itemIndent:o}){let{indent:r,indentStep:i,flowCollectionPadding:s,options:{commentString:a}}=t;o+=i;let l=Object.assign({},t,{indent:o,inFlow:!0,type:null}),c=!1,d=0,f=[];for(let g=0;g<e.length;++g){let h=e[g],b=null;if(pe(h))h.spaceBefore&&f.push(""),kr(t,f,h.commentBefore,!1),h.comment&&(b=h.comment);else if(fe(h)){let k=pe(h.key)?h.key:null;k&&(k.spaceBefore&&f.push(""),kr(t,f,k.commentBefore,!1),k.comment&&(c=!0));let m=pe(h.value)?h.value:null;m?(m.comment&&(b=m.comment),m.commentBefore&&(c=!0)):h.value==null&&k?.comment&&(b=k.comment)}b&&(c=!0);let x=Dt(h,l,()=>b=null);c||(c=f.length>d||x.includes(`
`)),g<e.length-1?x+=",":t.options.trailingComma&&(t.options.lineWidth>0&&(c||(c=f.reduce((k,m)=>k+m.length+2,2)+(x.length+2)>t.options.lineWidth)),c&&(x+=",")),b&&(x+=St(x,o,a(b))),f.push(x),d=f.length}let{start:u,end:p}=n;if(f.length===0)return u+p;if(!c){let g=f.reduce((h,b)=>h+b.length+2,2);c=t.options.lineWidth>0&&g>t.options.lineWidth}if(c){let g=u;for(let h of f)g+=h?`
${i}${r}${h}`:`
`;return`${g}
${r}${p}`}else return`${u}${s}${f.join(" ")}${s}${p}`}function kr({indent:e,options:{commentString:t}},n,o,r){if(o&&r&&(o=o.replace(/^\n+/,"")),o){let i=Ze(t(o),e);n.push(i.trimStart())}}function qt(e,t){let n=de(t)?t.value:t;for(let o of e)if(fe(o)&&(o.key===t||o.key===n||de(o.key)&&o.key.value===n))return o}var Ce=class extends In{static get tagName(){return"tag:yaml.org,2002:map"}constructor(t){super(nt,t),this.items=[]}static from(t,n,o){let{keepUndefined:r,replacer:i}=o,s=new this(t),a=(l,c)=>{if(typeof i=="function")c=i.call(n,l,c);else if(Array.isArray(i)&&!i.includes(l))return;(c!==void 0||r)&&s.items.push(Dn(l,c,o))};if(n instanceof Map)for(let[l,c]of n)a(l,c);else if(n&&typeof n=="object")for(let l of Object.keys(n))a(l,n[l]);return typeof t.sortMapEntries=="function"&&s.items.sort(t.sortMapEntries),s}add(t,n){let o;fe(t)?o=t:!t||typeof t!="object"||!("key"in t)?o=new ke(t,t?.value):o=new ke(t.key,t.value);let r=qt(this.items,o.key),i=this.schema?.sortMapEntries;if(r){if(!n)throw new Error(`Key ${o.key} already set`);de(r.value)&&hr(o.value)?r.value.value=o.value:r.value=o.value}else if(i){let s=this.items.findIndex(a=>i(o,a)<0);s===-1?this.items.push(o):this.items.splice(s,0,o)}else this.items.push(o)}delete(t){let n=qt(this.items,t);return n?this.items.splice(this.items.indexOf(n),1).length>0:!1}get(t,n){let r=qt(this.items,t)?.value;return(!n&&de(r)?r.value:r)??void 0}has(t){return!!qt(this.items,t)}set(t,n){this.add(new ke(t,n),!0)}toJSON(t,n,o){let r=o?new o:n?.mapAsMap?new Map:{};n?.onCreate&&n.onCreate(r);for(let i of this.items)Sr(n,r,i);return r}toString(t,n,o){if(!t)return JSON.stringify(this);for(let r of this.items)if(!fe(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!t.allNullValues&&this.hasAllNullValues(!1)&&(t=Object.assign({},t,{allNullValues:!0})),Nr(this,t,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:t.indent||"",onChompKeep:o,onComment:n})}};var at={collection:"map",default:!0,nodeClass:Ce,tag:"tag:yaml.org,2002:map",resolve(e,t){return rt(e)||t("Expected a mapping for this tag"),e},createNode:(e,t,n)=>Ce.from(e,t,n)};var Pe=class extends In{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(t){super(It,t),this.items=[]}add(t){this.items.push(t)}delete(t){let n=_r(t);return typeof n!="number"?!1:this.items.splice(n,1).length>0}get(t,n){let o=_r(t);if(typeof o!="number")return;let r=this.items[o];return!n&&de(r)?r.value:r}has(t){let n=_r(t);return typeof n=="number"&&n<this.items.length}set(t,n){let o=_r(t);if(typeof o!="number")throw new Error(`Expected a valid index, not ${t}.`);let r=this.items[o];de(r)&&hr(n)?r.value=n:this.items[o]=n}toJSON(t,n){let o=[];n?.onCreate&&n.onCreate(o);let r=0;for(let i of this.items)o.push(Me(i,String(r++),n));return o}toString(t,n,o){return t?Nr(this,t,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(t.indent||"")+"  ",onChompKeep:o,onComment:n}):JSON.stringify(this)}static from(t,n,o){let{replacer:r}=o,i=new this(t);if(n&&Symbol.iterator in Object(n)){let s=0;for(let a of n){if(typeof r=="function"){let l=n instanceof Set?a:String(s++);a=r.call(n,l,a)}i.items.push(Ot(a,void 0,o))}}return i}};function _r(e){let t=de(e)?e.value:e;return t&&typeof t=="string"&&(t=Number(t)),typeof t=="number"&&Number.isInteger(t)&&t>=0?t:null}var lt={collection:"seq",default:!0,nodeClass:Pe,tag:"tag:yaml.org,2002:seq",resolve(e,t){return it(e)||t("Expected a sequence for this tag"),e},createNode:(e,t,n)=>Pe.from(e,t,n)};var Yt={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,t,n,o){return t=Object.assign({actualString:!0},t),rn(e,t,n,o)}};var sn={identify:e=>e==null,createNode:()=>new ee(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new ee(null),stringify:({source:e},t)=>typeof e=="string"&&sn.test.test(e)?e:t.options.nullStr};var mo={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new ee(e[0]==="t"||e[0]==="T"),stringify({source:e,value:t},n){if(e&&mo.test.test(e)){let o=e[0]==="t"||e[0]==="T";if(t===o)return e}return t?n.options.trueStr:n.options.falseStr}};function $e({format:e,minFractionDigits:t,tag:n,value:o}){if(typeof o=="bigint")return String(o);let r=typeof o=="number"?o:Number(o);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let i=Object.is(o,-0)?"-0":JSON.stringify(o);if(!e&&t&&(!n||n==="tag:yaml.org,2002:float")&&/^-?\d/.test(i)&&!i.includes("e")){let s=i.indexOf(".");s<0&&(s=i.length,i+=".");let a=t-(i.length-s-1);for(;a-- >0;)i+="0"}return i}var Er={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:$e},Cr={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():$e(e)}},Ar={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new ee(parseFloat(e)),n=e.indexOf(".");return n!==-1&&e[e.length-1]==="0"&&(t.minFractionDigits=e.length-n-1),t},stringify:$e};var Mr=e=>typeof e=="bigint"||Number.isInteger(e),bs=(e,t,n,{intAsBigInt:o})=>o?BigInt(e):parseInt(e.substring(t),n);function xl(e,t,n){let{value:o}=e;return Mr(o)&&o>=0?n+o.toString(t):$e(e)}var Ir={identify:e=>Mr(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,t,n)=>bs(e,2,8,n),stringify:e=>xl(e,8,"0o")},Tr={identify:Mr,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>bs(e,0,10,n),stringify:$e},Or={identify:e=>Mr(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>bs(e,2,16,n),stringify:e=>xl(e,16,"0x")};var vl=[at,lt,Yt,sn,mo,Ir,Tr,Or,Er,Cr,Ar];function Sl(e){return typeof e=="bigint"||Number.isInteger(e)}var Dr=({value:e})=>JSON.stringify(e),fp=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:Dr},{identify:e=>e==null,createNode:()=>new ee(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:Dr},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:Dr},{identify:Sl,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>Sl(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:Dr}],pp={default:!0,tag:"",test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},kl=[at,lt].concat(fp,pp);var go={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,t){if(typeof atob=="function"){let n=atob(e.replace(/[\n\r]/g,"")),o=new Uint8Array(n.length);for(let r=0;r<n.length;++r)o[r]=n.charCodeAt(r);return o}else return t("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:t,value:n},o,r,i){if(!n)return"";let s=n,a;if(typeof btoa=="function"){let l="";for(let c=0;c<s.length;++c)l+=String.fromCharCode(s[c]);a=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(t??(t=ee.BLOCK_LITERAL),t!==ee.QUOTE_DOUBLE){let l=Math.max(o.options.lineWidth-o.indent.length,o.options.minContentWidth),c=Math.ceil(a.length/l),d=new Array(c);for(let f=0,u=0;f<c;++f,u+=l)d[f]=a.substr(u,l);a=d.join(t===ee.BLOCK_LITERAL?`
`:" ")}return rn({comment:e,type:t,value:a},o,r,i)}};function ws(e,t){if(it(e))for(let n=0;n<e.items.length;++n){let o=e.items[n];if(!fe(o)){if(rt(o)){o.items.length>1&&t("Each pair must have its own sequence indicator");let r=o.items[0]||new ke(new ee(null));if(o.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${o.commentBefore}
${r.key.commentBefore}`:o.commentBefore),o.comment){let i=r.value??r.key;i.comment=i.comment?`${o.comment}
${i.comment}`:o.comment}o=r}e.items[n]=fe(o)?o:new ke(o)}}else t("Expected a sequence for this tag");return e}function xs(e,t,n){let{replacer:o}=n,r=new Pe(e);r.tag="tag:yaml.org,2002:pairs";let i=0;if(t&&Symbol.iterator in Object(t))for(let s of t){typeof o=="function"&&(s=o.call(t,String(i++),s));let a,l;if(Array.isArray(s))if(s.length===2)a=s[0],l=s[1];else throw new TypeError(`Expected [key, value] tuple: ${s}`);else if(s&&s instanceof Object){let c=Object.keys(s);if(c.length===1)a=c[0],l=s[a];else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`)}else a=s;r.items.push(Dn(a,l,n))}return r}var yo={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:ws,createNode:xs};var Pn=class e extends Pe{constructor(){super(),this.add=Ce.prototype.add.bind(this),this.delete=Ce.prototype.delete.bind(this),this.get=Ce.prototype.get.bind(this),this.has=Ce.prototype.has.bind(this),this.set=Ce.prototype.set.bind(this),this.tag=e.tag}toJSON(t,n){if(!n)return super.toJSON(t);let o=new Map;n?.onCreate&&n.onCreate(o);for(let r of this.items){let i,s;if(fe(r)?(i=Me(r.key,"",n),s=Me(r.value,i,n)):i=Me(r,"",n),o.has(i))throw new Error("Ordered maps must not include duplicate keys");o.set(i,s)}return o}static from(t,n,o){let r=xs(t,n,o),i=new this;return i.items=r.items,i}};Pn.tag="tag:yaml.org,2002:omap";var bo={collection:"seq",identify:e=>e instanceof Map,nodeClass:Pn,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,t){let n=ws(e,t),o=[];for(let{key:r}of n.items)de(r)&&(o.includes(r.value)?t(`Ordered maps must not include duplicate keys: ${r.value}`):o.push(r.value));return Object.assign(new Pn,n)},createNode:(e,t,n)=>Pn.from(e,t,n)};function Nl({value:e,source:t},n){return t&&(e?vs:Ss).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var vs={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new ee(!0),stringify:Nl},Ss={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new ee(!1),stringify:Nl};var _l={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:$e},El={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():$e(e)}},Cl={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new ee(parseFloat(e.replace(/_/g,""))),n=e.indexOf(".");if(n!==-1){let o=e.substring(n+1).replace(/_/g,"");o[o.length-1]==="0"&&(t.minFractionDigits=o.length)}return t},stringify:$e};var wo=e=>typeof e=="bigint"||Number.isInteger(e);function Pr(e,t,n,{intAsBigInt:o}){let r=e[0];if((r==="-"||r==="+")&&(t+=1),e=e.substring(t).replace(/_/g,""),o){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}let s=BigInt(e);return r==="-"?BigInt(-1)*s:s}let i=parseInt(e,n);return r==="-"?-1*i:i}function ks(e,t,n){let{value:o}=e;if(wo(o)){let r=o.toString(t);return o<0?"-"+n+r.substr(1):n+r}return $e(e)}var Al={identify:wo,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>Pr(e,2,2,n),stringify:e=>ks(e,2,"0b")},Ml={identify:wo,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>Pr(e,1,8,n),stringify:e=>ks(e,8,"0")},Il={identify:wo,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>Pr(e,0,10,n),stringify:$e},Tl={identify:wo,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>Pr(e,2,16,n),stringify:e=>ks(e,16,"0x")};var $n=class e extends Ce{constructor(t){super(t),this.tag=e.tag}add(t){let n;fe(t)?n=t:t&&typeof t=="object"&&"key"in t&&"value"in t&&t.value===null?n=new ke(t.key,null):n=new ke(t,null),qt(this.items,n.key)||this.items.push(n)}get(t,n){let o=qt(this.items,t);return!n&&fe(o)?de(o.key)?o.key.value:o.key:o}set(t,n){if(typeof n!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);let o=qt(this.items,t);o&&!n?this.items.splice(this.items.indexOf(o),1):!o&&n&&this.items.push(new ke(t))}toJSON(t,n){return super.toJSON(t,n,Set)}toString(t,n,o){if(!t)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},t,{allNullValues:!0}),n,o);throw new Error("Set items must all have null values")}static from(t,n,o){let{replacer:r}=o,i=new this(t);if(n&&Symbol.iterator in Object(n))for(let s of n)typeof r=="function"&&(s=r.call(n,s,s)),i.items.push(Dn(s,null,o));return i}};$n.tag="tag:yaml.org,2002:set";var xo={collection:"map",identify:e=>e instanceof Set,nodeClass:$n,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,t,n)=>$n.from(e,t,n),resolve(e,t){if(rt(e)){if(e.hasAllNullValues(!0))return Object.assign(new $n,e);t("Set items must all have null values")}else t("Expected a mapping for this tag");return e}};function Ns(e,t){let n=e[0],o=n==="-"||n==="+"?e.substring(1):e,r=s=>t?BigInt(s):Number(s),i=o.replace(/_/g,"").split(":").reduce((s,a)=>s*r(60)+r(a),r(0));return n==="-"?r(-1)*i:i}function Ol(e){let{value:t}=e,n=s=>s;if(typeof t=="bigint")n=s=>BigInt(s);else if(isNaN(t)||!isFinite(t))return $e(e);let o="";t<0&&(o="-",t*=n(-1));let r=n(60),i=[t%r];return t<60?i.unshift(0):(t=(t-i[0])/r,i.unshift(t%r),t>=60&&(t=(t-i[0])/r,i.unshift(t))),o+i.map(s=>String(s).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}var $r={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>Ns(e,n),stringify:Ol},Lr={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>Ns(e,!1),stringify:Ol},Ln={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){let t=e.match(Ln.test);if(!t)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");let[,n,o,r,i,s,a]=t.map(Number),l=t[7]?Number((t[7]+"00").substr(1,3)):0,c=Date.UTC(n,o-1,r,i||0,s||0,a||0,l),d=t[8];if(d&&d!=="Z"){let f=Ns(d,!1);Math.abs(f)<30&&(f*=60),c-=6e4*f}return new Date(c)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""};var _s=[at,lt,Yt,sn,vs,Ss,Al,Ml,Il,Tl,_l,El,Cl,go,st,bo,yo,xo,$r,Lr,Ln];var Dl=new Map([["core",vl],["failsafe",[at,lt,Yt]],["json",kl],["yaml11",_s],["yaml-1.1",_s]]),Pl={binary:go,bool:mo,float:Ar,floatExp:Cr,floatNaN:Er,floatTime:Lr,int:Tr,intHex:Or,intOct:Ir,intTime:$r,map:at,merge:st,null:sn,omap:bo,pairs:yo,seq:lt,set:xo,timestamp:Ln},$l={"tag:yaml.org,2002:binary":go,"tag:yaml.org,2002:merge":st,"tag:yaml.org,2002:omap":bo,"tag:yaml.org,2002:pairs":yo,"tag:yaml.org,2002:set":xo,"tag:yaml.org,2002:timestamp":Ln};function Rr(e,t,n){let o=Dl.get(t);if(o&&!e)return n&&!o.includes(st)?o.concat(st):o.slice();let r=o;if(!r)if(Array.isArray(e))r=[];else{let i=Array.from(Dl.keys()).filter(s=>s!=="yaml11").map(s=>JSON.stringify(s)).join(", ");throw new Error(`Unknown schema "${t}"; use one of ${i} or define customTags array`)}if(Array.isArray(e))for(let i of e)r=r.concat(i);else typeof e=="function"&&(r=e(r.slice()));return n&&(r=r.concat(st)),r.reduce((i,s)=>{let a=typeof s=="string"?Pl[s]:s;if(!a){let l=JSON.stringify(s),c=Object.keys(Pl).map(d=>JSON.stringify(d)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${c}`)}return i.includes(a)||i.push(a),i},[])}var hp=(e,t)=>e.key<t.key?-1:e.key>t.key?1:0,vo=class e{constructor({compat:t,customTags:n,merge:o,resolveKnownTags:r,schema:i,sortMapEntries:s,toStringDefaults:a}){this.compat=Array.isArray(t)?Rr(t,"compat"):t?Rr(null,t):null,this.name=typeof i=="string"&&i||"core",this.knownTags=r?$l:{},this.tags=Rr(n,this.name,o),this.toStringOptions=a??null,Object.defineProperty(this,nt,{value:at}),Object.defineProperty(this,We,{value:Yt}),Object.defineProperty(this,It,{value:lt}),this.sortMapEntries=typeof s=="function"?s:s===!0?hp:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function Ll(e,t){let n=[],o=t.directives===!0;if(t.directives!==!1&&e.directives){let l=e.directives.toString(e);l?(n.push(l),o=!0):e.directives.docStart&&(o=!0)}o&&n.push("---");let r=wr(e,t),{commentString:i}=r.options;if(e.commentBefore){n.length!==1&&n.unshift("");let l=i(e.commentBefore);n.unshift(Ze(l,""))}let s=!1,a=null;if(e.contents){if(pe(e.contents)){if(e.contents.spaceBefore&&o&&n.push(""),e.contents.commentBefore){let d=i(e.contents.commentBefore);n.push(Ze(d,""))}r.forceBlockIndent=!!e.comment,a=e.contents.comment}let l=a?void 0:()=>s=!0,c=Dt(e.contents,r,()=>a=null,l);a&&(c+=St(c,"",i(a))),(c[0]==="|"||c[0]===">")&&n[n.length-1]==="---"?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(Dt(e.contents,r));if(e.directives?.docEnd)if(e.comment){let l=i(e.comment);l.includes(`
`)?(n.push("..."),n.push(Ze(l,""))):n.push(`... ${l}`)}else n.push("...");else{let l=e.comment;l&&s&&(l=l.replace(/^\n+/,"")),l&&((!s||a)&&n[n.length-1]!==""&&n.push(""),n.push(Ze(i(l),"")))}return n.join(`
`)+`
`}var Wt=class e{constructor(t,n,o){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,He,{value:cr});let r=null;typeof n=="function"||Array.isArray(n)?r=n:o===void 0&&n&&(o=n,n=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},o);this.options=i;let{version:s}=i;o?._directives?(this.directives=o._directives.atDocument(),this.directives.yaml.explicit&&(s=this.directives.yaml.version)):this.directives=new vt({version:s}),this.setSchema(s,o),this.contents=t===void 0?null:this.createNode(t,r,o)}clone(){let t=Object.create(e.prototype,{[He]:{value:cr}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=pe(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(t){Rn(this.contents)&&this.contents.add(t)}addIn(t,n){Rn(this.contents)&&this.contents.addIn(t,n)}createAlias(t,n){if(!t.anchor){let o=ds(this);t.anchor=!n||o.has(n)?fs(n||"a",o):n}return new Tt(t.anchor)}createNode(t,n,o){let r;if(typeof n=="function")t=n.call({"":t},"",t),r=n;else if(Array.isArray(n)){let b=k=>typeof k=="number"||k instanceof String||k instanceof Number,x=n.filter(b).map(String);x.length>0&&(n=n.concat(x)),r=n}else o===void 0&&n&&(o=n,n=void 0);let{aliasDuplicateObjects:i,anchorPrefix:s,flow:a,keepUndefined:l,onTagObj:c,tag:d}=o??{},{onAnchor:f,setAnchors:u,sourceObjects:p}=hl(this,s||"a"),g={aliasDuplicateObjects:i??!0,keepUndefined:l??!1,onAnchor:f,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:p},h=Ot(t,d,g);return a&&ge(h)&&(h.flow=!0),u(),h}createPair(t,n,o={}){let r=this.createNode(t,null,o),i=this.createNode(n,null,o);return new ke(r,i)}delete(t){return Rn(this.contents)?this.contents.delete(t):!1}deleteIn(t){return Tn(t)?this.contents==null?!1:(this.contents=null,!0):Rn(this.contents)?this.contents.deleteIn(t):!1}get(t,n){return ge(this.contents)?this.contents.get(t,n):void 0}getIn(t,n){return Tn(t)?!n&&de(this.contents)?this.contents.value:this.contents:ge(this.contents)?this.contents.getIn(t,n):void 0}has(t){return ge(this.contents)?this.contents.has(t):!1}hasIn(t){return Tn(t)?this.contents!==void 0:ge(this.contents)?this.contents.hasIn(t):!1}set(t,n){this.contents==null?this.contents=uo(this.schema,[t],n):Rn(this.contents)&&this.contents.set(t,n)}setIn(t,n){Tn(t)?this.contents=n:this.contents==null?this.contents=uo(this.schema,Array.from(t),n):Rn(this.contents)&&this.contents.setIn(t,n)}setSchema(t,n={}){typeof t=="number"&&(t=String(t));let o;switch(t){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new vt({version:"1.1"}),o={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=t:this.directives=new vt({version:t}),o={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,o=null;break;default:{let r=JSON.stringify(t);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(n.schema instanceof Object)this.schema=n.schema;else if(o)this.schema=new vo(Object.assign(o,n));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:t,jsonArg:n,mapAsMap:o,maxAliasCount:r,onAnchor:i,reviver:s}={}){let a={anchors:new Map,doc:this,keep:!t,mapAsMap:o===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},l=Me(this.contents,n??"",a);if(typeof i=="function")for(let{count:c,res:d}of a.anchors.values())i(d,c);return typeof s=="function"?Ft(s,{"":l},"",l):l}toJSON(t,n){return this.toJS({json:!0,jsonArg:t,mapAsMap:!1,onAnchor:n})}toString(t={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in t&&(!Number.isInteger(t.indent)||Number(t.indent)<=0)){let n=JSON.stringify(t.indent);throw new Error(`"indent" option must be a positive integer, not ${n}`)}return Ll(this,t)}};function Rn(e){if(ge(e))return!0;throw new Error("Expected a YAML collection as document contents")}var So=class extends Error{constructor(t,n,o,r){super(),this.name=t,this.code=o,this.message=r,this.pos=n}},ct=class extends So{constructor(t,n,o){super("YAMLParseError",t,n,o)}},ko=class extends So{constructor(t,n,o){super("YAMLWarning",t,n,o)}},Es=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(a=>t.linePos(a));let{line:o,col:r}=n.linePos[0];n.message+=` at line ${o}, column ${r}`;let i=r-1,s=e.substring(t.lineStarts[o-1],t.lineStarts[o]).replace(/[\n\r]+$/,"");if(i>=60&&s.length>80){let a=Math.min(i-39,s.length-79);s="\u2026"+s.substring(a),i-=a-1}if(s.length>80&&(s=s.substring(0,79)+"\u2026"),o>1&&/^ *$/.test(s.substring(0,i))){let a=e.substring(t.lineStarts[o-2],t.lineStarts[o-1]);a.length>80&&(a=a.substring(0,79)+`\u2026
`),s=a+s}if(/[^ ]/.test(s)){let a=1,l=n.linePos[1];l?.line===o&&l.col>r&&(a=Math.max(1,Math.min(l.col-r,80-i)));let c=" ".repeat(i)+"^".repeat(a);n.message+=`:

${s}
${c}
`}};function kt(e,{flow:t,indicator:n,next:o,offset:r,onError:i,parentIndent:s,startOnNewline:a}){let l=!1,c=a,d=a,f="",u="",p=!1,g=!1,h=null,b=null,x=null,k=null,m=null,v=null,_=null;for(let E of e)switch(g&&(E.type!=="space"&&E.type!=="newline"&&E.type!=="comma"&&i(E.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),g=!1),h&&(c&&E.type!=="comment"&&E.type!=="newline"&&i(h,"TAB_AS_INDENT","Tabs are not allowed as indentation"),h=null),E.type){case"space":!t&&(n!=="doc-start"||o?.type!=="flow-collection")&&E.source.includes("	")&&(h=E),d=!0;break;case"comment":{d||i(E,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let I=E.source.substring(1)||" ";f?f+=u+I:f=I,u="",c=!1;break}case"newline":c?f?f+=E.source:(!v||n!=="seq-item-ind")&&(l=!0):u+=E.source,c=!0,p=!0,(b||x)&&(k=E),d=!0;break;case"anchor":b&&i(E,"MULTIPLE_ANCHORS","A node can have at most one anchor"),E.source.endsWith(":")&&i(E.offset+E.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),b=E,_??(_=E.offset),c=!1,d=!1,g=!0;break;case"tag":{x&&i(E,"MULTIPLE_TAGS","A node can have at most one tag"),x=E,_??(_=E.offset),c=!1,d=!1,g=!0;break}case n:(b||x)&&i(E,"BAD_PROP_ORDER",`Anchors and tags must be after the ${E.source} indicator`),v&&i(E,"UNEXPECTED_TOKEN",`Unexpected ${E.source} in ${t??"collection"}`),v=E,c=n==="seq-item-ind"||n==="explicit-key-ind",d=!1;break;case"comma":if(t){m&&i(E,"UNEXPECTED_TOKEN",`Unexpected , in ${t}`),m=E,c=!1,d=!1;break}default:i(E,"UNEXPECTED_TOKEN",`Unexpected ${E.type} token`),c=!1,d=!1}let N=e[e.length-1],A=N?N.offset+N.source.length:r;return g&&o&&o.type!=="space"&&o.type!=="newline"&&o.type!=="comma"&&(o.type!=="scalar"||o.source!=="")&&i(o.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),h&&(c&&h.indent<=s||o?.type==="block-map"||o?.type==="block-seq")&&i(h,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:m,found:v,spaceBefore:l,comment:f,hasNewline:p,anchor:b,tag:x,newlineAfterProp:k,end:A,start:_??A}}function Ut(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type==="newline")return!0}return!1;case"flow-collection":for(let t of e.items){for(let n of t.start)if(n.type==="newline")return!0;if(t.sep){for(let n of t.sep)if(n.type==="newline")return!0}if(Ut(t.key)||Ut(t.value))return!0}return!1;default:return!0}}function No(e,t,n){if(t?.type==="flow-collection"){let o=t.end[0];o.indent===e&&(o.source==="]"||o.source==="}")&&Ut(t)&&n(o,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function Hr(e,t,n){let{uniqueKeys:o}=e.options;if(o===!1)return!1;let r=typeof o=="function"?o:(i,s)=>i===s||de(i)&&de(s)&&i.value===s.value;return t.some(i=>r(i.key,n))}var Rl="All mapping items must start at the same column";function Hl({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=i?.nodeClass??Ce,a=new s(n.schema);n.atRoot&&(n.atRoot=!1);let l=o.offset,c=null;for(let d of o.items){let{start:f,key:u,sep:p,value:g}=d,h=kt(f,{indicator:"explicit-key-ind",next:u??p?.[0],offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0}),b=!h.found;if(b){if(u&&(u.type==="block-seq"?r(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in u&&u.indent!==o.indent&&r(l,"BAD_INDENT",Rl)),!h.anchor&&!h.tag&&!p){c=h.end,h.comment&&(a.comment?a.comment+=`
`+h.comment:a.comment=h.comment);continue}(h.newlineAfterProp||Ut(u))&&r(u??f[f.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else h.found?.indent!==o.indent&&r(l,"BAD_INDENT",Rl);n.atKey=!0;let x=h.end,k=u?e(n,u,h,r):t(n,x,f,null,h,r);n.schema.compat&&No(o.indent,u,r),n.atKey=!1,Hr(n,a.items,k)&&r(x,"DUPLICATE_KEY","Map keys must be unique");let m=kt(p??[],{indicator:"map-value-ind",next:g,offset:k.range[2],onError:r,parentIndent:o.indent,startOnNewline:!u||u.type==="block-scalar"});if(l=m.end,m.found){b&&(g?.type==="block-map"&&!m.hasNewline&&r(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),n.options.strict&&h.start<m.found.offset-1024&&r(k.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));let v=g?e(n,g,m,r):t(n,l,p,null,m,r);n.schema.compat&&No(o.indent,g,r),l=v.range[2];let _=new ke(k,v);n.options.keepSourceTokens&&(_.srcToken=d),a.items.push(_)}else{b&&r(k.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),m.comment&&(k.comment?k.comment+=`
`+m.comment:k.comment=m.comment);let v=new ke(k);n.options.keepSourceTokens&&(v.srcToken=d),a.items.push(v)}}return c&&c<l&&r(c,"IMPOSSIBLE","Map comment with trailing content"),a.range=[o.offset,l,c??l],a}function zl({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=i?.nodeClass??Pe,a=new s(n.schema);n.atRoot&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let l=o.offset,c=null;for(let{start:d,value:f}of o.items){let u=kt(d,{indicator:"seq-item-ind",next:f,offset:l,onError:r,parentIndent:o.indent,startOnNewline:!0});if(!u.found)if(u.anchor||u.tag||f)f?.type==="block-seq"?r(u.end,"BAD_INDENT","All sequence items must start at the same column"):r(l,"MISSING_CHAR","Sequence item without - indicator");else{c=u.end,u.comment&&(a.comment=u.comment);continue}let p=f?e(n,f,u,r):t(n,u.end,d,null,u,r);n.schema.compat&&No(o.indent,f,r),l=p.range[2],a.items.push(p)}return a.range=[o.offset,l,c??l],a}function Nt(e,t,n,o){let r="";if(e){let i=!1,s="";for(let a of e){let{source:l,type:c}=a;switch(c){case"space":i=!0;break;case"comment":{n&&!i&&o(a,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");let d=l.substring(1)||" ";r?r+=s+d:r=d,s="";break}case"newline":r&&(s+=l),i=!0;break;default:o(a,"UNEXPECTED_TOKEN",`Unexpected ${c} at node end`)}t+=l.length}}return{comment:r,offset:t}}var Cs="Block collections are not allowed within flow collections",As=e=>e&&(e.type==="block-map"||e.type==="block-seq");function Bl({composeNode:e,composeEmptyNode:t},n,o,r,i){let s=o.start.source==="{",a=s?"flow map":"flow sequence",l=i?.nodeClass??(s?Ce:Pe),c=new l(n.schema);c.flow=!0;let d=n.atRoot;d&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let f=o.offset+o.start.source.length;for(let b=0;b<o.items.length;++b){let x=o.items[b],{start:k,key:m,sep:v,value:_}=x,N=kt(k,{flow:a,indicator:"explicit-key-ind",next:m??v?.[0],offset:f,onError:r,parentIndent:o.indent,startOnNewline:!1});if(!N.found){if(!N.anchor&&!N.tag&&!v&&!_){b===0&&N.comma?r(N.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`):b<o.items.length-1&&r(N.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${a}`),N.comment&&(c.comment?c.comment+=`
`+N.comment:c.comment=N.comment),f=N.end;continue}!s&&n.options.strict&&Ut(m)&&r(m,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(b===0)N.comma&&r(N.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`);else if(N.comma||r(N.start,"MISSING_CHAR",`Missing , between ${a} items`),N.comment){let A="";e:for(let E of k)switch(E.type){case"comma":case"space":break;case"comment":A=E.source.substring(1);break e;default:break e}if(A){let E=c.items[c.items.length-1];fe(E)&&(E=E.value??E.key),E.comment?E.comment+=`
`+A:E.comment=A,N.comment=N.comment.substring(A.length+1)}}if(!s&&!v&&!N.found){let A=_?e(n,_,N,r):t(n,N.end,v,null,N,r);c.items.push(A),f=A.range[2],As(_)&&r(A.range,"BLOCK_IN_FLOW",Cs)}else{n.atKey=!0;let A=N.end,E=m?e(n,m,N,r):t(n,A,k,null,N,r);As(m)&&r(E.range,"BLOCK_IN_FLOW",Cs),n.atKey=!1;let I=kt(v??[],{flow:a,indicator:"map-value-ind",next:_,offset:E.range[2],onError:r,parentIndent:o.indent,startOnNewline:!1});if(I.found){if(!s&&!N.found&&n.options.strict){if(v)for(let z of v){if(z===I.found)break;if(z.type==="newline"){r(z,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}N.start<I.found.offset-1024&&r(I.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else _&&("source"in _&&_.source?.[0]===":"?r(_,"MISSING_CHAR",`Missing space after : in ${a}`):r(I.start,"MISSING_CHAR",`Missing , or : between ${a} items`));let q=_?e(n,_,I,r):I.found?t(n,I.end,v,null,I,r):null;q?As(_)&&r(q.range,"BLOCK_IN_FLOW",Cs):I.comment&&(E.comment?E.comment+=`
`+I.comment:E.comment=I.comment);let R=new ke(E,q);if(n.options.keepSourceTokens&&(R.srcToken=x),s){let z=c;Hr(n,z.items,E)&&r(A,"DUPLICATE_KEY","Map keys must be unique"),z.items.push(R)}else{let z=new Ce(n.schema);z.flow=!0,z.items.push(R);let B=(q??E).range;z.range=[E.range[0],B[1],B[2]],c.items.push(z)}f=q?q.range[2]:I.end}}let u=s?"}":"]",[p,...g]=o.end,h=f;if(p?.source===u)h=p.offset+p.source.length;else{let b=a[0].toUpperCase()+a.substring(1),x=d?`${b} must end with a ${u}`:`${b} in block collection must be sufficiently indented and end with a ${u}`;r(f,d?"MISSING_CHAR":"BAD_INDENT",x),p&&p.source.length!==1&&g.unshift(p)}if(g.length>0){let b=Nt(g,h,n.options.strict,r);b.comment&&(c.comment?c.comment+=`
`+b.comment:c.comment=b.comment),c.range=[o.offset,h,b.offset]}else c.range=[o.offset,h,h];return c}function Ms(e,t,n,o,r,i){let s=n.type==="block-map"?Hl(e,t,n,o,i):n.type==="block-seq"?zl(e,t,n,o,i):Bl(e,t,n,o,i),a=s.constructor;return r==="!"||r===a.tagName?(s.tag=a.tagName,s):(r&&(s.tag=r),s)}function Vl(e,t,n,o,r){let i=o.tag,s=i?t.directives.tagName(i.source,u=>r(i,"TAG_RESOLVE_FAILED",u)):null;if(n.type==="block-seq"){let{anchor:u,newlineAfterProp:p}=o,g=u&&i?u.offset>i.offset?u:i:u??i;g&&(!p||p.offset<g.offset)&&r(g,"MISSING_CHAR","Missing newline after block sequence props")}let a=n.type==="block-map"?"map":n.type==="block-seq"?"seq":n.start.source==="{"?"map":"seq";if(!i||!s||s==="!"||s===Ce.tagName&&a==="map"||s===Pe.tagName&&a==="seq")return Ms(e,t,n,r,s);let l=t.schema.tags.find(u=>u.tag===s&&u.collection===a);if(!l){let u=t.schema.knownTags[s];if(u?.collection===a)t.schema.tags.push(Object.assign({},u,{default:!1})),l=u;else return u?r(i,"BAD_COLLECTION_TYPE",`${u.tag} used for ${a} collection, but expects ${u.collection??"scalar"}`,!0):r(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${s}`,!0),Ms(e,t,n,r,s)}let c=Ms(e,t,n,r,s,l),d=l.resolve?.(c,u=>r(i,"TAG_RESOLVE_FAILED",u),t.options)??c,f=pe(d)?d:new ee(d);return f.range=c.range,f.tag=s,l?.format&&(f.format=l.format),f}function Is(e,t,n){let o=t.offset,r=mp(t,e.options.strict,n);if(!r)return{value:"",type:null,comment:"",range:[o,o,o]};let i=r.mode===">"?ee.BLOCK_FOLDED:ee.BLOCK_LITERAL,s=t.source?gp(t.source):[],a=s.length;for(let h=s.length-1;h>=0;--h){let b=s[h][1];if(b===""||b==="\r")a=h;else break}if(a===0){let h=r.chomp==="+"&&s.length>0?`
`.repeat(Math.max(1,s.length-1)):"",b=o+r.length;return t.source&&(b+=t.source.length),{value:h,type:i,comment:r.comment,range:[o,b,b]}}let l=t.indent+r.indent,c=t.offset+r.length,d=0;for(let h=0;h<a;++h){let[b,x]=s[h];if(x===""||x==="\r")r.indent===0&&b.length>l&&(l=b.length);else{b.length<l&&n(c+b.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(l=b.length),d=h,l===0&&!e.atRoot&&n(c,"BAD_INDENT","Block scalar values in collections must be indented");break}c+=b.length+x.length+1}for(let h=s.length-1;h>=a;--h)s[h][0].length>l&&(a=h+1);let f="",u="",p=!1;for(let h=0;h<d;++h)f+=s[h][0].slice(l)+`
`;for(let h=d;h<a;++h){let[b,x]=s[h];c+=b.length+x.length+1;let k=x[x.length-1]==="\r";if(k&&(x=x.slice(0,-1)),x&&b.length<l){let v=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;n(c-x.length-(k?2:1),"BAD_INDENT",v),b=""}i===ee.BLOCK_LITERAL?(f+=u+b.slice(l)+x,u=`
`):b.length>l||x[0]==="	"?(u===" "?u=`
`:!p&&u===`
`&&(u=`

`),f+=u+b.slice(l)+x,u=`
`,p=!0):x===""?u===`
`?f+=`
`:u=`
`:(f+=u+x,u=" ",p=!1)}switch(r.chomp){case"-":break;case"+":for(let h=a;h<s.length;++h)f+=`
`+s[h][0].slice(l);f[f.length-1]!==`
`&&(f+=`
`);break;default:f+=`
`}let g=o+r.length+t.source.length;return{value:f,type:i,comment:r.comment,range:[o,g,g]}}function mp({offset:e,props:t},n,o){if(t[0].type!=="block-scalar-header")return o(t[0],"IMPOSSIBLE","Block scalar header not found"),null;let{source:r}=t[0],i=r[0],s=0,a="",l=-1;for(let u=1;u<r.length;++u){let p=r[u];if(!a&&(p==="-"||p==="+"))a=p;else{let g=Number(p);!s&&g?s=g:l===-1&&(l=e+u)}}l!==-1&&o(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let c=!1,d="",f=r.length;for(let u=1;u<t.length;++u){let p=t[u];switch(p.type){case"space":c=!0;case"newline":f+=p.source.length;break;case"comment":n&&!c&&o(p,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),f+=p.source.length,d=p.source.substring(1);break;case"error":o(p,"UNEXPECTED_TOKEN",p.message),f+=p.source.length;break;default:{let g=`Unexpected token in block scalar header: ${p.type}`;o(p,"UNEXPECTED_TOKEN",g);let h=p.source;h&&typeof h=="string"&&(f+=h.length)}}}return{mode:i,indent:s,chomp:a,comment:d,length:f}}function gp(e){let t=e.split(/\n( *)/),n=t[0],o=n.match(/^( *)/),i=[o?.[1]?[o[1],n.slice(o[1].length)]:["",n]];for(let s=1;s<t.length;s+=2)i.push([t[s],t[s+1]]);return i}function Ts(e,t,n){let{offset:o,type:r,source:i,end:s}=e,a,l,c=(u,p,g)=>n(o+u,p,g);switch(r){case"scalar":a=ee.PLAIN,l=yp(i,c);break;case"single-quoted-scalar":a=ee.QUOTE_SINGLE,l=bp(i,c);break;case"double-quoted-scalar":a=ee.QUOTE_DOUBLE,l=wp(i,c);break;default:return n(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[o,o+i.length,o+i.length]}}let d=o+i.length,f=Nt(s,d,t,n);return{value:l,type:a,comment:f.comment,range:[o,d,f.offset]}}function yp(e,t){let n="";switch(e[0]){case"	":n="a tab character";break;case",":n="flow indicator character ,";break;case"%":n="directive indicator character %";break;case"|":case">":{n=`block scalar indicator ${e[0]}`;break}case"@":case"`":{n=`reserved character ${e[0]}`;break}}return n&&t(0,"BAD_SCALAR_START",`Plain value cannot start with ${n}`),Fl(e)}function bp(e,t){return(e[e.length-1]!=="'"||e.length===1)&&t(e.length,"MISSING_CHAR","Missing closing 'quote"),Fl(e.slice(1,-1)).replace(/''/g,"'")}function Fl(e){let t=/(.*?)\r?\n/sy,n=t.exec(e);if(!n)return e;let o,r;try{o=new RegExp("(?<![ 	])[ 	]+$"),r=new RegExp("^[ 	]+|(?<![ 	])[ 	]+$","g")}catch{o=/[ \t]+$/,r=/^[ \t]+|[ \t]+$/g}let i=n[1].replace(o,""),s=" ",a=t.lastIndex;for(;n=t.exec(e);){let c=n[1].replace(r,"");c===""?s===`
`?i+=s:s=`
`:(i+=s+c,s=" "),a=t.lastIndex}let l=/[ \t]*(.*)/sy;return l.lastIndex=a,n=l.exec(e),i+s+(n?.[1]??"")}function wp(e,t){let n="";for(let o=1;o<e.length-1;++o){let r=e[o];if(!(r==="\r"&&e[o+1]===`
`))if(r===`
`){let{fold:i,offset:s}=xp(e,o);n+=i,o=s}else if(r==="\\"){let i=e[++o],s=vp[i];if(s)n+=s;else if(i===`
`)for(i=e[o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="\r"&&e[o+1]===`
`)for(i=e[++o+1];i===" "||i==="	";)i=e[++o+1];else if(i==="x"||i==="u"||i==="U"){let a=i==="x"?2:i==="u"?4:8;n+=Sp(e,o+1,a,t),o+=a}else{let a=e.substr(o-1,2);t(o-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),n+=a}}else if(r===" "||r==="	"){let i=o,s=e[o+1];for(;s===" "||s==="	";)s=e[++o+1];s!==`
`&&!(s==="\r"&&e[o+2]===`
`)&&(n+=o>i?e.slice(i,o+1):r)}else n+=r}return(e[e.length-1]!=='"'||e.length===1)&&t(e.length,"MISSING_CHAR",'Missing closing "quote'),n}function xp(e,t){let n="",o=e[t+1];for(;(o===" "||o==="	"||o===`
`||o==="\r")&&!(o==="\r"&&e[t+2]!==`
`);)o===`
`&&(n+=`
`),t+=1,o=e[t+1];return n||(n=" "),{fold:n,offset:t}}var vp={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"\x85",_:"\xA0",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function Sp(e,t,n,o){let r=e.substr(t,n),s=r.length===n&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;try{return String.fromCodePoint(s)}catch{let a=e.substr(t-2,n+2);return o(t-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),a}}function Os(e,t,n,o){let{value:r,type:i,comment:s,range:a}=t.type==="block-scalar"?Is(e,t,o):Ts(t,e.options.strict,o),l=n?e.directives.tagName(n.source,f=>o(n,"TAG_RESOLVE_FAILED",f)):null,c;e.options.stringKeys&&e.atKey?c=e.schema[We]:l?c=kp(e.schema,r,l,n,o):t.type==="scalar"?c=Np(e,r,t,o):c=e.schema[We];let d;try{let f=c.resolve(r,u=>o(n??t,"TAG_RESOLVE_FAILED",u),e.options);d=de(f)?f:new ee(f)}catch(f){let u=f instanceof Error?f.message:String(f);o(n??t,"TAG_RESOLVE_FAILED",u),d=new ee(r)}return d.range=a,d.source=r,i&&(d.type=i),l&&(d.tag=l),c.format&&(d.format=c.format),s&&(d.comment=s),d}function kp(e,t,n,o,r){if(n==="!")return e[We];let i=[];for(let a of e.tags)if(!a.collection&&a.tag===n)if(a.default&&a.test)i.push(a);else return a;for(let a of i)if(a.test?.test(t))return a;let s=e.knownTags[n];return s&&!s.collection?(e.tags.push(Object.assign({},s,{default:!1,test:void 0})),s):(r(o,"TAG_RESOLVE_FAILED",`Unresolved tag: ${n}`,n!=="tag:yaml.org,2002:str"),e[We])}function Np({atKey:e,directives:t,schema:n},o,r,i){let s=n.tags.find(a=>(a.default===!0||e&&a.default==="key")&&a.test?.test(o))||n[We];if(n.compat){let a=n.compat.find(l=>l.default&&l.test?.test(o))??n[We];if(s.tag!==a.tag){let l=t.tagString(s.tag),c=t.tagString(a.tag),d=`Value may be parsed as either ${l} or ${c}`;i(r,"TAG_RESOLVE_FAILED",d,!0)}}return s}function Kl(e,t,n){if(t){n??(n=t.length);for(let o=n-1;o>=0;--o){let r=t[o];switch(r.type){case"space":case"comment":case"newline":e-=r.source.length;continue}for(r=t[++o];r?.type==="space";)e+=r.source.length,r=t[++o];break}}return e}var _p={composeNode:Ds,composeEmptyNode:zr};function Ds(e,t,n,o){let r=e.atKey,{spaceBefore:i,comment:s,anchor:a,tag:l}=n,c,d=!0;switch(t.type){case"alias":c=Ep(e,t,o),(a||l)&&o(t,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":c=Os(e,t,l,o),a&&(c.anchor=a.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{c=Vl(_p,e,t,n,o),a&&(c.anchor=a.source.substring(1))}catch(f){let u=f instanceof Error?f.message:String(f);o(t,"RESOURCE_EXHAUSTION",u)}break;default:{let f=t.type==="error"?t.message:`Unsupported token (type: ${t.type})`;o(t,"UNEXPECTED_TOKEN",f),d=!1}}return c??(c=zr(e,t.offset,void 0,null,n,o)),a&&c.anchor===""&&o(a,"BAD_ALIAS","Anchor cannot be an empty string"),r&&e.options.stringKeys&&(!de(c)||typeof c.value!="string"||c.tag&&c.tag!=="tag:yaml.org,2002:str")&&o(l??t,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(c.spaceBefore=!0),s&&(t.type==="scalar"&&t.source===""?c.comment=s:c.commentBefore=s),e.options.keepSourceTokens&&d&&(c.srcToken=t),c}function zr(e,t,n,o,{spaceBefore:r,comment:i,anchor:s,tag:a,end:l},c){let d={type:"scalar",offset:Kl(t,n,o),indent:-1,source:""},f=Os(e,d,a,c);return s&&(f.anchor=s.source.substring(1),f.anchor===""&&c(s,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(f.spaceBefore=!0),i&&(f.comment=i,f.range[2]=l),f}function Ep({options:e},{offset:t,source:n,end:o},r){let i=new Tt(n.substring(1));i.source===""&&r(t,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&r(t+n.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);let s=t+n.length,a=Nt(o,s,e.strict,r);return i.range=[t,s,a.offset],a.comment&&(i.comment=a.comment),i}function ql(e,t,{offset:n,start:o,value:r,end:i},s){let a=Object.assign({_directives:t},e),l=new Wt(void 0,a),c={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},d=kt(o,{indicator:"doc-start",next:r??i?.[0],offset:n,onError:s,parentIndent:0,startOnNewline:!0});d.found&&(l.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!d.hasNewline&&s(d.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=r?Ds(c,r,d,s):zr(c,d.end,o,null,d,s);let f=l.contents.range[2],u=Nt(i,f,!1,s);return u.comment&&(l.comment=u.comment),l.range=[n,f,u.offset],l}function _o(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n=="string"?n.length:1)]}function Yl(e){let t="",n=!1,o=!1;for(let r=0;r<e.length;++r){let i=e[r];switch(i[0]){case"#":t+=(t===""?"":o?`

`:`
`)+(i.substring(1)||" "),n=!0,o=!1;break;case"%":e[r+1]?.[0]!=="#"&&(r+=1),n=!1;break;default:n||(o=!0),n=!1}}return{comment:t,afterEmptyLine:o}}var Eo=class{constructor(t={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(n,o,r,i)=>{let s=_o(n);i?this.warnings.push(new ko(s,o,r)):this.errors.push(new ct(s,o,r))},this.directives=new vt({version:t.version||"1.2"}),this.options=t}decorate(t,n){let{comment:o,afterEmptyLine:r}=Yl(this.prelude);if(o){let i=t.contents;if(n)t.comment=t.comment?`${t.comment}
${o}`:o;else if(r||t.directives.docStart||!i)t.commentBefore=o;else if(ge(i)&&!i.flow&&i.items.length>0){let s=i.items[0];fe(s)&&(s=s.key);let a=s.commentBefore;s.commentBefore=a?`${o}
${a}`:o}else{let s=i.commentBefore;i.commentBefore=s?`${o}
${s}`:o}}if(n){for(let i=0;i<this.errors.length;++i)t.errors.push(this.errors[i]);for(let i=0;i<this.warnings.length;++i)t.warnings.push(this.warnings[i])}else t.errors=this.errors,t.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:Yl(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(t,n=!1,o=-1){for(let r of t)yield*this.next(r);yield*this.end(n,o)}*next(t){switch(t.type){case"directive":this.directives.add(t.source,(n,o,r)=>{let i=_o(t);i[0]+=n,this.onError(i,"BAD_DIRECTIVE",o,r)}),this.prelude.push(t.source),this.atDirectives=!0;break;case"document":{let n=ql(this.options,this.directives,t,this.onError);this.atDirectives&&!n.directives.docStart&&this.onError(t,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(n,!1),this.doc&&(yield this.doc),this.doc=n,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(t.source);break;case"error":{let n=t.source?`${t.message}: ${JSON.stringify(t.source)}`:t.message,o=new ct(_o(t),"UNEXPECTED_TOKEN",n);this.atDirectives||!this.doc?this.errors.push(o):this.doc.errors.push(o);break}case"doc-end":{if(!this.doc){let o="Unexpected doc-end without preceding document";this.errors.push(new ct(_o(t),"UNEXPECTED_TOKEN",o));break}this.doc.directives.docEnd=!0;let n=Nt(t.end,t.offset+t.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),n.comment){let o=this.doc.comment;this.doc.comment=o?`${o}
${n.comment}`:n.comment}this.doc.range[2]=n.offset;break}default:this.errors.push(new ct(_o(t),"UNEXPECTED_TOKEN",`Unsupported token ${t.type}`))}}*end(t=!1,n=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(t){let o=Object.assign({_directives:this.directives},this.options),r=new Wt(void 0,o);this.atDirectives&&this.onError(n,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,n,n],this.decorate(r,!1),yield r}}};var Ps=Symbol("break visit"),Cp=Symbol("skip children"),Wl=Symbol("remove item");function an(e,t){"type"in e&&e.type==="document"&&(e={start:e.start,value:e.value}),Ul(Object.freeze([]),e,t)}an.BREAK=Ps;an.SKIP=Cp;an.REMOVE=Wl;an.itemAtPath=(e,t)=>{let n=e;for(let[o,r]of t){let i=n?.[o];if(i&&"items"in i)n=i.items[r];else return}return n};an.parentCollection=(e,t)=>{let n=an.itemAtPath(e,t.slice(0,-1)),o=t[t.length-1][0],r=n?.[o];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function Ul(e,t,n){let o=n(t,e);if(typeof o=="symbol")return o;for(let r of["key","value"]){let i=t[r];if(i&&"items"in i){for(let s=0;s<i.items.length;++s){let a=Ul(Object.freeze(e.concat([[r,s]])),i.items[s],n);if(typeof a=="number")s=a-1;else{if(a===Ps)return Ps;a===Wl&&(i.items.splice(s,1),s-=1)}}typeof o=="function"&&r==="key"&&(o=o(t,e))}}return typeof o=="function"?o(t,e):o}var $s="\uFEFF",Ls="",Rs="",Br="";function jl(e){switch(e){case $s:return"byte-order-mark";case Ls:return"doc-mode";case Rs:return"flow-error-end";case Br:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function ut(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}var Xl=new Set("0123456789ABCDEFabcdef"),Mp=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),Vr=new Set(",[]{}"),Ip=new Set(` ,[]{}
\r	`),Hs=e=>!e||Ip.has(e),Co=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(t,n=!1){if(t){if(typeof t!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+t:t,this.lineEndPos=null}this.atEnd=!n;let o=this.next??"stream";for(;o&&(n||this.hasChars(1));)o=yield*this.parseNext(o)}atLineEnd(){let t=this.pos,n=this.buffer[t];for(;n===" "||n==="	";)n=this.buffer[++t];return!n||n==="#"||n===`
`?!0:n==="\r"?this.buffer[t+1]===`
`:!1}charAt(t){return this.buffer[this.pos+t]}continueScalar(t){let n=this.buffer[t];if(this.indentNext>0){let o=0;for(;n===" ";)n=this.buffer[++o+t];if(n==="\r"){let r=this.buffer[o+t+1];if(r===`
`||!r&&!this.atEnd)return t+o+1}return n===`
`||o>=this.indentNext||!n&&!this.atEnd?t+o:-1}if(n==="-"||n==="."){let o=this.buffer.substr(t,3);if((o==="---"||o==="...")&&ut(this.buffer[t+3]))return-1}return t}getLine(){let t=this.lineEndPos;return(typeof t!="number"||t!==-1&&t<this.pos)&&(t=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=t),t===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[t-1]==="\r"&&(t-=1),this.buffer.substring(this.pos,t))}hasChars(t){return this.pos+t<=this.buffer.length}setNext(t){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=t,null}peek(t){return this.buffer.substr(this.pos,t)}*parseNext(t){switch(t){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let t=this.getLine();if(t===null)return this.setNext("stream");if(t[0]===$s&&(yield*this.pushCount(1),t=t.substring(1)),t[0]==="%"){let n=t.length,o=t.indexOf("#");for(;o!==-1;){let i=t[o-1];if(i===" "||i==="	"){n=o-1;break}else o=t.indexOf("#",o+1)}for(;;){let i=t[n-1];if(i===" "||i==="	")n-=1;else break}let r=(yield*this.pushCount(n))+(yield*this.pushSpaces(!0));return yield*this.pushCount(t.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){let n=yield*this.pushSpaces(!0);return yield*this.pushCount(t.length-n),yield*this.pushNewline(),"stream"}return yield Ls,yield*this.parseLineStart()}*parseLineStart(){let t=this.charAt(0);if(!t&&!this.atEnd)return this.setNext("line-start");if(t==="-"||t==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");let n=this.peek(3);if((n==="---"||n==="...")&&ut(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,n==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!ut(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[t,n]=this.peek(2);if(!n&&!this.atEnd)return this.setNext("block-start");if((t==="-"||t==="?"||t===":")&&ut(n)){let o=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=o,"block-start"}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);let t=this.getLine();if(t===null)return this.setNext("doc");let n=yield*this.pushIndicators();switch(t[n]){case"#":yield*this.pushCount(t.length-n);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(Hs),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return n+=yield*this.parseBlockScalarHeader(),n+=yield*this.pushSpaces(!0),yield*this.pushCount(t.length-n),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let t,n,o=-1;do t=yield*this.pushNewline(),t>0?(n=yield*this.pushSpaces(!1),this.indentValue=o=n):n=0,n+=yield*this.pushSpaces(!0);while(t+n>0);let r=this.getLine();if(r===null)return this.setNext("flow");if((o!==-1&&o<this.indentNext&&r[0]!=="#"||o===0&&(r.startsWith("---")||r.startsWith("..."))&&ut(r[3]))&&!(o===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield Rs,yield*this.parseLineStart();let i=0;for(;r[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(Hs),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{let s=this.charAt(1);if(this.flowKey||ut(s)||s===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let t=this.charAt(0),n=this.buffer.indexOf(t,this.pos+1);if(t==="'")for(;n!==-1&&this.buffer[n+1]==="'";)n=this.buffer.indexOf("'",n+2);else for(;n!==-1;){let i=0;for(;this.buffer[n-1-i]==="\\";)i+=1;if(i%2===0)break;n=this.buffer.indexOf('"',n+1)}let o=this.buffer.substring(0,n),r=o.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let i=this.continueScalar(r+1);if(i===-1)break;r=o.indexOf(`
`,i)}r!==-1&&(n=r-(o[r-1]==="\r"?2:1))}if(n===-1){if(!this.atEnd)return this.setNext("quoted-scalar");n=this.buffer.length}return yield*this.pushToIndex(n+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let t=this.pos;for(;;){let n=this.buffer[++t];if(n==="+")this.blockScalarKeep=!0;else if(n>"0"&&n<="9")this.blockScalarIndent=Number(n)-1;else if(n!=="-")break}return yield*this.pushUntil(n=>ut(n)||n==="#")}*parseBlockScalar(){let t=this.pos-1,n=0,o;e:for(let i=this.pos;o=this.buffer[i];++i)switch(o){case" ":n+=1;break;case`
`:t=i,n=0;break;case"\r":{let s=this.buffer[i+1];if(!s&&!this.atEnd)return this.setNext("block-scalar");if(s===`
`)break}default:break e}if(!o&&!this.atEnd)return this.setNext("block-scalar");if(n>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=n:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let i=this.continueScalar(t+1);if(i===-1)break;t=this.buffer.indexOf(`
`,i)}while(t!==-1);if(t===-1){if(!this.atEnd)return this.setNext("block-scalar");t=this.buffer.length}}let r=t+1;for(o=this.buffer[r];o===" ";)o=this.buffer[++r];if(o==="	"){for(;o==="	"||o===" "||o==="\r"||o===`
`;)o=this.buffer[++r];t=r-1}else if(!this.blockScalarKeep)do{let i=t-1,s=this.buffer[i];s==="\r"&&(s=this.buffer[--i]);let a=i;for(;s===" ";)s=this.buffer[--i];if(s===`
`&&i>=this.pos&&i+1+n>a)t=i;else break}while(!0);return yield Br,yield*this.pushToIndex(t+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let t=this.flowLevel>0,n=this.pos-1,o=this.pos-1,r;for(;r=this.buffer[++o];)if(r===":"){let i=this.buffer[o+1];if(ut(i)||t&&Vr.has(i))break;n=o}else if(ut(r)){let i=this.buffer[o+1];if(r==="\r"&&(i===`
`?(o+=1,r=`
`,i=this.buffer[o+1]):n=o),i==="#"||t&&Vr.has(i))break;if(r===`
`){let s=this.continueScalar(o+1);if(s===-1)break;o=Math.max(o,s-2)}}else{if(t&&Vr.has(r))break;n=o}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield Br,yield*this.pushToIndex(n+1,!0),t?"flow":"doc")}*pushCount(t){return t>0?(yield this.buffer.substr(this.pos,t),this.pos+=t,t):0}*pushToIndex(t,n){let o=this.buffer.slice(this.pos,t);return o?(yield o,this.pos+=o.length,o.length):(n&&(yield""),0)}*pushIndicators(){let t=0;e:for(;;){switch(this.charAt(0)){case"!":t+=yield*this.pushTag(),t+=yield*this.pushSpaces(!0);continue e;case"&":t+=yield*this.pushUntil(Hs),t+=yield*this.pushSpaces(!0);continue e;case"-":case"?":case":":{let n=this.flowLevel>0,o=this.charAt(1);if(ut(o)||n&&Vr.has(o)){n?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,t+=yield*this.pushCount(1),t+=yield*this.pushSpaces(!0);continue e}}}break e}return t}*pushTag(){if(this.charAt(1)==="<"){let t=this.pos+2,n=this.buffer[t];for(;!ut(n)&&n!==">";)n=this.buffer[++t];return yield*this.pushToIndex(n===">"?t+1:t,!1)}else{let t=this.pos+1,n=this.buffer[t];for(;n;)if(Mp.has(n))n=this.buffer[++t];else if(n==="%"&&Xl.has(this.buffer[t+1])&&Xl.has(this.buffer[t+2]))n=this.buffer[t+=3];else break;return yield*this.pushToIndex(t,!1)}}*pushNewline(){let t=this.buffer[this.pos];return t===`
`?yield*this.pushCount(1):t==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(t){let n=this.pos-1,o;do o=this.buffer[++n];while(o===" "||t&&o==="	");let r=n-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=n),r}*pushUntil(t){let n=this.pos,o=this.buffer[n];for(;!t(o);)o=this.buffer[++n];return yield*this.pushToIndex(n,!1)}};var Ao=class{constructor(){this.lineStarts=[],this.addNewLine=t=>this.lineStarts.push(t),this.linePos=t=>{let n=0,o=this.lineStarts.length;for(;n<o;){let i=n+o>>1;this.lineStarts[i]<t?n=i+1:o=i}if(this.lineStarts[n]===t)return{line:n+1,col:1};if(n===0)return{line:0,col:t};let r=this.lineStarts[n-1];return{line:n,col:t-r+1}}}};function jt(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function Gl(e){for(let t=0;t<e.length;++t)switch(e[t].type){case"space":case"comment":case"newline":break;default:return t}return-1}function Jl(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function Fr(e){switch(e.type){case"document":return e.start;case"block-map":{let t=e.items[e.items.length-1];return t.sep??t.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function Hn(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++t]?.type==="space";);return e.splice(t,e.length)}function Kr(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function Zl(e){if(e.start.type==="flow-seq-start")for(let t of e.items)t.sep&&!t.value&&!jt(t.start,"explicit-key-ind")&&!jt(t.sep,"map-value-ind")&&(t.key&&(t.value=t.key),delete t.key,Jl(t.value)?t.value.end?Kr(t.value.end,t.sep):t.value.end=t.sep:Kr(t.start,t.sep),delete t.sep)}var Mo=class{constructor(t){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new Co,this.onNewLine=t}*parse(t,n=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let o of this.lexer.lex(t,n))yield*this.next(o);n||(yield*this.end())}*next(t){if(this.source=t,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=t.length;return}let n=jl(t);if(n)if(n==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=n,yield*this.step(),n){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+t.length);break;case"space":this.atNewLine&&t[0]===" "&&(this.indent+=t.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=t.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=t.length}else{let o=`Not a YAML token: ${t}`;yield*this.pop({type:"error",offset:this.offset,message:o,source:t}),this.offset+=t.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let t=this.peek(1);if(this.type==="doc-end"&&t?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!t)return yield*this.stream();switch(t.type){case"document":return yield*this.document(t);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(t);case"block-scalar":return yield*this.blockScalar(t);case"block-map":return yield*this.blockMap(t);case"block-seq":return yield*this.blockSequence(t);case"flow-collection":return yield*this.flowCollection(t);case"doc-end":return yield*this.documentEnd(t)}yield*this.pop()}peek(t){return this.stack[this.stack.length-t]}*pop(t){let n=t??this.stack.pop();if(!n)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield n;else{let o=this.peek(1);switch(n.type==="block-scalar"?n.indent="indent"in o?o.indent:0:n.type==="flow-collection"&&o.type==="document"&&(n.indent=0),n.type==="flow-collection"&&Zl(n),o.type){case"document":o.value=n;break;case"block-scalar":o.props.push(n);break;case"block-map":{let r=o.items[o.items.length-1];if(r.value){o.items.push({start:[],key:n,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=n;else{Object.assign(r,{key:n,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{let r=o.items[o.items.length-1];r.value?o.items.push({start:[],value:n}):r.value=n;break}case"flow-collection":{let r=o.items[o.items.length-1];!r||r.value?o.items.push({start:[],key:n,sep:[]}):r.sep?r.value=n:Object.assign(r,{key:n,sep:[]});return}default:yield*this.pop(),yield*this.pop(n)}if((o.type==="document"||o.type==="block-map"||o.type==="block-seq")&&(n.type==="block-map"||n.type==="block-seq")){let r=n.items[n.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&Gl(r.start)===-1&&(n.indent===0||r.start.every(i=>i.type!=="comment"||i.indent<n.indent))&&(o.type==="document"?o.end=r.start:o.items.push({start:r.start}),n.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{let t={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&t.start.push(this.sourceToken),this.stack.push(t);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(t){if(t.value)return yield*this.lineEnd(t);switch(this.type){case"doc-start":{Gl(t.start)!==-1?(yield*this.pop(),yield*this.step()):t.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":t.start.push(this.sourceToken);return}let n=this.startBlockValue(t);n?this.stack.push(n):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(t){if(this.type==="map-value-ind"){let n=Fr(this.peek(2)),o=Hn(n),r;t.end?(r=t.end,r.push(this.sourceToken),delete t.end):r=[this.sourceToken];let i={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:o,key:t,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(t)}*blockScalar(t){switch(this.type){case"space":case"comment":case"newline":t.props.push(this.sourceToken);return;case"scalar":if(t.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else if(n.sep)n.sep.push(this.sourceToken);else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){Kr(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return}if(this.indent>=t.indent){let o=!this.onKeyLine&&this.indent===t.indent,r=o&&(n.sep||n.explicitKey)&&this.type!=="seq-item-ind",i=[];if(r&&n.sep&&!n.value){let s=[];for(let a=0;a<n.sep.length;++a){let l=n.sep[a];switch(l.type){case"newline":s.push(a);break;case"space":break;case"comment":l.indent>t.indent&&(s.length=0);break;default:s.length=0}}s.length>=2&&(i=n.sep.splice(s[1]))}switch(this.type){case"anchor":case"tag":r||n.value?(i.push(this.sourceToken),t.items.push({start:i}),this.onKeyLine=!0):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"explicit-key-ind":!n.sep&&!n.explicitKey?(n.start.push(this.sourceToken),n.explicitKey=!0):r||n.value?(i.push(this.sourceToken),t.items.push({start:i,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(n.explicitKey)if(n.sep)if(n.value)t.items.push({start:[],key:null,sep:[this.sourceToken]});else if(jt(n.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(Jl(n.key)&&!jt(n.sep,"newline")){let s=Hn(n.start),a=n.key,l=n.sep;l.push(this.sourceToken),delete n.key,delete n.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:a,sep:l}]})}else i.length>0?n.sep=n.sep.concat(i,this.sourceToken):n.sep.push(this.sourceToken);else if(jt(n.start,"newline"))Object.assign(n,{key:null,sep:[this.sourceToken]});else{let s=Hn(n.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]})}else n.sep?n.value||r?t.items.push({start:i,key:null,sep:[this.sourceToken]}):jt(n.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let s=this.flowScalar(this.type);r||n.value?(t.items.push({start:i,key:s,sep:[]}),this.onKeyLine=!0):n.sep?this.stack.push(s):(Object.assign(n,{key:s,sep:[]}),this.onKeyLine=!0);return}default:{let s=this.startBlockValue(t);if(s){if(s.type==="block-seq"){if(!n.explicitKey&&n.sep&&!jt(n.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else o&&t.items.push({start:i});this.stack.push(s);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(t){let n=t.items[t.items.length-1];switch(this.type){case"newline":if(n.value){let o="end"in n.value?n.value.end:void 0;(Array.isArray(o)?o[o.length-1]:void 0)?.type==="comment"?o?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(n.start,t.indent)){let r=t.items[t.items.length-2]?.value?.end;if(Array.isArray(r)){Kr(r,n.start),r.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return;case"anchor":case"tag":if(n.value||this.indent<=t.indent)break;n.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==t.indent)break;n.value||jt(n.start,"seq-item-ind")?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return}if(this.indent>t.indent){let o=this.startBlockValue(t);if(o){this.stack.push(o);return}}yield*this.pop(),yield*this.step()}*flowCollection(t){let n=t.items[t.items.length-1];if(this.type==="flow-error-end"){let o;do yield*this.pop(),o=this.peek(1);while(o?.type==="flow-collection")}else if(t.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!n||n.sep?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return;case"map-value-ind":!n||n.value?t.items.push({start:[],key:null,sep:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!n||n.value?t.items.push({start:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{let r=this.flowScalar(this.type);!n||n.value?t.items.push({start:[],key:r,sep:[]}):n.sep?this.stack.push(r):Object.assign(n,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":t.end.push(this.sourceToken);return}let o=this.startBlockValue(t);o?this.stack.push(o):(yield*this.pop(),yield*this.step())}else{let o=this.peek(2);if(o.type==="block-map"&&(this.type==="map-value-ind"&&o.indent===t.indent||this.type==="newline"&&!o.items[o.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&o.type!=="flow-collection"){let r=Fr(o),i=Hn(r);Zl(t);let s=t.end.splice(1,t.end.length);s.push(this.sourceToken);let a={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:i,key:t,sep:s}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(t)}}flowScalar(t){if(this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}return{type:t,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(t){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;let n=Fr(t),o=Hn(n);return o.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;let n=Fr(t),o=Hn(n);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(t,n){return this.type!=="comment"||this.indent<=n?!1:t.every(o=>o.type==="newline"||o.type==="space")}*documentEnd(t){this.type!=="doc-mode"&&(t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(t){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function Tp(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new Ao||null,prettyErrors:t}}function Ql(e,t={}){let{lineCounter:n,prettyErrors:o}=Tp(t),r=new Mo(n?.addNewLine),i=new Eo(t),s=null;for(let a of i.compose(r.parse(e),!0,e.length))if(!s)s=a;else if(s.options.logLevel!=="silent"){s.errors.push(new ct(a.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return o&&n&&(s.errors.forEach(Es(e,n)),s.warnings.forEach(Es(e,n))),s}function zs(e,t,n){let o;typeof t=="function"?o=t:n===void 0&&t&&typeof t=="object"&&(n=t);let r=Ql(e,n);if(!r)return null;if(r.warnings.forEach(i=>xr(r.options.logLevel,i)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:o},n))}var $=require("react/jsx-runtime"),D=require("react");function Ne(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,o;n<e.length;n++)(o=Ne(e[n]))!==""&&(t+=(t&&" ")+o);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var Dp={value:()=>{}};function ln(){for(var e=0,t=arguments.length,n={},o;e<t;++e){if(!(o=arguments[e]+"")||o in n||/[\s.]/.test(o))throw new Error("illegal type: "+o);n[o]=[]}return new qr(n)}function qr(e){this._=e}function Pp(e,t){return e.trim().split(/^|\s+/).map(function(n){var o="",r=n.indexOf(".");if(r>=0&&(o=n.slice(r+1),n=n.slice(0,r)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:o}})}qr.prototype=ln.prototype={constructor:qr,on:function(e,t){var n=this._,o=Pp(e+"",n),r,i=-1,s=o.length;if(arguments.length<2){for(;++i<s;)if((r=(e=o[i]).type)&&(r=$p(n[r],e.name)))return r;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<s;)if(r=(e=o[i]).type)n[r]=ec(n[r],e.name,t);else if(t==null)for(r in n)n[r]=ec(n[r],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new qr(e)},call:function(e,t){if((r=arguments.length-2)>0)for(var n=new Array(r),o=0,r,i;o<r;++o)n[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(t,n)}};function $p(e,t){for(var n=0,o=e.length,r;n<o;++n)if((r=e[n]).name===t)return r.value}function ec(e,t,n){for(var o=0,r=e.length;o<r;++o)if(e[o].name===t){e[o]=Dp,e=e.slice(0,o).concat(e.slice(o+1));break}return n!=null&&e.push({name:t,value:n}),e}var Bs="http://www.w3.org/1999/xhtml",tc={svg:"http://www.w3.org/2000/svg",xhtml:Bs,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function Io(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),tc.hasOwnProperty(t)?{space:tc[t],local:e}:e}function Lp(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===Bs&&t.documentElement.namespaceURI===Bs?t.createElement(e):t.createElementNS(n,e)}}function Rp(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function nc(e){var t=Io(e);return(t.local?Rp:Lp)(t)}function Hp(){}function Wr(e){return e==null?Hp:function(){return this.querySelector(e)}}function zp(e){typeof e!="function"&&(e=Wr(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=new Array(s),l,c,d=0;d<s;++d)(l=i[d])&&(c=e.call(l,l.__data__,d,i))&&("__data__"in l&&(c.__data__=l.__data__),a[d]=c);return new Ue(o,this._parents)}function Bp(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Vp(){return[]}function Fs(e){return e==null?Vp:function(){return this.querySelectorAll(e)}}function Fp(e){return function(){return Bp(e.apply(this,arguments))}}function Kp(e){typeof e=="function"?e=Fp(e):e=Fs(e);for(var t=this._groups,n=t.length,o=[],r=[],i=0;i<n;++i)for(var s=t[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&(o.push(e.call(l,l.__data__,c,s)),r.push(l));return new Ue(o,r)}function Ks(e){return function(){return this.matches(e)}}function oc(e){return function(t){return t.matches(e)}}var qp=Array.prototype.find;function Yp(e){return function(){return qp.call(this.children,e)}}function Wp(){return this.firstElementChild}function Up(e){return this.select(e==null?Wp:Yp(typeof e=="function"?e:oc(e)))}var jp=Array.prototype.filter;function Xp(){return Array.from(this.children)}function Gp(e){return function(){return jp.call(this.children,e)}}function Zp(e){return this.selectAll(e==null?Xp:Gp(typeof e=="function"?e:oc(e)))}function Jp(e){typeof e!="function"&&(e=Ks(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new Ue(o,this._parents)}function rc(e){return new Array(e.length)}function Qp(){return new Ue(this._enter||this._groups.map(rc),this._parents)}function Yr(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}Yr.prototype={constructor:Yr,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function eh(e){return function(){return e}}function th(e,t,n,o,r,i){for(var s=0,a,l=t.length,c=i.length;s<c;++s)(a=t[s])?(a.__data__=i[s],o[s]=a):n[s]=new Yr(e,i[s]);for(;s<l;++s)(a=t[s])&&(r[s]=a)}function nh(e,t,n,o,r,i,s){var a,l,c=new Map,d=t.length,f=i.length,u=new Array(d),p;for(a=0;a<d;++a)(l=t[a])&&(u[a]=p=s.call(l,l.__data__,a,t)+"",c.has(p)?r[a]=l:c.set(p,l));for(a=0;a<f;++a)p=s.call(e,i[a],a,i)+"",(l=c.get(p))?(o[a]=l,l.__data__=i[a],c.delete(p)):n[a]=new Yr(e,i[a]);for(a=0;a<d;++a)(l=t[a])&&c.get(u[a])===l&&(r[a]=l)}function oh(e){return e.__data__}function rh(e,t){if(!arguments.length)return Array.from(this,oh);var n=t?nh:th,o=this._parents,r=this._groups;typeof e!="function"&&(e=eh(e));for(var i=r.length,s=new Array(i),a=new Array(i),l=new Array(i),c=0;c<i;++c){var d=o[c],f=r[c],u=f.length,p=ih(e.call(d,d&&d.__data__,c,o)),g=p.length,h=a[c]=new Array(g),b=s[c]=new Array(g),x=l[c]=new Array(u);n(d,f,h,b,x,p,t);for(var k=0,m=0,v,_;k<g;++k)if(v=h[k]){for(k>=m&&(m=k+1);!(_=b[m])&&++m<g;);v._next=_||null}}return s=new Ue(s,o),s._enter=a,s._exit=l,s}function ih(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function sh(){return new Ue(this._exit||this._groups.map(rc),this._parents)}function ah(e,t,n){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),t!=null&&(r=t(r),r&&(r=r.selection())),n==null?i.remove():n(i),o&&r?o.merge(r).order():r}function lh(e){for(var t=e.selection?e.selection():e,n=this._groups,o=t._groups,r=n.length,i=o.length,s=Math.min(r,i),a=new Array(r),l=0;l<s;++l)for(var c=n[l],d=o[l],f=c.length,u=a[l]=new Array(f),p,g=0;g<f;++g)(p=c[g]||d[g])&&(u[g]=p);for(;l<r;++l)a[l]=n[l];return new Ue(a,this._parents)}function ch(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var o=e[t],r=o.length-1,i=o[r],s;--r>=0;)(s=o[r])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function uh(e){e||(e=dh);function t(f,u){return f&&u?e(f.__data__,u.__data__):!f-!u}for(var n=this._groups,o=n.length,r=new Array(o),i=0;i<o;++i){for(var s=n[i],a=s.length,l=r[i]=new Array(a),c,d=0;d<a;++d)(c=s[d])&&(l[d]=c);l.sort(t)}return new Ue(r,this._parents).order()}function dh(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function fh(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function ph(){return Array.from(this)}function hh(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length;r<i;++r){var s=o[r];if(s)return s}return null}function mh(){let e=0;for(let t of this)++e;return e}function gh(){return!this.node()}function yh(e){for(var t=this._groups,n=0,o=t.length;n<o;++n)for(var r=t[n],i=0,s=r.length,a;i<s;++i)(a=r[i])&&e.call(a,a.__data__,i,r);return this}function bh(e){return function(){this.removeAttribute(e)}}function wh(e){return function(){this.removeAttributeNS(e.space,e.local)}}function xh(e,t){return function(){this.setAttribute(e,t)}}function vh(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function Sh(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function kh(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function Nh(e,t){var n=Io(e);if(arguments.length<2){var o=this.node();return n.local?o.getAttributeNS(n.space,n.local):o.getAttribute(n)}return this.each((t==null?n.local?wh:bh:typeof t=="function"?n.local?kh:Sh:n.local?vh:xh)(n,t))}function ic(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function _h(e){return function(){this.style.removeProperty(e)}}function Eh(e,t,n){return function(){this.style.setProperty(e,t,n)}}function Ch(e,t,n){return function(){var o=t.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,n)}}function Ah(e,t,n){return arguments.length>1?this.each((t==null?_h:typeof t=="function"?Ch:Eh)(e,t,n??"")):cn(this.node(),e)}function cn(e,t){return e.style.getPropertyValue(t)||ic(e).getComputedStyle(e,null).getPropertyValue(t)}function Mh(e){return function(){delete this[e]}}function Ih(e,t){return function(){this[e]=t}}function Th(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function Oh(e,t){return arguments.length>1?this.each((t==null?Mh:typeof t=="function"?Th:Ih)(e,t)):this.node()[e]}function sc(e){return e.trim().split(/^|\s+/)}function qs(e){return e.classList||new ac(e)}function ac(e){this._node=e,this._names=sc(e.getAttribute("class")||"")}ac.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function lc(e,t){for(var n=qs(e),o=-1,r=t.length;++o<r;)n.add(t[o])}function cc(e,t){for(var n=qs(e),o=-1,r=t.length;++o<r;)n.remove(t[o])}function Dh(e){return function(){lc(this,e)}}function Ph(e){return function(){cc(this,e)}}function $h(e,t){return function(){(t.apply(this,arguments)?lc:cc)(this,e)}}function Lh(e,t){var n=sc(e+"");if(arguments.length<2){for(var o=qs(this.node()),r=-1,i=n.length;++r<i;)if(!o.contains(n[r]))return!1;return!0}return this.each((typeof t=="function"?$h:t?Dh:Ph)(n,t))}function Rh(){this.textContent=""}function Hh(e){return function(){this.textContent=e}}function zh(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function Bh(e){return arguments.length?this.each(e==null?Rh:(typeof e=="function"?zh:Hh)(e)):this.node().textContent}function Vh(){this.innerHTML=""}function Fh(e){return function(){this.innerHTML=e}}function Kh(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function qh(e){return arguments.length?this.each(e==null?Vh:(typeof e=="function"?Kh:Fh)(e)):this.node().innerHTML}function Yh(){this.nextSibling&&this.parentNode.appendChild(this)}function Wh(){return this.each(Yh)}function Uh(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function jh(){return this.each(Uh)}function Xh(e){var t=typeof e=="function"?e:nc(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Gh(){return null}function Zh(e,t){var n=typeof e=="function"?e:nc(e),o=t==null?Gh:typeof t=="function"?t:Wr(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),o.apply(this,arguments)||null)})}function Jh(){var e=this.parentNode;e&&e.removeChild(this)}function Qh(){return this.each(Jh)}function em(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function tm(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function nm(e){return this.select(e?tm:em)}function om(e){return arguments.length?this.property("__data__",e):this.node().__data__}function rm(e){return function(t){e.call(this,t,this.__data__)}}function im(e){return e.trim().split(/^|\s+/).map(function(t){var n="",o=t.indexOf(".");return o>=0&&(n=t.slice(o+1),t=t.slice(0,o)),{type:t,name:n}})}function sm(e){return function(){var t=this.__on;if(t){for(var n=0,o=-1,r=t.length,i;n<r;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++o]=i;++o?t.length=o:delete this.__on}}}function am(e,t,n){return function(){var o=this.__on,r,i=rm(t);if(o){for(var s=0,a=o.length;s<a;++s)if((r=o[s]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=n),r.value=t;return}}this.addEventListener(e.type,i,n),r={type:e.type,name:e.name,value:t,listener:i,options:n},o?o.push(r):this.__on=[r]}}function lm(e,t,n){var o=im(e+""),r,i=o.length,s;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,c=a.length,d;l<c;++l)for(r=0,d=a[l];r<i;++r)if((s=o[r]).type===d.type&&s.name===d.name)return d.value}return}for(a=t?am:sm,r=0;r<i;++r)this.each(a(o[r],t,n));return this}function uc(e,t,n){var o=ic(e),r=o.CustomEvent;typeof r=="function"?r=new r(t,n):(r=o.document.createEvent("Event"),n?(r.initEvent(t,n.bubbles,n.cancelable),r.detail=n.detail):r.initEvent(t,!1,!1)),e.dispatchEvent(r)}function cm(e,t){return function(){return uc(this,e,t)}}function um(e,t){return function(){return uc(this,e,t.apply(this,arguments))}}function dm(e,t){return this.each((typeof t=="function"?um:cm)(e,t))}function*fm(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length,s;r<i;++r)(s=o[r])&&(yield s)}var dc=[null];function Ue(e,t){this._groups=e,this._parents=t}function un(){return new Ue([[document.documentElement]],dc)}function pm(){return this}Ue.prototype=un.prototype={constructor:Ue,select:zp,selectAll:Kp,selectChild:Up,selectChildren:Zp,filter:Jp,data:rh,enter:Qp,exit:sh,join:ah,merge:lh,selection:pm,order:ch,sort:uh,call:fh,nodes:ph,node:hh,size:mh,empty:gh,each:yh,attr:Nh,style:Ah,property:Oh,classed:Lh,text:Bh,html:qh,raise:Wh,lower:jh,append:Xh,insert:Zh,remove:Qh,clone:nm,datum:om,on:lm,dispatch:dm,[Symbol.iterator]:fm};function Le(e){return typeof e=="string"?new Ue([[document.querySelector(e)]],[document.documentElement]):new Ue([[e]],dc)}var hm=0;function mm(){return new Vs}function Vs(){this._="@"+(++hm).toString(36)}Vs.prototype=mm.prototype={constructor:Vs,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function gm(e){let t;for(;t=e.sourceEvent;)e=t;return e}function Ve(e,t){if(e=gm(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var o=n.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(t.getScreenCTM().inverse()),[o.x,o.y]}if(t.getBoundingClientRect){var r=t.getBoundingClientRect();return[e.clientX-r.left-t.clientLeft,e.clientY-r.top-t.clientTop]}}return[e.pageX,e.pageY]}var ym={passive:!1},To={capture:!0,passive:!1};function Ys(e){e.stopImmediatePropagation()}function zn(e){e.preventDefault(),e.stopImmediatePropagation()}function Us(e){var t=e.document.documentElement,n=Le(e).on("dragstart.drag",zn,To);"onselectstart"in t?n.on("selectstart.drag",zn,To):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function js(e,t){var n=e.document.documentElement,o=Le(e).on("dragstart.drag",null);t&&(o.on("click.drag",zn,To),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in n?o.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var Ur=e=>()=>e;function Ws(e,{sourceEvent:t,subject:n,target:o,identifier:r,active:i,x:s,y:a,dx:l,dy:c,dispatch:d}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:d}})}Ws.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function bm(e){return!e.ctrlKey&&!e.button}function wm(){return this.parentNode}function xm(e,t){return t??{x:e.x,y:e.y}}function vm(){return navigator.maxTouchPoints||"ontouchstart"in this}function Xs(){var e=bm,t=wm,n=xm,o=vm,r={},i=ln("start","drag","end"),s=0,a,l,c,d,f=0;function u(v){v.on("mousedown.drag",p).filter(o).on("touchstart.drag",b).on("touchmove.drag",x,ym).on("touchend.drag touchcancel.drag",k).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function p(v,_){if(!(d||!e.call(this,v,_))){var N=m(this,t.call(this,v,_),v,_,"mouse");N&&(Le(v.view).on("mousemove.drag",g,To).on("mouseup.drag",h,To),Us(v.view),Ys(v),c=!1,a=v.clientX,l=v.clientY,N("start",v))}}function g(v){if(zn(v),!c){var _=v.clientX-a,N=v.clientY-l;c=_*_+N*N>f}r.mouse("drag",v)}function h(v){Le(v.view).on("mousemove.drag mouseup.drag",null),js(v.view,c),zn(v),r.mouse("end",v)}function b(v,_){if(e.call(this,v,_)){var N=v.changedTouches,A=t.call(this,v,_),E=N.length,I,q;for(I=0;I<E;++I)(q=m(this,A,v,_,N[I].identifier,N[I]))&&(Ys(v),q("start",v,N[I]))}}function x(v){var _=v.changedTouches,N=_.length,A,E;for(A=0;A<N;++A)(E=r[_[A].identifier])&&(zn(v),E("drag",v,_[A]))}function k(v){var _=v.changedTouches,N=_.length,A,E;for(d&&clearTimeout(d),d=setTimeout(function(){d=null},500),A=0;A<N;++A)(E=r[_[A].identifier])&&(Ys(v),E("end",v,_[A]))}function m(v,_,N,A,E,I){var q=i.copy(),R=Ve(I||N,_),z,B,S;if((S=n.call(v,new Ws("beforestart",{sourceEvent:N,target:u,identifier:E,active:s,x:R[0],y:R[1],dx:0,dy:0,dispatch:q}),A))!=null)return z=S.x-R[0]||0,B=S.y-R[1]||0,function M(C,T,L){var P=R,V;switch(C){case"start":r[E]=M,V=s++;break;case"end":delete r[E],--s;case"drag":R=Ve(L||T,_),V=s;break}q.call(C,v,new Ws(C,{sourceEvent:T,subject:S,target:u,identifier:E,active:V,x:R[0]+z,y:R[1]+B,dx:R[0]-P[0],dy:R[1]-P[1],dispatch:q}),A)}}return u.filter=function(v){return arguments.length?(e=typeof v=="function"?v:Ur(!!v),u):e},u.container=function(v){return arguments.length?(t=typeof v=="function"?v:Ur(v),u):t},u.subject=function(v){return arguments.length?(n=typeof v=="function"?v:Ur(v),u):n},u.touchable=function(v){return arguments.length?(o=typeof v=="function"?v:Ur(!!v),u):o},u.on=function(){var v=i.on.apply(i,arguments);return v===i?u:v},u.clickDistance=function(v){return arguments.length?(f=(v=+v)*v,u):Math.sqrt(f)},u}function Kn(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function Po(e,t){var n=Object.create(e.prototype);for(var o in t)n[o]=t[o];return n}function Xt(){}var hn=.7,Fn=1/hn,Bn="\\s*([+-]?\\d+)\\s*",Oo="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",_t="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Sm=/^#([0-9a-f]{3,8})$/,km=new RegExp(`^rgb\\(${Bn},${Bn},${Bn}\\)$`),Nm=new RegExp(`^rgb\\(${_t},${_t},${_t}\\)$`),_m=new RegExp(`^rgba\\(${Bn},${Bn},${Bn},${Oo}\\)$`),Em=new RegExp(`^rgba\\(${_t},${_t},${_t},${Oo}\\)$`),Cm=new RegExp(`^hsl\\(${Oo},${_t},${_t}\\)$`),Am=new RegExp(`^hsla\\(${Oo},${_t},${_t},${Oo}\\)$`),fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Kn(Xt,$t,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:pc,formatHex:pc,formatHex8:Mm,formatHsl:Im,formatRgb:hc,toString:hc});function pc(){return this.rgb().formatHex()}function Mm(){return this.rgb().formatHex8()}function Im(){return kc(this).formatHsl()}function hc(){return this.rgb().formatRgb()}function $t(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=Sm.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?mc(t):n===3?new Oe(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?jr(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?jr(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=km.exec(e))?new Oe(t[1],t[2],t[3],1):(t=Nm.exec(e))?new Oe(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=_m.exec(e))?jr(t[1],t[2],t[3],t[4]):(t=Em.exec(e))?jr(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=Cm.exec(e))?bc(t[1],t[2]/100,t[3]/100,1):(t=Am.exec(e))?bc(t[1],t[2]/100,t[3]/100,t[4]):fc.hasOwnProperty(e)?mc(fc[e]):e==="transparent"?new Oe(NaN,NaN,NaN,0):null}function mc(e){return new Oe(e>>16&255,e>>8&255,e&255,1)}function jr(e,t,n,o){return o<=0&&(e=t=n=NaN),new Oe(e,t,n,o)}function ta(e){return e instanceof Xt||(e=$t(e)),e?(e=e.rgb(),new Oe(e.r,e.g,e.b,e.opacity)):new Oe}function $o(e,t,n,o){return arguments.length===1?ta(e):new Oe(e,t,n,o??1)}function Oe(e,t,n,o){this.r=+e,this.g=+t,this.b=+n,this.opacity=+o}Kn(Oe,$o,Po(Xt,{brighter(e){return e=e==null?Fn:Math.pow(Fn,e),new Oe(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?hn:Math.pow(hn,e),new Oe(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new Oe(fn(this.r),fn(this.g),fn(this.b),Gr(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:gc,formatHex:gc,formatHex8:Tm,formatRgb:yc,toString:yc}));function gc(){return`#${dn(this.r)}${dn(this.g)}${dn(this.b)}`}function Tm(){return`#${dn(this.r)}${dn(this.g)}${dn(this.b)}${dn((isNaN(this.opacity)?1:this.opacity)*255)}`}function yc(){let e=Gr(this.opacity);return`${e===1?"rgb(":"rgba("}${fn(this.r)}, ${fn(this.g)}, ${fn(this.b)}${e===1?")":`, ${e})`}`}function Gr(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function fn(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function dn(e){return e=fn(e),(e<16?"0":"")+e.toString(16)}function bc(e,t,n,o){return o<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new dt(e,t,n,o)}function kc(e){if(e instanceof dt)return new dt(e.h,e.s,e.l,e.opacity);if(e instanceof Xt||(e=$t(e)),!e)return new dt;if(e instanceof dt)return e;e=e.rgb();var t=e.r/255,n=e.g/255,o=e.b/255,r=Math.min(t,n,o),i=Math.max(t,n,o),s=NaN,a=i-r,l=(i+r)/2;return a?(t===i?s=(n-o)/a+(n<o)*6:n===i?s=(o-t)/a+2:s=(t-n)/a+4,a/=l<.5?i+r:2-i-r,s*=60):a=l>0&&l<1?0:s,new dt(s,a,l,e.opacity)}function Jr(e,t,n,o){return arguments.length===1?kc(e):new dt(e,t,n,o??1)}function dt(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}Kn(dt,Jr,Po(Xt,{brighter(e){return e=e==null?Fn:Math.pow(Fn,e),new dt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?hn:Math.pow(hn,e),new dt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,o=n+(n<.5?n:1-n)*t,r=2*n-o;return new Oe(Gs(e>=240?e-240:e+120,r,o),Gs(e,r,o),Gs(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new dt(wc(this.h),Xr(this.s),Xr(this.l),Gr(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Gr(this.opacity);return`${e===1?"hsl(":"hsla("}${wc(this.h)}, ${Xr(this.s)*100}%, ${Xr(this.l)*100}%${e===1?")":`, ${e})`}`}}));function wc(e){return e=(e||0)%360,e<0?e+360:e}function Xr(e){return Math.max(0,Math.min(1,e||0))}function Gs(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var Nc=Math.PI/180,_c=180/Math.PI,Zr=18,Ec=.96422,Cc=1,Ac=.82521,Mc=4/29,Vn=6/29,Ic=3*Vn*Vn,Om=Vn*Vn*Vn;function Tc(e){if(e instanceof Et)return new Et(e.l,e.a,e.b,e.opacity);if(e instanceof Pt)return Dc(e);e instanceof Oe||(e=ta(e));var t=ea(e.r),n=ea(e.g),o=ea(e.b),r=Zs((.2225045*t+.7168786*n+.0606169*o)/Cc),i,s;return t===n&&n===o?i=s=r:(i=Zs((.4360747*t+.3850649*n+.1430804*o)/Ec),s=Zs((.0139322*t+.0971045*n+.7141733*o)/Ac)),new Et(116*r-16,500*(i-r),200*(r-s),e.opacity)}function Oc(e,t,n,o){return arguments.length===1?Tc(e):new Et(e,t,n,o??1)}function Et(e,t,n,o){this.l=+e,this.a=+t,this.b=+n,this.opacity=+o}Kn(Et,Oc,Po(Xt,{brighter(e){return new Et(this.l+Zr*(e??1),this.a,this.b,this.opacity)},darker(e){return new Et(this.l-Zr*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=Ec*Js(t),e=Cc*Js(e),n=Ac*Js(n),new Oe(Qs(3.1338561*t-1.6168667*e-.4906146*n),Qs(-.9787684*t+1.9161415*e+.033454*n),Qs(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function Zs(e){return e>Om?Math.pow(e,1/3):e/Ic+Mc}function Js(e){return e>Vn?e*e*e:Ic*(e-Mc)}function Qs(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function ea(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Dm(e){if(e instanceof Pt)return new Pt(e.h,e.c,e.l,e.opacity);if(e instanceof Et||(e=Tc(e)),e.a===0&&e.b===0)return new Pt(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*_c;return new Pt(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function Qr(e,t,n,o){return arguments.length===1?Dm(e):new Pt(e,t,n,o??1)}function Pt(e,t,n,o){this.h=+e,this.c=+t,this.l=+n,this.opacity=+o}function Dc(e){if(isNaN(e.h))return new Et(e.l,0,0,e.opacity);var t=e.h*Nc;return new Et(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}Kn(Pt,Qr,Po(Xt,{brighter(e){return new Pt(this.h,this.c,this.l+Zr*(e??1),this.opacity)},darker(e){return new Pt(this.h,this.c,this.l-Zr*(e??1),this.opacity)},rgb(){return Dc(this).rgb()}}));var Pc=-.14861,na=1.78277,oa=-.29227,ei=-.90649,Do=1.97294,xc=Do*ei,vc=Do*na,Sc=na*oa-ei*Pc;function Pm(e){if(e instanceof pn)return new pn(e.h,e.s,e.l,e.opacity);e instanceof Oe||(e=ta(e));var t=e.r/255,n=e.g/255,o=e.b/255,r=(Sc*o+xc*t-vc*n)/(Sc+xc-vc),i=o-r,s=(Do*(n-r)-oa*i)/ei,a=Math.sqrt(s*s+i*i)/(Do*r*(1-r)),l=a?Math.atan2(s,i)*_c-120:NaN;return new pn(l<0?l+360:l,a,r,e.opacity)}function ti(e,t,n,o){return arguments.length===1?Pm(e):new pn(e,t,n,o??1)}function pn(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}Kn(pn,ti,Po(Xt,{brighter(e){return e=e==null?Fn:Math.pow(Fn,e),new pn(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?hn:Math.pow(hn,e),new pn(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Nc,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),o=Math.cos(e),r=Math.sin(e);return new Oe(255*(t+n*(Pc*o+na*r)),255*(t+n*(oa*o+ei*r)),255*(t+n*(Do*o)),this.opacity)}}));function Rc(e,t,n,o,r){var i=e*e,s=i*e;return((1-3*e+3*i-s)*t+(4-6*i+3*s)*n+(1+3*e+3*i-3*s)*o+s*r)/6}function $m(e){var t=e.length-1;return function(n){var o=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),r=e[o],i=e[o+1],s=o>0?e[o-1]:2*r-i,a=o<t-1?e[o+2]:2*i-r;return Rc((n-o/t)*t,s,r,i,a)}}function Lm(e){var t=e.length;return function(n){var o=Math.floor(((n%=1)<0?++n:n)*t),r=e[(o+t-1)%t],i=e[o%t],s=e[(o+1)%t],a=e[(o+2)%t];return Rc((n-o/t)*t,r,i,s,a)}}var oi=e=>()=>e;function Hc(e,t){return function(n){return e+n*t}}function Rm(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(o){return Math.pow(e+o*t,n)}}function aa(e,t){var n=t-e;return n?Hc(e,n>180||n<-180?n-360*Math.round(n/360):n):oi(isNaN(e)?t:e)}function Hm(e){return(e=+e)==1?Fe:function(t,n){return n-t?Rm(t,n,e):oi(isNaN(t)?n:t)}}function Fe(e,t){var n=t-e;return n?Hc(e,n):oi(isNaN(e)?t:e)}var Lo=(function e(t){var n=Hm(t);function o(r,i){var s=n((r=$o(r)).r,(i=$o(i)).r),a=n(r.g,i.g),l=n(r.b,i.b),c=Fe(r.opacity,i.opacity);return function(d){return r.r=s(d),r.g=a(d),r.b=l(d),r.opacity=c(d),r+""}}return o.gamma=e,o})(1);function zc(e){return function(t){var n=t.length,o=new Array(n),r=new Array(n),i=new Array(n),s,a;for(s=0;s<n;++s)a=$o(t[s]),o[s]=a.r||0,r[s]=a.g||0,i[s]=a.b||0;return o=e(o),r=e(r),i=e(i),a.opacity=1,function(l){return a.r=o(l),a.g=r(l),a.b=i(l),a+""}}}var TN=zc($m),ON=zc(Lm);function zm(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,o=t.slice(),r;return function(i){for(r=0;r<n;++r)o[r]=e[r]*(1-i)+t[r]*i;return o}}function Bm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Vm(e,t){var n=t?t.length:0,o=e?Math.min(n,e.length):0,r=new Array(o),i=new Array(n),s;for(s=0;s<o;++s)r[s]=qn(e[s],t[s]);for(;s<n;++s)i[s]=t[s];return function(a){for(s=0;s<o;++s)i[s]=r[s](a);return i}}function Fm(e,t){var n=new Date;return e=+e,t=+t,function(o){return n.setTime(e*(1-o)+t*o),n}}function ft(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function Km(e,t){var n={},o={},r;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(r in t)r in e?n[r]=qn(e[r],t[r]):o[r]=t[r];return function(i){for(r in n)o[r]=n[r](i);return o}}var ia=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,ra=new RegExp(ia.source,"g");function qm(e){return function(){return e}}function Ym(e){return function(t){return e(t)+""}}function la(e,t){var n=ia.lastIndex=ra.lastIndex=0,o,r,i,s=-1,a=[],l=[];for(e=e+"",t=t+"";(o=ia.exec(e))&&(r=ra.exec(t));)(i=r.index)>n&&(i=t.slice(n,i),a[s]?a[s]+=i:a[++s]=i),(o=o[0])===(r=r[0])?a[s]?a[s]+=r:a[++s]=r:(a[++s]=null,l.push({i:s,x:ft(o,r)})),n=ra.lastIndex;return n<t.length&&(i=t.slice(n),a[s]?a[s]+=i:a[++s]=i),a.length<2?l[0]?Ym(l[0].x):qm(t):(t=l.length,function(c){for(var d=0,f;d<t;++d)a[(f=l[d]).i]=f.x(c);return a.join("")})}function qn(e,t){var n=typeof t,o;return t==null||n==="boolean"?oi(t):(n==="number"?ft:n==="string"?(o=$t(t))?(t=o,Lo):la:t instanceof $t?Lo:t instanceof Date?Fm:Bm(t)?zm:Array.isArray(t)?Vm:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?Km:ft)(e,t)}var $c=180/Math.PI,sa={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Bc(e,t,n,o,r,i){var s,a,l;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(l=e*n+t*o)&&(n-=e*l,o-=t*l),(a=Math.sqrt(n*n+o*o))&&(n/=a,o/=a,l/=a),e*o<t*n&&(e=-e,t=-t,l=-l,s=-s),{translateX:r,translateY:i,rotate:Math.atan2(t,e)*$c,skewX:Math.atan(l)*$c,scaleX:s,scaleY:a}}var ni;function Wm(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?sa:Bc(t.a,t.b,t.c,t.d,t.e,t.f)}function Um(e){return e==null||(ni||(ni=document.createElementNS("http://www.w3.org/2000/svg","g")),ni.setAttribute("transform",e),!(e=ni.transform.baseVal.consolidate()))?sa:(e=e.matrix,Bc(e.a,e.b,e.c,e.d,e.e,e.f))}function Vc(e,t,n,o){function r(c){return c.length?c.pop()+" ":""}function i(c,d,f,u,p,g){if(c!==f||d!==u){var h=p.push("translate(",null,t,null,n);g.push({i:h-4,x:ft(c,f)},{i:h-2,x:ft(d,u)})}else(f||u)&&p.push("translate("+f+t+u+n)}function s(c,d,f,u){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),u.push({i:f.push(r(f)+"rotate(",null,o)-2,x:ft(c,d)})):d&&f.push(r(f)+"rotate("+d+o)}function a(c,d,f,u){c!==d?u.push({i:f.push(r(f)+"skewX(",null,o)-2,x:ft(c,d)}):d&&f.push(r(f)+"skewX("+d+o)}function l(c,d,f,u,p,g){if(c!==f||d!==u){var h=p.push(r(p)+"scale(",null,",",null,")");g.push({i:h-4,x:ft(c,f)},{i:h-2,x:ft(d,u)})}else(f!==1||u!==1)&&p.push(r(p)+"scale("+f+","+u+")")}return function(c,d){var f=[],u=[];return c=e(c),d=e(d),i(c.translateX,c.translateY,d.translateX,d.translateY,f,u),s(c.rotate,d.rotate,f,u),a(c.skewX,d.skewX,f,u),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,f,u),c=d=null,function(p){for(var g=-1,h=u.length,b;++g<h;)f[(b=u[g]).i]=b.x(p);return f.join("")}}}var Fc=Vc(Wm,"px, ","px)","deg)"),Kc=Vc(Um,", ",")",")"),jm=1e-12;function Lc(e){return((e=Math.exp(e))+1/e)/2}function Xm(e){return((e=Math.exp(e))-1/e)/2}function Gm(e){return((e=Math.exp(2*e))-1)/(e+1)}var Yn=(function e(t,n,o){function r(i,s){var a=i[0],l=i[1],c=i[2],d=s[0],f=s[1],u=s[2],p=d-a,g=f-l,h=p*p+g*g,b,x;if(h<jm)x=Math.log(u/c)/t,b=function(A){return[a+A*p,l+A*g,c*Math.exp(t*A*x)]};else{var k=Math.sqrt(h),m=(u*u-c*c+o*h)/(2*c*n*k),v=(u*u-c*c-o*h)/(2*u*n*k),_=Math.log(Math.sqrt(m*m+1)-m),N=Math.log(Math.sqrt(v*v+1)-v);x=(N-_)/t,b=function(A){var E=A*x,I=Lc(_),q=c/(n*k)*(I*Gm(t*E+_)-Xm(_));return[a+q*p,l+q*g,c*I/Lc(t*E+_)]}}return b.duration=Math.abs(x)*1e3*t/Math.SQRT2,b}return r.rho=function(i){var s=Math.max(.001,+i),a=s*s,l=a*a;return e(s,a,l)},r})(Math.SQRT2,2,4);function qc(e){return function(t,n){var o=e((t=Jr(t)).h,(n=Jr(n)).h),r=Fe(t.s,n.s),i=Fe(t.l,n.l),s=Fe(t.opacity,n.opacity);return function(a){return t.h=o(a),t.s=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var DN=qc(aa),PN=qc(Fe);function Yc(e){return function(t,n){var o=e((t=Qr(t)).h,(n=Qr(n)).h),r=Fe(t.c,n.c),i=Fe(t.l,n.l),s=Fe(t.opacity,n.opacity);return function(a){return t.h=o(a),t.c=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var $N=Yc(aa),LN=Yc(Fe);function Wc(e){return(function t(n){n=+n;function o(r,i){var s=e((r=ti(r)).h,(i=ti(i)).h),a=Fe(r.s,i.s),l=Fe(r.l,i.l),c=Fe(r.opacity,i.opacity);return function(d){return r.h=s(d),r.s=a(d),r.l=l(Math.pow(d,n)),r.opacity=c(d),r+""}}return o.gamma=t,o})(1)}var RN=Wc(aa),HN=Wc(Fe);var Wn=0,Ho=0,Ro=0,jc=1e3,ri,zo,ii=0,mn=0,ai=0,Bo=typeof performance=="object"&&performance.now?performance:Date,Xc=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function li(){return mn||(Xc(Zm),mn=Bo.now()+ai)}function Zm(){mn=0}function si(){this._call=this._time=this._next=null}si.prototype=ua.prototype={constructor:si,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?li():+n)+(t==null?0:+t),!this._next&&zo!==this&&(zo?zo._next=this:ri=this,zo=this),this._call=e,this._time=n,ca()},stop:function(){this._call&&(this._call=null,this._time=1/0,ca())}};function ua(e,t,n){var o=new si;return o.restart(e,t,n),o}function Jm(){li(),++Wn;for(var e=ri,t;e;)(t=mn-e._time)>=0&&e._call.call(void 0,t),e=e._next;--Wn}function Uc(){mn=(ii=Bo.now())+ai,Wn=Ho=0;try{Jm()}finally{Wn=0,eg(),mn=0}}function Qm(){var e=Bo.now(),t=e-ii;t>jc&&(ai-=t,ii=e)}function eg(){for(var e,t=ri,n,o=1/0;t;)t._call?(o>t._time&&(o=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:ri=n);zo=e,ca(o)}function ca(e){if(!Wn){Ho&&(Ho=clearTimeout(Ho));var t=e-mn;t>24?(e<1/0&&(Ho=setTimeout(Uc,Math.ceil(e-Bo.now()-ai)+1)),Ro&&(Ro=clearInterval(Ro))):(Ro||(ii=Bo.now(),Ro=setInterval(Qm,jc)),Wn=1,Xc(Uc))}}function da(e,t,n){var o=new si;return t=t==null?0:+t,o.restart(r=>{o.stop(),e(r+t)},t,n),o}function Zc(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var fa=3,VN=(function e(t){t=+t;function n(o){return Math.pow(o,t)}return n.exponent=e,n})(fa),FN=(function e(t){t=+t;function n(o){return 1-Math.pow(1-o,t)}return n.exponent=e,n})(fa),KN=(function e(t){t=+t;function n(o){return((o*=2)<=1?Math.pow(o,t):2-Math.pow(2-o,t))/2}return n.exponent=e,n})(fa),tg=Math.PI,qN=tg/2;function ci(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Gc=4/11,YN=6/11,WN=8/11,UN=3/4,jN=9/11,XN=10/11,GN=15/16,ZN=21/22,JN=63/64,QN=1/Gc/Gc;var pa=1.70158,e_=(function e(t){t=+t;function n(o){return(o=+o)*o*(t*(o-1)+o)}return n.overshoot=e,n})(pa),t_=(function e(t){t=+t;function n(o){return--o*o*((o+1)*t+o)+1}return n.overshoot=e,n})(pa),n_=(function e(t){t=+t;function n(o){return((o*=2)<1?o*o*((t+1)*o-t):(o-=2)*o*((t+1)*o+t)+2)/2}return n.overshoot=e,n})(pa),Un=2*Math.PI,ha=1,ma=.3,o_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=Un);function r(i){return t*ci(- --i)*Math.sin((o-i)/n)}return r.amplitude=function(i){return e(i,n*Un)},r.period=function(i){return e(t,i)},r})(ha,ma),r_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=Un);function r(i){return 1-t*ci(i=+i)*Math.sin((i+o)/n)}return r.amplitude=function(i){return e(i,n*Un)},r.period=function(i){return e(t,i)},r})(ha,ma),i_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=Un);function r(i){return((i=i*2-1)<0?t*ci(-i)*Math.sin((o-i)/n):2-t*ci(i)*Math.sin((o+i)/n))/2}return r.amplitude=function(i){return e(i,n*Un)},r.period=function(i){return e(t,i)},r})(ha,ma);var ng=ln("start","end","cancel","interrupt"),og=[],eu=0,Jc=1,ga=2,ui=3,Qc=4,ya=5,di=6;function fi(e,t,n,o,r,i){var s=e.__transition;if(!s)e.__transition={};else if(n in s)return;rg(e,n,{name:t,index:o,group:r,on:ng,tween:og,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:eu})}function ba(e,t){var n=pt(e,t);if(n.state>eu)throw new Error("too late; already scheduled");return n}function Ct(e,t){var n=pt(e,t);if(n.state>ui)throw new Error("too late; already running");return n}function pt(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function rg(e,t,n){var o=e.__transition,r;o[t]=n,n.timer=ua(i,0,n.time);function i(c){n.state=Jc,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var d,f,u,p;if(n.state!==Jc)return l();for(d in o)if(p=o[d],p.name===n.name){if(p.state===ui)return da(s);p.state===Qc?(p.state=di,p.timer.stop(),p.on.call("interrupt",e,e.__data__,p.index,p.group),delete o[d]):+d<t&&(p.state=di,p.timer.stop(),p.on.call("cancel",e,e.__data__,p.index,p.group),delete o[d])}if(da(function(){n.state===ui&&(n.state=Qc,n.timer.restart(a,n.delay,n.time),a(c))}),n.state=ga,n.on.call("start",e,e.__data__,n.index,n.group),n.state===ga){for(n.state=ui,r=new Array(u=n.tween.length),d=0,f=-1;d<u;++d)(p=n.tween[d].value.call(e,e.__data__,n.index,n.group))&&(r[++f]=p);r.length=f+1}}function a(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=ya,1),f=-1,u=r.length;++f<u;)r[f].call(e,d);n.state===ya&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=di,n.timer.stop(),delete o[t];for(var c in o)return;delete e.__transition}}function Vo(e,t){var n=e.__transition,o,r,i=!0,s;if(n){t=t==null?null:t+"";for(s in n){if((o=n[s]).name!==t){i=!1;continue}r=o.state>ga&&o.state<ya,o.state=di,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete n[s]}i&&delete e.__transition}}function ig(e){return this.each(function(){Vo(this,e)})}function sg(e,t){var n,o;return function(){var r=Ct(this,e),i=r.tween;if(i!==n){o=n=i;for(var s=0,a=o.length;s<a;++s)if(o[s].name===t){o=o.slice(),o.splice(s,1);break}}r.tween=o}}function ag(e,t,n){var o,r;if(typeof n!="function")throw new Error;return function(){var i=Ct(this,e),s=i.tween;if(s!==o){r=(o=s).slice();for(var a={name:t,value:n},l=0,c=r.length;l<c;++l)if(r[l].name===t){r[l]=a;break}l===c&&r.push(a)}i.tween=r}}function lg(e,t){var n=this._id;if(e+="",arguments.length<2){for(var o=pt(this.node(),n).tween,r=0,i=o.length,s;r<i;++r)if((s=o[r]).name===e)return s.value;return null}return this.each((t==null?sg:ag)(n,e,t))}function wa(e,t,n){var o=e._id;return e.each(function(){var r=Ct(this,o);(r.value||(r.value={}))[t]=n.apply(this,arguments)}),function(r){return pt(r,o).value[t]}}function tu(e,t){var n;return(typeof t=="number"?ft:t instanceof $t?Lo:(n=$t(t))?(t=n,Lo):la)(e,t)}function cg(e){return function(){this.removeAttribute(e)}}function ug(e){return function(){this.removeAttributeNS(e.space,e.local)}}function dg(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttribute(e);return s===r?null:s===o?i:i=t(o=s,n)}}function fg(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===r?null:s===o?i:i=t(o=s,n)}}function pg(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttribute(e):(s=this.getAttribute(e),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function hg(e,t,n){var o,r,i;return function(){var s,a=n(this),l;return a==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),l=a+"",s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a)))}}function mg(e,t){var n=Io(e),o=n==="transform"?Kc:tu;return this.attrTween(e,typeof t=="function"?(n.local?hg:pg)(n,o,wa(this,"attr."+e,t)):t==null?(n.local?ug:cg)(n):(n.local?fg:dg)(n,o,t))}function gg(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function yg(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function bg(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&yg(e,i)),n}return r._value=t,r}function wg(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&gg(e,i)),n}return r._value=t,r}function xg(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var o=Io(e);return this.tween(n,(o.local?bg:wg)(o,t))}function vg(e,t){return function(){ba(this,e).delay=+t.apply(this,arguments)}}function Sg(e,t){return t=+t,function(){ba(this,e).delay=t}}function kg(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?vg:Sg)(t,e)):pt(this.node(),t).delay}function Ng(e,t){return function(){Ct(this,e).duration=+t.apply(this,arguments)}}function _g(e,t){return t=+t,function(){Ct(this,e).duration=t}}function Eg(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Ng:_g)(t,e)):pt(this.node(),t).duration}function Cg(e,t){if(typeof t!="function")throw new Error;return function(){Ct(this,e).ease=t}}function Ag(e){var t=this._id;return arguments.length?this.each(Cg(t,e)):pt(this.node(),t).ease}function Mg(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Ct(this,e).ease=n}}function Ig(e){if(typeof e!="function")throw new Error;return this.each(Mg(this._id,e))}function Tg(e){typeof e!="function"&&(e=Ks(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&a.push(l);return new Rt(o,this._parents,this._name,this._id)}function Og(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,o=t.length,r=n.length,i=Math.min(o,r),s=new Array(o),a=0;a<i;++a)for(var l=t[a],c=n[a],d=l.length,f=s[a]=new Array(d),u,p=0;p<d;++p)(u=l[p]||c[p])&&(f[p]=u);for(;a<o;++a)s[a]=t[a];return new Rt(s,this._parents,this._name,this._id)}function Dg(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function Pg(e,t,n){var o,r,i=Dg(t)?ba:Ct;return function(){var s=i(this,e),a=s.on;a!==o&&(r=(o=a).copy()).on(t,n),s.on=r}}function $g(e,t){var n=this._id;return arguments.length<2?pt(this.node(),n).on.on(e):this.each(Pg(n,e,t))}function Lg(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function Rg(){return this.on("end.remove",Lg(this._id))}function Hg(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Wr(e));for(var o=this._groups,r=o.length,i=new Array(r),s=0;s<r;++s)for(var a=o[s],l=a.length,c=i[s]=new Array(l),d,f,u=0;u<l;++u)(d=a[u])&&(f=e.call(d,d.__data__,u,a))&&("__data__"in d&&(f.__data__=d.__data__),c[u]=f,fi(c[u],t,n,u,c,pt(d,n)));return new Rt(i,this._parents,t,n)}function zg(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Fs(e));for(var o=this._groups,r=o.length,i=[],s=[],a=0;a<r;++a)for(var l=o[a],c=l.length,d,f=0;f<c;++f)if(d=l[f]){for(var u=e.call(d,d.__data__,f,l),p,g=pt(d,n),h=0,b=u.length;h<b;++h)(p=u[h])&&fi(p,t,n,h,u,g);i.push(u),s.push(d)}return new Rt(i,s,t,n)}var Bg=un.prototype.constructor;function Vg(){return new Bg(this._groups,this._parents)}function Fg(e,t){var n,o,r;return function(){var i=cn(this,e),s=(this.style.removeProperty(e),cn(this,e));return i===s?null:i===n&&s===o?r:r=t(n=i,o=s)}}function nu(e){return function(){this.style.removeProperty(e)}}function Kg(e,t,n){var o,r=n+"",i;return function(){var s=cn(this,e);return s===r?null:s===o?i:i=t(o=s,n)}}function qg(e,t,n){var o,r,i;return function(){var s=cn(this,e),a=n(this),l=a+"";return a==null&&(l=a=(this.style.removeProperty(e),cn(this,e))),s===l?null:s===o&&l===r?i:(r=l,i=t(o=s,a))}}function Yg(e,t){var n,o,r,i="style."+t,s="end."+i,a;return function(){var l=Ct(this,e),c=l.on,d=l.value[i]==null?a||(a=nu(t)):void 0;(c!==n||r!==d)&&(o=(n=c).copy()).on(s,r=d),l.on=o}}function Wg(e,t,n){var o=(e+="")=="transform"?Fc:tu;return t==null?this.styleTween(e,Fg(e,o)).on("end.style."+e,nu(e)):typeof t=="function"?this.styleTween(e,qg(e,o,wa(this,"style."+e,t))).each(Yg(this._id,e)):this.styleTween(e,Kg(e,o,t),n).on("end.style."+e,null)}function Ug(e,t,n){return function(o){this.style.setProperty(e,t.call(this,o),n)}}function jg(e,t,n){var o,r;function i(){var s=t.apply(this,arguments);return s!==r&&(o=(r=s)&&Ug(e,s,n)),o}return i._value=t,i}function Xg(e,t,n){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(t==null)return this.tween(o,null);if(typeof t!="function")throw new Error;return this.tween(o,jg(e,t,n??""))}function Gg(e){return function(){this.textContent=e}}function Zg(e){return function(){var t=e(this);this.textContent=t??""}}function Jg(e){return this.tween("text",typeof e=="function"?Zg(wa(this,"text",e)):Gg(e==null?"":e+""))}function Qg(e){return function(t){this.textContent=e.call(this,t)}}function ey(e){var t,n;function o(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&Qg(r)),t}return o._value=e,o}function ty(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,ey(e))}function ny(){for(var e=this._name,t=this._id,n=ou(),o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)if(l=s[c]){var d=pt(l,t);fi(l,e,n,c,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new Rt(o,this._parents,e,n)}function oy(){var e,t,n=this,o=n._id,r=n.size();return new Promise(function(i,s){var a={value:s},l={value:function(){--r===0&&i()}};n.each(function(){var c=Ct(this,o),d=c.on;d!==e&&(t=(e=d).copy(),t._.cancel.push(a),t._.interrupt.push(a),t._.end.push(l)),c.on=t}),r===0&&i()})}var ry=0;function Rt(e,t,n,o){this._groups=e,this._parents=t,this._name=n,this._id=o}function iy(e){return un().transition(e)}function ou(){return++ry}var Lt=un.prototype;Rt.prototype=iy.prototype={constructor:Rt,select:Hg,selectAll:zg,selectChild:Lt.selectChild,selectChildren:Lt.selectChildren,filter:Tg,merge:Og,selection:Vg,transition:ny,call:Lt.call,nodes:Lt.nodes,node:Lt.node,size:Lt.size,empty:Lt.empty,each:Lt.each,on:$g,attr:mg,attrTween:xg,style:Wg,styleTween:Xg,text:Jg,textTween:ty,remove:Rg,tween:lg,delay:kg,duration:Eg,ease:Ag,easeVarying:Ig,end:oy,[Symbol.iterator]:Lt[Symbol.iterator]};var sy={time:null,delay:0,duration:250,ease:Zc};function ay(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function ly(e){var t,n;e instanceof Rt?(t=e._id,e=e._name):(t=ou(),(n=sy).time=li(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,l,c=0;c<a;++c)(l=s[c])&&fi(l,e,t,c,s,n||ay(l,t));return new Rt(o,this._parents,e,t)}un.prototype.interrupt=ig;un.prototype.transition=ly;var pi=e=>()=>e;function cy(e,{sourceEvent:t,target:n,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function Ht(e,t,n){this.k=e,this.x=t,this.y=n}Ht.prototype={constructor:Ht,scale:function(e){return e===1?this:new Ht(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new Ht(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Ko=new Ht(1,0,0);va.prototype=Ht.prototype;function va(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Ko;return e.__zoom}function xa(e){e.stopImmediatePropagation()}function Fo(e){e.preventDefault(),e.stopImmediatePropagation()}function uy(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function dy(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function ru(){return this.__zoom||Ko}function fy(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function py(){return navigator.maxTouchPoints||"ontouchstart"in this}function hy(e,t,n){var o=e.invertX(t[0][0])-n[0][0],r=e.invertX(t[1][0])-n[1][0],i=e.invertY(t[0][1])-n[0][1],s=e.invertY(t[1][1])-n[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),s>i?(i+s)/2:Math.min(0,i)||Math.max(0,s))}function Sa(){var e=uy,t=dy,n=hy,o=fy,r=py,i=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],a=250,l=Yn,c=ln("start","zoom","end"),d,f,u,p=500,g=150,h=0,b=10;function x(S){S.property("__zoom",ru).on("wheel.zoom",E,{passive:!1}).on("mousedown.zoom",I).on("dblclick.zoom",q).filter(r).on("touchstart.zoom",R).on("touchmove.zoom",z).on("touchend.zoom touchcancel.zoom",B).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}x.transform=function(S,M,C,T){var L=S.selection?S.selection():S;L.property("__zoom",ru),S!==L?_(S,M,C,T):L.interrupt().each(function(){N(this,arguments).event(T).start().zoom(null,typeof M=="function"?M.apply(this,arguments):M).end()})},x.scaleBy=function(S,M,C,T){x.scaleTo(S,function(){var L=this.__zoom.k,P=typeof M=="function"?M.apply(this,arguments):M;return L*P},C,T)},x.scaleTo=function(S,M,C,T){x.transform(S,function(){var L=t.apply(this,arguments),P=this.__zoom,V=C==null?v(L):typeof C=="function"?C.apply(this,arguments):C,F=P.invert(V),W=typeof M=="function"?M.apply(this,arguments):M;return n(m(k(P,W),V,F),L,s)},C,T)},x.translateBy=function(S,M,C,T){x.transform(S,function(){return n(this.__zoom.translate(typeof M=="function"?M.apply(this,arguments):M,typeof C=="function"?C.apply(this,arguments):C),t.apply(this,arguments),s)},null,T)},x.translateTo=function(S,M,C,T,L){x.transform(S,function(){var P=t.apply(this,arguments),V=this.__zoom,F=T==null?v(P):typeof T=="function"?T.apply(this,arguments):T;return n(Ko.translate(F[0],F[1]).scale(V.k).translate(typeof M=="function"?-M.apply(this,arguments):-M,typeof C=="function"?-C.apply(this,arguments):-C),P,s)},T,L)};function k(S,M){return M=Math.max(i[0],Math.min(i[1],M)),M===S.k?S:new Ht(M,S.x,S.y)}function m(S,M,C){var T=M[0]-C[0]*S.k,L=M[1]-C[1]*S.k;return T===S.x&&L===S.y?S:new Ht(S.k,T,L)}function v(S){return[(+S[0][0]+ +S[1][0])/2,(+S[0][1]+ +S[1][1])/2]}function _(S,M,C,T){S.on("start.zoom",function(){N(this,arguments).event(T).start()}).on("interrupt.zoom end.zoom",function(){N(this,arguments).event(T).end()}).tween("zoom",function(){var L=this,P=arguments,V=N(L,P).event(T),F=t.apply(L,P),W=C==null?v(F):typeof C=="function"?C.apply(L,P):C,ne=Math.max(F[1][0]-F[0][0],F[1][1]-F[0][1]),X=L.__zoom,se=typeof M=="function"?M.apply(L,P):M,ce=l(X.invert(W).concat(ne/X.k),se.invert(W).concat(ne/se.k));return function(ie){if(ie===1)ie=se;else{var H=ce(ie),Z=ne/H[2];ie=new Ht(Z,W[0]-H[0]*Z,W[1]-H[1]*Z)}V.zoom(null,ie)}})}function N(S,M,C){return!C&&S.__zooming||new A(S,M)}function A(S,M){this.that=S,this.args=M,this.active=0,this.sourceEvent=null,this.extent=t.apply(S,M),this.taps=0}A.prototype={event:function(S){return S&&(this.sourceEvent=S),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(S,M){return this.mouse&&S!=="mouse"&&(this.mouse[1]=M.invert(this.mouse[0])),this.touch0&&S!=="touch"&&(this.touch0[1]=M.invert(this.touch0[0])),this.touch1&&S!=="touch"&&(this.touch1[1]=M.invert(this.touch1[0])),this.that.__zoom=M,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(S){var M=Le(this.that).datum();c.call(S,this.that,new cy(S,{sourceEvent:this.sourceEvent,target:x,transform:this.that.__zoom,dispatch:c}),M)}};function E(S,...M){if(!e.apply(this,arguments))return;var C=N(this,M).event(S),T=this.__zoom,L=Math.max(i[0],Math.min(i[1],T.k*Math.pow(2,o.apply(this,arguments)))),P=Ve(S);if(C.wheel)(C.mouse[0][0]!==P[0]||C.mouse[0][1]!==P[1])&&(C.mouse[1]=T.invert(C.mouse[0]=P)),clearTimeout(C.wheel);else{if(T.k===L)return;C.mouse=[P,T.invert(P)],Vo(this),C.start()}Fo(S),C.wheel=setTimeout(V,g),C.zoom("mouse",n(m(k(T,L),C.mouse[0],C.mouse[1]),C.extent,s));function V(){C.wheel=null,C.end()}}function I(S,...M){if(u||!e.apply(this,arguments))return;var C=S.currentTarget,T=N(this,M,!0).event(S),L=Le(S.view).on("mousemove.zoom",W,!0).on("mouseup.zoom",ne,!0),P=Ve(S,C),V=S.clientX,F=S.clientY;Us(S.view),xa(S),T.mouse=[P,this.__zoom.invert(P)],Vo(this),T.start();function W(X){if(Fo(X),!T.moved){var se=X.clientX-V,ce=X.clientY-F;T.moved=se*se+ce*ce>h}T.event(X).zoom("mouse",n(m(T.that.__zoom,T.mouse[0]=Ve(X,C),T.mouse[1]),T.extent,s))}function ne(X){L.on("mousemove.zoom mouseup.zoom",null),js(X.view,T.moved),Fo(X),T.event(X).end()}}function q(S,...M){if(e.apply(this,arguments)){var C=this.__zoom,T=Ve(S.changedTouches?S.changedTouches[0]:S,this),L=C.invert(T),P=C.k*(S.shiftKey?.5:2),V=n(m(k(C,P),T,L),t.apply(this,M),s);Fo(S),a>0?Le(this).transition().duration(a).call(_,V,T,S):Le(this).call(x.transform,V,T,S)}}function R(S,...M){if(e.apply(this,arguments)){var C=S.touches,T=C.length,L=N(this,M,S.changedTouches.length===T).event(S),P,V,F,W;for(xa(S),V=0;V<T;++V)F=C[V],W=Ve(F,this),W=[W,this.__zoom.invert(W),F.identifier],L.touch0?!L.touch1&&L.touch0[2]!==W[2]&&(L.touch1=W,L.taps=0):(L.touch0=W,P=!0,L.taps=1+!!d);d&&(d=clearTimeout(d)),P&&(L.taps<2&&(f=W[0],d=setTimeout(function(){d=null},p)),Vo(this),L.start())}}function z(S,...M){if(this.__zooming){var C=N(this,M).event(S),T=S.changedTouches,L=T.length,P,V,F,W;for(Fo(S),P=0;P<L;++P)V=T[P],F=Ve(V,this),C.touch0&&C.touch0[2]===V.identifier?C.touch0[0]=F:C.touch1&&C.touch1[2]===V.identifier&&(C.touch1[0]=F);if(V=C.that.__zoom,C.touch1){var ne=C.touch0[0],X=C.touch0[1],se=C.touch1[0],ce=C.touch1[1],ie=(ie=se[0]-ne[0])*ie+(ie=se[1]-ne[1])*ie,H=(H=ce[0]-X[0])*H+(H=ce[1]-X[1])*H;V=k(V,Math.sqrt(ie/H)),F=[(ne[0]+se[0])/2,(ne[1]+se[1])/2],W=[(X[0]+ce[0])/2,(X[1]+ce[1])/2]}else if(C.touch0)F=C.touch0[0],W=C.touch0[1];else return;C.zoom("touch",n(m(V,F,W),C.extent,s))}}function B(S,...M){if(this.__zooming){var C=N(this,M).event(S),T=S.changedTouches,L=T.length,P,V;for(xa(S),u&&clearTimeout(u),u=setTimeout(function(){u=null},p),P=0;P<L;++P)V=T[P],C.touch0&&C.touch0[2]===V.identifier?delete C.touch0:C.touch1&&C.touch1[2]===V.identifier&&delete C.touch1;if(C.touch1&&!C.touch0&&(C.touch0=C.touch1,delete C.touch1),C.touch0)C.touch0[1]=this.__zoom.invert(C.touch0[0]);else if(C.end(),C.taps===2&&(V=Ve(V,this),Math.hypot(f[0]-V[0],f[1]-V[1])<b)){var F=Le(this).on("dblclick.zoom");F&&F.apply(this,arguments)}}}return x.wheelDelta=function(S){return arguments.length?(o=typeof S=="function"?S:pi(+S),x):o},x.filter=function(S){return arguments.length?(e=typeof S=="function"?S:pi(!!S),x):e},x.touchable=function(S){return arguments.length?(r=typeof S=="function"?S:pi(!!S),x):r},x.extent=function(S){return arguments.length?(t=typeof S=="function"?S:pi([[+S[0][0],+S[0][1]],[+S[1][0],+S[1][1]]]),x):t},x.scaleExtent=function(S){return arguments.length?(i[0]=+S[0],i[1]=+S[1],x):[i[0],i[1]]},x.translateExtent=function(S){return arguments.length?(s[0][0]=+S[0][0],s[1][0]=+S[1][0],s[0][1]=+S[0][1],s[1][1]=+S[1][1],x):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},x.constrain=function(S){return arguments.length?(n=S,x):n},x.duration=function(S){return arguments.length?(a=+S,x):a},x.interpolate=function(S){return arguments.length?(l=S,x):l},x.on=function(){var S=c.on.apply(c,arguments);return S===c?x:S},x.clickDistance=function(S){return arguments.length?(h=(S=+S)*S,x):Math.sqrt(h)},x.tapDistance=function(S){return arguments.length?(b=+S,x):b},x}var je={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:o}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},Zn=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Ca=["Enter"," ","Escape"],Aa={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},Qt;(function(e){e.Strict="strict",e.Loose="loose"})(Qt||(Qt={}));var zt;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(zt||(zt={}));var gn;(function(e){e.Partial="partial",e.Full="full"})(gn||(gn={}));var Ma={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},At;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(At||(At={}));var Xn;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(Xn||(Xn={}));var te;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(te||(te={}));var iu={[te.Left]:te.Right,[te.Right]:te.Left,[te.Top]:te.Bottom,[te.Bottom]:te.Top},Ia=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,bu=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),Ta=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var Yo=(e,t=[0,0])=>{let{width:n,height:o}=et(e),r=e.origin??t,i=n*r[0],s=o*r[1];return{x:e.position.x-i,y:e.position.y-s}},Oa=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,o=e.reduce((r,i)=>{let s=typeof i=="string",a=!t.nodeLookup&&!s?i:void 0;return t.nodeLookup&&(a=s?t.nodeLookup.get(i):Ta(i)?i:t.nodeLookup.get(i.id)),a?(n=!0,wi(r,gi(a,t.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?xi(o):{x:0,y:0,width:0,height:0}},Jn=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(t.filter===void 0||t.filter(r))&&(n=wi(n,gi(r)),o=!0)}),o?xi(n):{x:0,y:0,width:0,height:0}},yi=(e,t,[n,o,r]=[0,0,1],i=!1,s=!1)=>{let a=(t.x-n)/r,l=(t.y-o)/r,c=t.width/r,d=t.height/r,f=[];for(let u of e.values()){let{measured:p,selectable:g=!0,hidden:h=!1}=u;if(s&&!g||h)continue;let b=p.width??u.width??u.initialWidth??0,x=p.height??u.height??u.initialHeight??0,{x:k,y:m}=u.internals.positionAbsolute,v=ku(a,l,c,d,k,m,b,x),_=b*x,N=i&&v>0;(!u.internals.handleBounds||N||v>=_||u.dragging)&&f.push(u)}return f},wu=(e,t)=>{let n=new Set;return e.forEach(o=>{n.add(o.id)}),t.filter(o=>n.has(o.source)||n.has(o.target))};function my(e,t){let n=new Map,o=t?.nodes?new Set(t.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(t?.includeHiddenNodes){let{width:s,height:a}=et(r);i=s>0&&a>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&n.set(r.id,r)}),n}async function xu({nodes:e,width:t,height:n,panZoom:o,minZoom:r,maxZoom:i},s){if(e.size===0)return!0;let a=my(e,s),l=Jn(a),c=Uo(l,t,n,s?.minZoom??r,s?.maxZoom??i,s?.padding??.1);return await o.setViewport(c,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function Da({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let s=n.get(e),a=s.parentId?n.get(s.parentId):void 0,{x:l,y:c}=a?a.internals.positionAbsolute:{x:0,y:0},d=s.origin??o,f=s.extent||r;if(s.extent==="parent"&&!s.expandParent)if(!a)i?.("005",je.error005());else{let{width:p,height:g}=et(a);p&&g&&(f=[[l,c],[l+p,c+g]])}else a&&wn(s.extent)&&(f=[[s.extent[0][0]+l,s.extent[0][1]+c],[s.extent[1][0]+l,s.extent[1][1]+c]]);let u=wn(f)?yn(t,f,s.measured):t;return(s.measured.width===void 0||s.measured.height===void 0)&&i?.("015",je.error015()),{position:{x:u.x-l+(s.measured.width??0)*d[0],y:u.y-c+(s.measured.height??0)*d[1]},positionAbsolute:u}}async function vu({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:o,onBeforeDelete:r}){let i=new Set(e.map(u=>u.id)),s=[];for(let u of n){if(u.deletable===!1)continue;let p=i.has(u.id),g=!p&&u.parentId&&s.find(h=>h.id===u.parentId);(p||g)&&s.push(u)}let a=new Set(t.map(u=>u.id)),l=o.filter(u=>u.deletable!==!1),d=wu(s,l);for(let u of l)a.has(u.id)&&!d.find(g=>g.id===u.id)&&d.push(u);if(!r)return{edges:d,nodes:s};let f=await r({nodes:s,edges:d});return typeof f=="boolean"?f?{edges:d,nodes:s}:{edges:[],nodes:[]}:f}var Gn=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),yn=(e={x:0,y:0},t,n)=>({x:Gn(e.x,t[0][0],t[1][0]-(n?.width??0)),y:Gn(e.y,t[0][1],t[1][1]-(n?.height??0))});function Su(e,t,n){let{width:o,height:r}=et(n),{x:i,y:s}=n.internals.positionAbsolute;return yn(e,[[i,s],[i+o,s+r]],t)}var su=(e,t,n)=>e<t?Gn(Math.abs(e-t),1,t)/t:e>n?-Gn(Math.abs(e-n),1,t)/t:0,bi=(e,t,n=15,o=40)=>{let r=su(e.x,o,t.width-o)*n,i=su(e.y,o,t.height-o)*n;return[r,i]},wi=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),Ea=({x:e,y:t,width:n,height:o})=>({x:e,y:t,x2:e+n,y2:t+o}),xi=({x:e,y:t,x2:n,y2:o})=>({x:e,y:t,width:n-e,height:o-t}),Qn=(e,t=[0,0])=>{let{x:n,y:o}=Ta(e)?e.internals.positionAbsolute:Yo(e,t);return{x:n,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},gi=(e,t=[0,0])=>{let{x:n,y:o}=Ta(e)?e.internals.positionAbsolute:Yo(e,t);return{x:n,y:o,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},Pa=(e,t)=>xi(wi(Ea(e),Ea(t))),ku=(e,t,n,o,r,i,s,a)=>{let l=Math.max(0,Math.min(e+n,r+s)-Math.max(e,r)),c=Math.max(0,Math.min(t+o,i+a)-Math.max(t,i));return Math.ceil(l*c)},Wo=(e,t)=>ku(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),$a=e=>Je(e.width)&&Je(e.height)&&Je(e.x)&&Je(e.y),Je=e=>!isNaN(e)&&isFinite(e),La=(e,t)=>(n,o)=>{},eo=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),to=({x:e,y:t},[n,o,r],i=!1,s=[1,1])=>{let a={x:(e-n)/r,y:(t-o)/r};return i?eo(a,s):a},bn=({x:e,y:t},[n,o,r])=>({x:e*r+n,y:t*r+o});function jn(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function gy(e,t,n){if(typeof e=="string"||typeof e=="number"){let o=jn(e,n),r=jn(e,t);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=jn(e.top??e.y??0,n),r=jn(e.bottom??e.y??0,n),i=jn(e.left??e.x??0,t),s=jn(e.right??e.x??0,t);return{top:o,right:s,bottom:r,left:i,x:i+s,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function yy(e,t,n,o,r,i){let{x:s,y:a}=bn(e,[t,n,o]),{x:l,y:c}=bn({x:e.x+e.width,y:e.y+e.height},[t,n,o]),d=r-l,f=i-c;return{left:Math.floor(s),top:Math.floor(a),right:Math.floor(d),bottom:Math.floor(f)}}var Uo=(e,t,n,o,r,i)=>{let s=gy(i,t,n),a=(t-s.x)/e.width,l=(n-s.y)/e.height,c=Math.min(a,l),d=Gn(c,o,r),f=e.x+e.width/2,u=e.y+e.height/2,p=t/2-f*d,g=n/2-u*d,h=yy(e,p,g,d,t,n),b={left:Math.min(h.left-s.left,0),top:Math.min(h.top-s.top,0),right:Math.min(h.right-s.right,0),bottom:Math.min(h.bottom-s.bottom,0)};return{x:p-b.left+b.right,y:g-b.top+b.bottom,zoom:d}},no=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function wn(e){return e!=null&&e!=="parent"}function et(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function Ra(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function Ha(e,t={width:0,height:0},n,o,r){let i={...e},s=o.get(n);if(s){let a=s.origin||r;i.x+=s.internals.positionAbsolute.x-(t.width??0)*a[0],i.y+=s.internals.positionAbsolute.y-(t.height??0)*a[1]}return i}function za(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function Nu(){let e,t;return{promise:new Promise((o,r)=>{e=o,t=r}),resolve:e,reject:t}}function _u(e){return{...Aa,...e||{}}}function Ba(e){return e===null?null:e?"valid":"invalid"}function qo(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:o,containerBounds:r}){let{x:i,y:s}=Qe(e),a=to({x:i-(r?.left??0),y:s-(r?.top??0)},o),{x:l,y:c}=n?eo(a,t):a;return{xSnapped:l,ySnapped:c,...a}}var vi=e=>({width:e.offsetWidth,height:e.offsetHeight}),Va=e=>e?.getRootNode?.()||window?.document,by=["INPUT","SELECT","TEXTAREA"];function Fa(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:by.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var Ka=e=>"clientX"in e,Qe=(e,t)=>{let n=Ka(e),o=n?e.clientX:e.touches?.[0].clientX,r=n?e.clientY:e.touches?.[0].clientY;return{x:o-(t?.left??0),y:r-(t?.top??0)}},au=(e,t,n,o,r)=>{let i=t.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(s=>{let a=s.getBoundingClientRect();return{id:s.getAttribute("data-handleid"),type:e,nodeId:r,position:s.getAttribute("data-handlepos"),x:(a.left-n.left)/o,y:(a.top-n.top)/o,...vi(s)}})};function Si({sourceX:e,sourceY:t,targetX:n,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:s,targetControlY:a}){let l=e*.125+r*.375+s*.375+n*.125,c=t*.125+i*.375+a*.375+o*.125,d=Math.abs(l-e),f=Math.abs(c-t);return[l,c,d,f]}function hi(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function lu({pos:e,x1:t,y1:n,x2:o,y2:r,c:i}){switch(e){case te.Left:return[t-hi(t-o,i),n];case te.Right:return[t+hi(o-t,i),n];case te.Top:return[t,n-hi(n-r,i)];case te.Bottom:return[t,n+hi(r-n,i)]}}function ki({sourceX:e,sourceY:t,sourcePosition:n=te.Bottom,targetX:o,targetY:r,targetPosition:i=te.Top,curvature:s=.25}){let[a,l]=lu({pos:n,x1:e,y1:t,x2:o,y2:r,c:s}),[c,d]=lu({pos:i,x1:o,y1:r,x2:e,y2:t,c:s}),[f,u,p,g]=Si({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:a,sourceControlY:l,targetControlX:c,targetControlY:d});return[`M${e},${t} C${a},${l} ${c},${d} ${o},${r}`,f,u,p,g]}function qa({sourceX:e,sourceY:t,targetX:n,targetY:o}){let r=Math.abs(n-e)/2,i=n<e?n+r:n-r,s=Math.abs(o-t)/2,a=o<t?o+s:o-s;return[i,a,r,s]}function Eu({sourceNode:e,targetNode:t,selected:n=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let s=r&&n?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,t.parentId||r&&t.selected?t.internals.z:0);return s+a}function Cu({sourceNode:e,targetNode:t,width:n,height:o,transform:r}){let i=wi(gi(e),gi(t));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let s={x:-r[0]/r[2],y:-r[1]/r[2],width:n/r[2],height:o/r[2]};return Wo(s,xi(i))>0}var wy=({source:e,sourceHandle:t,target:n,targetHandle:o})=>`xy-edge__${e}${t||""}-${n}${o||""}`,xy=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),Au=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",je.error006()),t;let o=n.getEdgeId||wy,r;return Ia(e)?r={...e}:r={...e,id:o(e)},xy(r,t)?t:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,t.concat(r))};function Ni({sourceX:e,sourceY:t,targetX:n,targetY:o}){let[r,i,s,a]=qa({sourceX:e,sourceY:t,targetX:n,targetY:o});return[`M ${e},${t}L ${n},${o}`,r,i,s,a]}var cu={[te.Left]:{x:-1,y:0},[te.Right]:{x:1,y:0},[te.Top]:{x:0,y:-1},[te.Bottom]:{x:0,y:1}},vy=({source:e,sourcePosition:t=te.Bottom,target:n})=>t===te.Left||t===te.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},uu=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),Sy=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function ky({source:e,sourcePosition:t=te.Bottom,target:n,targetPosition:o=te.Top,center:r,offset:i,stepPosition:s}){let a=cu[t],l=cu[o],c={x:e.x+a.x*i,y:e.y+a.y*i},d={x:n.x+l.x*i,y:n.y+l.y*i},f=vy({source:c,sourcePosition:t,target:d}),u=f.x!==0?"x":"y",p=f[u],g=[],h,b,x={x:0,y:0},k={x:0,y:0},[,,m,v]=qa({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(a[u]*l[u]===-1){u==="x"?(h=r.x??c.x+(d.x-c.x)*s,b=r.y??(c.y+d.y)/2):(h=r.x??(c.x+d.x)/2,b=r.y??c.y+(d.y-c.y)*s);let E=[{x:h,y:c.y},{x:h,y:d.y}],I=[{x:c.x,y:b},{x:d.x,y:b}];a[u]===p?g=u==="x"?E:I:g=u==="x"?I:E}else{let E=[{x:c.x,y:d.y}],I=[{x:d.x,y:c.y}];if(u==="x"?g=a.x===p?I:E:g=a.y===p?E:I,t===o){let S=Math.abs(e[u]-n[u]);if(S<=i){let M=Math.min(i-1,i-S);a[u]===p?x[u]=(c[u]>e[u]?-1:1)*M:k[u]=(d[u]>n[u]?-1:1)*M}}if(t!==o){let S=u==="x"?"y":"x",M=a[u]===l[S],C=c[S]>d[S],T=c[S]<d[S];(a[u]===1&&(!M&&C||M&&T)||a[u]!==1&&(!M&&T||M&&C))&&(g=u==="x"?E:I)}let q={x:c.x+x.x,y:c.y+x.y},R={x:d.x+k.x,y:d.y+k.y},z=Math.max(Math.abs(q.x-g[0].x),Math.abs(R.x-g[0].x)),B=Math.max(Math.abs(q.y-g[0].y),Math.abs(R.y-g[0].y));z>=B?(h=(q.x+R.x)/2,b=g[0].y):(h=g[0].x,b=(q.y+R.y)/2)}let _={x:c.x+x.x,y:c.y+x.y},N={x:d.x+k.x,y:d.y+k.y},A=[];for(let E of[e,_,...g,N,n]){let[I,q]=A.slice(-2);q&&Sy(I,q,E)&&A.pop(),A.push(E)}return[A,h,b,m,v]}function Ny(e,t,n,o){let r=Math.min(uu(e,t)/2,uu(t,n)/2,o),{x:i,y:s}=t;if(e.x===i&&i===n.x||e.y===s&&s===n.y)return`L${i} ${s}`;if(e.y===s){let c=e.x<n.x?-1:1,d=e.y<n.y?1:-1;return`L ${i+r*c},${s}Q ${i},${s} ${i},${s+r*d}`}let a=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${i},${s+r*l}Q ${i},${s} ${i+r*a},${s}`}function jo({sourceX:e,sourceY:t,sourcePosition:n=te.Bottom,targetX:o,targetY:r,targetPosition:i=te.Top,borderRadius:s=5,centerX:a,centerY:l,offset:c=20,stepPosition:d=.5}){let[f,u,p,g,h]=ky({source:{x:e,y:t},sourcePosition:n,target:{x:o,y:r},targetPosition:i,center:{x:a,y:l},offset:c,stepPosition:d}),b=`M${f[0].x} ${f[0].y}`;for(let x=1;x<f.length-1;x++)b+=Ny(f[x-1],f[x],f[x+1],s);return b+=`L${f[f.length-1].x} ${f[f.length-1].y}`,[b,u,p,g,h]}function du(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function Mu(e){let{sourceNode:t,targetNode:n}=e;if(!du(t)||!du(n))return null;let o=t.internals.handleBounds||fu(t.handles),r=n.internals.handleBounds||fu(n.handles),i=pu(o?.source??[],e.sourceHandle),s=pu(e.connectionMode===Qt.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!s)return e.onError?.("008",je.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=i?.position||te.Bottom,l=s?.position||te.Top,c=en(t,i,a),d=en(n,s,l);return{sourceX:c.x,sourceY:c.y,targetX:d.x,targetY:d.y,sourcePosition:a,targetPosition:l}}function fu(e){if(!e)return null;let t=[],n=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?t.push(o):o.type==="target"&&n.push(o);return{source:t,target:n}}function en(e,t,n=te.Left,o=!1){let r=(t?.x??0)+e.internals.positionAbsolute.x,i=(t?.y??0)+e.internals.positionAbsolute.y,{width:s,height:a}=t??et(e);if(o)return{x:r+s/2,y:i+a/2};switch(t?.position??n){case te.Top:return{x:r+s/2,y:i};case te.Right:return{x:r+s,y:i+a/2};case te.Bottom:return{x:r+s/2,y:i+a};case te.Left:return{x:r,y:i+a/2}}}function pu(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function _i(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function Iu(e,{id:t,defaultColor:n,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((s,a)=>([a.markerStart||o,a.markerEnd||r].forEach(l=>{if(l&&typeof l=="object"){let c=_i(l,t);i.has(c)||(s.push({id:c,color:l.color||n,...l}),i.add(c))}}),s),[]).sort((s,a)=>s.id.localeCompare(a.id))}var Tu=1e3,_y=10,Ya={nodeOrigin:[0,0],nodeExtent:Zn,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},Ey={...Ya,checkEquality:!0};function Wa(e,t){let n={...e};for(let o in t)t[o]!==void 0&&(n[o]=t[o]);return n}function Ou(e,t,n){let o=Wa(Ya,n);for(let r of e.values())if(r.parentId)ja(r,e,t,o);else{let i=Yo(r,o.nodeOrigin),s=wn(r.extent)?r.extent:o.nodeExtent,a=yn(i,s,et(r));r.internals.positionAbsolute=a}}function Cy(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?n.push(i):r.type==="target"&&o.push(i)}return{source:n,target:o}}function Ua(e){return e==="manual"}function Ei(e,t,n,o={}){let r=Wa(Ey,o),i={i:0},s=new Map(t),a=r?.elevateNodesOnSelect&&!Ua(r.zIndexMode)?Tu:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let d of e){let f=s.get(d.id);if(r.checkEquality&&d===f?.internals.userNode)t.set(d.id,f);else{let u=Yo(d,r.nodeOrigin),p=wn(d.extent)?d.extent:r.nodeExtent,g=yn(u,p,et(d));f={...r.defaults,...d,measured:{width:d.measured?.width,height:d.measured?.height},internals:{positionAbsolute:g,handleBounds:Cy(d,f),z:Du(d,a,r.zIndexMode),userNode:d}},t.set(d.id,f)}(f.measured===void 0||f.measured.width===void 0||f.measured.height===void 0)&&!f.hidden&&(l=!1),d.parentId&&ja(f,t,n,o,i),c||(c=d.selected??!1)}return{nodesInitialized:l,hasSelectedNodes:c}}function Ay(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function ja(e,t,n,o,r){let{elevateNodesOnSelect:i,nodeOrigin:s,nodeExtent:a,zIndexMode:l}=Wa(Ya,o),c=e.parentId,d=t.get(c);if(!d){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}Ay(e,n),r&&!d.parentId&&d.internals.rootParentIndex===void 0&&l==="auto"&&(d.internals.rootParentIndex=++r.i,d.internals.z=d.internals.z+r.i*_y),r&&d.internals.rootParentIndex!==void 0&&(r.i=d.internals.rootParentIndex);let f=i&&!Ua(l)?Tu:0,{x:u,y:p,z:g}=My(e,d,s,a,f,l),{positionAbsolute:h}=e.internals,b=u!==h.x||p!==h.y;(b||g!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:b?{x:u,y:p}:h,z:g}})}function Du(e,t,n){let o=Je(e.zIndex)?e.zIndex:0;return Ua(n)?o:o+(e.selected?t:0)}function My(e,t,n,o,r,i){let{x:s,y:a}=t.internals.positionAbsolute,l=et(e),c=Yo(e,n),d=wn(e.extent)?yn(c,e.extent,l):c,f=yn({x:s+d.x,y:a+d.y},o,l);e.extent==="parent"&&(f=Su(f,l,t));let u=Du(e,r,i),p=t.internals.z??0;return{x:f.x,y:f.y,z:p>=u?p+1:u}}function Ci(e,t,n,o=[0,0]){let r=[],i=new Map;for(let s of e){let a=t.get(s.parentId);if(!a)continue;let l=i.get(s.parentId)?.expandedRect??Qn(a),c=Pa(l,s.rect);i.set(s.parentId,{expandedRect:c,parent:a})}return i.size>0&&i.forEach(({expandedRect:s,parent:a},l)=>{let c=a.internals.positionAbsolute,d=et(a),f=a.origin??o,u=s.x<c.x?Math.round(Math.abs(c.x-s.x)):0,p=s.y<c.y?Math.round(Math.abs(c.y-s.y)):0,g=Math.max(d.width,Math.round(s.width)),h=Math.max(d.height,Math.round(s.height)),b=(g-d.width)*f[0],x=(h-d.height)*f[1];(u>0||p>0||b||x)&&(r.push({id:l,type:"position",position:{x:a.position.x-u+b,y:a.position.y-p+x}}),n.get(l)?.forEach(k=>{e.some(m=>m.id===k.id)||r.push({id:k.id,type:"position",position:{x:k.position.x+u,y:k.position.y+p}})})),(d.width<s.width||d.height<s.height||u||p)&&r.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:g+(u?f[0]*u-b:0),height:h+(p?f[1]*p-x:0)}})}),r}function Pu(e,t,n,o,r,i,s){let a=o?.querySelector(".xyflow__viewport"),l=!1;if(!a)return{changes:[],updatedInternals:l};let c=[],d=window.getComputedStyle(a),{m22:f}=new window.DOMMatrixReadOnly(d.transform),u=[];for(let p of e.values()){let g=t.get(p.id);if(!g)continue;if(g.hidden){t.set(g.id,{...g,internals:{...g.internals,handleBounds:void 0}}),l=!0;continue}let h=vi(p.nodeElement),b=g.measured.width!==h.width||g.measured.height!==h.height;if(!!(h.width&&h.height&&(b||!g.internals.handleBounds||p.force))){let k=p.nodeElement.getBoundingClientRect(),m=wn(g.extent)?g.extent:i,{positionAbsolute:v}=g.internals;if(g.parentId&&g.extent==="parent"){let N=t.get(g.parentId);N&&(v=Su(v,h,N))}else m&&(v=yn(v,m,h));let _={...g,measured:h,internals:{...g.internals,positionAbsolute:v,handleBounds:{source:au("source",p.nodeElement,k,f,g.id),target:au("target",p.nodeElement,k,f,g.id)}}};t.set(g.id,_),g.parentId&&ja(_,t,n,{nodeOrigin:r,zIndexMode:s}),l=!0,b&&(c.push({id:g.id,type:"dimensions",dimensions:h}),g.expandParent&&g.parentId&&u.push({id:g.id,parentId:g.parentId,rect:Qn(_,r)}))}}if(u.length>0){let p=Ci(u,t,n,r);c.push(...p)}return{changes:c,updatedInternals:l}}async function $u({delta:e,panZoom:t,transform:n,translateExtent:o,width:r,height:i}){if(!t||!e.x&&!e.y)return!1;let s=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[r,i]],o);return!!s&&(s.x!==n[0]||s.y!==n[1]||s.k!==n[2])}function hu(e,t,n,o,r,i){let s=r,a=o.get(s)||new Map;o.set(s,a.set(n,t)),s=`${r}-${e}`;let l=o.get(s)||new Map;if(o.set(s,l.set(n,t)),i){s=`${r}-${e}-${i}`;let c=o.get(s)||new Map;o.set(s,c.set(n,t))}}function Xa(e,t,n){e.clear(),t.clear();for(let o of n){let{source:r,target:i,sourceHandle:s=null,targetHandle:a=null}=o,l={edgeId:o.id,source:r,target:i,sourceHandle:s,targetHandle:a},c=`${r}-${s}--${i}-${a}`,d=`${i}-${a}--${r}-${s}`;hu("source",l,d,e,r,s),hu("target",l,c,e,i,a),t.set(o.id,o)}}function Lu(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:Lu(n,t):!1}function mu(e,t,n){let o=e;do{if(o?.matches?.(t))return!0;if(o===n)return!1;o=o?.parentElement}while(o);return!1}function Iy(e,t,n,o,r){let i=new Map;for(let[s,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!Lu(a,e))&&(a.draggable||t&&typeof a.draggable>"u")){let c=e.get(s);c&&i.set(s,{id:s,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return i}function ka({nodeId:e,dragItems:t,nodeLookup:n,dragging:o=!0}){let r=[];for(let[s,a]of t){let l=n.get(s)?.internals.userNode;l&&r.push({...l,position:a.position,dragging:o})}if(!e)return[r[0],r];let i=n.get(e)?.internals.userNode;return[i?{...i,position:t.get(e)?.position||i.position,dragging:o}:r[0],r]}function Ty({dragItems:e,snapGrid:t,x:n,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:n-r.distance.x,y:o-r.distance.y},s=eo(i,t);return{x:s.x-i.x,y:s.y-i.y}}function Ru({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:o,onDragStop:r}){let i={x:null,y:null},s=0,a=new Map,l=!1,c={x:0,y:0},d=null,f=!1,u=null,p=!1,g=!1,h=null;function b({noDragClassName:k,handleSelector:m,domNode:v,isSelectable:_,nodeId:N,nodeClickDistance:A=0}){u=Le(v);function E({x:z,y:B}){let{nodeLookup:S,nodeExtent:M,snapGrid:C,snapToGrid:T,nodeOrigin:L,onNodeDrag:P,onSelectionDrag:V,onError:F,updateNodePositions:W}=t();i={x:z,y:B};let ne=!1,X=a.size>1,se=X&&M?Ea(Jn(a)):null,ce=X&&T?Ty({dragItems:a,snapGrid:C,x:z,y:B}):null;for(let[ie,H]of a){if(!S.has(ie))continue;let Z={x:z-H.distance.x,y:B-H.distance.y};T&&(Z=ce?{x:Math.round(Z.x+ce.x),y:Math.round(Z.y+ce.y)}:eo(Z,C));let ae=null;if(X&&M&&!H.extent&&se){let{positionAbsolute:oe}=H.internals,ue=oe.x-se.x+M[0][0],re=oe.x+H.measured.width-se.x2+M[1][0],me=oe.y-se.y+M[0][1],Ae=oe.y+H.measured.height-se.y2+M[1][1];ae=[[ue,me],[re,Ae]]}let{position:le,positionAbsolute:J}=Da({nodeId:ie,nextPosition:Z,nodeLookup:S,nodeExtent:ae||M,nodeOrigin:L,onError:F});ne=ne||H.position.x!==le.x||H.position.y!==le.y,H.position=le,H.internals.positionAbsolute=J}if(g=g||ne,!!ne&&(W(a,!0),h&&(o||P||!N&&V))){let[ie,H]=ka({nodeId:N,dragItems:a,nodeLookup:S});o?.(h,a,ie,H),P?.(h,ie,H),N||V?.(h,H)}}async function I(){if(!d)return;let{transform:z,panBy:B,autoPanSpeed:S,autoPanOnNodeDrag:M}=t();if(!M){l=!1,cancelAnimationFrame(s);return}let[C,T]=bi(c,d,S);(C!==0||T!==0)&&(i.x=(i.x??0)-C/z[2],i.y=(i.y??0)-T/z[2],await B({x:C,y:T})&&E(i)),s=requestAnimationFrame(I)}function q(z){let{nodeLookup:B,multiSelectionActive:S,nodesDraggable:M,transform:C,snapGrid:T,snapToGrid:L,selectNodesOnDrag:P,onNodeDragStart:V,onSelectionDragStart:F,unselectNodesAndEdges:W}=t();f=!0;let ne=!!N&&!S&&!B.get(N)?.selected;(!P||!_)&&!S&&N&&(B.get(N)?.selected||W()),_&&P&&N&&e?.(N);let X=qo(z.sourceEvent,{transform:C,snapGrid:T,snapToGrid:L,containerBounds:d});if(i=X,a=Iy(B,M,X,N,ne),a.size>0&&(n||V||!N&&F)){let[se,ce]=ka({nodeId:N,dragItems:a,nodeLookup:B});n?.(z.sourceEvent,a,se,ce),V?.(z.sourceEvent,se,ce),N||F?.(z.sourceEvent,ce)}}let R=Xs().clickDistance(A).on("start",z=>{let{domNode:B,nodeDragThreshold:S,transform:M,snapGrid:C,snapToGrid:T}=t();d=B?.getBoundingClientRect()||null,p=!1,g=!1,h=z.sourceEvent,S===0&&q(z),i=qo(z.sourceEvent,{transform:M,snapGrid:C,snapToGrid:T,containerBounds:d}),c=Qe(z.sourceEvent,d)}).on("drag",z=>{let{autoPanOnNodeDrag:B,transform:S,snapGrid:M,snapToGrid:C,nodeDragThreshold:T,nodeLookup:L}=t(),P=qo(z.sourceEvent,{transform:S,snapGrid:M,snapToGrid:C,containerBounds:d});if(h=z.sourceEvent,(z.sourceEvent.type==="touchmove"&&z.sourceEvent.touches.length>1||N&&!L.has(N))&&(p=!0),!p){if(!l&&B&&f&&(l=!0,I()),!f){let V=Qe(z.sourceEvent,d),F=V.x-c.x,W=V.y-c.y;Math.sqrt(F*F+W*W)>T&&q(z)}(i.x!==P.xSnapped||i.y!==P.ySnapped)&&a&&f&&(c=Qe(z.sourceEvent,d),E(P))}}).on("end",z=>{if(!f||p){p&&a.size>0&&t().updateNodePositions(a,!1);return}if(l=!1,f=!1,cancelAnimationFrame(s),a.size>0){let{nodeLookup:B,updateNodePositions:S,onNodeDragStop:M,onSelectionDragStop:C}=t();if(g&&(S(a,!1),g=!1),r||M||!N&&C){let[T,L]=ka({nodeId:N,dragItems:a,nodeLookup:B,dragging:!1});r?.(z.sourceEvent,a,T,L),M?.(z.sourceEvent,T,L),N||C?.(z.sourceEvent,L)}}}).filter(z=>{let B=z.target;return!z.button&&(!k||!mu(B,`.${k}`,v))&&(!m||mu(B,m,v))});u.call(R)}function x(){u?.on(".drag",null)}return{update:b,destroy:x}}function Oy(e,t,n){let o=[],r={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let i of t.values())Wo(r,Qn(i))>0&&o.push(i);return o}var Dy=250;function Py(e,t,n,o){let r=[],i=1/0,s=Oy(e,n,t+Dy);for(let a of s){let l=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let c of l){if(o.nodeId===c.nodeId&&o.type===c.type&&o.id===c.id)continue;let{x:d,y:f}=en(a,c,c.position,!0),u=Math.sqrt(Math.pow(d-e.x,2)+Math.pow(f-e.y,2));u>t||(u<i?(r=[{...c,x:d,y:f}],i=u):u===i&&r.push({...c,x:d,y:f}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(l=>l.type===a)??r[0]}return r[0]}function Hu(e,t,n,o,r,i=!1){let s=o.get(e);if(!s)return null;let a=r==="strict"?s.internals.handleBounds?.[t]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],l=(n?a?.find(c=>c.id===n):a?.[0])??null;return l&&i?{...l,...en(s,l,l.position,!0)}:l}function zu(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function $y(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var Bu=()=>!0;function Ly(e,{connectionMode:t,connectionRadius:n,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:s,domNode:a,nodeLookup:l,lib:c,autoPanOnConnect:d,flowId:f,panBy:u,cancelConnection:p,onConnectStart:g,onConnect:h,onConnectEnd:b,isValidConnection:x=Bu,onReconnectEnd:k,updateConnection:m,getTransform:v,getFromHandle:_,autoPanSpeed:N,dragThreshold:A=1,handleDomNode:E}){let I=Va(e.target),q=0,R,{x:z,y:B}=Qe(e),S=zu(i,E),M=a?.getBoundingClientRect(),C=!1;if(!M||!S)return;let T=Hu(r,S,o,l,t);if(!T)return;let L=Qe(e,M),P=!1,V=null,F=!1,W=null;function ne(){if(!d||!M)return;let[le,J]=bi(L,M,N);u({x:le,y:J}),q=requestAnimationFrame(ne)}let X={...T,nodeId:r,type:S,position:T.position},se=l.get(r),ie={inProgress:!0,isValid:null,from:en(se,X,te.Left,!0),fromHandle:X,fromPosition:X.position,fromNode:se,to:L,toHandle:null,toPosition:iu[X.position],toNode:null,pointer:L};function H(){C=!0,m(ie),g?.(e,{nodeId:r,handleId:o,handleType:S})}A===0&&H();function Z(le){if(!C){let{x:Ae,y:Xe}=Qe(le),Ke=Ae-z,qe=Xe-B;if(!(Ke*Ke+qe*qe>A*A))return;H()}if(!_()||!X){ae(le);return}let J=v();L=Qe(le,M),R=Py(to(L,J,!1,[1,1]),n,l,X),P||(ne(),P=!0);let oe=Vu(le,{handle:R,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:s?"target":"source",isValidConnection:x,doc:I,lib:c,flowId:f,nodeLookup:l});W=oe.handleDomNode,V=oe.connection,F=$y(!!R,oe.isValid);let ue=l.get(r),re=ue?en(ue,X,te.Left,!0):ie.from,me={...ie,from:re,isValid:F,to:oe.toHandle&&F?bn({x:oe.toHandle.x,y:oe.toHandle.y},J):L,toHandle:oe.toHandle,toPosition:F&&oe.toHandle?oe.toHandle.position:iu[X.position],toNode:oe.toHandle?l.get(oe.toHandle.nodeId):null,pointer:L};m(me),ie=me}function ae(le){if(!("touches"in le&&le.touches.length>0)){if(C){(R||W)&&V&&F&&h?.(V);let{inProgress:J,...oe}=ie,ue={...oe,toPosition:ie.toHandle?ie.toPosition:null};b?.(le,ue),i&&k?.(le,ue)}p(),cancelAnimationFrame(q),P=!1,F=!1,V=null,W=null,I.removeEventListener("mousemove",Z),I.removeEventListener("mouseup",ae),I.removeEventListener("touchmove",Z),I.removeEventListener("touchend",ae)}}I.addEventListener("mousemove",Z),I.addEventListener("mouseup",ae),I.addEventListener("touchmove",Z),I.addEventListener("touchend",ae)}function Vu(e,{handle:t,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:i,doc:s,lib:a,flowId:l,isValidConnection:c=Bu,nodeLookup:d}){let f=i==="target",u=t?s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:p,y:g}=Qe(e),h=s.elementFromPoint(p,g),b=h?.classList.contains(`${a}-flow__handle`)?h:u,x={handleDomNode:b,isValid:!1,connection:null,toHandle:null};if(b){let k=zu(void 0,b),m=b.getAttribute("data-nodeid"),v=b.getAttribute("data-handleid"),_=b.classList.contains("connectable"),N=b.classList.contains("connectableend");if(!m||!k)return x;let A={source:f?m:o,sourceHandle:f?v:r,target:f?o:m,targetHandle:f?r:v};x.connection=A;let I=_&&N&&(n===Qt.Strict?f&&k==="source"||!f&&k==="target":m!==o||v!==r);x.isValid=I&&c(A),x.toHandle=Hu(m,k,v,d,n,!0)}return x}var Ai={onPointerDown:Ly,isValid:Vu};function Fu({domNode:e,panZoom:t,getTransform:n,getViewScale:o}){let r=Le(e);function i({translateExtent:a,width:l,height:c,zoomStep:d=1,pannable:f=!0,zoomable:u=!0,inversePan:p=!1}){let g=m=>{if(m.sourceEvent.type!=="wheel"||!t)return;let v=n(),_=m.sourceEvent.ctrlKey&&no()?10:1,N=-m.sourceEvent.deltaY*(m.sourceEvent.deltaMode===1?.05:m.sourceEvent.deltaMode?1:.002)*d,A=v[2]*Math.pow(2,N*_);t.scaleTo(A)},h=[0,0],b=m=>{(m.sourceEvent.type==="mousedown"||m.sourceEvent.type==="touchstart")&&(h=[m.sourceEvent.clientX??m.sourceEvent.touches[0].clientX,m.sourceEvent.clientY??m.sourceEvent.touches[0].clientY])},x=m=>{let v=n();if(m.sourceEvent.type!=="mousemove"&&m.sourceEvent.type!=="touchmove"||!t)return;let _=[m.sourceEvent.clientX??m.sourceEvent.touches[0].clientX,m.sourceEvent.clientY??m.sourceEvent.touches[0].clientY],N=[_[0]-h[0],_[1]-h[1]];h=_;let A=o()*Math.max(v[2],Math.log(v[2]))*(p?-1:1),E={x:v[0]-N[0]*A,y:v[1]-N[1]*A},I=[[0,0],[l,c]];t.setViewportConstrained({x:E.x,y:E.y,zoom:v[2]},I,a)},k=Sa().on("start",b).on("zoom",f?x:null).on("zoom.wheel",u?g:null);r.call(k,{})}function s(){r.on("zoom",null)}return{update:i,destroy:s,pointer:Ve}}var Mi=e=>({x:e.x,y:e.y,zoom:e.k}),Na=({x:e,y:t,zoom:n})=>Ko.translate(e,t).scale(n),Jt=(e,t)=>e.target.closest(`.${t}`),Ku=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),Ry=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,_a=(e,t=0,n=Ry,o=()=>{})=>{let r=typeof t=="number"&&t>0;return r||o(),r?e.transition().duration(t).ease(n).on("end",o):e},qu=e=>{let t=e.ctrlKey&&no()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function Hy({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:s,onPanZoomStart:a,onPanZoom:l,onPanZoomEnd:c}){return d=>{if(Jt(d,t))return d.ctrlKey&&d.preventDefault(),!1;d.preventDefault(),d.stopImmediatePropagation();let f=n.property("__zoom").k||1;if(d.ctrlKey&&s){let b=Ve(d),x=qu(d),k=f*Math.pow(2,x);o.scaleTo(n,k,b,d);return}let u=d.deltaMode===1?20:1,p=r===zt.Vertical?0:d.deltaX*u,g=r===zt.Horizontal?0:d.deltaY*u;!no()&&d.shiftKey&&r!==zt.Vertical&&(p=d.deltaY*u,g=0),o.translateBy(n,-(p/f)*i,-(g/f)*i,{internal:!0});let h=Mi(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(d,h):(e.isPanScrolling=!0,a?.(d,h)),e.panScrollTimeout=setTimeout(()=>{c?.(d,h),e.isPanScrolling=!1},150)}}function zy({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(o,r){let i=o.type==="wheel",s=!t&&i&&!o.ctrlKey,a=Jt(o,e);if(o.ctrlKey&&i&&a&&o.preventDefault(),s||a)return null;o.preventDefault(),n.call(this,o,r)}}function By({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return o=>{if(o.sourceEvent?.internal)return;let r=Mi(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(o.sourceEvent,r)}}function Vy({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(n&&Ku(t,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,Mi(i.transform))}}function Fy({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&Ku(t,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&i(s.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=Mi(s.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(s.sourceEvent,a)},n?150:0)}}}function Ky({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:s,userSelectionActive:a,noWheelClassName:l,noPanClassName:c,lib:d,connectionInProgress:f}){return u=>{let p=t||n,g=o&&u.ctrlKey,h=u.type==="wheel";if(u.button===1&&u.type==="mousedown"&&(Jt(u,`${d}-flow__node`)||Jt(u,`${d}-flow__edge`)||Jt(u,`${d}-flow__selection`)||Jt(u,`${d}-flow__nodesselection`)))return!0;if(!r&&!p&&!i&&!s&&!o||a||f&&!h||Jt(u,l)&&h||Jt(u,c)&&(!h||i&&h&&!t)||!o&&u.ctrlKey&&h)return!1;if(!o&&u.type==="touchstart"&&u.touches?.length>1)return u.preventDefault(),!1;if(!p&&!i&&!g&&h||!r&&(u.type==="mousedown"||u.type==="touchstart")||Array.isArray(r)&&!r.includes(u.button)&&u.type==="mousedown")return!1;let b=Array.isArray(r)&&r.includes(u.button)||!u.button||u.button<=1;return(!u.ctrlKey||h||e)&&b}}function Yu({domNode:e,minZoom:t,maxZoom:n,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:s,onPanZoomEnd:a,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},d=e.getBoundingClientRect(),f=[[0,0],[d.width,d.height]],u=typeof ResizeObserver<"u"?new ResizeObserver(B=>{let S=B[0];S?.contentRect&&(f=[[0,0],[S.contentRect.width,S.contentRect.height]])}):null;u?.observe(e);let p=Sa().extent(()=>f).scaleExtent([t,n]).translateExtent(o),g=Le(e).call(p);v({x:r.x,y:r.y,zoom:Gn(r.zoom,t,n)},[[0,0],[d.width,d.height]],o);let h=g.on("wheel.zoom"),b=g.on("dblclick.zoom");p.wheelDelta(qu);async function x(B,S){return g?new Promise(M=>{p?.interpolate(S?.interpolate==="linear"?qn:Yn).transform(_a(g,S?.duration,S?.ease,()=>M(!0)),B)}):!1}function k({noWheelClassName:B,noPanClassName:S,onPaneContextMenu:M,userSelectionActive:C,panOnScroll:T,panOnDrag:L,panOnScrollMode:P,panOnScrollSpeed:V,preventScrolling:F,zoomOnPinch:W,zoomOnScroll:ne,zoomOnDoubleClick:X,panActivationKeyPressed:se=!1,zoomActivationKeyPressed:ce,lib:ie,onTransformChange:H,connectionInProgress:Z,paneClickDistance:ae,selectionOnDrag:le}){C&&!c.isZoomingOrPanning&&p.on("zoom",null);let J=T&&!ce&&!C;p.clickDistance(le?1/0:!Je(ae)||ae<0?0:ae);let oe=J?Hy({zoomPanValues:c,noWheelClassName:B,d3Selection:g,d3Zoom:p,panOnScrollMode:P,panOnScrollSpeed:V,zoomOnPinch:W,onPanZoomStart:s,onPanZoom:i,onPanZoomEnd:a}):zy({noWheelClassName:B,preventScrolling:F,d3ZoomHandler:h});g.on("wheel.zoom",oe,{passive:!1});let ue=By({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:s});p.on("start",ue);let re=Vy({zoomPanValues:c,panOnDrag:L,onPaneContextMenu:!!M,onPanZoom:i,onTransformChange:H});p.on("zoom",re);let me=Fy({zoomPanValues:c,panOnDrag:L,panOnScroll:T,onPaneContextMenu:M,onPanZoomEnd:a,onDraggingChange:l});p.on("end",me);let Ae=Ky({panActivationKeyPressed:se,zoomActivationKeyPressed:ce,panOnDrag:L,zoomOnScroll:ne,panOnScroll:T,zoomOnDoubleClick:X,zoomOnPinch:W,userSelectionActive:C,noPanClassName:S,noWheelClassName:B,lib:ie,connectionInProgress:Z});p.filter(Ae),X?g.on("dblclick.zoom",b):g.on("dblclick.zoom",null)}function m(){p.on("zoom",null),u?.disconnect()}async function v(B,S,M){let C=Na(B),T=p?.constrain()(C,S,M);return T&&await x(T),T}async function _(B,S){let M=Na(B);return await x(M,S),M}function N(B){if(g){let S=Na(B),M=g.property("__zoom");(M.k!==B.zoom||M.x!==B.x||M.y!==B.y)&&p?.transform(g,S,null,{sync:!0})}}function A(){let B=g?va(g.node()):{x:0,y:0,k:1};return{x:B.x,y:B.y,zoom:B.k}}async function E(B,S){return g?new Promise(M=>{p?.interpolate(S?.interpolate==="linear"?qn:Yn).scaleTo(_a(g,S?.duration,S?.ease,()=>M(!0)),B)}):!1}async function I(B,S){return g?new Promise(M=>{p?.interpolate(S?.interpolate==="linear"?qn:Yn).scaleBy(_a(g,S?.duration,S?.ease,()=>M(!0)),B)}):!1}function q(B){p?.scaleExtent(B)}function R(B){p?.translateExtent(B)}function z(B){let S=!Je(B)||B<0?0:B;p?.clickDistance(S)}return{update:k,destroy:m,setViewport:_,setViewportConstrained:v,getViewport:A,scaleTo:E,scaleBy:I,setScaleExtent:q,setTranslateExtent:R,syncViewport:N,setClickDistance:z}}var tn;(function(e){e.Line="line",e.Handle="handle"})(tn||(tn={}));function qy({width:e,prevWidth:t,height:n,prevHeight:o,affectsX:r,affectsY:i}){let s=e-t,a=n-o,l=[s>0?1:s<0?-1:0,a>0?1:a<0?-1:0];return s&&r&&(l[0]=l[0]*-1),a&&i&&(l[1]=l[1]*-1),l}function gu(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:o,affectsY:r}}function Gt(e,t){return Math.max(0,t-e)}function Zt(e,t){return Math.max(0,e-t)}function mi(e,t,n){return Math.max(0,t-e,e-n)}function yu(e,t){return e?!t:t}function Yy(e,t,n,o,r,i,s,a){let{affectsX:l,affectsY:c}=t,{isHorizontal:d,isVertical:f}=t,u=d&&f,{xSnapped:p,ySnapped:g}=n,{minWidth:h,maxWidth:b,minHeight:x,maxHeight:k}=o,{x:m,y:v,width:_,height:N,aspectRatio:A}=e,E=Math.floor(d?p-e.pointerX:0),I=Math.floor(f?g-e.pointerY:0),q=_+(l?-E:E),R=N+(c?-I:I),z=-i[0]*_,B=-i[1]*N,S=mi(q,h,b),M=mi(R,x,k);if(s){let L=0,P=0;l&&E<0?L=Gt(m+E+z,s[0][0]):!l&&E>0&&(L=Zt(m+q+z,s[1][0])),c&&I<0?P=Gt(v+I+B,s[0][1]):!c&&I>0&&(P=Zt(v+R+B,s[1][1])),S=Math.max(S,L),M=Math.max(M,P)}if(a){let L=0,P=0;l&&E>0?L=Zt(m+E,a[0][0]):!l&&E<0&&(L=Gt(m+q,a[1][0])),c&&I>0?P=Zt(v+I,a[0][1]):!c&&I<0&&(P=Gt(v+R,a[1][1])),S=Math.max(S,L),M=Math.max(M,P)}if(r){if(d){let L=mi(q/A,x,k)*A;if(S=Math.max(S,L),s){let P=0;!l&&!c||l&&!c&&u?P=Zt(v+B+q/A,s[1][1])*A:P=Gt(v+B+(l?E:-E)/A,s[0][1])*A,S=Math.max(S,P)}if(a){let P=0;!l&&!c||l&&!c&&u?P=Gt(v+q/A,a[1][1])*A:P=Zt(v+(l?E:-E)/A,a[0][1])*A,S=Math.max(S,P)}}if(f){let L=mi(R*A,h,b)/A;if(M=Math.max(M,L),s){let P=0;!l&&!c||c&&!l&&u?P=Zt(m+R*A+z,s[1][0])/A:P=Gt(m+(c?I:-I)*A+z,s[0][0])/A,M=Math.max(M,P)}if(a){let P=0;!l&&!c||c&&!l&&u?P=Gt(m+R*A,a[1][0])/A:P=Zt(m+(c?I:-I)*A,a[0][0])/A,M=Math.max(M,P)}}}I=I+(I<0?M:-M),E=E+(E<0?S:-S),r&&(u?q>R*A?I=(yu(l,c)?-E:E)/A:E=(yu(l,c)?-I:I)*A:d?(I=E/A,c=l):(E=I*A,l=c));let C=l?m+E:m,T=c?v+I:v;return{width:_+(l?-E:E),height:N+(c?-I:I),x:i[0]*E*(l?-1:1)+C,y:i[1]*I*(c?-1:1)+T}}var Wu={width:0,height:0,x:0,y:0},Wy={...Wu,pointerX:0,pointerY:0,aspectRatio:1};function Uy(e,t,n){let o=t.position.x+e.position.x,r=t.position.y+e.position.y,i=e.measured.width??0,s=e.measured.height??0,a=n[0]*i,l=n[1]*s;return[[o-a,r-l],[o+i-a,r+s-l]]}function Uu({domNode:e,nodeId:t,getStoreItems:n,onChange:o,onEnd:r}){let i=Le(e),s={controlDirection:gu("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:c,boundaries:d,keepAspectRatio:f,resizeDirection:u,onResizeStart:p,onResize:g,onResizeEnd:h,shouldResize:b}){let x={...Wu},k={...Wy};s={boundaries:d,resizeDirection:u,keepAspectRatio:f,controlDirection:gu(c)};let m,v=null,_=[],N,A,E,I=Xs().on("start",q=>{let{nodeLookup:R,transform:z,snapGrid:B,snapToGrid:S,nodeOrigin:M,paneDomNode:C}=n();if(m=R.get(t),!m)return;v=C?.getBoundingClientRect()??null;let{xSnapped:T,ySnapped:L}=qo(q.sourceEvent,{transform:z,snapGrid:B,snapToGrid:S,containerBounds:v});x={width:m.measured.width??0,height:m.measured.height??0,x:m.position.x??0,y:m.position.y??0},k={...x,pointerX:T,pointerY:L,aspectRatio:x.width/x.height},N=void 0,A=wn(m.extent)?m.extent:void 0,m.parentId&&(m.extent==="parent"||m.expandParent)&&(N=R.get(m.parentId)),N&&m.extent==="parent"&&(A=[[0,0],[N.measured.width,N.measured.height]]),_=[],E=void 0;for(let[P,V]of R)if(V.parentId===t&&(_.push({id:P,position:{...V.position},extent:V.extent}),V.extent==="parent"||V.expandParent)){let F=Uy(V,m,V.origin??M);E?E=[[Math.min(F[0][0],E[0][0]),Math.min(F[0][1],E[0][1])],[Math.max(F[1][0],E[1][0]),Math.max(F[1][1],E[1][1])]]:E=F}p?.(q,{...x})}).on("drag",q=>{let{transform:R,snapGrid:z,snapToGrid:B,nodeOrigin:S}=n(),M=qo(q.sourceEvent,{transform:R,snapGrid:z,snapToGrid:B,containerBounds:v}),C=[];if(!m)return;let{x:T,y:L,width:P,height:V}=x,F={},W=m.origin??S,{width:ne,height:X,x:se,y:ce}=Yy(k,s.controlDirection,M,s.boundaries,s.keepAspectRatio,W,A,E),ie=ne!==P,H=X!==V,Z=se!==T&&ie,ae=ce!==L&&H;if(!Z&&!ae&&!ie&&!H)return;let le={prevValues:{...x},startX:k.x,startY:k.y,childNodes:_.map(re=>({...re,position:{...re.position}}))};if((Z||ae||W[0]===1||W[1]===1)&&(F.x=Z?se:x.x,F.y=ae?ce:x.y,x.x=F.x,x.y=F.y,_.length>0)){let re=se-T,me=ce-L;for(let Ae of _)Ae.position={x:Ae.position.x-re+W[0]*(ne-P),y:Ae.position.y-me+W[1]*(X-V)},C.push(Ae)}if((ie||H)&&(F.width=ie&&(!s.resizeDirection||s.resizeDirection==="horizontal")?ne:x.width,F.height=H&&(!s.resizeDirection||s.resizeDirection==="vertical")?X:x.height,x.width=F.width,x.height=F.height),N&&m.expandParent){let re=W[0]*(F.width??0);F.x&&F.x<re&&(x.x=re,k.x=k.x-(F.x-re));let me=W[1]*(F.height??0);F.y&&F.y<me&&(x.y=me,k.y=k.y-(F.y-me))}let J=qy({width:x.width,prevWidth:P,height:x.height,prevHeight:V,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),oe={...x,direction:J};if(b?.(q,oe)===!1){x=le.prevValues,k.x=le.startX,k.y=le.startY,_.forEach((re,me)=>{re.position=le.childNodes[me].position});return}g?.(q,oe),o(F,C)}).on("end",q=>{h?.(q,{...x}),r?.({...x})});i.call(I)}function l(){i.on(".drag",null)}return{update:a,destroy:l}}var sd=ls(require("react"),1),ad=ls(td(),1);var od={},nd=e=>{let t,n=new Set,o=(d,f)=>{let u=typeof d=="function"?d(t):d;if(!Object.is(u,t)){let p=t;t=f??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(g=>g(t,p))}},r=()=>t,l={setState:o,getState:r,getInitialState:()=>c,subscribe:d=>(n.add(d),()=>n.delete(d)),destroy:()=>{(od.env?od.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(o,r,l);return l},rd=e=>e?nd(e):nd;var{useDebugValue:d0}=sd.default,{useSyncExternalStoreWithSelector:f0}=ad.default,p0=e=>e;function Za(e,t=p0,n){let o=f0(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return d0(o),o}var id=(e,t)=>{let n=rd(e),o=(r,i=t)=>Za(n,r,i);return Object.assign(o,n),o},ld=(e,t)=>e?id(e,t):id;function ve(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[o,r]of e)if(!Object.is(r,t.get(o)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let o of e)if(!t.has(o))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let o of n)if(!Object.prototype.hasOwnProperty.call(t,o)||!Object.is(e[o],t[o]))return!1;return!0}var h0=require("react-dom"),Pi=(0,D.createContext)(null),m0=Pi.Provider,$d=je.error001("react");function he(e,t){let n=(0,D.useContext)(Pi);if(n===null)throw new Error($d);return Za(n,e,t)}function xe(){let e=(0,D.useContext)(Pi);if(e===null)throw new Error($d);return(0,D.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var cd={display:"none"},g0={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},Ld="react-flow__node-desc",Rd="react-flow__edge-desc",y0="react-flow__aria-live",b0=e=>e.ariaLiveMessage,w0=e=>e.ariaLabelConfig;function x0({rfId:e}){let t=he(b0);return(0,$.jsx)("div",{id:`${y0}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:g0,children:t})}function v0({rfId:e,disableKeyboardA11y:t}){let n=he(w0);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("div",{id:`${Ld}-${e}`,style:cd,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,$.jsx)("div",{id:`${Rd}-${e}`,style:cd,children:n["edge.a11yDescription.default"]}),!t&&(0,$.jsx)(x0,{rfId:e})]})}var $i=(0,D.forwardRef)(({position:e="top-left",children:t,className:n,style:o,...r},i)=>{let s=`${e}`.split("-");return(0,$.jsx)("div",{className:Ne(["react-flow__panel",n,...s]),style:o,ref:i,...r,children:t})});$i.displayName="Panel";var ud="https://reactflow.dev?utm_source=attribution";function S0({proOptions:e,position:t="bottom-right"}){return(0,D.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,$.jsx)($i,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${ud}`,children:(0,$.jsx)("a",{href:ud,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var k0=e=>{let t=[],n=[];for(let[,o]of e.nodeLookup)o.selected&&t.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&n.push(o);return{selectedNodes:t,selectedEdges:n}},Ti=e=>e.id;function N0(e,t){return ve(e.selectedNodes.map(Ti),t.selectedNodes.map(Ti))&&ve(e.selectedEdges.map(Ti),t.selectedEdges.map(Ti))}function _0({onSelectionChange:e}){let t=xe(),{selectedNodes:n,selectedEdges:o}=he(k0,N0);return(0,D.useEffect)(()=>{let r={nodes:n,edges:o};e?.(r),t.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[n,o,e]),null}var E0=e=>!!e.onSelectionChangeHandlers;function C0({onSelectionChange:e}){let t=he(E0);return e||t?(0,$.jsx)(_0,{onSelectionChange:e}):null}var Hd=[0,0],A0={x:0,y:0,zoom:1},M0=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],dd=[...M0,"rfId"],I0=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),fd={translateExtent:Zn,nodeOrigin:Hd,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function T0(e){let{setNodes:t,setEdges:n,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:s,reset:a,setDefaultNodesAndEdges:l}=he(I0,ve),c=xe();(0,D.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{d.current=fd,a()}),[]);let d=(0,D.useRef)(fd);return(0,D.useEffect)(()=>{for(let f of dd){let u=e[f],p=d.current[f];u!==p&&(typeof e[f]>"u"||(f==="nodes"?t(u):f==="edges"?n(u):f==="minZoom"?o(u):f==="maxZoom"?r(u):f==="translateExtent"?i(u):f==="nodeExtent"?s(u):f==="ariaLabelConfig"?c.setState({ariaLabelConfig:_u(u)}):f==="fitView"?c.setState({fitViewQueued:u}):f==="fitViewOptions"?c.setState({fitViewOptions:u}):c.setState({[f]:u})))}d.current=e},dd.map(f=>e[f])),null}function pd(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function O0(e){let[t,n]=(0,D.useState)(e==="system"?null:e);return(0,D.useEffect)(()=>{if(e!=="system"){n(e);return}let o=pd(),r=()=>n(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),t!==null?t:pd()?.matches?"dark":"light"}var hd=typeof document<"u"?document:null;function Xo(e=null,t={target:hd,actInsideInputWithModifier:!0}){let[n,o]=(0,D.useState)(!1),r=(0,D.useRef)(!1),i=(0,D.useRef)(new Set([])),[s,a]=(0,D.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(f=>typeof f=="string").map(f=>f.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),d=c.reduce((f,u)=>f.concat(...u),[]);return[c,d]}return[[],[]]},[e]);return(0,D.useEffect)(()=>{let l=t?.target??hd,c=t?.actInsideInputWithModifier??!0;if(e!==null){let d=p=>{if(r.current=p.ctrlKey||p.metaKey||p.shiftKey||p.altKey,(!r.current||r.current&&!c)&&Fa(p))return!1;let h=gd(p.code,a);if(i.current.add(p[h]),md(s,i.current,!1)){let b=p.composedPath?.()?.[0]||p.target,x=b?.nodeName==="BUTTON"||b?.nodeName==="A";t.preventDefault!==!1&&(r.current||!x)&&p.preventDefault(),o(!0)}},f=p=>{let g=gd(p.code,a);md(s,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(p[g]),p.key==="Meta"&&i.current.clear(),r.current=!1},u=()=>{i.current.clear(),o(!1)};return l?.addEventListener("keydown",d),l?.addEventListener("keyup",f),window.addEventListener("blur",u),window.addEventListener("contextmenu",u),()=>{l?.removeEventListener("keydown",d),l?.removeEventListener("keyup",f),window.removeEventListener("blur",u),window.removeEventListener("contextmenu",u)}}},[e,o]),n}function md(e,t,n){return e.filter(o=>n||o.length===t.size).some(o=>o.every(r=>t.has(r)))}function gd(e,t){return t.includes(e)?"code":"key"}var D0=()=>{let e=xe();return(0,D.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[o,r,i],panZoom:s}=e.getState();return s?(await s.setViewport({x:t.x??o,y:t.y??r,zoom:t.zoom??i},n),!0):!1},getViewport:()=>{let[t,n,o]=e.getState().transform;return{x:t,y:n,zoom:o}},setCenter:async(t,n,o)=>e.getState().setCenter(t,n,o),fitBounds:async(t,n)=>{let{width:o,height:r,minZoom:i,maxZoom:s,panZoom:a}=e.getState(),l=Uo(t,o,r,i,s,n?.padding??.1);return a?(await a.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:s}=e.getState();if(!s)return t;let{x:a,y:l}=s.getBoundingClientRect(),c={x:t.x-a,y:t.y-l},d=n.snapGrid??r,f=n.snapToGrid??i;return to(c,o,f,d)},flowToScreenPosition:t=>{let{transform:n,domNode:o}=e.getState();if(!o)return t;let{x:r,y:i}=o.getBoundingClientRect(),s=bn(t,n);return{x:s.x+r,y:s.y+i}}}),[])};function zd(e,t){let n=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let s=o.get(i.id);s?s.push(i):o.set(i.id,[i])}for(let i of t){let s=o.get(i.id);if(!s){n.push(i);continue}if(s[0].type==="remove")continue;if(s[0].type==="replace"){n.push({...s[0].item});continue}let a={...i};for(let l of s)P0(l,a);n.push(a)}return r.length&&r.forEach(i=>{i.index!==void 0?n.splice(i.index,0,{...i.item}):n.push({...i.item})}),n}function P0(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function Bd(e,t){return zd(e,t)}function Vd(e,t){return zd(e,t)}function xn(e,t){return{id:e,type:"select",selected:t}}function ro(e,t=new Set){let n=[];for(let[o,r]of e){let i=t.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&n.push(xn(r.id,i))}return n}function yd({items:e=[],lookup:t}){let n=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let s=t.get(i.id),a=s?.internals?.userNode??s;a!==void 0&&a!==i&&n.push({id:i.id,item:i,type:"replace"}),a===void 0&&n.push({item:i,type:"add",index:r})}for(let[r]of t)o.get(r)===void 0&&n.push({id:r,type:"remove"});return n}function bd(e){return{id:e.id,type:"remove"}}var $0=La("React Flow","https://reactflow.dev/");function tl(e,t,n={}){return Au(e,t,{...n,onError:n.onError??$0})}var wd=e=>bu(e),L0=e=>Ia(e);function Fd(e){return(0,D.forwardRef)(e)}var Kd=typeof window<"u"?D.useLayoutEffect:D.useEffect;function xd(e){let[t,n]=(0,D.useState)(BigInt(0)),[o]=(0,D.useState)(()=>R0(()=>n(r=>r+BigInt(1))));return Kd(()=>{let r=o.get();r.length&&(e(r),o.reset())},[t]),o}function R0(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var qd=(0,D.createContext)(null);function H0({children:e}){let t=xe(),n=(0,D.useCallback)(a=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:d,onNodesChange:f,nodeLookup:u,fitViewQueued:p,onNodesChangeMiddlewareMap:g}=t.getState(),h=l;for(let x of a)h=typeof x=="function"?x(h):x;let b=yd({items:h,lookup:u});for(let x of g.values())b=x(b);d&&c(h),b.length>0?f?.(b):p&&window.requestAnimationFrame(()=>{let{fitViewQueued:x,nodes:k,setNodes:m}=t.getState();x&&m(k)})},[]),o=xd(n),r=(0,D.useCallback)(a=>{let{edges:l=[],setEdges:c,hasDefaultEdges:d,onEdgesChange:f,edgeLookup:u}=t.getState(),p=l;for(let g of a)p=typeof g=="function"?g(p):g;d?c(p):f&&f(yd({items:p,lookup:u}))},[]),i=xd(r),s=(0,D.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,$.jsx)(qd.Provider,{value:s,children:e})}function z0(){let e=(0,D.useContext)(qd);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var B0=e=>!!e.panZoom;function Go(){let e=D0(),t=xe(),n=z0(),o=he(B0),r=(0,D.useMemo)(()=>{let i=f=>t.getState().nodeLookup.get(f),s=f=>{n.nodeQueue.push(f)},a=f=>{n.edgeQueue.push(f)},l=f=>{let{nodeLookup:u,nodeOrigin:p}=t.getState(),g=wd(f)?f:u.get(f.id),h=g.parentId?Ha(g.position,g.measured,g.parentId,u,p):g.position,b={...g,position:h,width:g.measured?.width??g.width,height:g.measured?.height??g.height};return Qn(b,g.parentId?void 0:p)},c=(f,u,p={replace:!1})=>{s(g=>g.map(h=>{if(h.id===f){let b=typeof u=="function"?u(h):u;return p.replace&&wd(b)?b:{...h,...b}}return h}))},d=(f,u,p={replace:!1})=>{a(g=>g.map(h=>{if(h.id===f){let b=typeof u=="function"?u(h):u;return p.replace&&L0(b)?b:{...h,...b}}return h}))};return{getNodes:()=>t.getState().nodes.map(f=>({...f})),getNode:f=>i(f)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:f=[]}=t.getState();return f.map(u=>({...u}))},getEdge:f=>t.getState().edgeLookup.get(f),setNodes:s,setEdges:a,addNodes:f=>{let u=Array.isArray(f)?f:[f];n.nodeQueue.push(p=>[...p,...u])},addEdges:f=>{let u=Array.isArray(f)?f:[f];n.edgeQueue.push(p=>[...p,...u])},toObject:()=>{let{nodes:f=[],edges:u=[],transform:p}=t.getState(),[g,h,b]=p;return{nodes:f.map(x=>({...x})),edges:u.map(x=>({...x})),viewport:{x:g,y:h,zoom:b}}},deleteElements:async({nodes:f=[],edges:u=[]})=>{let{nodes:p,edges:g,onNodesDelete:h,onEdgesDelete:b,triggerNodeChanges:x,triggerEdgeChanges:k,onDelete:m,onBeforeDelete:v}=t.getState(),{nodes:_,edges:N}=await vu({nodesToRemove:f,edgesToRemove:u,nodes:p,edges:g,onBeforeDelete:v}),A=N.length>0,E=_.length>0;if(A){let I=N.map(bd);b?.(N),k(I)}if(E){let I=_.map(bd);h?.(_),x(I)}return(E||A)&&m?.({nodes:_,edges:N}),{deletedNodes:_,deletedEdges:N}},getIntersectingNodes:(f,u=!0,p)=>{let g=$a(f),h=g?f:l(f),b=p!==void 0;if(!h)return[];let{nodeOrigin:x}=t.getState();return(p||t.getState().nodes).filter(k=>{let m=t.getState().nodeLookup.get(k.id);if(m&&!g&&(k.id===f.id||!m.internals.positionAbsolute))return!1;let v=Qn(b?k:m,x),_=Wo(v,h);return u&&_>0||_>=v.width*v.height||_>=h.width*h.height})},isNodeIntersecting:(f,u,p=!0)=>{let h=$a(f)?f:l(f);if(!h)return!1;let b=Wo(h,u);return p&&b>0||b>=u.width*u.height||b>=h.width*h.height},updateNode:c,updateNodeData:(f,u,p={replace:!1})=>{c(f,g=>{let h=typeof u=="function"?u(g):u;return p.replace?{...g,data:h}:{...g,data:{...g.data,...h}}},p)},updateEdge:d,updateEdgeData:(f,u,p={replace:!1})=>{d(f,g=>{let h=typeof u=="function"?u(g):u;return p.replace?{...g,data:h}:{...g,data:{...g.data,...h}}},p)},getNodesBounds:f=>{let{nodeLookup:u,nodeOrigin:p}=t.getState();return Oa(f,{nodeLookup:u,nodeOrigin:p})},getHandleConnections:({type:f,id:u,nodeId:p})=>Array.from(t.getState().connectionLookup.get(`${p}-${f}${u?`-${u}`:""}`)?.values()??[]),getNodeConnections:({type:f,handleId:u,nodeId:p})=>Array.from(t.getState().connectionLookup.get(`${p}${f?u?`-${f}-${u}`:`-${f}`:""}`)?.values()??[]),fitView:async f=>{let u=t.getState().fitViewResolver??Nu();return t.setState({fitViewQueued:!0,fitViewOptions:f,fitViewResolver:u}),n.nodeQueue.push(p=>[...p]),u.promise}}},[]);return(0,D.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var vd=e=>e.selected,V0=typeof window<"u"?window:void 0;function F0({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=xe(),{deleteElements:o}=Go(),r=Xo(e,{actInsideInputWithModifier:!1}),i=Xo(t,{target:V0});(0,D.useEffect)(()=>{if(r){let{edges:s,nodes:a}=n.getState();o({nodes:a.filter(vd),edges:s.filter(vd)}),n.setState({nodesSelectionActive:!1})}},[r]),(0,D.useEffect)(()=>{n.setState({multiSelectionActive:i})},[i])}function K0(e){let t=xe();(0,D.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=vi(e.current);(o.height===0||o.width===0)&&t.getState().onError?.("004",je.error004()),t.setState({width:o.width||500,height:o.height||500})};if(e.current){n(),window.addEventListener("resize",n);let o=new ResizeObserver(()=>n());return o.observe(e.current),()=>{window.removeEventListener("resize",n),o.disconnect()}}},[])}var Li={position:"absolute",width:"100%",height:"100%",top:0,left:0},q0=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function Y0({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:s=zt.Free,zoomOnDoubleClick:a=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:d,minZoom:f,maxZoom:u,zoomActivationKeyCode:p,preventScrolling:g=!0,children:h,noWheelClassName:b,noPanClassName:x,onViewportChange:k,isControlledViewport:m,paneClickDistance:v,selectionOnDrag:_}){let N=xe(),A=(0,D.useRef)(null),{userSelectionActive:E,lib:I,connectionInProgress:q}=he(q0,ve),R=Xo(p),z=(0,D.useRef)();K0(A);let B=(0,D.useCallback)(S=>{k?.({x:S[0],y:S[1],zoom:S[2]}),m||N.setState({transform:S})},[k,m]);return(0,D.useEffect)(()=>{if(A.current){z.current=Yu({domNode:A.current,minZoom:f,maxZoom:u,translateExtent:d,viewport:c,onDraggingChange:T=>N.setState(L=>L.paneDragging===T?L:{paneDragging:T}),onPanZoomStart:(T,L)=>{let{onViewportChangeStart:P,onMoveStart:V}=N.getState();V?.(T,L),P?.(L)},onPanZoom:(T,L)=>{let{onViewportChange:P,onMove:V}=N.getState();V?.(T,L),P?.(L)},onPanZoomEnd:(T,L)=>{let{onViewportChangeEnd:P,onMoveEnd:V}=N.getState();V?.(T,L),P?.(L)}});let{x:S,y:M,zoom:C}=z.current.getViewport();return N.setState({panZoom:z.current,transform:[S,M,C],domNode:A.current.closest(".react-flow")}),()=>{z.current?.destroy()}}},[]),(0,D.useEffect)(()=>{z.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:s,zoomOnDoubleClick:a,panOnDrag:l,zoomActivationKeyPressed:R,preventScrolling:g,noPanClassName:x,userSelectionActive:E,noWheelClassName:b,lib:I,onTransformChange:B,connectionInProgress:q,selectionOnDrag:_,paneClickDistance:v})},[e,t,n,o,r,i,s,a,l,R,g,x,E,b,I,B,q,_,v]),(0,$.jsx)("div",{className:"react-flow__renderer",ref:A,style:Li,children:h})}var W0=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function U0(){let{userSelectionActive:e,userSelectionRect:t}=he(W0,ve);return e&&t?(0,$.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var Ja=(e,t)=>n=>{n.target===t.current&&e?.(n)},j0=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function X0({isSelecting:e,selectionKeyPressed:t,selectionMode:n=gn.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:s,onSelectionStart:a,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:d,onPaneScroll:f,onPaneMouseEnter:u,onPaneMouseMove:p,onPaneMouseLeave:g,children:h}){let b=(0,D.useRef)(0),x=xe(),{userSelectionActive:k,elementsSelectable:m,dragging:v,panBy:_,autoPanSpeed:N}=he(j0,ve),A=m&&(e||k),E=(0,D.useRef)(null),I=(0,D.useRef)(),q=(0,D.useRef)(new Set),R=(0,D.useRef)(new Set),z=(0,D.useRef)(!1),B=(0,D.useRef)(!1),S=(0,D.useRef)({x:0,y:0}),M=(0,D.useRef)(!1),C=H=>{if(B.current||z.current||x.getState().connection.inProgress){B.current=!1,z.current=!1;return}let{connectionClickStartHandle:Z,connection:ae,onClickConnectEnd:le,resetSelectedElements:J}=x.getState();if(Z){let oe=structuredClone(ae);delete oe.inProgress,oe.toPosition=oe.toHandle?oe.toHandle.position:null,le?.(H.nativeEvent,oe),x.setState({connectionClickStartHandle:null})}c?.(H),J(),x.setState({nodesSelectionActive:!1})},T=H=>{if(Array.isArray(o)&&o?.includes(2)){H.preventDefault();return}d?.(H)},L=f?H=>f(H):void 0,P=H=>{B.current&&(H.stopPropagation(),B.current=!1)},V=H=>{if(H.pointerType==="touch"&&o!==!1&&!t)return;let{domNode:Z,transform:ae}=x.getState();if(I.current=Z?.getBoundingClientRect(),!I.current)return;let le=H.target===E.current;if(!le&&!!H.target.closest(".nokey")||!e||!(s&&le||t)||H.button!==0||!H.isPrimary)return;H.target?.setPointerCapture?.(H.pointerId),B.current=!1;let{x:ue,y:re}=Qe(H.nativeEvent,I.current),me=to({x:ue,y:re},ae);x.setState({userSelectionRect:{width:0,height:0,startX:me.x,startY:me.y,x:ue,y:re}}),le||(H.stopPropagation(),H.preventDefault())};function F(H,Z){let{userSelectionRect:ae}=x.getState();if(!ae)return;let{transform:le,nodeLookup:J,edgeLookup:oe,connectionLookup:ue,triggerNodeChanges:re,triggerEdgeChanges:me,defaultEdgeOptions:Ae}=x.getState(),Xe={x:ae.startX,y:ae.startY},{x:Ke,y:qe}=bn(Xe,le),Ye={startX:Xe.x,startY:Xe.y,x:H<Ke?H:Ke,y:Z<qe?Z:qe,width:Math.abs(H-Ke),height:Math.abs(Z-qe)},ye=q.current,mt=R.current;q.current=new Set(yi(J,Ye,le,n===gn.Partial,!0).map(ze=>ze.id)),R.current=new Set;let gt=Ae?.selectable??!0;for(let ze of q.current){let Re=ue.get(ze);if(Re)for(let{edgeId:Te}of Re.values()){let _e=oe.get(Te);_e&&(_e.selectable??gt)&&R.current.add(Te)}}if(!za(ye,q.current)){let ze=ro(J,q.current);re(ze)}if(!za(mt,R.current)){let ze=ro(oe,R.current);me(ze)}x.setState({userSelectionRect:Ye,userSelectionActive:!0,nodesSelectionActive:!1})}function W(){if(!r||!I.current)return;let[H,Z]=bi(S.current,I.current,N);_({x:H,y:Z}).then(ae=>{if(!B.current||!ae){b.current=requestAnimationFrame(W);return}let{x:le,y:J}=S.current;F(le,J),b.current=requestAnimationFrame(W)})}let ne=()=>{cancelAnimationFrame(b.current),b.current=0,M.current=!1};(0,D.useEffect)(()=>()=>ne(),[]);let X=H=>{let{userSelectionRect:Z,transform:ae,resetSelectedElements:le}=x.getState();if(!I.current||!Z)return;let{x:J,y:oe}=Qe(H.nativeEvent,I.current);S.current={x:J,y:oe};let ue=bn({x:Z.startX,y:Z.startY},ae);if(!B.current){let re=t?0:i;if(Math.hypot(J-ue.x,oe-ue.y)<=re)return;le(),a?.(H)}B.current=!0,M.current||(W(),M.current=!0),F(J,oe)},se=H=>{if(!A){H.target===E.current&&x.getState().connection.inProgress&&(z.current=!0);return}H.button===0&&(H.target?.releasePointerCapture?.(H.pointerId),!k&&H.target===E.current&&x.getState().userSelectionRect&&C?.(H),x.setState({userSelectionActive:!1,userSelectionRect:null}),B.current&&(l?.(H),x.setState({nodesSelectionActive:q.current.size>0})),ne())},ce=H=>{H.target?.releasePointerCapture?.(H.pointerId),ne()},ie=o===!0||Array.isArray(o)&&o.includes(0);return(0,$.jsxs)("div",{className:Ne(["react-flow__pane",{draggable:ie,dragging:v,selection:e}]),onClick:A?void 0:Ja(C,E),onContextMenu:Ja(T,E),onWheel:Ja(L,E),onPointerEnter:A?void 0:u,onPointerMove:A?X:p,onPointerUp:se,onPointerCancel:A?ce:void 0,onPointerDownCapture:A?V:void 0,onClickCapture:A?P:void 0,onPointerLeave:g,ref:E,style:Li,children:[h,(0,$.jsx)(U0,{})]})}function el({id:e,store:t,unselect:n=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:s,nodeLookup:a,onError:l}=t.getState(),c=a.get(e);if(!c){l?.("012",je.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&s)&&(i({nodes:[c],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function Yd({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:s}){let a=xe(),[l,c]=(0,D.useState)(!1),d=(0,D.useRef)();return(0,D.useEffect)(()=>{if(!t)return d.current=Ru({getStoreItems:()=>a.getState(),onNodeMouseDown:f=>{el({id:f,store:a,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{d.current?.destroy(),d.current=void 0}},[t,a,e]),(0,D.useEffect)(()=>{t||!e.current||!d.current||d.current.update({noDragClassName:n,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:s})},[n,o,t,i,e,r,s]),l}var G0=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function Wd(){let e=xe();return(0,D.useCallback)(n=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:s,onError:a,updateNodePositions:l,nodeLookup:c,nodeOrigin:d}=e.getState(),f=new Map,u=G0(s),p=r?i[0]:5,g=r?i[1]:5,h=n.direction.x*p*n.factor,b=n.direction.y*g*n.factor;for(let[,x]of c){if(!u(x))continue;let k={x:x.internals.positionAbsolute.x+h,y:x.internals.positionAbsolute.y+b};r&&(k=eo(k,i));let{position:m,positionAbsolute:v}=Da({nodeId:x.id,nextPosition:k,nodeLookup:c,nodeExtent:o,nodeOrigin:d,onError:a});x.position=m,x.internals.positionAbsolute=v,f.set(x.id,x)}l(f)},[])}var nl=(0,D.createContext)(null),Z0=nl.Provider;nl.Consumer;var Ud=()=>(0,D.useContext)(nl),J0=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),jd=(0,D.createContext)(null);function Q0({children:e}){let t=he(J0,ve);return(0,$.jsx)(jd.Provider,{value:t,children:e})}function eb(){let e=(0,D.useContext)(jd);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var tb={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},nb=(e,t,n)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:s}=o,{fromHandle:a,toHandle:l,isValid:c}=s;if(!a&&!r)return tb;let d=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:a?.nodeId===e&&a?.id===t&&a?.type===n,connectingTo:d,clickConnecting:r?.nodeId===e&&r?.id===t&&r?.type===n,isPossibleEndHandle:i===Qt.Strict?a?.type!==n:e!==a?.nodeId||t!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:d&&c}};function ob({type:e="source",position:t=te.Top,isValidConnection:n,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:s,onConnect:a,children:l,className:c,onMouseDown:d,onTouchStart:f,...u},p){let g=s||null,h=e==="target",b=xe(),x=Ud(),{connectOnClick:k,noPanClassName:m,rfId:v}=eb(),{connectingFrom:_,connectingTo:N,clickConnecting:A,isPossibleEndHandle:E,connectionInProcess:I,clickConnectionInProcess:q,valid:R}=he(nb(x,g,e),ve);x||b.getState().onError?.("010",je.error010());let z=M=>{let{defaultEdgeOptions:C,onConnect:T,hasDefaultEdges:L}=b.getState(),P={...C,...M};if(L){let{edges:V,setEdges:F,onError:W}=b.getState();F(tl(P,V,{onError:W}))}T?.(P),a?.(P)},B=M=>{if(!x)return;let C=Ka(M.nativeEvent);if(r&&(C&&M.button===0||!C)){let T=b.getState();Ai.onPointerDown(M.nativeEvent,{handleDomNode:M.currentTarget,autoPanOnConnect:T.autoPanOnConnect,connectionMode:T.connectionMode,connectionRadius:T.connectionRadius,domNode:T.domNode,nodeLookup:T.nodeLookup,lib:T.lib,isTarget:h,handleId:g,nodeId:x,flowId:T.rfId,panBy:T.panBy,cancelConnection:T.cancelConnection,onConnectStart:T.onConnectStart,onConnectEnd:(...L)=>b.getState().onConnectEnd?.(...L),updateConnection:T.updateConnection,onConnect:z,isValidConnection:n||((...L)=>b.getState().isValidConnection?.(...L)??!0),getTransform:()=>b.getState().transform,getFromHandle:()=>b.getState().connection.fromHandle,autoPanSpeed:T.autoPanSpeed,dragThreshold:T.connectionDragThreshold})}C?d?.(M):f?.(M)},S=M=>{let{onClickConnectStart:C,onClickConnectEnd:T,connectionClickStartHandle:L,connectionMode:P,isValidConnection:V,lib:F,rfId:W,nodeLookup:ne,connection:X}=b.getState();if(!x||!L&&!r)return;if(!L){C?.(M.nativeEvent,{nodeId:x,handleId:g,handleType:e}),b.setState({connectionClickStartHandle:{nodeId:x,type:e,id:g}});return}let se=Va(M.target),ce=n||V,{connection:ie,isValid:H}=Ai.isValid(M.nativeEvent,{handle:{nodeId:x,id:g,type:e},connectionMode:P,fromNodeId:L.nodeId,fromHandleId:L.id||null,fromType:L.type,isValidConnection:ce,flowId:W,doc:se,lib:F,nodeLookup:ne});H&&ie&&z(ie);let Z=structuredClone(X);delete Z.inProgress,Z.toPosition=Z.toHandle?Z.toHandle.position:null,T?.(M,Z),b.setState({connectionClickStartHandle:null})};return(0,$.jsx)("div",{"data-handleid":g,"data-nodeid":x,"data-handlepos":t,"data-id":`${v}-${x}-${g}-${e}`,className:Ne(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",m,c,{source:!h,target:h,connectable:o,connectablestart:r,connectableend:i,clickconnecting:A,connectingfrom:_,connectingto:N,valid:R,connectionindicator:o&&(!I||E)&&(I||q?i:r)}]),onMouseDown:B,onTouchStart:B,onClick:k?S:void 0,ref:p,...u,children:l})}var Bt=(0,D.memo)(Fd(ob));function rb({data:e,isConnectable:t,sourcePosition:n=te.Bottom}){return(0,$.jsxs)($.Fragment,{children:[e?.label,(0,$.jsx)(Bt,{type:"source",position:n,isConnectable:t})]})}function ib({data:e,isConnectable:t,targetPosition:n=te.Top,sourcePosition:o=te.Bottom}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Bt,{type:"target",position:n,isConnectable:t}),e?.label,(0,$.jsx)(Bt,{type:"source",position:o,isConnectable:t})]})}function sb(){return null}function ab({data:e,isConnectable:t,targetPosition:n=te.Top}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Bt,{type:"target",position:n,isConnectable:t}),e?.label]})}var Di={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},Sd={input:rb,default:ib,output:ab,group:sb};function lb(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var cb=e=>{let{width:t,height:n,x:o,y:r}=Jn(e.nodeLookup,{filter:i=>!!i.selected});return{width:Je(t)?t:null,height:Je(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function ub({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let o=xe(),{width:r,height:i,transformString:s,userSelectionActive:a}=he(cb,ve),l=Wd(),c=(0,D.useRef)(null);(0,D.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let d=!a&&r!==null&&i!==null;if(Yd({nodeRef:c,disabled:!d}),!d)return null;let f=e?p=>{let g=o.getState().nodes.filter(h=>h.selected);e(p,g)}:void 0,u=p=>{Object.prototype.hasOwnProperty.call(Di,p.key)&&(p.preventDefault(),l({direction:Di[p.key],factor:p.shiftKey?4:1}))};return(0,$.jsx)("div",{className:Ne(["react-flow__nodesselection","react-flow__container",t]),style:{transform:s},children:(0,$.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:f,tabIndex:n?void 0:-1,onKeyDown:n?void 0:u,style:{width:r,height:i}})})}var kd=typeof window<"u"?window:void 0,db=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Xd({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,paneClickDistance:a,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:d,selectionMode:f,onSelectionStart:u,onSelectionEnd:p,multiSelectionKeyCode:g,panActivationKeyCode:h,zoomActivationKeyCode:b,elementsSelectable:x,zoomOnScroll:k,zoomOnPinch:m,panOnScroll:v,panOnScrollSpeed:_,panOnScrollMode:N,zoomOnDoubleClick:A,panOnDrag:E,autoPanOnSelection:I,defaultViewport:q,translateExtent:R,minZoom:z,maxZoom:B,preventScrolling:S,onSelectionContextMenu:M,noWheelClassName:C,noPanClassName:T,disableKeyboardA11y:L,onViewportChange:P,isControlledViewport:V}){let{nodesSelectionActive:F,userSelectionActive:W}=he(db,ve),ne=Xo(c,{target:kd}),X=Xo(h,{target:kd}),se=X||E,ce=X||v,ie=d&&se!==!0,H=ne||W||ie;return F0({deleteKeyCode:l,multiSelectionKeyCode:g}),(0,$.jsx)(Y0,{onPaneContextMenu:i,elementsSelectable:x,zoomOnScroll:k,zoomOnPinch:m,panOnScroll:ce,panActivationKeyPressed:X,panOnScrollSpeed:_,panOnScrollMode:N,zoomOnDoubleClick:A,panOnDrag:!ne&&se,defaultViewport:q,translateExtent:R,minZoom:z,maxZoom:B,zoomActivationKeyCode:b,preventScrolling:S,noWheelClassName:C,noPanClassName:T,onViewportChange:P,isControlledViewport:V,paneClickDistance:a,selectionOnDrag:ie,children:(0,$.jsxs)(X0,{onSelectionStart:u,onSelectionEnd:p,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,panOnDrag:se,autoPanOnSelection:I,isSelecting:!!H,selectionMode:f,selectionKeyPressed:ne,paneClickDistance:a,selectionOnDrag:ie,children:[e,F&&(0,$.jsx)(ub,{onSelectionContextMenu:M,noPanClassName:T,disableKeyboardA11y:L})]})})}Xd.displayName="FlowRenderer";var fb=(0,D.memo)(Xd),pb=e=>t=>e?yi(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function hb(e){return he((0,D.useCallback)(pb(e),[e]),ve)}var mb=e=>e.updateNodeInternals;function gb(){let e=he(mb),[t]=(0,D.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let o=new Map;n.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,D.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function yb({node:e,nodeType:t,hasDimensions:n,resizeObserver:o}){let r=xe(),i=(0,D.useRef)(null),s=(0,D.useRef)(null),a=(0,D.useRef)(e.sourcePosition),l=(0,D.useRef)(e.targetPosition),c=(0,D.useRef)(t),d=n&&!!e.internals.handleBounds;return(0,D.useEffect)(()=>{i.current&&!e.hidden&&(!d||s.current!==i.current)&&(s.current&&o?.unobserve(s.current),o?.observe(i.current),s.current=i.current)},[d,e.hidden]),(0,D.useEffect)(()=>()=>{s.current&&(o?.unobserve(s.current),s.current=null)},[]),(0,D.useEffect)(()=>{if(i.current){let f=c.current!==t,u=a.current!==e.sourcePosition,p=l.current!==e.targetPosition;(f||u||p)&&(c.current=t,a.current=e.sourcePosition,l.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),i}function bb({id:e,onClick:t,onMouseEnter:n,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:s,nodesDraggable:a,elementsSelectable:l,nodesConnectable:c,nodesFocusable:d,resizeObserver:f,noDragClassName:u,noPanClassName:p,disableKeyboardA11y:g,rfId:h,nodeTypes:b,nodeClickDistance:x,onError:k}){let{node:m,internals:v,isParent:_}=he(H=>{let Z=H.nodeLookup.get(e),ae=H.parentLookup.has(e);return{node:Z,internals:Z.internals,isParent:ae}},ve),N=m.type||"default",A=b?.[N]||Sd[N];A===void 0&&(k?.("003",je.error003(N)),N="default",A=b?.default||Sd.default);let E=!!(m.draggable||a&&typeof m.draggable>"u"),I=!!(m.selectable||l&&typeof m.selectable>"u"),q=!!(m.connectable||c&&typeof m.connectable>"u"),R=!!(m.focusable||d&&typeof m.focusable>"u"),z=xe(),B=Ra(m),S=yb({node:m,nodeType:N,hasDimensions:B,resizeObserver:f}),M=Yd({nodeRef:S,disabled:m.hidden||!E,noDragClassName:u,handleSelector:m.dragHandle,nodeId:e,isSelectable:I,nodeClickDistance:x}),C=Wd();if(m.hidden)return null;let T=et(m),L=lb(m),P=I||E||t||n||o||r,V=n?H=>n(H,{...v.userNode}):void 0,F=o?H=>o(H,{...v.userNode}):void 0,W=r?H=>r(H,{...v.userNode}):void 0,ne=i?H=>i(H,{...v.userNode}):void 0,X=s?H=>s(H,{...v.userNode}):void 0,se=H=>{let{selectNodesOnDrag:Z,nodeDragThreshold:ae}=z.getState();I&&(!Z||!E||ae>0)&&el({id:e,store:z,nodeRef:S}),t&&t(H,{...v.userNode})},ce=H=>{if(!(Fa(H.nativeEvent)||g)){if(Ca.includes(H.key)&&I){let Z=H.key==="Escape";el({id:e,store:z,unselect:Z,nodeRef:S})}else if(E&&m.selected&&Object.prototype.hasOwnProperty.call(Di,H.key)){H.preventDefault();let{ariaLabelConfig:Z}=z.getState();z.setState({ariaLiveMessage:Z["node.a11yDescription.ariaLiveMessage"]({direction:H.key.replace("Arrow","").toLowerCase(),x:~~v.positionAbsolute.x,y:~~v.positionAbsolute.y})}),C({direction:Di[H.key],factor:H.shiftKey?4:1})}}},ie=()=>{if(g||!S.current?.matches(":focus-visible"))return;let{transform:H,width:Z,height:ae,autoPanOnNodeFocus:le,setCenter:J}=z.getState();if(!le)return;yi(new Map([[e,m]]),{x:0,y:0,width:Z,height:ae},H,!0).length>0||J(m.position.x+T.width/2,m.position.y+T.height/2,{zoom:H[2]})};return(0,$.jsx)("div",{className:Ne(["react-flow__node",`react-flow__node-${N}`,{[p]:E},m.className,{selected:m.selected,selectable:I,parent:_,draggable:E,dragging:M}]),ref:S,style:{zIndex:v.z,transform:`translate(${v.positionAbsolute.x}px,${v.positionAbsolute.y}px)`,pointerEvents:P?"all":"none",visibility:B?"visible":"hidden",...m.style,...L},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:V,onMouseMove:F,onMouseLeave:W,onContextMenu:ne,onClick:se,onDoubleClick:X,onKeyDown:R?ce:void 0,tabIndex:R?0:void 0,onFocus:R?ie:void 0,role:m.ariaRole??(R?"group":void 0),"aria-roledescription":"node","aria-describedby":g?void 0:`${Ld}-${h}`,"aria-label":m.ariaLabel,...m.domAttributes,children:(0,$.jsx)(Z0,{value:e,children:(0,$.jsx)(A,{id:e,data:m.data,type:N,positionAbsoluteX:v.positionAbsolute.x,positionAbsoluteY:v.positionAbsolute.y,selected:m.selected??!1,selectable:I,draggable:E,deletable:m.deletable??!0,isConnectable:q,sourcePosition:m.sourcePosition,targetPosition:m.targetPosition,dragging:M,dragHandle:m.dragHandle,zIndex:v.z,parentId:m.parentId,...T})})})}var wb=(0,D.memo)(bb),xb=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Gd(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,onError:r}=he(xb,ve),i=hb(e.onlyRenderVisibleElements),s=gb();return(0,$.jsx)("div",{className:"react-flow__nodes",style:Li,children:i.map(a=>(0,$.jsx)(wb,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:s,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}Gd.displayName="NodeRenderer";var vb=(0,D.memo)(Gd);function Sb(e){return he((0,D.useCallback)(n=>{if(!e)return n.edges.map(r=>r.id);let o=[];if(n.width&&n.height)for(let r of n.edges){let i=n.nodeLookup.get(r.source),s=n.nodeLookup.get(r.target);i&&s&&Cu({sourceNode:i,targetNode:s,width:n.width,height:n.height,transform:n.transform})&&o.push(r.id)}return o},[e]),ve)}var kb=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,$.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},Nb=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,$.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},Nd={[Xn.Arrow]:kb,[Xn.ArrowClosed]:Nb};function _b(e){let t=xe();return(0,D.useMemo)(()=>Object.prototype.hasOwnProperty.call(Nd,e)?Nd[e]:(t.getState().onError?.("009",je.error009(e)),null),[e])}var Eb=({id:e,type:t,color:n,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:s,orient:a="auto-start-reverse"})=>{let l=_b(t);return l?(0,$.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:a,refX:"0",refY:"0",children:(0,$.jsx)(l,{color:n,strokeWidth:s})}):null},Zd=({defaultColor:e,rfId:t})=>{let n=he(i=>i.edges),o=he(i=>i.defaultEdgeOptions),r=(0,D.useMemo)(()=>Iu(n,{id:t,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[n,o,t,e]);return r.length?(0,$.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,$.jsx)("defs",{children:r.map(i=>(0,$.jsx)(Eb,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};Zd.displayName="MarkerDefinitions";var Cb=(0,D.memo)(Zd);function Jd({x:e,y:t,label:n,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:s=[2,4],labelBgBorderRadius:a=2,children:l,className:c,...d}){let[f,u]=(0,D.useState)({x:1,y:0,width:0,height:0}),p=Ne(["react-flow__edge-textwrapper",c]),g=(0,D.useRef)(null);return(0,D.useEffect)(()=>{if(g.current){let h=g.current.getBBox();u({x:h.x,y:h.y,width:h.width,height:h.height})}},[n]),n?(0,$.jsxs)("g",{transform:`translate(${e-f.width/2} ${t-f.height/2})`,className:p,visibility:f.width?"visible":"hidden",...d,children:[r&&(0,$.jsx)("rect",{width:f.width+2*s[0],x:-s[0],y:-s[1],height:f.height+2*s[1],className:"react-flow__edge-textbg",style:i,rx:a,ry:a}),(0,$.jsx)("text",{className:"react-flow__edge-text",y:f.height/2,dy:"0.3em",ref:g,style:o,children:n}),l]}):null}Jd.displayName="EdgeText";var Ab=(0,D.memo)(Jd);function Ri({path:e,labelX:t,labelY:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l,interactionWidth:c=20,...d}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("path",{...d,d:e,fill:"none",className:Ne(["react-flow__edge-path",d.className])}),c?(0,$.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,o&&Je(t)&&Je(n)?(0,$.jsx)(Ab,{x:t,y:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:l}):null]})}function _d({pos:e,x1:t,y1:n,x2:o,y2:r}){return e===te.Left||e===te.Right?[.5*(t+o),n]:[t,.5*(n+r)]}function Qd({sourceX:e,sourceY:t,sourcePosition:n=te.Bottom,targetX:o,targetY:r,targetPosition:i=te.Top}){let[s,a]=_d({pos:n,x1:e,y1:t,x2:o,y2:r}),[l,c]=_d({pos:i,x1:o,y1:r,x2:e,y2:t}),[d,f,u,p]=Si({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:s,sourceControlY:a,targetControlX:l,targetControlY:c});return[`M${e},${t} C${s},${a} ${l},${c} ${o},${r}`,d,f,u,p]}function ef(e){return(0,D.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s,targetPosition:a,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:g,markerEnd:h,markerStart:b,interactionWidth:x})=>{let[k,m,v]=Qd({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a}),_=e.isInternal?void 0:t;return(0,$.jsx)(Ri,{id:_,path:k,labelX:m,labelY:v,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:g,markerEnd:h,markerStart:b,interactionWidth:x})})}var Mb=ef({isInternal:!1}),tf=ef({isInternal:!0});Mb.displayName="SimpleBezierEdge";tf.displayName="SimpleBezierEdgeInternal";function nf(e){return(0,D.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,sourcePosition:p=te.Bottom,targetPosition:g=te.Top,markerEnd:h,markerStart:b,pathOptions:x,interactionWidth:k})=>{let[m,v,_]=jo({sourceX:n,sourceY:o,sourcePosition:p,targetX:r,targetY:i,targetPosition:g,borderRadius:x?.borderRadius,offset:x?.offset,stepPosition:x?.stepPosition}),N=e.isInternal?void 0:t;return(0,$.jsx)(Ri,{id:N,path:m,labelX:v,labelY:_,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:h,markerStart:b,interactionWidth:k})})}var of=nf({isInternal:!1}),rf=nf({isInternal:!0});of.displayName="SmoothStepEdge";rf.displayName="SmoothStepEdgeInternal";function sf(e){return(0,D.memo)(({id:t,...n})=>{let o=e.isInternal?void 0:t;return(0,$.jsx)(of,{...n,id:o,pathOptions:(0,D.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var Ib=sf({isInternal:!1}),af=sf({isInternal:!0});Ib.displayName="StepEdge";af.displayName="StepEdgeInternal";function lf(e){return(0,D.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:p,markerStart:g,interactionWidth:h})=>{let[b,x,k]=Ni({sourceX:n,sourceY:o,targetX:r,targetY:i}),m=e.isInternal?void 0:t;return(0,$.jsx)(Ri,{id:m,path:b,labelX:x,labelY:k,label:s,labelStyle:a,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:p,markerStart:g,interactionWidth:h})})}var Tb=lf({isInternal:!1}),cf=lf({isInternal:!0});Tb.displayName="StraightEdge";cf.displayName="StraightEdgeInternal";function uf(e){return(0,D.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s=te.Bottom,targetPosition:a=te.Top,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:g,markerEnd:h,markerStart:b,pathOptions:x,interactionWidth:k})=>{let[m,v,_]=ki({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a,curvature:x?.curvature}),N=e.isInternal?void 0:t;return(0,$.jsx)(Ri,{id:N,path:m,labelX:v,labelY:_,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:g,markerEnd:h,markerStart:b,interactionWidth:k})})}var Ob=uf({isInternal:!1}),df=uf({isInternal:!0});Ob.displayName="BezierEdge";df.displayName="BezierEdgeInternal";var Ed={default:df,straight:cf,step:af,smoothstep:rf,simplebezier:tf},Cd={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},Db=(e,t,n)=>n===te.Left?e-t:n===te.Right?e+t:e,Pb=(e,t,n)=>n===te.Top?e-t:n===te.Bottom?e+t:e,Ad="react-flow__edgeupdater";function Md({position:e,centerX:t,centerY:n,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:s,type:a}){return(0,$.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:s,className:Ne([Ad,`${Ad}-${a}`]),cx:Db(t,o,e),cy:Pb(n,o,e),r:o,stroke:"transparent",fill:"transparent"})}function $b({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:o,sourceY:r,targetX:i,targetY:s,sourcePosition:a,targetPosition:l,onReconnect:c,onReconnectStart:d,onReconnectEnd:f,setReconnecting:u,setUpdateHover:p}){let g=xe(),h=(v,_)=>{if(v.button!==0)return;let{autoPanOnConnect:N,domNode:A,connectionMode:E,connectionRadius:I,lib:q,onConnectStart:R,cancelConnection:z,nodeLookup:B,rfId:S,panBy:M,updateConnection:C}=g.getState(),T=_.type==="target",L=(F,W)=>{u(!1),f?.(F,n,_.type,W)},P=F=>c?.(n,F),V=(F,W)=>{u(!0),d?.(v,n,_.type),R?.(F,W)};Ai.onPointerDown(v.nativeEvent,{autoPanOnConnect:N,connectionMode:E,connectionRadius:I,domNode:A,handleId:_.id,nodeId:_.nodeId,nodeLookup:B,isTarget:T,edgeUpdaterType:_.type,lib:q,flowId:S,cancelConnection:z,panBy:M,isValidConnection:(...F)=>g.getState().isValidConnection?.(...F)??!0,onConnect:P,onConnectStart:V,onConnectEnd:(...F)=>g.getState().onConnectEnd?.(...F),onReconnectEnd:L,updateConnection:C,getTransform:()=>g.getState().transform,getFromHandle:()=>g.getState().connection.fromHandle,dragThreshold:g.getState().connectionDragThreshold,handleDomNode:v.currentTarget})},b=v=>h(v,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),x=v=>h(v,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),k=()=>p(!0),m=()=>p(!1);return(0,$.jsxs)($.Fragment,{children:[(e===!0||e==="source")&&(0,$.jsx)(Md,{position:a,centerX:o,centerY:r,radius:t,onMouseDown:b,onMouseEnter:k,onMouseOut:m,type:"source"}),(e===!0||e==="target")&&(0,$.jsx)(Md,{position:l,centerX:i,centerY:s,radius:t,onMouseDown:x,onMouseEnter:k,onMouseOut:m,type:"target"})]})}function Lb({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:p,rfId:g,edgeTypes:h,noPanClassName:b,onError:x,disableKeyboardA11y:k}){let m=he(J=>J.edgeLookup.get(e)),v=he(J=>J.defaultEdgeOptions);m=v?{...v,...m}:m;let _=m.type||"default",N=h?.[_]||Ed[_];N===void 0&&(x?.("011",je.error011(_)),_="default",N=h?.default||Ed.default);let A=!!(m.focusable||t&&typeof m.focusable>"u"),E=typeof f<"u"&&(m.reconnectable||n&&typeof m.reconnectable>"u"),I=!!(m.selectable||o&&typeof m.selectable>"u"),q=(0,D.useRef)(null),[R,z]=(0,D.useState)(!1),[B,S]=(0,D.useState)(!1),M=xe(),{zIndex:C=m.zIndex,sourceX:T,sourceY:L,targetX:P,targetY:V,sourcePosition:F,targetPosition:W}=he((0,D.useCallback)(J=>{let oe=J.nodeLookup.get(m.source),ue=J.nodeLookup.get(m.target);if(!oe||!ue)return Cd;let re=Mu({id:e,sourceNode:oe,targetNode:ue,sourceHandle:m.sourceHandle||null,targetHandle:m.targetHandle||null,connectionMode:J.connectionMode,onError:x}),me=Eu({selected:m.selected,zIndex:m.zIndex,sourceNode:oe,targetNode:ue,elevateOnSelect:J.elevateEdgesOnSelect,zIndexMode:J.zIndexMode});return{...re||Cd,zIndex:me}},[m.source,m.target,m.sourceHandle,m.targetHandle,m.selected,m.zIndex,x]),ve),ne=(0,D.useMemo)(()=>m.markerStart?`url('#${_i(m.markerStart,g)}')`:void 0,[m.markerStart,g]),X=(0,D.useMemo)(()=>m.markerEnd?`url('#${_i(m.markerEnd,g)}')`:void 0,[m.markerEnd,g]);if(m.hidden||T===null||L===null||P===null||V===null)return null;let se=J=>{let{addSelectedEdges:oe,unselectNodesAndEdges:ue,multiSelectionActive:re}=M.getState();I&&(M.setState({nodesSelectionActive:!1}),m.selected&&re?(ue({nodes:[],edges:[m]}),q.current?.blur()):oe([e])),r&&r(J,m)},ce=i?J=>{i(J,{...m})}:void 0,ie=s?J=>{s(J,{...m})}:void 0,H=a?J=>{a(J,{...m})}:void 0,Z=l?J=>{l(J,{...m})}:void 0,ae=c?J=>{c(J,{...m})}:void 0,le=J=>{if(!k&&Ca.includes(J.key)&&I){let{unselectNodesAndEdges:oe,addSelectedEdges:ue}=M.getState();J.key==="Escape"?(q.current?.blur(),oe({edges:[m]})):ue([e])}};return(0,$.jsx)("svg",{style:{zIndex:C},children:(0,$.jsxs)("g",{className:Ne(["react-flow__edge",`react-flow__edge-${_}`,m.className,b,{selected:m.selected,animated:m.animated,inactive:!I&&!r,updating:R,selectable:I}]),onClick:se,onDoubleClick:ce,onContextMenu:ie,onMouseEnter:H,onMouseMove:Z,onMouseLeave:ae,onKeyDown:A?le:void 0,tabIndex:A?0:void 0,role:m.ariaRole??(A?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":m.ariaLabel===null?void 0:m.ariaLabel||`Edge from ${m.source} to ${m.target}`,"aria-describedby":A?`${Rd}-${g}`:void 0,ref:q,...m.domAttributes,children:[!B&&(0,$.jsx)(N,{id:e,source:m.source,target:m.target,type:m.type,selected:m.selected,animated:m.animated,selectable:I,deletable:m.deletable??!0,label:m.label,labelStyle:m.labelStyle,labelShowBg:m.labelShowBg,labelBgStyle:m.labelBgStyle,labelBgPadding:m.labelBgPadding,labelBgBorderRadius:m.labelBgBorderRadius,sourceX:T,sourceY:L,targetX:P,targetY:V,sourcePosition:F,targetPosition:W,data:m.data,style:m.style,sourceHandleId:m.sourceHandle,targetHandleId:m.targetHandle,markerStart:ne,markerEnd:X,pathOptions:"pathOptions"in m?m.pathOptions:void 0,interactionWidth:m.interactionWidth}),E&&(0,$.jsx)($b,{edge:m,isReconnectable:E,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:p,sourceX:T,sourceY:L,targetX:P,targetY:V,sourcePosition:F,targetPosition:W,setUpdateHover:z,setReconnecting:S})]})})}var Rb=(0,D.memo)(Lb),Hb=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function ff({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:s,onEdgeMouseEnter:a,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:d,reconnectRadius:f,onEdgeDoubleClick:u,onReconnectStart:p,onReconnectEnd:g,disableKeyboardA11y:h}){let{edgesFocusable:b,edgesReconnectable:x,elementsSelectable:k,onError:m}=he(Hb,ve),v=Sb(t);return(0,$.jsxs)("div",{className:"react-flow__edges",children:[(0,$.jsx)(Cb,{defaultColor:e,rfId:n}),v.map(_=>(0,$.jsx)(Rb,{id:_,edgesFocusable:b,edgesReconnectable:x,elementsSelectable:k,noPanClassName:r,onReconnect:i,onContextMenu:s,onMouseEnter:a,onMouseMove:l,onMouseLeave:c,onClick:d,reconnectRadius:f,onDoubleClick:u,onReconnectStart:p,onReconnectEnd:g,rfId:n,onError:m,edgeTypes:o,disableKeyboardA11y:h},_))]})}ff.displayName="EdgeRenderer";var zb=(0,D.memo)(ff),Id=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function Bb({children:e}){let t=xe(),n=(0,D.useRef)(null),[o]=(0,D.useState)(()=>t.getState().transform);return Kd(()=>{let r=null,i=()=>{let s=t.getState().transform;r&&s[0]===r[0]&&s[1]===r[1]&&s[2]===r[2]||(r=s,n.current&&(n.current.style.transform=Id(s)))};return i(),t.subscribe(i)},[t]),(0,$.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:Id(o)},children:e})}function Vb(e){let t=Go(),n=(0,D.useRef)(!1);(0,D.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var Fb=e=>e.panZoom?.syncViewport;function Kb(e){let t=he(Fb),n=xe();return(0,D.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function Td(e){return e.connection.inProgress?{...e.connection,to:to(e.connection.to,e.transform)}:{...e.connection}}function qb(e){return e?n=>{let o=Td(n);return e(o)}:Td}function Yb(e){let t=qb(e);return he(t,ve)}var Wb=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function Ub({containerStyle:e,style:t,type:n,component:o}){let{nodesConnectable:r,width:i,height:s,isValid:a,inProgress:l}=he(Wb,ve);return!(i&&r&&l)?null:(0,$.jsx)("svg",{style:e,width:i,height:s,className:"react-flow__connectionline react-flow__container",children:(0,$.jsx)("g",{className:Ne(["react-flow__connection",Ba(a)]),children:(0,$.jsx)(pf,{style:t,type:n,CustomComponent:o,isValid:a})})})}var pf=({style:e,type:t=At.Bezier,CustomComponent:n,isValid:o})=>{let{inProgress:r,from:i,fromNode:s,fromHandle:a,fromPosition:l,to:c,toNode:d,toHandle:f,toPosition:u,pointer:p}=Yb();if(!r)return;if(n)return(0,$.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:s,fromHandle:a,fromX:i.x,fromY:i.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:u,connectionStatus:Ba(o),toNode:d,toHandle:f,pointer:p});let g="",h={sourceX:i.x,sourceY:i.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:u};switch(t){case At.Bezier:[g]=ki(h);break;case At.SimpleBezier:[g]=Qd(h);break;case At.Step:[g]=jo({...h,borderRadius:0});break;case At.SmoothStep:[g]=jo(h);break;default:[g]=Ni(h)}return(0,$.jsx)("path",{d:g,fill:"none",className:"react-flow__connection-path",style:e})};pf.displayName="ConnectionLine";var jb={};function Od(e=jb){let t=(0,D.useRef)(e),n=xe();(0,D.useEffect)(()=>{},[e])}function Xb(){let e=xe(),t=(0,D.useRef)(!1);(0,D.useEffect)(()=>{},[])}function hf({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,onSelectionContextMenu:f,onSelectionStart:u,onSelectionEnd:p,connectionLineType:g,connectionLineStyle:h,connectionLineComponent:b,connectionLineContainerStyle:x,selectionKeyCode:k,selectionOnDrag:m,selectionMode:v,multiSelectionKeyCode:_,panActivationKeyCode:N,zoomActivationKeyCode:A,deleteKeyCode:E,onlyRenderVisibleElements:I,elementsSelectable:q,defaultViewport:R,translateExtent:z,minZoom:B,maxZoom:S,preventScrolling:M,defaultMarkerColor:C,zoomOnScroll:T,zoomOnPinch:L,panOnScroll:P,panOnScrollSpeed:V,panOnScrollMode:F,zoomOnDoubleClick:W,panOnDrag:ne,autoPanOnSelection:X,onPaneClick:se,onPaneMouseEnter:ce,onPaneMouseMove:ie,onPaneMouseLeave:H,onPaneScroll:Z,onPaneContextMenu:ae,paneClickDistance:le,nodeClickDistance:J,onEdgeContextMenu:oe,onEdgeMouseEnter:ue,onEdgeMouseMove:re,onEdgeMouseLeave:me,reconnectRadius:Ae,onReconnect:Xe,onReconnectStart:Ke,onReconnectEnd:qe,noDragClassName:Ye,noWheelClassName:ye,noPanClassName:mt,disableKeyboardA11y:gt,nodeExtent:ze,rfId:Re,viewport:Te,onViewportChange:_e,nodesDraggable:Mt}){return Od(e),Od(t),Xb(),Vb(n),Kb(Te),(0,$.jsx)(fb,{onPaneClick:se,onPaneMouseEnter:ce,onPaneMouseMove:ie,onPaneMouseLeave:H,onPaneContextMenu:ae,onPaneScroll:Z,paneClickDistance:le,deleteKeyCode:E,selectionKeyCode:k,selectionOnDrag:m,selectionMode:v,onSelectionStart:u,onSelectionEnd:p,multiSelectionKeyCode:_,panActivationKeyCode:N,zoomActivationKeyCode:A,elementsSelectable:q,zoomOnScroll:T,zoomOnPinch:L,zoomOnDoubleClick:W,panOnScroll:P,panOnScrollSpeed:V,panOnScrollMode:F,panOnDrag:ne,autoPanOnSelection:X,defaultViewport:R,translateExtent:z,minZoom:B,maxZoom:S,onSelectionContextMenu:f,preventScrolling:M,noDragClassName:Ye,noWheelClassName:ye,noPanClassName:mt,disableKeyboardA11y:gt,onViewportChange:_e,isControlledViewport:!!Te,children:(0,$.jsxs)(Bb,{children:[(0,$.jsx)(zb,{edgeTypes:t,onEdgeClick:r,onEdgeDoubleClick:s,onReconnect:Xe,onReconnectStart:Ke,onReconnectEnd:qe,onlyRenderVisibleElements:I,onEdgeContextMenu:oe,onEdgeMouseEnter:ue,onEdgeMouseMove:re,onEdgeMouseLeave:me,reconnectRadius:Ae,defaultMarkerColor:C,noPanClassName:mt,disableKeyboardA11y:gt,rfId:Re}),(0,$.jsx)(Ub,{style:h,type:g,component:b,containerStyle:x}),(0,$.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,$.jsx)(vb,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,nodeClickDistance:J,onlyRenderVisibleElements:I,noPanClassName:mt,noDragClassName:Ye,disableKeyboardA11y:gt,nodeExtent:ze,rfId:Re,nodesDraggable:Mt}),(0,$.jsx)("div",{className:"react-flow__viewport-portal"})]})})}hf.displayName="GraphView";var Gb=(0,D.memo)(hf),Zb=La("React Flow","https://reactflow.dev/"),Dd=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l=.5,maxZoom:c=2,nodeOrigin:d,nodeExtent:f,zIndexMode:u="basic"}={})=>{let p=new Map,g=new Map,h=new Map,b=new Map,x=o??t??[],k=n??e??[],m=d??[0,0],v=f??Zn;Xa(h,b,x);let{nodesInitialized:_}=Ei(k,p,g,{nodeOrigin:m,nodeExtent:v,zIndexMode:u}),N=[0,0,1];if(s&&r&&i){let A=Jn(p,{filter:R=>!!((R.width||R.initialWidth)&&(R.height||R.initialHeight))}),{x:E,y:I,zoom:q}=Uo(A,r,i,l,c,a?.padding??.1);N=[E,I,q]}return{rfId:"1",width:r??0,height:i??0,transform:N,nodes:k,nodesInitialized:_,nodeLookup:p,parentLookup:g,edges:x,edgeLookup:b,connectionLookup:h,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:Zn,nodeExtent:v,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:Qt.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:m,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:s??!1,fitViewOptions:a,fitViewResolver:null,connection:{...Ma},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:Zb,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:Aa,zIndexMode:u,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},Jb=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u})=>ld((p,g)=>{async function h(){let{nodeLookup:b,panZoom:x,fitViewOptions:k,fitViewResolver:m,width:v,height:_,minZoom:N,maxZoom:A}=g();x&&(await xu({nodes:b,width:v,height:_,panZoom:x,minZoom:N,maxZoom:A},k),m?.resolve(!0),p({fitViewResolver:null}))}return{...Dd({nodes:e,edges:t,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,defaultNodes:n,defaultEdges:o,zIndexMode:u}),setNodes:b=>{let{nodeLookup:x,parentLookup:k,nodeOrigin:m,nodeExtent:v,elevateNodesOnSelect:_,fitViewQueued:N,zIndexMode:A,nodesSelectionActive:E}=g(),{nodesInitialized:I,hasSelectedNodes:q}=Ei(b,x,k,{nodeOrigin:m,nodeExtent:v,elevateNodesOnSelect:_,checkEquality:!0,zIndexMode:A}),R=E&&q;N&&I?(h(),p({nodes:b,nodesInitialized:I,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:R})):p({nodes:b,nodesInitialized:I,nodesSelectionActive:R})},setEdges:b=>{let{connectionLookup:x,edgeLookup:k}=g();Xa(x,k,b),p({edges:b})},setDefaultNodesAndEdges:(b,x)=>{if(b){let{setNodes:k}=g();k(b),p({hasDefaultNodes:!0})}if(x){let{setEdges:k}=g();k(x),p({hasDefaultEdges:!0})}},updateNodeInternals:b=>{let{triggerNodeChanges:x,nodeLookup:k,parentLookup:m,domNode:v,nodeOrigin:_,nodeExtent:N,debug:A,fitViewQueued:E,zIndexMode:I}=g(),{changes:q,updatedInternals:R}=Pu(b,k,m,v,_,N,I);R&&(Ou(k,m,{nodeOrigin:_,nodeExtent:N,zIndexMode:I}),E?(h(),p({fitViewQueued:!1,fitViewOptions:void 0})):p({}),q?.length>0&&(A&&console.log("React Flow: trigger node changes",q),x?.(q)))},updateNodePositions:(b,x=!1)=>{let k=[],m=[],{nodeLookup:v,triggerNodeChanges:_,connection:N,updateConnection:A,onNodesChangeMiddlewareMap:E}=g();for(let[I,q]of b){let R=v.get(I),z=!!(R?.expandParent&&R?.parentId&&q?.position),B={id:I,type:"position",position:z?{x:Math.max(0,q.position.x),y:Math.max(0,q.position.y)}:q.position,dragging:x};if(R&&N.inProgress&&N.fromNode.id===R.id){let S=en(R,N.fromHandle,te.Left,!0);A({...N,from:S})}z&&R.parentId&&k.push({id:I,parentId:R.parentId,rect:{...q.internals.positionAbsolute,width:q.measured.width??0,height:q.measured.height??0}}),m.push(B)}if(k.length>0){let{parentLookup:I,nodeOrigin:q}=g(),R=Ci(k,v,I,q);m.push(...R)}for(let I of E.values())m=I(m);_(m)},triggerNodeChanges:b=>{let{onNodesChange:x,setNodes:k,nodes:m,hasDefaultNodes:v,debug:_}=g();if(b?.length){if(v){let N=Bd(b,m);k(N)}_&&console.log("React Flow: trigger node changes",b),x?.(b)}},triggerEdgeChanges:b=>{let{onEdgesChange:x,setEdges:k,edges:m,hasDefaultEdges:v,debug:_}=g();if(b?.length){if(v){let N=Vd(b,m);k(N)}_&&console.log("React Flow: trigger edge changes",b),x?.(b)}},addSelectedNodes:b=>{let{multiSelectionActive:x,edgeLookup:k,nodeLookup:m,triggerNodeChanges:v,triggerEdgeChanges:_}=g();if(x){let N=b.map(A=>xn(A,!0));v(N);return}v(ro(m,new Set([...b]))),_(ro(k))},addSelectedEdges:b=>{let{multiSelectionActive:x,edgeLookup:k,nodeLookup:m,triggerNodeChanges:v,triggerEdgeChanges:_}=g();if(x){let N=b.map(A=>xn(A,!0));_(N);return}_(ro(k,new Set([...b]))),v(ro(m,new Set))},unselectNodesAndEdges:({nodes:b,edges:x}={})=>{let{edges:k,nodes:m,nodeLookup:v,triggerNodeChanges:_,triggerEdgeChanges:N}=g(),A=b||m,E=x||k,I=[];for(let R of A)R.selected&&I.push(xn(R.id,!1));let q=[];for(let R of E)R.selected&&q.push(xn(R.id,!1));_(I),N(q)},setMinZoom:b=>{let{panZoom:x,maxZoom:k}=g();x?.setScaleExtent([b,k]),p({minZoom:b})},setMaxZoom:b=>{let{panZoom:x,minZoom:k}=g();x?.setScaleExtent([k,b]),p({maxZoom:b})},setTranslateExtent:b=>{g().panZoom?.setTranslateExtent(b),p({translateExtent:b})},resetSelectedElements:()=>{let{edges:b,nodes:x,triggerNodeChanges:k,triggerEdgeChanges:m,elementsSelectable:v}=g();if(!v)return;let _=x.reduce((A,E)=>E.selected?[...A,xn(E.id,!1)]:A,[]),N=b.reduce((A,E)=>E.selected?[...A,xn(E.id,!1)]:A,[]);k(_),m(N)},setNodeExtent:b=>{let{nodes:x,nodeLookup:k,parentLookup:m,nodeOrigin:v,elevateNodesOnSelect:_,nodeExtent:N,zIndexMode:A}=g();b[0][0]===N[0][0]&&b[0][1]===N[0][1]&&b[1][0]===N[1][0]&&b[1][1]===N[1][1]||(Ei(x,k,m,{nodeOrigin:v,nodeExtent:b,elevateNodesOnSelect:_,checkEquality:!1,zIndexMode:A}),p({nodeExtent:b}))},panBy:b=>{let{transform:x,width:k,height:m,panZoom:v,translateExtent:_}=g();return $u({delta:b,panZoom:v,transform:x,translateExtent:_,width:k,height:m})},setCenter:async(b,x,k)=>{let{width:m,height:v,maxZoom:_,panZoom:N}=g();if(!N)return!1;let A=typeof k?.zoom<"u"?k.zoom:_;return await N.setViewport({x:m/2-b*A,y:v/2-x*A,zoom:A},{duration:k?.duration,ease:k?.ease,interpolate:k?.interpolate}),!0},cancelConnection:()=>{p({connection:{...Ma}})},updateConnection:b=>{p({connection:b})},reset:()=>p({...Dd()})}},Object.is);function ol({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:s,initialMaxZoom:a,initialFitViewOptions:l,fitView:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u,children:p}){let[g]=(0,D.useState)(()=>Jb({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:c,minZoom:s,maxZoom:a,fitViewOptions:l,nodeOrigin:d,nodeExtent:f,zIndexMode:u}));return(0,$.jsx)(m0,{value:g,children:(0,$.jsx)(H0,{children:(0,$.jsx)(Q0,{children:p})})})}function Qb({children:e,nodes:t,edges:n,defaultNodes:o,defaultEdges:r,width:i,height:s,fitView:a,fitViewOptions:l,minZoom:c,maxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:p}){return(0,D.useContext)(Pi)?(0,$.jsx)($.Fragment,{children:e}):(0,$.jsx)(ol,{initialNodes:t,initialEdges:n,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:s,fitView:a,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:p,children:e})}var ew={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function tw({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:s,onNodeClick:a,onEdgeClick:l,onInit:c,onMove:d,onMoveStart:f,onMoveEnd:u,onConnect:p,onConnectStart:g,onConnectEnd:h,onClickConnectStart:b,onClickConnectEnd:x,onNodeMouseEnter:k,onNodeMouseMove:m,onNodeMouseLeave:v,onNodeContextMenu:_,onNodeDoubleClick:N,onNodeDragStart:A,onNodeDrag:E,onNodeDragStop:I,onNodesDelete:q,onEdgesDelete:R,onDelete:z,onSelectionChange:B,onSelectionDragStart:S,onSelectionDrag:M,onSelectionDragStop:C,onSelectionContextMenu:T,onSelectionStart:L,onSelectionEnd:P,onBeforeDelete:V,connectionMode:F,connectionLineType:W=At.Bezier,connectionLineStyle:ne,connectionLineComponent:X,connectionLineContainerStyle:se,deleteKeyCode:ce="Backspace",selectionKeyCode:ie="Shift",selectionOnDrag:H=!1,selectionMode:Z=gn.Full,panActivationKeyCode:ae="Space",multiSelectionKeyCode:le=no()?"Meta":"Control",zoomActivationKeyCode:J=no()?"Meta":"Control",snapToGrid:oe,snapGrid:ue,onlyRenderVisibleElements:re=!1,selectNodesOnDrag:me,nodesDraggable:Ae,autoPanOnNodeFocus:Xe,nodesConnectable:Ke,nodesFocusable:qe,nodeOrigin:Ye=Hd,edgesFocusable:ye,edgesReconnectable:mt,elementsSelectable:gt=!0,defaultViewport:ze=A0,minZoom:Re=.5,maxZoom:Te=2,translateExtent:_e=Zn,preventScrolling:Mt=!0,nodeExtent:De,defaultMarkerColor:Ee="#b1b1b7",zoomOnScroll:Ki=!0,zoomOnPinch:qi=!0,panOnScroll:Yi=!1,panOnScrollSpeed:Wi=.5,panOnScrollMode:Ui=zt.Free,zoomOnDoubleClick:yt=!0,panOnDrag:G=!0,onPaneClick:ji,onPaneMouseEnter:so,onPaneMouseMove:Jo,onPaneMouseLeave:Qo,onPaneScroll:er,onPaneContextMenu:be,paneClickDistance:on=1,nodeClickDistance:vn=0,children:Sn,onReconnect:Xi,onReconnectStart:Vt,onReconnectEnd:Se,onEdgeContextMenu:Gi,onEdgeDoubleClick:Zi,onEdgeMouseEnter:kn,onEdgeMouseMove:Nn,onEdgeMouseLeave:Ji,reconnectRadius:Qi=10,onNodesChange:tr,onEdgesChange:ao,noDragClassName:es="nodrag",noWheelClassName:nr="nowheel",noPanClassName:or="nopan",fitView:rr,fitViewOptions:ir,connectOnClick:ts,attributionPosition:ns,proOptions:os,defaultEdgeOptions:rs,elevateNodesOnSelect:_n=!0,elevateEdgesOnSelect:En=!1,disableKeyboardA11y:Cn=!1,autoPanOnConnect:lo,autoPanOnNodeDrag:sr,autoPanOnSelection:is=!0,autoPanSpeed:w,connectionRadius:O,isValidConnection:K,onError:j,style:U,id:Q,nodeDragThreshold:we,connectionDragThreshold:Ge,viewport:ss,onViewportChange:Rf,width:Hf,height:zf,colorMode:Bf="light",debug:Vf,onScroll:sl,ariaLabelConfig:Ff,zIndexMode:al="basic",...Kf},qf){let as=Q||"1",Yf=O0(Bf),Wf=(0,D.useCallback)(ll=>{ll.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),sl?.(ll)},[sl]);return(0,$.jsx)("div",{"data-testid":"rf__wrapper",...Kf,onScroll:Wf,style:{...U,...ew},ref:qf,className:Ne(["react-flow",r,Yf]),id:Q,role:"application",children:(0,$.jsxs)(Qb,{nodes:e,edges:t,width:Hf,height:zf,fitView:rr,fitViewOptions:ir,minZoom:Re,maxZoom:Te,nodeOrigin:Ye,nodeExtent:De,zIndexMode:al,children:[(0,$.jsx)(T0,{nodes:e,edges:t,defaultNodes:n,defaultEdges:o,onConnect:p,onConnectStart:g,onConnectEnd:h,onClickConnectStart:b,onClickConnectEnd:x,nodesDraggable:Ae,autoPanOnNodeFocus:Xe,nodesConnectable:Ke,nodesFocusable:qe,edgesFocusable:ye,edgesReconnectable:mt,elementsSelectable:gt,elevateNodesOnSelect:_n,elevateEdgesOnSelect:En,minZoom:Re,maxZoom:Te,nodeExtent:De,onNodesChange:tr,onEdgesChange:ao,snapToGrid:oe,snapGrid:ue,connectionMode:F,translateExtent:_e,connectOnClick:ts,defaultEdgeOptions:rs,fitView:rr,fitViewOptions:ir,onNodesDelete:q,onEdgesDelete:R,onDelete:z,onNodeDragStart:A,onNodeDrag:E,onNodeDragStop:I,onSelectionDrag:M,onSelectionDragStart:S,onSelectionDragStop:C,onMove:d,onMoveStart:f,onMoveEnd:u,noPanClassName:or,nodeOrigin:Ye,rfId:as,autoPanOnConnect:lo,autoPanOnNodeDrag:sr,autoPanSpeed:w,onError:j,connectionRadius:O,isValidConnection:K,selectNodesOnDrag:me,nodeDragThreshold:we,connectionDragThreshold:Ge,onBeforeDelete:V,debug:Vf,ariaLabelConfig:Ff,zIndexMode:al}),(0,$.jsx)(Gb,{onInit:c,onNodeClick:a,onEdgeClick:l,onNodeMouseEnter:k,onNodeMouseMove:m,onNodeMouseLeave:v,onNodeContextMenu:_,onNodeDoubleClick:N,nodeTypes:i,edgeTypes:s,connectionLineType:W,connectionLineStyle:ne,connectionLineComponent:X,connectionLineContainerStyle:se,selectionKeyCode:ie,selectionOnDrag:H,selectionMode:Z,deleteKeyCode:ce,multiSelectionKeyCode:le,panActivationKeyCode:ae,zoomActivationKeyCode:J,onlyRenderVisibleElements:re,defaultViewport:ze,translateExtent:_e,minZoom:Re,maxZoom:Te,preventScrolling:Mt,zoomOnScroll:Ki,zoomOnPinch:qi,zoomOnDoubleClick:yt,panOnScroll:Yi,panOnScrollSpeed:Wi,panOnScrollMode:Ui,panOnDrag:G,autoPanOnSelection:is,onPaneClick:ji,onPaneMouseEnter:so,onPaneMouseMove:Jo,onPaneMouseLeave:Qo,onPaneScroll:er,onPaneContextMenu:be,paneClickDistance:on,nodeClickDistance:vn,onSelectionContextMenu:T,onSelectionStart:L,onSelectionEnd:P,onReconnect:Xi,onReconnectStart:Vt,onReconnectEnd:Se,onEdgeContextMenu:Gi,onEdgeDoubleClick:Zi,onEdgeMouseEnter:kn,onEdgeMouseMove:Nn,onEdgeMouseLeave:Ji,reconnectRadius:Qi,defaultMarkerColor:Ee,noDragClassName:es,noWheelClassName:nr,noPanClassName:or,rfId:as,disableKeyboardA11y:Cn,nodeExtent:De,viewport:ss,onViewportChange:Rf,nodesDraggable:Ae}),(0,$.jsx)(C0,{onSelectionChange:B}),Sn,(0,$.jsx)(S0,{proOptions:os,position:ns}),(0,$.jsx)(v0,{rfId:as,disableKeyboardA11y:Cn})]})})}var mf=Fd(tw);function gf(e){let[t,n]=(0,D.useState)(e),o=(0,D.useCallback)(r=>n(i=>Bd(r,i)),[]);return[t,n,o]}function yf(e){let[t,n]=(0,D.useState)(e),o=(0,D.useCallback)(r=>n(i=>Vd(r,i)),[]);return[t,n,o]}var j_=je.error014();function nw({dimensions:e,lineWidth:t,variant:n,className:o}){return(0,$.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:Ne(["react-flow__background-pattern",n,o])})}function ow({radius:e,className:t}){return(0,$.jsx)("circle",{cx:e,cy:e,r:e,className:Ne(["react-flow__background-pattern","dots",t])})}var nn;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(nn||(nn={}));var rw={[nn.Dots]:1,[nn.Lines]:1,[nn.Cross]:6},iw=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function bf({id:e,variant:t=nn.Dots,gap:n=20,size:o,lineWidth:r=1,offset:i=0,color:s,bgColor:a,style:l,className:c,patternClassName:d}){let f=(0,D.useRef)(null),{transform:u,patternId:p}=he(iw,ve),g=o||rw[t],h=t===nn.Dots,b=t===nn.Cross,x=Array.isArray(n)?n:[n,n],k=[x[0]*u[2]||1,x[1]*u[2]||1],m=g*u[2],v=Array.isArray(i)?i:[i,i],_=b?[m,m]:k,N=[v[0]*u[2]+_[0]/2,v[1]*u[2]+_[1]/2],A=`${p}${e||""}`;return(0,$.jsxs)("svg",{className:Ne(["react-flow__background",c]),style:{...l,...Li,"--xy-background-color-props":a,"--xy-background-pattern-color-props":s},ref:f,"data-testid":"rf__background",children:[(0,$.jsx)("pattern",{id:A,x:u[0]%k[0],y:u[1]%k[1],width:k[0],height:k[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${N[0]},-${N[1]})`,children:h?(0,$.jsx)(ow,{radius:m/2,className:d}):(0,$.jsx)(nw,{dimensions:_,lineWidth:r,variant:t,className:d})}),(0,$.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${A})`})]})}bf.displayName="Background";var wf=(0,D.memo)(bf);function sw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,$.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function aw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,$.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function lw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,$.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function cw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,$.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function uw(){return(0,$.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,$.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function Oi({children:e,className:t,...n}){return(0,$.jsx)("button",{type:"button",className:Ne(["react-flow__controls-button",t]),...n,children:e})}var dw=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function xf({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:s,onFitView:a,onInteractiveChange:l,className:c,children:d,position:f="bottom-left",orientation:u="vertical","aria-label":p}){let g=xe(),{isInteractive:h,minZoomReached:b,maxZoomReached:x,ariaLabelConfig:k}=he(dw,ve),{zoomIn:m,zoomOut:v,fitView:_}=Go(),N=()=>{m(),i?.()},A=()=>{v(),s?.()},E=()=>{_(r),a?.()},I=()=>{g.setState({nodesDraggable:!h,nodesConnectable:!h,elementsSelectable:!h}),l?.(!h)};return(0,$.jsxs)($i,{className:Ne(["react-flow__controls",u==="horizontal"?"horizontal":"vertical",c]),position:f,style:e,"data-testid":"rf__controls","aria-label":p??k["controls.ariaLabel"],children:[t&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Oi,{onClick:N,className:"react-flow__controls-zoomin",title:k["controls.zoomIn.ariaLabel"],"aria-label":k["controls.zoomIn.ariaLabel"],disabled:x,children:(0,$.jsx)(sw,{})}),(0,$.jsx)(Oi,{onClick:A,className:"react-flow__controls-zoomout",title:k["controls.zoomOut.ariaLabel"],"aria-label":k["controls.zoomOut.ariaLabel"],disabled:b,children:(0,$.jsx)(aw,{})})]}),n&&(0,$.jsx)(Oi,{className:"react-flow__controls-fitview",onClick:E,title:k["controls.fitView.ariaLabel"],"aria-label":k["controls.fitView.ariaLabel"],children:(0,$.jsx)(lw,{})}),o&&(0,$.jsx)(Oi,{className:"react-flow__controls-interactive",onClick:I,title:k["controls.interactive.ariaLabel"],"aria-label":k["controls.interactive.ariaLabel"],children:h?(0,$.jsx)(uw,{}):(0,$.jsx)(cw,{})}),d]})}xf.displayName="Controls";var vf=(0,D.memo)(xf);function fw({id:e,x:t,y:n,width:o,height:r,style:i,color:s,strokeColor:a,strokeWidth:l,className:c,borderRadius:d,shapeRendering:f,selected:u,onClick:p}){let{background:g,backgroundColor:h}=i||{},b=s||g||h;return(0,$.jsx)("rect",{className:Ne(["react-flow__minimap-node",{selected:u},c]),x:t,y:n,rx:d,ry:d,width:o,height:r,style:{fill:b,stroke:a,strokeWidth:l},shapeRendering:f,onClick:p?x=>p(x,e):void 0})}var pw=(0,D.memo)(fw),hw=e=>e.nodes.map(t=>t.id),Qa=e=>e instanceof Function?e:()=>e;function mw({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=pw,onClick:s}){let a=he(hw,ve),l=Qa(t),c=Qa(e),d=Qa(n),f=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,$.jsx)($.Fragment,{children:a.map(u=>(0,$.jsx)(yw,{id:u,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:d,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:s,shapeRendering:f},u))})}function gw({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:s,NodeComponent:a,onClick:l}){let{node:c,x:d,y:f,width:u,height:p}=he(g=>{let h=g.nodeLookup.get(e);if(!h)return{node:void 0,x:0,y:0,width:0,height:0};let b=h.internals.userNode,{x,y:k}=h.internals.positionAbsolute,{width:m,height:v}=et(b);return{node:b,x,y:k,width:m,height:v}},ve);return!c||c.hidden||!Ra(c)?null:(0,$.jsx)(a,{x:d,y:f,width:u,height:p,style:c.style,selected:!!c.selected,className:o(c),color:t(c),borderRadius:r,strokeColor:n(c),strokeWidth:i,shapeRendering:s,onClick:l,id:c.id})}var yw=(0,D.memo)(gw),bw=(0,D.memo)(mw),ww=200,xw=150,vw=e=>!e.hidden,Sw=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let o of e.nodeLookup.values())if(!o.hidden){n=!0;break}return{viewBB:t,boundingRect:n?Pa(Jn(e.nodeLookup,{filter:vw}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},Pd=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,kw=(e,t)=>Pd(e.viewBB,t.viewBB)&&Pd(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,Nw="react-flow__minimap-desc";function Sf({style:e,className:t,nodeStrokeColor:n,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:s,nodeComponent:a,bgColor:l,maskColor:c,maskStrokeColor:d,maskStrokeWidth:f,position:u="bottom-right",onClick:p,onNodeClick:g,pannable:h=!1,zoomable:b=!1,ariaLabel:x,inversePan:k,zoomStep:m=1,offsetScale:v=5}){let _=xe(),N=(0,D.useRef)(null),{boundingRect:A,panZoom:E,viewBB:I,rfId:q,translateExtent:R,flowWidth:z,flowHeight:B,ariaLabelConfig:S}=he(Sw,kw),M=e?.width??ww,C=e?.height??xw,T=A.width/M,L=A.height/C,P=Math.max(T,L),V=P*M,F=P*C,W=v*P,ne=A.x-(V-A.width)/2-W,X=A.y-(F-A.height)/2-W,se=V+W*2,ce=F+W*2,ie=`${Nw}-${q}`,H=(0,D.useRef)(0),Z=(0,D.useRef)();H.current=P,(0,D.useEffect)(()=>{let ue=_.getState().panZoom;if(N.current&&ue)return Z.current=Fu({domNode:N.current,panZoom:ue,getTransform:()=>_.getState().transform,getViewScale:()=>H.current}),()=>{Z.current?.destroy()}},[E]),(0,D.useEffect)(()=>{Z.current?.update({translateExtent:R,width:z,height:B,inversePan:k,pannable:h,zoomStep:m,zoomable:b})},[h,b,k,m,R,z,B]);let ae=p?ue=>{let[re,me]=Z.current?.pointer(ue)||[0,0];p(ue,{x:re,y:me})}:void 0,le=(0,D.useCallback)((ue,re)=>{let me=_.getState().nodeLookup.get(re).internals.userNode;g?.(ue,me)},[g]),J=g?le:void 0,oe=x??S["minimap.ariaLabel"];return(0,$.jsx)($i,{position:u,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-width-props":typeof f=="number"?f*P:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof s=="number"?s:void 0},className:Ne(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,$.jsxs)("svg",{width:M,height:C,viewBox:`${ne} ${X} ${se} ${ce}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":ie,ref:N,onClick:ae,children:[oe&&(0,$.jsx)("title",{id:ie,children:oe}),(0,$.jsx)(bw,{onClick:J,nodeColor:o,nodeStrokeColor:n,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:s,nodeComponent:a}),(0,$.jsx)("path",{className:"react-flow__minimap-mask",d:`M${ne-W},${X-W}h${se+W*2}v${ce+W*2}h${-se-W*2}z
        M${I.x},${I.y}h${I.width}v${I.height}h${-I.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}Sf.displayName="MiniMap";var X_=(0,D.memo)(Sf),_w=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,Ew={[tn.Line]:"right",[tn.Handle]:"bottom-right"};function Cw({nodeId:e,position:t,variant:n=tn.Handle,className:o,style:r=void 0,children:i,color:s,minWidth:a=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:d=Number.MAX_VALUE,keepAspectRatio:f=!1,resizeDirection:u,autoScale:p=!0,shouldResize:g,onResizeStart:h,onResize:b,onResizeEnd:x}){let k=Ud(),m=typeof e=="string"?e:k,v=xe(),_=(0,D.useRef)(null),N=n===tn.Handle,A=he((0,D.useCallback)(_w(N&&p),[N,p]),ve),E=(0,D.useRef)(null),I=t??Ew[n];(0,D.useEffect)(()=>{if(!(!_.current||!m))return E.current||(E.current=Uu({domNode:_.current,nodeId:m,getStoreItems:()=>{let{nodeLookup:R,transform:z,snapGrid:B,snapToGrid:S,nodeOrigin:M,domNode:C}=v.getState();return{nodeLookup:R,transform:z,snapGrid:B,snapToGrid:S,nodeOrigin:M,paneDomNode:C}},onChange:(R,z)=>{let{triggerNodeChanges:B,nodeLookup:S,parentLookup:M,nodeOrigin:C}=v.getState(),T=[],L={x:R.x,y:R.y},P=S.get(m);if(P&&P.expandParent&&P.parentId){let V=P.origin??C,F=R.width??P.measured.width??0,W=R.height??P.measured.height??0,ne={id:P.id,parentId:P.parentId,rect:{width:F,height:W,...Ha({x:R.x??P.position.x,y:R.y??P.position.y},{width:F,height:W},P.parentId,S,V)}},X=Ci([ne],S,M,C);T.push(...X),L.x=R.x?Math.max(V[0]*F,R.x):void 0,L.y=R.y?Math.max(V[1]*W,R.y):void 0}if(L.x!==void 0&&L.y!==void 0){let V={id:m,type:"position",position:{...L}};T.push(V)}if(R.width!==void 0&&R.height!==void 0){let F={id:m,type:"dimensions",resizing:!0,setAttributes:u?u==="horizontal"?"width":"height":!0,dimensions:{width:R.width,height:R.height}};T.push(F)}for(let V of z){let F={...V,type:"position"};T.push(F)}B(T)},onEnd:({width:R,height:z})=>{let B={id:m,type:"dimensions",resizing:!1,dimensions:{width:R,height:z}};v.getState().triggerNodeChanges([B])}})),E.current.update({controlPosition:I,boundaries:{minWidth:a,minHeight:l,maxWidth:c,maxHeight:d},keepAspectRatio:f,resizeDirection:u,onResizeStart:h,onResize:b,onResizeEnd:x,shouldResize:g}),()=>{E.current?.destroy()}},[I,a,l,c,d,f,h,b,x,g]);let q=I.split("-");return(0,$.jsx)("div",{className:Ne(["react-flow__resize-control","nodrag",...q,n,o]),ref:_,style:{...r,scale:A,...s&&{[N?"backgroundColor":"borderColor"]:s}},children:i})}var G_=(0,D.memo)(Cw);var kf=`/* this gets exported as style.css and can be used for the default theming */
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
`;var Nf=`/* Dify Studio \u2014 client styles. Colors come from DSH theme tokens (--dsw-alias-*). */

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
  min-width: 0;
  max-width: 100%;
  container-type: inline-size;
  position: relative;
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
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  row-gap: 6px;
  padding: 8px 12px;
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

.dify-app-select {
  width: min(190px, 20vw);
  min-width: 110px;
  padding: 6px 8px;
  border-radius: 7px;
  border: 1px solid var(--dify-border);
  background: var(--dify-surface);
  color: var(--dify-text);
  font: inherit;
  font-size: 12px;
  outline: none;
}

.dify-app-select:focus {
  border-color: var(--dify-accent);
}

.dify-app-select:disabled {
  opacity: 0.6;
}

.dify-toolbar-spacer {
  flex: 1;
}

.dify-history {
  display: flex;
  flex: none;
  gap: 7px;
}

.dify-toolbar-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  min-width: 0;
}

@container (max-width: 1100px) {
  .dify-toolbar-actions {
    flex: 1 1 100%;
  }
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
  padding: 5px 9px;
  font: inherit;
  font-size: 12px;
  line-height: 1.2;
  cursor: pointer;
  white-space: nowrap;
}

.dify-btn.is-icon {
  padding: 4px 8px;
  font-size: 15px;
  line-height: 1.1;
}

.dify-btn:hover:not(:disabled) {
  border-color: var(--dify-accent);
}

.dify-btn:disabled {
  opacity: 0.5;
  cursor: default;
}

.dify-btn.is-danger {
  color: var(--dify-danger);
}

.dify-btn.is-danger:hover:not(:disabled) {
  border-color: var(--dify-danger);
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

@container (max-width: 940px) {
  .dify-main {
    grid-template-columns: 148px minmax(0, 1fr) 252px;
  }

  .dify-brand-sub {
    display: none;
  }

  .dify-palette {
    padding: 10px 7px;
  }

  .dify-palette-item {
    gap: 6px;
    padding: 6px 7px;
  }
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

.dify-palette-agent .dify-palette-glyph {
  background: var(--dify-accent);
  font-size: 8px;
}

.dify-palette-end .dify-palette-glyph {
  background: var(--dsw-alias-state-idle-primary, #8b93a7);
}

.dify-palette-answer .dify-palette-glyph {
  background: var(--dify-success);
  font-size: 8px;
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

.dify-node.is-running {
  border-color: var(--dify-accent);
  box-shadow: 0 0 0 2px rgba(77, 124, 255, 0.28), 0 6px 18px rgba(0, 0, 0, 0.22);
}

.dify-node.is-done {
  border-color: var(--dify-success);
}

.dify-node.is-error {
  border-color: var(--dify-danger);
  box-shadow: 0 0 0 2px rgba(229, 96, 77, 0.22), 0 6px 18px rgba(0, 0, 0, 0.22);
}

.dify-node-runmark {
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

.dify-node-runmark.is-running {
  width: 12px;
  height: 12px;
  border: 2px solid var(--dify-accent);
  border-top-color: transparent;
  animation: dify-spin 0.8s linear infinite;
}

.dify-node-runmark.is-done {
  background: var(--dify-success);
}

.dify-node-runmark.is-error {
  background: var(--dify-danger);
}

@keyframes dify-spin {
  to {
    transform: rotate(360deg);
  }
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
  flex-wrap: wrap;
}

.dify-inspector-head-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  flex-wrap: wrap;
  margin-left: auto;
}

.dify-inspector-head .dify-btn-run-to {
  padding: 3px 8px;
  font-size: 11px;
  white-space: nowrap;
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

.dify-kind-answer {
  background: var(--dify-success);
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

.dify-vars {
  flex: none;
  border: 1px solid var(--dify-border);
  border-radius: 8px;
  background: var(--dify-surface-2);
  overflow: hidden;
}

.dify-vars > summary {
  padding: 7px 9px;
  color: var(--dify-text);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  list-style: none;
}

.dify-vars > summary::-webkit-details-marker {
  display: none;
}

.dify-vars > summary::before {
  content: '\u25B8';
  display: inline-block;
  margin-right: 5px;
  color: var(--dify-muted);
  transition: transform 0.12s ease;
}

.dify-vars[open] > summary::before {
  transform: rotate(90deg);
}

.dify-vars[open] > summary {
  border-bottom: 1px solid var(--dify-border);
}

.dify-vars-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
  max-height: 220px;
  overflow: auto;
  padding: 6px;
}

.dify-var-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1px;
  width: 100%;
  padding: 5px 6px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--dify-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.dify-var-item:hover {
  background: var(--dify-surface);
  border-color: var(--dify-border);
}

.dify-var-item code {
  color: var(--dify-accent);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  word-break: break-all;
}

.dify-var-item span {
  color: var(--dify-muted);
  font-size: 10px;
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

.dify-history-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dify-history-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 5px 8px;
  border: 1px solid var(--dify-border);
  border-radius: 6px;
  background: var(--dify-surface-2);
  color: var(--dify-text);
  font: inherit;
  font-size: 11px;
  text-align: left;
  cursor: pointer;
}

.dify-history-item:hover {
  border-color: var(--dify-border-strong);
}

.dify-history-item.is-active {
  border-color: var(--dify-accent);
}

.dify-history-status {
  flex: none;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 600;
}

.dify-history-status.is-success {
  color: var(--dify-success);
  background: rgba(58, 166, 117, 0.12);
}

.dify-history-status.is-error {
  color: var(--dify-danger);
  background: rgba(229, 96, 77, 0.12);
}

.dify-history-time,
.dify-history-ms {
  flex: none;
  color: var(--dify-muted);
  font-variant-numeric: tabular-nums;
}

.dify-history-preview {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dify-run-output-label {
  margin-bottom: 4px;
  color: var(--dify-muted);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.dify-preview-note {
  margin-bottom: 5px;
  color: var(--dify-muted);
  font-size: 10px;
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

.dify-run-live {
  min-height: 34px;
}

.dify-run-waiting {
  color: var(--dify-muted);
}

.dify-caret {
  display: inline-block;
  width: 7px;
  height: 13px;
  margin-left: 2px;
  vertical-align: -2px;
  background: var(--dify-text);
  animation: dify-blink 1s steps(2, start) infinite;
}

@keyframes dify-blink {
  to {
    visibility: hidden;
  }
}

.dify-run-live-node {
  text-transform: none;
  letter-spacing: 0;
  color: var(--dify-muted);
}

.dify-live-nodes {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 2px;
}

.dify-live-node {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 4px 8px;
  border: 1px solid var(--dify-border);
  border-radius: 6px;
  background: var(--dify-surface-2);
  font-size: 11px;
}

.dify-live-state {
  margin-left: auto;
  color: var(--dify-muted);
  font-size: 10px;
}

.dify-live-node.is-running .dify-live-state {
  color: var(--dify-accent);
}

.dify-live-node.is-running .dify-step-dot {
  animation: dify-pulse 1s ease-in-out infinite;
}

@keyframes dify-pulse {
  50% {
    opacity: 0.35;
  }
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

.dify-monitor-backdrop {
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

.dify-monitor {
  width: min(900px, 96%);
  max-height: 90%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--dify-border-strong);
  border-radius: 14px;
  background: var(--dify-surface);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
}

.dify-monitor-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 16px;
  border-bottom: 1px solid var(--dify-border);
}

.dify-monitor-titles {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.dify-monitor-titles strong {
  font-size: 14px;
  font-weight: 650;
}

.dify-monitor-titles span {
  color: var(--dify-muted);
  font-size: 11px;
}

.dify-monitor-head-actions {
  display: flex;
  flex: none;
  gap: 7px;
}

.dify-monitor-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px 18px;
}

.dify-monitor-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 10px;
}

.dify-monitor-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding: 10px 12px;
  border: 1px solid var(--dify-border);
  border-radius: 10px;
  background: var(--dify-surface-2);
}

.dify-monitor-card > span {
  color: var(--dify-muted);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.dify-monitor-card > strong {
  font-size: 20px;
  font-weight: 700;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}

.dify-monitor-card > small {
  color: var(--dify-muted);
  font-size: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dify-monitor-section-title {
  margin-top: 4px;
  color: var(--dify-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.dify-monitor-apps,
.dify-monitor-recent {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dify-monitor-app-row {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) 52px 62px 74px 78px minmax(0, 1.2fr);
  gap: 8px;
  align-items: center;
  padding: 5px 8px;
  border: 1px solid var(--dify-border);
  border-radius: 6px;
  background: var(--dify-surface-2);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}

.dify-monitor-app-row.is-head {
  padding-top: 0;
  padding-bottom: 0;
  border-color: transparent;
  background: transparent;
  color: var(--dify-muted);
  font-size: 10px;
}

.dify-monitor-app-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
}

.dify-monitor-recent-row {
  display: grid;
  grid-template-columns: auto minmax(0, 0.9fr) auto minmax(0, 1.8fr);
  gap: 8px;
  align-items: center;
  padding: 5px 8px;
  border: 1px solid var(--dify-border);
  border-radius: 6px;
  background: var(--dify-surface-2);
  font-size: 11px;
}

.dify-monitor-recent-app {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
}

.dify-monitor-recent-time {
  color: var(--dify-muted);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.dify-monitor-recent-preview {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dify-muted);
}

@container (max-width: 760px) {
  .dify-monitor {
    width: 98%;
  }

  .dify-monitor-app-row {
    grid-template-columns: minmax(0, 1.4fr) 40px 56px 64px 64px minmax(0, 1fr);
    gap: 6px;
  }
}
`;var _f=["start","end","answer","llm","template-transform","if-else","variable-assigner","code","http","agent"],Ef=["equals","notEquals","contains","notContains","startsWith","endsWith","isEmpty","isNotEmpty","gt","lt","gte","lte"],Cf=["GET","POST","PUT","PATCH","DELETE","HEAD"],Iw="0.2.0";function Af(){return{version:Iw,kind:"app",app:{mode:"workflow",name:"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:[{id:"start_1",type:"start",position:{x:70,y:190},data:{kind:"start",title:"\u5F00\u59CB",input:"\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"}},{id:"llm_1",type:"llm",position:{x:390,y:170},data:{kind:"llm",title:"LLM",systemPrompt:"\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",prompt:"\u8BF7\u56DE\u7B54\uFF1A{{input}}"}},{id:"end_1",type:"end",position:{x:720,y:190},data:{kind:"end",title:"\u7ED3\u675F"}}],edges:[{id:"edge-start-llm",source:"start_1",target:"llm_1",sourceHandle:"out",targetHandle:"in"},{id:"edge-llm-end",source:"llm_1",target:"end_1",sourceHandle:"out",targetHandle:"in"}]}}}}var y=require("react/jsx-runtime"),Zo="difyStudio",rl="dify-studio",Mf="application/dify-studio-node",Of=(0,Y.createContext)({}),il={panel:"Dify Studio",brand:"Dify Studio",brandSub:"Workflow","toolbar.save":"\u4FDD\u5B58","toolbar.run":"\u8FD0\u884C","toolbar.stop":"\u505C\u6B62","toolbar.monitor":"\u76D1\u63A7","toolbar.reload":"\u91CD\u65B0\u52A0\u8F7D","toolbar.untitled":"\u65B0\u5DE5\u4F5C\u6D41","toolbar.dirty":"\u672A\u4FDD\u5B58","toolbar.saved":"\u5DF2\u4FDD\u5B58","toolbar.default":"\u9ED8\u8BA4\u6A21\u677F","toolbar.apps":"\u5DE5\u4F5C\u6D41","toolbar.new":"\u65B0\u5EFA","toolbar.delete":"\u5220\u9664","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.deleteConfirm":"\u786E\u5B9A\u5220\u9664\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","toolbar.switchConfirm":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u5207\u6362\u5DE5\u4F5C\u6D41\uFF1F","toolbar.import":"\u5BFC\u5165 DSL","toolbar.export":"\u5BFC\u51FA DSL","toolbar.importConfirm":"\u5BFC\u5165 Dify DSL \u4F1A\u66FF\u6362\u5F53\u524D\u753B\u5E03\u5185\u5BB9\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5C06\u4E22\u5931\u3002","toolbar.imported":"\u5DF2\u5BFC\u5165 Dify DSL\uFF08\u5C1A\u672A\u4FDD\u5B58\uFF09","toolbar.exported":"\u5DF2\u5BFC\u51FA Dify DSL","toolbar.loading":"\u52A0\u8F7D\u4E2D\u2026","palette.title":"\u8282\u70B9","palette.start":"\u5F00\u59CB","palette.llm":"LLM","palette.agent":"Agent","palette.end":"\u7ED3\u675F","palette.answer":"\u56DE\u7B54","palette.startDesc":"\u5DE5\u4F5C\u6D41\u5165\u53E3\u4E0E\u7528\u6237\u8F93\u5165","palette.llmDesc":"\u8C03\u7528 DSH \u6A21\u578B","palette.endDesc":"\u8F93\u51FA\u6700\u7EC8\u7ED3\u679C","palette.answerDesc":"\u7EC8\u7AEF\u8F93\u51FA\u56DE\u7B54\u6587\u672C\uFF08Chatflow \u98CE\u683C\uFF09","palette.hint":"\u62D6\u62FD\u8282\u70B9\u5230\u753B\u5E03\uFF0C\u62D6\u62FD\u5706\u70B9\u8FDE\u7EBF\u3002\u9009\u4E2D\u8282\u70B9\u540E\u5728\u53F3\u4FA7\u7F16\u8F91\u3002","inspector.title":"\u8282\u70B9\u5C5E\u6027","inspector.empty":"\u9009\u62E9\u753B\u5E03\u4E0A\u7684\u8282\u70B9\u4EE5\u7F16\u8F91\u5C5E\u6027\u3002\u4E5F\u53EF\u4EE5\u7528 Backspace / Delete \u5220\u9664\u9009\u4E2D\u7684\u8282\u70B9\u6216\u8FDE\u7EBF\u3002","inspector.titleField":"\u8282\u70B9\u540D\u79F0","inspector.input":"\u7528\u6237\u8F93\u5165","inspector.systemPrompt":"System Prompt\uFF08\u53EF\u9009\uFF09","inspector.prompt":"Prompt \u6A21\u677F","inspector.promptHint":"\u4F7F\u7528 {{input}} \u5F15\u7528\u4E0A\u6E38\u8F93\u51FA\u7684\u6587\u672C\u3002","inspector.model":"\u6A21\u578B","inspector.modelDefault":"DSH \u9ED8\u8BA4\u6A21\u578B","inspector.modelNone":"\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6A21\u578B","inspector.endHint":"\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4F1A\u628A\u4E0A\u6E38\u8F93\u51FA\u4F5C\u4E3A\u6700\u7EC8\u7ED3\u679C\u3002","inspector.answer":"\u56DE\u7B54\u5185\u5BB9","inspector.answerHint":"\u652F\u6301\u53D8\u91CF\uFF08\u5982 {{input}}\u3001{{#nodes.<id>.text#}}\uFF09\uFF1B\u300C\u56DE\u7B54\u300D\u662F\u7EC8\u7AEF\u8282\u70B9\uFF0C\u6CA1\u6709\u51FA\u7EBF\uFF1B\u53EF\u540C\u65F6\u5B58\u5728\u591A\u4E2A\u56DE\u7B54\u5206\u652F\u3002","inspector.delete":"\u5220\u9664\u8282\u70B9","inspector.runTo":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","inspector.runToHint":"\u4ECE\u300C\u5F00\u59CB\u300D\u6CBF\u5F53\u524D\u6709\u6548\u8DEF\u5F84\u6267\u884C\u5230\u672C\u8282\u70B9\uFF1B\u4E0D\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E5F\u4E0D\u5199\u5165\u8FD0\u884C\u5386\u53F2\u3002","run.title":"\u8FD0\u884C\u7ED3\u679C","run.hint":"\u70B9\u51FB\u300C\u8FD0\u884C\u300D\u6267\u884C\u5DE5\u4F5C\u6D41\u3002","run.empty":"\uFF08\u6A21\u578B\u8FD4\u56DE\u4E3A\u7A7A\uFF09","run.clear":"\u6E05\u7A7A","run.history":"\u5386\u53F2","run.historyTitle":"\u8FD0\u884C\u5386\u53F2","run.historyView":"\u5386\u53F2\u8BB0\u5F55","run.historySuccess":"\u6210\u529F","run.historyFailed":"\u5931\u8D25","run.historyEmpty":"\u6682\u65E0\u8FD0\u884C\u5386\u53F2","run.historyStream":"\u6D41\u5F0F","run.clearHistory":"\u6E05\u7A7A\u5386\u53F2","run.clearHistoryConfirm":"\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5DE5\u4F5C\u6D41\u7684\u5168\u90E8\u8FD0\u884C\u5386\u53F2\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002","run.backToResult":"\u8FD4\u56DE\u8FD0\u884C\u7ED3\u679C","run.previewOutput":"\u8FD0\u884C\u5230\u6B64\u8282\u70B9","run.previewHint":"\u4EC5\u6267\u884C\u5230\u8BE5\u8282\u70B9\uFF08\u672A\u6267\u884C\u540E\u7EED\u8282\u70B9\uFF0C\u4E0D\u8BB0\u5F55\u8FD0\u884C\u5386\u53F2\uFF09","run.stop":"\u505C\u6B62\u8FD0\u884C","run.cancelled":"\u8FD0\u884C\u5DF2\u53D6\u6D88","monitor.title":"\u8FD0\u884C\u76D1\u63A7","monitor.subtitle":"\u57FA\u4E8E\u4FDD\u7559\u7684\u8FD0\u884C\u5386\u53F2","monitor.retention":"\u6BCF\u5DE5\u4F5C\u6D41\u4FDD\u7559\u6700\u8FD1 20 \u6B21\u8FD0\u884C","monitor.refresh":"\u5237\u65B0","monitor.close":"\u5173\u95ED","monitor.loading":"\u6B63\u5728\u52A0\u8F7D\u76D1\u63A7\u6570\u636E\u2026","monitor.error":"\u76D1\u63A7\u6570\u636E\u52A0\u8F7D\u5931\u8D25","monitor.empty":"\u6682\u65E0\u8FD0\u884C\u6570\u636E","monitor.totalRuns":"\u603B\u8FD0\u884C\u6B21\u6570","monitor.successRate":"\u6210\u529F\u7387","monitor.avgDuration":"\u5E73\u5747\u8017\u65F6","monitor.totalTokens":"Token \u603B\u91CF","monitor.success":"\u6210\u529F","monitor.failed":"\u5931\u8D25","monitor.cancelled":"\u5DF2\u53D6\u6D88","monitor.appsWithRuns":"\u6709\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41","monitor.totalDuration":"\u603B\u8017\u65F6","monitor.inputTokens":"\u8F93\u5165","monitor.outputTokens":"\u8F93\u51FA","monitor.byWorkflow":"\u6309\u5DE5\u4F5C\u6D41","monitor.recentRuns":"\u6700\u8FD1\u8FD0\u884C","monitor.appColumn":"\u5DE5\u4F5C\u6D41","monitor.runs":"\u8FD0\u884C","monitor.rate":"\u6210\u529F\u7387","monitor.avg":"\u5E73\u5747\u8017\u65F6","monitor.tokens":"Token","monitor.lastRun":"\u6700\u8FD1\u8FD0\u884C","run.step":"\u8282\u70B9","run.output":"\u6700\u7EC8\u8F93\u51FA","run.live":"\u5B9E\u65F6\u8F93\u51FA","run.liveWaiting":"\u7B49\u5F85\u6A21\u578B\u8F93\u51FA\u2026","run.nodeRunning":"\u6267\u884C\u4E2D\u2026","run.nodeDone":"\u5B8C\u6210","run.defaultInput":"\u8BF7\u8F93\u5165\u8981\u5904\u7406\u7684\u5185\u5BB9","run.confirmReload":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u786E\u5B9A\u91CD\u65B0\u52A0\u8F7D\uFF1F","status.loading":"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u2026","status.saved":"\u5DF2\u4FDD\u5B58","status.running":"\u6B63\u5728\u8FD0\u884C\u2026","status.runningTo":"\u6B63\u5728\u8FD0\u884C\u5230\u8282\u70B9","status.done":"\u8FD0\u884C\u5B8C\u6210","status.ranTo":"\u5DF2\u8FD0\u884C\u5230\u8282\u70B9","status.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","palette.section.basic":"\u57FA\u7840","palette.section.model":"\u6A21\u578B","palette.section.logic":"\u903B\u8F91\u4E0E\u6570\u636E","palette.template":"\u6A21\u677F","palette.templateDesc":"\u62FC\u88C5\u6587\u672C\u4E0E\u53D8\u91CF","palette.ifElse":"\u6761\u4EF6\u5206\u652F","palette.ifElseDesc":"\u6309\u6761\u4EF6\u8D70 true / false \u5206\u652F","palette.assigner":"\u53D8\u91CF\u8D4B\u503C","palette.assignerDesc":"\u5199\u5165\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F9B\u4E0B\u6E38\u5F15\u7528","inspector.nodeId":"\u8282\u70B9 ID","inspector.template":"\u6A21\u677F","inspector.templateHint":"\u652F\u6301 {{input}}\u3001{{#nodes.<id>.text#}}\u3001{{#vars.<name>#}}\u3002","inspector.varHint":"\u53D8\u91CF\u5199\u6CD5\uFF1A{{input}} \u4E3A\u4E0A\u6E38\u8F93\u51FA\uFF1B{{#nodes.<id>.text#}} \u5F15\u7528\u8282\u70B9\u8F93\u51FA\uFF1B{{#vars.<name>#}} \u5F15\u7528\u53D8\u91CF\u3002","inspector.ifElseHint":"\u6761\u4EF6\u6210\u7ACB\u8D70 true \u51FA\u53E3\uFF0C\u5426\u5219\u8D70 false \u51FA\u53E3\u3002","inspector.logic":"\u6761\u4EF6\u7EC4\u5408","inspector.logicAnd":"\u5168\u90E8\u6EE1\u8DB3\uFF08AND\uFF09","inspector.logicOr":"\u4EFB\u4E00\u6EE1\u8DB3\uFF08OR\uFF09","inspector.condition":"\u6761\u4EF6","inspector.conditionLeft":"\u5DE6\u503C","inspector.conditionOperator":"\u6BD4\u8F83","inspector.conditionRight":"\u53F3\u503C","inspector.addCondition":"+ \u6DFB\u52A0\u6761\u4EF6","inspector.remove":"\u5220\u9664","inspector.assignments":"\u53D8\u91CF\u8D4B\u503C","inspector.assignmentName":"\u53D8\u91CF\u540D","inspector.assignmentValue":"\u503C","inspector.addAssignment":"+ \u6DFB\u52A0\u53D8\u91CF","inspector.assignerHint":"\u6309\u987A\u5E8F\u8D4B\u503C\uFF0C\u4E0B\u6E38\u53EF\u7528 {{#vars.<name>#}} \u8BFB\u53D6\u3002","operator.equals":"\u7B49\u4E8E","operator.notEquals":"\u4E0D\u7B49\u4E8E","operator.contains":"\u5305\u542B","operator.notContains":"\u4E0D\u5305\u542B","operator.startsWith":"\u5F00\u5934\u662F","operator.endsWith":"\u7ED3\u5C3E\u662F","operator.isEmpty":"\u4E3A\u7A7A","operator.isNotEmpty":"\u4E0D\u4E3A\u7A7A","operator.gt":"\u5927\u4E8E\uFF08\u6570\u5B57\uFF09","operator.lt":"\u5C0F\u4E8E\uFF08\u6570\u5B57\uFF09","operator.gte":"\u5927\u4E8E\u7B49\u4E8E","operator.lte":"\u5C0F\u4E8E\u7B49\u4E8E","run.variables":"\u53D8\u91CF","run.branchTrue":"true \u5206\u652F","run.branchFalse":"false \u5206\u652F","palette.section.code":"\u4EE3\u7801\u4E0E\u7F51\u7EDC","palette.code":"\u4EE3\u7801","palette.codeDesc":"\u8FD0\u884C Python / JavaScript \u7247\u6BB5","palette.http":"HTTP","palette.httpDesc":"\u53D1\u8D77\u53D7\u63A7 HTTP \u8BF7\u6C42","palette.agentDesc":"\u8FD0\u884C\u771F\u5B9E DSH Agent\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09","inspector.language":"\u8BED\u8A00","inspector.code":"\u4EE3\u7801","inspector.codeHint":"\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE JSON \u53EF\u5E8F\u5217\u5316\u5BF9\u8C61\uFF1Binputs \u542B input\uFF08\u4E0A\u6E38\u6587\u672C\uFF09\u3001vars\uFF08\u5DE5\u4F5C\u6D41\u53D8\u91CF\uFF09\u3001nodes\uFF08\u5DF2\u6267\u884C\u8282\u70B9\u8F93\u51FA\uFF09\u3002","inspector.method":"\u65B9\u6CD5","inspector.url":"URL","inspector.headers":"Request Headers","inspector.headerName":"Header \u540D","inspector.headerValue":"\u503C","inspector.addHeader":"+ \u6DFB\u52A0 Header","inspector.body":"\u8BF7\u6C42\u4F53","inspector.timeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.httpHint":"URL / Header / Body \u652F\u6301\u53D8\u91CF\uFF1B\u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\uFF1B\u7981\u6B62\u8BBF\u95EE\u672C\u673A\u4E0E\u5185\u7F51\u5730\u5740\u3002","inspector.modelDefaultOption":"DSH \u9ED8\u8BA4\u6A21\u578B\uFF08\u8DDF\u968F\u8BBE\u7F6E\uFF09","inspector.modelOverrideHint":"\u7559\u7A7A\u5219\u4F7F\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF1B\u53EF\u9009\u62E9\u8282\u70B9\u7EA7\u6A21\u578B\u8986\u76D6\uFF0C\u5E76\u8BBE\u7F6E\u6E29\u5EA6\u4E0E\u63A8\u7406\u5F3A\u5EA6\u3002","inspector.temperature":"\u6E29\u5EA6\uFF08\u53EF\u9009\uFF0C0\u20132\uFF09","inspector.reasoningEffort":"\u63A8\u7406\u5F3A\u5EA6\uFF08\u53EF\u9009\uFF09","inspector.vars":"\u53EF\u7528\u53D8\u91CF","inspector.varInput":"\u4E0A\u6E38\u8F93\u51FA","inspector.varPrefix":"\u53D8\u91CF","inspector.copied":"\u5DF2\u590D\u5236\uFF1A","inspector.copyFailed":"\u590D\u5236\u5931\u8D25\uFF08\u526A\u8D34\u677F\u4E0D\u53EF\u7528\uFF09","inspector.copyVar":"\u70B9\u51FB\u590D\u5236\u5F15\u7528","inspector.agentTask":"\u4EFB\u52A1 / Prompt","inspector.agentTaskHint":"\u652F\u6301\u53D8\u91CF\uFF1B\u4F1A\u4F5C\u4E3A\u7528\u6237\u6D88\u606F\u53D1\u9001\u7ED9 DSH Agent\u3002","inspector.agentPreset":"Agent Preset\uFF08\u53EF\u9009\uFF09","inspector.agentPresetHint":"\u7559\u7A7A\u4F7F\u7528\u90E8\u7F72\u9ED8\u8BA4\uFF08standard\uFF09\uFF1B\u4F8B\u5982 standard / minimal / ptc / cordis\uFF08\u4EE5\u672C\u673A preset \u4E3A\u51C6\uFF09\u3002","inspector.agentCwd":"\u5DE5\u4F5C\u76EE\u5F55\uFF08\u53EF\u9009\uFF09","inspector.agentCwdHint":"\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u5DE5\u4F5C\u76EE\u5F55\uFF1BAgent \u7684\u5DE5\u5177\u5C06\u5728\u6B64\u76EE\u5F55\u6267\u884C\u3002","inspector.agentTimeout":"\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09","inspector.agentMaxSteps":"\u6700\u5927\u6B65\u6570\uFF08\u53EF\u9009\uFF0C\u8F6F\u4E0A\u9650\uFF09","inspector.agentModelNote":"Agent \u8282\u70B9\u652F\u6301\u8282\u70B9\u7EA7\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6\u8986\u76D6\uFF1B\u672A\u8BBE\u7F6E\u65F6\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B\u3002","inspector.agentHint":"\u8282\u70B9\u4F1A\u521B\u5EFA\u4E00\u4E2A\u771F\u5B9E DSH Agent \u4F1A\u8BDD\uFF08\u5E26\u5DE5\u5177\u5FAA\u73AF\uFF09\uFF1B\u9700\u8981\u5BA1\u6279\u7684\u5DE5\u5177\u8C03\u7528\u4F1A\u6302\u8D77\u7B49\u5F85\uFF0C\u5728\u8D85\u65F6\u524D\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4E2D\u6279\u51C6\u3002"},Tw={panel:"Dify Studio",brand:"Dify Studio",brandSub:"Workflow","toolbar.save":"Save","toolbar.run":"Run","toolbar.stop":"Stop","toolbar.monitor":"Monitor","toolbar.reload":"Reload","toolbar.untitled":"New workflow","toolbar.dirty":"Unsaved","toolbar.saved":"Saved","toolbar.default":"Default template","toolbar.apps":"Workflows","toolbar.new":"New","toolbar.delete":"Delete","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.deleteConfirm":"Delete the current workflow? This cannot be undone.","toolbar.switchConfirm":"There are unsaved changes. Switch workflows anyway?","toolbar.import":"Import DSL","toolbar.export":"Export DSL","toolbar.importConfirm":"Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?","toolbar.imported":"Dify DSL imported (not saved yet)","toolbar.exported":"Dify DSL exported","toolbar.loading":"Loading\u2026","palette.title":"Nodes","palette.start":"Start","palette.llm":"LLM","palette.agent":"Agent","palette.end":"End","palette.answer":"Answer","palette.startDesc":"Workflow entry and user input","palette.llmDesc":"Call a DSH model","palette.endDesc":"Emit the final result","palette.answerDesc":"Terminal answer output (Chatflow style)","palette.hint":"Drag nodes onto the canvas and connect handles. Select a node to edit it on the right.","inspector.title":"Node properties","inspector.empty":"Select a node to edit its properties. Backspace / Delete removes the selected node or edge.","inspector.titleField":"Node name","inspector.input":"User input","inspector.systemPrompt":"System prompt (optional)","inspector.prompt":"Prompt template","inspector.promptHint":"Use {{input}} for the upstream text.","inspector.model":"Model","inspector.modelDefault":"DSH default model","inspector.modelNone":"No model available","inspector.endHint":"The End node emits the upstream output as the final result.","inspector.answer":"Answer","inspector.answerHint":"Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.","inspector.delete":"Delete node","inspector.runTo":"Run to this node","inspector.runToHint":"Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.","run.title":"Run result","run.hint":"Click Run to execute the workflow.","run.empty":"(empty model response)","run.clear":"Clear","run.history":"History","run.historyTitle":"Run history","run.historyView":"History","run.historySuccess":"success","run.historyFailed":"failed","run.historyEmpty":"No runs recorded yet","run.historyStream":"stream","run.clearHistory":"Clear history","run.clearHistoryConfirm":"Clear all run history for this workflow? This cannot be undone.","run.backToResult":"Back to result","run.previewOutput":"Stopped at node","run.previewHint":"Executed only up to this node (later nodes skipped; no run-history entry)","run.stop":"Stop run","run.cancelled":"Run cancelled","monitor.title":"Run monitoring","monitor.subtitle":"Based on retained run history","monitor.retention":"Most recent 20 runs per workflow","monitor.refresh":"Refresh","monitor.close":"Close","monitor.loading":"Loading monitoring data\u2026","monitor.error":"Failed to load monitoring data","monitor.empty":"No run data yet","monitor.totalRuns":"Total runs","monitor.successRate":"Success rate","monitor.avgDuration":"Avg duration","monitor.totalTokens":"Total tokens","monitor.success":"success","monitor.failed":"failed","monitor.cancelled":"cancelled","monitor.appsWithRuns":"workflows with runs","monitor.totalDuration":"total time","monitor.inputTokens":"in","monitor.outputTokens":"out","monitor.byWorkflow":"By workflow","monitor.recentRuns":"Recent runs","monitor.appColumn":"Workflow","monitor.runs":"Runs","monitor.rate":"Success","monitor.avg":"Avg","monitor.tokens":"Tokens","monitor.lastRun":"Last run","run.step":"Node","run.output":"Final output","run.live":"Streaming","run.liveWaiting":"Waiting for model output\u2026","run.nodeRunning":"running\u2026","run.nodeDone":"done","run.defaultInput":"Enter the text to process","run.confirmReload":"There are unsaved changes. Reload anyway?","status.loading":"Loading workflow\u2026","status.saved":"Saved","status.running":"Running\u2026","status.runningTo":"Running to","status.done":"Run finished","status.ranTo":"Stopped at","status.dirty":"Unsaved changes","palette.section.basic":"Basic","palette.section.model":"Model","palette.section.logic":"Logic & data","palette.template":"Template","palette.templateDesc":"Compose text and variables","palette.ifElse":"If / else","palette.ifElseDesc":"Route to true / false branches","palette.assigner":"Variable assigner","palette.assignerDesc":"Write workflow variables for downstream nodes","inspector.nodeId":"Node ID","inspector.template":"Template","inspector.templateHint":"Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.","inspector.varHint":"Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.","inspector.ifElseHint":"When the condition passes, the true outlet is used; otherwise the false outlet.","inspector.logic":"Combine conditions","inspector.logicAnd":"All must match (AND)","inspector.logicOr":"Any may match (OR)","inspector.condition":"Condition","inspector.conditionLeft":"Left value","inspector.conditionOperator":"Operator","inspector.conditionRight":"Right value","inspector.addCondition":"+ Add condition","inspector.remove":"Remove","inspector.assignments":"Variable assignments","inspector.assignmentName":"Variable name","inspector.assignmentValue":"Value","inspector.addAssignment":"+ Add variable","inspector.assignerHint":"Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.","operator.equals":"equals","operator.notEquals":"does not equal","operator.contains":"contains","operator.notContains":"does not contain","operator.startsWith":"starts with","operator.endsWith":"ends with","operator.isEmpty":"is empty","operator.isNotEmpty":"is not empty","operator.gt":"greater than (number)","operator.lt":"less than (number)","operator.gte":"greater than or equal","operator.lte":"less than or equal","run.variables":"Variables","run.branchTrue":"true branch","run.branchFalse":"false branch","palette.section.code":"Code & network","palette.code":"Code","palette.codeDesc":"Run a Python / JavaScript snippet","palette.http":"HTTP","palette.httpDesc":"Make a guarded HTTP request","palette.agentDesc":"Run a real DSH agent with a tool loop","inspector.language":"Language","inspector.code":"Code","inspector.codeHint":"Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.","inspector.method":"Method","inspector.url":"URL","inspector.headers":"Request headers","inspector.headerName":"Header name","inspector.headerValue":"Value","inspector.addHeader":"+ Add header","inspector.body":"Request body","inspector.timeout":"Timeout (ms)","inspector.httpHint":"Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.","inspector.modelDefaultOption":"DSH default model (follow settings)","inspector.modelOverrideHint":"Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.","inspector.temperature":"Temperature (optional, 0\u20132)","inspector.reasoningEffort":"Reasoning effort (optional)","inspector.vars":"Available variables","inspector.varInput":"upstream output","inspector.varPrefix":"variable","inspector.copied":"Copied: ","inspector.copyFailed":"Copy failed (clipboard unavailable)","inspector.copyVar":"Click to copy reference","inspector.agentTask":"Task / prompt","inspector.agentTaskHint":"Supports variables; sent as the user message to the DSH agent.","inspector.agentPreset":"Agent preset (optional)","inspector.agentPresetHint":"Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.","inspector.agentCwd":"Working directory (optional)","inspector.agentCwdHint":"Empty uses the DSH default working directory; the agent runs tools there.","inspector.agentTimeout":"Timeout (ms)","inspector.agentMaxSteps":"Max steps (optional, soft cap)","inspector.agentModelNote":"Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.","inspector.agentHint":"Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires."},Ie=class extends Error{constructor(n,o){super(n);cs(this,"code");this.name="StudioApiError",this.code=o}};function Df(e){let t=`/dify-studio/${e}`;if(typeof document>"u")return t;try{let n=new URL(document.baseURI);return n.protocol!=="http:"&&n.protocol!=="https:"?t:(n.pathname.endsWith("/")||(n.pathname+="/"),n.search="",n.hash="",new URL(`dify-studio/${e}`,n).pathname)}catch{return t}}async function tt(e,t={},n=12e4){let o=new AbortController,r=setTimeout(()=>o.abort(),n);try{let i;try{i=await fetch(Df(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:o.signal,credentials:"same-origin"})}catch(l){throw o.signal.aborted?new Ie("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Ie(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${l instanceof Error?l.message:String(l)}`,"CONNECTION")}let s;try{s=await i.json()}catch{throw new Ie(`HTTP ${i.status}`,"PARSE")}let a=s!==null&&typeof s=="object"?s:{};if(!i.ok||a.ok===!1){let l=a.error!==null&&typeof a.error=="object"?a.error:{},c=typeof l.message=="string"?l.message:`HTTP ${i.status}`,d=typeof l.code=="string"?l.code:void 0;throw new Ie(c,d)}if(!("value"in a))throw new Ie("\u54CD\u5E94\u7F3A\u5C11 value","PARSE");return a.value}finally{clearTimeout(r)}}async function Ow(e,t,n,o=6e5,r){let i=new AbortController,s=setTimeout(()=>i.abort(),o),a=()=>i.abort();r&&(r.aborted?i.abort():r.addEventListener("abort",a,{once:!0}));try{let l;try{l=await fetch(Df(e),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({args:t}),signal:i.signal,credentials:"same-origin"})}catch(g){throw r?.aborted?new Ie("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Ie("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):new Ie(`\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u540E\u7AEF\uFF1A${g instanceof Error?g.message:String(g)}`,"CONNECTION")}if(!l.ok){let g=`HTTP ${l.status}`,h;try{let b=await l.json();typeof b.error?.message=="string"&&(g=b.error.message),typeof b.error?.code=="string"&&(h=b.error.code)}catch{}throw new Ie(g,h)}if(!(l.headers.get("content-type")??"").includes("ndjson")){let g="\u8FD0\u884C\u63A5\u53E3\u672A\u8FD4\u56DE\u4E8B\u4EF6\u6D41",h;try{let b=await l.json();typeof b.error?.message=="string"&&(g=b.error.message),typeof b.error?.code=="string"&&(h=b.error.code)}catch{}throw new Ie(g,h??"PARSE")}if(!l.body)throw new Ie("\u54CD\u5E94\u6CA1\u6709\u53EF\u8BFB\u6D41","PARSE");let d=l.body.getReader(),f=new TextDecoder,u="",p=g=>{let h=g.trim();if(h==="")return;let b;try{b=JSON.parse(h)}catch{throw new Ie("\u4E8B\u4EF6\u6D41\u5305\u542B\u975E\u6CD5 JSON","PARSE")}if(b!==null&&typeof b=="object"&&b.type==="run-error"){let x=b.error;throw new Ie(typeof x?.message=="string"?x.message:"\u8FD0\u884C\u5931\u8D25",typeof x?.code=="string"?x.code:"RUN_ERROR")}n(b)};for(;;){let{value:g,done:h}=await d.read();if(h)break;u+=f.decode(g,{stream:!0});let b=u.indexOf(`
`);for(;b>=0;){let x=u.slice(0,b);u=u.slice(b+1),p(x),b=u.indexOf(`
`)}}u+=f.decode(),u.trim()!==""&&p(u)}catch(l){throw r?.aborted?new Ie("\u8FD0\u884C\u5DF2\u53D6\u6D88","RUN_CANCELLED"):i.signal.aborted?new Ie("\u8BF7\u6C42\u8D85\u65F6","TIMEOUT"):l}finally{clearTimeout(s),r?.removeEventListener("abort",a)}}function Hi(e){try{let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toDateString()===new Date().toDateString()?t.toLocaleTimeString():t.toLocaleString()}catch{return e}}function zi(e){return!Number.isFinite(e)||e<0?"\u2014":e<1e3?`${Math.round(e)} ms`:`${(e/1e3).toFixed(e<1e4?2:1)} s`}function If(e){return e===null||!Number.isFinite(e)?"\u2014":`${(e*100).toFixed(1)}%`}function Bi(e){return new Intl.NumberFormat().format(Number.isFinite(e)?e:0)}function Tf(e){let n=(e.status==="success"?e.result?.output||e.input||"":e.error?.message??"").replace(/\s+/g," ").trim();return n.length>140?`${n.slice(0,140)}\u2026`:n}var Dw={start:"var(--dsw-alias-state-success-primary, #3aa675)",end:"var(--dsw-alias-state-idle-primary, #8b93a7)",answer:"var(--dsw-alias-state-success-primary, #3aa675)",llm:"var(--dsw-alias-button-info-fill, #4d7cff)","template-transform":"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)","if-else":"var(--dsw-alias-state-warn-primary, #d99a2b)","variable-assigner":"var(--dsw-alias-state-success-primary, #3aa675)",code:"var(--dsw-alias-button-info-fill, #4d7cff)",http:"var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)",agent:"var(--dsw-alias-button-info-fill, #4d7cff)"},Pw={start:"START",end:"END",answer:"ANSWER",llm:"LLM","template-transform":"TPL","if-else":"IF","variable-assigner":"VAR",code:"CODE",http:"HTTP",agent:"AGENT"};function $w(e,t,n){let o=`node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,r;return e==="start"?r={kind:e,title:n.start,input:n.input}:e==="llm"?r={kind:e,title:n.llm,systemPrompt:"",prompt:"{{input}}"}:e==="template-transform"?r={kind:e,title:n.template,template:"{{input}}"}:e==="if-else"?r={kind:e,title:n.ifElse,logic:"and",conditions:[{left:"{{input}}",operator:"contains",right:""}]}:e==="variable-assigner"?r={kind:e,title:n.assigner,assignments:[{name:"var1",value:"{{input}}"}]}:e==="code"?r={kind:e,title:n.code,language:"python",code:`def main(inputs):
    return {"text": inputs.get("input", "")}
`}:e==="http"?r={kind:e,title:n.http,method:"GET",url:"https://example.com",headers:[],body:"",timeoutMs:3e4}:e==="agent"?r={kind:e,title:n.agent,prompt:"{{input}}",systemPrompt:"",presetId:"",cwd:"",timeoutMs:18e4}:e==="answer"?r={kind:e,title:n.answer,answer:"{{input}}"}:r={kind:e,title:n.end},{id:o,type:e,position:t,data:r}}function Lw(e){if(e.kind==="start")return e.input?.trim()||"\u2014";if(e.kind==="end")return"\u2014";if(e.kind==="answer")return e.answer?.trim()||"{{input}}";if(e.kind==="template-transform")return e.template?.trim()||"{{input}}";if(e.kind==="if-else"){let o=e.conditions??[],r=o[0],i=r?`${r.left} ${r.operator} ${r.right}`.trim():"";return`IF / ELSE \xB7 ${e.logic==="or"?"OR":"AND"}${o.length>1?` \xD7 ${o.length}`:""}${i?`
${i}`:""}`}if(e.kind==="variable-assigner"){let o=e.assignments??[];return o.length>0?o.map(r=>`${r.name} = ${r.value}`).join(`
`):"\u2014"}if(e.kind==="code"){let o=e.language==="javascript"?"JavaScript":"Python",r=(e.code??"").split(`
`).find(i=>i.trim()!=="")??"";return r?`${o} \xB7 ${r.trim()}`:o}if(e.kind==="http")return`${e.method??"GET"} ${e.url??""}`.trim();if(e.kind==="agent")return`Agent \xB7 ${e.presetId||"standard"}
${e.prompt?.trim()||"{{input}}"}`;let t=e.provider&&e.model?`${e.provider} / ${e.model}`:"",n=e.prompt?.trim()||"{{input}}";return t?`${t}
${n}`:n}function Vi(e){if(e==="true")return{stroke:"var(--dsw-alias-state-success-primary, #3aa675)"};if(e==="false")return{stroke:"var(--dsw-alias-state-error-primary, #e5604d)"}}function Fi(e,t,n){return{name:e,nodes:t.map(o=>({id:String(o.id),type:o.data.kind,position:{x:o.position?.x??0,y:o.position?.y??0},data:JSON.parse(JSON.stringify(o.data??{}))})),edges:n.map(o=>({id:String(o.id),source:String(o.source),target:String(o.target),sourceHandle:typeof o.sourceHandle=="string"?o.sourceHandle:null,targetHandle:typeof o.targetHandle=="string"?o.targetHandle:null}))}}function io(e){return JSON.stringify(e)}function ht({id:e,data:t,selected:n}){let o=t,i=(0,Y.useContext)(Of)[e],s=Dw[o.kind]??"var(--dsw-alias-state-idle-primary, #8b93a7)",a=Pw[o.kind]??"NODE",l=Lw(o);return(0,y.jsxs)("div",{className:`dify-node dify-node-${o.kind}${n?" is-selected":""}${i?` is-${i}`:""}`,style:{"--node-accent":s},children:[o.kind!=="start"&&(0,y.jsx)(Bt,{type:"target",position:te.Left,id:"in",className:"dify-handle"}),(0,y.jsxs)("div",{className:"dify-node-head",children:[(0,y.jsx)("span",{className:"dify-node-badge",children:a}),(0,y.jsx)("span",{className:"dify-node-title",children:o.title}),i&&(0,y.jsx)("span",{className:`dify-node-runmark is-${i}`,"aria-hidden":"true",children:i==="done"?"\u2713":i==="error"?"!":""})]}),(0,y.jsx)("div",{className:"dify-node-body",children:l}),o.kind==="if-else"&&(0,y.jsxs)("div",{className:"dify-branch-labels","aria-hidden":"true",children:[(0,y.jsx)("span",{className:"dify-branch-label is-true",children:"true"}),(0,y.jsx)("span",{className:"dify-branch-label is-false",children:"false"})]}),o.kind==="if-else"?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(Bt,{type:"source",position:te.Right,id:"true",className:"dify-handle dify-handle-true"}),(0,y.jsx)(Bt,{type:"source",position:te.Right,id:"false",className:"dify-handle dify-handle-false"})]}):o.kind!=="end"&&o.kind!=="answer"?(0,y.jsx)(Bt,{type:"source",position:te.Right,id:"out",className:"dify-handle"}):null]})}var Pf={start:ht,llm:ht,end:ht,answer:ht,"template-transform":ht,"if-else":ht,"variable-assigner":ht,code:ht,http:ht,agent:ht};function Rw(e){let[t,n]=(0,Y.useState)(0);return(0,Y.useEffect)(()=>{if(!(!e||typeof e.subscribe!="function"))return e.subscribe(()=>n(o=>o+1))},[e]),t}function $f({locale:e}){let t=Rw(e),n=(0,Y.useCallback)(w=>{try{let O=e.bind(Zo)(w);if(typeof O=="string")return O}catch{}return w in il?il[w]:w},[e,t]),[o,r]=(0,Y.useState)(""),[i,s]=(0,Y.useState)([]),[a,l]=(0,Y.useState)("default"),[c,d,f]=gf([]),[u,p,g]=yf([]),[h,b]=(0,Y.useState)(null),[x,k]=(0,Y.useState)(!1),[m,v]=(0,Y.useState)(null),[_,N]=(0,Y.useState)(!1),[A,E]=(0,Y.useState)(null),[I,q]=(0,Y.useState)(null),[R,z]=(0,Y.useState)([]),[B,S]=(0,Y.useState)(null),[M,C]=(0,Y.useState)(null),[T,L]=(0,Y.useState)(null),[P,V]=(0,Y.useState)(null),[F,W]=(0,Y.useState)([]),[ne,X]=(0,Y.useState)(!1),[se,ce]=(0,Y.useState)(!1),[ie,H]=(0,Y.useState)(null),[Z,ae]=(0,Y.useState)(null),[le,J]=(0,Y.useState)({}),[oe,ue]=(0,Y.useState)(!1),[re,me]=(0,Y.useState)(null),[Ae,Xe]=(0,Y.useState)(!1),[Ke,qe]=(0,Y.useState)(null),[Ye,ye]=(0,Y.useState)(""),{fitView:mt,screenToFlowPosition:gt}=Go(),ze=(0,Y.useRef)(null),Re=(0,Y.useRef)(null),Te=(0,Y.useRef)({past:[],future:[],current:null}),_e=(0,Y.useRef)(null),[,Mt]=(0,Y.useState)(0),De=(0,Y.useCallback)(w=>{let O=w.app?.name||"\u65B0\u5DE5\u4F5C\u6D41";r(O);let K=(w.workflow?.graph?.nodes??[]).map(U=>({id:U.id,type:U.type,position:U.position,data:{...U.data}})),j=(w.workflow?.graph?.edges??[]).map(U=>({id:U.id,source:U.source,target:U.target,sourceHandle:U.sourceHandle??"out",targetHandle:U.targetHandle??"in",...Vi(U.sourceHandle)?{style:Vi(U.sourceHandle)}:{}}));d(K),p(j),_e.current!==null&&(window.clearTimeout(_e.current),_e.current=null),Te.current={past:[],future:[],current:Fi(O,K,j)},Mt(U=>U+1),b(null),L(null),V(null),X(!1),H(null),ae(null),J({}),C(null),window.setTimeout(()=>{try{mt({padding:.25,duration:200})}catch{}},80)},[mt,p,d]);(0,Y.useEffect)(()=>{let w=!0;return v("load"),ye(n("status.loading")),tt("bootstrap",{},6e4).then(O=>{if(!w)return;De(O.workflow);let K=O.apps??[{id:O.activeId??O.appId??"default",name:O.workflow.app?.name||"\u65B0\u5DE5\u4F5C\u6D41",createdAt:null,updatedAt:O.savedAt}];s(K),l(O.activeId??O.appId??K[0]?.id??"default"),E(O.savedAt),q(O.model),z(O.models??[]),S(O.warning??null),N(!1),k(!0),ye("")}).catch(O=>{w&&(De(Af()),s([{id:"default",name:n("toolbar.untitled"),createdAt:null,updatedAt:null}]),l("default"),z([]),k(!0),C(O instanceof Error?O.message:String(O)),ye(""))}).finally(()=>{w&&v(null)}),()=>{w=!1}},[]);let Ee=(0,Y.useCallback)(()=>N(!0),[]),Ki=(0,Y.useCallback)(w=>{f(w),w.some(O=>O?.type==="position"||O?.type==="add"||O?.type==="remove"||O?.type==="replace")&&Ee()},[Ee,f]),qi=(0,Y.useCallback)(w=>{g(w),w.some(O=>O?.type==="add"||O?.type==="remove"||O?.type==="replace")&&Ee()},[Ee,g]),Yi=(0,Y.useCallback)(w=>{let O=Vi(w.sourceHandle);p(K=>tl({...w,id:`edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,sourceHandle:w.sourceHandle??"out",targetHandle:w.targetHandle??"in",...O?{style:O}:{}},K)),Ee()},[Ee,p]),Wi=(0,Y.useCallback)(w=>{w.preventDefault();let O=w.dataTransfer.getData(Mf);if(!_f.includes(O))return;let K=gt({x:w.clientX,y:w.clientY}),j=$w(O,{x:K.x-100,y:K.y-36},{start:n("palette.start"),llm:n("palette.llm"),end:n("palette.end"),answer:n("palette.answer"),template:n("palette.template"),ifElse:n("palette.ifElse"),assigner:n("palette.assigner"),code:n("palette.code"),http:n("palette.http"),agent:n("palette.agent"),input:n("run.defaultInput")});d(U=>[...U,j]),b(j.id),Ee()},[Ee,gt,d,n]),Ui=(0,Y.useCallback)(w=>{w.preventDefault(),w.dataTransfer.dropEffect="move"},[]),yt=(0,Y.useMemo)(()=>h===null?null:c.find(w=>w.id===h)??null,[c,h]),G=yt?yt.data:null,ji=(0,Y.useCallback)(async w=>{try{await navigator.clipboard.writeText(w),ye(`${n("inspector.copied")}${w}`)}catch{C(n("inspector.copyFailed"))}},[n]),so=(0,Y.useMemo)(()=>{if(!G)return[];if(!["llm","template-transform","if-else","variable-assigner","http","agent","answer"].includes(G.kind))return[];let O=[{ref:"{{input}}",label:n("inspector.varInput")}];for(let K of c){if(K.id===h)continue;let j=K.data;if(j.kind==="end"||j.kind==="answer")continue;let U=j.title||String(K.id);if(O.push({ref:`{{#nodes.${K.id}.text#}}`,label:`${U} \xB7 text`}),j.kind==="start"&&O.push({ref:`{{#nodes.${K.id}.input#}}`,label:`${U} \xB7 input`}),j.kind==="if-else"&&O.push({ref:`{{#nodes.${K.id}.result#}}`,label:`${U} \xB7 result`}),j.kind==="http"&&O.push({ref:`{{#nodes.${K.id}.status#}}`,label:`${U} \xB7 status`}),j.kind==="variable-assigner")for(let Q of j.assignments??[])O.push({ref:`{{#vars.${Q.name}#}}`,label:`${n("inspector.varPrefix")} ${Q.name}`})}return O},[c,G,h,n]),Jo=P?[...P.nodes].reverse().find(w=>w.status==="running")??null:null,Qo=P?P.nodes.map(w=>P.tokens[w.nodeId]??"").join(""):"",er=()=>{if(!G)return null;let w=G.provider&&G.model?`${G.provider}\0${G.model}`:"",O=new Map;for(let j of R){let U=O.get(j.provider)??[];U.push(j),O.set(j.provider,U)}let K=R.some(j=>j.provider===G.provider&&j.model===G.model);return(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.model")}),(0,y.jsxs)("select",{value:w,onChange:j=>{let U=j.target.value;if(U===""){be({provider:void 0,model:void 0});return}let[Q,...we]=U.split("\0");be({provider:Q,model:we.join("\0")})},children:[(0,y.jsx)("option",{value:"",children:n("inspector.modelDefaultOption")}),G.provider&&G.model&&!K&&(0,y.jsxs)("option",{value:w,children:[G.provider," / ",G.model]}),Array.from(O.entries()).map(([j,U])=>(0,y.jsx)("optgroup",{label:j,children:U.map(Q=>(0,y.jsx)("option",{value:`${Q.provider}\0${Q.model}`,children:Q.name&&Q.name!==Q.model?`${Q.name} (${Q.model})`:Q.model},`${Q.provider}\0${Q.model}`))},j))]}),(0,y.jsx)("small",{children:n("inspector.modelOverrideHint")})]})},be=(0,Y.useCallback)(w=>{h!==null&&(d(O=>O.map(K=>K.id===h?{...K,data:{...K.data,...w}}:K)),Ee())},[Ee,h,d]),on=(0,Y.useCallback)(w=>{h!==null&&(d(O=>O.map(K=>{if(K.id!==h)return K;let j=K.data;return{...K,data:{...K.data,conditions:w([...j.conditions??[]])}}})),Ee())},[Ee,h,d]),vn=(0,Y.useCallback)(w=>{h!==null&&(d(O=>O.map(K=>{if(K.id!==h)return K;let j=K.data;return{...K,data:{...K.data,assignments:w([...j.assignments??[]])}}})),Ee())},[Ee,h,d]),Sn=(0,Y.useCallback)(w=>{h!==null&&(d(O=>O.map(K=>{if(K.id!==h)return K;let j=K.data;return{...K,data:{...K.data,headers:w([...j.headers??[]])}}})),Ee())},[Ee,h,d]),Xi=(0,Y.useCallback)(()=>{h!==null&&(d(w=>w.filter(O=>O.id!==h)),p(w=>w.filter(O=>O.source!==h&&O.target!==h)),b(null),Ee())},[Ee,h,p,d]),Vt=(0,Y.useCallback)(()=>({version:"0.2.0",kind:"app",app:{mode:"workflow",name:o.trim()||"\u65B0\u5DE5\u4F5C\u6D41"},workflow:{graph:{nodes:c.map(w=>({id:String(w.id),type:w.data.kind,position:{x:w.position?.x??0,y:w.position?.y??0},data:{...w.data}})),edges:u.map(w=>({id:String(w.id),source:String(w.source),target:String(w.target),sourceHandle:typeof w.sourceHandle=="string"?w.sourceHandle:null,targetHandle:typeof w.targetHandle=="string"?w.targetHandle:null}))}}}),[u,o,c]),Se=(0,Y.useCallback)(w=>w instanceof Ie?w.code?`${w.message}\uFF08${w.code}\uFF09`:w.message:w instanceof Error?w.message:String(w),[]),Gi=(0,Y.useCallback)(async()=>{if(m===null){v("save"),C(null);try{let w=await tt("save",{workflow:Vt(),id:a},6e4);E(w.savedAt),s(w.apps),l(w.id),N(!1),ye(n("status.saved"))}catch(w){C(Se(w))}finally{v(null)}}},[m,a,Se,n,Vt]),Zi=(0,Y.useCallback)(async()=>{if(m===null&&!(_&&!window.confirm(n("run.confirmReload")))){v("load"),C(null),ye(n("status.loading"));try{let w=await tt("bootstrap",{},6e4);De(w.workflow),w.apps&&s(w.apps),(w.activeId??w.appId)&&l(w.activeId??w.appId??"default"),E(w.savedAt),q(w.model),z(w.models??[]),S(w.warning??null),N(!1),ye("")}catch(w){C(Se(w)),ye("")}finally{v(null)}}},[De,m,_,Se,n]),kn=(0,Y.useCallback)(async()=>{try{let O=(await tt("run-history",{id:a,limit:20},3e4)).runs??[];W(O),O.length===0&&X(!1)}catch{}},[a]);(0,Y.useEffect)(()=>{if(!x)return;let w=!0;return tt("run-history",{id:a,limit:20},3e4).then(O=>{if(!w)return;let K=O.runs??[];W(K),K.length===0&&X(!1)}).catch(()=>{w&&W([])}),()=>{w=!1}},[a,x]),(0,Y.useEffect)(()=>()=>{Re.current?.abort()},[]);let Nn=(0,Y.useCallback)(async w=>{if(m!==null)return;let O=new AbortController;Re.current=O,v("run"),C(null),L(null),V(null),X(!1),H(null),ae(w??null),J({}),ye(w?`${n("status.runningTo")}\u300C${w.title}\u300D`:n("status.running"));try{let K=Vt(),j=K.workflow.graph.nodes.find(Q=>Q.type==="start"),U={result:null};if(await Ow("run-stream",{workflow:K,id:a,input:j?.data.input??"",...w?{stopAtNodeId:w.nodeId}:{}},Q=>{Q.type==="run-start"?(V({startedAt:Q.at,nodes:[],tokens:{}}),J({})):Q.type==="node-start"?(J(we=>({...we,[Q.nodeId]:"running"})),V(we=>{let Ge=we??{startedAt:Date.now(),nodes:[],tokens:{}};return{...Ge,nodes:[...Ge.nodes,{nodeId:Q.nodeId,nodeType:Q.nodeType,title:Q.title,index:Q.index,status:"running"}]}})):Q.type==="node-token"?V(we=>we&&{...we,tokens:{...we.tokens,[Q.nodeId]:(we.tokens[Q.nodeId]??"")+Q.delta}}):Q.type==="node-end"?(J(we=>({...we,[Q.nodeId]:"done"})),V(we=>we&&{...we,nodes:we.nodes.map(Ge=>Ge.nodeId===Q.nodeId?{...Ge,status:"done"}:Ge)})):Q.type==="run-end"&&(U.result=Q.result,J(we=>{let Ge={...we};for(let ss of Object.keys(Ge))Ge[ss]="done";return Ge}),L(Q.result))},6e5,O.signal),!U.result)throw new Ie("\u8FD0\u884C\u6D41\u610F\u5916\u7ED3\u675F\uFF08\u672A\u6536\u5230 run-end\uFF09","STREAM_INCOMPLETE");ye(w?`${n("status.ranTo")}\u300C${w.title}\u300D`:n("status.done")),V(null)}catch(K){C(O.signal.aborted?n("run.cancelled"):Se(K)),ye(""),V(null),J(j=>{let U={...j};for(let Q of Object.keys(U))U[Q]==="running"&&(U[Q]="error");return U})}finally{Re.current===O&&(Re.current=null),v(null),w||(O.signal.aborted?window.setTimeout(()=>{kn()},800):kn())}},[m,a,Se,kn,n,Vt]),Ji=(0,Y.useCallback)(()=>{Nn()},[Nn]),Qi=(0,Y.useCallback)(()=>{!yt||!G||m!==null||Nn({nodeId:yt.id,title:G.title||yt.id})},[m,Nn,G,yt]),tr=(0,Y.useCallback)(()=>{Re.current?.abort()},[]),ao=(0,Y.useCallback)(async()=>{Xe(!0),qe(null);try{let w=await tt("monitor",{limit:20},3e4);me(w)}catch(w){qe(Se(w))}finally{Xe(!1)}},[Se]),es=(0,Y.useCallback)(()=>{ue(!0),ao()},[ao]),nr=(0,Y.useCallback)(()=>{ue(!1)},[]);(0,Y.useEffect)(()=>{if(!oe)return;let w=O=>{O.key==="Escape"&&ue(!1)};return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)},[oe]);let or=(0,Y.useCallback)(w=>{if(X(!1),V(null),ae(null),J({}),H(w.id),ye(`${n("run.historyView")} \xB7 ${Hi(w.startedAt)}`),w.status==="success"&&w.result)L(w.result),C(null);else{L(null);let O=w.error?.message??n("run.historyFailed");C(w.error?.code?`${O}\uFF08${w.error.code}\uFF09`:O)}},[n]),rr=(0,Y.useCallback)(async()=>{if(!se&&window.confirm(n("run.clearHistoryConfirm"))){ce(!0);try{let w=await tt("run-history",{id:a,limit:20,clear:!0},3e4);W(w.runs??[]),X(!1),H(null)}catch(w){C(Se(w))}finally{ce(!1)}}},[a,Se,se,n]),ir=(0,Y.useCallback)(async w=>{let O=w.target.value;if(!(O===a||m!==null)&&!(_&&!window.confirm(n("toolbar.switchConfirm")))){v("load"),C(null),ye(n("status.loading"));try{let K=await tt("bootstrap",{id:O},6e4);De(K.workflow),s(K.apps??i),l(K.activeId??O),E(K.savedAt),q(K.model),z(K.models??[]),S(K.warning??null),N(!1),ye("")}catch(K){C(Se(K)),ye("")}finally{v(null)}}},[i,De,m,a,_,Se,n]),ts=(0,Y.useCallback)(async()=>{if(m===null&&!(_&&!window.confirm(n("toolbar.switchConfirm")))){v("load"),C(null);try{let w=await tt("create",{name:n("toolbar.untitled")},6e4);De(w.workflow),s(w.apps),l(w.id),E(w.savedAt),S(null),N(!1),ye("")}catch(w){C(Se(w))}finally{v(null)}}},[De,m,_,Se,n]),ns=(0,Y.useCallback)(async()=>{if(m===null&&window.confirm(n("toolbar.deleteConfirm"))){v("load"),C(null);try{let w=await tt("delete",{id:a},6e4);De(w.workflow),s(w.apps),l(w.activeId),E(w.savedAt),S(w.warning??null),N(!1),ye("")}catch(w){C(Se(w))}finally{v(null)}}},[De,m,a,Se,n]),os=(0,Y.useCallback)(async w=>{let O=w.target.files?.[0];if(w.target.value="",!(!O||m!==null)&&!(_&&!window.confirm(n("toolbar.importConfirm")))){v("load"),C(null);try{let K=await O.text(),j;try{j=zs(K)}catch(Q){throw new Error(`DSL \u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 YAML/JSON\uFF1A${Q instanceof Error?Q.message:String(Q)}`)}let U=await tt("import-dsl",{dsl:j},6e4);De(U.workflow),s(Q=>Q.map(we=>we.id===a?{...we,name:U.workflow.app.name}:we)),S(U.warnings&&U.warnings.length>0?U.warnings.join("\uFF1B"):null),N(!0),ye(n("toolbar.imported"))}catch(K){C(Se(K)),ye("")}finally{v(null)}}},[De,m,a,_,Se,n]),rs=(0,Y.useCallback)(async()=>{if(m===null){v("save"),C(null);try{let w=await tt("export-dsl",{workflow:Vt(),saveToFile:!0},6e4);S(w.warnings&&w.warnings.length>0?w.warnings.join("\uFF1B"):null),ye(w.path?`${n("toolbar.exported")} \u2192 ${w.path}`:n("toolbar.exported"))}catch(w){C(Se(w)),ye("")}finally{v(null)}}},[m,Se,n,Vt]);(0,Y.useEffect)(()=>{if(!x)return;let w=Fi(o,c,u),O=Te.current;if(!(O.current&&io(w)===io(O.current)))return _e.current!==null&&window.clearTimeout(_e.current),_e.current=window.setTimeout(()=>{_e.current=null;let K=Fi(o,c,u),j=Te.current;if(!j.current){j.current=K,Mt(U=>U+1);return}io(K)!==io(j.current)&&(j.past=[...j.past.slice(-49),j.current],j.future=[],j.current=K,Mt(U=>U+1))},350),()=>{_e.current!==null&&(window.clearTimeout(_e.current),_e.current=null)}},[o,c,u,x]);let _n=(0,Y.useCallback)(()=>{_e.current!==null&&(window.clearTimeout(_e.current),_e.current=null);let w=Fi(o,c,u),O=Te.current;if(!O.current){O.current=w;return}io(w)!==io(O.current)&&(O.past=[...O.past.slice(-49),O.current],O.future=[],O.current=w)},[o,c,u]),En=(0,Y.useCallback)(w=>{r(w.name),d(w.nodes.map(O=>({id:O.id,type:O.type,position:{x:O.position.x,y:O.position.y},data:JSON.parse(JSON.stringify(O.data??{}))}))),p(w.edges.map(O=>{let K=Vi(O.sourceHandle);return{...O,...K?{style:K}:{}}})),b(null),N(!0),C(null)},[p,d]),Cn=(0,Y.useCallback)(()=>{if(m!==null)return;_n();let w=Te.current;if(w.past.length===0)return;let O=w.past[w.past.length-1];w.past=w.past.slice(0,-1),w.current&&(w.future=[w.current,...w.future].slice(0,50)),w.current=O,En(O),Mt(K=>K+1)},[En,m,_n]),lo=(0,Y.useCallback)(()=>{if(m!==null)return;_n();let w=Te.current;if(w.future.length===0)return;let O=w.future[0];w.future=w.future.slice(1),w.current&&(w.past=[...w.past.slice(-49),w.current]),w.current=O,En(O),Mt(K=>K+1)},[En,m,_n]);(0,Y.useEffect)(()=>{let w=O=>{if(!x||m!==null)return;let K=O.target,j=K?.tagName?.toLowerCase();if(j==="input"||j==="textarea"||j==="select"||K?.isContentEditable===!0||!(O.ctrlKey||O.metaKey))return;let U=O.key.toLowerCase();U==="z"&&!O.shiftKey?(O.preventDefault(),Cn()):(U==="z"&&O.shiftKey||U==="y")&&(O.preventDefault(),lo())};return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)},[m,x,lo,Cn]);let sr=A?`${n("toolbar.saved")} ${(()=>{try{return new Date(A).toLocaleTimeString()}catch{return""}})()}`:"",is=[{key:"basic",title:n("palette.section.basic"),items:[{kind:"start",label:n("palette.start"),desc:n("palette.startDesc"),glyph:"\u25B6"},{kind:"end",label:n("palette.end"),desc:n("palette.endDesc"),glyph:"\u25A0"},{kind:"answer",label:n("palette.answer"),desc:n("palette.answerDesc"),glyph:"ANS"}]},{key:"model",title:n("palette.section.model"),items:[{kind:"llm",label:n("palette.llm"),desc:n("palette.llmDesc"),glyph:"AI"},{kind:"agent",label:n("palette.agent"),desc:n("palette.agentDesc"),glyph:"AG"}]},{key:"logic",title:n("palette.section.logic"),items:[{kind:"template-transform",label:n("palette.template"),desc:n("palette.templateDesc"),glyph:"{ }"},{kind:"if-else",label:n("palette.ifElse"),desc:n("palette.ifElseDesc"),glyph:"IF"},{kind:"variable-assigner",label:n("palette.assigner"),desc:n("palette.assignerDesc"),glyph:"VAR"}]},{key:"code",title:n("palette.section.code"),items:[{kind:"code",label:n("palette.code"),desc:n("palette.codeDesc"),glyph:"</>"},{kind:"http",label:n("palette.http"),desc:n("palette.httpDesc"),glyph:"HTTP"}]}];return(0,y.jsxs)("div",{className:"dify-studio",children:[(0,y.jsxs)("header",{className:"dify-toolbar",children:[(0,y.jsxs)("div",{className:"dify-brand",children:[(0,y.jsx)("span",{className:"dify-brand-mark","aria-hidden":"true",children:"D"}),(0,y.jsx)("span",{children:n("brand")}),(0,y.jsx)("span",{className:"dify-brand-sub",children:n("brandSub")})]}),(0,y.jsxs)("select",{className:"dify-app-select",value:a,onChange:ir,disabled:m!==null||i.length===0,"aria-label":n("toolbar.apps"),title:n("toolbar.apps"),children:[i.length===0&&(0,y.jsx)("option",{value:a,children:n("toolbar.loading")}),i.map(w=>(0,y.jsx)("option",{value:w.id,children:w.name},w.id))]}),(0,y.jsx)("input",{className:"dify-name",value:o,onChange:w=>{r(w.target.value),Ee()},placeholder:n("toolbar.untitled"),"aria-label":n("toolbar.untitled"),spellCheck:!1}),(0,y.jsx)("span",{className:"dify-toolbar-spacer"}),(0,y.jsx)("span",{className:"dify-status",title:sr||void 0,children:m==="load"?n("toolbar.loading"):_?n("toolbar.dirty"):sr||n("toolbar.default")}),(0,y.jsx)("input",{ref:ze,type:"file",accept:".yml,.yaml,.json",style:{display:"none"},onChange:os}),(0,y.jsxs)("div",{className:"dify-history",children:[(0,y.jsx)("button",{className:"dify-btn is-icon",type:"button",onClick:Cn,disabled:m!==null||!x||Te.current.past.length===0,title:`${n("toolbar.undo")} (Ctrl+Z)`,"aria-label":n("toolbar.undo"),children:(0,y.jsx)("span",{"aria-hidden":"true",children:"\u21B6"})}),(0,y.jsx)("button",{className:"dify-btn is-icon",type:"button",onClick:lo,disabled:m!==null||!x||Te.current.future.length===0,title:`${n("toolbar.redo")} (Ctrl+Shift+Z / Ctrl+Y)`,"aria-label":n("toolbar.redo"),children:(0,y.jsx)("span",{"aria-hidden":"true",children:"\u21B7"})})]}),(0,y.jsxs)("div",{className:"dify-toolbar-actions",children:[(0,y.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>ze.current?.click(),disabled:m!==null||!x,children:n("toolbar.import")}),(0,y.jsx)("button",{className:"dify-btn",type:"button",onClick:rs,disabled:m!==null||!x,children:n("toolbar.export")}),(0,y.jsx)("button",{className:"dify-btn",type:"button",onClick:ts,disabled:m!==null||!x,children:n("toolbar.new")}),(0,y.jsx)("button",{className:"dify-btn is-danger",type:"button",onClick:ns,disabled:m!==null||!x,children:n("toolbar.delete")}),(0,y.jsx)("button",{className:"dify-btn",type:"button",onClick:Zi,disabled:m!==null,children:n("toolbar.reload")}),(0,y.jsx)("button",{className:"dify-btn",type:"button",onClick:Gi,disabled:m!==null||!x,children:n("toolbar.save")}),(0,y.jsx)("button",{className:"dify-btn",type:"button",onClick:es,disabled:m!==null||!x,children:n("toolbar.monitor")}),m==="run"?(0,y.jsx)("button",{className:"dify-btn is-danger",type:"button",onClick:tr,children:n("toolbar.stop")}):(0,y.jsx)("button",{className:"dify-btn is-primary",type:"button",onClick:Ji,disabled:m!==null||!x,children:n("toolbar.run")})]})]}),B&&(0,y.jsx)("div",{className:"dify-banner is-warning",role:"status",children:B}),(0,y.jsxs)("div",{className:"dify-main",children:[(0,y.jsxs)("aside",{className:"dify-palette","aria-label":n("palette.title"),children:[(0,y.jsx)("div",{className:"dify-section-title",children:n("palette.title")}),is.map(w=>(0,y.jsxs)(Y.default.Fragment,{children:[(0,y.jsx)("div",{className:"dify-section-title dify-palette-section-title",children:w.title}),w.items.map(O=>(0,y.jsxs)("div",{className:`dify-palette-item dify-palette-${O.kind}`,draggable:!0,onDragStart:K=>{K.dataTransfer.setData(Mf,O.kind),K.dataTransfer.effectAllowed="move"},title:O.desc,children:[(0,y.jsx)("span",{className:"dify-palette-glyph","aria-hidden":"true",children:O.glyph}),(0,y.jsxs)("span",{className:"dify-palette-text",children:[(0,y.jsx)("strong",{children:O.label}),(0,y.jsx)("small",{children:O.desc})]})]},O.kind))]},w.key)),(0,y.jsx)("p",{className:"dify-palette-hint",children:n("palette.hint")})]}),(0,y.jsx)("div",{className:"dify-canvas",onDragOver:Ui,onDrop:Wi,"data-testid":"dify-studio-canvas",children:(0,y.jsx)(Of.Provider,{value:le,children:(0,y.jsxs)(mf,{nodes:c,edges:u,nodeTypes:Pf,onNodesChange:Ki,onEdgesChange:qi,onConnect:Yi,onNodeClick:(w,O)=>b(O.id),onPaneClick:()=>b(null),onNodesDelete:w=>{h&&w.some(O=>O.id===h)&&b(null)},fitView:!0,fitViewOptions:{padding:.25},minZoom:.2,maxZoom:1.8,deleteKeyCode:["Backspace","Delete"],defaultEdgeOptions:{type:"default"},colorMode:"system",children:[(0,y.jsx)(wf,{color:"var(--dsw-alias-border-l2)",gap:18,size:1}),(0,y.jsx)(vf,{showInteractive:!1})]})})}),(0,y.jsxs)("aside",{className:"dify-inspector","aria-label":n("inspector.title"),children:[(0,y.jsx)("div",{className:"dify-section-title",children:n("inspector.title")}),yt&&G?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)("div",{className:"dify-inspector-head",children:[(0,y.jsx)("span",{className:`dify-kind-pill dify-kind-${G.kind}`,children:G.kind.toUpperCase()}),(0,y.jsxs)("span",{className:"dify-inspector-head-actions",children:[(0,y.jsxs)("button",{className:"dify-btn dify-btn-run-to",type:"button",onClick:Qi,disabled:m!==null||!x,title:n("inspector.runToHint"),children:["\u25B6 ",n("inspector.runTo")]}),(0,y.jsx)("button",{className:"dify-link-danger",type:"button",onClick:Xi,children:n("inspector.delete")})]})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.titleField")}),(0,y.jsx)("input",{value:G.title,onChange:w=>be({title:w.target.value}),maxLength:200})]}),(0,y.jsxs)("div",{className:"dify-node-id",children:[n("inspector.nodeId"),": ",(0,y.jsx)("code",{children:yt.id})]}),G.kind==="start"&&(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.input")}),(0,y.jsx)("textarea",{value:G.input??"",onChange:w=>be({input:w.target.value}),rows:5,placeholder:n("run.defaultInput")})]}),G.kind==="llm"&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.systemPrompt")}),(0,y.jsx)("textarea",{value:G.systemPrompt??"",onChange:w=>be({systemPrompt:w.target.value}),rows:4,placeholder:"You are a helpful assistant."})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.prompt")}),(0,y.jsx)("textarea",{value:G.prompt??"",onChange:w=>be({prompt:w.target.value}),rows:7,placeholder:"{{input}}"}),(0,y.jsx)("small",{children:n("inspector.promptHint")})]}),er(),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.temperature")}),(0,y.jsx)("input",{type:"number",min:0,max:2,step:.1,value:G.temperature??"",onChange:w=>be({temperature:w.target.value===""?void 0:Number(w.target.value)}),placeholder:"\u2014"})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,y.jsx)("input",{value:G.reasoningEffort??"",onChange:w=>be({reasoningEffort:w.target.value===""?void 0:w.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,y.jsxs)("div",{className:"dify-model-note",children:[(0,y.jsx)("span",{children:n("inspector.model")}),(0,y.jsx)("strong",{children:G.provider&&G.model?`${G.provider} / ${G.model}`:I?`${I.provider} / ${I.model}${I.reasoningEffort?` \xB7 ${I.reasoningEffort}`:""}`:n("inspector.modelNone")}),!G.provider&&I&&(0,y.jsx)("small",{children:n("inspector.modelDefault")})]}),(0,y.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),G.kind==="template-transform"&&(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.template")}),(0,y.jsx)("textarea",{value:G.template??"",onChange:w=>be({template:w.target.value}),rows:8,placeholder:"{{input}}"}),(0,y.jsx)("small",{children:n("inspector.templateHint")})]}),G.kind==="if-else"&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.ifElseHint")}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.logic")}),(0,y.jsxs)("select",{value:G.logic??"and",onChange:w=>be({logic:w.target.value==="or"?"or":"and"}),children:[(0,y.jsx)("option",{value:"and",children:n("inspector.logicAnd")}),(0,y.jsx)("option",{value:"or",children:n("inspector.logicOr")})]})]}),(G.conditions??[]).map((w,O)=>(0,y.jsxs)("div",{className:"dify-condition",children:[(0,y.jsxs)("div",{className:"dify-condition-head",children:[(0,y.jsxs)("span",{children:[n("inspector.condition")," ",O+1]}),(0,y.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>on(K=>K.filter((j,U)=>U!==O)),children:n("inspector.remove")})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.conditionLeft")}),(0,y.jsx)("input",{value:w.left,onChange:K=>on(j=>j.map((U,Q)=>Q===O?{...U,left:K.target.value}:U)),placeholder:"{{input}}"})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.conditionOperator")}),(0,y.jsx)("select",{value:w.operator,onChange:K=>on(j=>j.map((U,Q)=>Q===O?{...U,operator:K.target.value}:U)),children:Ef.map(K=>(0,y.jsx)("option",{value:K,children:n(`operator.${K}`)},K))})]}),w.operator!=="isEmpty"&&w.operator!=="isNotEmpty"&&(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.conditionRight")}),(0,y.jsx)("input",{value:w.right,onChange:K=>on(j=>j.map((U,Q)=>Q===O?{...U,right:K.target.value}:U)),placeholder:"value"})]})]},O)),(0,y.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>on(w=>[...w,{left:"{{input}}",operator:"contains",right:""}]),children:n("inspector.addCondition")}),(0,y.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),G.kind==="variable-assigner"&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.assignerHint")}),(G.assignments??[]).map((w,O)=>(0,y.jsxs)("div",{className:"dify-condition",children:[(0,y.jsxs)("div",{className:"dify-condition-head",children:[(0,y.jsxs)("span",{children:[n("inspector.assignments")," ",O+1]}),(0,y.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>vn(K=>K.filter((j,U)=>U!==O)),children:n("inspector.remove")})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.assignmentName")}),(0,y.jsx)("input",{value:w.name,onChange:K=>vn(j=>j.map((U,Q)=>Q===O?{...U,name:K.target.value}:U)),spellCheck:!1})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.assignmentValue")}),(0,y.jsx)("input",{value:w.value,onChange:K=>vn(j=>j.map((U,Q)=>Q===O?{...U,value:K.target.value}:U)),placeholder:"{{input}}"})]})]},O)),(0,y.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>vn(w=>[...w,{name:`var${w.length+1}`,value:"{{input}}"}]),children:n("inspector.addAssignment")}),(0,y.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),G.kind==="agent"&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.agentTask")}),(0,y.jsx)("textarea",{value:G.prompt??"",onChange:w=>be({prompt:w.target.value}),rows:6,placeholder:"{{input}}"}),(0,y.jsx)("small",{children:n("inspector.agentTaskHint")})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.systemPrompt")}),(0,y.jsx)("textarea",{value:G.systemPrompt??"",onChange:w=>be({systemPrompt:w.target.value}),rows:4,placeholder:"You are a helpful coding agent."})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.agentPreset")}),(0,y.jsx)("input",{value:G.presetId??"",onChange:w=>be({presetId:w.target.value}),placeholder:"standard",spellCheck:!1}),(0,y.jsx)("small",{children:n("inspector.agentPresetHint")})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.agentCwd")}),(0,y.jsx)("input",{value:G.cwd??"",onChange:w=>be({cwd:w.target.value}),placeholder:"F:\\\\path\\\\to\\\\repo",spellCheck:!1}),(0,y.jsx)("small",{children:n("inspector.agentCwdHint")})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.agentTimeout")}),(0,y.jsx)("input",{type:"number",min:1e3,max:6e5,step:1e3,value:G.timeoutMs??18e4,onChange:w=>be({timeoutMs:Number(w.target.value)||void 0})})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.agentMaxSteps")}),(0,y.jsx)("input",{type:"number",min:1,max:1e3,step:1,value:G.maxSteps??"",onChange:w=>be({maxSteps:w.target.value===""?void 0:Number(w.target.value)}),placeholder:"\u2014"})]}),er(),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.reasoningEffort")}),(0,y.jsx)("input",{value:G.reasoningEffort??"",onChange:w=>be({reasoningEffort:w.target.value===""?void 0:w.target.value}),placeholder:"off / low / high / max",spellCheck:!1})]}),(0,y.jsxs)("div",{className:"dify-model-note",children:[(0,y.jsx)("span",{children:n("inspector.model")}),(0,y.jsx)("strong",{children:G.provider&&G.model?`${G.provider} / ${G.model}`:I?`${I.provider} / ${I.model}${I.reasoningEffort?` \xB7 ${I.reasoningEffort}`:""}`:n("inspector.modelNone")}),(0,y.jsx)("small",{children:n("inspector.agentModelNote")})]}),(0,y.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.agentHint")}),(0,y.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.varHint")})]}),G.kind==="code"&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.language")}),(0,y.jsxs)("select",{value:G.language??"python",onChange:w=>be({language:w.target.value==="javascript"?"javascript":"python"}),children:[(0,y.jsx)("option",{value:"python",children:"Python"}),(0,y.jsx)("option",{value:"javascript",children:"JavaScript"})]})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.code")}),(0,y.jsx)("textarea",{className:"dify-code-input",value:G.code??"",onChange:w=>be({code:w.target.value}),rows:14,spellCheck:!1,placeholder:`def main(inputs):
    return {"text": inputs.get("input", "")}`})]}),(0,y.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.codeHint")})]}),G.kind==="http"&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.method")}),(0,y.jsx)("select",{value:G.method??"GET",onChange:w=>be({method:w.target.value}),children:Cf.map(w=>(0,y.jsx)("option",{value:w,children:w},w))})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.url")}),(0,y.jsx)("input",{value:G.url??"",onChange:w=>be({url:w.target.value}),placeholder:"https://example.com/api",spellCheck:!1})]}),(G.headers??[]).map((w,O)=>(0,y.jsxs)("div",{className:"dify-condition",children:[(0,y.jsxs)("div",{className:"dify-condition-head",children:[(0,y.jsxs)("span",{children:[n("inspector.headers")," ",O+1]}),(0,y.jsx)("button",{className:"dify-link-danger",type:"button",onClick:()=>Sn(K=>K.filter((j,U)=>U!==O)),children:n("inspector.remove")})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.headerName")}),(0,y.jsx)("input",{value:w.name,onChange:K=>Sn(j=>j.map((U,Q)=>Q===O?{...U,name:K.target.value}:U)),placeholder:"Authorization",spellCheck:!1})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.headerValue")}),(0,y.jsx)("input",{value:w.value,onChange:K=>Sn(j=>j.map((U,Q)=>Q===O?{...U,value:K.target.value}:U)),placeholder:"Bearer {{#vars.token#}}",spellCheck:!1})]})]},O)),(0,y.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>Sn(w=>[...w,{name:"",value:""}]),children:n("inspector.addHeader")}),(G.method??"GET")!=="GET"&&(G.method??"GET")!=="HEAD"&&(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.body")}),(0,y.jsx)("textarea",{value:G.body??"",onChange:w=>be({body:w.target.value}),rows:5,placeholder:'{"key": "{{input}}"}',spellCheck:!1})]}),(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.timeout")}),(0,y.jsx)("input",{type:"number",min:1e3,max:12e4,step:1e3,value:G.timeoutMs??3e4,onChange:w=>be({timeoutMs:Number(w.target.value)||void 0})})]}),(0,y.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.httpHint")})]}),so.length>0&&(0,y.jsxs)("details",{className:"dify-vars",children:[(0,y.jsxs)("summary",{children:[n("inspector.vars")," (",so.length,")"]}),(0,y.jsx)("div",{className:"dify-vars-list",children:so.map((w,O)=>(0,y.jsxs)("button",{className:"dify-var-item",type:"button",onClick:()=>ji(w.ref),title:n("inspector.copyVar"),children:[(0,y.jsx)("code",{children:w.ref}),(0,y.jsx)("span",{children:w.label})]},`${w.ref}-${O}`))})]}),G.kind==="answer"&&(0,y.jsxs)("label",{className:"dify-field",children:[(0,y.jsx)("span",{children:n("inspector.answer")}),(0,y.jsx)("textarea",{value:G.answer??"",onChange:w=>be({answer:w.target.value}),rows:6,placeholder:"{{input}}"}),(0,y.jsx)("small",{children:n("inspector.answerHint")})]}),G.kind==="end"&&(0,y.jsx)("p",{className:"dify-inspector-hint",children:n("inspector.endHint")})]}):(0,y.jsx)("p",{className:"dify-inspector-empty",children:n("inspector.empty")})]})]}),(0,y.jsxs)("footer",{className:"dify-run",children:[(0,y.jsxs)("div",{className:"dify-run-head",children:[(0,y.jsx)("span",{children:n(ne?"run.historyTitle":"run.title")}),(0,y.jsxs)("span",{className:"dify-run-head-actions",children:[Ye&&!ne&&(0,y.jsx)("span",{className:"dify-run-status",children:Ye}),m==="run"&&!ne&&(0,y.jsx)("button",{className:"dify-btn is-danger",type:"button",onClick:tr,children:n("run.stop")}),F.length>0&&(0,y.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{ne||kn(),X(w=>!w)},disabled:m!==null,children:ne?n("run.backToResult"):`${n("run.history")} (${F.length})`}),ne&&F.length>0&&(0,y.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{rr()},disabled:se,children:n("run.clearHistory")}),!ne&&T&&(0,y.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:()=>{L(null),ye(""),H(null),ae(null),J({})},children:n("run.clear")})]})]}),(0,y.jsxs)("div",{className:"dify-run-scroll",children:[M&&!ne&&(0,y.jsx)("div",{className:"dify-banner is-error",role:"alert",children:M}),ne?F.length>0?(0,y.jsx)("div",{className:"dify-history-list",children:F.map(w=>(0,y.jsxs)("button",{type:"button",className:`dify-history-item${ie===w.id?" is-active":""}`,onClick:()=>or(w),title:Tf(w),children:[(0,y.jsx)("span",{className:`dify-history-status is-${w.status}`,children:w.status==="success"?n("run.historySuccess"):n("run.historyFailed")}),(0,y.jsx)("span",{className:"dify-history-time",children:Hi(w.startedAt)}),(0,y.jsxs)("span",{className:"dify-history-ms",children:[w.ms," ms",w.source==="stream"?` \xB7 ${n("run.historyStream")}`:""]}),(0,y.jsx)("span",{className:"dify-history-preview",children:Tf(w)||n("run.empty")})]},w.id))}):(0,y.jsx)("div",{className:"dify-run-empty",children:n("run.historyEmpty")}):T?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("div",{className:"dify-run-output-label",children:Z?`${n("run.previewOutput")} \xB7 ${Z.title}`:n("run.output")}),Z&&(0,y.jsx)("div",{className:"dify-preview-note",children:n("run.previewHint")}),(0,y.jsx)("div",{className:"dify-run-output",children:T.output||n("run.empty")}),(0,y.jsx)("div",{className:"dify-steps",children:T.steps.map((w,O)=>(0,y.jsxs)("details",{className:"dify-step",children:[(0,y.jsxs)("summary",{children:[(0,y.jsx)("span",{className:`dify-step-dot dify-step-${w.nodeType}`}),(0,y.jsx)("span",{children:w.title}),(0,y.jsxs)("span",{className:"dify-step-meta",children:[w.branch&&(0,y.jsx)("span",{className:`dify-branch-chip is-${w.branch}`,children:w.branch==="true"?n("run.branchTrue"):n("run.branchFalse")}),w.provider&&w.model?`${w.provider}/${w.model} \xB7 `:"",w.ms," ms"]})]}),(0,y.jsxs)("div",{className:"dify-step-body",children:[(0,y.jsxs)("div",{children:[(0,y.jsx)("span",{children:"input"}),(0,y.jsx)("pre",{children:w.input||"\u2014"})]}),(0,y.jsxs)("div",{children:[(0,y.jsx)("span",{children:"output"}),(0,y.jsx)("pre",{children:w.output||"\u2014"})]}),w.fields&&Object.keys(w.fields).length>0&&(0,y.jsxs)("div",{children:[(0,y.jsx)("span",{children:"fields"}),(0,y.jsx)("pre",{children:Object.entries(w.fields).map(([K,j])=>`${K}=${j}`).join(`
`)})]})]})]},`${w.nodeId}-${O}`))}),T.variables&&Object.keys(T.variables).length>0&&(0,y.jsxs)("div",{className:"dify-usage",children:[n("run.variables"),": ",Object.entries(T.variables).map(([w,O])=>`${w}=${O}`).join(" \xB7 ")]}),T.usage&&(0,y.jsxs)("div",{className:"dify-usage",children:["tokens: ",T.usage.inputTokens??0," in / ",T.usage.outputTokens??0," out"]})]}):P?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)("div",{className:"dify-run-output-label",children:[n("run.live"),Jo&&(0,y.jsxs)("span",{className:"dify-run-live-node",children:[" \xB7 ",Jo.title]})]}),(0,y.jsx)("div",{className:"dify-run-output dify-run-live","aria-live":"polite",children:Qo?(0,y.jsxs)(y.Fragment,{children:[Qo,(0,y.jsx)("span",{className:"dify-caret","aria-hidden":"true"})]}):(0,y.jsx)("span",{className:"dify-run-waiting",children:n("run.liveWaiting")})}),(0,y.jsx)("div",{className:"dify-live-nodes",children:P.nodes.map(w=>(0,y.jsxs)("div",{className:`dify-live-node is-${w.status}`,children:[(0,y.jsx)("span",{className:`dify-step-dot dify-step-${w.nodeType}`}),(0,y.jsx)("span",{children:w.title}),(0,y.jsx)("span",{className:"dify-live-state",children:w.status==="running"?n("run.nodeRunning"):n("run.nodeDone")})]},`${w.nodeId}-${w.index}`))})]}):(0,y.jsx)("div",{className:"dify-run-empty",children:M?"":Ye||n("run.hint")})]})]}),oe&&(0,y.jsx)("div",{className:"dify-monitor-backdrop",role:"presentation",onClick:nr,children:(0,y.jsxs)("div",{className:"dify-monitor",role:"dialog","aria-modal":"true","aria-label":n("monitor.title"),onClick:w=>w.stopPropagation(),children:[(0,y.jsxs)("div",{className:"dify-monitor-head",children:[(0,y.jsxs)("div",{className:"dify-monitor-titles",children:[(0,y.jsx)("strong",{children:n("monitor.title")}),(0,y.jsxs)("span",{children:[n("monitor.subtitle")," \xB7 ",n("monitor.retention")]})]}),(0,y.jsxs)("span",{className:"dify-monitor-head-actions",children:[(0,y.jsx)("button",{className:"dify-btn",type:"button",onClick:()=>{ao()},disabled:Ae,children:n("monitor.refresh")}),(0,y.jsx)("button",{className:"dify-btn is-ghost",type:"button",onClick:nr,children:n("monitor.close")})]})]}),(0,y.jsxs)("div",{className:"dify-monitor-scroll",children:[Ke&&(0,y.jsx)("div",{className:"dify-banner is-error",role:"alert",children:`${n("monitor.error")}\uFF1A${Ke}`}),Ae&&!re?(0,y.jsx)("div",{className:"dify-run-empty",children:n("monitor.loading")}):re?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)("div",{className:"dify-monitor-cards",children:[(0,y.jsxs)("div",{className:"dify-monitor-card",children:[(0,y.jsx)("span",{children:n("monitor.totalRuns")}),(0,y.jsx)("strong",{children:re.totals.runs}),(0,y.jsxs)("small",{children:[n("monitor.success")," ",re.totals.success," \xB7 ",n("monitor.failed")," ",re.totals.error," \xB7 ",n("monitor.cancelled")," ",re.totals.cancelled]})]}),(0,y.jsxs)("div",{className:"dify-monitor-card",children:[(0,y.jsx)("span",{children:n("monitor.successRate")}),(0,y.jsx)("strong",{children:If(re.totals.successRate)}),(0,y.jsxs)("small",{children:[re.totals.appsWithRuns," / ",re.totals.apps," ",n("monitor.appsWithRuns")]})]}),(0,y.jsxs)("div",{className:"dify-monitor-card",children:[(0,y.jsx)("span",{children:n("monitor.avgDuration")}),(0,y.jsx)("strong",{children:re.totals.avgMs===null?"\u2014":zi(re.totals.avgMs)}),(0,y.jsxs)("small",{children:[n("monitor.totalDuration")," ",zi(re.totals.totalMs)]})]}),(0,y.jsxs)("div",{className:"dify-monitor-card",children:[(0,y.jsx)("span",{children:n("monitor.totalTokens")}),(0,y.jsx)("strong",{children:Bi(re.totals.totalTokens)}),(0,y.jsxs)("small",{children:[n("monitor.inputTokens")," ",Bi(re.totals.inputTokens)," \xB7 ",n("monitor.outputTokens")," ",Bi(re.totals.outputTokens)]})]})]}),(0,y.jsxs)("div",{className:"dify-monitor-section-title",children:[n("monitor.byWorkflow")," (",re.apps.length,")"]}),(0,y.jsxs)("div",{className:"dify-monitor-apps",children:[(0,y.jsxs)("div",{className:"dify-monitor-app-row is-head",children:[(0,y.jsx)("span",{children:n("monitor.appColumn")}),(0,y.jsx)("span",{children:n("monitor.runs")}),(0,y.jsx)("span",{children:n("monitor.rate")}),(0,y.jsx)("span",{children:n("monitor.avg")}),(0,y.jsx)("span",{children:n("monitor.tokens")}),(0,y.jsx)("span",{children:n("monitor.lastRun")})]}),re.apps.map(w=>(0,y.jsxs)("div",{className:"dify-monitor-app-row",title:w.appId,children:[(0,y.jsx)("span",{className:"dify-monitor-app-name",children:w.appName}),(0,y.jsx)("span",{children:w.runs}),(0,y.jsx)("span",{children:If(w.successRate)}),(0,y.jsx)("span",{children:w.avgMs===null?"\u2014":zi(w.avgMs)}),(0,y.jsx)("span",{children:Bi(w.totalTokens)}),(0,y.jsx)("span",{children:w.lastRunAt?Hi(w.lastRunAt):"\u2014"})]},w.appId))]}),(0,y.jsxs)("div",{className:"dify-monitor-section-title",children:[n("monitor.recentRuns")," (",re.recent.length,")"]}),re.recent.length===0?(0,y.jsx)("div",{className:"dify-run-empty",children:n("monitor.empty")}):(0,y.jsx)("div",{className:"dify-monitor-recent",children:re.recent.map(w=>(0,y.jsxs)("div",{className:"dify-monitor-recent-row",children:[(0,y.jsx)("span",{className:`dify-history-status is-${w.status}`,children:w.status==="success"?n("monitor.success"):w.cancelled?n("monitor.cancelled"):n("monitor.failed")}),(0,y.jsx)("span",{className:"dify-monitor-recent-app",children:w.appName}),(0,y.jsxs)("span",{className:"dify-monitor-recent-time",children:[Hi(w.startedAt)," \xB7 ",zi(w.ms)]}),(0,y.jsx)("span",{className:"dify-monitor-recent-preview",title:w.preview||void 0,children:w.preview||n("monitor.empty")})]},`${w.appId}-${w.id}`))})]}):(0,y.jsx)("div",{className:"dify-run-empty",children:n("monitor.empty")})]})]})})]})}function Lf(){return(0,y.jsxs)("svg",{viewBox:"0 0 20 20",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.4","aria-hidden":"true",children:[(0,y.jsx)("rect",{x:"2.2",y:"7.2",width:"5.6",height:"5.6",rx:"1.6"}),(0,y.jsx)("rect",{x:"12.2",y:"2.6",width:"5.6",height:"5.6",rx:"1.6"}),(0,y.jsx)("rect",{x:"12.2",y:"11.8",width:"5.6",height:"5.6",rx:"1.6"}),(0,y.jsx)("path",{d:"M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Hw=["slots","locale"];function zw(e){let t=e.locale;e.effect(()=>t.register(Zo,{zh:il,en:Tw}),"dify-studio: locale dictionaries"),e.effect(()=>{let r=document.createElement("style");return r.dataset.plugin="dsh-dify-studio",r.textContent=`${kf}
${Nf}`,document.head.appendChild(r),()=>{r.remove()}},"dify-studio: styles");let n=t.bind(Zo),o=()=>(0,y.jsx)(ol,{children:(0,y.jsx)($f,{locale:t})});e.slots.inject("main",()=>e.slots.register({name:"main",key:rl,locale:Zo},o)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:rl,order:20,locale:Zo,label:()=>n("panel")},Lf))}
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
